import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * HTML prerequisite graph (MSBSHSE Std XII Computer Science syllabus, taught from the W3C HTML specification):
 * writing web pages in HTML: the page's structure, lists, tables, links and images.
 * `sources`: PYQ Vault's Maharashtra HSC Computer Science subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const S = (sub: string) => `mh-hsc-12/html#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "html-structure-tags", title: "Structure of a Web Page and Basic Tags", group: "Pages", tier: "core",
    oneLiner: t`An HTML page is a tree of tags: html holds head and body; tags such as h1 to h6, p, br, hr, b, i and font shape the text in the body`,
    prereqs: [], ext: [], sources: [S("HTML Basics"), S("HTML Tags")],
  },
  {
    id: "C02", slug: "lists-tables", title: "Lists and Tables", group: "Layout", tier: "core",
    oneLiner: t`ol, ul and dl make numbered, bulleted and definition lists; table, tr, th and td make tables, and colspan and rowspan join cells`,
    prereqs: ["C01"], ext: [], sources: [S("HTML Lists and Tables"), S("HTML Programs")],
  },
  {
    id: "C03", slug: "links-images", title: "Links, Images and Attributes", group: "Layout", tier: "core",
    oneLiner: t`The a tag's href makes a link to a page, a place in a page or an e-mail address; img shows a picture from its src, with alt, width, height and align`,
    prereqs: ["C01"], ext: [], sources: [S("HTML Tags"), S("HTML Programs")],
  },
];
