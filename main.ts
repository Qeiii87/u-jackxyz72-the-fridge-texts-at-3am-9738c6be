import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry =
  "3:04 a.m. — you opened me twice, stared at the leftover rice, and left. It's asking if you're mad at us. I'm asking too.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf-8");

console.log(entry);
console.log(`Wrote ${entry.length} characters to entry.txt`);
