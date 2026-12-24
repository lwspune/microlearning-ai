import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-european-traders.ts";
import { c02 } from "./concepts/c02-british-conquest.ts";
import { c03 } from "./concepts/c03-colonial-economy.ts";
import { c04 } from "./concepts/c04-company-acts.ts";
import { c05 } from "./concepts/c05-crown-acts.ts";
import { c06 } from "./concepts/c06-revolt-of-1857.ts";
import { c07 } from "./concepts/c07-social-reform.ts";
import { c08 } from "./concepts/c08-religious-reform.ts";
import { c09 } from "./concepts/c09-early-congress.ts";
import { c10 } from "./concepts/c10-swadeshi-extremists.ts";
import { c11 } from "./concepts/c11-revolutionaries.ts";
import { c12 } from "./concepts/c12-gandhi-early-satyagrahas.ts";
import { c13 } from "./concepts/c13-non-cooperation.ts";
import { c14 } from "./concepts/c14-civil-disobedience.ts";
import { c15 } from "./concepts/c15-quit-india-ina.ts";
import { c16 } from "./concepts/c16-independence-partition.ts";
import { c17 } from "./concepts/c17-post-independence-india.ts";
import { graph } from "./graph.ts";

export const modernIndia: Chapter = {
  slug: "modern-india",
  title: "Modern India",
  group: "school",
  subject: "history",
  // NCERT Class 12 Themes in Indian History, Part III, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06, c07, c08, c09, c10, c11, c12, c13, c14, c15, c16, c17],
};
