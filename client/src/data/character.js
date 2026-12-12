// Character ability data.
// Edit this file to change what the character ability page shows.
// Use null for N/A or blank cells.

const makeRow = (tier) => (
  name,
  element,
  charClass,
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
  element,
  charClass,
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

  mythic("Lady Kasumi", "Nature", "Adventure", "Tails of Deception", "20s",
    "20% Evasion for 10s\n15% AtkSpeed for 10s",
    "Atk", null,
    "20% Evasion for 10s\n25% AtkSpeed for 10s", null,
    "20% Evasion for 10s\n35% AtkSpeed for 10s"),

  mythic("Lativia Lifiel", "Nature", "Finance", "Forest's Breath", "19s",
    "Heal 15% max HP\n35% Def for 10s",
    "HP", null,
    "Heal 15% max HP\n80% Def for 10s", null,
    "Heal 15% max HP\n150% Def for 10s"),

  mythic("Rosalinda von Eisenthal", "Light", "Finance", "Royal Protector", "14s",
    "900% Single target damage\n15% pure damage chance for 7s",
    "Atk", null,
    "900% Single target damage\n30% pure damage chance for 7s", null,
    "900% Single target damage\n45% pure damage chance for 7s"),

  mythic("Uzura", "Darkness", "Adventure", "Black Spot", "15s",
    "700% AOE damage\n-15% Def debuff for 6s",
    "Def", null,
    "700% AOE damage\n-25% Def debuff for 6s", null,
    "700% AOE damage\n-35% Def debuff for 6s"),

  mythic("Adora", "Nature", "Production", "Gaze of Jealousy", "20s",
    "15% Skill Crit Chance for 8s\n15% Skill Crit Damage for 8s",
    "HP", null,
    "15% Skill Crit Chance for 8s\n25% Skill Crit Damage for 8s",
    null,
    "15% Skill Crit Chance for 8s\n35% Skill Crit Damage for 8s"),

  mythic("Josephine", "Magic", "Finance", "Golden Rain", "25s",
    "1200% AOE damage\n15% Atk for 10s",
    "Def", null,
    "1200% AOE damage\n25% Atk for 10s", null,
    "1200% AOE damage\n35% Atk for 10s"),

  mythic("Moneta", "Physical", "Finance", "Investment", "20s",
    "900% AOE damage\n50% Crit dmg for 10s",
    "Atk", null,
    "900% AOE damage\n75% Crit dmg for 10s", null,
    "1100% AOE damage\n100% Crit dmg for 10s"),


  // ---------- Legendary Characters ----------

  legendary("Annie", "Darkness", "Finance", "Hand of Fate", "12s",
    "400% Single target damage", "Atk", null,
    "400% Single target damage\n10% evasion for 5s", null,
    "+5% pure damage chance"),

  legendary("Ariana Wolter", "Magic", "Production", "Cursed Flower", "20s",
    "75% Single target DOT per sec for 5s",
    null, null, null, null, null),

  legendary("Camila", "Darkness", "Adventure", "Night Thirst", "16s",
    "400% Single target damage", "Atk", null,
    "600% Single target damage\nHeal 15% max HP", null,
    "+2% auto-attack lifesteal"),

  legendary("Clarissa", "Light", "Production", "Resonant Chord", "12s",
    "300% AOE damage", "Def", null,
    "300% AOE damage\n-25% AOE Def debuff for 7s", null,
    "+0.5% max HP passive regen"),

  legendary("Elira Noctilum", "Light", "Production", "Wing Pollen", "18s",
    "10% Atk for 10s", "Atk", null,
    "10% Atk for 10s\n10% AtkSpeed for 5s", null,
    "+15% auto-attack damage"),

  legendary("Equiria", "Magic", "Finance", "Dragon Fire", "15s",
    "400% AOE damage", "Def", null,
    "400% AOE damage\n20% Atk for 5s", null,
    "+20% buff duration"),

  legendary("General Vyugina", "Nature", "Finance", "Cold and slippery", "15s",
    "45% AOE DOT per sec for 5s", "Def", null,
    "45% AOE DOT per sec for 5s\n-50% AOE movement speed for 4s", null,
    "+0.01% chance to freeze attacker when hit"),

  legendary("Lumiera", "Magic", "Adventure", "Singularity", "16s",
    "85% AOE DOT per sec for 7s", "Atk", null,
    "85% AOE DOT per sec for 7s\n-15% AOE AtkSpeed for 7s", null,
    "+10% skill crit chance"),

  legendary("Miyuki", "Magic", "Production", "Talisman of Fortune", "15s",
    "10% Crit chance for 10s", "Atk", null,
    "10% Crit chance for 10s\n50% Crit dmg for 10s", null,
    "Convert crit chance over 100% into +1% crit dmg per point"),

  legendary("Ophelia", "Darkness", "Production", "Afterlife Support", "15s",
    "15% Crit dmg for 4s", "HP", null,
    "15% Crit dmg for 4s\n20% damage block for 4s", null,
    "Revive after first death each wave"),

  legendary("Rashuka", "Physical", "Adventure", "Mad Concert", "16s",
    "20% Def for 10s",
    null, null, null, null, null),

  legendary("Raven", "Darkness", "Production", "Wings of Darkness", "17s",
    "-10% enemy damage dealt for 7s", "HP", null,
    "-10% enemy damage dealt for 7s\n-20% enemy AtkSpeed for 7s", null,
    "+20% buff duration"),

  legendary("Shana", "Nature", "Adventure", "Roots of the Earth", "20s",
    "150% AOE DOT per sec for 3s", "HP", null,
    "150% AOE DOT per sec for 3s\n-100% AOE movement speed for 3s", null,
    "+15% auto-attack damage"),

  legendary("Siobhan", "Physical", "Finance", "Jackpot", "16s",
    "200% Single target damage", "Atk", null,
    "200% Single target damage\n10% Crit chance for 5s", null,
    "+10% crit chance"),

  legendary("Vendetta", "Physical", "Finance", "Spikes of War", "15s",
    "130% AOE DOT per sec for 3s", "HP", null,
    "130% AOE DOT per sec for 3s\n-50% AOE movement speed for 3s", null,
    "+15% auto-attack damage"),

  legendary("Ruby", "Physical", "Adventure", "Sadistic Pleasure", "20s",
    "550% Single target damage", "Atk", null,
    "550% Single target damage\n15% Lifesteal for 5s", null,
    "+10% pure damage chance"),

  legendary("Mori", "Physical", "Production", "Strike from the Shadows", "25s",
    "600% Single target damage", "Def", null,
    "600% Single target damage\n-30% enemy Def for 5s", null,
    "-1s cooldown to a random skill on auto-attack crit"),

  legendary("Impa", "Darkness", "Adventure", "I'm Not Doing This for You", "15s",
    "Magic shield 10% max HP for 5s", "Def", null,
    "Magic shield 10% max HP for 5s\nHeal 15% max HP", null,
    "Overhealing becomes a Magic Shield"),

  legendary("Hitoru", "Light", "Adventure", "Wolf's Howl", "20s",
    "Heal 15% max HP", "Def", null,
    "Increase enemy damage taken", null,
    "heal on dodge"),

  legendary("Iklyt", "Physical", "Adventure", "Don't Look!", "20s",
    "200% max HP as AOE damage", "Def", null,
    "200% max HP as AOE damage\n12% Max HP for 9s", null,
    "+50% Guild Boss damage"),


  // ---------- Epic Characters ----------

  epic("Alberta S. Kammer", "Darkness", "Finance", "Suspicious Potion", "15s",
    "45% AOE DOT per sec for 5s", "Def", null,
    "45% AOE DOT per sec for 5s\n-50% AOE movement speed for 4s", null,
    "+46.416% Def"),

  epic("Beatrice", "Light", "Adventure", "Aura of Courage", "20s",
    "15% Def for 5s", "Def", null,
    "15% Def for 5s\nHeal 5% max HP", null,
    "+46.416% Def"),

  epic("Captain Chamara", "Physical", "Adventure", "Salvo!", "10s",
    "200% AOE damage", "Def", null,
    "200% AOE damage\n15% Crit dmg for 5s", null,
    "+25.615% Damage"),

  epic("Doctor Flamel", "Magic", "Production", "Stimulant", "12s",
    "250% Single target damage", "HP", null,
    "250% Single target damage\n10% Atk for 5s", null,
    "+46.416% Max HP"),

  epic("Mirabella", "Magic", "Adventure", "Blessing", "20s",
    "Heal 500 HP", "Atk", null,
    "Heal 500 HP\nHeal 10% max HP", null,
    "+25.615% Damage"),

  epic("Passionate Kiss", "Darkness", "Adventure", "Dangerous Kiss", "13s",
    "200% Single target damage", "HP", null,
    "200% Single target damage\n-10% enemy AtkSpeed for 5s", null,
    "+46.416% Max HP"),

  epic("Viscosa", "Light", "Finance", "Slime Regeneration", "20s",
    "10% Max HP for 5s", "HP", null,
    "10% Max HP for 5s\nHeal 15% max HP", null,
    "+46.416% Max HP"),


  // ---------- Starter Characters ----------

  rare("Jessie", "Magic", "Adventure", "Rain of Fire", "10s",
    "80% AOE damage", "Atk", null,
    "80% AOE damage\n-15% AOE Def debuff for 5s", null, "Atk"),

  rare("Lily", "Nature", "Production", "Hail of Arrows", "12s",
    "80% AOE damage", "Def", null,
    "80% AOE damage\n5% evasion for 5s", null, "Def"),

  rare("Liz", "Physical", "Production", "Hammer of Retribution", "10s",
    "100% Single target damage", "Def", null,
    "100% Single target damage\n-20% enemy movement speed for 4s", null, "Def"),

  rare("Maddie", "Light", "Production", "Heroes' Feast", "15s",
    "10% Def for 8s", "Atk", null,
    "10% Def for 8s\nHeal 5% max HP", null, "Atk"),

  rare("Nyakol", "Darkness", "Finance", "Cat's Fury", "9s",
    "5% AtkSpeed for 5s", "HP", null,
    "5% AtkSpeed for 5s\n5% Atk for 5s", null, "HP"),

  rare("Tara", "Nature", "Production", "Farmer's Aegis", "15s",
    "Heal 150 HP", "HP", null,
    "Heal 150 HP\n10% evasion for 5s", null, "HP"),
];