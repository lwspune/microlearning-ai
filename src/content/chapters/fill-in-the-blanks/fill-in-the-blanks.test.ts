import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { fillInTheBlanks } from "./index";

describe("NDA English Fill in the Blanks chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(fillInTheBlanks)).toEqual([]);
  });

  it("is Std XII English", () => {
    expect([fillInTheBlanks.subject, fillInTheBlanks.standard]).toEqual(["english", 12]);
  });

  it("keeps the graph: 3 concepts, 0 edges", () => {
    const edges = fillInTheBlanks.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(fillInTheBlanks.graph).toHaveLength(3);
    expect(edges).toBe(0);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of fillInTheBlanks.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(fillInTheBlanks.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(fillInTheBlanks.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
