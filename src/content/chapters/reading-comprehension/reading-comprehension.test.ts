import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { readingComprehension } from "./index";

describe("NDA English Reading Comprehension chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(readingComprehension)).toEqual([]);
  });

  it("is Std XII English", () => {
    expect([readingComprehension.subject, readingComprehension.standard]).toEqual(["english", 12]);
  });

  it("keeps the graph: 3 concepts, 1 edges", () => {
    const edges = readingComprehension.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(readingComprehension.graph).toHaveLength(3);
    expect(edges).toBe(1);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of readingComprehension.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(readingComprehension.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(readingComprehension.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
