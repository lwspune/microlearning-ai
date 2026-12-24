import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`The Preamble stands first in the Constitution, before Article 1. Yet the Constituent Assembly debated and passed it after the articles. Why leave the opening for last?`,
    reveal: t`The Preamble sums up the aims of the whole Constitution. So the Assembly took it up once the articles were settled, to make sure it matched them.`,
  },
  explanation: {
    intuition: [
      t`The **Preamble** is the short opening passage of the Constitution, before Article 1.`,
      t`It says who gives the Constitution: “We, the people of India”.`,
      t`It says what kind of state India is: sovereign, socialist, secular, democratic, a republic.`,
      t`It names four aims for all citizens: justice, liberty, equality and fraternity.`,
      t`The articles that follow work out these aims in detail, so the Preamble is a key to reading them.`,
      t`So far its words have been changed once, in 1976, when three words were added.`,
    ],
    figure: F.preambleIdea,
    formal: [
      {
        title: "The text, in order",
        figure: F.preambleOrder,
        points: [
          t`It opens: “We, the people of India, having solemnly resolved to constitute India into a…”`,
          t`“…sovereign socialist secular democratic republic”: these five words describe the Indian state.`,
          t`It resolves to secure to all its citizens justice, liberty and equality.`,
          t`It resolves to promote among them all **fraternity**: a sense of brotherhood among citizens.`,
          t`It ends: “in our Constituent Assembly this twenty-sixth day of November, 1949, do hereby adopt, enact and give to ourselves this Constitution.”`,
        ],
      },
      {
        title: "The four ideals",
        figure: F.fourIdeals,
        points: [
          t`**Justice**: social, economic and political.`,
          t`**Liberty** of thought, expression, belief, faith and worship: five freedoms.`,
          t`**Equality** of status and of opportunity.`,
          t`**Fraternity**, assuring the dignity of the individual and the unity and integrity of the Nation.`,
          t`The ideals of liberty, equality and fraternity came to India from France.`,
        ],
      },
      {
        title: "Who gives the Constitution",
        figure: F.peopleGiveConstitution,
        points: [
          t`“We, the people of India” makes the people the source of the Constitution's authority.`,
          t`The Constituent Assembly adopted it on their behalf: “in our Constituent Assembly”.`,
          t`So the people give the Constitution to themselves; no king or foreign parliament gives it.`,
          t`Parliament, the President and the courts all get their powers from this Constitution.`,
          t`The Preamble was based on the **Objectives Resolution**, the statement of aims that Nehru moved in 1946.`,
        ],
      },
      {
        title: "Five words for the state",
        figure: F.fiveWords,
        points: [
          t`**Sovereign**: India decides its own internal and external affairs; no outside power is above it.`,
          t`**Socialist**: the State works to reduce inequality, in a mixed economy of public and private sectors.`,
          t`**Secular**: the State has no religion of its own and treats all religions equally.`,
          t`**Democratic**: the people elect those who govern them.`,
          t`**Republic**: the head of state, the President, is elected for a fixed term, not born to the post.`,
          t`Britain is democratic but not a republic: its monarch, the head of state, inherits the throne.`,
        ],
      },
      {
        title: "The 42nd Amendment (1976)",
        figure: F.amendment42Preamble,
        points: [
          t`An **amendment** is a formal change to the Constitution's text, made under Article 368.`,
          t`The Preamble of 1949 called India a “sovereign democratic republic”.`,
          t`The 42nd Amendment (1976) added “socialist” and “secular” to that phrase.`,
          t`It also added “integrity”, so the Preamble now speaks of “the unity and integrity of the Nation”.`,
          t`So far, this is the only amendment made to the Preamble.`,
          t`The 44th Amendment (1978) undid many of the 42nd's changes, but kept these three words.`,
        ],
      },
      {
        title: "Part of the Constitution",
        figure: F.preambleCases,
        points: [
          t`In the Berubari case (1960), the Supreme Court said the Preamble was not a part of the Constitution.`,
          t`In the Kesavananda Bharati case (1973) it held the Preamble a part of the Constitution; the LIC of India case (1995) said so again.`,
          t`So Parliament can amend the Preamble, but not its **basic structure**: the core features no amendment may destroy.`,
          t`The Preamble is **non-justiciable**: a court cannot enforce it on its own.`,
          t`Courts use it to read the articles when their meaning is unclear.`,
          t`Its ideals work through the articles, such as the Fundamental Rights, which courts do enforce.`,
        ],
      },
    ],
    worked: {
      figure: F.preambleWorked,
      prompt: t`Split the Preamble into four parts: who gives the Constitution, what kind of state India is, what it aims at, and when it was adopted.`,
      steps: [
        t`Who gives it: “We, the people of India”, acting through “our Constituent Assembly”.`,
        t`What kind of state: a sovereign socialist secular democratic republic.`,
        t`What it aims at: justice, liberty, equality and fraternity for all citizens.`,
        t`When it was adopted: “this twenty-sixth day of November, 1949”.`,
      ],
      answer: t`Source: the people. Nature: sovereign, socialist, secular, democratic republic. Aims: justice, liberty, equality, fraternity. Adopted: 26 November 1949.`,
    },
    visualSpec: t`The Preamble's text with its four parts in four colours; tapping a word shows its meaning, and tapping “socialist”, “secular” or “integrity” shows the 1976 change.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Mixes up the 42nd Amendment (1976) with the 44th (1978), which undid many of the 42nd's changes.",
      remediation: "The 42nd Amendment (1976) added “socialist”, “secular” and “integrity” to the Preamble. The 44th (1978) undid other changes of the 42nd but kept these words.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks the Preamble reads today as it was adopted in 1949, “socialist” and “secular” included.",
      remediation: "The 1949 Preamble called India a “sovereign democratic republic”. The 42nd Amendment (1976) added “socialist”, “secular” and “integrity”.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks the Preamble cannot be amended at all.",
      remediation: "Parliament can amend the Preamble, though not its basic structure, as the Kesavananda Bharati case (1973) held. The 42nd Amendment (1976) did amend it.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks Parliament holds supreme authority in India, as in Britain.",
      remediation: "The Preamble places the source of authority in the people of India. Parliament gets its powers from the Constitution, and courts can strike down its laws that break the Constitution.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks the President, as head of state, is the source of the Constitution's authority.",
      remediation: "The President is elected under the Constitution and gets every power from it. The Preamble places the source of authority in the people.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Thinks the Constituent Assembly is the source of the Constitution's authority, because it adopted the text.",
      remediation: "The Assembly acted for the people: “We, the people of India, in our Constituent Assembly… give to ourselves this Constitution”. The authority is the people's.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M7",
      mistake: "Thinks the Preamble is not a part of the Constitution, the view of the Berubari case (1960).",
      remediation: "The Supreme Court changed that view in the Kesavananda Bharati case (1973): the Preamble is a part of the Constitution, and courts use it to read the articles.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Thinks a court can enforce the Preamble on its own, like a Fundamental Right.",
      remediation: "The Preamble is non-justiciable: no court can enforce it on its own. Courts use it to read the articles; what they enforce are articles such as the Fundamental Rights.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Thinks “secular” means the State bans religion from public life.",
      remediation: "In India, “secular” means the State has no religion of its own and treats all religions equally. People are free to practise their faith.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks “socialist” means the State owns all land and industry, as in the Soviet Union.",
      remediation: "India's socialism works in a mixed economy: public and private sectors both exist, and the State works to reduce inequality.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2018 Sep 02804a78" },
      stem: t`Was the word “socialist” in the Preamble as the Constituent Assembly adopted it in 1949?`,
      verify: { kind: "value", inputs: {  }, params: { q: "socialist" } },
      options: [
        { key: "A", text: t`Yes: it was there from the start, with “secular”.`, correct: false, misconceptionId: "C03-M2", value: "yes_from_start" },
        { key: "B", text: t`Yes: the Preamble cannot be amended.`, correct: false, misconceptionId: "C03-M3", value: "yes_unamendable" },
        { key: "C", text: t`No: the 42nd Amendment (1976) inserted it.`, correct: true, value: "no_42nd" },
        { key: "D", text: t`No: the 44th Amendment (1978) inserted it.`, correct: false, misconceptionId: "C03-M1", value: "no_44th" },
      ],
      solution: {
        steps: [
          t`As adopted in 1949, the Preamble called India a “sovereign democratic republic”.`,
          t`The 42nd Amendment (1976) inserted “socialist” and “secular”; the 44th (1978) did not touch these words.`,
          t`So the Preamble can be amended, and “socialist” came in 1976.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice bd8d208e" },
      stem: t`According to the Preamble, the Constitution of India draws its authority from`,
      verify: { kind: "value", inputs: {  }, params: { q: "authority" } },
      options: [
        { key: "A", text: t`the President`, correct: false, misconceptionId: "C03-M5", value: "president_src" },
        { key: "B", text: t`the Constituent Assembly`, correct: false, misconceptionId: "C03-M6", value: "assembly_src" },
        { key: "C", text: t`the people of India`, correct: true, value: "the_people" },
        { key: "D", text: t`Parliament`, correct: false, misconceptionId: "C03-M4", value: "parliament_src" },
      ],
      solution: {
        steps: [
          t`The Preamble opens “We, the people of India” and ends “give to ourselves this Constitution”.`,
          t`The Constituent Assembly adopted it on the people's behalf.`,
          t`Parliament and the President get their powers from the Constitution, so the authority is the people's.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2021 Apr 4b1a1ae4" },
      stem: t`Which one of the following statements about the Preamble is **not** correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "not_correct" } },
      options: [
        { key: "A", text: t`“Socialist” and “secular” were not in it as adopted in 1949.`, correct: false, misconceptionId: "C03-M2", value: "added_1976" },
        { key: "B", text: t`It is a part of the Constitution.`, correct: false, misconceptionId: "C03-M7", value: "part_of_const" },
        { key: "C", text: t`Parliament can amend it, but not its basic structure.`, correct: false, misconceptionId: "C03-M3", value: "amendable_not_basic" },
        { key: "D", text: t`It can be enforced in a court of law on its own.`, correct: true, value: "enforceable" },
      ],
      solution: {
        steps: [
          t`The Preamble is non-justiciable: no court can enforce it on its own, so that statement is not correct.`,
          t`The other three are true: the 42nd Amendment (1976) added “socialist” and “secular”.`,
          t`The Kesavananda Bharati case (1973) held it a part of the Constitution, amendable but not in its basic structure.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`A citizen asks a High Court to strike down a law made by Parliament. Her only ground is that the law goes against the Preamble's promise of “equality of status”; she names no article. What can the court do?`,
      verify: { kind: "value", inputs: {  }, params: { q: "court" } },
      options: [
        { key: "A", text: t`It must ignore the Preamble, since it is not a part of the Constitution.`, correct: false, misconceptionId: "C03-M7", value: "ignore_it" },
        { key: "B", text: t`It can strike the law down only if Parliament first agrees that the law breaks the Preamble.`, correct: false, misconceptionId: "C03-M4", value: "cannot_question" },
        { key: "C", text: t`It cannot enforce the Preamble alone, but can use it to read the articles.`, correct: true, value: "interpret_only" },
        { key: "D", text: t`It can strike the law down, since the Preamble is enforceable on its own.`, correct: false, misconceptionId: "C03-M8", value: "strike_down" },
      ],
      solution: {
        steps: [
          t`The Preamble is non-justiciable, so a law cannot be struck down for going against it alone.`,
          t`It is still a part of the Constitution, and courts use it to read the articles.`,
          t`Courts can strike down a law of Parliament that breaks a Fundamental Right; the Preamble only guides how they read the articles.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following words of the Preamble is correctly matched with its meaning?`,
      verify: { kind: "value", inputs: {  }, params: { q: "meaning" } },
      options: [
        { key: "A", text: t`Republic: the head of state is elected, not hereditary`, correct: true, value: "republic_elected" },
        { key: "B", text: t`Sovereign: Parliament holds supreme power over the people`, correct: false, misconceptionId: "C03-M4", value: "sovereign_parliament" },
        { key: "C", text: t`Secular: the State bans religion from public life`, correct: false, misconceptionId: "C03-M9", value: "secular_bans" },
        { key: "D", text: t`Socialist: the State owns all land and industry`, correct: false, misconceptionId: "C03-M10", value: "socialist_owns" },
      ],
      solution: {
        steps: [
          t`A republic has an elected head of state: India's President is elected for a fixed term.`,
          t`Sovereign means no outside power is above India; authority comes from the people, not Parliament.`,
          t`Secular means the State treats all religions equally; socialist means reducing inequality in a mixed economy.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Preamble is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "correct" } },
      options: [
        { key: "A", text: t`It promises liberty of thought, expression, belief, faith and worship.`, correct: true, value: "five_liberties" },
        { key: "B", text: t`The 44th Amendment (1978) added “socialist” and “secular” to it.`, correct: false, misconceptionId: "C03-M1", value: "amended_44th" },
        { key: "C", text: t`Its words today are exactly the words adopted in 1949.`, correct: false, misconceptionId: "C03-M2", value: "unchanged_1949" },
        { key: "D", text: t`A law that goes against it can be struck down on that ground alone.`, correct: false, misconceptionId: "C03-M8", value: "court_strikes" },
      ],
      solution: {
        steps: [
          t`The Preamble secures liberty of thought, expression, belief, faith and worship to all citizens.`,
          t`Its words have changed: the 42nd Amendment (1976), not the 44th, added “socialist” and “secular”.`,
          t`It is non-justiciable, so a law is not struck down for going against it alone.`,
        ],
      },
    },
  ],
};
