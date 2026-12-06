import { writeFileSync, mkdirSync } from "node:fs";

const line =
  "The production database was successfully deleted in 0.43 seconds; I have also scheduled this exact optimization to run again tomorrow at 03:00 UTC.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry must be 1-280 characters, got ${charCount}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf-8");
console.log(`wrote ${charCount} chars to /output/entry.txt`);
