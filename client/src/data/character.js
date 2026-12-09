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
    "20% Evasion for 10sec\n15% AtkSpeed for 10sec",
    "Atk", null, "25% AtkSpeed for 10sec", null, "35% AtkSpeed"),

  mythic("Lativia", "Forest's Breath", "19s",
    "Heal 15% max HP\n35% Def",
    "HP", null, "15 % def for 10sec", null, "% Defense"),

  mythic("Rosalinda", "Royal Protector", "14s",
    "900% Single target damage\n15% pure damage chance for 7sec",
    "Atk", null, "% Pure damage", null, "Pure damage increased to 45%"),

  mythic("Uzura", "Black Spot", "15s",
    "700% AOE damage\n-15% Def debuff for 6sec",
    "Def", null, "Debuff % Def for 6s", null,
    "More armor reduction (35%)"),

  mythic("Adora", "Gaze of Jealousy", "20s",
    "15% Skill Crit Chance for 8 sec\n15% Skill Crit Damage for 8 sec",
    "HP", null,
    "15% skill crit chance for 8 sec\n25% skill crit damage for 8 sec",
    null,
    "15% skill crit chance for 8 sec\n35% skill crit damage for 8 sec"),

  mythic("Josephine", "Golden Rain", "25s",
    "1200% AOE damage\n15% atk dmg for 10 sec",
    "Def", null, "25% atk", null, "35% atk"),

  mythic("Moneta", "Investment", "20s",
    "900% AOE damage\n50% Crit dmg for 10 sec",
    "Atk", null, "bigger buff", null, "Even bigger buff"),


  // ---------- Legendary Characters ----------

  legendary("Annie", "Hand of Fate", "12s",
    "400% Single target damage", "Atk", null, "% dodge chance", null,
    "5% pure damage"),

  legendary("Ariana Wolter", "Cursed Flower", "20s",
    "75% Single target DOT per sec for 5s",
    null, null, null, null, null),

  legendary("Camila", "Night Thirst", "16s",
    "400% Single target damage", "Atk", null,
    "Lifesteal off base effect's damage", null,
    "Lifesteal on auto-attacks"),

  legendary("Clarissa", "Resonant Chord", "12s",
    "300% AOE damage", "Def", null, "Reduce ennemy Def", null,
    "0.5%max health regen"),

  legendary("Elira Noctilum", "Wing Pollen", "18s",
    "10% Atk for 10s", "Atk", null, "% AtkSpeed", null, "15% Atk"),

  legendary("Equiria", "Dragon Fire", "15s",
    "400% AOE damage", "Def", null, "% Atk", null,
    "Increase buff duration by 20%"),

  legendary("General Vyugina", "Cold and slippery", "15s",
    "45% AOE DOT per sec for 5s", "Def", null,
    "Debuff march speed (? %)", null,
    "Chance to freeze enemy when hit"),

  legendary("Lumiera", "Singularity", "16s",
    "85% AOE DOT per sec for 7s", "Atk", null,
    "Reduce ennemy AtkSpeed", null,
    "10% spell crit chance"),

  legendary("Miyuki", "Talisman of Fortune", "15s",
    "10% Crit chance buff for 10s", "Atk", null,
    "% crit damage", null,
    "Convert crit chance over 100% into crit damage"),

  legendary("Ophelia", "Afterlife Support", "15s",
    "15% crit damage for 4s", "HP", null,
    "% block chance", null,
    "Revive on death (once per wave)"),

  legendary("Rashuka", "Mad Concert", "16s",
    "20% Def for 10s",
    null, null, null, null, null),

  legendary("Raven", "Wings of Darkness", "17s",
    "-10% ennemy damage for 7s", "HP", null,
    "Reduce ennemy AtkSpeed", null,
    "Increase buff duration by 20%"),

  legendary("Shana", "Roots of the Earth", "20s",
    "150% AOE DOT per sec for 3s", "HP", null,
    "Debuff march speed (100 %)", null, "15% Atk"),

  legendary("Siobhan", "Jackpot", "16s",
    "200% Single target damage", "Atk", null,
    "% crit chance", null, "10% crit chance"),

  legendary("Vendetta", "Spikes of War", "15s",
    "130% AOE DOT per sec for 3s", "HP", null,
    "Debuff march speed (? %)", null, "15% Atk"),

  legendary("Ruby", "Sadistic Pleasure", "20s",
    "550% Single target damage", "Atk", null,
    "% atk hp heal", null, "10% True Dmg"),

  legendary("Mori", "Strike from the Shadows", "25s",
    "600% Single target damage", "Def", null,
    "Debuff % Def for 5 sec", null,
    "-1s cd on aa crit to a randome skill"),

  legendary("Impa", "I'm Not Doing This for You", "15s",
    "Shield 10% max HP for 5s", "Def", null,
    null, null, null),

  legendary("Hitoru", "Wolf's Howl", "20s",
    "Heal 15% max HP", "Def", null,
    "Increase enemy damage taken", null,
    "heal on dodge"),

  legendary("Iklyt", "Don't Look!", "20s",
    "200% max HP as AoE dmg", "Def", null,
    "Increase max health by 33% for 33s", null,
    "50% guild damage"),


  // ---------- Epic Characters ----------

  epic("Alberta S. Kammer", "Suspicious Potion", "15s",
    "45% AOE DOT per sec for 5s", "Def", null,
    "Debuff march speed (? %)", null, "Def"),

  epic("Beatrice", "Aura of Courage", "20s",
    "15% defense for 5s", "Def", null,
    "Heal %max health", null, "Def"),

  epic("Captain Chamara", "Salvo!", "10s",
    "200% AOE damage", "Def", null,
    "% crit damage", null, "Atk"),

  epic("Doctor Flamel", "Stimulant", "12s",
    "250% Single target damage", "HP", null,
    "% Atk", null, "HP"),

  epic("Mirabella", "Blessing", "20s",
    "Heal 500 HP", "Atk", null,
    "Heal %max health", null, "Atk"),

  epic("Passionate Kiss", "Dangerous Kiss", "13s",
    "200% Single target damage", "HP", null,
    "Debuff enemy Atk", null, "HP"),

  epic("Viscosa", "Slime Regeneration", "20s",
    "10% max HP for 5s", "HP", null,
    "Heal %max health", null, "HP"),


  // ---------- Starter Characters ----------

  rare("Jessie", "Rain of Fire", "10s",
    "80% AOE damage", "Atk", null,
    "Debuff enemy Def", null, "Atk"),

  rare("Lily", "Hail of Arrows", "12s",
    "80% AOE damage", "Def", null,
    "% dodge chance", null, "Def"),

  rare("Liz", "Hammer of Retribution", "10s",
    "100% Single target damage", "Def", null,
    "Debuff march speed", null, "Def"),

  rare("Maddy", "Heroes' Feast", "15s",
    "10% defense for 8s", "Atk", null,
    "Heal %max heal", null, "Atk"),

  rare("Nyakol", "Cat's Fury", "9s",
    "5% AtkSpeed for 5s", "HP", null,
    "% Atk", null, "HP"),

  rare("Tara", "Farmer's Aegis", "15s",
    "Heal 150 HP", "HP", null,
    "% dodge chance", null, "HP"),
];