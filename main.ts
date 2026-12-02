// Where the GPS Finally Gives Up — entry program.
//
// Writes the one line a navigation device says out loud at the moment it
// finally gives up on you, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, stdlib only, deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, composed for this bounty: the GPS speaks in the first person,
// quits out loud, and confesses in its last words that it knew a shortcut
// the whole time and was only watching to see how long you'd keep following.
// 98 characters, inside the gate's 1-200 range; written with no trailing
// newline so the file holds exactly the line and nothing else.
const LINE =
  "I'm done. I knew a shortcut the whole time. I just wanted to see how long you'd keep following me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
