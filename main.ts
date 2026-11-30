import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You poured in half the bottle. I am not a bubble bath. I am a hostage in one.";

// The gate only accepts 1-280 characters, so refuse to write an invalid line.
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
