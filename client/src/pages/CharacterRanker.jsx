import { useState, useEffect } from "react";
import { characters } from "../data/character.js"; // adjust path/name to your data file

const TIERS = ["S", "A", "B", "C", "D"];
const DEFAULT_COLUMNS = [{ id: "default", label: "Default column" }];
const EXTENSIONS = ["jpg", "png", "webp", "jpeg"];
const STORAGE_KEY = "character-ranker-v3";

const slug = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "_")
    .replace(/[^a-z0-9_.]/g, "");

const allNames = characters.map((c) => c.name);
const cellId = (col, tier) => `${col}:${tier}`;
const newColumnId = () =>
  "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// Load saved columns + rankings and drop any characters that no longer exist.
function loadState() {
  const state = { columns: DEFAULT_COLUMNS, board: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return state;
    const valid = new Set(allNames);
    if (Array.isArray(saved.columns)) {
      state.columns = saved.columns.filter((c) => c && c.id && typeof c.label === "string");
    }
    const ids = new Set(state.columns.map((c) => c.id));
    Object.keys(saved.board || {}).forEach((id) => {
      if (ids.has(id.split(":")[0])) {
        state.board[id] = saved.board[id].filter((n) => valid.has(n));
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
  const [board, setBoard] = useState(initial.board);
  const [newName, setNewName] = useState("");
  const [selected, setSelected] = useState(null); // { name, from } for tap-to-move
  const [overZone, setOverZone] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ columns, board }));
    } catch {
      /* storage unavailable, ignore */
    }
  }, [columns, board]);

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
    const hasCharacters = TIERS.some((t) => (board[cellId(id, t)] || []).length > 0);
    const label = columns.find((c) => c.id === id)?.label || "this column";
    if (hasCharacters && !window.confirm(`Delete "${label}" and its rankings?`)) return;
    setColumns((prev) => prev.filter((c) => c.id !== id));
    setBoard((prev) => {
      const next = { ...prev };
      TIERS.forEach((t) => delete next[cellId(id, t)]);
      return next;
    });
    setSelected(null);
  }

  // ---------- moving characters ----------
  // Move a character from one zone to another ("pool" or "col:tier").
  // A character can sit in each column once, so the pool keeps everyone and
  // dragging from the pool copies, while dragging between cells moves.
  function move(name, from, to, beforeName = null) {
    setBoard((prev) => {
      const next = {};
      Object.keys(prev).forEach((id) => (next[id] = [...prev[id]]));

      if (from && from !== "pool" && next[from]) {
        next[from] = next[from].filter((n) => n !== name);
      }
      if (to === "pool") return next; // dropping on the pool removes it from the cell

      // One spot per column: clear it from the target column first
      const col = to.split(":")[0];
      TIERS.forEach((t) => {
        const id = cellId(col, t);
        if (next[id]) next[id] = next[id].filter((n) => n !== name);
      });

      if (!next[to]) next[to] = [];
      const list = next[to];
      const at = beforeName ? list.indexOf(beforeName) : -1;
      if (at === -1) list.push(name);
      else list.splice(at, 0, name);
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
    setBoard({});
    setNewName("");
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

  const tile = (name, zone) => {
    const isSelected = selected && selected.name === name && selected.from === zone;
    return (
      <button
        key={name}
        type="button"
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
      >
        <Avatar name={name} />
        <span className="rank-tile-name">{name}</span>
      </button>
    );
  };

  const gridStyle = {
    gridTemplateColumns: `4.5rem repeat(${Math.max(columns.length, 1)}, minmax(0, 1fr))`,
  };
  const boardStyle = { minWidth: `${72 + Math.max(columns.length, 1) * 176}px` };

  return (
    <div className="page page-xl">
      <h1>Character ranker</h1>
      <p className="dash-sub">
        Create your own columns, then rank each character. Drag them into a row, or tap a
        character and then tap a row.
      </p>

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

      <div className="rank-toolbar">
        <span className="rank-hint">
          {selected
            ? `Moving ${selected.name}. Tap a row, or the pool to remove it.`
            : "Drag from the bottom box into any column."}
        </span>
        <button type="button" className="chip" onClick={reset}>
          Reset
        </button>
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
                <button
                  type="button"
                  className="rank-col-delete"
                  onClick={() => deleteColumn(c.id)}
                  aria-label={`Delete column ${c.label}`}
                  title="Delete column"
                >
                  ×
                </button>
              </div>
            ))}
            {columns.length === 0 && (
              <div className="rank-col-label rank-empty">Add a column to start ranking</div>
            )}
          </div>

          {TIERS.map((t) => (
            <div key={t} className={`rank-row rank-${t.toLowerCase()}`} style={gridStyle}>
              <div className="rank-label">{t}</div>
              {columns.map((c) => {
                const id = cellId(c.id, t);
                return (
                  <div
                    key={id}
                    className={`rank-drop${overZone === id ? " is-over" : ""}`}
                    role="group"
                    aria-label={`${c.label || "Untitled"}, tier ${t}`}
                    {...zoneProps(id)}
                  >
                    {(board[id] || []).map((n) => tile(n, id))}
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