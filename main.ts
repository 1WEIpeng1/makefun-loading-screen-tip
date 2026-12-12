// Funniest Loading Screen Tip for Real Life Wins
// Writes one loading-screen tip to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). The tip takes the bedroom chair every adult
// owns — the one buried under clean-but-not-put-away laundry — and
// gives it the fake-helpful game treatment: it is not broken, it is
// a save point, and the clothes on it respawn every morning in the
// mysterious state known as "worn once".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tip: That chair isn't broken; it's your laundry's save point, where clean clothes respawn as 'worn once' every morning.";

// Gate guard: one line, 1-160 chars (this line: 119), at most 25
// words (this line: 19), single sentence, not only whitespace, no
// links, no doubled spaces.
const line = LINE.trim().replace(/\s+/g, " ");
if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside gate 1-160`);
}
if (/\r|\n/.test(line)) {
  throw new Error("entry must be a single line");
}
if (!/\S/.test(line)) {
  throw new Error("entry must not be only whitespace");
}
if (/https?:\/\//.test(line)) {
  throw new Error("entry must not contain a link");
}
if (/  /.test(line)) {
  throw new Error("entry must not contain doubled spaces");
}
// One sentence only: a single full stop, at the very end. The
// semicolon carries the turn, so no second sentence is needed.
if (!line.endsWith(".") || line.slice(0, -1).includes(".")) {
  throw new Error("entry must be a single sentence ending in a full stop");
}

const words = line.split(" ").filter(Boolean);
if (words.length < 12 || words.length > 25) {
  throw new Error(`entry word count ${words.length} outside 12-25`);
}
// The tip has to stay specific: the chair, the save point, the
// respawn, and the "worn once" state must all survive.
for (const detail of ["That chair", "save point", "respawn", "'worn once'"]) {
  if (!line.includes(detail)) {
    throw new Error(`entry lost its specific detail: ${detail}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
