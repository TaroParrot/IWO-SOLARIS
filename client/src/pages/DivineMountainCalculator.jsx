import { useId, useMemo, useState } from "react";
import { eventAnvilData } from "../data/eventAnvil";
import {
  anvilRate,
  desiredAnvil,
  finalLevel,
  formatGemLevels,
  formatGold,
  formatNumber,
  gemLevels,
  hammersBetween,
  maxAnvil,
  minutesBetween,
  parseGold,
  parseNumber,
} from "../util/divineMountainCalc.js";

function Field({ label, hint, value, onChange }) {
  const id = useId();
  return (
    <div className="calc-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} autoComplete="off" />
      {hint && <span className="calc-hint">{hint}</span>}
    </div>
  );
}

function SelectField({ label, hint, value, onChange, options }) {
  const id = useId();
  return (
    <div className="calc-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {hint && <span className="calc-hint">{hint}</span>}
    </div>
  );
}

function Results({ rows }) {
  return (
    <dl className="calc-results">
      {rows.map(([label, value]) => (
        <div key={label} className="calc-result">
          <dt>{label}</dt>
          <dd>{value ?? "-"}</dd>
        </div>
      ))}
    </dl>
  );
}

// bind(state, setState, "key") -> { value, onChange } for a Field
const bind = (state, setState, key) => ({
  value: state[key],
  onChange: (v) => setState({ ...state, [key]: v }),
});

const GOLD_HINT = "Accepts 5ae, 2 ag, 1.5T, 500K";

export default function DivineMountainCalculator() {
  const levels = useMemo(() => eventAnvilData(), []);
  const topLevel = levels[levels.length - 1].level;

  // Map each unique tier (in order of appearance) to its first anvil level
  const tierOptions = useMemo(() => {
    const seen = new Map();
    for (const row of levels) {
      if (row.tier && !seen.has(row.tier)) {
        seen.set(row.tier, row.level);
      }
    }
    return Array.from(seen, ([tier, firstLevel]) => ({
      tier,
      firstLevel,
      value: tier,
      label: `${tier} (Level ${firstLevel})`,
    }));
  }, [levels]);

  // Starting values are the examples from your sheet. Change them freely.
  const [rate, setRate] = useState({
    start: "3664",
    end: "4646",
    mode: "elapse", // "elapse" or "times"
    minutes: "60",
    startTime: "2:00 PM",
    endTime: "3:00 PM",
  });
  const [max, setMax] = useState({ goldPerSec: "5ae", currentGold: "0", currentLevel: "0", days: "4" });
  const [want, setWant] = useState({
    mode: "level", // "level" or "tier"
    level: "24",
    tier: tierOptions[0]?.tier ?? "",
    eventDays: "5.5",
  });
  const [hammer, setHammer] = useState({ hammers: "70000", current: "123", desired: "215" });

  const clampLevel = (text) => {
    const n = parseNumber(text);
    return n == null ? null : Math.min(topLevel, Math.max(0, Math.floor(n)));
  };
  const currentLevel = clampLevel(max.currentLevel);
  const tierOf = (level) => levels.find((r) => r.level === level)?.tier;

  // Resolve target level for Anvil Desired Calculation.
  // Because row N holds the cost/time to upgrade from N -> N+1, reaching a target
  // level (e.g. 23) requires calculating up through target - 1 (e.g. 22).
  const desiredTargetLevel = useMemo(() => {
    const rawTarget =
      want.mode === "tier"
        ? (tierOptions.find((t) => t.tier === want.tier)?.firstLevel ?? null)
        : clampLevel(want.level);

    return rawTarget != null ? Math.max(0, rawTarget - 1) : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [want.mode, want.level, want.tier, tierOptions, topLevel]);

  const rateResult = useMemo(() => {
    const start = parseNumber(rate.start);
    const end = parseNumber(rate.end);
    const minutes =
      rate.mode === "elapse" ? parseNumber(rate.minutes) : minutesBetween(rate.startTime, rate.endTime);
    if ([start, end, minutes].includes(null)) return null;
    const result = anvilRate(start, end, minutes);
    return result && { ...result, minutes };
  }, [rate]);

  const maxResult = useMemo(() => {
    const goldPerSec = parseGold(max.goldPerSec);
    const currentGold = parseGold(max.currentGold);
    const days = parseNumber(max.days);
    if ([goldPerSec, currentGold, currentLevel, days].includes(null)) return null;
    return maxAnvil({ levels, goldPerSec, currentGold, currentLevel, days });
  }, [max, currentLevel, levels]);

  // Highest level reachable with NO gems: walk up from the current level and
  // stop as soon as the next upgrade would exceed the gold we have or the
  // time we have left.
  const noGemResult = useMemo(() => {
    if (!maxResult) return null;
    const days = parseNumber(max.days);
    if (days == null) return null;
    const availableMin = days * 24 * 60;
    const availableGold = Number(maxResult.totalGold);

    let gold = 0;
    let time = 0;
    let highest = currentLevel;
    let limitedBy = "Max level";

    for (const row of levels) {
      if (row.level <= currentLevel) continue;
      const nextGold = gold + Number(row.cost);
      const nextTime = time + row.time;
      if (nextGold > availableGold) {
        limitedBy = "Gold";
        break;
      }
      if (nextTime > availableMin) {
        limitedBy = "Time";
        break;
      }
      gold = nextGold;
      time = nextTime;
      highest = row.level;
    }

    return { highest, gold, time, limitedBy };
  }, [maxResult, max.days, currentLevel, levels]);

  const wantResult = useMemo(() => {
    const eventDays = parseNumber(want.eventDays);
    if ([desiredTargetLevel, eventDays, currentLevel].includes(null)) return null;
    return desiredAnvil({ levels, currentLevel, desired: desiredTargetLevel, eventDays });
  }, [desiredTargetLevel, want.eventDays, currentLevel, levels]);

  const maxGemPlan = useMemo(
    () =>
      maxResult
        ? gemLevels({ levels, fromLevel: currentLevel, upToLevel: maxResult.highest, deficitMin: maxResult.deficitMin })
        : null,
    [maxResult, currentLevel, levels]
  );

  const wantGemPlan = useMemo(() => {
    return wantResult && desiredTargetLevel != null
      ? gemLevels({ levels, fromLevel: currentLevel, upToLevel: desiredTargetLevel, deficitMin: wantResult.deficitMin })
      : null;
  }, [wantResult, desiredTargetLevel, currentLevel, levels]);

  const hammerResult = useMemo(() => {
    const hammers = parseNumber(hammer.hammers);
    const current = parseNumber(hammer.current);
    const desired = parseNumber(hammer.desired);
    if ([hammers, current, desired].includes(null)) return null;
    const required = hammersBetween(Math.floor(current), Math.floor(desired));
    return {
      final: finalLevel(Math.floor(current), hammers),
      required,
      additional: Math.max(0, required - hammers),
    };
  }, [hammer]);

  const r = rateResult;
  const m = maxResult;
  const n = noGemResult;
  const w = wantResult;
  const h = hammerResult;

  const selectedTierFirstLevel =
    want.mode === "tier" ? (tierOptions.find((t) => t.tier === want.tier)?.firstLevel ?? null) : null;

  return (
    <div className="page page-xl">
      <h1>Divine Mountain Calculator</h1>
      <p className="dash-sub">Fill in the white boxes. Results update as you type.</p>

      <div className="calc-grid calc-grid-feature">
        {/* ---------- Left column: Anvil + Anvil Desired ---------- */}
        <div className="calc-col">
          {/* Anvil Calculation */}
          <section className="calc-card">
            <h2>Anvil Calculation</h2>
            <Field label="Starting Hammer" {...bind(rate, setRate, "start")} />
            <Field label="Ending Hammer" {...bind(rate, setRate, "end")} />
            <div className="calc-toggle" role="radiogroup" aria-label="Time input">
              <label>
                <input
                  type="radio"
                  name="rate-mode"
                  checked={rate.mode === "elapse"}
                  onChange={() => setRate({ ...rate, mode: "elapse" })}
                />
                <span>Time elapsed</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="rate-mode"
                  checked={rate.mode === "times"}
                  onChange={() => setRate({ ...rate, mode: "times" })}
                />
                <span>Start and end time</span>
              </label>
            </div>
            {rate.mode === "elapse" ? (
              <Field label="Time Elapse (min)" {...bind(rate, setRate, "minutes")} />
            ) : (
              <>
                <Field label="Start Time" hint="e.g. 2:30 PM or 14:30" {...bind(rate, setRate, "startTime")} />
                <Field
                  label="End Time"
                  hint="If earlier than start, counts as the next day"
                  {...bind(rate, setRate, "endTime")}
                />
              </>
            )}
            <Results
              rows={[
                ...(rate.mode === "times" ? [["Time Elapsed (min)", r && formatNumber(r.minutes)]] : []),
                ["Hammer Per Minute", r && formatNumber(r.perMin, 4)],
                ["Hammer Per Hour", r && formatNumber(r.perHour)],
              ]}
            />
          </section>

          <section className="calc-card">
            <h2>Anvil Desired Calculation</h2>
            <div className="calc-toggle" role="radiogroup" aria-label="Desired target mode">
              <label>
                <input
                  type="radio"
                  name="want-mode"
                  checked={want.mode === "level"}
                  onChange={() => setWant({ ...want, mode: "level" })}
                />
                <span>By level</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="want-mode"
                  checked={want.mode === "tier"}
                  onChange={() => setWant({ ...want, mode: "tier" })}
                />
                <span>By tier</span>
              </label>
            </div>
            {want.mode === "level" ? (
              <Field label="Anvil Desired" hint={`0 to ${topLevel}`} {...bind(want, setWant, "level")} />
            ) : (
              <SelectField
                label="Tier Desired"
                hint="Uses the first anvil level of the selected tier"
                options={tierOptions}
                {...bind(want, setWant, "tier")}
              />
            )}
            <Field label="Event Length (days)" {...bind(want, setWant, "eventDays")} />
            <Results
              rows={[
                ...(want.mode === "tier"
                  ? [["First Anvil Level", selectedTierFirstLevel != null ? formatNumber(selectedTierFirstLevel) : null]]
                  : []),
                ["Gold Required", w && formatGold(w.goldRequired)],
                ["Time Required (Min)", w && formatNumber(w.timeRequired)],
                ["Time Deficit (min)", w && formatNumber(w.deficitMin)],
                ["Gem Required", w && formatNumber(w.gems)],
                ["Which Levels to Gem", formatGemLevels(wantGemPlan)],
              ]}
            />
          </section>
        </div>

        {/* ---------- Middle: Max Anvil (the big card) ---------- */}
        <section className="calc-card calc-card-lg">
          <h2>Max Anvil Calculation</h2>
          <Field label="Gold/S" hint={GOLD_HINT} {...bind(max, setMax, "goldPerSec")} />
          <Field label="Current Gold" hint={GOLD_HINT} {...bind(max, setMax, "currentGold")} />
          <Field label="Current Anvil Level" hint={`0 to ${topLevel}`} {...bind(max, setMax, "currentLevel")} />
          <Field label="Days Remaining" {...bind(max, setMax, "days")} />
          <Results
            rows={[
              ["Total Gold Available", m && formatGold(m.totalGold)],
              ["Highest Anvil Tier", m && `${m.highest}${tierOf(m.highest) ? ` (${tierOf(m.highest)})` : ""}`],
              [
                "Max Anvil (No Gems)",
                n && `${n.highest}${tierOf(n.highest) ? ` (${tierOf(n.highest)})` : ""}`,
              ],
              ["No Gems: Limited By", n && n.limitedBy],
              ["No Gems: Gold Required", n && formatGold(n.gold)],
              ["No Gems: Time Required (Min)", n && formatNumber(n.time)],
              ["Time Require (Min)", m && formatNumber(m.timeRequired)],
              ["Time Require (Days)", m && formatNumber(m.timeRequiredDays)],
              ["Time Deficit (hour)", m && formatNumber(m.deficitHours)],
              ["Time Deficit (min)", m && formatNumber(m.deficitMin)],
              ["Gem Required", m && formatNumber(m.gems)],
              ["Which Levels to Gem", formatGemLevels(maxGemPlan)],
            ]}
          />
        </section>

        {/* ---------- Level Calculation ---------- */}
        <section className="calc-card">
          <h2>Level Calculation</h2>
          <Field label="# of hammers" {...bind(hammer, setHammer, "hammers")} />
          <Field label="Current Level" {...bind(hammer, setHammer, "current")} />
          <Results rows={[["Current Final Level", h && formatNumber(h.final)]]} />

          <h3>Level Desired Calculation</h3>
          <Field label="Desired Level" {...bind(hammer, setHammer, "desired")} />
          <Results
            rows={[
              ["Hammer Required", h && formatNumber(h.required)],
              ["Additional Hammer Require", h && formatNumber(h.additional)],
            ]}
          />
        </section>
      </div>
    </div>
  );
}