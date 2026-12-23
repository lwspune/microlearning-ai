import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Union and State Government prerequisite graph (NCERT Class 11 "Indian Constitution at Work", for NDA's General
 * Ability Test): the President and Vice-President, the Prime Minister and Council of Ministers, the two Houses, law
 * making and Parliament's control of the executive, the courts, the constitutional bodies, and the states.
 * Edges are hard prerequisites, transitively reduced.
 * `sources`: PYQ Vault's NDA Polity subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/government-structure-parliament-judiciary-and-constitutional-bodies#${sub}`;
const F = (sub: string) => `nda/fundamental-rights-dpsp-and-local-governance#${sub}`;

export const graph: GraphNode[] = [
  // Executive
  {
    id: "C01", slug: "president", title: "The President", group: "Executive", tier: "core",
    oneLiner: t`The President is elected by an electoral college of elected MPs and MLAs, acts on the Council of Ministers' advice, issues ordinances (Article 123), grants pardons (Article 72) and is impeached under Article 61`,
    prereqs: [], ext: ["Parts, schedules and key articles (The Indian Constitution)"], sources: [G("Constitutional Bodies and Offices")],
  },
  {
    id: "C02", slug: "vice-president", title: "The Vice-President", group: "Executive", tier: "core",
    oneLiner: t`The Vice-President is elected by the members of both Houses, chairs the Rajya Sabha, and is removed by a Rajya Sabha resolution that the Lok Sabha agrees to`,
    prereqs: ["C01"], ext: [], sources: [G("Constitutional Bodies and Offices")],
  },
  {
    id: "C03", slug: "prime-minister-council", title: "Prime Minister and Council of Ministers", group: "Executive", tier: "core",
    oneLiner: t`The President appoints the Prime Minister and, on the PM's advice, the ministers; the Council is collectively responsible to the Lok Sabha, and a non-member may be a minister for six months`,
    prereqs: ["C01"], ext: [], sources: [G("Constitutional Bodies and Offices")],
  },
  // Parliament
  {
    id: "C04", slug: "parliament-houses", title: "Lok Sabha and Rajya Sabha", group: "Parliament", tier: "core",
    oneLiner: t`Parliament is the President, the Lok Sabha (directly elected, seats by population) and the Rajya Sabha (elected by MLAs, 12 nominated, never dissolved); quorum is a tenth of each House`,
    prereqs: [], ext: [], sources: [G("Parliament — Composition, Procedures and Powers")],
  },
  {
    id: "C05", slug: "law-making", title: "How a bill becomes law", group: "Parliament", tier: "core",
    oneLiner: t`An ordinary bill needs both Houses, a deadlock going to a joint sitting decided by simple majority; a money bill starts in the Lok Sabha and the Rajya Sabha can only delay it 14 days`,
    prereqs: ["C04"], ext: [], sources: [G("Parliament — Composition, Procedures and Powers")],
  },
  {
    id: "C06", slug: "parliamentary-control", title: "Parliament's control over the executive", group: "Parliament", tier: "core",
    oneLiner: t`Questions, motions and committees hold the government to account: a no-confidence motion needs 50 members to be admitted, the Public Accounts Committee examines spending, the Estimates Committee is Lok Sabha only`,
    prereqs: ["C03", "C05"], ext: [], sources: [G("Parliament — Composition, Procedures and Powers")],
  },
  // Courts and bodies
  {
    id: "C07", slug: "supreme-court-high-courts", title: "Supreme Court and High Courts", group: "Courts and bodies", tier: "core",
    oneLiner: t`The President appoints the judges; Parliament fixes the Supreme Court's size; it is a court of record (Article 129), reviews its own judgements (Article 137) and advises the President (Article 143)`,
    prereqs: [], ext: [], sources: [G("Judiciary — Supreme Court and High Courts")],
  },
  {
    id: "C08", slug: "constitutional-bodies", title: "Constitutional and statutory bodies", group: "Courts and bodies", tier: "core",
    oneLiner: t`The Election Commission, CAG, Attorney General, UPSC and Finance Commission are set up by the Constitution; the NHRC, CVC and Lokpal by Acts of Parliament; NITI Aayog by neither`,
    prereqs: [], ext: [], sources: [G("Constitutional Bodies and Offices"), G("Government Departments and Schemes")],
  },
  // States
  {
    id: "C09", slug: "state-government", title: "Governor, Chief Minister and state legislature", group: "States", tier: "core",
    oneLiner: t`The President appoints a state's Governor, who may reserve a bill for the President (Article 200); the Chief Minister leads the state ministry; six states also have a Legislative Council`,
    prereqs: ["C04"], ext: [], sources: [G("Parliament — Composition, Procedures and Powers"), F("Electoral Systems")],
  },
];
