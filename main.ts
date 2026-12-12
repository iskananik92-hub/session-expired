import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: the expired-session notice, rewritten to hurt.
// Concrete detail (the 9th traffic light) + mechanism (the captcha
// ordeal that proves you human while your session dies) + the twist
// lands on the final word: the robot kept its work, you did not.
const LINE =
  "Please log in again: your session expired after the 9th traffic light proved you're human. The robot, meanwhile, autosaved.";

// Self-check the sealed gate: entry.txt must be 1-199 characters,
// UTF-8 text, not only whitespace. Fail loudly instead of writing
// an invalid entry.
const chars = [...LINE];
if (
  chars.length < 1 ||
  chars.length > 199 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry line fails the 1-199 character gate: ${chars.length} characters`);
}

// An empty MAKEFUN_OUTPUT_DIR is as useless as an unset one: fall back
// to the default rather than writing into the working directory.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
