// One Sentence, One Unpopular Truth — entrypoint.
// Writes one brutally honest sentence (at most 200 characters)
// to /output/entry.txt.
// Competition: u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
// (make.fun, account @bangjacky). The line is assembled from
// parts below, so the setup and the sting stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The truth, beat by beat: the scene first (the packed calendar),
// then the sting — the reason nobody says out loud. Keeping the
// beats as named parts makes it obvious which fragment carries
// the setup and which one lands the punch, so an edit to one
// cannot silently blur into the other.
const SCENE = "Your calendar is full of meetings about work,";
const STING = "but the actual work only happens in the panicked hour after everyone logs off.";
const LINE = [SCENE, STING].join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire. Both measures
// are computed once and reported together, so a failing line says
// exactly how it broke the cap instead of tripping two separate
// guards in sequence.
const CAP = 200;
function assertWithinCap(line: string): void {
  const bytes = Buffer.byteLength(line, "utf8");
  if (line.length < 1 || line.length > CAP || bytes > CAP) {
    throw new Error(
      `entry is ${line.length} chars / ${bytes} bytes; cap is ${CAP}`,
    );
  }
}
assertWithinCap(LINE);

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
