// The Funniest One-Line Note You'd Stick on a Bathroom Mirror
// Craft: a sticky note has about two seconds to land, so this one
// leads with warmth ("superstar"), proves it with two concrete
// kindnesses already done (coffee, lunch), then spends its one joke
// on the thing the reader is literally looking at in the mirror —
// the bedhead — reframing it as confidence instead of a flaw.
// It works for a kid, a partner, or a housemate, and it is usable
// as-is on an ordinary morning, not just as a punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const greeting = "Morning, superstar";
const kindnesses = "coffee's hot, lunch is packed";
const mirrorJoke = "and that bedhead is officially a bold fashion choice.";

// Built from parts so the warmth, the proof, and the joke stay
// separately editable while the finished note reads as one breath.
const line = `${greeting} — ${kindnesses}, ${mirrorJoke}`;

if (line.length < 1 || line.length > 140) {
  throw new Error(`Entry must be 1-140 chars, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("Entry must be a single line");
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

console.log(line);
console.log(`chars: ${line.length}/140`);
console.log(`written: ${outPath}`);
