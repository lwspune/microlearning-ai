import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { clozeTest } from "./index";

describe("NDA English Cloze Test chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(clozeTest)).toEqual([]);
  });

  it("is Std XII English", () => {
    expect([clozeTest.subject, clozeTest.standard]).toEqual(["english", 12]);
  });

  it("keeps the graph: 2 concepts, 1 edges", () => {
    const edges = clozeTest.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(clozeTest.graph).toHaveLength(2);
    expect(edges).toBe(1);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of clozeTest.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(clozeTest.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(clozeTest.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
