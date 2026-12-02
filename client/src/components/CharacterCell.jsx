import { useState } from "react";

// Images live in client/public/characters/ and are named after the character:
// lowercase, spaces replaced with underscores (e.g. "Elira Noctilum" -> elira_noctilum.png).
const EXTENSIONS = ["jpg", "png", "webp", "jpeg"];

const slug = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "_")         // spaces -> underscores
    .replace(/[^a-z0-9_.]/g, ""); // keep letters, numbers, underscores and periods

export default function CharacterCell({ name }) {
  const [tryIndex, setTryIndex] = useState(0);
  const failed = tryIndex >= EXTENSIONS.length;
  const initial = slug(name).charAt(0).toUpperCase();

  return (
    <span className="char">
      {failed ? (
        <span className="char-img char-fallback" aria-hidden="true">{initial}</span>
      ) : (
        <img
          className="char-img"
          src={`/characters/${slug(name)}.${EXTENSIONS[tryIndex]}`}
          alt=""
          loading="lazy"
          onError={() => setTryIndex(tryIndex + 1)}
        />
      )}
      <span className="char-name">{name}</span>
    </span>
  );
}