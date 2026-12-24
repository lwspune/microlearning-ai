import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { chapters } from "./chapters";
import type { Figure } from "./types";

/** Every figure in a chapter: idea, formal sections, worked example, items and their solutions. */
function figuresOf(ch: (typeof chapters)[number]): Figure[] {
  return ch.concepts.flatMap((c) => {
    const ex = c.explanation;
    const formal = typeof ex.formal === "string" ? [] : ex.formal.map((s) => s.figure);
    return [ex.figure, ex.worked.figure, ...formal, ...c.items.flatMap((it) => [it.figure, it.solution?.figure])].filter(
      (f): f is Figure => f !== undefined,
    );
  });
}

describe("figure pictures", () => {
  it("are all in public/, so no lesson shows a broken picture", () => {
    const missing = chapters.flatMap((ch) =>
      figuresOf(ch).flatMap((f) =>
        f.elements.flatMap((el) => (el.kind === "image" && !existsSync(join("public", el.src)) ? [`${ch.slug}: ${el.src}`] : [])),
      ),
    );
    expect(missing).toEqual([]);
  });
});
