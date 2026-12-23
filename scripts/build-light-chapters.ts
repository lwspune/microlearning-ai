/**
 * Writes src/content/lightChapters.json: what the pages students open need of every chapter
 * (titles, graphs, each concept's id and status), so they never load the full content.
 * Run after adding or changing a chapter; `npm test` fails while the file is out of date.
 *
 * Usage: npm run content:light
 */
import { writeFileSync } from "node:fs";
import { toChapterMeta } from "../src/content/chapterMeta.ts";
import { chapters } from "../src/content/chapters/index.ts";

const out = "src/content/lightChapters.json";
const lines = chapters.map((c) => JSON.stringify(toChapterMeta(c)));
writeFileSync(out, `[\n${lines.join(",\n")}\n]\n`);
console.log(`${out}: ${chapters.length} chapters`);
