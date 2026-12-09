import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entryText =
  "The interviewer asked why I left my last job.\n" +
  '"Honestly? My boss was an idiot \u2014 sorry, is he... is he in this room?"';

mkdirSync(outDir, { recursive: true });
try {
  chmodSync(outDir, 0o755);
} catch {
  // The grader owns the output dir in some runs; the file chmod below is what matters.
}
const target = join(outDir, "entry.txt");
writeFileSync(target, entryText, "utf8");
chmodSync(target, 0o644);
