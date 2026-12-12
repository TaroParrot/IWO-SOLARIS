import { useState } from "react";
import { expeditionAnvil } from "../data/expeditionAnvil";

export default function ExpeditionAnvil() {
  const [selectedTier, setSelectedTier] = useState("All");

  const tiers = [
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

  const data = expeditionAnvil(
    selectedTier === "All" ? null : selectedTier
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
          {tiers.map((tier) => (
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
            {data.map((item) => (
              <tr key={item.level} data-tier={item.tier}>
                <td>{item.level}</td>
                <td>
                  <span className="tier-badge">{item.tier}</span>
                </td>
                <td>{item.cost}</td>
                <td>{item.costFormatted}</td>
                <td>{item.time.toLocaleString()}</td>
                <td>{item.totalTime.toLocaleString()}</td>
                <td>{item.gems.toLocaleString()}</td>
                <td>{item.totalGems.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}