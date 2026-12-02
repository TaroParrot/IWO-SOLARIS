import { useState } from "react";
import { schedule } from "../data/pastSchedule.js";
import CharacterCell from "../components/CharacterCell.jsx";

const SORTS = [
  { id: "latest", label: "Latest first" },
  { id: "oldest", label: "Oldest first" },
];

// Find the column that holds the date for a section.
function findDateColumn(columns) {
  return (
    columns.find((c) => c.type === "date") ||
    columns.find((c) => /date/i.test(c.key)) ||
    columns.find((c) => /date/i.test(c.label))
  );
}

// Turn a cell value into a timestamp (or NaN if it can't be read).
// Handles ranges like "Jan 5 - Jan 12" by using the start, and assumes 2026
// when the text has no year.
function toTime(value) {
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;
  if (typeof value !== "string") return NaN;

  let text = value.trim().split(/\s+(?:-|–|—|to)\s+/)[0];
  if (!/\b\d{4}\b/.test(text)) text += ", 2026";
  return Date.parse(text);
}

function sortRows(section, order) {
  const dateCol = findDateColumn(section.columns);
  const indexed = section.rows.map((row, i) => ({
    row,
    i,
    t: dateCol ? toTime(row[dateCol.key]) : NaN,
  }));

  // If any date can't be read, fall back to the order in the data file
  // (assumed oldest -> newest) so the buttons still flip the list.
  const usable = indexed.every((r) => !Number.isNaN(r.t));
  const key = (r) => (usable ? r.t : r.i);

  indexed.sort((a, b) => {
    const diff = key(a) - key(b);
    const stable = diff !== 0 ? diff : a.i - b.i;
    return order === "latest" ? -stable : stable;
  });

  return indexed.map((r) => r.row);
}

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

function Section({ section, order }) {
  const rows = sortRows(section, order);

  return (
    <section className="class-section sched-section">
      <header className="class-head">
        <h2>{section.title}</h2>
        <span className="class-meta">{rows.length} entries</span>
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
            {rows.map((row, i) => (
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
  const [order, setOrder] = useState("latest");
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

      <div className="chips" role="group" aria-label="Sort order">
        {SORTS.map((s) => (
          <button
            key={s.id}
            type="button"
            className="chip"
            aria-pressed={order === s.id}
            onClick={() => setOrder(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="sched-gap" />

      {shown.map((section) => (
        <Section key={section.id} section={section} order={order} />
      ))}
    </div>
  );
}