import { characters } from "../data/character.js";
import CharacterCell from "../components/CharacterCell.jsx";

// Character tier sorting order
const TIER_ORDER = {
  Mythic: 1,
  Legendary: 2,
  Epic: 3,
  Rare: 4,
};

export default function Character() {
  // Sort characters by tier while preserving their original order within each tier
  const sortedCharacters = [...characters].sort(
    (a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier]
  );

  return (
    <div className="character-page">

      <div className="character-table-wrapper">
        <table className="character-table">

          {/* Table Headers */}
          <thead>
            <tr>
              <th>Character</th>
              <th>Tier</th>
              <th>Element</th>
              <th>Class</th>
              <th>Ability</th>
              <th>Cooldown</th>
              <th>D0</th>
              <th>D1</th>
              <th>D2</th>
              <th>D3</th>
              <th>D4</th>
              <th>D5</th>
            </tr>
          </thead>

          {/* Character Data */}
          <tbody>
            {sortedCharacters.map((character) => (
              <tr key={character.name}>

                {/* Character Image and Name */}
                <td>
                  <CharacterCell name={character.name} />
                </td>

                {/* Character Tier */}
                <td>
                  <span
                    className={`tier-badge tier-${character.tier.toLowerCase()}`}
                  >
                    {character.tier}
                  </span>
                </td>

                {/* Character Element */}
                <td>
                  {character.element ? (
                    <span
                      className={`element-badge element-${character.element.toLowerCase()}`}
                    >
                      {character.element}
                    </span>
                  ) : (
                    "—"
                  )}
                </td>

                {/* Character Class */}
                <td>
                  {character.charClass ? (
                    <span
                      className={`class-badge class-${character.charClass.toLowerCase()}`}
                    >
                      {character.charClass}
                    </span>
                  ) : (
                    "—"
                  )}
                </td>

                {/* Ability Information */}
                <td>{character.ability ?? "—"}</td>
                <td>{character.cd ?? "—"}</td>

                {/* Character Upgrades (D0 = base value) */}
                <td>{character.d0 ?? "—"}</td>
                <td>{character.d1 ?? "—"}</td>
                <td>{character.d2 ?? "—"}</td>
                <td>{character.d3 ?? "—"}</td>
                <td>{character.d4 ?? "—"}</td>
                <td>{character.d5 ?? "—"}</td>

              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}