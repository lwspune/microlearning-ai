import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Rights, Directive Principles and Local Government prerequisite graph (NCERT Class 11 "Indian Constitution at
 * Work", for NDA's General Ability Test): Fundamental Rights and the writs that enforce them, Directive Principles,
 * Fundamental Duties, elections, and Panchayati Raj.
 * Edges are hard prerequisites, transitively reduced.
 * `sources`: PYQ Vault's NDA Polity subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const F = (sub: string) => `nda/fundamental-rights-dpsp-and-local-governance#${sub}`;

export const graph: GraphNode[] = [
  // Rights
  {
    id: "C01", slug: "fundamental-rights", title: "Fundamental Rights", group: "Rights", tier: "core",
    oneLiner: t`Part III's six Fundamental Rights (Articles 14 to 32) bind the State and are enforceable in court: equality, freedom, against exploitation, religion, culture and education, and constitutional remedies`,
    prereqs: [], ext: [], sources: [F("Fundamental Rights, DPSP and Duties")],
  },
  {
    id: "C02", slug: "writs", title: "Writs and constitutional remedies", group: "Rights", tier: "core",
    oneLiner: t`Under Article 32 the Supreme Court, and under Article 226 the High Courts, issue five writs: habeas corpus, mandamus, prohibition, certiorari and quo warranto`,
    prereqs: ["C01"], ext: [], sources: [F("Fundamental Rights, DPSP and Duties")],
  },
  {
    id: "C03", slug: "directive-principles", title: "Directive Principles of State Policy", group: "Rights", tier: "core",
    oneLiner: t`Part IV's Directive Principles (Articles 36 to 51) guide the State's laws but no court enforces them: equal pay, village panchayats, a uniform civil code, care of weaker sections, international peace`,
    prereqs: ["C01"], ext: [], sources: [F("Fundamental Rights, DPSP and Duties"), F("Electoral Systems")],
  },
  {
    id: "C04", slug: "fundamental-duties", title: "Fundamental Duties", group: "Rights", tier: "core",
    oneLiner: t`The 42nd Amendment (1976) added ten Fundamental Duties in Part IVA, Article 51A, on the Swaran Singh Committee's advice; the 86th Amendment (2002) added an eleventh, schooling children aged 6 to 14`,
    prereqs: ["C01"], ext: [], sources: [F("Fundamental Rights, DPSP and Duties")],
  },
  // Elections and local government
  {
    id: "C05", slug: "elections", title: "Elections and electoral systems", group: "Elections and local government", tier: "core",
    oneLiner: t`Lok Sabha and Assembly seats go to whoever gets the most votes (first past the post); the President, Vice-President, Rajya Sabha and Legislative Councils are elected by proportional representation with a single transferable vote`,
    prereqs: [], ext: [], sources: [F("Electoral Systems")],
  },
  {
    id: "C06", slug: "panchayati-raj", title: "Panchayati Raj and local government", group: "Elections and local government", tier: "core",
    oneLiner: t`After the Balwantrai Mehta and other committees, the 73rd and 74th Amendments (1992) gave panchayats and municipalities constitutional status; Article 243G and the Eleventh Schedule list panchayats' 29 subjects`,
    prereqs: ["C03"], ext: [], sources: [F("Local Self-Government and Panchayati Raj")],
  },
];
