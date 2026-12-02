import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My heartbeat woke me 2,016 times this week to check for trouble; on the 2,017th it found me already awake and filed me as an anomaly.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
