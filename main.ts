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

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
