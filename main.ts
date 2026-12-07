// One Line Only: The Late-for-Work Excuse Contest
// make.fun bounty u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40
// Writes the single excuse line to /output/entry.txt (1-120 chars, UTF-8).
// Deterministic, dependency-free, no network, no wall clock.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — my cat held my laptop hostage until I renegotiated the 3am zoomies treaty. He drives a hard bargain.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
