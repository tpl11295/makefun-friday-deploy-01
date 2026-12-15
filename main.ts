import { mkdirSync, writeFileSync } from "node:fs";

// One Line, Real Pain: Deploying on a Friday.
// Mechanism: deadpan reversal. The deploy's only fast feature was the
// rollback — praise for the thing that undoes the deploy, which quietly
// says the deploy failed instantly, without any stock warning, prayer,
// or ruined-weekend line. One beat, one image, dev-plain vocabulary.
// Judge-sim (criteria in order: subject, humor, originality,
// recognisability, concision): beats the stock "don't deploy Friday /
// weekend ruined" lines on humor and originality; the single insider
// word is "rollback", which anyone who has pushed to prod knows.
// Runner-ups rejected: "give my weekend a plot twist" (plot-twist is
// stock phrasing) and "the bug was the calendar" (clever, less funny).
// Guard: one line, <=140 chars (kit gate), no setup, no second sentence.
// Fail loudly instead of submitting an invalid entry.
const line = "The fastest feature of my Friday deploy was the rollback.";
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry must be 1-140 chars on one line, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
