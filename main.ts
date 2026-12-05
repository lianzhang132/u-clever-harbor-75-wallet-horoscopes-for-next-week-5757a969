import { mkdirSync, writeFileSync } from "node:fs";

// Next week's horoscope for a crypto wallet, in one line: 19 words,
// under the 20-word cap. Funny first, painfully true second.
const entry =
  "This week, Mercury says: buy the top, sell the bottom, call it accumulating. Your stars are down bad too.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", { mode: 0o644 });
console.log(entry);
