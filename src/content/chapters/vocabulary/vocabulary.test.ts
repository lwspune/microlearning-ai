import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { vocabulary } from "./index";

describe("NDA English Vocabulary chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(vocabulary)).toEqual([]);
  });

  it("is Std XII English", () => {
    expect([vocabulary.subject, vocabulary.standard]).toEqual(["english", 12]);
  });

  it("keeps the graph: 2 concepts, 0 edges", () => {
    const edges = vocabulary.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(vocabulary.graph).toHaveLength(2);
    expect(edges).toBe(0);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of vocabulary.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(vocabulary.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(vocabulary.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
