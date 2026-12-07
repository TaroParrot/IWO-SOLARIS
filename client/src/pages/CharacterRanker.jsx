import { useState, useEffect } from "react";
import { characters } from "../data/character.js"; // adjust path/name to your data file

const DEFAULT_ROWS = ["S", "A", "B", "C", "D"].map((t) => ({ id: t, label: t }));
const ROW_COLORS = ["#fecaca", "#fed7aa", "#fde68a", "#bbf7d0", "#bfdbfe", "#e9d5ff", "#fbcfe8"];
const DEFAULT_COLUMNS = [{ id: "default", label: "Default column" }];
const EXTENSIONS = ["jpg", "png", "webp", "jpeg"];
const STORAGE_KEY = "character-ranker-v3";
const MAX_DUPES = 5;

const slug = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "_")
    .replace(/[^a-z0-9_.]/g, "");

const allNames = characters.map((c) => c.name);
const cellId = (col, tier) => `${col}:${tier}`;
// Shrink long row names so they fit inside the label cell.
const ROW_NAME_MAX = 14;
const rowFontSize = (label) =>
  `${Math.min(1.15, Math.max(0.55, 5 / (0.62 * Math.max(label.length, 1))))}rem`;
const newRowId = () => "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const newColumnId = () =>
  "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// Load saved columns + rankings and drop any characters that no longer exist.
function loadState() {
  const state = { columns: DEFAULT_COLUMNS, rows: DEFAULT_ROWS, board: {}, showDelete: true, showDupes: true };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return state;
    const valid = new Set(allNames);
    if (Array.isArray(saved.columns)) {
      state.columns = saved.columns.filter((c) => c && c.id && typeof c.label === "string");
    }
    if (Array.isArray(saved.rows)) {
      state.rows = saved.rows.filter((r) => r && r.id && typeof r.label === "string");
    }
    state.showDelete = saved.showDelete !== false;
    state.showDupes = saved.showDupes !== false;
    const rowIds = new Set(state.rows.map((r) => r.id));
    const legacyDupes = saved.dupes || {}; // older saves kept one global value per character
    const ids = new Set(state.columns.map((c) => c.id));
    Object.keys(saved.board || {}).forEach((id) => {
      const [colId, rowId] = id.split(":");
      if (ids.has(colId) && rowIds.has(rowId)) {
        state.board[id] = saved.board[id]
          .map((e) =>
            typeof e === "string"
              ? { name: e, d: legacyDupes[e] }
              : { name: e && e.name, d: e && e.d }
          )
          .filter((e) => valid.has(e.name))
          .map((e) => ({
            name: e.name,
            d: Number.isInteger(e.d) && e.d >= 0 && e.d <= MAX_DUPES ? e.d : 0,
          }));
      }
    });
  } catch {
    /* ignore bad saved data */
  }
  return state;
}

function Avatar({ name }) {
  const [tryIndex, setTryIndex] = useState(0);

  useEffect(() => {
    setTryIndex(0);
  }, [name]);

  if (tryIndex >= EXTENSIONS.length) {
    return (
      <span className="rank-img rank-fallback" aria-hidden="true">
        {name.charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    <img
      className="rank-img"
      src={`/characters/${slug(name)}.${EXTENSIONS[tryIndex]}`}
      alt=""
      draggable={false}
      onError={() => setTryIndex((i) => i + 1)}
    />
  );
}

export default function CharacterRanker() {
  const [initial] = useState(loadState);
  const [columns, setColumns] = useState(initial.columns);
  const [rows, setRows] = useState(initial.rows);
  const [board, setBoard] = useState(initial.board);
  const [newName, setNewName] = useState("");
  const [newRowName, setNewRowName] = useState("");
  const [selected, setSelected] = useState(null); // { name, from } for tap-to-move
  const [overZone, setOverZone] = useState(null);
  const [showDelete, setShowDelete] = useState(initial.showDelete); // × buttons on rows and columns
  const [showDupes, setShowDupes] = useState(initial.showDupes); // D0-D5 dropdown on placed characters

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ columns, rows, board, showDelete, showDupes }));
    } catch {
      /* storage unavailable, ignore */
    }
  }, [columns, rows, board, showDelete, showDupes]);

  // ---------- column management ----------
  function addColumn() {
    const label = newName.trim() || "Default column";
    setColumns((prev) => [...prev, { id: newColumnId(), label }]);
    setNewName("");
  }

  function renameColumn(id, label) {
    setColumns((prev) => prev.map((c) => (c.id === id ? { ...c, label } : c)));
  }

  function deleteColumn(id) {
    const hasCharacters = rows.some((r) => (board[cellId(id, r.id)] || []).length > 0);
    const label = columns.find((c) => c.id === id)?.label || "this column";
    if (hasCharacters && !window.confirm(`Delete "${label}" and its rankings?`)) return;
    setColumns((prev) => prev.filter((c) => c.id !== id));
    setBoard((prev) => {
      const next = { ...prev };
      rows.forEach((r) => delete next[cellId(id, r.id)]);
      return next;
    });
    setSelected(null);
  }

  // ---------- row management ----------
  function addRow() {
    const label = newRowName.trim() || "Default row";
    setRows((prev) => [...prev, { id: newRowId(), label }]);
    setNewRowName("");
  }

  function renameRow(id, label) {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, label } : r)));
  }

  function deleteRow(id) {
    const hasCharacters = columns.some((c) => (board[cellId(c.id, id)] || []).length > 0);
    const label = rows.find((r) => r.id === id)?.label || "this row";
    if (hasCharacters && !window.confirm(`Delete "${label}" and its rankings?`)) return;
    setRows((prev) => prev.filter((r) => r.id !== id));
    setBoard((prev) => {
      const next = { ...prev };
      columns.forEach((c) => delete next[cellId(c.id, id)]);
      return next;
    });
    setSelected(null);
  }

  // ---------- dupes (D0-D5) ----------
  // Each placement has its own D value, so the same character can be D0 in one
  // column and D1 in another.
  function setDupe(zone, name, d) {
    setBoard((prev) => ({
      ...prev,
      [zone]: (prev[zone] || []).map((e) => (e.name === name ? { ...e, d } : e)),
    }));
  }

  // ---------- moving characters ----------
  // Move a character from one zone to another ("pool" or "col:tier").
  // A character can sit in each column once, so the pool keeps everyone and
  // dragging from the pool copies, while dragging between cells moves.
  function move(name, from, to, beforeName = null) {
    setBoard((prev) => {
      const next = {};
      Object.keys(prev).forEach((id) => (next[id] = [...prev[id]]));

      let d = 0; // moving between cells keeps the D value
      if (from && from !== "pool" && next[from]) {
        const e = next[from].find((x) => x.name === name);
        if (e) d = e.d;
        next[from] = next[from].filter((x) => x.name !== name);
      }
      if (to === "pool") return next; // dropping on the pool removes it from the cell

      // One spot per column: clear it from the target column first
      const col = to.split(":")[0];
      rows.forEach((r) => {
        const id = cellId(col, r.id);
        if (next[id]) {
          const e = next[id].find((x) => x.name === name);
          if (e && from === "pool") d = e.d; // re-dragging from the pool keeps its current D
          next[id] = next[id].filter((x) => x.name !== name);
        }
      });

      if (!next[to]) next[to] = [];
      const list = next[to];
      const at = beforeName ? list.findIndex((x) => x.name === beforeName) : -1;
      if (at === -1) list.push({ name, d });
      else list.splice(at, 0, { name, d });
      return next;
    });
  }

  function handleDrop(e, zone, beforeName = null) {
    e.preventDefault();
    e.stopPropagation();
    setOverZone(null);
    let data;
    try {
      data = JSON.parse(e.dataTransfer.getData("text/plain"));
    } catch {
      return;
    }
    if (data.name && data.name !== beforeName) move(data.name, data.from, zone, beforeName);
  }

  function handleZoneClick(zone) {
    if (!selected) return;
    move(selected.name, selected.from, zone);
    setSelected(null);
  }

  function reset() {
    setColumns(DEFAULT_COLUMNS);
    setRows(DEFAULT_ROWS);
    setBoard({});
    setNewName("");
    setNewRowName("");
    setSelected(null);
  }

  const zoneProps = (zone) => ({
    onDragOver: (e) => {
      e.preventDefault();
      setOverZone(zone);
    },
    onDragLeave: () => setOverZone((z) => (z === zone ? null : z)),
    onDrop: (e) => handleDrop(e, zone),
    onClick: () => handleZoneClick(zone),
  });

  const tile = (name, zone, d = 0) => {
    const isSelected = selected && selected.name === name && selected.from === zone;
    return (
      <div
        key={name}
        role="button"
        tabIndex={0}
        className="rank-tile"
        aria-pressed={!!isSelected}
        title={name}
        draggable
        onDragStart={(e) => {
          e.dataTransfer.setData("text/plain", JSON.stringify({ name, from: zone }));
          e.dataTransfer.effectAllowed = "copyMove";
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => handleDrop(e, zone, name)}
        onClick={(e) => {
          e.stopPropagation();
          setSelected(isSelected ? null : { name, from: zone });
        }}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return; // ignore keys meant for the dropdown
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSelected(isSelected ? null : { name, from: zone });
          }
        }}
      >
        <span className="rank-avatar-wrap">
          <Avatar name={name} />
          {showDupes && zone !== "pool" && (
            <select
              className="rank-dupe"
              value={d}
              title="Dupes (0-5)"
              aria-label={`${name} dupes`}
              onChange={(e) => setDupe(zone, name, Number(e.target.value))}
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
            >
              {Array.from({ length: MAX_DUPES + 1 }, (_, i) => (
                <option key={i} value={i}>
                  D{i}
                </option>
              ))}
            </select>
          )}
        </span>
        <span className="rank-tile-name">{name}</span>
      </div>
    );
  };

  const gridStyle = {
    gridTemplateColumns: `6rem repeat(${Math.max(columns.length, 1)}, minmax(0, 1fr))`,
  };
  const boardStyle = { minWidth: `${96 + Math.max(columns.length, 1) * 176}px` };

  return (
    <div className="page page-xl">
      <h1>Character ranker</h1>
      <p className="dash-sub">
        Create your own columns, then rank each character. Drag them into a row, or tap a
        character and then tap a row.
      </p>

      <div className="rank-adds">
      <div className="rank-add">
        <input
          className="rank-add-input"
          type="text"
          placeholder="New column name (e.g. Speed)"
          value={newName}
          maxLength={30}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addColumn();
          }}
          aria-label="New column name"
        />
        <button type="button" className="chip" onClick={addColumn}>
          Add column
        </button>
      </div>
      <div className="rank-add">
        <input
          className="rank-add-input"
          type="text"
          placeholder="New row name (e.g. E)"
          value={newRowName}
          maxLength={ROW_NAME_MAX}
          onChange={(e) => setNewRowName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addRow();
          }}
          aria-label="New row name"
        />
        <button type="button" className="chip" onClick={addRow}>
          Add row
        </button>
      </div>
      </div>

      <div className="rank-toolbar">
        <span className="rank-hint">
          {selected
            ? `Moving ${selected.name}. Tap a row, or the pool to remove it.`
            : "Drag from the bottom box into any column."}
        </span>
        <div className="rank-toolbar-actions">
          <label className="rank-toggle">
            <input
              type="checkbox"
              checked={showDelete}
              onChange={(e) => setShowDelete(e.target.checked)}
            />
            <span className="rank-switch" aria-hidden="true" />
            <span>Delete buttons</span>
          </label>
          <label className="rank-toggle">
            <input
              type="checkbox"
              checked={showDupes}
              onChange={(e) => setShowDupes(e.target.checked)}
            />
            <span className="rank-switch" aria-hidden="true" />
            <span>D boxes</span>
          </label>
          <button type="button" className="chip" onClick={reset}>
            Reset
          </button>
        </div>
      </div>

      <div className="rank-scroll">
        <div className="rank-board" style={boardStyle}>
          <div className="rank-head" style={gridStyle}>
            <div className="rank-corner" />
            {columns.map((c) => (
              <div key={c.id} className="rank-col-label">
                <input
                  className="rank-col-input"
                  type="text"
                  value={c.label}
                  maxLength={30}
                  onChange={(e) => renameColumn(c.id, e.target.value)}
                  aria-label="Column name"
                />
                {showDelete && (
                <button
                  type="button"
                  className="rank-col-delete"
                  onClick={() => deleteColumn(c.id)}
                  aria-label={`Delete column ${c.label}`}
                  title="Delete column"
                >
                  ×
                </button>
                )}
              </div>
            ))}
            {columns.length === 0 && (
              <div className="rank-col-label rank-empty">Add a column to start ranking</div>
            )}
          </div>

          {rows.map((r, ri) => (
            <div key={r.id} className="rank-row" style={gridStyle}>
              <div
                className="rank-label"
                style={{ background: ROW_COLORS[ri % ROW_COLORS.length] }}
              >
                <input
                  className="rank-label-input"
                  type="text"
                  value={r.label}
                  maxLength={ROW_NAME_MAX}
                  style={{ fontSize: rowFontSize(r.label) }}
                  onChange={(e) => renameRow(r.id, e.target.value)}
                  aria-label="Row name"
                />
                {showDelete && (
                <button
                  type="button"
                  className="rank-row-delete"
                  onClick={() => deleteRow(r.id)}
                  aria-label={`Delete row ${r.label}`}
                  title="Delete row"
                >
                  ×
                </button>
                )}
              </div>
              {columns.map((c) => {
                const id = cellId(c.id, r.id);
                return (
                  <div
                    key={id}
                    className={`rank-drop${overZone === id ? " is-over" : ""}`}
                    role="group"
                    aria-label={`${c.label || "Untitled"}, row ${r.label || "Untitled"}`}
                    {...zoneProps(id)}
                  >
                    {(board[id] || []).map((e) => tile(e.name, id, e.d))}
                  </div>
                );
              })}
              {columns.length === 0 && <div className="rank-drop" />}
            </div>
          ))}
        </div>
      </div>

      <h2 className="rank-pool-title">Characters</h2>
      <div
        className={`rank-pool${overZone === "pool" ? " is-over" : ""}`}
        role="group"
        aria-label="All characters"
        {...zoneProps("pool")}
      >
        {allNames.map((n) => tile(n, "pool"))}
      </div>
    </div>
  );
}