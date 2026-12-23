import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-president.ts";
import { c02 } from "./concepts/c02-vice-president.ts";
import { c03 } from "./concepts/c03-prime-minister-council.ts";
import { c04 } from "./concepts/c04-parliament-houses.ts";
import { c05 } from "./concepts/c05-law-making.ts";
import { c06 } from "./concepts/c06-parliamentary-control.ts";
import { c07 } from "./concepts/c07-supreme-court-high-courts.ts";
import { c08 } from "./concepts/c08-constitutional-bodies.ts";
import { c09 } from "./concepts/c09-state-government.ts";
import { graph } from "./graph.ts";

export const unionAndStateGovernment: Chapter = {
  slug: "union-and-state-government",
  title: "Union and State Government",
  group: "school",
  subject: "polity",
  // NCERT Class 11 Indian Constitution at Work, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 11,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06, c07, c08, c09],
};
