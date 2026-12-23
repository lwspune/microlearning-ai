import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ancestorsOf, validateChapter } from "../../validate";
import { indianEconomy } from "./index";

describe("Std XI Planning and the Indian Economy chapter", () => {
  it("passes structural validation", () => {
    expect(validateChapter(indianEconomy)).toEqual([]);
  });

  it("is Std XI economics", () => {
    expect([indianEconomy.subject, indianEconomy.standard]).toEqual(["economics", 11]);
  });

  it("keeps the graph: 3 concepts, 1 edges", () => {
    const edges = indianEconomy.graph.reduce((n, node) => n + node.prereqs.length, 0);
    expect(indianEconomy.graph).toHaveLength(3);
    expect(edges).toBe(1);
  });

  it("keeps edges transitively reduced", () => {
    const redundant: string[] = [];
    for (const node of indianEconomy.graph) {
      for (const p of node.prereqs) {
        const viaOthers = node.prereqs.filter((q) => q !== p).some((q) => ancestorsOf(indianEconomy.graph, q).has(p));
        if (viaOthers) redundant.push(`${node.id} <- ${p}`);
      }
    }
    expect(redundant).toEqual([]);
  });

  it("registers every concept file", () => {
    const files = readdirSync(join(__dirname, "concepts")).filter((f) => /^c\d\d-.+\.ts$/.test(f));
    const ids = files.map((f) => f.slice(0, 3).toUpperCase()).sort();
    expect(indianEconomy.concepts.map((c) => c.id).sort()).toEqual(ids);
  });
});
