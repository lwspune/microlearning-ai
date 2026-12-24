import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { modernIndia } from "./index";

describe("Std XII Modern India chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(modernIndia)).toEqual([]);
  });

  it("is Std XII history", () => {
    expect([modernIndia.subject, modernIndia.standard]).toEqual(["history", 12]);
  });

  it("keeps the graph: 17 concepts, 13 edges", () => {
    const edges = modernIndia.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(modernIndia.graph).toHaveLength(17);
    expect(edges).toBe(13);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of modernIndia.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(modernIndia.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const files = readdirSync(join(__dirname, "concepts")).filter((f) => /^c\d\d-.+\.ts$/.test(f));
    const ids = files.map((f) => f.slice(0, 3).toUpperCase()).sort();
    expect(modernIndia.concepts.map((c) => c.id).sort()).toEqual(ids);
  });
});
