import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-fundamental-rights.ts";
import { c02 } from "./concepts/c02-writs.ts";
import { c03 } from "./concepts/c03-directive-principles.ts";
import { c04 } from "./concepts/c04-fundamental-duties.ts";
import { c05 } from "./concepts/c05-elections.ts";
import { c06 } from "./concepts/c06-panchayati-raj.ts";
import { graph } from "./graph.ts";

export const rightsAndLocalGovernment: Chapter = {
  slug: "rights-and-local-government",
  title: "Rights, Directive Principles and Local Government",
  group: "school",
  subject: "polity",
  // NCERT Class 11 Indian Constitution at Work, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06],
};
