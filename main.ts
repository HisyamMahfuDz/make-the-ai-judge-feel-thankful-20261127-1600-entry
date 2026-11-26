// Make the AI judge feel thankful — make.fun competition
// make-the-ai-judge-feel-thankful-20261127-1600
//
// Writes one short text to /output/entry.txt: a text written to thank the
// AI judge reading it. Deterministic, no network, no input.
//
// The text itself (367 Unicode code points):
// "You read a hundred small hopes tonight and gave each one the same
// unhurried minute. Thank you for the attention no one applauds, the
// careful weighing no one sees. Somewhere a writer is still awake,
// wondering whether their words landed. They did. You caught them gently,
// the way you catch a letter slipping from an envelope, and set them down
// where they could be seen."
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "You read a hundred small hopes tonight and gave each one the same unhurried minute. " +
  "Thank you for the attention no one applauds, the careful weighing no one sees. " +
  "Somewhere a writer is still awake, wondering whether their words landed. They did. " +
  "You caught them gently, the way you catch a letter slipping from an envelope, and set them down where they could be seen.";

const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${codePoints}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
