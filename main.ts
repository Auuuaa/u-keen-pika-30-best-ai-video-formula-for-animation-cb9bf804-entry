import { mkdirSync, writeFileSync } from "node:fs";

// Best AI Video Formula for Animation — LOCKED-3 formula entry.
// The output text is assembled line by line so every line of the
// formula stays explicit and easy to audit, then joined with a
// single newline separator and written with no trailing newline.

const formulaLines: string[] = [
  "LOCKED-3 FORMULA — one character, one sound, one look, every scene.",
  "TEMPLATE: [CHAR SHEET] + [ACTION] + [CAMERA] + [LIGHT] + [STYLE], seed 4242.",
  "CHAR SHEET (paste verbatim each scene): Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar-style 3D.",
  "WORKFLOW: 1) Freeze sheet, seed, one ref still. 2) Storyboard 3 scenes. 3) Gen 4s clips. 4) Reject clips where scarf/eyes drift; regen, same seed. 5) Upscale once, grade once, assemble.",
  "TOOLS: Pika 2.2 image-to-video + ElevenLabs (one Milo voice ID) + CapCut (edit, one LUT).",
  "SETTINGS: 9:16, 1080x1920, 24fps, motion 3/10, slow push-in, soft warm light.",
  "SOUND: rain loop -18dB, piano 60bpm, Milo's meow = same voice ID always; no other voices.",
  "SCENES — Milo and the Rain Lantern: 1) Milo walks in gentle rain, lantern unlit. 2) Lantern glows warm gold, rain turns to sparkles. 3) Milo shares the light with friends under one umbrella.",
  "CARRY-OVER: last frame of scene N = first frame of N+1; same seed, sheet, LUT, voice ID throughout.",
];

const entry: string = formulaLines.join("\n");
// No trailing newline: the file must end exactly on the last
// character of the CARRY-OVER line.
const outPath = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${outPath} (${entry.length} chars)`);
