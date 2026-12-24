import { describe, expect, it } from "vitest";
import { parseInline, parseRichText, renderMath, renderRichText } from "./richText";

describe("parseInline", () => {
  it("returns plain text as one segment", () => {
    expect(parseInline("hello")).toEqual([{ type: "text", text: "hello", bold: false, italic: false }]);
  });

  it("splits inline math", () => {
    expect(parseInline("a $x^2$ b")).toEqual([
      { type: "text", text: "a ", bold: false, italic: false },
      { type: "math", tex: "x^2", bold: false },
      { type: "text", text: " b", bold: false, italic: false },
    ]);
  });

  it("handles bold that wraps math", () => {
    expect(parseInline("**Which $1 - i$?**")).toEqual([
      { type: "text", text: "Which ", bold: true, italic: false },
      { type: "math", tex: "1 - i", bold: true },
      { type: "text", text: "?", bold: true, italic: false },
    ]);
  });

  it("handles single-star italics without confusing them with bold", () => {
    expect(parseInline("set the *other* part")).toEqual([
      { type: "text", text: "set the ", bold: false, italic: false },
      { type: "text", text: "other", bold: false, italic: true },
      { type: "text", text: " part", bold: false, italic: false },
    ]);
  });

  it("leaves an unclosed $ as literal text", () => {
    expect(parseInline("costs $5")).toEqual([{ type: "text", text: "costs $5", bold: false, italic: false }]);
  });

  it("does not treat * inside math as emphasis", () => {
    expect(parseInline("$a*b$")).toEqual([{ type: "math", tex: "a*b", bold: false }]);
  });

  it("reads `code` as code, with no emphasis or math inside it", () => {
    expect(parseInline("write `int *p; $x$` here")).toEqual([
      { type: "text", text: "write ", bold: false, italic: false },
      { type: "code", text: "int *p; $x$" },
      { type: "text", text: " here", bold: false, italic: false },
    ]);
  });

  it("leaves an unclosed backtick as literal text", () => {
    expect(parseInline("a ` b")).toEqual([{ type: "text", text: "a ` b", bold: false, italic: false }]);
  });
});

describe("parseRichText", () => {
  it("splits paragraphs on blank lines", () => {
    const blocks = parseRichText("one\n\ntwo");
    expect(blocks.map((b) => b.type)).toEqual(["paragraph", "paragraph"]);
  });

  it("extracts display math, even inside a paragraph", () => {
    const blocks = parseRichText("For $c$:\n$$\\frac{a}{b}$$\nSpecial case.");
    expect(blocks).toEqual([
      { type: "paragraph", inline: parseInline("For $c$:") },
      { type: "math", tex: "\\frac{a}{b}" },
      { type: "paragraph", inline: parseInline("Special case.") },
    ]);
  });

  it("groups '- ' lines into a list, separate from a lead-in line", () => {
    const blocks = parseRichText("With:\n- one\n- two $x$");
    expect(blocks).toEqual([
      { type: "paragraph", inline: parseInline("With:") },
      { type: "list", items: [parseInline("one"), parseInline("two $x$")] },
    ]);
  });

  it("keeps a fenced block as code: its lines, blank lines and indents, nothing parsed inside", () => {
    const fence = "`".repeat(3);
    const blocks = parseRichText(`Run this:\n${fence}cpp\nint main() {\n\n  int *p = 0; // $5\n- not a list\n}\n${fence}\nThen **stop**.`);
    expect(blocks).toEqual([
      { type: "paragraph", inline: parseInline("Run this:") },
      { type: "code", lang: "cpp", text: "int main() {\n\n  int *p = 0; // $5\n- not a list\n}" },
      { type: "paragraph", inline: parseInline("Then **stop**.") },
    ]);
  });

  it("drops the indent every line of a fenced block shares", () => {
    const fence = "`".repeat(3);
    expect(parseRichText(`${fence}asm\n    MVI A, 05H\n    LOOP: DCR A\n      JNZ LOOP\n${fence}`)).toEqual([
      { type: "code", lang: "asm", text: "MVI A, 05H\nLOOP: DCR A\n  JNZ LOOP" },
    ]);
  });

  it("leaves an unclosed fence as text", () => {
    const fence = "`".repeat(3);
    expect(parseRichText(`${fence}cpp\nint x;`).map((b) => b.type)).toEqual(["paragraph"]);
  });
});

describe("renderMath", () => {
  it("renders TeX to KaTeX HTML", () => {
    expect(renderMath("x^2", false)).toContain("katex");
  });

  it("does not render untrusted commands like \\href into links", () => {
    // The source TeX survives only as escaped text in KaTeX's <annotation>; no link is built.
    const html = renderMath("\\href{javascript:alert(1)}{x}", false);
    expect(html).not.toMatch(/href\s*=/);
    expect(html).not.toContain("<a ");
  });

  it("renders chemical notation with mhchem (the ce command)", () => {
    const html = renderMath(String.raw`\ce{H2SO4 + 2NaOH -> Na2SO4 + 2H2O}`, false);
    expect(html).toContain("katex");
    expect(html).not.toContain("katex-error");
    expect(html).not.toContain("#cc0000"); // an unknown command renders in red
    expect(html).toContain("msub"); // H2 becomes a subscript
  });

  it("does not throw on invalid TeX", () => {
    expect(() => renderMath("\\frac{", false)).not.toThrow();
  });
});

describe("renderRichText", () => {
  it("pre-renders math to KaTeX HTML and keeps text as text", () => {
    const [p] = renderRichText("Let **$x$** be <b>");
    expect(p.type).toBe("paragraph");
    if (p.type !== "paragraph") return;
    expect(p.inline[0]).toEqual({ type: "text", text: "Let ", bold: false, italic: false });
    expect(p.inline[1]).toMatchObject({ type: "math", bold: true });
    expect(p.inline[1].type === "math" && p.inline[1].html).toContain("katex");
    // Author text is never turned into HTML; React escapes it when rendered.
    expect(p.inline[2]).toEqual({ type: "text", text: " be <b>", bold: false, italic: false });
  });

  it("renders display math and list items", () => {
    const blocks = renderRichText("$$a$$\n- $b$");
    expect(blocks[0]).toMatchObject({ type: "math" });
    expect(blocks[0].type === "math" && blocks[0].html).toContain("katex-display");
    expect(blocks[1]).toMatchObject({ type: "list" });
  });

  describe("keeps punctuation with the math it touches, so a line can't start with it", () => {
    const inline = (src: string) => {
      const [p] = renderRichText(src);
      return p.type === "paragraph" ? p.inline.map((n) => (n.type === "math" ? { m: n.before + "|" + n.after } : n.text)) : [];
    };

    it("moves closing punctuation after math onto the math", () => {
      expect(inline("so $d = 6$. Next")).toEqual(["so ", { m: "|." }, " Next"]);
      expect(inline("$a$, $b$; and $c$?!")).toEqual([{ m: "|," }, " ", { m: "|;" }, " and ", { m: "|?!" }]);
    });

    it("moves an opening bracket before math onto the math", () => {
      expect(inline("roots ($x$) here")).toEqual(["roots ", { m: "(|)" }, " here"]);
    });

    it("drops a text segment that was only punctuation", () => {
      expect(inline("$x$.")).toEqual([{ m: "|." }]);
    });

    it("leaves punctuation alone when a space separates it from the math", () => {
      expect(inline("$x$ . ( $y$")).toEqual([{ m: "|" }, " . ( ", { m: "|" }]);
    });

    it("works in list items too", () => {
      const [l] = renderRichText("- $x$.");
      expect(l.type === "list" && l.items[0][0]).toMatchObject({ type: "math", after: "." });
    });
  });

  it("passes code through as text, inline and in blocks", () => {
    const fence = "`".repeat(3);
    const blocks = renderRichText(`Use \`<br>\`:\n${fence}html\n<p>a</p>\n${fence}`);
    expect(blocks[0].type === "paragraph" && blocks[0].inline[1]).toEqual({ type: "code", text: "<br>" });
    expect(blocks[1]).toEqual({ type: "code", lang: "html", text: "<p>a</p>" });
  });

  it("produces plain data that survives JSON (safe to pass to client components)", () => {
    const blocks = renderRichText("$x$ and **y**");
    expect(JSON.parse(JSON.stringify(blocks))).toEqual(blocks);
  });
});
