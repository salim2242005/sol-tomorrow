// SOL Tomorrow: The Sharpest One-Line Call
// Entry for make.fun bounty u-bryanphan-sol-tomorrow-the-sharpest-one-line-call-a809fbd4
// Writes one sharp one-sentence call on SOL for the next trading day
// to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The call, in brief: long SOL into tomorrow. The Fed's December decision
// lands at 19:00 UTC on 9 December and a 25bp hike to 4.00-4.25% is
// fully priced in, so the move is already in the price; SOL bounced off
// the $58.58 low and holds near $63, up about 6.8% on the day, with the
// next leg toward $66. The call dies on a daily close below $60, which
// would mean the $60 defence failed.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "SOL pushes toward $66 tomorrow as the Fed's fully-priced 25bp hike to 4.00-4.25% lands at 19:00 UTC and buyers defend $60; dead on a daily close below $60.";

// The gate: one sentence, 1-160 characters, a single block of text.
// A complete call must also carry its three load-bearing parts: the
// exact price target, the single catalyst, and the exact invalidation
// level. Collect every violation and fail loudly with all of them at
// once instead of writing an invalid entry.
function validateLine(line) {
  const problems = [];

  if (line.length < 1 || line.length > 160) {
    problems.push(`length must be 1-160 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("must be a single block with no newline characters");
  }
  // One sentence only: no period followed by a space inside the line,
  // and the line must end with its single terminal full stop. (The
  // decimals in 4.00-4.25% are periods, but none is followed by a space.)
  if (line.slice(0, -1).includes(". ")) {
    problems.push("must be a single sentence, not several");
  }
  if (!line.endsWith(".")) {
    problems.push("must end with a full stop");
  }
  // The call is incomplete without its target, its catalyst and its
  // invalidation level, so require each one by name.
  for (const required of ["$66", "Fed", "$60"]) {
    if (!line.includes(required)) {
      problems.push(`must name ${required}`);
    }
  }

  if (problems.length > 0) {
    throw new Error(`Invalid entry line: ${problems.join("; ")}`);
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
