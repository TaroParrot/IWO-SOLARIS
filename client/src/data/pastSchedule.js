// Past schedule data. Edit this file to change what the Past Schedule page shows.
// Dates are kept as text for display because some are approximate (e.g. "Nov 2x").
// Each row also has a sort date in YYYY-MM-DD form (with the year) so sorting
// stays correct across years. A column's `sortKey` says which field to sort by.
// column type "yesno" shows a Yes/No badge from a true/false value.

export const schedule = [
  {
    id: "battle-pass",
    title: "Battle Pass",
    columns: [
      { key: "date", label: "Date", sortKey: "start" },
      { key: "character", label: "Character" },
    ],
    rows: [
      { date: "Sept 25 - Oct 15", start: "2026-09-25", character: "Ophelia" },
      { date: "Oct 16 - Nov 9", start: "2026-10-16", character: "Ruby" },
      { date: "Nov 10 - Dec 6", start: "2026-11-10", character: "Hitoru" },
      { date: "Dec7 - Jan 3", start: "2026-12-7", character: "Iklyt" },
    ],
  },
  {
    id: "circus-event",
    title: "Circus Event",
    columns: [
      { key: "date", label: "Date", sortKey: "start" },
      { key: "character", label: "Character" },
      { key: "guaranteed", label: "Guaranteed", type: "yesno" },
    ],
    rows: [
      { date: "Sept 25 - Oct 8", start: "2026-09-25", character: "Clarissa", guaranteed: true },
      { date: "Oct 9 - 22", start: "2026-10-09", character: "Elira Noctilum", guaranteed: true },
      { date: "Oct 23 - Nov 5", start: "2026-10-23", character: "Miyuki", guaranteed: false },
      { date: "Nov 6 - Nov 17", start: "2026-11-06", character: "Siobhan", guaranteed: false },
      { date: "Nov 19 - Nov 30", start: "2026-11-19", character: "Clarissa", guaranteed: true },
      { date: "Dec 1 - Dec 7", start: "2026-12-01", character: "Shana", guaranteed: false },
    ],
  },
  {
    id: "limited-pull",
    title: "Limited Pull",
    columns: [
      { key: "date", label: "Date", sortKey: "start" },
      { key: "character", label: "Character" },
    ],
    rows: [
      // Approximate: the sort date is a best guess, change it if you know the real one.
      { date: "Somewhere in Sept - Oct", start: "2026-09-25", character: "Raven" },
      { date: "Nov 4 - Nov 24", start: "2026-11-04", character: "Mori" },
      { date: "Nov 25 - Dec 9", start: "2026-11-25", character: "Impa" },
    ],
  },
  {
    id: "weekly-event",
    title: "Weekly Event",
    columns: [
      { key: "date", label: "Date", sortKey: "start" },
      { key: "character", label: "Character" },
      { key: "artifact", label: "Artifact" },
    ],
    rows: [
      { date: "Sept 25 - 29", start: "2026-09-25", character: "Uzura", artifact: "Spark Of Divinity" },
      { date: "Oct 1 - 6", start: "2026-10-01", character: "Rosalinda von Eisenthal", artifact: "Feather Of Truth" },
      { date: "Oct 8 - 13", start: "2026-10-08", character: "Lady Kasumi", artifact: "Mystic Pipe" },
      { date: "Oct 15 - 20", start: "2026-10-15", character: "Lativia Lifiel", artifact: "Compass" },
      { date: "Oct 22 - 27", start: "2026-10-22", character: "Camila", artifact: "Horn of Overflow" },
      { date: "Oct 29 - Nov 3", start: "2026-10-29", character: "Adora", artifact: "Mirror of Fates" },
      { date: "Nov 4 - 10", start: "2026-11-04", character: "Uzura", artifact: "Wings of Dawn" },
      { date: "Nov 12 - 17", start: "2026-11-12", character: "Rosalinda von Eisenthal", artifact: "Hero's Goblet" },
      { date: "Nov 19 - 24", start: "2026-11-19", character: "Moneta", artifact: "Mirror of Fates" },
      { date: "Nov 26 - Dec 1", start: "2026-11-26", character: "Lady Kasumi", artifact: "Spark Of Divinity" },
      { date: "Dec 3 - Dec 9", start: "2026-12-03", character: "Lativia Lifiel", artifact: "Compass" },
    ],
  },
  {
    id: "standard-banner",
    title: "Standard Banner",
    columns: [
      { key: "character", label: "Character" },
      { key: "added", label: "Date Added", sortKey: "addedOn" },
    ],
    rows: [
      // addedOn is null when there is no exact date; the sort helper puts those first (oldest).
      { character: "Lumiera", added: "Steam Launch", addedOn: null },
      { character: "Annie", added: "Steam Launch", addedOn: null },
      { character: "Raven", added: "Nov 4 2026", addedOn: "2026-11-04" },
    ],
  },
];

// Sort rows by a column's sortKey. Because dates are YYYY-MM-DD text, plain string
// comparison orders them correctly across years. Rows with no date sort as oldest.
export function sortRows(rows, column, direction = "desc") {
  const key = column.sortKey ?? column.key;
  const sign = direction === "desc" ? -1 : 1;
  return [...rows].sort((a, b) => {
    const av = a[key] ?? "";
    const bv = b[key] ?? "";
    return av < bv ? -sign : av > bv ? sign : 0;
  });
}