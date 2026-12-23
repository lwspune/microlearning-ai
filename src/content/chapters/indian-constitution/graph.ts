import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * The Indian Constitution prerequisite graph (NCERT Class 11 "Indian Constitution at Work", for NDA's General Ability
 * Test): how it was made and what it borrowed, the Preamble, its parts and schedules, the federal scheme, emergencies,
 * and how it is amended.
 * Edges are hard prerequisites, transitively reduced.
 * `sources`: PYQ Vault's NDA Polity subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const S = (sub: string) => `nda/indian-constitution-making-foundation-and-amendments#${sub}`;
const G = (sub: string) => `nda/government-structure-parliament-judiciary-and-constitutional-bodies#${sub}`;

export const graph: GraphNode[] = [
  // Making
  {
    id: "C01", slug: "constituent-assembly", title: "Making of the Constitution", group: "Making", tier: "core",
    oneLiner: t`A Constituent Assembly framed the Constitution from 1946 to 1949: Nehru moved the Objectives Resolution, Ambedkar chaired the Drafting Committee; adopted 26 November 1949, in force 26 January 1950`,
    prereqs: [], ext: [], sources: [S("Making of Constitution and Constitutional History")],
  },
  {
    id: "C02", slug: "borrowed-features", title: "Where the Constitution's ideas came from", group: "Making", tier: "core",
    oneLiner: t`Parliamentary government and the rule of law came from Britain, Fundamental Rights and judicial review from the USA, Directive Principles from Ireland, and the federal scheme largely from the Government of India Act, 1935`,
    prereqs: ["C01"], ext: [], sources: [S("Making of Constitution and Constitutional History")],
  },
  {
    id: "C03", slug: "preamble", title: "The Preamble", group: "Making", tier: "core",
    oneLiner: t`The Preamble declares India a sovereign, socialist, secular, democratic republic whose authority comes from its people; the 42nd Amendment (1976) added "socialist", "secular" and "integrity"`,
    prereqs: ["C01"], ext: [], sources: [S("Features, Parts and Schedules of Constitution")],
  },
  // Structure
  {
    id: "C04", slug: "parts-schedules", title: "Parts, schedules and key articles", group: "Structure", tier: "core",
    oneLiner: t`The Constitution is grouped into Parts and Schedules: Part III rights, Part IV directives, the Seventh Schedule's three lists, the Tenth Schedule's anti-defection law, Article 343's Hindi in Devanagari`,
    prereqs: ["C01"], ext: [], sources: [S("Features, Parts and Schedules of Constitution")],
  },
  {
    id: "C05", slug: "federal-structure", title: "Union, states and the three lists", group: "Structure", tier: "core",
    oneLiner: t`Article 1 makes India a Union of States; the Union, State and Concurrent Lists divide law-making; a Finance Commission (Article 280) shares taxes and Union Territories are run by the President's administrators`,
    prereqs: ["C04"], ext: [], sources: [S("Federal Structure — States, UTs and Finance")],
  },
  {
    id: "C06", slug: "emergency-provisions", title: "Emergency provisions", group: "Structure", tier: "core",
    oneLiner: t`Article 352 is a national emergency (on the Cabinet's written advice, approved by Parliament within a month), Article 356 President's rule in a state, Article 360 a financial emergency`,
    prereqs: ["C05"], ext: [], sources: [S("Features, Parts and Schedules of Constitution"), G("Constitutional Bodies and Offices")],
  },
  // Amendment
  {
    id: "C07", slug: "amendment-procedure", title: "Amending the Constitution", group: "Amendment", tier: "core",
    oneLiner: t`Under Article 368 an amendment bill must pass each House separately by a special majority, and changes to the federal scheme also need half the state legislatures; there is no joint sitting for it`,
    prereqs: ["C04"], ext: [], sources: [S("Constitutional Amendments")],
  },
  {
    id: "C08", slug: "landmark-amendments", title: "Landmark amendments", group: "Amendment", tier: "core",
    oneLiner: t`The 1st (1951), 42nd (1976: duties, "socialist"), 44th (1978: property no longer a Fundamental Right), 52nd (1985: anti-defection), 73rd and 74th (1992: local bodies) and 101st (2016: GST) Amendments`,
    prereqs: ["C07"], ext: [], sources: [S("Constitutional Amendments")],
  },
];
