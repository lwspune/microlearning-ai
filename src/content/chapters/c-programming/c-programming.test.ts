import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { cProgramming } from "./index";

describe("MH HSC Computer Science C++ Programming chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(cProgramming)).toEqual([]);
  });

  it("is Std XII Computer Science", () => {
    expect([cProgramming.subject, cProgramming.standard]).toEqual(["computer-science", 12]);
  });

  it("keeps the graph: 8 concepts, 8 edges", () => {
    const edges = cProgramming.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(cProgramming.graph).toHaveLength(8);
    expect(edges).toBe(8);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of cProgramming.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(cProgramming.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(cProgramming.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
