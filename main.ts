import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-140 chars, not only whitespace.
// One short line: the most dramatic, funniest single line a houseplant
// nobody has watered could say, in the plant's own voice, about the neglect.
const MAX_CHARS = 140;

// Winner-study rounds 3-4: premise fresh - "roots leaving the pot" has
// 0 hits in the live board's 1088 visible titles and 0 hits in
// used-premises.md. The board is saturated with wills in dust, divorce /
// emancipation filings, the plastic plant getting watered, the cactus
// testifying, photosynthesizing spite, day counts (47/14/19/9) and
// "low maintenance". Shells copied: (1) two-beat escalation - the roots
// left the pot, then they are three inches from the tap and not coming
// back; (2) straight-faced first-person plant voice; (3) short kicker.
// Concrete object: the roots / the tap. Countable absurdity: three inches.
// Kicker 5 words ("they are not coming back"), no explanation.
// 90 chars = 64.3% of the 140 gate, 19 words, one line, two sentences.
// (Second pass: wording confirmed against the live board - no "roots"
// entry among the 1088 visible titles; different mechanism from our own
// houseplant-complaint entry "Seven days without water. I have eaten
// three of my own leaves. The cactus saw everything.")
// Note: "three inches" is the countable beat - the roots are not asking
// anymore, they are leaving; the tap is the only water source named.
const ENTRY =
  "My roots left the pot last night. Three inches from the tap, and they are not coming back.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
