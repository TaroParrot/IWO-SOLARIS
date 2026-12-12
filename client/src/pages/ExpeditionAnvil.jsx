import { useMemo, useState } from "react";
import { expeditionAnvilData } from "../data/expeditionAnvil";

const TIERS = [
  "All",
  "Common",
  "Uncommon",
  "Rare",
  "Epic",
  "Legendary",
  "Mythical",
  "Holy",
  "Divine",
  "Eternal",
  "Ancient",
  "Celestial",
  "Ascended",
  "Timeless",
  "Infinite",
];

const formatNumber = (value) =>
  typeof value === "number" ? value.toLocaleString() : value ?? "—";

export default function ExpeditionAnvil() {
  const [selectedTier, setSelectedTier] = useState("All");

  const data = useMemo(
    () => expeditionAnvilData(selectedTier === "All" ? null : selectedTier),
    [selectedTier]
  );

  return (
    <section className="page">
      <h1>Expedition Anvil</h1>

      <div className="tier-filter">
        <label htmlFor="tier-filter">Tier: </label>
        <select
          id="tier-filter"
          value={selectedTier}
          onChange={(e) => setSelectedTier(e.target.value)}
        >
          {TIERS.map((tier) => (
            <option key={tier} value={tier}>
              {tier}
            </option>
          ))}
        </select>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Expedition Anvil Level</th>
              <th>Tier</th>
              <th>Cost (Gold)</th>
              <th>Cost (Formatted)</th>
              <th>Time (Mins)</th>
              <th>Total Time (Mins)</th>
              <th>Skip Gems</th>
              <th>Total Gems</th>
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={8}>No upgrade data available for {selectedTier}.</td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.level} data-tier={item.tier}>
                  <td>{item.level}</td>
                  <td>
                    <span className="tier-badge">{item.tier}</span>
                  </td>
                  <td>{item.cost ?? "—"}</td>
                  <td>{item.costFormatted ?? "—"}</td>
                  <td>{formatNumber(item.time)}</td>
                  <td>{formatNumber(item.totalTime)}</td>
                  <td>{formatNumber(item.gems)}</td>
                  <td>{formatNumber(item.totalGems)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}