import { useEffect, useId, useMemo, useRef, useState } from "react";
import { characters } from "../data/character.js";
import CharacterCell from "../components/CharacterCell.jsx";
import { classGroups, trees } from "../data/classSkills";
import { MAX_LEVEL, scalingByName, skillValue } from "../data/skillScaling.js";
import { destinyEffectsFor } from "../util/destinyParser.js";
import { formatNumber, parseNumber } from "../util/divineMountainCalc.js";

const MAX_COMPANIONS = 8;
const TIERS = ["Mythic", "Legendary", "Epic", "Rare"];
const DESTINY_LEVELS = [0, 1, 2, 3, 4, 5];

// [key, label, default, kind]  kind: "pct" accepts 10 or 10%
const STATS = [
  ["health", "Health", "1920", "num"],
  ["damage", "Damage", "479", "num"],
  ["defense", "Defense", "10", "num"],
  ["atkSpeed", "Attack Speed", "1.5", "num"],
  ["critChance", "Critical Chance", "10%", "pct"],
  ["critDamage", "Critical Damage", "100%", "pct"],
  ["evasion", "Evasion", "0%", "pct"],
  ["block", "Chance to Block Damage", "0%", "pct"],
  ["ignoreDef", "Ignore Defense", "0%", "pct"],
  ["returnChance", "Return Damage Chance", "100%", "pct"],
  ["returnDamage", "Return Damage", "0", "num"],
  ["doubleAttack", "Chance for Double Attack", "0%", "pct"],
  ["pureChance", "Chance for Pure Damage", "0%", "pct"],
  ["affected", "Affected Damage", "0%", "pct"],
  ["healEvasion", "Healing on Evasion", "0%", "pct"],
  ["pureSkill", "Pure Skill Damage", "0", "num"],
  ["skillCritChance", "Skill Critical Chance", "0%", "pct"],
  ["skillCritDamage", "Skill Critical Damage", "50%", "pct"],
  ["skillDamage", "Skill Damage", "0%", "pct"],
  ["cooldown", "Cooldown", "50%", "pct"],
  ["splashDamage", "Splash Damage", "5", "num"],
  ["splashRadius", "Splash Radius", "0", "num"],
];

// What each skill unit means. flat = a plain number, not a percentage.
const UNITS = {
  dmg: { label: "of hero's damage" },
  dmgPerSec: { label: "of hero's damage per second" },
  maxHpPct: { label: "of hero's max health" },
  health: { label: "health", flat: true },
  skillCritChance: { label: "skill critical chance", buff: true },
  critChance: { label: "critical hit chance", buff: true },
  critDamage: { label: "critical damage", buff: true },
  def: { label: "defense", buff: true },
  atk: { label: "attack", buff: true },
  atkSpeed: { label: "attack speed", buff: true },
  evasion: { label: "evasion", buff: true },
  enemyAtk: { label: "enemy attack", buff: true },
  // destiny effects
  skillCritDamage: { label: "skill critical damage", buff: true },
  pureChance: { label: "pure damage chance", buff: true },
  block: { label: "damage block", buff: true },
  maxHp: { label: "max health", buff: true },
  buffDuration: { label: "buff duration", buff: true },
};

// ---------- helpers ----------

const num = (t) => parseNumber(String(t).replace("%", "")) ?? 0;
const pct = (t) => num(t) / 100;
const fmtSec = (s) => (s == null ? "-" : `${formatNumber(s, 2)}s`);
const fmtPct = (x) => `${formatNumber(x * 100, 1)}%`;
const orDash = (v) => (v == null || v === "" ? "-" : v);
// Duration buff: "20%", "20" and "0.2" all mean +20% (duration x 1.2).
// Without a % sign, a value of 1 or less is read as a fraction (0.2 = 20%).
const parseBonus = (text) => {
  const raw = String(text).trim();
  const n = parseNumber(raw.replace("%", "")) ?? 0;
  const v = raw.includes("%") || Math.abs(n) > 1 ? n / 100 : n;
  return Math.max(0, v);
};
const clampLevel = (v) => Math.min(MAX_LEVEL, Math.max(1, Math.floor(Number(v)) || 1));

const fmtValue = (unit, v) => {
  const u = UNITS[unit];
  return `${formatNumber(v, 1)}${u.flat ? "" : "%"} ${u.label}`;
};

// Typed stats (strings) -> numbers. "pct" stats become fractions (10% -> 0.1).
const parseStats = (typed) =>
  Object.fromEntries(
    STATS.map(([key, , , kind]) => [key, kind === "pct" ? pct(typed[key]) : num(typed[key])])
  );

const fmtStat = (kind, v) =>
  kind === "pct" ? fmtPct(v) : formatNumber(v, Number.isInteger(v) ? 0 : 2);

// ---------- reading skill data ----------

// Only companions that have scaling data can be used.
const roster = characters.filter((c) => scalingByName[c.name]);
const charByName = Object.fromEntries(roster.map((c) => [c.name, c]));

const scaledValue = (name, level) => skillValue(scalingByName[name], clampLevel(level));
const isDamage = (s) => s.unit === "dmg" || s.unit === "dmgPerSec";

// Destiny text from character.js: d0 is the ability, d1-d5 are the destiny steps.
const destinyText = (name, destiny) => {
  const text = charByName[name]?.[`d${destiny}`];
  return text == null ? null : String(text).replace(/\s*\n\s*/g, ", ");
};

// Everything one companion's toggle switches on: the main buff (grows with level) plus the
// effects read from her destiny text in character.js (flat, never scaled by level).
// value is in percent.
function buffEntries(c) {
  const sc = scalingByName[c.name];
  const entries = [];
  const mainStat = UNITS[sc.unit].buff ? sc.unit : null;
  if (mainStat) {
    entries.push({ unit: mainStat, value: scaledValue(c.name, c.level), dur: sc.dur });
  }
  for (const e of destinyEffectsFor(charByName[c.name], c.destiny, mainStat)) {
    entries.push({ unit: e.stat, value: e.value, dur: e.dur });
  }
  return entries;
}

// Toggled-on buffs, as { unit, v } with v as a fraction (25% -> 0.25).
const activeBuffs = (comps) =>
  comps
    .filter((c) => c.on)
    .flatMap(buffEntries)
    .map((b) => ({ unit: b.unit, v: b.value / 100 }));

// Your stats with the toggled buffs applied.
// % attack / defense / attack speed / max health multiply the stat; chances and crit damage add points.
// "enemyAtk" debuffs the enemy and "buffDuration" feeds the duration buff, so neither changes your stats.
function applyBuffs(base, buffs) {
  const sum = (unit) => buffs.filter((b) => b.unit === unit).reduce((t, b) => t + b.v, 0);
  return {
    ...base,
    health: base.health * (1 + sum("maxHp")),
    damage: base.damage * (1 + sum("atk")),
    defense: base.defense * (1 + sum("def")),
    atkSpeed: base.atkSpeed * (1 + sum("atkSpeed")),
    critChance: base.critChance + sum("critChance"),
    critDamage: base.critDamage + sum("critDamage"),
    skillCritChance: base.skillCritChance + sum("skillCritChance"),
    skillCritDamage: base.skillCritDamage + sum("skillCritDamage"),
    evasion: base.evasion + sum("evasion"),
    pureChance: base.pureChance + sum("pureChance"),
    block: base.block + sum("block"),
  };
}

const newCompanion = (name, extra = {}) => ({
  name,
  destiny: 0,
  level: MAX_LEVEL,
  on: false,
  ...extra,
});

const groupOf = (name) => classGroups.find((g) => g.name === name);

// ---------- small components ----------

function Field({ label, value, onChange }) {
  const id = useId();
  return (
    <div className="calc-field dmg-stat-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} autoComplete="off" />
    </div>
  );
}

function SelectField({ label, value, onChange, disabled = false, children }) {
  const id = useId();
  return (
    <div className="calc-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
    </div>
  );
}

function BuffTable({ rows, onToggle }) {
  return (
    <div className="dmg-table-wrap">
      <table className="dmg-table">
        <thead>
          <tr><th>Companion</th><th>Buff</th><th>Duration</th><th>On</th><th>Uptime</th><th>Buffed duration</th><th>Buffed uptime</th></tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={7} className="dmg-left">No companions added yet.</td></tr>
          )}
          {rows.map((c) => (
            <tr key={c.name}>
              <th scope="row"><CharacterCell name={c.name} /></th>
              <td className="dmg-left">{orDash(c.buff)}</td>
              <td>{c.duration == null ? "-" : `${c.duration}s`}</td>
              <td>
                <input
                  type="checkbox"
                  aria-label={`${c.name} buff on`}
                  checked={c.on}
                  disabled={!c.isBuff}
                  onChange={(e) => onToggle(c.name, e.target.checked)}
                />
              </td>
              <td>{c.uptime == null ? "-" : fmtPct(c.uptime)}</td>
              <td>{c.buffedDuration == null ? "-" : fmtSec(c.buffedDuration)}</td>
              <td>{c.uptimeBuffed == null ? "-" : fmtPct(c.uptimeBuffed)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SkillDamageTable({ rows, onToggle }) {
  return (
    <div className="dmg-table-wrap">
      <table className="dmg-table">
        <thead>
          <tr><th>Companion</th><th>Buff</th><th>On</th><th>Cooldown</th><th>Damage</th></tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={5} className="dmg-left">No companions added yet.</td></tr>
          )}
          {rows.map((c) => (
            <tr key={c.name}>
              <th scope="row"><CharacterCell name={c.name} /></th>
              <td className="dmg-left">{orDash(c.buff)}</td>
              <td>
                <input
                  type="checkbox"
                  aria-label={`${c.name} buff on`}
                  checked={c.on}
                  disabled={!c.isBuff}
                  onChange={(e) => onToggle(c.name, e.target.checked)}
                />
              </td>
              <td>{fmtSec(c.cooldown)}</td>
              <td>{c.damage == null ? "N/A" : formatNumber(c.damage)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ---------- component ----------

export default function DamageCalculator() {
  // Nothing is selected at the start.
  const [cls, setCls] = useState("");
  const [level, setLevel] = useState(null);
  const [comps, setComps] = useState([]);
  const [stats, setStats] = useState(Object.fromEntries(STATS.map(([k, , d]) => [k, d])));
  const [durationBonus, setDurationBonus] = useState("20%");
  const [picking, setPicking] = useState(false);
  const companionRef = useRef(null);

  // Close the companion picker on Escape or a click outside the Companion card.
  useEffect(() => {
    if (!picking) return undefined;
    const onDown = (e) => {
      if (companionRef.current && !companionRef.current.contains(e.target)) setPicking(false);
    };
    const onKey = (e) => e.key === "Escape" && setPicking(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [picking]);

  const group = groupOf(cls) ?? null;
  const levels = group ? group.rows.map((r) => r.level) : [];
  const classRow = group && level != null ? group.rows.find((r) => r.level === level) ?? null : null;

  const chooseClass = (name) => {
    const next = groupOf(name);
    if (!next) return;
    setCls(name);
    if (!next.rows.some((r) => r.level === level)) setLevel(null);
  };

  const setStat = (key, v) => setStats({ ...stats, [key]: v });
  const updateComp = (name, patch) => setComps(comps.map((c) => (c.name === name ? { ...c, ...patch } : c)));
  const addComp = (name) => {
    if (!name || comps.length >= MAX_COMPANIONS) return;
    setComps([...comps, newCompanion(name)]);
    setPicking(false);
  };
  const removeComp = (name) => setComps(comps.filter((c) => c.name !== name));
  const toggleBuff = (name, on) => updateComp(name, { on });

  const available = roster.filter((c) => !comps.some((x) => x.name === c.name));

  const { rows, base, after, destinyDuration } = useMemo(() => {
    const base = parseStats(stats);
    const buffs = activeBuffs(comps);
    const after = applyBuffs(base, buffs);
    // Some destiny bonuses (Equiria, Raven D5) add to the duration buff.
    const destinyDuration = buffs
      .filter((b) => b.unit === "buffDuration")
      .reduce((t, b) => t + b.v, 0);
    const bonus = parseBonus(durationBonus) + destinyDuration;

    const rows = comps.map((c) => {
      const sc = scalingByName[c.name];
      const value = scaledValue(c.name, c.level);
      const entries = buffEntries(c);
      const cooldown = sc.cd / (1 + after.cooldown);
      // Buff duration: the longest timed buff, else the skill's own duration (damage over time).
      const timed = entries.map((e) => e.dur).filter((d) => d != null);
      const duration = timed.length > 0 ? Math.max(...timed) : sc.dur;
      const uptime = duration == null ? null : Math.min(1, duration / cooldown);
      const buffedDuration = duration == null ? null : duration * (1 + bonus);

      // Skill damage = attack x base value x (1 + level bonus). "value" already holds
      // base x (1 + level bonus) as a percent, so divide by 100. Damage-per-second
      // skills deal that every second for their full duration.
      const damage = isDamage(sc)
        ? after.damage * (value / 100) * (sc.unit === "dmgPerSec" ? sc.dur ?? 1 : 1)
        : null;

      return {
        ...c,
        value,
        valueText: fmtValue(sc.unit, value),
        destinyText: destinyText(c.name, c.destiny),
        isBuff: entries.length > 0,
        cooldown,
        duration,
        uptime,
        buffedDuration,
        uptimeBuffed: buffedDuration == null ? null : Math.min(1, buffedDuration / cooldown),
        buff: entries.length > 0 ? entries.map((e) => fmtValue(e.unit, e.value)).join(", ") : null,
        damage,
      };
    });

    return { rows, base, after, destinyDuration };
  }, [stats, comps, durationBonus]);

  return (
    <div className="page page-xl">
      <h1>Damage Calculator</h1>
      <p className="dash-sub">Pick a class and add companions. Results update as you change them.</p>

      <section className="calc-card calc-card-lg dmg-shell">
        {/* Row 1: Character | Companion | Your Stats */}
        <div className="dmg-row dmg-row-top">
          <div className="calc-card">
            <h2>Character</h2>
            <SelectField label="Class" value={cls} onChange={chooseClass}>
              <option value="" disabled>Choose a class...</option>
              {trees.map((tree) => (
                <optgroup key={tree} label={tree}>
                  {classGroups
                    .filter((g) => g.tree === tree)
                    .map((g) => (
                      <option key={g.name} value={g.name}>{g.name}</option>
                    ))}
                </optgroup>
              ))}
            </SelectField>
            <SelectField
              label="Level"
              value={level == null ? "" : String(level)}
              onChange={(v) => setLevel(v === "" ? null : Number(v))}
              disabled={!group}
            >
              <option value="" disabled>{group ? "Choose a level..." : "Choose a class first"}</option>
              {levels.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </SelectField>

            <dl className="calc-results">
              {[
                ["Skill", classRow?.skill],
                ["Cooldown", classRow?.cooldown],
                ["Damage", classRow?.damage],
                ["Buff", classRow?.buff],
                ["Heal", classRow?.heal],
                ["Passives", classRow?.passive?.join(", ")],
              ].map(([label, value]) => (
                <div key={label} className="calc-result">
                  <dt>{label}</dt>
                  <dd>{orDash(value)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="calc-card" ref={companionRef}>
            <h2>Companion ({comps.length}/{MAX_COMPANIONS})</h2>
            <div className="dmg-table-wrap">
              <table className="dmg-table">
                <thead>
                  <tr>
                    <th>Companion</th>
                    <th>Destiny</th>
                    <th>Level (1-{MAX_LEVEL})</th>
                    <th>Skill value</th>
                    <th>Destiny effect</th>
                    <th>
                      <button
                        type="button"
                        className="dmg-add"
                        aria-label="Add companion"
                        aria-expanded={picking}
                        aria-controls="dmg-picker"
                        title={comps.length >= MAX_COMPANIONS ? "Companion limit reached" : "Add companion"}
                        disabled={comps.length >= MAX_COMPANIONS}
                        onClick={() => setPicking(!picking)}
                      >
                        +
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.length === 0 && (
                    <tr><td colSpan={6} className="dmg-left">No companions added yet.</td></tr>
                  )}
                  {rows.map((c) => (
                    <tr key={c.name}>
                      <th scope="row"><CharacterCell name={c.name} /></th>
                      <td>
                        <select
                          aria-label={`${c.name} destiny`}
                          value={c.destiny}
                          onChange={(e) => updateComp(c.name, { destiny: Number(e.target.value) })}
                        >
                          {DESTINY_LEVELS.map((d) => (
                            <option key={d} value={d}>D{d}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <input
                          type="number"
                          min={1}
                          max={MAX_LEVEL}
                          aria-label={`${c.name} level`}
                          value={c.level}
                          onChange={(e) => updateComp(c.name, { level: e.target.value })}
                          onBlur={() => updateComp(c.name, { level: clampLevel(c.level) })}
                        />
                      </td>
                      <td className="dmg-left">{c.valueText}</td>
                      <td className="dmg-left">{orDash(c.destinyText)}</td>
                      <td>
                        <button
                          type="button"
                          className="dmg-remove"
                          aria-label={`Remove ${c.name}`}
                          onClick={() => removeComp(c.name)}
                        >
                          &times;
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {picking && (
              <div className="dmg-picker" id="dmg-picker" role="group" aria-label="Choose a companion">
                {TIERS.map((tier) => {
                  const list = available.filter((c) => c.tier === tier);
                  return list.length > 0 ? (
                    <div key={tier} className="dmg-picker-group">
                      <h3 className="dmg-picker-title">{tier}</h3>
                      <div className="dmg-picker-list">
                        {list.map((c) => (
                          <button key={c.name} type="button" className="dmg-picker-item" onClick={() => addComp(c.name)}>
                            <CharacterCell name={c.name} />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null;
                })}
                {available.length === 0 && <p className="calc-hint">Every companion is already added.</p>}
              </div>
            )}
          </div>

          <aside className="calc-card dmg-stat-card" aria-label="Your Stats">
            <h2>Your Stats</h2>
            <p className="calc-hint">Type your stats. After buffs shows them with the toggled buffs applied.</p>
            <div className="dmg-table-wrap dmg-stat-wrap">
              <table className="dmg-table">
                <thead>
                  <tr><th>Stat</th><th>Yours</th><th>After buffs</th></tr>
                </thead>
                <tbody>
                  {STATS.map(([key, label, , kind]) => {
                    const changed = Math.abs(after[key] - base[key]) > 1e-9;
                    return (
                      <tr key={key}>
                        <th scope="row">{label}</th>
                        <td>
                          <input
                            aria-label={label}
                            value={stats[key]}
                            onChange={(e) => setStat(key, e.target.value)}
                            autoComplete="off"
                          />
                        </td>
                        <td className={changed ? "dmg-buffed" : undefined}>{fmtStat(kind, after[key])}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </aside>
        </div>

        {/* Row 2: Companion Skill Damage | Buffs */}
        <div className="dmg-row dmg-row-bottom">
          <div className="calc-card">
            <h2>Companion Skill Damage</h2>
            <p className="calc-hint">
              Damage = your attack (Damage stat after buffs) x the skill value at the companion's level.
              Damage-over-time skills count their full duration. Turn a buff on to apply it to your stats.
            </p>
            <SkillDamageTable rows={rows} onToggle={toggleBuff} />
          </div>

          <div className="calc-card">
            <h2>Buffs</h2>
            <Field label="Duration buff (%)" value={durationBonus} onChange={setDurationBonus} />
            {destinyDuration > 0 && (
              <p className="calc-hint">Includes +{fmtPct(destinyDuration)} from companion destiny bonuses.</p>
            )}
            <BuffTable rows={rows} onToggle={toggleBuff} />
          </div>
        </div>
      </section>
    </div>
  );
}