// Character ability data.
// Edit this file to change what the character ability page shows.
// Use null for N/A or blank cells.

const makeRow = (tier) => (
  name,
  ability,
  cd,
  d0,
  d1,
  d2,
  d3,
  d4,
  d5
) => ({
  tier,
  name,
  ability,
  cd,
  d0,
  d1,
  d2,
  d3,
  d4,
  d5,
});

// Tier-specific row creators
const mythic = makeRow("Mythic");
const legendary = makeRow("Legendary");
const epic = makeRow("Epic");
const rare = makeRow("Rare");

export const characters = [

  // ---------- Mythic Characters ----------

  mythic("Kasumi", "Tails of Deception", "20s",
    "5% dodge for 10sec\n15% AtkSpeed for 10sec",
    "Atk", null, "25% AtkSpeed for 10sec", null, "35% AtkSpeed"),

  mythic("Lativia", null, "19s",
    "Heal %max HP", "HP", null, "15 % def for 10sec", null, "% Defense"),

  mythic("Rosalinda", "Royal Protector", "14s",
    "% Single target damage\n% pure damage for 7sec",
    "Atk", null, "% Pure damage", null, "Pure damage increased to 45%"),

  mythic("Uzura", "Black Spot", "15s",
    "% AOE damage", "Def", null, "Debuff % Def for 6s", null,
    "More armor reduction (35%)"),

  mythic("Adora", "Gaze of Jealousy", "20s",
    "20% Skill Crit Chance for 8 sec\n20% Skill Crit Damage for 8 sec",
    "HP", null,
    "15% skill crit chance for 8 sec\n25% skill crit damage for 8 sec",
    null,
    "15% skill crit chance for 8 sec\n35% skill crit damage for 8 sec"),

  mythic("Josephine", "Golden Rain", "25s",
    "1511% AOE damage\n19% dmg for 10 sec",
    "Def", null, "25% atk", null, "35% atk"),

  mythic("Moneta", null, "20s",
    "% AOE damage\n% Crit dmg for 10 sec",
    "Atk", null, "bigger buff", null, "Even bigger buff"),


  // ---------- Legendary Characters ----------

  legendary("Annie", "Hand of Fate", "12s",
    "% Single target damage", "Atk", null, "% dodge chance", null,
    "5% pure damage"),

  legendary("Camila", null, "16s",
    "% Single target damage", "Atk", null,
    "Lifesteal off base effect's damage", null,
    "Lifesteal on auto-attacks"),

  legendary("Clarissa", "Resonant Chord", "12s",
    "% AOE damage", "Def", null, "Reduce ennemy Def", null,
    "0.5%max health regen"),

  legendary("Elira Noctilum", "Wing Pollen", "18s",
    "% damage for 10s", "Atk", null, "% AtkSpeed", null, "15% Atk"),

  legendary("Equiria", "Dragon Fire", "15s",
    "% AOE damage", "Def", null, "% Atk", null,
    "Increase buff duration by 20%"),

  legendary("General Vyugina", null, "15s",
    "% AOE damage", "Def", null,
    "Debuff march speed (? %)", null,
    "Chance to freeze enemy when hit"),

  legendary("Lumiera", "Singularity", "16s",
    "% AOE DOT for 7s", "Atk", null,
    "Reduce ennemy AtkSpeed", null,
    "10% spell crit chance"),

  legendary("Miyuki", null, "15s",
    "% Crit chance buff for ?s", "Atk", null,
    "% crit damage", null,
    "Convert crit chance over 100% into crit damage"),

  legendary("Ophelia", "Afterlife Support", "15s",
    "% crit damage for 4s", "HP", null,
    "% block chance", null,
    "Revive on death (once per wave)"),

  legendary("Raven", "Wings of Darkness", "17s",
    "Reduce ennemy damage for 7s", "HP", null,
    "Reduce ennemy AtkSpeed", null,
    "Increase buff duration by 20%"),

  legendary("Shana", "Roots of the Earth", "20s",
    "% AOE DOT for 3s", "HP", null,
    "Debuff march speed (100 %)", null, "15% Atk"),

  legendary("Siobhan", null, "16s",
    "% Single target damage", "Atk", null,
    "% crit chance", null, "10% crit chance"),

  legendary("Vendetta", null, "15s",
    "% AOE DOT for 3s", "HP", null,
    "Debuff march speed (? %)", null, "15% Atk"),

  legendary("Ruby", null, "20s",
    "% Single target damage", "Atk", null,
    "% atk hp heal", null, "10% True Dmg"),

  legendary("Mori", "Strike from the shadows", null,
    "% Single target damage", "Def", null,
    "Debuff % Def for 5 sec", null,
    "-1s cd on aa crit to a randome skill"),

  legendary("Impa", null, "15s",
    "sheild % max hp", "Def", null,
    null, null, null),

  legendary("Hitoru", null, "20s",
    "% heal", "Def", null,
    "Increase enemy damage taken", null,
    "heal on dodge"),
  
    legendary("Ikiyt", null, "20s",
    "% Hp as AoE dmg", "Def", null,
    "Increase max health by 33% for 33s", null,
    "50% guild damage"),


  // ---------- Epic Characters ----------

  epic("Alberta S. Kammer", "Suspicious Potion", "15s",
    "% AOE DOT for 5s", "Def", null,
    "Debuff march speed (? %)", null, "Def"),

  epic("Beatrice", "Aura of Courage", "20s",
    "% defense for 5s", "Def", null,
    "Heal %max health", null, "Def"),

  epic("Captain Chamara", "Salvo!", "10s",
    "% AOE damage", "Def", null,
    "% crit damage", null, "Atk"),

  epic("Doctor Flamel", "Stimulant", "12s",
    "% Single target damage", "HP", null,
    "% Atk", null, "HP"),

  epic("Mirabella", "Blessing", "20s",
    "Flat heal", "Atk", null,
    "Heal %max health", null, "Atk"),

  epic("Passionate Kiss", "Dangerous Kiss", "13s",
    "% Single target damage", "HP", null,
    "Debuff enemy Atk", null, "HP"),

  epic("Viscosa", "Slime Regeneration", "20s",
    "Boost % Health for ?s", "HP", null,
    "Heal %max health", null, "HP"),


  // ---------- Starter Characters ----------

  rare("Jessie", "Rain of Fire", "10s",
    "% AOE damage", "Atk", null,
    "Debuff enemy Def", null, "Atk"),

  rare("Lily", "Hail of Arrows", "12s",
    "% AOE damage", "Def", null,
    "% dodge chance", null, "Def"),

  rare("Liz", "Hammer Of Retribution", "10s",
    "% Single target damage", "Def", null,
    "Debuff march speed", null, "Def"),

  rare("Maddy", "Maddy", "15s",
    "% defense for 8s", "Atk", null,
    "Heal %max heal", null, "Atk"),

  rare("Nyakol", "Cat's Fury", "9s",
    "% AtkSpeed for 5s", "HP", null,
    "% Atk", null, "HP"),

  rare("Tara", "Farmer's Aegis", "15s",
    "Flat heal", "HP", null,
    "% dodge chance", null, "HP"),
];