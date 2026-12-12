// [name, base, unit, cooldown, duration, perLevel, exponent]
const r = (name, base, unit, cd, dur, perLevel, exp = 1) =>
  ({ name, base, unit, cd, dur, perLevel, exp });

export const MAX_LEVEL = 250;

export const skillScaling = [
  r("Adora", 15, "skillCritChance", 20, 8, 2.5),
  r("Alberta S. Kammer", 45, "dmgPerSec", 15, 5, 2.5),
  r("Annie", 400, "dmg", 12, null, 2.5),
  r("Ariana Wolter", 75, "dmgPerSec", 20, 5, 2.5),
  r("Beatrice", 15, "def", 20, 5, 1.5),
  r("Captain Chamara", 200, "dmg", 10, null, 2.5),
  r("Clarissa", 300, "dmg", 12, null, 2.5),
  r("Doctor Flamel", 250, "dmg", 12, null, 2.5),
  r("Elira Noctilum", 10, "atk", 18, 10, 2.5),
  r("Equiria", 400, "dmg", 15, null, 2.5),
  r("General Vyugina", 45, "dmgPerSec", 15, 5, 2.5),
  r("Hitoru", 15, "maxHpPct", 20, null, 2.5),
  r("Iklyt", 200, "maxHpPct", 20, null, 2.5),
  r("Impa", 10, "maxHpPct", 15, 5, 2.5),
  r("Jessie", 80, "dmg", 10, null, 2.5),
  r("Josephine", 1200, "dmg", 25, null, 2.5),
  r("Camila", 400, "dmg", 16, null, 2.5), // sheet says "Kamila"
  r("Lady Kasumi", 20, "evasion", 20, 10, 2.5, 0.85),
  r("Lativia Lifiel", 15, "maxHpPct", 19, null, 2.5, 0.9),
  r("Lily", 80, "dmg", 12, null, 2.5),
  r("Liz", 100, "dmg", 10, null, 2.5),
  r("Lumiera", 85, "dmgPerSec", 16, 7, 2.5),
  r("Maddie", 10, "def", 15, 8, 1.5),
  r("Mirabella", 500, "health", 20, null, 4, 1.1),
  r("Miyuki", 10, "critChance", 15, 10, 2.5),
  r("Moneta", 900, "dmg", 20, null, 2.5),
  r("Mori", 600, "dmg", 25, null, 2.5),
  r("Nyakol", 5, "atkSpeed", 9, 5, 1.5),
  r("Ophelia", 15, "critDamage", 15, 4, 2.5),
  r("Passionate Kiss", 200, "dmg", 13, null, 2.5),
  r("Rashuka", 20, "def", 16, 10, 2.5),
  r("Raven", -10, "enemyAtk", 17, 7, 2.5),
  r("Rosalinda von Eisenthal", 900, "dmg", 14, null, 2.5),
  r("Ruby", 550, "dmg", 20, null, 2),
  r("Shana", 150, "dmgPerSec", 20, 3, 2.5),
  r("Siobhan", 200, "dmg", 16, null, 2.5),
  r("Tara", 150, "health", 15, null, 4, 1.1),
  r("Uzura", 700, "dmg", 15, null, 2.5),
  r("Vendetta", 130, "dmgPerSec", 15, 3, 2.5),
  r("Viscosa", 10, "maxHpPct", 20, 5, 1.5),
];

export const scalingByName = Object.fromEntries(skillScaling.map((s) => [s.name, s]));

// PLACEHOLDER: the sheet implies level 1 -> skill level 1 and level 250 -> skill level 350.
// Replace with the real girl-level -> skill-level rule.
export const skillLevelOf = (level) => 1 + ((level - 1) * 349) / (MAX_LEVEL - 1);

// bonus as a fraction: (perLevel * skillLevel) ^ exponent / 100
export const skillBonus = (s, level) => Math.pow(s.perLevel * skillLevelOf(level), s.exp) / 100;

// base * (1 + bonus)
export const skillValue = (s, level) => s.base * (1 + skillBonus(s, level));