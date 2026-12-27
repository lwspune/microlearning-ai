import { describe, expect, it } from "vitest";
import { bookMarkerProblems, byBook, hasBookMarker, resolveBook, resolveBookDeep } from "./bookText";
import { renderInlineText, renderRichText } from "./richText";

describe("byBook, a fact the two books state differently", () => {
  it("writes both versions into one string", () => {
    const s = `Brown found the nucleus in ${byBook("1881", "1831")}.`;
    expect(hasBookMarker(s)).toBe(true);
    expect(hasBookMarker("Brown found the nucleus.")).toBe(false);
  });
});

describe("resolveBook", () => {
  const s = `Brown found the nucleus in ${byBook("1881", "1831")}.`;

  it("gives the MH Board book's version to an MH Board or CET student", () => {
    expect(resolveBook(s, "mh")).toBe("Brown found the nucleus in 1881.");
  });

  it("gives NCERT's version to a NEET, CBSE, NDA or JEE student", () => {
    expect(resolveBook(s, "ncert")).toBe("Brown found the nucleus in 1831.");
  });

  it("labels both when the student came from no course", () => {
    expect(resolveBook(s)).toBe("Brown found the nucleus in 1831 (NCERT; MH Board book: 1881).");
  });

  it("resolves every marker in a string, next to bold and italic", () => {
    const two = `**${byBook("Primates", "Primata")}** and *${byBook("bursal tissue", "bone marrow")}*`;
    expect(resolveBook(two, "mh")).toBe("**Primates** and *bursal tissue*");
    expect(resolveBook(two, "ncert")).toBe("**Primata** and *bone marrow*");
  });

  it("drops a one-book point for the other book, and labels it with no course", () => {
    const mhOnly = byBook("The cobra: *Naja naja*.", "");
    expect(resolveBook(mhOnly, "mh")).toBe("The cobra: *Naja naja*.");
    expect(resolveBook(mhOnly, "ncert")).toBe("");
    expect(resolveBook(mhOnly)).toBe("The cobra: *Naja naja*. (MH Board book only)");
    expect(resolveBook(byBook("", "Only in NCERT."))).toBe("Only in NCERT. (NCERT only)");
  });

  it("leaves text without a marker as it is", () => {
    expect(resolveBook("plain $x^2$ text", "mh")).toBe("plain $x^2$ text");
  });
});

describe("resolveBookDeep, a whole lesson body", () => {
  it("resolves every string and drops points that are empty for this book", () => {
    const body = {
      hook: { prompt: `In ${byBook("1881", "1831")}`, reveal: "r" },
      explanation: { formal: [{ title: "Examples", points: ["frog", byBook("cobra", ""), "pea"] }] },
      n: 3,
    };
    expect(resolveBookDeep(body, "ncert")).toEqual({
      hook: { prompt: "In 1831", reveal: "r" },
      explanation: { formal: [{ title: "Examples", points: ["frog", "pea"] }] },
      n: 3,
    });
    expect(resolveBookDeep(body, "mh").explanation.formal[0].points).toEqual(["frog", "cobra", "pea"]);
  });
});

describe("rendering never shows a raw marker", () => {
  it("labels both versions when text reaches the renderer unresolved", () => {
    const s = `in ${byBook("1881", "1831")}`;
    expect(JSON.stringify(renderRichText(s))).toContain("1831 (NCERT; MH Board book: 1881)");
    expect(JSON.stringify(renderInlineText(s))).toContain("1831 (NCERT; MH Board book: 1881)");
  });
});

describe("bookMarkerProblems", () => {
  it("accepts well-formed markers", () => {
    expect(bookMarkerProblems(`a ${byBook("x", "y")} b ${byBook("p", "")}`)).toEqual([]);
  });

  it("rejects a marker with both sides empty or the same", () => {
    expect(bookMarkerProblems(byBook("", ""))).toEqual(["a book marker with both versions empty"]);
    expect(bookMarkerProblems(byBook("x", "x"))).toEqual(['a book marker with the same text for both books ("x")']);
  });

  it("rejects a broken or nested marker", () => {
    expect(bookMarkerProblems("a ⟦x‖y b")).toEqual(["a broken book marker (write it with byBook)"]);
    expect(bookMarkerProblems(`⟦${byBook("a", "b")}‖c⟧`)).toEqual(["a broken book marker (write it with byBook)"]);
  });

  it("rejects a marker inside brackets, where the labelled form would nest its own", () => {
    expect(bookMarkerProblems(`the nucleus (${byBook("1881", "1831")}).`)).toEqual([
      "a book marker inside brackets: the no-course text adds its own (write \"…, in 1831\", not \"(1831)\")",
    ]);
    expect(bookMarkerProblems(`(Hooke) named it; Brown, ${byBook("1881", "1831")} (nucleus).`)).toEqual([]);
  });

  it("rejects a marker inside maths or code", () => {
    expect(bookMarkerProblems(`$x = ${byBook("1", "2")}$`)).toEqual(["a book marker inside maths or code"]);
    expect(bookMarkerProblems(`\`${byBook("a", "b")}\``)).toEqual(["a book marker inside maths or code"]);
  });
});
