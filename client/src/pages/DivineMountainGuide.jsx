
// Hammer farming guide for the Divine Mountain page.
// Edit the data below to change what the guide shows.

const AUTHOR = "mariko11";

const INTRO = [
  "Hammer farming is one of the most crucial aspects of Divine Mountain. An efficient hammer farming strategy gets you higher level gear, which helps close the gap between characters, character levels and artifact levels, and between you and players who spend money but have unoptimized hammer farming strategies.",
  "There are many ways to farm hammers, but this guide only covers the most efficient and effective ones: auto spell farming, manual spell farming, base attack farming and Mighty Conqueror attack farming. The main difference between them is your Anvil tier, which generally decides the most efficient method for you. They all share the same idea: kill the wave as quickly as possible while getting killed as quickly as possible by the boss.",
];

const PROGRESSION_NOTE =
  "Your Anvil level decides your farming strategy more than your character level does. Both item rarity and character level limit the damage you can get from a single piece of gear, but Anvil level is the bigger factor.";

const PROGRESSION = [
  "Auto Skill Farm",
  "Basic Attack Farm",
  "Mighty Conqueror Attack Farm",
];

const BENCHMARKS = [
  {
    anvil: "Level 1 - 10",
    methods: ["Auto Skill Farm", "Manual Skill Farm"],
  },
  {
    anvil: "Level 11 - 14",
    methods: ["Basic Attack Farm", "Manual Skill Farm"],
  },
  {
    anvil: "Level 15 & above",
    methods: [
      "Mighty Conqueror Attack Farm (requires a gem to reset class)",
      "Basic Attack Farm",
    ],
  },
];

const STAGE_TIP =
  "For every farming method below, stay on the lowest stage possible where the boss can 1-4 shot you.";

const METHODS = [
  {
    id: "auto-skill",
    title: "Auto Skill Farm",
    badge: "Anvil 1 - 10",
    summary:
      "A hammer farming method generally for players with Anvil level 1 - 10. It relies on three AOE damage characters with different cooldowns, so your characters one shot the wave while no more than 3 spells are off cooldown when the boss shows up.",
    stats: [
      ["Character", "2-3 AOE damage characters with different spell cooldowns"],
      ["Gear", "Enough ATK to 1 shot mobs with spells"],
      ["Stage", "One shot wave + boss 1-3 shots you, depending on spell sync frequency"],
      ["Hammer rate", "400 - 900 (unstable)"],
    ],
    note:
      "This strategy is not optimal when other hammer strategies are available. Because it relies on auto spell casting, there is downtime: you can't one shot the wave the instant it shows up, and you sometimes die to the wave. Spells can also sync up and one shot the boss, although this is quite infrequent with the right characters (farmed the same stage for 2h+).",
  },
  {
    id: "manual-skill",
    title: "Manual Skill Farm",
    badge: "Anvil: any",
    summary:
      "Similar to the auto skill farm, but you cast spells manually. It is the most technical and advanced form of hammer farming and produces one of the highest hammer rates, but it needs manual input from you.",
    stats: [
      ["Character", "Minimum 3 AOE damage characters"],
      ["Gear", "Enough ATK to 1 shot mobs with spells"],
      ["Anvil", "None"],
      ["Stage", "One shot wave + boss 1 shots you"],
      ["Hammer rate", "900 - 1400"],
    ],
    note:
      "This strategy works with many different characters, but the most efficient spell cycle found so far uses Jessie, Lily, Clarissa and the Mage class.",
    stepsTitle: "Spell cycle",
    steps: [
      "Start with Jessie's Rain of Fire.",
      "Just as the meteors are about to hit the enemy, press Lily's ability to fire her arrow at the next wave.",
      "Right after activating Lily's ability, click Fireball to precast it.",
      "For the final wave, use Clarissa.",
    ],
    warning: [
      "Be careful not to kill the boss by accident.",,
    ],
  },
  {
    id: "basic-attack",
    title: "Basic Attack Farm",
    badge: "Anvil 10 - 11 (recommended)",
    summary:
      "Removes spells altogether and relies only on your characters' basic attacks. It is the first farm where gear is a guaranteed requirement.",
    stats: [
      ["Character", "None"],
      ["Anvil", "10 - 11 (recommended)"],
      [
        "Gear",
        "Enough ATK to 1 shot mobs with auto attack. Unlocking Epic and Legendary gear is recommended before attempting this farm.",
      ],
      ["Stage", "One shot wave + boss 1 shots you"],
      ["Hammer rate", "700 - 900"],
    ],
    note:
      "This is where class diversity helps. You could use the Mage class to get the stats to one shot mobs, or the Archer class for the attack speed to kill waves faster.",
    warning: [
      "AVOID ANY EVASION, HP, OR DEFENSE STAT OR THESE COULD RUIN YOUR RUN.",
      "Don't stack too much ATK SPD or you will one shot the boss. Get the damage needed to one shot mobs before getting any ATK SPD.",
    ],
  },
  {
    id: "mighty-conqueror",
    title: "Mighty Conqueror Attack Farm",
    badge: "Anvil 15+",
    summary:
      "Builds on the basic attack farm and brings the splash damage of Mighty Conqueror into play.",
    stats: [
      ["Character", "None (depending on boss, buff character could be used)"],
      ["Gear", "Mythic level item required (Requires 5x archer farm's damage)"],
      ["Anvil", "15+"],
      ["Stage", "One shot wave + boss 1 shots you"],
      ["Hammer rate", "1000+ (seen rates of 1750+/h. Source: MioAsuna go pester him about hammer farm)"],
    ],
    note:
      "Similar to the basic attack farm, make sure not to get more ATK SPD before reaching the damage threshold.",
    warning: [
      "AVOID ANY EVASION, HP, OR DEFENSE STAT OR THESE COULD RUIN YOUR RUN.",
    ],
  },
];

function StatList({ stats }) {
  return (
    <dl className="guide-stats">
      {stats.map(([label, value]) => (
        <div key={label} className="guide-stat">
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function MethodCard({ method }) {
  // Supports both a single warning string and multiple warnings.
  const warnings = method.warning
    ? Array.isArray(method.warning)
      ? method.warning
      : [method.warning]
    : [];

  return (
    <article className="calc-card guide-card" id={method.id}>
      <h2>
        {method.title}
        <span className="guide-badge">{method.badge}</span>
      </h2>

      <p>{method.summary}</p>

      <StatList stats={method.stats} />

      {method.steps && (
        <>
          <h3 className="guide-subhead">{method.stepsTitle}</h3>
          <ol className="guide-steps">
            {method.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </>
      )}

      {method.note && (
        <p className="guide-callout">
          <strong>Note:</strong> {method.note}
        </p>
      )}

      {warnings.length > 0 && (
        <div className="guide-warnings">
          {warnings.map((warning, index) => (
            <p
              className="guide-callout guide-callout-warn"
              key={index}
            >
              <strong>Warning:</strong> {warning}
            </p>
          ))}
        </div>
      )}
    </article>
  );
}

export default function DivineMountainGuide() {
  return (
    <div className="page page-xl">
      <h1>Hammer Farming Guide</h1>
      <p className="dash-sub">Guide by {AUTHOR}</p>

      <section className="calc-card guide-card">
        <h2>What is hammer farming?</h2>
        {INTRO.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </section>

      <section className="calc-card guide-card">
        <h2>General progression</h2>
        <p>{PROGRESSION_NOTE}</p>

        <ol className="guide-path" aria-label="Farm progression">
          {PROGRESSION.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ol>

        <h3 className="guide-subhead">
          Farm progression by Anvil level
        </h3>

        <dl className="calc-results">
          {BENCHMARKS.map((row) => (
            <div
              key={row.anvil}
              className="calc-result guide-benchmark"
            >
              <dt>{row.anvil}</dt>
              <dd>{row.methods.join(" / ")}</dd>
            </div>
          ))}
        </dl>

        <p className="guide-callout">{STAGE_TIP}</p>
      </section>

      <div className="guide-methods">
        {METHODS.map((method) => (
          <MethodCard key={method.id} method={method} />
        ))}
      </div>
    </div>
  );
}
