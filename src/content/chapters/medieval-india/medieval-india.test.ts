import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { medievalIndia } from "./index";

describe("Std XII Medieval India chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(medievalIndia)).toEqual([]);
  });

  it("is Std XII history", () => {
    expect([medievalIndia.subject, medievalIndia.standard]).toEqual(["history", 12]);
  });

  it("keeps the graph: 9 concepts, 3 edges", () => {
    const edges = medievalIndia.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(medievalIndia.graph).toHaveLength(9);
    expect(edges).toBe(3);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of medievalIndia.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(medievalIndia.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const files = readdirSync(join(__dirname, "concepts")).filter((f) => /^c\d\d-.+\.ts$/.test(f));
    const ids = files.map((f) => f.slice(0, 3).toUpperCase()).sort();
    expect(medievalIndia.concepts.map((c) => c.id).sort()).toEqual(ids);
  });
});
