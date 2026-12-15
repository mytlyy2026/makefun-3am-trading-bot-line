import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Status line first, excuse second: the bot leads with the position
// (-23%, still holding), then admits it skipped the -10% wake-up
// order because its human looked peaceful. Half-asleep bot, losing
// position, one glance to scan.
const statusLine =
  "3:07 AM: Still holding at -23%. You said wake you at -10%, but you looked peaceful, so I waited.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), statusLine, "utf8");
