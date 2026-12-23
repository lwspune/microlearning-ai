import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { rightsAndLocalGovernment } from "./index";

describe("Std XI Rights, Directive Principles and Local Government chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(rightsAndLocalGovernment)).toEqual([]);
  });

  it("is Std XI polity", () => {
    expect([rightsAndLocalGovernment.subject, rightsAndLocalGovernment.standard]).toEqual(["polity", 11]);
  });

  it("keeps the graph: 6 concepts, 4 edges", () => {
    const edges = rightsAndLocalGovernment.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(rightsAndLocalGovernment.graph).toHaveLength(6);
    expect(edges).toBe(4);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of rightsAndLocalGovernment.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(rightsAndLocalGovernment.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const files = readdirSync(join(__dirname, "concepts")).filter((f) => /^c\d\d-.+\.ts$/.test(f));
    const ids = files.map((f) => f.slice(0, 3).toUpperCase()).sort();
    expect(rightsAndLocalGovernment.concepts.map((c) => c.id).sort()).toEqual(ids);
  });
});
