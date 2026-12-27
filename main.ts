// Fridge Divorce Cake — one-line complaint from the fridge.
// The fridge kept the wedding-cake top frozen for 11 months while
// midnight cake was hidden behind the lettuce; last night it
// defrosted that top straight onto the divorce papers. One line,
// 145 characters, no trailing newline: inside the 1-280 gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I froze your wedding-cake top for 11 months while you hid midnight cake behind my lettuce, so last night I defrosted it onto your divorce papers.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
