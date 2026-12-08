// One Bold Line: Crypto and AI Predictions for 2027 (remake).
// The call commits to a concrete, checkable outcome: a company with
// zero human employees clearing $10 million in revenue in 2027, its
// AI agents paying each other in stablecoins for every task. The
// boldness is the inversion — crypto is not the product, it is the
// payroll rail of a firm no human works at.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By December 2027, the first company with zero human employees will clear $10 million in revenue, its AI agents paying each other in stablecoins for every task.";

const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
