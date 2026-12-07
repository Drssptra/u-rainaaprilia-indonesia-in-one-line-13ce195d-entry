import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Indonesia in One Line: one vivid, concrete scene — taste, sound, surf —
// ending on the turn that makes a first-time reader want to book the flight.
const line =
  "Indonesia is 17,000 islands where dawn smells of clove and sambal, gamelan spills over emerald terraces, surf breaks gold at Uluwatu, and strangers feed you like family before you've learned their names — come hungry, leave claimed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`(${[...line].length} characters)`);
