import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Cat's Out-of-Office: one short, funny auto-reply line, in the cat's voice.
// The cat has seized the inbox while its human is on vacation,
// and every reply now runs on feline priorities: naps, dinner, treats.
const line =
  "Out of office: my human is on vacation, so I've promoted myself to management — meetings are naps now, deadlines are dinner, and anything urgent can be slid under the door with a treat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
