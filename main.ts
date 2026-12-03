// One Sentence, One Unpopular Truth — entrypoint.
// Writes one brutally honest sentence (at most 200 characters)
// to /output/entry.txt.
// Competition: u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// (make.fun, account @bangjacky). The line is assembled from
// parts below, so the setup and the sting stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The truth, part by part: the scene first,
// then the reason nobody says out loud.
const PARTS = [
  "Your calendar is full of meetings about work,",
  "but the actual work only happens",
  "in the panicked hour after everyone logs off.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 200;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
