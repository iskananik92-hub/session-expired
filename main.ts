import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: a rewrite of "your session has expired, please log in
// again" that is funny and painful. Concrete detail (2:47 a.m., 3 hours of
// unsaved work), a clear mechanism (the expiry takes the work with it),
// and the twist lands on the final words.
const LINE =
  "Your session expired at 2:47 a.m. — so did 3 hours of unsaved work. Log in again: your password still works, your progress doesn't.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Self-check the gate: 1-199 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry length ${LINE.length} is outside the 1-199 gate`);
}

writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
