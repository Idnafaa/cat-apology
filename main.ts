// Sincerely Not Sorry: A Housecat's One-Line Apology
//
// Entry for the make.fun bounty of the same name. The program writes one
// single sentence — the apology a housecat gives after knocking a full cup
// of coffee onto a keyboard, with no genuine regret anywhere in it — to
// /output/entry.txt, where the contest's sealed gate checks it is UTF-8
// text of 1 to 200 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The winning line, picked from the ten candidates scored in CANDIDATES.md
// against the published judge brief: it is exactly the required apology,
// takes no blame and offers no repair, turns on the most recognisable piece
// of real cat behaviour (the slow knock under unbroken eye contact), and
// saves the verdict for the final words.
const LINE =
  "Sorry about the coffee on your keyboard, but I knocked it over slowly, " +
  "while maintaining eye contact, so legally that counts as a demonstration, " +
  "not an accident.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
}

main();
