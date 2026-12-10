// Event Anvil Data
// Edit this file to change the Event Anvil Table.
//
// level      = the level you are upgrading FROM (level 1 means the 1 → 2 upgrade)
// tier       = the tier you are in while doing that upgrade
// cost       = gold cost (scientific notation)
// time       = upgrade time in minutes
// totalTime  = cumulative time in minutes
// gems       = gems needed to skip this upgrade
// totalGems  = cumulative gems

export const eventAnvilData = (tier) => [
  { level: 1, tier: "Common", cost: "5E+3", costFormatted: "5K", time: 2, totalTime: 2, gems: 5, totalGems: 5 },

  { level: 2, tier: "Uncommon", cost: "5E+5", costFormatted: "500K", time: 4, totalTime: 6, gems: 5, totalGems: 10 },
  { level: 3, tier: "Uncommon", cost: "5E+7", costFormatted: "50M", time: 6, totalTime: 12, gems: 5, totalGems: 15 },

  { level: 4, tier: "Rare", cost: "2E+8", costFormatted: "200M", time: 8, totalTime: 20, gems: 5, totalGems: 20 },
  { level: 5, tier: "Rare", cost: "1E+9", costFormatted: "1B", time: 12, totalTime: 32, gems: 5, totalGems: 25 },

  { level: 6, tier: "Epic", cost: "5E+9", costFormatted: "5B", time: 16, totalTime: 48, gems: 5, totalGems: 30 },
  { level: 7, tier: "Epic", cost: "2E+10", costFormatted: "20B", time: 20, totalTime: 68, gems: 10, totalGems: 40 },
  { level: 8, tier: "Epic", cost: "1E+11", costFormatted: "100B", time: 25, totalTime: 93, gems: 10, totalGems: 50 },
  { level: 9, tier: "Epic", cost: "5E+11", costFormatted: "500B", time: 30, totalTime: 123, gems: 10, totalGems: 60 },
  { level: 10, tier: "Epic", cost: "2E+12", costFormatted: "2T", time: 35, totalTime: 158, gems: 15, totalGems: 75 },

  { level: 11, tier: "Legendary", cost: "1E+13", costFormatted: "10T", time: 40, totalTime: 198, gems: 15, totalGems: 90 },
  { level: 12, tier: "Legendary", cost: "5E+13", costFormatted: "50T", time: 45, totalTime: 243, gems: 20, totalGems: 110 },
  { level: 13, tier: "Legendary", cost: "2E+14", costFormatted: "200T", time: 50, totalTime: 293, gems: 20, totalGems: 130 },
  { level: 14, tier: "Legendary", cost: "1E+15", costFormatted: "1 aa", time: 55, totalTime: 348, gems: 20, totalGems: 150 },

  { level: 15, tier: "Mythical", cost: "5E+15", costFormatted: "5 aa", time: 60, totalTime: 408, gems: 25, totalGems: 175 },
  { level: 16, tier: "Mythical", cost: "2E+16", costFormatted: "20 aa", time: 65, totalTime: 473, gems: 25, totalGems: 200 },
  { level: 17, tier: "Mythical", cost: "1E+17", costFormatted: "100 aa", time: 70, totalTime: 543, gems: 30, totalGems: 230 },
  { level: 18, tier: "Mythical", cost: "5E+17", costFormatted: "500 aa", time: 75, totalTime: 618, gems: 30, totalGems: 260 },

  { level: 19, tier: "Holy", cost: "2E+18", costFormatted: "2 ab", time: 80, totalTime: 698, gems: 30, totalGems: 290 },
  { level: 20, tier: "Holy", cost: "1E+19", costFormatted: "10 ab", time: 85, totalTime: 783, gems: 35, totalGems: 325 },
  { level: 21, tier: "Holy", cost: "5E+19", costFormatted: "50 ab", time: 90, totalTime: 873, gems: 35, totalGems: 360 },
  { level: 22, tier: "Holy", cost: "2E+20", costFormatted: "200 ab", time: 95, totalTime: 968, gems: 40, totalGems: 400 },

  { level: 23, tier: "Divine", cost: "1E+21", costFormatted: "1 ac", time: 100, totalTime: 1068, gems: 40, totalGems: 440 },
  { level: 24, tier: "Divine", cost: "5E+21", costFormatted: "5 ac", time: 105, totalTime: 1173, gems: 40, totalGems: 480 },
  { level: 25, tier: "Divine", cost: "2E+22", costFormatted: "20 ac", time: 110, totalTime: 1283, gems: 45, totalGems: 525 },
  { level: 26, tier: "Divine", cost: "1E+23", costFormatted: "100 ac", time: 115, totalTime: 1398, gems: 45, totalGems: 570 },

  { level: 27, tier: "Eternal", cost: "5E+23", costFormatted: "500 ac", time: 125, totalTime: 1523, gems: 50, totalGems: 620 },
  { level: 28, tier: "Eternal", cost: "2E+24", costFormatted: "2 ad", time: 135, totalTime: 1658, gems: 55, totalGems: 675 },
  { level: 29, tier: "Eternal", cost: "1E+25", costFormatted: "10 ad", time: 145, totalTime: 1803, gems: 60, totalGems: 735 },
  { level: 30, tier: "Eternal", cost: "5E+25", costFormatted: "50 ad", time: 160, totalTime: 1963, gems: 65, totalGems: 800 },

  { level: 31, tier: "Ancient", cost: "2E+26", costFormatted: "200 ad", time: 180, totalTime: 2143, gems: 70, totalGems: 870 },
  { level: 32, tier: "Ancient", cost: "1E+27", costFormatted: "1 ae", time: 240, totalTime: 2383, gems: 95, totalGems: 965 },
  { level: 33, tier: "Ancient", cost: "5E+27", costFormatted: "5 ae", time: 300, totalTime: 2683, gems: 120, totalGems: 1085 },
  { level: 34, tier: "Ancient", cost: "2E+28", costFormatted: "20 ae", time: 360, totalTime: 3043, gems: 145, totalGems: 1230 },

  { level: 35, tier: "Celestial", cost: "1E+29", costFormatted: "100 ae", time: 420, totalTime: 3463, gems: 170, totalGems: 1400 },
  { level: 36, tier: "Celestial", cost: "5E+29", costFormatted: "500 ae", time: 480, totalTime: 3943, gems: 190, totalGems: 1590 },
  { level: 37, tier: "Celestial", cost: "2E+30", costFormatted: "2 af", time: 540, totalTime: 4483, gems: 215, totalGems: 1805 },
  { level: 38, tier: "Celestial", cost: "1E+31", costFormatted: "10 af", time: 600, totalTime: 5083, gems: 240, totalGems: 2045 },

  { level: 39, tier: "Ascended", cost: "5E+31", costFormatted: "50 af", time: 660, totalTime: 5743, gems: 265, totalGems: 2310 },
  { level: 40, tier: "Ascended", cost: "2E+32", costFormatted: "200 af", time: 720, totalTime: 6463, gems: 290, totalGems: 2600 },
  { level: 41, tier: "Ascended", cost: "1E+33", costFormatted: "1 ag", time: 780, totalTime: 7243, gems: 310, totalGems: 2910 },
  { level: 42, tier: "Ascended", cost: "5E+33", costFormatted: "5 ag", time: 840, totalTime: 8083, gems: 335, totalGems: 3245 },

  { level: 43, tier: "Timeless", cost: "2E+34", costFormatted: "20 ag", time: 900, totalTime: 8983, gems: 360, totalGems: 3605 },
  { level: 44, tier: "Timeless", cost: "1E+35", costFormatted: "100 ag", time: 960, totalTime: 9943, gems: 385, totalGems: 3990 },
  { level: 45, tier: "Timeless", cost: "5E+35", costFormatted: "500 ag", time: 1020, totalTime: 10963, gems: 410, totalGems: 4400 },
  { level: 46, tier: "Timeless", cost: "2E+36", costFormatted: "2 ah", time: 1080, totalTime: 12043, gems: 430, totalGems: 4830 },

  { level: 47, tier: "Infinite", cost: "1E+37", costFormatted: "10 ah", time: 1140, totalTime: 13183, gems: 455, totalGems: 5285 },
  { level: 48, tier: "Infinite", cost: "5E+37", costFormatted: "50 ah", time: 1200, totalTime: 14383, gems: 480, totalGems: 5765 },
  { level: 49, tier: "Infinite", cost: "2E+38", costFormatted: "200 ah", time: 1260, totalTime: 15643, gems: 505, totalGems: 6270 },
].filter((item) => !tier || item.tier === tier);