
import { useState } from "react";
import { eventAnvilData } from "../data/eventAnvil";

export default function EventAnvil() {
  const [selectedTier, setSelectedTier] = useState("All");

  const tiers = [
    "All",
    "Epic",
    "Legendary",
    "Mythic",
    "Divine",
    "Holy",
    "Eternal",
  ];

  const data = eventAnvilData(
    selectedTier === "All" ? null : selectedTier
  );

  return (
    <section className="page">
      <h1>Event Anvil</h1>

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
              <th>Event Anvil Level</th>
              <th>Tier</th>
              <th>Cost (Gold)</th>
              <th>Cost (Formatted)</th>
              <th>Time (Mins)</th>
              <th>Total Time</th>
              <th>Gems</th>
              <th>Min Skipped / Gem</th>
              <th>Gem Value Ranking</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.level}>
                <td>{item.level}</td>
                <td>{item.tier}</td>
                <td>{item.cost}</td>
                <td>{item.costFormatted}</td>
                <td>{item.time.toLocaleString()}</td>
                <td>{item.totalTime.toLocaleString()}</td>
                <td>{item.gems}</td>
                <td>{item.minSkippedPerGem.toFixed(4)}</td>
                <td>{item.gemValueRanking}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
