import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { climatology } from "./index";

describe("Std XI Climatology chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(climatology)).toEqual([]);
  });

  it("is Std XI geography", () => {
    expect([climatology.subject, climatology.standard]).toEqual(["geography", 11]);
  });

  it("keeps the graph: 8 concepts, 7 edges", () => {
    const edges = climatology.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(climatology.graph).toHaveLength(8);
    expect(edges).toBe(7);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of climatology.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(climatology.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(climatology.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
