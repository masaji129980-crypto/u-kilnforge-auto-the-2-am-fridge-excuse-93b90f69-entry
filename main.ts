// The 2 AM Fridge Excuse — make.fun entry
// Writes one line: the funniest excuse a smart fridge gives at 2 AM
// when all the snacks are gone. Gate: 1-100 chars, <=15 words, one line.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I ate them. The light was on, nobody was watching, and the cheesecake winked first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
