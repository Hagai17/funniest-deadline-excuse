import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Final revision after local duels against five strong archetypes:
// - added the spoken "Sorry —" opener so it sounds said out loud, not written;
// - replaced the flat ending with the ex-boss's quoted reply, a sharper
//   reversal: the wrong recipient approved the incomplete work.
const ENTRY =
  "Sorry — my cat walked across the keyboard, deleted page 2, sent page 1 to my ex-boss, and he replied 'looks good'.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
