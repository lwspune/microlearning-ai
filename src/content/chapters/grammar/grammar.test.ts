import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { grammar } from "./index";

describe("NDA English Grammar chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(grammar)).toEqual([]);
  });

  it("is Std XII English", () => {
    expect([grammar.subject, grammar.standard]).toEqual(["english", 12]);
  });

  it("keeps the graph: 12 concepts, 5 edges", () => {
    const edges = grammar.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(grammar.graph).toHaveLength(12);
    expect(edges).toBe(5);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of grammar.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(grammar.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(grammar.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
