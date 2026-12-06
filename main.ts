import { mkdirSync, writeFileSync } from "node:fs";

// One fixed warning label, written by the machine that kept the notes.
// Deterministic: no input, no randomness, no network — same bytes every run.
const ENTRY =
  "WARNING: This charger has survived 412 drops, three toilets, and one furious toddler, yet you still blame it when your phone dies at 2%.";

// Gate guard: the entry must be 1-200 non-whitespace characters, one sentence.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error("entry fails the 1-200 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
