import { useId, useMemo, useState } from "react";
import { formatNumber, parseNumber } from "../util/divineMountainCalc.js";

// ---------- data (edit freely) ----------

// baseCd = cooldown in seconds before the Cooldown stat; duration = buff seconds.
// skill: true if the companion has a damage skill (shows Min / Max / Avg).
const COMPANIONS = [
  { name: "Sakuya", baseCd: null, skill: false, duration: null, buff: "-", toggle: false },
  { name: "Miyuki", baseCd: 15, skill: false, duration: null, buff: "% Crit chance buff", toggle: false, destiny: 1 },
  { name: "Tara", baseCd: 15, skill: false, duration: null, buff: "-", toggle: true, destiny: 5 },
  { name: "Adora", baseCd: 20, skill: false, duration: 8, buff: "20% Skill Crit Chance, 20% Skill Crit Damage", toggle: false, destiny: 1 },
  { name: "Josephine", baseCd: 25, skill: true, duration: 10, buff: "19% Damage", toggle: false, destiny: 1 },
  { name: "Rosalinda", baseCd: 14, skill: true, duration: 7, buff: "% Pure damage", toggle: true, destiny: 1 },
  { name: "Uzura", baseCd: 15, skill: true, duration: null, buff: "-", toggle: false, destiny: 1 },
  { name: "Shana", baseCd: 20, skill: true, duration: 3, buff: "% AOE DOT", toggle: false, destiny: 1 },
  { name: "Kasumi", baseCd: 20, skill: false, duration: 10, buff: "5% Dodge, 5% Atk Speed", toggle: false, destiny: 1 },
];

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

// ---------- helpers ----------

const num = (t) => parseNumber(String(t).replace("%", "")) ?? 0;
const pct = (t) => num(t) / 100;

/**
 * ASSUMPTION: your sheet only had values for these cells, so this is a placeholder.
 * Replace with your real formula. Returns { min, max, avg } for one companion skill.
 * min = hit without crit, max = crit hit, avg = crit-chance weighted.
 */
function skillHit({ damage, skillPct, skillDamage, pureSkill, critChance, critDamage }) {
  const base = damage * (skillPct / 100) * (1 + skillDamage) + pureSkill;
  const min = base;
  const max = base * (1 + critDamage);
  return { min, max, avg: base * (1 + critChance * critDamage) };
}

function Field({ label, value, onChange }) {
  const id = useId();
  return (
    <div className="calc-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} value={value} onChange={(e) => onChange(e.target.value)} autoComplete="off" />
    </div>
  );
}

const fmtSec = (s) => (s == null ? "-" : `${formatNumber(s, 2)}s`);
const fmtPct = (x) => `${formatNumber(x * 100, 1)}%`;

// ---------- component ----------

export default function DamageCalculator() {
  const [cls, setCls] = useState("Legendary Sniper");
  const [level, setLevel] = useState("60");
  const [stats, setStats] = useState(Object.fromEntries(STATS.map(([k, , d]) => [k, d])));
  const [comp, setComp] = useState(
    Object.fromEntries(COMPANIONS.map((c) => [c.name, { destiny: String(c.destiny ?? ""), skillPct: "0", on: c.toggle }]))
  );
  const [durationBonus, setDurationBonus] = useState("20%");

  const setStat = (key, v) => setStats({ ...stats, [key]: v });
  const setComp1 = (name, patch) => setComp({ ...comp, [name]: { ...comp[name], ...patch } });

  const rows = useMemo(() => {
    const s = Object.fromEntries(Object.entries(stats).map(([k, v]) => [k, KIND[k] === "pct" ? pct(v) : num(v)]));
    const cd = 1 + s.cooldown;
    const bonus = pct(durationBonus);

    // uptime = duration / cooldown, capped at 100%; "with duration buff" adds the duration bonus
    const info = COMPANIONS.map((c) => {
      const cooldown = c.baseCd == null ? null : c.baseCd / cd;
      const uptime = c.duration == null || cooldown == null ? 0 : Math.min(1, c.duration / cooldown);
      return { ...c, cooldown, uptime, uptimeBuffed: Math.min(1, uptime * (1 + bonus)) };
    });

    // Only buffs with known numbers are applied (when toggled on).
    const adora = comp.Adora.on;
    const josephine = comp.Josephine.on;
    const critChance = s.skillCritChance + (adora ? 0.2 : 0);
    const critDamage = s.skillCritDamage + (adora ? 0.2 : 0);
    const damage = s.damage * (josephine ? 1.19 : 1);

    return info.map((c) => ({
      ...c,
      hit: c.skill
        ? skillHit({
            damage,
            skillPct: num(comp[c.name].skillPct),
            skillDamage: s.skillDamage,
            pureSkill: s.pureSkill,
            critChance,
            critDamage,
          })
        : null,
    }));
  }, [stats, comp, durationBonus]);

  return (
    <div className="page page-xl">
      <h1>Damage Calculator</h1>
      <p className="dash-sub">Fill in your stats. Results update as you type.</p>

      <div className="calc-grid">
        {/* ---------- Character ---------- */}
        <section className="calc-card">
          <h2>Character</h2>
          <Field label="Class" value={cls} onChange={setCls} />
          <Field label="Level" value={level} onChange={setLevel} />

          <h3>Companions</h3>
          <div className="dmg-table-wrap">
            <table className="dmg-table">
              <thead>
                <tr><th>Companion</th><th>Destiny</th><th>Skill %</th></tr>
              </thead>
              <tbody>
                {COMPANIONS.filter((c) => c.destiny != null).map((c) => (
                  <tr key={c.name}>
                    <th scope="row">{c.name}</th>
                    <td><input aria-label={`${c.name} destiny`} value={comp[c.name].destiny} onChange={(e) => setComp1(c.name, { destiny: e.target.value })} /></td>
                    <td><input aria-label={`${c.name} skill %`} value={comp[c.name].skillPct} onChange={(e) => setComp1(c.name, { skillPct: e.target.value })} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---------- Your stats ---------- */}
        <section className="calc-card">
          <h2>Your Stats</h2>
          {STATS.map(([key, label]) => (
            <Field key={key} label={label} value={stats[key]} onChange={(v) => setStat(key, v)} />
          ))}
        </section>

        {/* ---------- Results ---------- */}
        <div className="calc-col">
          <section className="calc-card">
            <h2>Companion Skill Damage</h2>
            <p className="calc-hint">Single target, buffs applied when toggled. Average does not account for ability uptime.</p>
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
          </section>

          <section className="calc-card">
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
                      <td className="dmg-left">{c.buff}</td>
                      <td>{c.duration == null ? "-" : `${c.duration}s`}</td>
                      <td>
                        <input
                          type="checkbox"
                          aria-label={`${c.name} buff on`}
                          checked={comp[c.name].on}
                          onChange={(e) => setComp1(c.name, { on: e.target.checked })}
                        />
                      </td>
                      <td>{c.duration == null ? "-" : fmtPct(c.uptime)}</td>
                      <td>{c.duration == null ? "-" : fmtPct(c.uptimeBuffed)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}