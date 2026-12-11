import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line: the expired-session notice, rewritten to hurt.
// Concrete detail (214 words, mid-sentence) + mechanism (held hostage)
// + the twist lands on the final words: the captor is the rescue link.
const LINE =
  "Your session expired mid-sentence. Your last 214 words are now being held hostage by a 'Forgot password?' link.";

// Self-check the sealed gate: entry.txt must be 1-199 characters,
// UTF-8 text, not only whitespace. Fail loudly instead of writing
// an invalid entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-199 character gate: ${chars.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
