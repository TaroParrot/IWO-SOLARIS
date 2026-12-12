import { useId, useMemo, useState } from "react";
import { characters } from "../data/character.js";
import { classGroups, trees } from "../data/classSkills";
import { MAX_LEVEL, scalingByName, skillValue } from "../data/skillScaling.js";
import { formatNumber, parseNumber } from "../util/divineMountainCalc.js";
import "./DamageCalculator.css";

const MAX_COMPANIONS = 8;
const TIERS = ["Mythic", "Legendary", "Epic", "Rare"];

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
const KIND = Object.fromEntries(STATS.map(([key, , , kind]) => [key, kind]));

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
};

// ---------- helpers ----------

const num = (t) => parseNumber(String(t).replace("%", "")) ?? 0;
const pct = (t) => num(t) / 100;
const fmtSec = (s) => (s == null ? "-" : `${formatNumber(s, 2)}s`);
const fmtPct = (x) => `${formatNumber(x * 100, 1)}%`;
const orDash = (v) => (v == null || v === "" ? "-" : v);
const clampLevel = (v) => Math.min(MAX_LEVEL, Math.max(1, Math.floor(Number(v)) || 1));

const fmtValue = (unit, v) => {
  const u = UNITS[unit];
  return `${formatNumber(v, 1)}${u.flat ? "" : "%"} ${u.label}`;
};

// ---------- reading skill data ----------

// Only companions that have scaling data can be used.
const roster = characters.filter((c) => scalingByName[c.name]);
const charByName = Object.fromEntries(roster.map((c) => [c.name, c]));

const scaledValue = (name, level) => skillValue(scalingByName[name], clampLevel(level));
const isDamage = (s) => s.unit === "dmg" || s.unit === "dmgPerSec";

// Buffs that change the damage calculation when toggled on.
function buffEffects(name, level) {
  const s = scalingByName[name];
  const v = scaledValue(name, level) / 100;
  return {
    dmg: s.unit === "atk" ? v : 0,
    skillCritChance: s.unit === "skillCritChance" ? v : 0,
    skillCritDamage: s.unit === "skillCritDamage" ? v : 0,
  };
}

const newCompanion = (name, extra = {}) => ({
  name,
  level: MAX_LEVEL,
  on: false,
  ...extra,
});

const START = [
  ["Miyuki", {}],
  ["Tara", { on: true }],
  ["Adora", {}],
  ["Josephine", {}],
  ["Rosalinda von Eisenthal", { on: true }],
  ["Uzura", {}],
  ["Shana", {}],
  ["Lady Kasumi", {}],
].filter(([name]) => charByName[name]);

const groupOf = (name) => classGroups.find((g) => g.name === name);

/**
- ASSUMPTION: placeholder hit formula. Replace with your real one.
- Returns { min, max, avg }. min = no crit, max = crit, avg = crit-chance weighted.
 */
function skillHit({ damage, skillPct, skillDamage, pureSkill, critChance, critDamage }) {
  const base = damage * (skillPct / 100) * (1 + skillDamage) + pureSkill;
  return { min: base, max: base * (1 + critDamage), avg: base * (1 + critChance * critDamage) };
}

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

function SelectField({ label, value, onChange, children }) {
  const id = useId();
  return (
    <div className="calc-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
    </div>
  );
}

// ---------- component ----------

export default function DamageCalculator() {
  const [cls, setCls] = useState(groupOf("Legendary Sniper") ? "Legendary Sniper" : classGroups[0].name);
  const [level, setLevel] = useState(60);
  const [stats, setStats] = useState(Object.fromEntries(STATS.map(([k, , d]) => [k, d])));
  const [comps, setComps] = useState(START.map(([name, extra]) => newCompanion(name, extra)));
  const [durationBonus, setDurationBonus] = useState("20%");

  const group = groupOf(cls) ?? classGroups[0];
  const levels = group.rows.map((r) => r.level);
  const classRow = group.rows.find((r) => r.level === level) ?? group.rows[group.rows.length - 1];

  const chooseClass = (name) => {
    const next = groupOf(name);
    const availableLevels = next.rows.map((r) => r.level);
    setCls(name);
    if (!availableLevels.includes(level)) setLevel(availableLevels[availableLevels.length - 1]);
  };

  const setStat = (key, v) => setStats({ ...stats, [key]: v });
  const updateComp = (name, patch) => setComps(comps.map((c) => (c.name === name ? { ...c, ...patch } : c)));
  const addComp = (name) => name && comps.length < MAX_COMPANIONS && setComps([...comps, newCompanion(name)]);
  const removeComp = (name) => setComps(comps.filter((c) => c.name !== name));

  const available = roster.filter((c) => !comps.some((x) => x.name === c.name));

  const rows = useMemo(() => {
    const s = Object.fromEntries(Object.entries(stats).map(([k, v]) => [k, KIND[k] === "pct" ? pct(v) : num(v)]));
    const bonus = pct(durationBonus);

    const active = comps.filter((c) => c.on).map((c) => buffEffects(c.name, c.level));
    const sum = (key) => active.reduce((t, fx) => t + fx[key], 0);
    const damage = s.damage * (1 + sum("dmg"));
    const critChance = Math.min(1, s.skillCritChance + sum("skillCritChance"));
    const critDamage = s.skillCritDamage + sum("skillCritDamage");

    return comps.map((c) => {
      const sc = scalingByName[c.name];
      const value = scaledValue(c.name, c.level);
      const cooldown = sc.cd / (1 + s.cooldown);
      const duration = sc.dur;
      const uptime = duration == null ? null : Math.min(1, duration / cooldown);
      const isBuff = !!UNITS[sc.unit].buff;
      // damage-per-second skills deal their value every second for the full duration
      const skillPct = sc.unit === "dmgPerSec" ? value * (duration ?? 1) : value;

      return {
        ...c,
        value,
        valueText: fmtValue(sc.unit, value),
        isBuff,
        cooldown,
        duration,
        uptime,
        uptimeBuffed: uptime == null ? null : Math.min(1, uptime * (1 + bonus)),
        buff: isBuff ? fmtValue(sc.unit, value) : null,
        hit: isDamage(sc)
          ? skillHit({
              damage,
              skillPct,
              skillDamage: s.skillDamage,
              pureSkill: s.pureSkill,
              critChance,
              critDamage,
            })
          : null,
      };
    });
  }, [stats, comps, durationBonus]);

  const rowByName = Object.fromEntries(rows.map((r) => [r.name, r]));

  return (
    <div className="page page-xl">
      <h1>Damage Calculator</h1>
      <p className="dash-sub">Fill in your stats. Results update as you type.</p>

      <section className="calc-card calc-card-lg dmg-shell">
        {/* Row 1: Character | Companion | Compact Your Stats */}
        <div className="dmg-row dmg-row-top">
          <div className="calc-card">
            <h2>Character</h2>
            <SelectField label="Class" value={cls} onChange={chooseClass}>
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
            <SelectField label="Level" value={String(classRow.level)} onChange={(v) => setLevel(Number(v))}>
              {levels.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </SelectField>

            <dl className="calc-results">
              {[
                ["Skill", classRow.skill],
                ["Cooldown", classRow.cooldown],
                ["Damage", classRow.damage],
                ["Buff", classRow.buff],
                ["Heal", classRow.heal],
                ["Passives", classRow.passive?.join(", ")],
              ].map(([label, value]) => (
                <div key={label} className="calc-result">
                  <dt>{label}</dt>
                  <dd>{orDash(value)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="calc-card">
            <h2>Companion ({comps.length}/{MAX_COMPANIONS})</h2>
            <div className="dmg-table-wrap">
              <table className="dmg-table">
                <thead>
                  <tr>
                    <th>Companion</th>
                    <th>Level (1-{MAX_LEVEL})</th>
                    <th>Skill value</th>
                    <th><span className="sr-only">Remove</span></th>
                  </tr>
                </thead>
                <tbody>
                  {comps.map((c) => (
                    <tr key={c.name}>
                      <th scope="row">{c.name}</th>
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
                      <td className="dmg-left">{rowByName[c.name].valueText}</td>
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
            <SelectField
              label={comps.length >= MAX_COMPANIONS ? "Companion limit reached" : "Add companion"}
              value=""
              onChange={addComp}
            >
              <option value="" disabled={comps.length >= MAX_COMPANIONS}>
                {comps.length >= MAX_COMPANIONS ? "Remove one to add another" : "Choose a companion..."}
              </option>
              {comps.length < MAX_COMPANIONS &&
                TIERS.map((tier) => {
                  const list = available.filter((c) => c.tier === tier);
                  return list.length > 0 ? (
                    <optgroup key={tier} label={tier}>
                      {list.map((c) => (
                        <option key={c.name} value={c.name}>{c.name}</option>
                      ))}
                    </optgroup>
                  ) : null;
                })}
            </SelectField>
          </div>

          <aside className="calc-card dmg-stat-card" aria-label="Your Stats">
            <h2>Your Stats</h2>
            <div className="dmg-stat-grid">
              {STATS.map(([key, label]) => (
                <Field key={key} label={label} value={stats[key]} onChange={(v) => setStat(key, v)} />
              ))}
            </div>
          </aside>
        </div>

        {/* Row 2: Companion Skill Damage | Buffs Toggle */}
        <div className="dmg-row dmg-row-bottom">
          <div className="calc-card">
            <h2>Companion Skill Damage</h2>
            <p className="calc-hint">
              Single target, buffs applied when toggled. Damage-per-second skills count their full duration.
              Average does not account for ability uptime.
            </p>
            <div className="dmg-table-wrap">
              <table className="dmg-table">
                <thead>
                  <tr><th>Companion</th><th>Cooldown</th><th>Min</th><th>Max</th><th>Avg</th></tr>
                </thead>
                <tbody>
                  {rows.map((c) => (
                    <tr key={c.name}>
                      <th scope="row">{c.name}</th>
                      <td>{fmtSec(c.cooldown)}</td>
                      <td>{c.hit ? formatNumber(c.hit.min) : "N/A"}</td>
                      <td>{c.hit ? formatNumber(c.hit.max) : "N/A"}</td>
                      <td>{c.hit ? formatNumber(c.hit.avg) : "N/A"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="calc-card">
            <h2>Buffs</h2>
            <Field label="Duration buff" value={durationBonus} onChange={setDurationBonus} />
            <div className="dmg-table-wrap">
              <table className="dmg-table">
                <thead>
                  <tr><th>Companion</th><th>Buff</th><th>Duration</th><th>On</th><th>Uptime</th><th>With duration buff</th></tr>
                </thead>
                <tbody>
                  {rows.map((c) => (
                    <tr key={c.name}>
                      <th scope="row">{c.name}</th>
                      <td className="dmg-left">{orDash(c.buff)}</td>
                      <td>{c.duration == null ? "-" : `${c.duration}s`}</td>
                      <td>
                        <input
                          type="checkbox"
                          aria-label={`${c.name} buff on`}
                          checked={c.on}
                          disabled={!c.isBuff}
                          onChange={(e) => updateComp(c.name, { on: e.target.checked })}
                        />
                      </td>
                      <td>{c.uptime == null ? "-" : fmtPct(c.uptime)}</td>
                      <td>{c.uptimeBuffed == null ? "-" : fmtPct(c.uptimeBuffed)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}