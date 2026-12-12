// Edit this file to add, rename or remove dashboard items.
// A leaf has a `path`; a group has `children`.
export const menu = [
  {
    label: "General",
    children: [
      { label: "Balance Change", path: "general/balance-change" },
      { label: "Past Schedule", path: "general/past-schedule" },
      { label: "Class", path: "general/class" },
      { label: "Character", path: "general/character" },
      { label: "Economy", path: "general/economy" },
      { label: "Skill Tree", path: "general/economy" },
      { label: "Damage Calculator", path: "general/damage-calculator" },
    ],
  },
  {
    label: "Event",
    children: [
      {
        label: "Astral Arena",
        children: [
          { label: "Astral Arena Guide", path: "event/astral-arena/guide" },
          {
            label: "Event Calculator",
            title: "Astral Arena - Event Calculator",
            path: "event/astral-arena/Calculator",
          },
        ],
      },
      {
        label: "Divine Mountain",
        children: [
          { label: "Divine Mountain Guide", path: "event/divine-mountain/guide" },
          {
            label: "Event Calculator",
            title: "Divine Mountain - Event Calculator",
            path: "event/divine-mountain/Calculator",
          },
        ],
      },
    ],
  },
  {
    label: "Resources",
    children:[
      {label: "Event Anvil Resources", path: "resources/event-anvil-resources"},
      {label: "Expedition Anvil Resources", path: "resources/expedition-anvil-resources"},
      {label: "Resources 3", path: "resources/resources-3"},
      {label: "Resources 4", path: "resources/resources-4"},
    ],
  },
  {
    label: "Class Guide",
    children:[
      {label: "Necromancer ", path: "class-guide/necromancer-guide"},
      {label: "Class Guide 2", path: "class-guide/resources-2"},
      {label: "Class Guide 3", path: "class-guide/resources-3"},
      {label: "Class Guide 4", path: "class-guide/resources-4"},
    ],
  },
  {
    label: "Guild",
    children:[
      {label: "Class Guide 1", path: "class-guide/resources-1"},
      {label: "Class Guide 2", path: "class-guide/resources-2"},
      {label: "Class Guide 3", path: "class-guide/resources-3"},
      {label: "Class Guide 4", path: "class-guide/resources-4"},
    ],
  },
    {
    label: "Other",
    children:[
      {label: "Character Ranker", path: "other/character-ranker"},
      {label: "Class Guide 2", path: "class-guide/resources-2"},
      {label: "Class Guide 3", path: "class-guide/resources-3"},
      {label: "Class Guide 4", path: "class-guide/resources-4"},
    ],
  },
];

export function leaves(items = menu) {
  return items.flatMap((item) => (item.children ? leaves(item.children) : [item]));
}

// Event calculator pages (Astral Arena and Divine Mountain) need a login.
// Any path under "event/" that contains "calc" counts.
export const requiresLogin = (path) => path.startsWith("event/") && /calc/i.test(path);