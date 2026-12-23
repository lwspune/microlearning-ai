import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { unionAndStateGovernment } from "./index";

describe("Std XI Union and State Government chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(unionAndStateGovernment)).toEqual([]);
  });

  it("is Std XI polity", () => {
    expect([unionAndStateGovernment.subject, unionAndStateGovernment.standard]).toEqual(["polity", 11]);
  });

  it("keeps the graph: 9 concepts, 6 edges", () => {
    const edges = unionAndStateGovernment.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(unionAndStateGovernment.graph).toHaveLength(9);
    expect(edges).toBe(6);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of unionAndStateGovernment.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(unionAndStateGovernment.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const files = readdirSync(join(__dirname, "concepts")).filter((f) => /^c\d\d-.+\.ts$/.test(f));
    const ids = files.map((f) => f.slice(0, 3).toUpperCase()).sort();
    expect(unionAndStateGovernment.concepts.map((c) => c.id).sort()).toEqual(ids);
  });
});
