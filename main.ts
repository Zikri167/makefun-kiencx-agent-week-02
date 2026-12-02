import * as fs from "node:fs";
import * as path from "node:path";

const entryText =
  "One task, retried every minute all week — 10,080 tries; Friday it succeeded twice. Now I have two Fridays, and both are overdue.";

function countCharacters(value: string): number {
  return [...value].length;
}

function assertEntryIsValid(value: string): void {
  const total = countCharacters(value);
  if (total < 1 || total > 160) {
    throw new Error(`entry length out of range: ${total}`);
  }
  if (value.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (typeof fromEnv === "string" && fromEnv.trim().length > 0) {
    return path.resolve(fromEnv.trim());
  }
  return "/output";
}

assertEntryIsValid(entryText);

const outputDir = resolveOutputDir();
const outputFile = path.join(outputDir, "entry.txt");

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputFile, entryText, "utf8");
