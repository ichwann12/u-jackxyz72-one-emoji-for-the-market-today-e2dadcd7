// One Emoji for the Market Today — entry program.
//
// The market today (5–6 Dec 2026) is a bloodbath: Bitcoin broke below
// $45,000, the $44,500 support invalidated, hourly close $44,047, and the
// tape is all red. One glyph says it: a single drop of blood.
//
// 🩸 is the trader's own word for a day like this — "bloodbath" —
// funnier and sharper than a generic down-chart, and it only fits a
// crash day. Single code point (U+1FA78), 4 bytes UTF-8, no words.
// The gate wants 1–280 UTF-8 chars, not only whitespace: one glyph
// is exactly that, and nothing else is written to the file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = "\u{1FA78}";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
