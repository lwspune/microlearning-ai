import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { renderInlineText, renderRichText } from "@/lib/richText";
import { RenderedInlineNodes, RenderedRichText } from "./RenderedRichText";

describe("RenderedInlineNodes", () => {
  it("keeps math and the punctuation touching it on one line", () => {
    const out = renderToStaticMarkup(<RenderedInlineNodes nodes={renderInlineText("so ($d = 6$). Next")} />);
    const glued = out.match(/<span class="[^"]*\bwhitespace-nowrap\b[^"]*">\(<span><span><span class="katex">[\s\S]*?<\/span>\)\.<\/span>/);
    expect(glued).not.toBeNull();
    expect(out).toContain(" Next");
  });

  // A box no wider than its line: a short formula still moves down whole, one wider than the line breaks inside (27 ran
  // off a 390 px phone, 2026-12-30). Checked in a browser with scripts/overflow-probe.mjs.
  it("lets a formula wider than its line wrap, its punctuation still attached", () => {
    const out = renderToStaticMarkup(<RenderedInlineNodes nodes={renderInlineText("so $d = 6$.")} />);
    const wrapper = out.match(/<span class="([^"]*)"><span><span><span class="katex">/)?.[1].split(" ");
    expect(wrapper).toEqual(expect.arrayContaining(["inline-block", "max-w-full", "whitespace-nowrap", "[&amp;_.katex-html]:whitespace-normal"]));
  });

  it("escapes glued punctuation as text", () => {
    const nodes = renderInlineText("$x$.");
    if (nodes[0].type !== "math") throw new Error("expected math");
    nodes[0].after = "<b>";
    expect(renderToStaticMarkup(<RenderedInlineNodes nodes={nodes} />)).toContain("&lt;b&gt;");
  });

  it("shows inline code in a code element, escaped", () => {
    const out = renderToStaticMarkup(<RenderedInlineNodes nodes={renderInlineText("the `<br>` tag")} />);
    expect(out).toMatch(/<code class="[^"]*font-mono[^"]*">&lt;br&gt;<\/code>/);
  });
});

describe("RenderedRichText", () => {
  const fence = "`".repeat(3);

  it("shows a code block as preformatted text, escaped, its line breaks kept", () => {
    const out = renderToStaticMarkup(<RenderedRichText blocks={renderRichText(`${fence}html\n<p>\n  a & b\n</p>\n${fence}`)} />);
    expect(out).toContain("<code>&lt;p&gt;\n  a &amp; b\n&lt;/p&gt;</code>");
    expect(out).toMatch(/<pre [^>]*class="[^"]*overflow-x-auto/);
  });

  it("lets a keyboard reach a code block that scrolls, and names its language", () => {
    const out = renderToStaticMarkup(<RenderedRichText blocks={renderRichText(`${fence}asm\nHLT\n${fence}`)} />);
    expect(out).toMatch(/<pre [^>]*tabindex="0"/);
    expect(out).toMatch(/<pre [^>]*role="region"/);
    expect(out).toMatch(/<pre [^>]*aria-label="8085 assembly code"/);
    expect(out).toMatch(/<pre [^>]*focus-visible:outline/);
  });
});
