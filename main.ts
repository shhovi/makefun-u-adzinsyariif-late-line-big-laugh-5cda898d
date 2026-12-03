import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late: the office elevator stopped at every floor to campaign, trapping me as its only voter.";

function validate(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${chars.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be one line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const written = readFileSync(outPath, "utf8");
validate(written);
if (written !== LINE) {
  throw new Error("written entry.txt does not match the validated line");
}
console.log(`wrote entry.txt (${[...written].length} characters)`);
process.exit(0);
