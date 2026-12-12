// Stat effects that come with a companion's destiny (D0-D5).
//
// Values are FLAT: the companion's level never scales them. Only the main skill value
// (from skillScaling.js) grows with level.
//
//   timed(stat, seconds, tiers)  a buff that lasts `seconds`
//   permanent(stat, tiers)       a permanent destiny bonus
//
// tiers = { destinyLevel: value }. The value starts at that destiny level. When one effect has
// several tiers (an upgrade, like 15 -> 25 -> 35), the highest tier reached is used, not the sum.
// Separate effects add together.
//
// stat names: atk (attack/damage), def, atkSpeed, maxHp (multiply the stat);
//             critChance, critDamage, skillCritChance, skillCritDamage, evasion,
//             pureChance, block (add percentage points);
//             buffDuration (adds to the duration buff).
//
// Left out because there is no stat to change: heals, shields, movement speed, enemy debuffs,
// lifesteal, auto-attack damage, regen, revive and other special rules.
// Also left out: damage upgrades (Camila D3, Moneta D5).

const timed = (stat, dur, tiers) => ({ stat, dur, tiers });
const permanent = (stat, tiers) => ({ stat, dur: null, tiers });

export const destinyEffects = {
  // Mythic: the second effect exists at D0 and gets upgraded at D3 and D5
  "Lady Kasumi": [timed("atkSpeed", 10, { 0: 15, 3: 25, 5: 35 })],
  "Lativia Lifiel": [timed("def", 10, { 0: 35, 3: 80, 5: 150 })],
  "Rosalinda von Eisenthal": [timed("pureChance", 7, { 0: 15, 3: 30, 5: 45 })],
  Adora: [timed("skillCritDamage", 8, { 0: 15, 3: 25, 5: 35 })],
  Josephine: [timed("atk", 10, { 0: 15, 3: 25, 5: 35 })],
  Moneta: [timed("critDamage", 10, { 0: 50, 3: 75, 5: 100 })],

  // Legendary
  Annie: [timed("evasion", 5, { 3: 10 }), permanent("pureChance", { 5: 5 })],
  "Elira Noctilum": [timed("atkSpeed", 5, { 3: 10 })],
  Equiria: [timed("atk", 5, { 3: 20 }), permanent("buffDuration", { 5: 20 })],
  Iklyt: [timed("maxHp", 9, { 3: 12 })],
  Lumiera: [permanent("skillCritChance", { 5: 10 })],
  Miyuki: [timed("critDamage", 10, { 3: 50 })],
  Ophelia: [timed("block", 4, { 3: 20 })],
  Raven: [permanent("buffDuration", { 5: 20 })],
  Ruby: [permanent("pureChance", { 5: 10 })],
  Siobhan: [timed("critChance", 5, { 3: 10 }), permanent("critChance", { 5: 10 })],

  // Epic
  "Alberta S. Kammer": [permanent("def", { 5: 46.416 })],
  Beatrice: [permanent("def", { 5: 46.416 })],
  "Captain Chamara": [timed("critDamage", 5, { 3: 15 }), permanent("atk", { 5: 25.615 })],
  "Doctor Flamel": [timed("atk", 5, { 3: 10 }), permanent("maxHp", { 5: 46.416 })],
  Mirabella: [permanent("atk", { 5: 25.615 })],
  "Passionate Kiss": [permanent("maxHp", { 5: 46.416 })],
  Viscosa: [permanent("maxHp", { 5: 46.416 })],

  // Rare
  Lily: [timed("evasion", 5, { 3: 5 })],
  Nyakol: [timed("atk", 5, { 3: 5 })],
  Tara: [timed("evasion", 5, { 3: 10 })],
};

// The effects in force at a destiny level: [{ stat, dur, value }]
export const destinyEffectsAt = (name, destiny) =>
  (destinyEffects[name] ?? []).flatMap(({ stat, dur, tiers }) => {
    const reached = Object.keys(tiers).map(Number).filter((t) => t <= destiny);
    if (reached.length === 0) return [];
    return [{ stat, dur, value: tiers[Math.max(...reached)] }];
  });