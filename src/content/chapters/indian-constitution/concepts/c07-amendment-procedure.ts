import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`In 1967 the Supreme Court ruled that Parliament could not amend the Fundamental Rights. In 1973 a bench of 13 judges, by a majority, ruled that it could. Yet that bench also drew a line no amendment may cross. What line?`,
    reveal: t`The basic structure. In the Kesavananda Bharati case (1973) the Court held that Parliament may amend any part of the Constitution, but not so as to destroy its basic structure: core features such as the supremacy of the Constitution, secularism and federalism.`,
  },
  explanation: {
    intuition: [
      t`To **amend** the Constitution is to change its text formally: to add, vary or repeal a provision.`,
      t`Article 368, the only article in Part XX, gives Parliament this power and sets the procedure.`,
      t`A constitution must be able to change with the times, but not so easily that a passing majority rewrites it.`,
      t`So India's Constitution is called **partly rigid, partly flexible**: some provisions change easily, others need wide agreement.`,
      t`Changes to some provisions on the balance between the Union and the states also need half the states to agree.`,
      t`And the Supreme Court has held that no amendment may destroy the Constitution's **basic structure**.`,
    ],
    figure: F.amendIdea,
    formal: [
      {
        title: "Three ways to change it",
        figure: F.threeWays,
        points: [
          t`**Simple majority** of Parliament: some articles let Parliament change a matter by an ordinary law.`,
          t`Examples: new states (Articles 2 to 4), a state's Legislative Council (Article 169), each House's quorum (Article 100), citizenship (Article 11).`,
          t`Articles 4 and 169, and the Fifth and Sixth Schedules, say a law under them is not deemed an amendment for Article 368.`,
          t`**Special majority** in each House: most of the Constitution, the Fundamental Rights included, is amended this way.`,
          t`**Special majority plus the states**: federal provisions also need ratification by half the state legislatures.`,
        ],
      },
      {
        title: "The special majority",
        figure: F.specialMajority,
        points: [
          t`A **special majority** must be won in each House separately, and it has two parts.`,
          t`Part one: a majority of the House's **total membership**, that is, more than half of all its members.`,
          t`Part two: at least two-thirds of the members **present and voting**.`,
          t`The bill must meet both parts at once.`,
          t`If under three-quarters of the members are present and voting, part one is the harder to meet.`,
          t`An ordinary bill needs only a **simple majority**: more than half of the members present and voting.`,
        ],
      },
      {
        title: "Federal provisions need the states",
        figure: F.federalProvisions,
        points: [
          t`Some provisions shape the balance between the Union and the states, so changing them needs the states too.`,
          t`They include the election of the President, the Union's and states' executive power, and the GST Council (Article 279A).`,
          t`Also the Supreme Court and the High Courts, and the distribution of law-making powers, with the Seventh Schedule's Lists.`,
          t`Also the representation of the states in Parliament, and Article 368 itself.`,
          t`After both Houses pass such a bill, the legislatures of at least half the states must **ratify** (approve) it.`,
          t`Each legislature ratifies by passing a resolution, by a simple majority; the Constitution sets no time limit.`,
        ],
      },
      {
        title: "Steps of an amendment bill",
        figure: F.amendmentBillSteps,
        points: [
          t`The bill can be introduced only in Parliament, in either House, and not in a state legislature.`,
          t`A minister or a private member may introduce it, without the President's prior permission.`,
          t`Each House must pass it separately: if they disagree, no **joint sitting** (both Houses meeting together) can settle it.`,
          t`After any ratification it needs, it goes to the President, who must give assent: the 24th Amendment (1971) made this compulsory.`,
          t`So the President cannot withhold assent or return the bill, as the President may with an ordinary bill.`,
        ],
      },
      {
        title: "From Shankari Prasad to Kesavananda",
        figure: F.amendCases,
        points: [
          t`Shankari Prasad case (1951): Parliament can amend the Fundamental Rights under Article 368.`,
          t`Golak Nath case (1967): Parliament cannot amend the Fundamental Rights.`,
          t`Kesavananda Bharati case (1973): 13 judges overruled Golak Nath, by a majority.`,
          t`It held that Parliament can amend any part, the Fundamental Rights included, but cannot destroy the basic structure.`,
          t`Minerva Mills case (1980): Parliament cannot give itself unlimited power to amend; that limit is part of the basic structure.`,
        ],
      },
      {
        title: "What the basic structure protects",
        figure: F.basicStructure,
        points: [
          t`The **basic structure** is the set of core features that make the Constitution what it is.`,
          t`Features the Supreme Court has named include the supremacy of the Constitution, federalism and secularism.`,
          t`They include **judicial review**: the courts' power to strike down laws that break the Constitution.`,
          t`Free and fair elections are part of it too.`,
          t`A court can strike down an amendment that destroys such a feature, even if it was passed by the right procedure.`,
        ],
      },
    ],
    worked: {
      figure: F.whichProcedure,
      prompt: t`Which procedure does each change need? (a) Changing the Union List in the Seventh Schedule. (b) Changing the right to equality in Article 14. (c) Changing the quorum of the Lok Sabha.`,
      steps: [
        t`(a) The Seventh Schedule's Lists are a federal provision named in Article 368.`,
        t`So (a) needs a special majority in each House, then ratification by at least half the state legislatures.`,
        t`(b) Article 14 is a Fundamental Right, not a federal provision: a special majority in each House is enough.`,
        t`(c) Article 100 lets Parliament fix the quorum by an ordinary law, so a simple majority is enough.`,
      ],
      answer: t`(a) Special majority plus half the states; (b) special majority; (c) simple majority.`,
    },
    visualSpec: t`A flowchart with three lanes: a bill enters Parliament and, by the provision it changes, follows the simple-majority, special-majority or special-majority-plus-states lane to the President.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Thinks the special majority is just two-thirds of the members present and voting.",
      remediation: "The special majority has two parts in each House: a majority of the total membership, and two-thirds of the members present and voting. The bill must meet both.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M2",
      mistake: "Thinks a bill to amend the Constitution goes through Parliament like an ordinary bill: a simple majority, a joint sitting on a deadlock, and a President free to withhold assent.",
      remediation: "An amendment bill needs a special majority in each House separately, with no joint sitting, and the President must give assent. Federal provisions also need half the states.",
      fallback: { kind: "ext", topic: "how Parliament passes an ordinary bill" },
    },
    {
      id: "C07-M3",
      mistake: "Takes the special majority to be two-thirds of the House's total membership.",
      remediation: "Two-thirds is counted on the members present and voting. Of the total membership, the bill needs a majority: more than half.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M4",
      mistake: "Thinks the President may summon a joint sitting when the two Houses disagree on an amendment bill, as for an ordinary bill.",
      remediation: "The joint sitting of Article 108 is for ordinary bills. Each House must pass an amendment bill separately, so a joint sitting cannot settle their disagreement.",
      fallback: { kind: "ext", topic: "how Parliament passes an ordinary bill" },
    },
    {
      id: "C07-M5",
      mistake: "Thinks the President may withhold assent from an amendment bill, or return it, as with an ordinary bill.",
      remediation: "Since the 24th Amendment (1971), Article 368 says the President shall give assent to an amendment bill that has been duly passed.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Thinks every amendment needs ratification by half the state legislatures.",
      remediation: "Only amendments to the federal provisions named in Article 368 need the states. Most amendments need only a special majority in each House.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C07-M7",
      mistake: "Thinks amendments to the Fundamental Rights need ratification by the states, since the rights matter so much.",
      remediation: "The Fundamental Rights are not among the federal provisions Article 368 names. A special majority in each House is enough to amend them.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M8",
      mistake: "Thinks Parliament cannot amend the Fundamental Rights, as the Golak Nath case (1967) held.",
      remediation: "The Kesavananda Bharati case (1973) overruled Golak Nath: Parliament can amend the Fundamental Rights, but not so as to destroy the basic structure.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Thinks Parliament's power to amend has no limit, once the procedure is followed.",
      remediation: "Since the Kesavananda Bharati case (1973), no amendment may destroy the basic structure, and the courts can strike down one that does.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Thinks the states never take part in amending the Constitution: Parliament alone decides.",
      remediation: "Amendments to federal provisions, such as the election of the President or the Seventh Schedule, need ratification by at least half the state legislatures.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 05672679" },
      stem: t`A House of Parliament has 500 members, with no seat vacant. When it votes on a bill to amend the Constitution, 300 members are present and voting. At least how many must vote for the bill for that House to pass it?`,
      verify: { kind: "value", inputs: { T: "500", P: "300" }, params: { q: "count" } },
      options: [
        { key: "A", text: t`$151$`, correct: false, misconceptionId: "C07-M2", value: "151" },
        { key: "B", text: t`$334$`, correct: false, misconceptionId: "C07-M3", value: "334" },
        { key: "C", text: t`$251$`, correct: true, value: "251" },
        { key: "D", text: t`$200$`, correct: false, misconceptionId: "C07-M1", value: "200" },
      ],
      solution: {
        steps: [
          t`Part one: a majority of all 500 members, that is, at least 251.`,
          t`Part two: two-thirds of the 300 present and voting, that is, at least 200.`,
          t`The bill must meet both parts, so it needs at least 251 votes.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 3ea5a076" },
      stem: t`Consider the following statements about a bill to amend the Constitution: (1) If the two Houses disagree on it, the President may summon a joint sitting to settle it. (2) Once it is duly passed, the President cannot withhold assent from it. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "joint_assent" } },
      options: [
        { key: "A", text: t`1 only`, correct: false, misconceptionId: "C07-M2", value: "one_only" },
        { key: "B", text: t`Both 1 and 2`, correct: false, misconceptionId: "C07-M4", value: "both_true" },
        { key: "C", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C07-M5", value: "neither_true" },
        { key: "D", text: t`2 only`, correct: true, value: "two_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is wrong: each House must pass the bill separately, and no joint sitting can settle a disagreement.`,
          t`Statement 2 is correct: since the 24th Amendment (1971), the President must give assent.`,
          t`So only statement 2 is correct.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "authored" },
      stem: t`Under Article 368, which amendments need ratification by the legislatures of at least half the states?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ratify" } },
      options: [
        { key: "A", text: t`None: a special majority in each House of Parliament is always enough.`, correct: false, misconceptionId: "C07-M10", value: "none_ratify" },
        { key: "B", text: t`Those on certain federal provisions, such as how the President is elected.`, correct: true, value: "federal_ratify" },
        { key: "C", text: t`Every amendment, since every change to the Constitution binds the states.`, correct: false, misconceptionId: "C07-M6", value: "every_ratify" },
        { key: "D", text: t`Those on the Fundamental Rights, such as the freedoms in Article 19.`, correct: false, misconceptionId: "C07-M7", value: "rights_ratify" },
      ],
      solution: {
        steps: [
          t`Article 368 names federal provisions, such as the election of the President and the Seventh Schedule.`,
          t`Only amendments to these need ratification by at least half the state legislatures.`,
          t`Other amendments, including those to the Fundamental Rights, need only a special majority in each House.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following is correct about Parliament's power to amend the Constitution, as the Supreme Court has held it since 1973?`,
      verify: { kind: "value", inputs: {  }, params: { q: "power" } },
      options: [
        { key: "A", text: t`It can amend any part, even the Fundamental Rights, but cannot destroy the basic structure.`, correct: true, value: "any_but_basic" },
        { key: "B", text: t`It can amend any part, but only if half the state legislatures ratify each change.`, correct: false, misconceptionId: "C07-M6", value: "any_with_states" },
        { key: "C", text: t`It can amend any part except the Fundamental Rights, which are beyond its reach.`, correct: false, misconceptionId: "C07-M8", value: "not_rights" },
        { key: "D", text: t`It can amend any part in any way, provided each House passes the bill by special majority.`, correct: false, misconceptionId: "C07-M9", value: "no_limit" },
      ],
      solution: {
        steps: [
          t`In the Kesavananda Bharati case (1973), the Supreme Court overruled the Golak Nath case (1967).`,
          t`Parliament can amend any part, including the Fundamental Rights, but cannot destroy the basic structure.`,
          t`A special majority does not lift that limit, and most amendments need no state ratification.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "authored" },
      stem: t`A bill to amend the Constitution changes the representation of the states in Parliament. Each House has passed it by the special majority. What happens next?`,
      verify: { kind: "value", inputs: {  }, params: { q: "next_federal" } },
      options: [
        { key: "A", text: t`It goes straight to the President, who may withhold assent; the states take no part.`, correct: false, misconceptionId: "C07-M2", value: "no_states_may" },
        { key: "B", text: t`At least half the state legislatures must ratify it; then the President may withhold assent.`, correct: false, misconceptionId: "C07-M5", value: "ratify_may" },
        { key: "C", text: t`It goes straight to the President, who must give assent; the states take no part.`, correct: false, misconceptionId: "C07-M10", value: "no_states_must" },
        { key: "D", text: t`At least half the state legislatures must ratify it; then the President must give assent.`, correct: true, value: "ratify_must" },
      ],
      solution: {
        steps: [
          t`The representation of the states in Parliament is a federal provision named in Article 368.`,
          t`So after each House passes the bill, at least half the state legislatures must ratify it.`,
          t`Then it goes to the President, who must give assent.`,
        ],
      },
    },
    {
      id: "C07-Q6",
      source: { kind: "authored" },
      stem: t`A bill amending Article 19, one of the Fundamental Rights, has been passed by each House of Parliament by the special majority. What happens next?`,
      verify: { kind: "value", inputs: {  }, params: { q: "next_rights" } },
      options: [
        { key: "A", text: t`It goes to the President for assent; no state needs to ratify it.`, correct: true, value: "president_must" },
        { key: "B", text: t`It must first be approved at a joint sitting of both Houses.`, correct: false, misconceptionId: "C07-M4", value: "joint_sitting" },
        { key: "C", text: t`It goes first to the state legislatures, at least half of which must ratify it.`, correct: false, misconceptionId: "C07-M7", value: "states_first" },
        { key: "D", text: t`It is void, since Parliament has no power to amend the Fundamental Rights.`, correct: false, misconceptionId: "C07-M8", value: "void_rights" },
      ],
      solution: {
        steps: [
          t`Article 19 is a Fundamental Right, not a federal provision, so no state needs to ratify the bill.`,
          t`Parliament can amend the Fundamental Rights, though not so as to destroy the basic structure.`,
          t`The bill then goes to the President for assent; no joint sitting is involved.`,
        ],
      },
    },
  ],
};
