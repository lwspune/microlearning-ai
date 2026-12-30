import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { tertiaryEconomicActivities } from "./index";

describe("Std XII Tertiary Economic Activities chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(tertiaryEconomicActivities)).toEqual([]);
  });

  it("is Std XII geography", () => {
    expect([tertiaryEconomicActivities.subject, tertiaryEconomicActivities.standard]).toEqual(["geography", 12]);
  });

  it("keeps the graph: 5 concepts, 4 edges", () => {
    const edges = tertiaryEconomicActivities.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(tertiaryEconomicActivities.graph).toHaveLength(5);
    expect(edges).toBe(4);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of tertiaryEconomicActivities.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(tertiaryEconomicActivities.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const dir = join(__dirname, "concepts");
    const files = existsSync(dir) ? readdirSync(dir).filter((f) => /^c\d\d-.+\.ts$/.test(f)) : [];
    expect(tertiaryEconomicActivities.concepts.map((c) => c.id).sort()).toEqual(files.map((f) => f.slice(0, 3).toUpperCase()).sort());
  });
});
