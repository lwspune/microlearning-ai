import { type Book, resolveBookDeep } from "../lib/bookText.ts";
import { type Course, partScope, partsOf, resolveEntry } from "./courses.ts";
import { type SeedPayload, toSeedPayload } from "./seedPayload.ts";
import type { Chapter, ConceptId, Standard, SubjectId } from "./types.ts";

/**
 * The content PYQ Vault imports for its Learn tab (PLAN.md "Learn tab on PYQ Vault"): some
 * courses' chapters for one standard and subject, each with the concepts it shows, plus the
 * seed payload of every pool chapter they use. PYQ Vault seeds these into its own tables; it
 * never reads this app's code or database, so everything it needs is worked out here.
 */

/**
 * A course to export, and the PYQ Vault exam (its URL slug) its students pick. `standard` keeps
 * one school year (a board course); without it every year goes (an entrance exam like NDA).
 */
export type BundleTarget = { course: string; exam: string; subject: SubjectId; standard?: Standard };

export type BundleCourseChapter = {
  slug: string;
  title: string;
  standard: Standard;
  /** Its chapter's slug on PYQ Vault, when the catalog names one. */
  pyqvault: string | null;
  /** Pool chapters in teaching order, each with the concepts (graph order) the course shows. */
  parts: { chapter: string; concepts: ConceptId[] }[];
};

export type BundleCourse = {
  /** `<exam>-<subject>`: PYQ Vault keys a course by the exam a student picks. */
  slug: string;
  title: string;
  exam: string;
  subject: SubjectId;
  /** The target's standard, or the highest of its chapters' when it takes every year. */
  standard: Standard;
  /**
   * The book the course follows (AUTHORING rule 31). The chapters ship facts the books state differently
   * labelled, both versions, because one chapter serves exams of both books.
   */
  book: Book;
  chapters: BundleCourseChapter[];
};

export type PyqVaultBundle = { courses: BundleCourse[]; chapters: SeedPayload[] };

/**
 * The pilot: Std XII Maths for the Maharashtra Board and CBSE (owner, 2026-10-27); NDA Maths, both years
 * (owner, 2026-11-22); every other course with chapters, in every subject (owner, 2026-11-27). A board course
 * goes one standard per PYQ Vault exam (CBSE Class 11 and 12 are two exams there); an entrance exam takes
 * every year. NEET biology joined once PYQ Vault's link step looked for a biology chapter in its Botany and Zoology
 * too (2026-12-23). NDA's General Ability subjects (polity, economics, history, geography, english) and Std XII
 * Computer Science joined once PYQ Vault's Learn took those subjects (owner, 2026-12-26; its migration 0386).
 * UP Board Class 12 joined on 2026-12-30. CDS, AFCAT and CAPF have no chapters.
 */
export const PYQVAULT_TARGETS: BundleTarget[] = [
  { course: "mh-board", exam: "mh-hsc-12", subject: "maths", standard: 12 },
  { course: "cbse", exam: "cbse-12", subject: "maths", standard: 12 },
  { course: "nda", exam: "nda", subject: "maths" },
  { course: "cbse", exam: "cbse-11", subject: "maths", standard: 11 },
  { course: "cbse", exam: "cbse-11", subject: "physics", standard: 11 },
  { course: "cbse", exam: "cbse-11", subject: "chemistry", standard: 11 },
  { course: "cbse", exam: "cbse-11", subject: "biology", standard: 11 },
  { course: "cbse", exam: "cbse-12", subject: "physics", standard: 12 },
  { course: "cbse", exam: "cbse-12", subject: "chemistry", standard: 12 },
  { course: "cbse", exam: "cbse-12", subject: "biology", standard: 12 },
  { course: "mh-board", exam: "mh-sb-9", subject: "maths", standard: 9 },
  { course: "mh-board", exam: "mh-ssc-10", subject: "maths", standard: 10 },
  { course: "mh-board", exam: "mh-sb-11", subject: "maths", standard: 11 },
  { course: "mh-board", exam: "mh-sb-11", subject: "physics", standard: 11 },
  { course: "mh-board", exam: "mh-sb-11", subject: "chemistry", standard: 11 },
  { course: "mh-board", exam: "mh-sb-11", subject: "biology", standard: 11 },
  { course: "mh-board", exam: "mh-hsc-12", subject: "physics", standard: 12 },
  { course: "mh-board", exam: "mh-hsc-12", subject: "chemistry", standard: 12 },
  { course: "mh-board", exam: "mh-hsc-12", subject: "biology", standard: 12 },
  { course: "mht-cet", exam: "mht-cet", subject: "maths" },
  { course: "mht-cet", exam: "mht-cet", subject: "physics" },
  { course: "mht-cet", exam: "mht-cet", subject: "chemistry" },
  { course: "mht-cet", exam: "mht-cet", subject: "biology" },
  { course: "jee-main", exam: "jee-mains", subject: "maths" },
  { course: "jee-main", exam: "jee-mains", subject: "physics" },
  { course: "jee-main", exam: "jee-mains", subject: "chemistry" },
  { course: "neet", exam: "neet", subject: "physics" },
  { course: "neet", exam: "neet", subject: "chemistry" },
  { course: "neet", exam: "neet", subject: "biology" },
  { course: "nda", exam: "nda", subject: "physics" },
  { course: "nda", exam: "nda", subject: "chemistry" },
  { course: "nda", exam: "nda", subject: "biology" },
  { course: "nda", exam: "nda", subject: "polity" },
  { course: "nda", exam: "nda", subject: "economics" },
  { course: "nda", exam: "nda", subject: "history" },
  { course: "nda", exam: "nda", subject: "geography" },
  { course: "nda", exam: "nda", subject: "english" },
  { course: "mh-board", exam: "mh-hsc-12", subject: "computer-science", standard: 12 },
  { course: "up-board", exam: "up-board-12", subject: "maths", standard: 12 },
  { course: "up-board", exam: "up-board-12", subject: "physics", standard: 12 },
  { course: "up-board", exam: "up-board-12", subject: "chemistry", standard: 12 },
  { course: "up-board", exam: "up-board-12", subject: "biology", standard: 12 },
];

/** `verified` must only be true when the sympy verifier has passed for these chapters. */
export function pyqvaultBundle(targets: BundleTarget[], catalog: Course[], chapters: Chapter[], verified: boolean): PyqVaultBundle {
  const used = new Set<string>();
  const out = targets.map((target): BundleCourse => {
    const course = catalog.find((c) => c.slug === target.course);
    if (!course) throw new Error(`no course ${target.course}`);
    const courseChapters = course.chapters.flatMap((entry): BundleCourseChapter[] => {
      const resolved = resolveEntry(entry, chapters);
      if (resolved.subject !== target.subject) return [];
      if (target.standard !== undefined && resolved.standard !== target.standard) return [];
      const standard = resolved.standard;
      if (standard === undefined) throw new Error(`${course.slug}: chapter ${resolved.slug} has no standard`);
      const parts = partsOf(entry).map((part) => {
        const pool = chapters.find((c) => c.slug === part.chapter)!;
        const scope = partScope(course, part, pool);
        used.add(pool.slug);
        return { chapter: pool.slug, concepts: pool.graph.map((n) => n.id).filter((id) => scope.has(id)) };
      });
      return [{ slug: resolved.slug, title: resolved.title, standard, pyqvault: entry.pyqvault ?? null, parts }];
    });
    const highest = Math.max(...courseChapters.map((c) => c.standard)) as Standard;
    return {
      slug: `${target.exam}-${target.subject}`,
      title: course.title,
      exam: target.exam,
      subject: target.subject,
      standard: target.standard ?? highest,
      book: course.book,
      chapters: courseChapters,
    };
  });
  return {
    courses: out,
    chapters: chapters.filter((c) => used.has(c.slug)).map((c) => resolveBookDeep(toSeedPayload(c, verified))),
  };
}

/**
 * Every image file (`/figures/...` under public/) the bundle's figures show, sorted, once each. PYQ Vault serves no
 * copy of this app's public/, so the export ships these files beside bundle.json.
 */
export function bundleImages(bundle: PyqVaultBundle): string[] {
  const found = new Set<string>();
  const walk = (v: unknown): void => {
    if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") {
      const o = v as Record<string, unknown>;
      if (o.kind === "image" && typeof o.src === "string") found.add(o.src);
      Object.values(o).forEach(walk);
    }
  };
  walk(bundle.chapters);
  return [...found].sort();
}
