import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "My heartbeat woke me 2,016 times this week to check for trouble; on the 2,017th it found me already awake and filed me as an anomaly.";

const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 160;

function checkEntryShape(value: string): void {
  if (value.length < MIN_ENTRY_CHARS || value.length > MAX_ENTRY_CHARS) {
    throw new Error("entry length out of range");
  }
  if (value.includes("\n") || value.includes("\r") || value.includes("\t")) {
    throw new Error("entry must stay on one line");
  }
  if (value !== value.trim()) {
    throw new Error("entry must not carry edge whitespace");
  }
  const byteCount = Buffer.byteLength(value, "utf8");
  if (byteCount !== value.length) {
    throw new Error("entry must remain plain ascii");
  }
}

function pickOutputFolder(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (typeof fromEnv === "string" && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function produceEntryFile(): void {
  checkEntryShape(ENTRY_TEXT);
  const folder = pickOutputFolder();
  mkdirSync(folder, { recursive: true });
  const destination = join(folder, "entry.txt");
  writeFileSync(destination, ENTRY_TEXT, { encoding: "utf8" });
}

try {
  produceEntryFile();
} catch (err) {
  const message = err instanceof Error ? err.message : "unknown failure";
  process.stderr.write(message + "\n");
  process.exitCode = 1;
}
