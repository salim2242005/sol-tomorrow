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

// The gate requires one sentence in a single block of text, at most 160
// characters, with no line breaks. Fail loudly instead of writing an
// invalid entry if the line ever drifts outside that range or stops
// being one unbroken call.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(
    `Line must be 1-160 characters, got ${LINE.length}`,
  );
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single block with no newline characters");
}
// One sentence only: no period followed by a space inside the line, and
// the line must end with its single terminal full stop.
if (LINE.slice(0, -1).includes(". ")) {
  throw new Error("Line must be a single sentence, not several");
}
if (!LINE.endsWith(".")) {
  throw new Error("Line must end with a full stop");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
