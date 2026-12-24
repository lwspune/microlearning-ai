import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-early-medieval-kingdoms.ts";
import { c02 } from "./concepts/c02-cholas.ts";
import { c03 } from "./concepts/c03-delhi-sultanate.ts";
import { c04 } from "./concepts/c04-vijayanagara.ts";
import { c05 } from "./concepts/c05-mughal-empire.ts";
import { c06 } from "./concepts/c06-mughal-administration.ts";
import { c07 } from "./concepts/c07-marathas-sikhs-ahoms.ts";
import { c08 } from "./concepts/c08-bhakti-sufi.ts";
import { c09 } from "./concepts/c09-medieval-sources.ts";
import { graph } from "./graph.ts";

export const medievalIndia: Chapter = {
  slug: "medieval-india",
  title: "Medieval India",
  group: "school",
  subject: "history",
  // NCERT Class 12 Themes in Indian History, Part II, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06, c07, c08, c09],
};
