import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Every server function that imports the full chapter list loads all of it (tens of MB) each
 * time it starts, which made cold starts take ~40 s on Vercel (2026-12-02). The pages students
 * open read `lightChapters` instead; only the staff review area loads full chapters.
 */
const ROOT = resolve(__dirname, "../..");
const SRC = join(ROOT, "src");
const FULL = join(SRC, "content", "chapters", "index.ts");
const REVIEW_ONLY = [join(SRC, "app", "review"), join(SRC, "lib", "review.ts")];

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const isSource = (f: string) => /\.(ts|tsx)$/.test(f) && !/\.test\.(ts|tsx)$/.test(f);
const reviewOnly = (f: string) => REVIEW_ONLY.some((r) => f === r || f.startsWith(r + sep));

function resolveImport(from: string, spec: string): string | null {
  const base = spec.startsWith("@/") ? join(SRC, spec.slice(2)) : spec.startsWith(".") ? resolve(dirname(from), spec) : null;
  if (!base) return null; // a package
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts"), join(base, "index.tsx")]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

/** Static imports and re-exports that load code (`import type` loads nothing). */
function importsOf(file: string): string[] {
  const text = readFileSync(file, "utf8");
  const specs = [...text.matchAll(/^\s*(?:import|export)\s+(?!type\b)(?:[^'"]*?\sfrom\s+)?["']([^"']+)["']/gm)].map((m) => m[1]);
  return specs.map((s) => resolveImport(file, s)).filter((f): f is string => f !== null);
}

/** The import chain from `entry` to the full chapter list, or null if it never gets there. */
function chainToFull(entry: string): string[] | null {
  const seen = new Set<string>([entry]);
  const queue: string[][] = [[entry]];
  while (queue.length) {
    const path = queue.shift()!;
    for (const next of importsOf(path[path.length - 1])) {
      if (next === FULL) return [...path, next];
      if (seen.has(next)) continue;
      seen.add(next);
      queue.push([...path, next]);
    }
  }
  return null;
}

describe("what students' pages load", () => {
  it("no page, route or the proxy outside the review area imports the full chapter list", () => {
    const entries = [...walk(join(SRC, "app")).filter((f) => isSource(f) && !reviewOnly(f)), join(SRC, "proxy.ts")];
    const offenders = entries
      .map((e) => chainToFull(e))
      .filter((c): c is string[] => c !== null)
      .map((c) => c.map((f) => relative(ROOT, f).split(sep).join("/")).join(" -> "));
    expect(offenders).toEqual([]);
  });
});
