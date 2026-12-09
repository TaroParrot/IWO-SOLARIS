// Game update history data.
// Edit this file to change what the balanceChange page shows.
// Each update contains a date and one or more sections.

const section = (title, items) => ({
  title,
  items,
});

export const balanceChange = [
  {
    id: "2026-10-15",
    date: "October 15, 2026",
    sections: [
      section("Mighty Conqueror — Buff", [
        "Crush damage (Lv. 1 / 2 / 3): 1100% / 1300% / 1500% → 1100% / 1500% / 2000%.",
        "Crush cooldown: 20 / 20 / 20 → 15 / 10 / 5.",
        "The Crush cooldown-reduction passive has been replaced with 20% splash damage from basic attacks.",
      ]),
      section("Arcane Enchantress — Buff", [
        "Malediction: targets take 20–30% more damage for 5 seconds, up from 3 seconds.",
        "Fixed a bug that prevented this effect from working.",
        "Passive skill cooldown reduction: 15% → 25%.",
      ]),
      section("Legendary Sniper — Adjustment", [
        "Attack speed passives (Lv. 1 / 2 / 3): 15% / 20% / 30% → 10% / 15% / 20%.",
        "This addresses an overly strong combination with percentage-damage relics.",
      ]),
      section("Dungeon Changes", [
        "Living Cave: unchanged in this update. Time skips are planned for a future update.",
        "Underground Thicket: reward amounts now increase with difficulty, with guaranteed hammers added.",
        "Hellish Rift: Magic Dust rewards increased 75× at Lv. 1 and 10× at Lv. 100, with slower reward growth between levels. Golden Magic Dust drops have been significantly reduced (20%).",
        "Sands of Eternity: Seal of Mastery now has a 100% drop chance, with the amount increased by roughly 3×.",
        "Frost Jaws: the strawberry gift now has a 100% drop chance, and dust rewards have increased 10×.",
      ]),
    ],
  },

  {
    id: "2026-10-21",
    date: "October 21, 2026",
    sections: [
      section("Fixes & Improvements", [
        "Fixed an issue that granted abnormally high offline rewards.",
        "Clarissa’s skill now casts with a short delay to help prevent freezes in Divine Trial.",
        "Added Do not show again for pop-up offers.",
        "Event pop-ups now appear once per event, rather than every time you log in.",
        "Added voice acting for five characters.",
      ]),
      section("Wings of Dawn Rebalance", [
        "The artifact now deals damage based on the enemy’s current HP, instead of maximum HP. Its damage percentage has also increased.",
        "Rarity 1: 0.2% → 0.3%.",
        "Rarity 2: 0.4% → 0.6%.",
        "Rarity 3: 0.6% → 0.9%.",
        "This progression continues up to rarity 10: 3% of current HP, replacing 2% of maximum HP.",
      ]),
      section("Dungeon Reward Changes", [
        "Living Cave: no changes.",
        "Underground Thicket — Skill Books drop rate: 20% → 100%.",
        "Underground Thicket — Gems drop rate: unchanged at 10%.",
        "Underground Thicket — Keys received: 3 → 2.",
        "Underground Thicket — Key price: 25 → 50 Gems.",
        "Hellish Rift — Gold Dust drop rate: 20% → 100%.",
        "Hellish Rift — Magic Dust drop rate: unchanged at 100%.",
        "Sands of Eternity — Seal of Mastery drop rate: unchanged at 100%.",
        "Sands of Eternity — Pet Tickets drop rate: 10% → 20%.",
        "Frost Jaws — Sympathy Gift (+20) drop rate: 30% → 100%.",
        "Frost Jaws — Magic Dust drop rate: unchanged at 100%.",
        "Frost Jaws — Sympathy Gift (+10) removed from the drop pool.",
      ]),
    ],
  },

  {
    id: "2026-10-29",
    date: "October 29, 2026",
    sections: [
      section("New Class: Necromancer", [
        "Why let a defeated enemy go to waste? Your next ally might be standing on the other side of the battlefield.",
        "The Mage class has a new branch, with bat and skeleton summons ready to fight by your side!",
        "Your main skill places a mark on an enemy. If that enemy dies while the mark is active, it rises again as a skeleton fighting for you.",
        "Get early access through the paid pass in the Halloween event.",
        "Free access for everyone is currently planned for roughly two months later, once the class has been polished.",
        "This is early access: visuals, mechanics and balance will continue to be refined.",
      ]),
      section("Halloween Event & Makeover", [
        "New loading screen and loading music.",
        "New Halloween event featuring a new character.",
        "Halloween sale.",
      ]),
      section("Divine Summon: The Seven Sins", [
        "A new summon banner brings together seven powerful Archdemonesses, each representing a sin, with more joining the roster over time.",
        "Meet Josephine, the Archdemoness of Greed, also known as the Mistress of Finance.",
        "Collect Shards through various in-game events and the bank to summon these Mythic girls outside their events.",
        "100 Shards = 1 Mythic girl.",
      ]),
      section("Automatic Event Anvil Upgrades", [
        "Automatic event anvil upgrades have been added.",
        "Open the event anvil and enable the auto-upgrade checkbox.",
        "Once the timer finishes, it will level up automatically as long as you have enough gold.",
      ]),
      section("More Goals & Rewards", [
        "The ongoing reward offer has been extended, with additional goals to complete and rewards to claim.",
      ]),
      section("Fixes", [
        "Fixed the Battle Pass currency display.",
        "Fixed gifts being usable beyond the maximum limit.",
        "Fixed payment issues affecting players in China, Japan and Korea.",
        "Fixed prices for duplicate Mythic girls in events.",
      ]),
      section("Coming Next: Guilds", [
        "The first version of Guilds arrives in a separate update on October 29, exclusively on Web Version, while server load is being tested.",
        "For players on other platforms, Guilds are currently expected on November 4.",
        "That date is tentative, so keep an eye out for confirmation.",
      ]),
    ],
  },

  {
    id: "2026-11-04",
    date: "November 4, 2026",
    sections: [
      section("New Game Mode: Tavern", [
        "Build your own tavern, unlock kitchen stations and discover new dishes.",
        "Invite guests using charges that regenerate over time.",
        "Regular guests order food and are served automatically, leaving resources for you to collect and invest in your tavern.",
        "Develop your menu: unlock and upgrade dishes.",
        "Grow your tavern: serve guests, expand your kitchen and raise your rank.",
        "Strengthen your main game: earn permanent bonuses through tavern progression.",
        "Meet special story guests: figure out their favourite dishes through dialogue to receive unique gifts with upgradeable bonuses.",
        "Remember to collect your earnings from the tavern’s storage before spending them on upgrades.",
      ]),
      section("Raven Joins the Permanent Summon", [
        "Raven joins the two girls already available in the main summon banner.",
        "This is the permanent banner, so she won’t disappear when a limited-time event ends.",
      ]),
      section("Fixes & Improvements", [
        "Updated the support link.",
        "Improved the appearance of interface windows.",
        "Fixed some skills in the skill tree.",
        "Fixed a crash when entering the game.",
      ]),
      section("Guild System Launch", [
        "The Guild System is officially launched!",
        "More damage, more resources, and passive buffs for every guildmate.",
        "Quest Board: complete daily assignments and contribute to overall progress. Completed orders grant guild experience and personal guild currency.",
        "Guild Development: upgrade permanent bonuses for all members and temporary buffs for your own squad. Improve the economy, hero stats, and boss damage.",
        "Bosses: fight powerful opponents with unique abilities and defense. Adapt your tactics, deal maximum damage, and receive rewards for attacks and victories.",
        "Guilds unlock at level 10. You can create your own team for crystals or join an existing one.",
        "Guild Lobby: use guild chat, track member activity, and get quick access to cooperative events.",
        "Guild Rankings: a ranking of all guilds is being added, alongside several technical fixes.",
      ]),
    ],
  },

  {
    id: "2026-11-06",
    date: "November 6, 2026",
    sections: [
      section("Fixes & Improvements", [
        "Building income: the previous update reduced building income because of how bonuses affected building earnings. We fixed one of the two issues behind the drop. The second fix is planned for a later update.",
        "Farm bonuses: we checked the Farm bonuses and skill tree and confirmed that all bonuses are working as intended. Some may still not appear in the UI. For example, Alraune’s pet bonus still applies even if it isn’t shown on the pet’s stats.",
        "Farm controls: fixed an issue that blocked clicks in the Farm.",
        "Quest rewards: restored the previous reward amounts.",
      ]),
      section("Farm & Tavern Battle Passes", [
        "The Farm and Tavern each have their own Battle Pass.",
        "Progress in either mode advances its own pass, and neither pass has a time limit.",
        "Purchasing the Tavern Battle Pass grants the Tavern License, which triples your Tavern’s guest limit.",
      ]),
    ],
  },

  {
    id: "2026-11-18",
    date: "November 18, 2026",
    sections: [
      section("Guild Blacksmith", [
        "The Guild Blacksmith lets you temper your hero’s 9 main equipment slots, boosting the stats of whatever you equip in them.",
        "Spend Dragon Scales to upgrade a slot, up to level 20.",
        "Each successful attempt adds 1 level.",
        "A failed attempt resets that slot’s tempering level to 0.",
        "Success chances decrease as you climb, so every high-level attempt comes with a little extra suspense.",
        "Flame Scales give your attempt a +15% success chance bonus.",
        "Tempering belongs to the slot. Swap in a new item and it inherits the bonus straight away.",
        "Your progress and bonuses also stay with you if you leave or change guilds.",
      ]),
      section("Building Income Fix", [
        "We've fixed the second issue affecting building income.",
        "This one was smaller, so the difference may be subtle, but affected buildings should now earn more.",
      ]),
      section("Black Friday Offers", [
        "New customizable bundles are available on Steam and Web.",
        "Choose the rewards inside each bundle to tailor the offer to you.",
        "To find them, open the Bank at the bottom of the screen. These bundles are in that Bank, rather than the offers and promotions menu on the side.",
      ]),
    ],
  },

  {
    id: "2026-11-24",
    date: "November 24, 2026",
    sections: [
      section("Necromancer Opens to All Players", [
        "With the upcoming update, the Necromancer class will become available to everyone.",
        "Thank you for sharing your feedback on the class. It still needs further work, and development will continue refining it.",
        "All summons will receive increased damage and health, making them 20–30% stronger.",
      ]),
      section("New: Rush Events", [
        "Starting Wednesday, join a group of 10 players and compete to see who can complete the event objective fastest.",
        "Each race has its own goal, always tied to spending a particular resource.",
        "Check the objective, put your resources to work, and race toward the finish.",
        "You'll earn rewards along the way, including unique profile decorations.",
        "Missed a decoration? Rush Events will return regularly, with two events every week, giving you more chances to earn them.",
      ]),
    ],
  },

  {
    id: "2026-12-01",
    date: "December 1, 2026",
    sections: [
      section("Divine Trial", [
        "The mode is being reworked with a clean start for everyone, new team-building decisions, and rewards beyond the leaderboard.",
        "The event will run Wednesday through Friday, with three attempts available each day.",
        "Everyone starts from scratch: Girl duplicates, the Skill Tree, and event artifacts will no longer affect this mode.",
        "Players will build their team during the event by choosing characters, equipment, and bonuses as they progress. The main-game girl collection will no longer carry over.",
        "The mode is getting its own Battle Pass, with rewards for event progression alongside leaderboard placement rewards.",
      ]),
      section("New Mechanic: Skills Breakthrough", [
        "Skills Breakthrough allows skills to be upgraded beyond their current maximum level.",
        "These upgrades can significantly increase village income.",
        "Breakthrough requires a new currency available exclusively through Divine Trial rewards.",
      ]),
      section("Wings of Dawn — Adjustment", [
        "Damage will be capped at 1,000% of the hero’s base damage.",
        "At 200% Crit Damage, it will still provide a 5× multiplier to auto-attack DPS.",
        "The cap is intended to keep the effect powerful while preventing it from defeating enemies whose HP exceeds actual DPS by thousands of times.",
        "With this cap in place, the developers plan to remove the restriction on using Wings of Dawn against the Guild Boss in an upcoming patch.",
      ]),
      section("Overheal — Adjustment", [
        "Overheal will be capped at 200% of the hero’s maximum HP.",
        "The cap prevents certain builds from accumulating Overheal exceeding maximum HP by more than 100 times and becoming effectively invulnerable.",
      ]),
      section("Hero’s Goblet — Buff", [
        "Crit Damage range: 25–140% → 50–500%.",
      ]),
      section("Horn of Overflow — Buff", [
        "Damage from healing range: 20–70% → 50–275%.",
      ]),
      section("Shadow Assassin — Buff", [
        "Passive Attack: 5% → 10%.",
        "Passive Crit Damage: 40% → 100%.",
        "Execution skill radius: 25 → 50.",
      ]),
      section("Hammer Berserker — Crush Adjustments", [
        "Crush combined the highest single-target damage with the lowest cooldown in the game. When paired with Skill Damage and Cooldown Recovery, it became too powerful.",
        "Cooldown across skill levels: 15 / 10 / 5 seconds → 15 / 13 / 10 seconds.",
        "Main-effect damage across skill levels: 1,000 / 1,500 / 2,000 → 800 / 1,000 / 1,200.",
        "Damage over time remains unchanged.",
        "Crush will still offer the highest single-target damage in the game, with a more balanced combination of damage and cooldown.",
      ]),
      section("Arcane Enchantress — Buff", [
        "Passive Skill Damage Boost: 20% → 25%.",
        "Malediction cooldown at the final hero class level: 15 → 13 seconds.",
      ]),
      section("Developer Note: Rush Events", [
        "The developers have heard the initial feedback on Rush Events and are working on changing how matchmaking starts.",
        "Lobbies will form when players press “Start Search”, rather than having everyone start together at a fixed UTC time.",
        "This will let players begin the competition when it suits them, on equal terms with the other players in their lobby.",
        "The matchmaking change is still in development and will arrive in a future update.",
      ]),
    ],
  },
  {
    id: "2026-12-07",
    date: "December 7, 2026",
    sections: [
      section("Mythic Girl Duplicates — Bug Fix", [
        "Fixed an issue that prevented players from purchasing duplicates of the Mythic girl in the event.",
      ]),
      section("Divine Trial — Progression & Rewards", [
        "Altar upgrades: Costs are increasing, but will remain below the values from before the mode's rework.",
        "Ranking rewards: Significantly increased to reflect the change from three events per week to one.",
        "Paid event pass: Rewards are increasing.",
        "Girl recruitment costs: Rare girls will cost less, Epic prices will stay the same, and Legendary and Mythic girls will cost more.",
        "Runes: The number awarded during runs is increasing.",
      ]),
      section("Stronger Enemies at Higher Stages", [
        "Enemy stats will scale much more sharply as you progress. Compared with the current balance:",
        "Stage 25: Enemy stats stay the same.",
        "Stage 100: Enemy stats are 6.4 times as high.",
        "Stage 500: Enemy stats are 1,871 times as high.",
        "The goal is to make runs more dynamic and less time-consuming, with a steeper challenge at higher stages.",
      ]),
    ],
  },
    {
    id: "2026-12-09",
    date: "December 9, 2026",
    sections: [
      section("New Equipment Rarities", [
        "The Anvil's equipment pool is expanding from 10 rarities to 15, giving you more room to improve your gear.",
        "Lower upgrade costs.",
        "Shorter upgrade waiting times.",
        "Lower costs to speed up upgrades.",
      ]),
      section("Village — New Buildings & Rebalance", [
        "Four new buildings: Hospital, Observatory, Hotel, and Ramen Shop.",
        "Income progression, upgrade costs, and the income multipliers awarded at building level milestones have been reviewed.",
        "The goal is to make every building more valuable, with a more even contribution to your village's income.",
        "This rebalance isn't intended to significantly increase or decrease your village's overall earnings.",
      ]),
      section("Event Matchmaking — Adjustment", [
        "Previously, matchmaking relied on a single stat: Sakuya's Power. That didn't always reflect how competitive an account could be in ranked events.",
        "The new formula primarily considers your heroine collection. A larger, stronger collection carries more weight when forming groups, helping match you with more comparable opponents.",
      ]),
      section("Guild Boss Changes", [
        "Starting at difficulty 21, Guild Boss modifiers have been adjusted to make matchups more balanced across different builds.",
        "Previously, 7 out of 10 bosses had either 90% evasion or an 80% Attack Speed reduction, putting a particularly heavy burden on auto-attack builds. The revised modifiers offer more variety and a fairer balance between playstyles.",
        "Guild bosses now deal slightly more damage.",
        "Percentage-based damage against the dragon is planned for an upcoming patch.",
      ]),
    ],
  },
];
