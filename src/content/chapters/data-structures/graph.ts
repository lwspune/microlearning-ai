import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Data Structures prerequisite graph (MSBSHSE Std XII Computer Science syllabus, taught from Lipschutz's Data Structures (Schaum's Outline)):
 * how data is stored and processed: arrays, records, linked lists and trees, and searching and sorting them.
 * `sources`: PYQ Vault's Maharashtra HSC Computer Science subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const S = (sub: string) => `mh-hsc-12/data-structures#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "arrays-records", title: "Data Structures, Arrays and Records", group: "Linear", tier: "core",
    oneLiner: t`A linear array keeps elements in consecutive memory, so element K is at Base + w(K - LB); a record groups fields of different types`,
    prereqs: [], ext: [], sources: [S("Data Structure Basics"), S("Arrays and Records")],
  },
  {
    id: "C02", slug: "searching-sorting", title: "Searching and Sorting", group: "Linear", tier: "core",
    oneLiner: t`Linear search checks every element; binary search halves a sorted array each step; bubble sort swaps neighbours that are out of order, pass after pass`,
    prereqs: ["C01"], ext: [], sources: [S("Searching and Sorting")],
  },
  {
    id: "C03", slug: "linked-lists", title: "Linked Lists", group: "Linked", tier: "core",
    oneLiner: t`A linked list is a chain of nodes, each holding data and a pointer to the next node; START points to the first and the last points to NULL`,
    prereqs: ["C01"], ext: [], sources: [S("Linked Lists")],
  },
  {
    id: "C04", slug: "binary-trees", title: "Binary Trees", group: "Linked", tier: "core",
    oneLiner: t`A binary tree has a root and each node at most two children; preorder, inorder and postorder visit the root before, between or after its subtrees`,
    prereqs: ["C03"], ext: [], sources: [S("Trees")],
  },
];
