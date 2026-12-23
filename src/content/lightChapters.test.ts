import { describe, expect, it } from "vitest";
import { lightChapters } from "./lightChapters";
import { toChapterMeta } from "./chapterMeta";
import { chapters } from "./chapters";

describe("lightChapters", () => {
  it("matches the chapters (after changing a chapter, run `npm run content:light`)", () => {
    expect(lightChapters).toEqual(chapters.map(toChapterMeta));
  });

  it("keeps of each concept only its id and status", () => {
    for (const chapter of lightChapters) {
      for (const concept of chapter.concepts) expect(Object.keys(concept).sort()).toEqual(["id", "status"]);
    }
  });
});
