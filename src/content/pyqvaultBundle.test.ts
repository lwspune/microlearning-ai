import { describe, expect, it } from "vitest";
import { chapters } from "./chapters";
import { courses, partScope, partsOf, resolveEntry } from "./courses";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { PYQVAULT_TARGETS, bundleImages, pyqvaultBundle } from "./pyqvaultBundle";
import { toSeedPayload } from "./seedPayload";
import { byBook, resolveBookDeep } from "../lib/bookText";

describe("pyqvaultBundle", () => {
  const bundle = pyqvaultBundle(PYQVAULT_TARGETS, courses, chapters, true);

  it("has one course per target, named by its PYQ Vault exam and subject", () => {
    expect(bundle.courses.map((c) => [c.slug, c.exam, c.subject, c.standard])).toEqual([
      ["mh-hsc-12-maths", "mh-hsc-12", "maths", 12],
      ["cbse-12-maths", "cbse-12", "maths", 12],
      ["nda-maths", "nda", "maths", 12],
      ["cbse-11-maths", "cbse-11", "maths", 11],
      ["cbse-11-physics", "cbse-11", "physics", 11],
      ["cbse-11-chemistry", "cbse-11", "chemistry", 11],
      ["cbse-11-biology", "cbse-11", "biology", 11],
      ["cbse-12-physics", "cbse-12", "physics", 12],
      ["cbse-12-chemistry", "cbse-12", "chemistry", 12],
      ["cbse-12-biology", "cbse-12", "biology", 12],
      ["mh-sb-9-maths", "mh-sb-9", "maths", 9],
      ["mh-ssc-10-maths", "mh-ssc-10", "maths", 10],
      ["mh-sb-11-maths", "mh-sb-11", "maths", 11],
      ["mh-sb-11-physics", "mh-sb-11", "physics", 11],
      ["mh-sb-11-chemistry", "mh-sb-11", "chemistry", 11],
      ["mh-sb-11-biology", "mh-sb-11", "biology", 11],
      ["mh-hsc-12-physics", "mh-hsc-12", "physics", 12],
      ["mh-hsc-12-chemistry", "mh-hsc-12", "chemistry", 12],
      ["mh-hsc-12-biology", "mh-hsc-12", "biology", 12],
      ["mht-cet-maths", "mht-cet", "maths", 12],
      ["mht-cet-physics", "mht-cet", "physics", 12],
      ["mht-cet-chemistry", "mht-cet", "chemistry", 12],
      ["mht-cet-biology", "mht-cet", "biology", 12],
      ["jee-mains-maths", "jee-mains", "maths", 12],
      ["jee-mains-physics", "jee-mains", "physics", 12],
      ["jee-mains-chemistry", "jee-mains", "chemistry", 12],
      ["neet-physics", "neet", "physics", 12],
      ["neet-chemistry", "neet", "chemistry", 12],
      ["neet-biology", "neet", "biology", 12],
      ["nda-physics", "nda", "physics", 12],
      ["nda-chemistry", "nda", "chemistry", 11],
      ["nda-biology", "nda", "biology", 12],
      ["nda-polity", "nda", "polity", 12],
      ["nda-economics", "nda", "economics", 11],
      ["nda-history", "nda", "history", 12],
      ["nda-geography", "nda", "geography", 12],
      ["nda-english", "nda", "english", 12],
      ["mh-hsc-12-computer-science", "mh-hsc-12", "computer-science", 12],
      ["up-board-12-maths", "up-board-12", "maths", 12],
      ["up-board-12-physics", "up-board-12", "physics", 12],
      ["up-board-12-chemistry", "up-board-12", "chemistry", 12],
      ["up-board-12-biology", "up-board-12", "biology", 12],
    ]);
  });

  it("takes every chapter of the target's subject and standard (every standard when it names none), in the course's order", () => {
    for (const target of PYQVAULT_TARGETS) {
      const course = courses.find((c) => c.slug === target.course)!;
      const expected = course.chapters
        .map((entry) => resolveEntry(entry, chapters))
        .filter((r) => (target.standard === undefined || r.standard === target.standard) && r.subject === target.subject)
        .map((r) => r.slug);
      const got = bundle.courses.find((c) => c.slug === `${target.exam}-${target.subject}`)!.chapters.map((c) => c.slug);
      expect(got).toEqual(expected);
    }
    const size = (slug: string) => bundle.courses.find((c) => c.slug === slug)!.chapters.length;
    expect(size("mh-hsc-12-maths")).toBe(15);
    expect(size("cbse-12-maths")).toBe(13);
    expect(size("nda-maths")).toBe(31);
    expect(size("mh-hsc-12-chemistry")).toBe(16);
    expect(size("jee-mains-physics")).toBe(27);
    expect(size("nda-chemistry")).toBe(11);
    expect(size("cbse-12-biology")).toBe(13);
    expect(size("neet-biology")).toBe(32);
    expect(size("mht-cet-biology")).toBe(19);
    expect(size("cbse-11-biology")).toBe(19);
    expect(size("nda-biology")).toBe(9);
    expect(size("nda-polity")).toBe(4);
    expect(size("nda-economics")).toBe(1);
    expect(size("nda-history")).toBe(4);
    expect(size("nda-geography")).toBe(7);
    expect(size("nda-english")).toBe(8);
    expect(size("mh-hsc-12-computer-science")).toBe(9);
    expect(size("up-board-12-maths")).toBe(13);
    expect(size("up-board-12-physics")).toBe(14);
    expect(size("up-board-12-chemistry")).toBe(10);
    expect(size("up-board-12-biology")).toBe(13);
  });

  it("exports NDA across Std XI and XII: each chapter keeps its own standard, the course takes the highest", () => {
    const nda = bundle.courses.find((c) => c.slug === "nda-maths")!;
    const course = courses.find((c) => c.slug === "nda")!;
    const maths = course.chapters.map((e) => resolveEntry(e, chapters)).filter((r) => r.subject === "maths");
    expect(nda.chapters.map((c) => c.standard)).toEqual(maths.map((r) => r.standard));
    expect(new Set(nda.chapters.map((c) => c.standard))).toEqual(new Set([11, 12]));
    expect(nda.standard).toBe(12);
  });

  it("gives each part the concepts the course shows from that pool chapter", () => {
    for (const target of PYQVAULT_TARGETS) {
      const course = courses.find((c) => c.slug === target.course)!;
      const out = bundle.courses.find((c) => c.slug === `${target.exam}-${target.subject}`)!;
      for (const ch of out.chapters) {
        const entry = course.chapters.find((e) => resolveEntry(e, chapters).slug === ch.slug && resolveEntry(e, chapters).standard === ch.standard)!;
        const expected = partsOf(entry).map((p) => {
          const pool = chapters.find((c) => c.slug === p.chapter)!;
          const scope = partScope(course, p, pool);
          return { chapter: p.chapter, concepts: pool.graph.map((n) => n.id).filter((id) => scope.has(id)) };
        });
        expect(ch.parts).toEqual(expected);
      }
    }
  });

  it("carries exactly the pool chapters the courses use, as their seed payloads", () => {
    const used = new Set(bundle.courses.flatMap((c) => c.chapters.flatMap((ch) => ch.parts.map((p) => p.chapter))));
    expect(new Set(bundle.chapters.map((c) => c.slug))).toEqual(used);
    for (const payload of bundle.chapters) {
      const chapter = chapters.find((c) => c.slug === payload.slug)!;
      expect(payload).toEqual(resolveBookDeep(toSeedPayload(chapter, true)));
    }
  });

  it("names the book each exam follows: the MH Board book for MH Board and CET, NCERT for the rest", () => {
    for (const c of bundle.courses) expect([c.slug, c.book]).toEqual([c.slug, /^(mh-|mht-cet)/.test(c.exam) ? "mh" : "ncert"]);
  });

  it("ships both books' versions labelled, never a raw book marker: one chapter serves exams of both books", () => {
    const marked = chapters.map((c) =>
      c.slug === "cell-structure" ? { ...c, concepts: c.concepts.map((k, i) => (i ? k : { ...k, hook: { ...k.hook, prompt: `In ${byBook("1881", "1831")}.` } })) } : c,
    );
    const out = JSON.stringify(pyqvaultBundle([{ course: "nda", exam: "nda", subject: "biology" }], courses, marked, true).chapters);
    expect(out).not.toMatch(/[⟦⟧‖]/);
    expect(out).toContain("In 1831 (NCERT; MH Board book: 1881).");
  });

  it("names only concepts that exist in their pool chapter", () => {
    const codes = new Map(bundle.chapters.map((c) => [c.slug, new Set(c.concepts.map((k) => k.code))]));
    for (const course of bundle.courses)
      for (const ch of course.chapters)
        for (const part of ch.parts) for (const id of part.concepts) expect(codes.get(part.chapter)!.has(id)).toBe(true);
  });

  it("marks items unverified unless told the verifier passed", () => {
    const unverified = pyqvaultBundle(PYQVAULT_TARGETS, courses, chapters, false);
    const items = unverified.chapters.flatMap((c) => c.concepts.flatMap((k) => k.items));
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((i) => !i.verified)).toBe(true);
  });

  it("refuses a chapter with no standard when the target takes every standard", () => {
    const noYear = chapters.map((c) => (c.slug === "binary-numbers" ? { ...c, standard: undefined } : c));
    expect(() => pyqvaultBundle([{ course: "nda", exam: "nda", subject: "maths" }], courses, noYear, true)).toThrow(/binary-numbers/);
  });

  it("lists every image the bundle's figures show, once each, and each file exists under public/", () => {
    const images = bundleImages(bundle);
    expect(images).toContain("/figures/photosynthesis/absorption-spectrum.webp");
    expect(new Set(images).size).toBe(images.length);
    expect(images).toEqual([...images].sort());
    for (const src of images) expect(existsSync(join("public", src)), src).toBe(true);
  });

  it("refuses a target whose course does not exist", () => {
    expect(() => pyqvaultBundle([{ course: "nope", exam: "x", subject: "maths", standard: 12 }], courses, chapters, true)).toThrow(/nope/);
  });
});
