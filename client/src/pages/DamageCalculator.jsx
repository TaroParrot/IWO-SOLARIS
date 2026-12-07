import { useId, useMemo, useState } from "react";
import { characters } from "../data/character.js";
import { classGroups, trees } from "../data/classSkills";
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
const KIND = Object.fromEntries(STATS.map(([key, , , kind]) => [key, kind]));

// ---------- helpers ----------

const num = (t) => parseNumber(String(t).replace("%", "")) ?? 0;
const pct = (t) => num(t) / 100;
const fmtSec = (s) => (s == null ? "-" : `${formatNumber(s, 2)}s`);
const fmtPct = (x) => `${formatNumber(x * 100, 1)}%`;
const orDash = (v) => (v == null || v === "" ? "-" : v);

// ---------- reading character.js rows ----------

const charByName = Object.fromEntries(characters.map((c) => [c.name, c]));

const baseCooldown = (c) => {
  const n = parseFloat(c.cd);
  return Number.isFinite(n) ? n : null;
};
// "... for 10sec" / "for 8 sec" / "for 7s" in the ability text (d0). "for ?s" gives null.
const durationOf = (c) => {
  const m = String(c.d0 ?? "").match(/for\s*(\d+(?:\.\d+)?)\s*(?:s|sec)/i);
  return m ? Number(m[1]) : null;
};
const hasDamageSkill = (c) => /aoe|single target/i.test(c.d0 ?? "");
// "1511% AOE damage" starts with the skill %, so use it as the default
const defaultSkillPct = (c) => String(c.d0 ?? "").match(/^\s*(\d+(?:\.\d+)?)%/)?.[1] ?? "0";
const buffLines = (c) => String(c.d0 ?? "").split("\n").filter((l) => /\bfor\b/i.test(l));

// Only buffs with a number in the text can be applied.
function buffEffects(c) {
  const fx = { dmg: 0, skillCritChance: 0, skillCritDamage: 0 };
  for (const line of buffLines(c)) {
    const get = (re) => (line.match(re) ? Number(line.match(re)[1]) / 100 : 0);
    fx.skillCritChance += get(/(\d+(?:\.\d+)?)%\s*skill crit chance/i);
    fx.skillCritDamage += get(/(\d+(?:\.\d+)?)%\s*skill crit damage/i);
    fx.dmg += get(/(\d+(?:\.\d+)?)%\s*(?:dmg|damage)\s+for/i);
  }
  return fx;
}

const newCompanion = (name, extra = {}) => ({
  name,
  destiny: 1,
  skillPct: defaultSkillPct(charByName[name]),
  on: false,
  ...extra,
});

const START = [
  ["Miyuki", {}],
  ["Tara", { destiny: 5, on: true }],
  ["Adora", {}],
  ["Josephine", {}],
  ["Rosalinda", { on: true }],
  ["Uzura", {}],
  ["Shana", {}],
  ["Kasumi", {}],
].filter(([name]) => charByName[name]);

const groupOf = (name) => classGroups.find((g) => g.name === name);

/**
 * ASSUMPTION: your sheet only had values for these cells, so this is a placeholder.
 * Replace with your real formula. Returns { min, max, avg } for one companion skill.
 * min = hit without crit, max = crit hit, avg = crit-chance weighted.
 */
function skillHit({ damage, skillPct, skillDamage, pureSkill, critChance, critDamage }) {
  const base = damage * (skillPct / 100) * (1 + skillDamage) + pureSkill;
  return { min: base, max: base * (1 + critDamage), avg: base * (1 + critChance * critDamage) };
}

// ---------- small components ----------

function Field({ label, value, onChange }) {
  const id = useId();
  return (
    <div className="calc-field">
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
    const available = next.rows.map((r) => r.level);
    setCls(name);
    if (!available.includes(level)) setLevel(available[available.length - 1]);
  };

  const setStat = (key, v) => setStats({ ...stats, [key]: v });
  const updateComp = (name, patch) => setComps(comps.map((c) => (c.name === name ? { ...c, ...patch } : c)));
  const addComp = (name) => name && comps.length < MAX_COMPANIONS && setComps([...comps, newCompanion(name)]);
  const removeComp = (name) => setComps(comps.filter((c) => c.name !== name));

  const available = characters.filter((c) => !comps.some((x) => x.name === c.name));

  const rows = useMemo(() => {
    const s = Object.fromEntries(Object.entries(stats).map(([k, v]) => [k, KIND[k] === "pct" ? pct(v) : num(v)]));
    const bonus = pct(durationBonus);

    const active = comps.filter((c) => c.on).map((c) => buffEffects(charByName[c.name]));
    const sum = (key) => active.reduce((t, fx) => t + fx[key], 0);
    const damage = s.damage * (1 + sum("dmg"));
    const critChance = s.skillCritChance + sum("skillCritChance");
    const critDamage = s.skillCritDamage + sum("skillCritDamage");

    return comps.map((c) => {
      const data = charByName[c.name];
      const base = baseCooldown(data);
      const cooldown = base == null ? null : base / (1 + s.cooldown);
      const duration = durationOf(data);
      const uptime = duration == null || cooldown == null ? null : Math.min(1, duration / cooldown);
      return {
        ...c,
        cooldown,
        duration,
        uptime,
        uptimeBuffed: uptime == null ? null : Math.min(1, uptime * (1 + bonus)),
        buff: buffLines(data).join(", ").replace(/\s+/g, " "),
        hit: hasDamageSkill(data)
          ? skillHit({
              damage,
              skillPct: num(c.skillPct),
              skillDamage: s.skillDamage,
              pureSkill: s.pureSkill,
              critChance,
              critDamage,
            })
          : null,
      };
    });
  }, [stats, comps, durationBonus]);

  return (
    <div className="page page-xl">
      <h1>Damage Calculator</h1>
      <p className="dash-sub">Fill in your stats. Results update as you type.</p>

      <div className="calc-grid">
        {/* ---------- Character ---------- */}
        <section className="calc-card">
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

          <h3>Companions ({comps.length}/{MAX_COMPANIONS})</h3>
          <div className="dmg-table-wrap">
            <table className="dmg-table">
              <thead>
                <tr><th>Companion</th><th>Destiny</th><th>Skill %</th><th><span className="sr-only">Remove</span></th></tr>
              </thead>
              <tbody>
                {comps.map((c) => (
                  <tr key={c.name}>
                    <th scope="row">{c.name}</th>
                    <td>
                      <select aria-label={`${c.name} destiny`} value={c.destiny} onChange={(e) => updateComp(c.name, { destiny: Number(e.target.value) })}>
                        {DESTINY_LEVELS.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </td>
                    <td><input aria-label={`${c.name} skill %`} value={c.skillPct} onChange={(e) => updateComp(c.name, { skillPct: e.target.value })} /></td>
                    <td><button type="button" className="dmg-remove" aria-label={`Remove ${c.name}`} onClick={() => removeComp(c.name)}>&times;</button></td>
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
                      <td className="dmg-left">{orDash(c.buff)}</td>
                      <td>{c.duration == null ? "-" : `${c.duration}s`}</td>
                      <td>
                        <input type="checkbox" aria-label={`${c.name} buff on`} checked={c.on} onChange={(e) => updateComp(c.name, { on: e.target.checked })} />
                      </td>
                      <td>{c.uptime == null ? "-" : fmtPct(c.uptime)}</td>
                      <td>{c.uptimeBuffed == null ? "-" : fmtPct(c.uptimeBuffed)}</td>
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