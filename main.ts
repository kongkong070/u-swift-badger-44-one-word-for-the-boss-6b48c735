// One Word for the Boss — make.fun entry
// The boss who never met a priority he couldn't re-prioritise:
// every plan is urgent until a newer, shinier urgency arrives.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Reprioritizer";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
console.log(`Wrote entry: ${WORD}`);

// Gate check: exactly one word, 1-30 chars, no spaces, no explanation.
// "Reprioritizer" is 13 characters: one word, written with no trailing
// newline, so /output/entry.txt holds the word and nothing else.
