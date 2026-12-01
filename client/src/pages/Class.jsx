import { useState } from "react";
import { classGroups, trees } from "../data/classSkills.js";

// "400% AoE Dmg" -> big "400%", rest "AoE Dmg"
function splitPercent(text) {
  const m = text.match(/^(\d+%)\s*(.*)$/);
  return m ? { big: m[1], rest: m[2] } : { big: null, rest: text };
}

function Stat({ label, value }) {
  const { big, rest } = splitPercent(value);
  return (
    <div className="stat">
      <span className="stat-label">{label}</span>
      <span className="stat-value">
        {big && <strong>{big}</strong>} {rest}
      </span>
    </div>
  );
}

function Level({ row, prev }) {
  const newSkill = prev && prev.skill !== row.skill;
  const prevPassives = prev?.passive ?? [];

  return (
    <article className="level">
      <div className="level-badge" aria-label={`Level ${row.level}`}>
        <span>Lv</span>
        <strong>{row.level}</strong>
      </div>

      <div className="level-skill">
        <h3 className="skill-name">
          {row.skill}
          {newSkill && <span className="tag-new">New skill</span>}
        </h3>
        {row.cooldown && <span className="cooldown">Cooldown {row.cooldown}</span>}
      </div>

      <div className="level-stats">
        {row.damage && <Stat label="Damage" value={row.damage} />}
        {row.buff && <Stat label="Buff" value={row.buff} />}
        {row.heal && <Stat label="Heals" value={row.heal} />}
      </div>

      <div className="level-passives">
        <span className="stat-label">Passive</span>
        {row.passive ? (
          <div className="passive-list">
            {row.passive.map((line) => {
              const changed = prev && !prevPassives.includes(line);
              return (
                <span key={line} className={`passive${changed ? " passive-changed" : ""}`}>
                  {line}
                </span>
              );
            })}
          </div>
        ) : (
          <span className="cell-empty">None</span>
        )}
      </div>
    </article>
  );
}

function ClassSection({ group }) {
  const first = group.rows[0].level;
  const last = group.rows[group.rows.length - 1].level;
  const range = first === last ? `Lv ${first}` : `Lv ${first} to ${last}`;
  const kind =
    group.tree === "Starter"
      ? "Starting skill"
      : group.name === group.tree
      ? "Base class"
      : `Advanced class, ${group.tree} line`;

  return (
    <section className={`class-section tree-${group.tree.toLowerCase()}`}>
      <header className="class-head">
        <h2>{group.name}</h2>
        <span className="class-meta">{kind} · {range}</span>
      </header>

      <div className="level-list">
        {group.rows.map((row, i) => (
          <Level key={`${group.name}-${row.level}`} row={row} prev={group.rows[i - 1]} />
        ))}
      </div>
    </section>
  );
}

export default function ClassPage() {
  const [tree, setTree] = useState("All");
  const shown = classGroups.filter((g) => tree === "All" || g.tree === tree);
  const count = (t) => classGroups.filter((g) => t === "All" || g.tree === t).length;

  return (
    <div className="page page-xl">
      <h1>Class</h1>
      <p className="dash-sub">Skills and passives for each class, by level requirement.</p>

      <div className="chips" role="group" aria-label="Filter by class line">
        {["All", ...trees].map((t) => (
          <button
            key={t}
            type="button"
            className="chip"
            aria-pressed={tree === t}
            onClick={() => setTree(t)}
          >
            {t} <span className="chip-count">{count(t)}</span>
          </button>
        ))}
      </div>
      <p className="legend">Highlighted passives are new or improved at that level.</p>

      {shown.map((group) => (
        <ClassSection key={group.name} group={group} />
      ))}
    </div>
  );
}