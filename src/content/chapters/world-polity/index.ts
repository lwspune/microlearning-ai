import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-democracy-forms.ts";
import { c02 } from "./concepts/c02-united-nations.ts";
import { c03 } from "./concepts/c03-india-foreign-policy.ts";
import { graph } from "./graph.ts";

export const worldPolity: Chapter = {
  slug: "world-polity",
  title: "Democracy, the UN and Foreign Policy",
  group: "school",
  subject: "polity",
  // NCERT Class 11 Political Theory and Class 12 Contemporary World Politics, for NDA's General Ability Test (PLAN.md "NDA General Ability and Computer Science").
  standard: 12,
  graph,
  concepts: [c01, c02, c03],
};
