// Necromancer (Mistress of the Night) class guide.
// Edit the text and lists below to update the page.

const SECTIONS = {
  rundown: "Brief Class Rundown",
  overview: "Intro - Quick Overview",
  role: "Role - The Tankiest Tank :]",
  gear: "❗ Gear - Gear hungry necromancer",
  stats: "❗ Gear Stat - Best and Worst Choices",
  companions: "❗ Companions",
  overall: "❗ Overall",
  mountain: "❗ Sakuya Vs Divine Mountain",
};

const PASSIVES = [
  { level: 5, name: "Atk Buff", text: "+10% Atk Dmg" },
  {
    level: 10,
    name: "Immortal Ghost",
    text: "Summon an immortal ghost behind Sakuya with 35% of Sakuya Attack and 2.11 attack spd",
  },
  {
    level: 20,
    name: "Weak Boss Skelly",
    text: "Upon reaching the boss stage Sakuya will summon 2 weaker variants of the skelly with 25% of Sakuya hp and attack alongside with what seemingly is 100% of your defense and 2.11 attack spd",
  },
  {
    level: 40,
    name: "Undead Buff",
    text: "All of the unit summoned by Sakuya are empowered by an additional 25%",
  },
];

const BUILDS = [
  {
    title: "Attack based Necromancer",
    tag: "More optimal if you don’t have Adora",
    primary: ["Atk Spd", "Attack", "Health", "Defense"],
    secondary: ["Pure Damage", "Crit Rate", "Crit Damage", "Skill Damage", "Skill Cooldown", "Evasion"],
    note: "Once crit rate and pure damage reach around 70% you can prioritize other stats.",
  },
  {
    title: "Spell based Necromancer",
    tag: "Adora required",
    primary: ["Attack", "Health", "Defense", "Atk Spd"],
    secondary: ["Skill Damage", "Skill Cooldown", "Pure Damage", "Crit Rate", "Crit Damage", "Evasion"],
  },
];

function Section({ id, children }) {
  return (
    <section id={id} className="cg-section">
      <h2>{SECTIONS[id]}</h2>
      {children}
    </section>
  );
}

function Priority({ label, items }) {
  return (
    <div>
      <span className="cg-label">{label}</span>
      <ol className="cg-priority">
        {items.map((item) => (
          <li key={item}>
            <span className="cg-chip">{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function NecromancerGuide() {
  return (
    <div className="page cg">
      <header className="cg-head">
        <p className="cg-kicker">IWO Class Guide</p>
        <h1>Level 60 Mistress Of The Night</h1>
        <p className="cg-meta">By Yonteel / Mariko11 / TarroParrot47 / Number 1 Adora Simp / #1 Hex Hater</p>
        <p className="cg-meta">November 7th 2026</p>
      </header>

      <p className="cg-note">
        <strong>Note:</strong> Necromancer’s summon does not inherit companion’s buff (meaning they
        are unable to be buff aside from Sakuya’s Passive)
      </p>

      <nav aria-label="Guide sections">
        <ul className="cg-toc">
          {Object.entries(SECTIONS).map(([id, title]) => (
            <li key={id}>
              <a href={`#${id}`}>{title}</a>
            </li>
          ))}
        </ul>
      </nav>

      <Section id="rundown">
        <h3>Abilities: Call of the Dead</h3>
        <p>
          Call of the Dead is the necromancer Active abilities, where she apply a 50% single target
          damage over 10s (70% dot and aoe unlock at level 60) and if the affected target dies it
          will spawn skelly with 30% of your hp and 40% of your attack alongside with what seemingly
          is 100% of your defense.
        </p>

        <h3>Passive</h3>
        <div className="cg-passives">
          {PASSIVES.map((p) => (
            <div key={p.level} className="cg-passive">
              <div className="cg-lv" aria-label={`Level ${p.level}`}>
                <span>Lv</span>
                <strong>{p.level}</strong>
              </div>
              <div>
                <h4>{p.name}</h4>
                <p>{p.text}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="cg-note">
          <strong>Note:</strong> Game state such as early game mid game or late game does not mean
          gear level or gear’s tier instead it is referring to character collection early game being
          companion all at d0 mid game being d3 and late game being d5.
        </p>
      </Section>

      <Section id="overview">
        <p>
          In this guide, we will go over how to effectively play Necromancer, covering her best
          roles, gear choices, and companion recommendations, as well as other factors that may
          influence your decision to use her. By the end, you should have a better understanding of
          her strengths, weaknesses, and how to build her to maximize her potential.
        </p>
      </Section>

      <Section id="role">
        <p>
          The Necromancer functions similarly to a mage variant of the Valkyrie class. She offers an
          exceptionally high level of survivability while maintaining relatively decent damage
          output when built correctly. At max level, she is arguably the class with the highest
          overall survivability, primarily due to her unique ability to summon skeletal soldiers,
          allowing her to tank at least two guaranteed hits from a boss.
        </p>
        <p>
          Fulfilling the role of a tank also gives you greater flexibility when selecting item
          stats, allowing you to prioritize a wider variety of offensive and utility options without
          sacrificing survivability. Additionally, her ability to consistently absorb incoming
          damage, combined with her passive abilities that primarily consist of self-summon-exclusive
          buffs, significantly lowers the investment required to use her effectively. These traits
          make her a relatively accessible option even without an extensive companion roster,
          allowing her to perform at a relatively consistent level from the early mid game through
          the early late game without relying heavily on external sources of buffs or support. Unlike
          many of the other classes in the game.
        </p>
      </Section>

      <Section id="gear">
        <p>
          Similar to Valkyrie, Necromancers are heavily item-dependent, meaning they require a
          relatively high item level and tier to perform effectively. This is primarily due to her
          passive abilities once again consisting of mostly self-summon-exclusive buffs as well as
          summons that are incapable of being buffed. As a result, even when paired with fully
          maxed-out characters capable of dealing massive damage, and buff. The class itself
          provides little to no additional value to the team. This heavy reliance on gear is
          ultimately what makes her particularly effective for players in the early to early-late
          game, where healing characters are generally weaker and a lack of Destiny options often
          results in the need of another form of sustain. However, these same limitations are also
          what cause her effectiveness to fall off drastically in the later stages of the game,
          where survivability is increasingly provided through character Destinies. Thus making her
          strong point increasingly obsolete at later levels.
        </p>
      </Section>

      <Section id="stats">
        <p className="cg-note">
          <strong>Note:</strong> At large number health is generally better than defense
        </p>
        <p>
          Currently there are two ways to build necromancer one is spell based necromancer and the
          second being attack base necromancer, attack being more optimal if you don’t have Adora,
          and spell being more optimal when paired with Adora.
        </p>

        <div className="cg-builds">
          {BUILDS.map((b) => (
            <article key={b.title} className="cg-build">
              <h3>{b.title}</h3>
              <p className="cg-tag">{b.tag}</p>
              <Priority label="Primary stat" items={b.primary} />
              <Priority label="Secondary stat" items={b.secondary} />
              {b.note && <p className="cg-build-note">{b.note}</p>}
            </article>
          ))}
        </div>
      </Section>

      <Section id="companions">
        <p className="cg-soon">Coming soon.</p>
      </Section>

      <Section id="overall">
        <p>
          Overall, necromancer is like the next step of valkyrie and the precursor to arcane and
          star mage. Where you would use her once you obtain several high damage AOE characters at
          D0 and strong attack or stat buff until you are able to complete your mid game star mage or arcane mage roster.
        </p>
      </Section>

      <Section id="mountain">
        <p>
          Do not use necromancer before level 60 and due to high level/item tier restriction
          necromancer at Sakuya is currently not recommended.
        </p>
      </Section>
    </div>
  );
}