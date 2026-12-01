import { useState } from "react";
import { schedule } from "../data/pastSchedule.js";
import CharacterCell from "../components/CharacterCell.jsx";

function Cell({ column, value }) {
  if (column.type === "yesno") {
    return value ? (
      <span className="pill pill-yes">Yes</span>
    ) : (
      <span className="pill pill-no">No</span>
    );
  }
  if (column.key === "character" && value) return <CharacterCell name={value} />;
  return value || <span className="cell-empty">-</span>;
}

function Section({ section }) {
  return (
    <section className="class-section sched-section">
      <header className="class-head">
        <h2>{section.title}</h2>
        <span className="class-meta">{section.rows.length} entries</span>
      </header>

      <div className="level-list">
        <table className="sched-table">
          <thead>
            <tr>
              {section.columns.map((c) => (
                <th key={c.key} scope="col">{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row, i) => (
              <tr key={i}>
                {section.columns.map((c) => (
                  <td key={c.key} data-label={c.label}>
                    <Cell column={c} value={row[c.key]} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function PastSchedule() {
  const [selected, setSelected] = useState("all");
  const shown = schedule.filter((s) => selected === "all" || s.id === selected);

  return (
    <div className="page page-xl">
      <h1>Past schedule</h1>
      <p className="dash-sub">Banners and events by date, 2026.</p>

      <div className="chips" role="group" aria-label="Filter by event type">
        <button
          type="button"
          className="chip"
          aria-pressed={selected === "all"}
          onClick={() => setSelected("all")}
        >
          All
        </button>
        {schedule.map((s) => (
          <button
            key={s.id}
            type="button"
            className="chip"
            aria-pressed={selected === s.id}
            onClick={() => setSelected(s.id)}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div className="sched-gap" />

      {shown.map((section) => (
        <Section key={section.id} section={section} />
      ))}
    </div>
  );
}