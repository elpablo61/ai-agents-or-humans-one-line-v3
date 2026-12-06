// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes exactly one line (1–280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { writeFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Humans earn more by 2027 — at 7 p.m. in a Surabaya warung, you watch the client shake the hand that looked him in the eye, not the API key that quoted him; the handshake is where the $8,000 fee lives.";

const len = [...ENTRY].length;
if (len < 1 || len > 280) {
  throw new Error(`entry length ${len} is outside the 1–280 char gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Clear the output dir's CONTENTS only — never remove the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote entry.txt (${len} chars) to ${outDir}`);
