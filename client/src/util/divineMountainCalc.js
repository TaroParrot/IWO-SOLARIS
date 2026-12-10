// Calculator helpers for the Divine Mountain page.

const SECONDS_PER_DAY = 86400;
const MINUTES_PER_DAY = 1440;

// Hammers needed to reach level m is 5 x m.
// (Matches your sheet: level 123 to 215 = 77,970 hammers.)
const HAMMERS_PER_LEVEL = 5;

// Gold suffixes: K, M, B, T, then aa = 1e15, ab = 1e18, ac = 1e21 ... (3 digits each)
const SUFFIXES = [["k", 1e3], ["m", 1e6], ["b", 1e9], ["t", 1e12]];
"abcdefghijklmnopqrstuvwxyz".split("").forEach((letter, i) => {
  SUFFIXES.push([`a${letter}`, Number(`1e${15 + 3 * i}`)]);
});
const SUFFIX_VALUE = Object.fromEntries(SUFFIXES);

// ---------- formatting / parsing ----------

export function formatNumber(n, maxDecimals = 2) {
  if (n == null || !Number.isFinite(n)) return "-";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: maxDecimals }).format(n);
}

export function parseNumber(text) {
  const clean = String(text).trim().replace(/,/g, "");
  if (clean === "") return null;
  const n = Number(clean);
  return Number.isFinite(n) ? n : null;
}

// Accepts "5ae", "2 ag", "1.5T", "500K", "5e27" or a plain number
export function parseGold(text) {
  const clean = String(text).trim().toLowerCase().replace(/,/g, "");
  const match = clean.match(/^(\d+(?:\.\d+)?(?:e[+-]?\d+)?|\.\d+)\s*([a-z]*)$/);
  if (!match) return null;
  const base = Number(match[1]);
  if (!match[2]) return base;
  const multiplier = SUFFIX_VALUE[match[2]];
  return multiplier === undefined ? null : base * multiplier;
}

export function formatGold(n) {
  if (n == null || !Number.isFinite(n)) return "-";
  if (n < 1000) return formatNumber(n);
  let i = 0;
  while (i + 1 < SUFFIXES.length && n >= SUFFIXES[i + 1][1]) i++;
  let [name, value] = SUFFIXES[i];
  // avoid "1,000 ae" when rounding pushes it over
  if (i + 1 < SUFFIXES.length && Math.round((n / value) * 100) / 100 >= 1000) {
    [name, value] = SUFFIXES[i + 1];
  }
  const unit = name.length === 1 ? name.toUpperCase() : ` ${name}`;
  return `${formatNumber(n / value)}${unit}`;
}

// ---------- anvil speed ----------

export function anvilRate(start, end, minutes) {
  if (!(minutes > 0)) return null;
  const perMin = (end - start) / minutes;
  return { perMin, perHour: perMin * 60 };
}

// Accepts "2:30 PM", "2:30pm", "14:30", "14:30:15", "9 am". Returns minutes since midnight.
export function parseTime(text) {
  const m = String(text)
    .trim()
    .toLowerCase()
    .match(/^(\d{1,2})(?::(\d{2}))?(?::(\d{2}))?\s*(am|pm|a|p)?$/);
  if (!m) return null;
  const meridiem = m[4];
  if (!m[2] && !meridiem) return null; // a bare "14" is ambiguous
  let hours = Number(m[1]);
  const mins = Number(m[2] ?? 0);
  const secs = Number(m[3] ?? 0);
  if (mins > 59 || secs > 59) return null;
  if (meridiem) {
    if (hours < 1 || hours > 12) return null;
    hours = (hours % 12) + (meridiem.startsWith("p") ? 12 : 0);
  } else if (hours > 23) {
    return null;
  }
  return hours * 60 + mins + secs / 60;
}

// Minutes from start to end. If end is earlier than start, it is treated as the next day.
export function minutesBetween(startText, endText) {
  const start = parseTime(startText);
  const end = parseTime(endText);
  if (start == null || end == null) return null;
  return end >= start ? end - start : end + MINUTES_PER_DAY - start;
}

// ---------- anvil levels (uses eventAnvilData rows) ----------

const costOf = (row) => Number(row.cost);
// Row N holds the upgrade from level N to N + 1, so reaching `to` from `from`
// uses rows with level in [from, to).
const between = (levels, from, to) => levels.filter((r) => r.level >= from && r.level < to);
const total = (rows, getValue) => rows.reduce((sum, r) => sum + getValue(r), 0);

// Skip the best-value levels first (most minutes per gem) until the deficit is covered.
function gemsToSkip(rows, deficitMin) {
  if (deficitMin <= 0) return 0;
  const best = [...rows].sort(
    (a, b) => b.minSkippedPerGem - a.minSkippedPerGem || a.level - b.level
  );
  let skipped = 0;
  let gems = 0;
  for (const row of best) {
    if (skipped >= deficitMin) break;
    skipped += row.time;
    gems += row.gems;
  }
  return gems;
}

export function maxAnvil({ levels, goldPerSec, currentGold, currentLevel, days }) {
  const sorted = [...levels].sort((a, b) => a.level - b.level);
  const totalGold = currentGold + goldPerSec * days * SECONDS_PER_DAY;

  let spent = 0;
  let highest = currentLevel;
  for (const row of sorted) {
    if (row.level < currentLevel) continue;
    spent += costOf(row);
    if (spent > totalGold) break;
    highest = row.level + 1;
  }

  const rows = between(sorted, currentLevel, highest);
  const timeRequired = total(rows, (r) => r.time);
  const deficit = Math.max(0, timeRequired - days * MINUTES_PER_DAY);

  return {
    totalGold,
    highest,
    timeRequired,
    timeRequiredDays: timeRequired / MINUTES_PER_DAY,
    deficitMin: deficit,
    deficitHours: deficit / 60,
    gems: gemsToSkip(rows, deficit),
  };
}

export function desiredAnvil({ levels, currentLevel, desired, eventDays }) {
  const rows = between(levels, currentLevel, desired);
  const timeRequired = total(rows, (r) => r.time);
  const deficit = Math.max(0, timeRequired - eventDays * MINUTES_PER_DAY);

  return {
    goldRequired: total(rows, costOf),
    timeRequired,
    deficitMin: deficit,
    gems: gemsToSkip(rows, deficit),
  };
}

// ---------- which levels to gem ----------

/**
- Cheapest set of levels (by gems) whose combined time covers the deficit.
- Considers only levels in [fromLevel, upToLevel), each used at most once.
- Returns { status: "none" | "short" | "ok", levels: number[], gems: number }
 */
export function gemLevels({ levels, fromLevel = 0, upToLevel, deficitMin }) {
  const target = Math.ceil(Math.round(deficitMin * 1e4) / 1e4);
  if (!(target > 0)) return { status: "none", levels: [], gems: 0 };

  const items = between(levels, fromLevel, upToLevel).filter((r) => r.time > 0);

  let dp = new Array(target + 1).fill(Infinity);
  dp[0] = 0;
  const took = [];
  const from = [];

  for (const item of items) {
    const next = dp.slice();
    const tk = new Array(target + 1).fill(false);
    const fr = new Array(target + 1).fill(0);
    for (let j = 0; j <= target; j++) {
      if (dp[j] === Infinity) continue;
      const nj = Math.min(target, j + item.time); // time past the target is capped
      const cost = dp[j] + item.gems;
      if (cost < next[nj]) {
        next[nj] = cost;
        tk[nj] = true;
        fr[nj] = j;
      }
    }
    dp = next;
    took.push(tk);
    from.push(fr);
  }

  if (dp[target] === Infinity) return { status: "short", levels: [], gems: 0 };

  const chosen = [];
  let j = target;
  for (let i = items.length - 1; i >= 0; i--) {
    if (took[i][j]) {
      chosen.push(items[i].level);
      j = from[i][j];
    }
  }
  return { status: "ok", levels: chosen.sort((a, b) => a - b), gems: dp[target] };
}

export const formatGemLevels = (res) =>
  !res
    ? "-"
    : res.status === "none"
      ? "None"
      : res.status === "short"
        ? "Not enough time"
        : res.levels.join(", ");

// ---------- hammers and levels ----------

export function hammersBetween(from, to) {
  if (to <= from) return 0;
  return HAMMERS_PER_LEVEL * ((to * (to + 1)) / 2 - (from * (from + 1)) / 2);
}

export function finalLevel(from, hammers) {
  const t = hammers / HAMMERS_PER_LEVEL + (from * (from + 1)) / 2;
  let level = Math.floor((Math.sqrt(1 + 8 * t) - 1) / 2);
  while (hammersBetween(from, level + 1) <= hammers) level++;
  while (level > from && hammersBetween(from, level) > hammers) level--;
  return Math.max(level, from);
}