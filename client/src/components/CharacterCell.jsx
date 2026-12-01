import { useState } from "react";

// Images live in client/public/characters/ and are named after the character:
// lowercase, letters and numbers only (e.g. "Clarrisa" -> clarrisa.png).
// Each extension is tried in order until one loads.
const EXTENSIONS = ["jpg", "png", "webp", "jpeg"];

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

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