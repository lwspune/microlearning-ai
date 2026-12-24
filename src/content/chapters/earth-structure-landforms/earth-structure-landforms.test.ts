import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { earthStructureLandforms } from "./index";

describe("Std XI The Earth's Structure and Landforms chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(earthStructureLandforms)).toEqual([]);
  });

  it("is Std XI geography", () => {
    expect([earthStructureLandforms.subject, earthStructureLandforms.standard]).toEqual(["geography", 11]);
  });

  it("keeps the graph: 9 concepts, 7 edges", () => {
    const edges = earthStructureLandforms.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(earthStructureLandforms.graph).toHaveLength(9);
    expect(edges).toBe(7);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of earthStructureLandforms.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(earthStructureLandforms.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(earthStructureLandforms.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
