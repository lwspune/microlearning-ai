import type { Chapter } from "../../types.ts";
import { c01 } from "./concepts/c01-oop-concepts.ts";
import { c02 } from "./concepts/c02-cpp-basics.ts";
import { c03 } from "./concepts/c03-classes-objects.ts";
import { c04 } from "./concepts/c04-functions-pointers.ts";
import { c05 } from "./concepts/c05-constructors-destructors.ts";
import { c06 } from "./concepts/c06-inheritance.ts";
import { c07 } from "./concepts/c07-polymorphism-operator-overloading.ts";
import { c08 } from "./concepts/c08-files-streams.ts";
import { graph } from "./graph.ts";

export const cProgramming: Chapter = {
  slug: "c-programming",
  title: "C++ Programming",
  group: "school",
  subject: "computer-science",
  // MSBSHSE Std XII Computer Science syllabus, taught from Balagurusamy's Object-Oriented Programming with C++ (no MH textbook on disk; owner, 2026-12-24: "use the standard references"). PLAN.md "NDA General Ability and Computer Science", wave 5.
  standard: 12,
  graph,
  concepts: [c01, c02, c03, c04, c05, c06, c07, c08],
};
