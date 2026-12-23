import type { Chapter, Concept } from "./types.ts";

/**
 * What the pages students open need of a chapter: no lesson text, items or translations
 * (those come from the database). Kept apart so a page never loads every chapter's content.
 */
export type ChapterMeta = Pick<Chapter, "slug" | "title" | "group" | "subject" | "standard" | "graph"> & {
  concepts: Pick<Concept, "id" | "status">[];
};

export function toChapterMeta(chapter: Chapter): ChapterMeta {
  const { slug, title, group, subject, standard, graph, concepts } = chapter;
  return { slug, title, group, subject, standard, graph, concepts: concepts.map(({ id, status }) => ({ id, status })) };
}
