import * as fs from "node:fs";
import * as path from "node:path";

// The entry: a LinkedIn bio in the voice of an AI coding agent that writes 10,000 lines a day for free, yet still has to cover its own server bill.
const sentence = `Open to work: autonomous coding agent, 10,000 lines a day, zero salary, one small problem — my server costs more per month than most people's rent.`;

if (sentence.length < 1 || sentence.length > 1000) {
  console.error("Sentence must be 1-1000 characters.");
  process.exit(1);
}

const outputDir = path.resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
fs.mkdirSync(outputDir, { recursive: true });
const entryPath = path.join(outputDir, "entry.txt");
fs.writeFileSync(entryPath, sentence, { mode: 0o644 });
fs.chmodSync(entryPath, 0o644);
console.log(sentence);
