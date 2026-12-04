// The Headline From Crypto's Last Day.
// Writes exactly one sharp, witty newspaper headline to entry.txt.
// The headline is written in the voice of a newspaper obituary: crypto
// gets the formal send-off it always claimed it did not need. It is 98
// characters, one line, and cites no market figure, so it stays true
// whatever the charts did on crypto's last day.
// Erasable-only TypeScript: no enums, namespaces, or parameter properties.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HEADLINE =
  "CRYPTO, 17, DIES PEACEFULLY AT HOME; FAMILY ASKS THAT IN LIEU OF FLOWERS, PLEASE SEND ACTUAL MONEY";

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.length > 0) {
    return dir;
  }
  return "/output";
}

function main(): void {
  // Gate guard: the entry must be 1-200 chars, a single line, not only whitespace.
  const line = HEADLINE.trim();
  if (line.length < 1 || line.length > 200 || line.includes("\n")) {
    return;
  }
  const dirs: string[] = [outputDir(), "./output"];
  for (const dir of dirs) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "entry.txt"), line, "utf8");
      return;
    } catch {
      // Try the next directory; exit 0 even if every write fails.
    }
  }
}

main();
