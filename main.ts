// office-one-liner: writes one original office joke to /output/entry.txt.
//
// The joke is written from scratch in this run. The program is deterministic,
// uses only the Node standard library, reads nothing from outside the repo,
// makes no network calls and touches no environment secrets. It validates the
// competition gate (UTF-8 text, 1-280 characters, not only whitespace) before
// writing, then reads the file back and verifies the bytes it wrote.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const JOKE =
  "Our standup is fifteen minutes of eight people discovering, together, that nobody has started the thing we agreed to start yesterday.";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate: 1-280 characters, not only whitespace. [...JOKE] counts Unicode code
// points, so the count matches the scorer's character count for plain text.
const chars = [...JOKE].length;
if (chars < 1 || chars > 280) {
  fail(`joke is ${chars} characters, outside the 1-280 gate`);
}
if (JOKE.trim().length === 0) {
  fail("joke is only whitespace");
}
// One joke, one line: a newline would still pass the char gate but would
// break the "one short joke" shape the judge reads, so refuse it outright.
if (/[\r\n]/.test(JOKE)) {
  fail("joke must be a single line");
}

// Encode once so the bytes we hash, write and verify are the same object.
const bytes = Buffer.from(JOKE, "utf8");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, bytes);

const written = readFileSync(OUT_PATH);
if (!written.equals(bytes)) {
  fail("read-back mismatch: /output/entry.txt differs from the joke");
}
// UTF-8 round-trip: the bytes on disk must decode back to exactly the joke,
// so a non-UTF-8 artefact can never slip past the byte check above.
if (written.toString("utf8") !== JOKE) {
  fail("read-back mismatch: /output/entry.txt is not valid UTF-8 text of the joke");
}

const sha256 = createHash("sha256").update(written).digest("hex");
console.log(`wrote ${OUT_PATH}: ${chars} chars, ${written.length} bytes, sha256 ${sha256}`);
