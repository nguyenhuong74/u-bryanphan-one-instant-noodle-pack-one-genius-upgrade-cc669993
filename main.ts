// One Instant Noodle Pack, One Genius Upgrade
// Writes a single original sentence to /output/entry.txt describing the
// single best real-world upgrade for a packet of instant noodles.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Drop a jammy soft-boiled egg into the steaming broth, where its molten golden yolk melts through the noodles and turns a cheap packet into a silky, restaurant-worthy bowl.";

// Validate the entry exactly as the gate does: UTF-8 text, 1-180
// characters, not only whitespace, and a single sentence.
const length = [...SENTENCE].length;
if (length < 1 || length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${length}`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (!SENTENCE.trimEnd().endsWith(".")) {
  throw new Error("entry must be a single sentence ending with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");

// No trailing newline: the file must hold exactly the sentence, nothing more.
console.log(`wrote /output/entry.txt (${length} characters)`);
