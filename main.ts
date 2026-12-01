// washing-machine-01 — make.fun entry for
// "The Funniest Thing Your Washing Machine Would Say"
// (u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3).
//
// Writes one first-person line in the washing machine's voice to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network,
// no model call, no randomness: the same line on every run.
//
// The line: the machine reframes a "quick wash" as a confession — it has
// seen the owner's secrets (the lost coin, the single sock) and keeps
// every one, spinning at 1,200 rpm. Smug, machine-only, and the laugh
// lands on the turn from chore to confession.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You call it a quick wash. I call it a confession: one sock, one shirt, and the coin you swore you'd lost — all spinning at 1,200 rpm, and I keep every secret.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 280) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-280 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
