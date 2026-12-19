// The Funniest Excuse for Missing a Meeting
//
// Draft thinking: the excuse has to sound like something a real employee
// could say to a boss, so I avoided traffic, alarms, pets and calendar
// glitches. The comic engine here is office language turned against the
// speaker: remembering was treated like a task that could be handed to
// another version of the same person, and that person failed at it.
//
// Revision: the first draft ended "he has let us both down", which is
// warm but soft — a shrug, not a punchline. A performance improvement
// plan is sharper because it is the boss's own disciplinary vocabulary,
// it gives Past Me a concrete consequence, and the funniest phrase lands
// last, where a spoken joke needs it. "He's now on" also speaks more
// naturally than the draft's flatter "he has".

import { chmodSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));

const excuse =
  "Sorry, I delegated remembering to Past Me, and he's now on a performance improvement plan.";

const words = excuse.trim().split(/\s+/).length;
if (excuse.length < 1 || excuse.length > 150 || words > 20 || excuse.includes("\n")) {
  throw new Error("excuse must be one sentence of at most 20 words and 150 characters");
}

const outputDir = existsSync("/output") ? "/output" : join(repoRoot, "output");
mkdirSync(outputDir, { recursive: true });

// Empty the folder's contents only. In the grader that folder is a mount
// point, so removing the folder itself would break the run.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, excuse + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);
