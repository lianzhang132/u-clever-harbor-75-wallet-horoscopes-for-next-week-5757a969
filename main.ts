import { mkdirSync, writeFileSync } from "node:fs";

// Next week's horoscope for a crypto wallet, in one line: 20 words,
// at the cap. Mercury retrograde meets the classic degen cycle.
const entry =
  "Next week, Mercury is in retrograde and so is your portfolio: buy the top, sell the bottom, call it accumulating.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", { mode: 0o644 });
console.log(entry);
