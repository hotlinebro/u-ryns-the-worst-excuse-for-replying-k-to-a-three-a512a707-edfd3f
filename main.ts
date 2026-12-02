// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes one funny one-line excuse to /output/entry.txt (1-280 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I read your three paragraphs twice, wrote a reply so good it needed footnotes, then my thumb panicked and sent k — essay after my nap.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
console.log(ENTRY);
