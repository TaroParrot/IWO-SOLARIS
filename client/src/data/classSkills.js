// Class skill data. Edit this file to change what the Skill page shows.
// Use null for N/A or blank cells.
const row = (level, skill, cooldown, damage, buff, heal, passive) => ({
  level, skill, cooldown, damage, buff, heal, passive,
});

const CALL_OF_THE_DEAD_50 =
  "50% single target dot damage for 10s (if killed spawn skelly with 30% hp and 40% atk)";
const CALL_OF_THE_DEAD_70 =
  "70% single target dot damage for 10s (if killed spawn skelly with 30% hp and 40% atk)";

// tree = the base class line a class belongs to (used by the filter buttons)
export const classGroups = [
  {
    name: "None",
    tree: "Starter",
    rows: [row(0, "Double Strike", null, "200% AoE Dmg", null, null, null)],
  },

  // ---------- Archer line ----------
  {
    name: "Archer",
    tree: "Archer",
    rows: [
      row(2, "Magic Arrow", "10s", "400% AoE Dmg", null, null, ["10% Atk Spd"]),
      row(5, "Magic Arrow", "14s", "400% AoE Dmg", null, null, ["10% Atk Spd", "10% True Dmg"]),
    ],
  },
  {
    name: "Legendary Sniper",
    tree: "Archer",
    rows: [
      row(10, "Magic Arrow", "10s", "400% AoE Dmg", null, null, ["25% Atk Spd", "10% True Dmg"]),
      row(20, "Magic Arrow", "10s", "400% AoE Dmg", null, null, ["25% Atk Spd", "10% True Dmg", "10% Atk Dmg"]),
      row(40, "Magic Arrow", "10s", "400% AoE Dmg", null, null, ["45% Atk Spd", "10% True Dmg", "10% Atk Dmg"]),
      row(60, "Arrow Barrage", "14s", "520% AoE Dmg", "10% Atk Spd for 5 Sec", null, ["45% Atk Spd", "10% True Dmg", "10% Atk Dmg"]),
    ],
  },
  {
    name: "Shadow Assassin",
    tree: "Archer",
    rows: [
      row(10, "Execution", null, "390% True AoE Dmg", null, null, ["10% Atk Spd", "20% Crit Chance"]),
      row(20, "Execution", null, "390% True AoE Dmg", null, null, ["10% Atk Spd", "20% Crit Chance", "100% Crit Dmg"]),
      row(40, "Execution", null, "390% True AoE Dmg", null, null, ["10% Atk Spd", "20% Crit Chance", "100% Crit Dmg", "10% Atk Dmg"]),
      row(60, "Execution", null, "390% True AoE Dmg", null, null, ["10% Atk Spd", "20% Crit Chance", "100% Crit Dmg", "10% Atk Dmg", "10% True Dmg"]),
    ],
  },

  // ---------- Warrior line ----------
  {
    name: "Warrior",
    tree: "Warrior",
    rows: [
      row(2, "Sword Fury", null, "750% AoE Dmg", null, null, ["20% Def"]),
      row(5, "Sword Fury", null, "750% AoE Dmg", null, null, ["20% Def", "20% Hp"]),
    ],
  },
  {
    name: "Steadfast Valkyrie",
    tree: "Warrior",
    rows: [
      row(10, "Sword Fury", null, "750% AoE Dmg", null, null, ["20% Def", "20% Hp", "100% Def Return Dmg"]),
      row(20, "Unbreakable", null, "450% AoE Dmg", null, "10% Heal", ["20% Def", "20% Hp", "100% Def Return Dmg"]),
      row(40, "Unbreakable", null, "450% AoE Dmg", null, "10% Heal", ["20% Def", "40% Hp", "100% Def Return Dmg"]),
      row(60, "Unbreakable", null, "850% AoE Dmg", null, "15% Heal", ["20% Def", "40% Hp", "100% Def Return Dmg"]),
    ],
  },
  {
    name: "Mighty Conqueror",
    tree: "Warrior",
    rows: [
      row(10, "Crush", "15s", "800% Single Target Dmg", null, null, ["20% Def", "20% Hp", "20% Splash Dmg"]),
      row(20, "Crush", "13s", "800% Single Target Dmg", null, null, ["20% Def", "20% Hp", "20% Splash Dmg"]),
      row(40, "Crush", "13s", "1000% Single Target Dmg", null, null, ["20% Def", "20% Hp", "20% Splash Dmg"]),
      row(60, "Crush", "10s", "1200% Single Target Dmg", null, null, ["20% Def", "20% Hp", "20% Splash Dmg"]),
    ],
  },

  // ---------- Sorceress line ----------
  {
    name: "Sorceress",
    tree: "Sorceress",
    rows: [
      row(2, "Fireball", "15s", "650% AoE Dmg", null, null, ["10% Atk Dmg"]),
      row(5, "Fireball", "15s", "650% AoE Dmg", null, null, ["10% Atk Dmg", "30% Skill Crit Rate"]),
    ],
  },
  {
    name: "Arcane Enchantress",
    tree: "Sorceress",
    rows: [
      row(10, "Fireball", "15s", "650% AoE Dmg", null, null, ["10% Atk Dmg", "30% Skill Crit Rate"]),
      row(20, "Malediction", "15s", "390% AoE Dmg", "20% Def Debuff for 5s", null, ["10% Atk Dmg", "30% Skill Crit Rate", "25% Skill Dmg"]),
      row(40, "Malediction", "15s", "390% AoE Dmg", "20% Def Debuff for 5s", null, ["10% Atk Dmg", "30% Skill Crit Rate", "25% Skill Dmg", "25% CDR"]),
      row(60, "Malediction", "13s", "850% AoE Dmg", "30% Def Debuff for 5s", null, ["10% Atk Dmg", "30% Skill Crit Rate", "25% Skill Dmg", "25% CDR"]),
    ],
  },
  {
    name: "Star Enchantress",
    tree: "Sorceress",
    rows: [
      row(10, "Fireball", "15s", "650% AoE Dmg", null, null, ["10% Atk Dmg", "30% Skill Crit Rate"]),
      row(20, "Lightning Charge", null, "750% AoE Dmg", null, null, ["10% Atk Dmg", "30% Skill Crit Rate", "100% Crit Damage"]),
      row(40, "Lightning Charge", null, "750% AoE Dmg", null, null, ["10% Atk Dmg", "80% Skill Crit Rate", "100% Crit Damage"]),
      row(60, "Lightning Charge", null, "1100% AoE Dmg", null, null, ["10% Atk Dmg", "80% Skill Crit Rate", "150% Crit Damage"]),
    ],
  },
  {
    name: "Mistress of Souls",
    tree: "Sorceress",
    rows: [
      row(10, "Call of the Dead", null, CALL_OF_THE_DEAD_50, null, null, ["Immortal Ghost", "(35% sakuya atk ? perm atk spd)"]),
      row(20, "Call of the Dead", null, CALL_OF_THE_DEAD_50, null, null, ["Immortal Ghost", "2 weak skelly (25% hp 25% atk)"]),
      row(40, "Call of the Dead", null, CALL_OF_THE_DEAD_50, null, null, ["Immortal ghost +25%", "Skelly +25%", "Weak Skelly +25%"]),
      row(60, "Call of the Dead", null, CALL_OF_THE_DEAD_70, null, null, null),
    ],
  },
];

export const trees = ["Starter", "Archer", "Warrior", "Sorceress"];