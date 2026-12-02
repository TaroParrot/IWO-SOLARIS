import { useState, useEffect } from "react";
import { characters } from "../data/characters.js"; // adjust path/name to your data file

const TIERS = ["S", "A", "B", "C", "D"];
const COLUMNS = [
  { id: "dmg", label: "Dmg" },
  { id: "buff", label: "Buff/Debuff" },
  { id: "sustain", label: "Sustain" },
];
const EXTENSIONS = ["jpg", "png", "webp", "jpeg"];
const STORAGE_KEY = "character-ranker-v2";

const slug = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "_")
    .replace(/[^a-z0-9_.]/g, "");

const allNames = characters.map((c) => c.name);
const cellId = (col, tier) => `${col}:${tier}`;

function emptyBoard() {
  const board = {};
  COLUMNS.forEach((c) => TIERS.forEach((t) => (board[cellId(c.id, t)] = [])));
  return board;
}

// Load saved rankings and drop any characters that no longer exist.
function loadBoard() {
  const board = emptyBoard();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved) return board;
    const valid = new Set(allNames);
    Object.keys(board).forEach((id) => {
      board[id] = (saved[id] || []).filter((n) => valid.has(n));
    });
  } catch {
    /* ignore bad saved data */
  }
  return board;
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
  const [board, setBoard] = useState(loadBoard);
  const [selected, setSelected] = useState(null); // { name, from } for tap-to-move
  const [overZone, setOverZone] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
    } catch {
      /* storage unavailable, ignore */
    }
  }, [board]);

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
        next[id] = next[id].filter((n) => n !== name);
      });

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
    setBoard(emptyBoard());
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

  return (
    <div className="page page-xl">
      <h1>Character ranker</h1>
      <p className="dash-sub">
        Rank each character by role. Drag them into a row, or tap a character and then tap a row.
      </p>

      <div className="rank-toolbar">
        <span className="rank-hint">
          {selected ? `Moving ${selected.name}. Tap a row, or the pool to remove it.` : "Drag from the bottom box into any column."}
        </span>
        <button type="button" className="chip" onClick={reset}>
          Reset
        </button>
      </div>

      <div className="rank-scroll">
        <div className="rank-board">
          <div className="rank-head">
            <div className="rank-corner" />
            {COLUMNS.map((c) => (
              <div key={c.id} className="rank-col-label">
                {c.label}
              </div>
            ))}
          </div>

          {TIERS.map((t) => (
            <div key={t} className={`rank-row rank-${t.toLowerCase()}`}>
              <div className="rank-label">{t}</div>
              {COLUMNS.map((c) => {
                const id = cellId(c.id, t);
                return (
                  <div
                    key={id}
                    className={`rank-drop${overZone === id ? " is-over" : ""}`}
                    role="group"
                    aria-label={`${c.label}, tier ${t}`}
                    {...zoneProps(id)}
                  >
                    {board[id].map((n) => tile(n, id))}
                  </div>
                );
              })}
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