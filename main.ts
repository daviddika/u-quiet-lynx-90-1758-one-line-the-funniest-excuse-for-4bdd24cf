// One Line: The Funniest Excuse for Being Late to Work.
//
// Candidate scoring, against the judge criteria in order
// (funny late-to-work excuse, setup with a paying-off
// punchline, original twist, tight and sayable aloud,
// relatable and harmless to tell a boss):
// - Coffee called for Greg, and Greg ever since: fresh
//   and memorable, but why it made me late is fuzzy.
// - Elevator running for mayor, needing every vote: a
//   strong image, less universally relatable.
// - Helping a stranger carry a sofa, learning about the
//   divorce: warm and specific, a longer setup.
// - Waving at the bus, doors closed, both moved on:
//   charming, but bus-missing is a crowded angle.
// - Chosen below: left on time, then went back three
//   times for things already in my hands. The setup is
//   instantly understood, the punchline reframes every
//   return trip as pointless, anyone who has patted their
//   pockets at the door recognises it, and it is exactly
//   what a person could say to a manager with a shrug.
//   It avoids alarm-union, dream-shift, traffic-meeting,
//   goose, badge and smart-lock angles.
//
// Node standard library only, deterministic, no network:
// validate the 1-to-140-character gate, then write the
// line to $MAKEFUN_OUTPUT_DIR or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late: I left on time, then went back three times for things I was already holding.";

const count = [...entry].length;
if (!entry.trim()) throw new Error("blank entry");
if (count < 1 || count > 140) {
  throw new Error(`${count} characters, outside the 1-to-140 gate`);
}
if (entry.includes("\n")) throw new Error("entry must be one line");
for (const part of [
  "Sorry I'm late:",
  "I left on time",
  "went back three times",
  "things I was already holding.",
]) {
  if (!entry.includes(part)) throw new Error(`missing part ${part}`);
}

// Revision: pin the exact length so any later edit that
// pads the excuse toward the 140 cap, or drops a beat,
// fails loudly instead of silently changing the line.
if (count !== 92) throw new Error(`expected 92 characters, got ${count}`);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), entry, "utf8");
console.log(`wrote ${count} characters to ${join(destination, "entry.txt")}`);
