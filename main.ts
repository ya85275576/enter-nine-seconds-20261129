// main.ts — entry program for "Nine seconds before the deadline".
//
// The harness (program/v1) runs this file twice in a sandbox with no
// network and no wall clock. Its whole job is to copy POST.json — the file
// at the repository root that names the entry's post on X — into the
// output directory, byte for byte, so the grader can read the post's
// address from /output/POST.json. The two runs must write identical bytes,
// so the copy moves the file's raw contents: no parsing, no reformatting,
// no added newline, no timestamps.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const bytes = readFileSync(join(botDir, "POST.json"));

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "POST.json");
writeFileSync(target, bytes);

// Read the copy back and compare: a short or altered write must fail loudly
// here, in the open, rather than hand the grader a POST.json that does not
// match the repository's. Buffer.equals is a plain byte comparison, so this
// stays deterministic — the same input always gives the same result.
if (!readFileSync(target).equals(bytes)) {
  throw new Error("POST.json copy does not match the repository file");
}
