import { chapters } from "@/content/chapters";

export { reviewEnabled } from "./reviewEnabled";

export function findConcept(chapterSlug: string, conceptSlug: string) {
  const chapter = chapters.find((c) => c.slug === chapterSlug);
  const node = chapter?.graph.find((n) => n.slug === conceptSlug);
  const concept = chapter?.concepts.find((c) => c.id === node?.id);
  if (!chapter || !node || !concept) return null;
  return { chapter, node, concept };
}
