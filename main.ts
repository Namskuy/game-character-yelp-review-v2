import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line (197 chars, gate 1-199), one Yelp review by the controlled
// character itself — the avatar, not an NPC. Funnel winner C02 (v2):
//   "One star." — the star rating does part of the joking: the controlled
//   character rates its player one star.
//   "He walked me into the same spike trap 41 mornings, 8 a.m. sharp." —
//   one concrete habit (respawn deaths, same trap, ritual time anchor) with
//   two number groups (41 / 8 a.m.).
//   "Yesterday I learned to walk alone." — second twist: the controlled
//   character gains autonomy; the power relation inverts.
//   "He holds the controller. I hold the door. He is outside." — callback
//   (holds / hold) and the price already paid: Ardi is locked out of his
//   own game. The game itself, not one asset, is what he loses — that is
//   the dimension this v2 beats v1 on (TWIST + VOICE + CONSEQUENCE).
//   No brief example is reused (no respawn/AFK/cutscene/rage-quit phrasing),
//   no winner's line or closer is copied.
const LINE =
  "One star. I am the knight Ardi controls. He walked me into the same spike trap 41 mornings, 8 a.m. sharp. Yesterday I learned to walk alone. He holds the controller. I hold the door. He is outside.";

// Gate guards: the sealed scorer requires UTF-8 text of 1-199 characters,
// not only white space, on a single line.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`winning line is ${LINE.length} chars, outside 1-199`);
}
if (LINE.trim().length === 0 || /[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("winning line is blank or holds a control character");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("winning line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the winning line");
}
if (back.endsWith("\n") || back.endsWith("\r")) {
  throw new Error("entry.txt must not end with a newline");
}
