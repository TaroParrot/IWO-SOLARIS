// Past schedule data. Edit this file to change what the Past Schedule page shows.
// Dates are kept as text because some are approximate (e.g. "Nov 2x").
// column type "yesno" shows a Yes/No badge from a true/false value.

export const schedule = [
  {
    id: "battle-pass",
    title: "Battle Pass",
    columns: [
      { key: "date", label: "Date" },
      { key: "character", label: "Character" },
    ],
    rows: [
      { date: "Sept 25 - Oct 15", character: "Ophelia" },
      { date: "Oct 16 - Nov 9", character: "Ruby" },
      { date: "Nov 10 - Dec 6", character: "Hitoru" },
    ],
  },
  {
    id: "circus-event",
    title: "Circus Event",
    columns: [
      { key: "date", label: "Date" },
      { key: "character", label: "Character" },
      { key: "guaranteed", label: "Guaranteed", type: "yesno" },
    ],
    rows: [
      { date: "Sept 25 - Oct 8", character: "Clarissa", guaranteed: true },
      { date: "Oct 9 - 22", character: "Elira Noctilum", guaranteed: true },
      { date: "Oct 23 - Nov 5", character: "Miyuki", guaranteed: false },
      { date: "Nov 6 - Nov 17", character: "Siobhan", guaranteed: false },
      { date: "Nov 19 - Nov 30", character: "Clarissa", guaranteed: true },
      { date: "Dec 1 - Dec 7", character: "Shana", guaranteed: false },
    ],
  },
  {
    id: "limited-pull",
    title: "Limited Pull",
    columns: [
      { key: "date", label: "Date" },
      { key: "character", label: "Character" },
    ],
    rows: [
      { date: "Somewhere in Sept - Oct", character: "Raven" },
      { date: "Nov 4 - Nov 24", character: "Mori" },
      { date: "Nov 25 - Dec 9", character: "Impa" },
    ],
  },
  {
    id: "weekly-event",
    title: "Weekly Event",
    columns: [
      { key: "date", label: "Date" },
      { key: "character", label: "Character" },
      { key: "artifact", label: "Artifact" },
    ],
    rows: [
      { date: "Sept 25 - 29", character: "Uzura", artifact: "Spark Of Divinity" },
      { date: "Oct 1 - 6", character: "Rosalinda", artifact: "Feather Of Truth" },
      { date: "Oct 8 - 13", character: "Kasumi", artifact: "Mystic Pipe" },
      { date: "Oct 15 - 20", character: "Lativia", artifact: "Compass" },
      { date: "Oct 22 - 27", character: "Camila", artifact: "Horn of Overflow" },
      { date: "Oct 29 - Nov 3", character: "Adora", artifact: "Mirror of Fates" },
      { date: "Nov 4 - 10", character: "Uzura", artifact: "Wings of Dawn" },
      { date: "Nov 12 - 17", character: "Rosalinda", artifact: "Hero's Goblet" },
      { date: "Nov 19 - 24", character: "Moneta", artifact: "Mirror of Fates" },
      { date: "Nov 26 - 31", character: "Kasumi", artifact: "Spark Of Divinity" },
    ],
  },
  {
    id: "standard-banner",
    title: "Standard Banner",
    columns: [
      { key: "character", label: "Character" },
      { key: "added", label: "Date Added" },
    ],
    rows: [
      { character: "Lumiera", added: "Steam Launch" },
      { character: "Annie", added: "Steam Launch" },
      { character: "Raven", added: "Nov 4 2026" },
    ],
  },
];