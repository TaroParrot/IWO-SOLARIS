// Expedition Anvil Data
// Edit this file to change the Expedition Anvil Table.
//
// level      = the level you are upgrading FROM (level 1 means the 1 → 2 upgrade)
// tier       = the tier you are in while doing that upgrade
// cost       = gold cost (scientific notation)
// time       = upgrade time in minutes
// totalTime  = cumulative time in minutes
// gems       = gems needed to skip this upgrade
// totalGems  = cumulative gems

export const expeditionAnvilData = (tier) => [
  { level: 1, tier: "Common", cost: "5E+3", costFormatted: "5K", time: 5, totalTime: 5, gems: 0, totalGems: 0 },

  { level: 2, tier: "Uncommon", cost: "5E+5", costFormatted: "500K", time: 1, totalTime: 6, gems: 10, totalGems: 10 },
  { level: 3, tier: "Uncommon", cost: "5E+7", costFormatted: "50M", time: 10, totalTime: 16, gems: 10, totalGems: 20 },

  { level: 4, tier: "Rare", cost: "5E+8", costFormatted: "500M", time: 20, totalTime: 36, gems: 20, totalGems: 40 },
  { level: 5, tier: "Rare", cost: "5E+9", costFormatted: "5B", time: 30, totalTime: 66, gems: 30, totalGems: 70 },

  { level: 6, tier: "Epic", cost: "5E+10", costFormatted: "50B", time: 45, totalTime: 111, gems: 45, totalGems: 115 },
  { level: 7, tier: "Epic", cost: "5E+11", costFormatted: "500B", time: 60, totalTime: 171, gems: 60, totalGems: 175 },
  { level: 8, tier: "Epic", cost: "5E+12", costFormatted: "5T", time: 75, totalTime: 246, gems: 75, totalGems: 250 },
  { level: 9, tier: "Epic", cost: "5E+13", costFormatted: "50T", time: 95, totalTime: 341, gems: 95, totalGems: 345 },
  { level: 10, tier: "Epic", cost: "5E+14", costFormatted: "500T", time: 115, totalTime: 456, gems: 115, totalGems: 460 },

  { level: 11, tier: "Legendary", cost: "5E+15", costFormatted: "5AA", time: 135, totalTime: 591, gems: 135, totalGems: 595 },
  { level: 12, tier: "Legendary", cost: "5E+16", costFormatted: "50AA", time: 160, totalTime: 751, gems: 160, totalGems: 755 },
  { level: 13, tier: "Legendary", cost: "5E+17", costFormatted: "500AA", time: 185, totalTime: 936, gems: 185, totalGems: 940 },
  { level: 14, tier: "Legendary", cost: "5E+18", costFormatted: "5AB", time: 210, totalTime: 1146, gems: 210, totalGems: 1150 },

  { level: 15, tier: "Mythical", cost: "5E+19", costFormatted: "50AB", time: 240, totalTime: 1386, gems: 240, totalGems: 1390 },
  { level: 16, tier: "Mythical", cost: "5E+20", costFormatted: "500AB", time: 270, totalTime: 1656, gems: 270, totalGems: 1660 },
  { level: 17, tier: "Mythical", cost: "5E+21", costFormatted: "5AC", time: 300, totalTime: 1956, gems: 300, totalGems: 1960 },
  { level: 18, tier: "Mythical", cost: "5E+22", costFormatted: "50AC", time: 335, totalTime: 2291, gems: 335, totalGems: 2295 },

  { level: 19, tier: "Holy", cost: "5E+23", costFormatted: "500AC", time: 370, totalTime: 2661, gems: 370, totalGems: 2665 },
  { level: 20, tier: "Holy", cost: "5E+24", costFormatted: "5AD", time: 405, totalTime: 3066, gems: 405, totalGems: 3070 },
  { level: 21, tier: "Holy", cost: "5E+25", costFormatted: "50AD", time: 445, totalTime: 3511, gems: 445, totalGems: 3515 },
  { level: 22, tier: "Holy", cost: "5E+26", costFormatted: "500AD", time: 485, totalTime: 3996, gems: 485, totalGems: 4000 },

  { level: 23, tier: "Divine", cost: "5E+27", costFormatted: "5AE", time: 525, totalTime: 4521, gems: 525, totalGems: 4525 },
  { level: 24, tier: "Divine", cost: "5E+28", costFormatted: "50AE", time: 570, totalTime: 5091, gems: 570, totalGems: 5095 },
  { level: 25, tier: "Divine", cost: "5E+29", costFormatted: "500AE", time: 615, totalTime: 5706, gems: 615, totalGems: 5710 },
  { level: 26, tier: "Divine", cost: "5E+30", costFormatted: "5AF", time: 660, totalTime: 6366, gems: 660, totalGems: 6370 },

  { level: 27, tier: "Eternal", cost: "5E+31", costFormatted: "50AF", time: 710, totalTime: 7076, gems: 710, totalGems: 7080 },
  { level: 28, tier: "Eternal", cost: "5E+32", costFormatted: "500AF", time: 760, totalTime: 7836, gems: 760, totalGems: 7840 },
  { level: 29, tier: "Eternal", cost: "5E+33", costFormatted: "5AG", time: 810, totalTime: 8646, gems: 810, totalGems: 8650 },
  { level: 30, tier: "Eternal", cost: "5E+34", costFormatted: "50AG", time: 865, totalTime: 9511, gems: 865, totalGems: 9515 },

  { level: 31, tier: "Ancient", cost: "5E+35", costFormatted: "500AG", time: 920, totalTime: 10431, gems: 920, totalGems: 10435 },
  { level: 32, tier: "Ancient", cost: "5E+36", costFormatted: "5AH", time: 975, totalTime: 11406, gems: 975, totalGems: 11410 },
  { level: 33, tier: "Ancient", cost: "5E+37", costFormatted: "50AH", time: 1035, totalTime: 12441, gems: 1035, totalGems: 12445 },
  { level: 34, tier: "Ancient", cost: "5E+38", costFormatted: "500AH", time: 1095, totalTime: 13536, gems: 1095, totalGems: 13540 },

  { level: 35, tier: "Celestial", cost: "5E+39", costFormatted: "5AI", time: 1155, totalTime: 14691, gems: 1155, totalGems: 14695 },
  { level: 36, tier: "Celestial", cost: "5E+40", costFormatted: "50AI", time: 1220, totalTime: 15911, gems: 1220, totalGems: 15915 },
  { level: 37, tier: "Celestial", cost: "5E+41", costFormatted: "500AI", time: 1285, totalTime: 17196, gems: 1285, totalGems: 17200 },
  { level: 38, tier: "Celestial", cost: "5E+42", costFormatted: "5AJ", time: 1350, totalTime: 18546, gems: 1350, totalGems: 18550 },

  { level: 39, tier: "Ascended", cost: "5E+43", costFormatted: "50AJ", time: 1420, totalTime: 19966, gems: 1420, totalGems: 19970 },
  { level: 40, tier: "Ascended", cost: "5E+44", costFormatted: "500AJ", time: 1490, totalTime: 21456, gems: 1490, totalGems: 21460 },
  { level: 41, tier: "Ascended", cost: "5E+45", costFormatted: "5AK", time: 1560, totalTime: 23016, gems: 1560, totalGems: 23020 },
  { level: 42, tier: "Ascended", cost: "5E+46", costFormatted: "50AK", time: 1635, totalTime: 24651, gems: 1635, totalGems: 24655 },

  { level: 43, tier: "Timeless", cost: "5E+47", costFormatted: "500AK", time: 1710, totalTime: 26361, gems: 1710, totalGems: 26365 },
  { level: 44, tier: "Timeless", cost: "5E+48", costFormatted: "5AL", time: 1785, totalTime: 28146, gems: 1785, totalGems: 28150 },
  { level: 45, tier: "Timeless", cost: 5E+49 ? "5E+49" : "5E+49", costFormatted: "50AL", time: 1865, totalTime: 30011, gems: 1865, totalGems: 30015 },
  { level: 46, tier: "Timeless", cost: "5E+50", costFormatted: "500AL", time: 1945, totalTime: 31956, gems: 1945, totalGems: 31960 },

  { level: 47, tier: "Infinite", cost: "5E+51", costFormatted: "5AM", time: 2025, totalTime: 33981, gems: 2025, totalGems: 33985 },
  { level: 48, tier: "Infinite", cost: "5E+52", costFormatted: "50AM", time: 2110, totalTime: 36091, gems: 2110, totalGems: 36095 },
  { level: 49, tier: "Infinite", cost: 5E+53 ? "5E+53" : "5E+53", costFormatted: "500AM", time: 2195, totalTime: 38286, gems: 2195, totalGems: 38290 },
].filter((item) => !tier || item.tier === tier);