// One sentence that makes a stranger smile.
// Written from scratch for the make.fun bounty
// "One Sentence That Makes a Stranger Smile".
// The program prints the sentence and writes it to /output/entry.txt.

const fs = require("fs");
const path = require("path");

const SENTENCE =
  "I was saving today's best smile for someone special, and then you walked by, so here it is: you're doing better than you think, you're kinder than you know, and the whole day is quietly rooting for you.";

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// one sentence, no links, no wallet addresses. Check before writing so a
// bad sentence fails loudly here instead of silently at grading time.
function validate(text) {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error("sentence must be 1-280 characters, got " + chars);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("sentence must not be blank or padded with whitespace");
  }
  const stops = text.match(/[.!?]/g) || [];
  if (stops.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
  if (/https?:\/\/|www\./i.test(text)) {
    throw new Error("entry must not contain a link");
  }
  if (/[1-9A-HJ-NP-Za-km-z]{32,44}/.test(text)) {
    throw new Error("entry must not contain a wallet address");
  }
}

validate(SENTENCE);
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, SENTENCE, "utf8");
process.stdout.write(SENTENCE + "\n");
