import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`In some Swiss cantons, voters still gather once a year in an open-air square and decide laws by raising their hands. Indian voters elect MPs to make laws for them instead. Are both democracies?`,
    reveal: t`Yes. The Swiss open-air assembly, the Landsgemeinde, is direct democracy: citizens make the laws themselves. India is a representative democracy: citizens elect representatives who make the laws.`,
  },
  explanation: {
    intuition: [
      t`**Democracy** is rule by the people: citizens choose their rulers and can change them at elections.`,
      t`Abraham Lincoln called it government of the people, by the people, for the people.`,
      t`In a **monarchy**, one ruler, a king, queen or emperor, usually inherits the office and holds it for life.`,
      t`A **republic** is a state whose head of state is elected, not born to the office.`,
      t`Democracy is about who holds power; republic is about how the head of state is chosen.`,
      t`So the United Kingdom, with an elected government and a hereditary monarch, is a democracy but not a republic.`,
    ],
    figure: F.democracyRepublic,
    formal: [
      {
        title: "Direct and representative democracy",
        figure: F.directRepresentative,
        points: [
          t`In a **direct democracy**, citizens meet and decide laws themselves, as in ancient Athens.`,
          t`Some Swiss cantons still hold a **Landsgemeinde**: an open-air assembly where voters decide by a show of hands.`,
          t`In a **representative** (indirect) democracy, citizens elect representatives who make the laws for them.`,
          t`India is a representative democracy: electing an MP chooses a representative; it is not direct democracy.`,
          t`India's **Gram Sabha**, all the voters of a village meeting together, is direct democracy at work.`,
          t`The vote for every adult citizen, **universal adult franchise**, is taught in Elections and electoral systems.`,
        ],
      },
      {
        title: "Devices of direct democracy",
        figure: F.directDevices,
        points: [
          t`A **referendum** is a direct vote of the people on a law or a change in the constitution.`,
          t`An **initiative** lets a set number of voters propose a law or a constitutional change, which then goes to a vote.`,
          t`A **recall** lets voters remove an elected representative before the term ends.`,
          t`A **plebiscite** is a vote of the people on one big question, such as which country a region joins.`,
          t`India's Constitution has no recall for MPs or MLAs: voters can remove them only at the next election.`,
          t`A few states, such as Madhya Pradesh, allow a recall of some local body heads, but none of this applies to MPs.`,
        ],
      },
      {
        title: "Forms of government",
        figure: F.governmentForms,
        points: [
          t`Plato and then Aristotle classified governments; Aristotle sorted them by whether one, a few or many rule.`,
          t`In an **absolute monarchy** the monarch holds full power, as the King of Saudi Arabia does.`,
          t`In a **constitutional monarchy**, as in the UK and Japan, the monarch reigns but an elected government rules.`,
          t`**Aristocracy** is rule by a few nobles; **oligarchy** is rule by a few rich or powerful people.`,
          t`**Theocracy** is rule by religious leaders; a **dictatorship** is rule by one person or party, unchecked by free elections.`,
          t`A **republic** has an elected head of state: India and the USA are republics; the UK and Japan are not.`,
        ],
      },
      {
        title: "The parliamentary system",
        figure: F.parliamentarySystem,
        points: [
          t`In a **parliamentary system**, as in the UK and India, the executive comes from the legislature and answers to it.`,
          t`The **head of state** (India's President, the British monarch) is the **nominal executive**: power is used in their name.`,
          t`The **real executive** is the Prime Minister and the Council of Ministers; Article 74 has the President act on their advice.`,
          t`India's ministers must be members of Parliament, or become members within six months (Article 75(5)).`,
          t`**Collective responsibility**: the Council of Ministers answers to the Lok Sabha as one body (Article 75(3)).`,
          t`If the Lok Sabha passes a **no-confidence motion**, the whole Council of Ministers must resign.`,
        ],
      },
      {
        title: "The presidential system",
        figure: F.presidentialSystem,
        points: [
          t`In a **presidential system**, as in the USA, the President is both head of state and the real executive.`,
          t`The US President is elected for a fixed four-year term, separately from Congress, the US legislature.`,
          t`Members of the President's cabinet may not be members of Congress at the same time.`,
          t`The President does not answer to Congress: there is no no-confidence motion.`,
          t`Congress can remove the President from office only by **impeachment** and conviction, for serious wrongdoing.`,
          t`France is **semi-presidential**: an elected President shares power with a Prime Minister who answers to parliament.`,
        ],
      },
      {
        title: "Unitary and federal states",
        figure: F.unitaryFederal,
        points: [
          t`In a **unitary** state, one central government holds power and, in law, can give some to regions and take it back: the UK, France.`,
          t`In a **federal** state, the constitution divides power between a national government and the states: the USA.`,
          t`Article 1 calls India a Union of States. Its federal system has a strong Centre, often called a **unitary bias**.`,
          t`How India divides power is taught in Union, states and the three lists (The Indian Constitution).`,
        ],
      },
      {
        title: "Thinkers behind democracy",
        figure: F.democracyThinkers,
        points: [
          t`**Montesquieu**, The Spirit of the Laws (1748): law-making, executing and judging must be in separate hands.`,
          t`**Rousseau**, The Social Contract (1762): the **general will** of the people; sovereignty belongs to the people.`,
          t`**John Locke**: people have **natural rights** to life, liberty and property; government rests on their consent.`,
          t`**Thomas Jefferson** drafted the US Declaration of Independence (1776): life, liberty and the pursuit of happiness.`,
          t`**Abraham Lincoln**, Gettysburg Address (1863): government of the people, by the people, for the people.`,
        ],
      },
      {
        title: "Checks and balances",
        figure: F.checksBalances,
        points: [
          t`**Separation of powers** keeps the legislature, executive and judiciary apart, so no one organ holds all power.`,
          t`**Checks and balances** let each organ limit the others.`,
          t`In the USA, the President can veto bills, Congress can override a veto, and the courts can strike down laws.`,
          t`India's parliamentary system joins the executive to the legislature, but checks remain.`,
          t`**Judicial review**: India's courts can strike down laws and government actions that break the Constitution.`,
          t`Parliament can remove the President by **impeachment** (Article 61); the Lok Sabha can bring down the ministers by a no-confidence motion.`,
        ],
      },
    ],
    worked: {
      prompt: t`Classify each country by two questions: is its head of state hereditary or elected, and does its executive answer to the legislature? (a) the United Kingdom; (b) the USA; (c) India.`,
      steps: [
        t`(a) The UK's monarch inherits the throne, so it is a monarchy, not a republic. An elected government rules, so the monarchy is constitutional.`,
        t`(a) The UK's Prime Minister and ministers sit in Parliament and answer to the House of Commons: a parliamentary system.`,
        t`(b) The US President is elected for a fixed term and does not answer to Congress: a republic with a presidential system.`,
        t`(c) India's President is elected, indirectly, and the Council of Ministers answers to the Lok Sabha: a republic with a parliamentary system.`,
        t`The executive in the two systems: $$\begin{array}{l|l} \text{Parliamentary} & \text{Presidential} \\ \hline \text{from the legislature} & \text{kept separate} \\ \text{answers to it} & \text{fixed term} \\ \text{nominal + real heads} & \text{one real head} \end{array}$$`,
      ],
      answer: t`(a) constitutional monarchy, parliamentary; (b) republic, presidential; (c) republic, parliamentary`,
      figure: F.classifyCountries,
    },
    visualSpec: t`A sorting board of countries: drag each into monarchy or republic, then into parliamentary or presidential, and see why it belongs there.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Credits Aristotle, who classified governments, with later ideas about democracy and power.",
      remediation: "Aristotle sorted governments by whether one, a few or many rule. Separation of powers is Montesquieu's (1748); government of, by and for the people is Lincoln's (1863).",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Credits Rousseau, the thinker of popular sovereignty, with other thinkers' ideas.",
      remediation: "Rousseau's idea is the general will: sovereignty belongs to the people (The Social Contract, 1762). Separation of powers is Montesquieu's; government of, by and for the people is Lincoln's.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Credits Thomas Jefferson, a founder of the USA, with ideas linked to the American system: its separation of powers or Lincoln's words.",
      remediation: "Jefferson drafted the Declaration of Independence (1776): life, liberty and the pursuit of happiness. Separation of powers is Montesquieu's (1748); government of, by and for the people is Lincoln's (1863).",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Fuses democracy with republic: thinks a democracy's head of state must be chosen by the people.",
      remediation: "Democracy means the people choose the government. A republic is a state whose head of state is elected, not hereditary. The UK is a democracy with a hereditary monarch; India's President is elected indirectly, by elected MPs and MLAs.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks an elected head of state must be the real executive, as the US President is, mixing up a republic with a presidential system.",
      remediation: "A republic only needs an elected head of state. India's President is elected but is the nominal executive, acting on the Council of Ministers' advice (Article 74): India is a parliamentary republic.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks India keeps a strict, US-style separation of powers, so ministers stay outside Parliament.",
      remediation: "India's ministers must be members of Parliament, or become members within six months, and answer to the Lok Sabha. Keeping ministers out of the legislature is the US presidential system.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Thinks Indian voters can recall their MP before the term ends.",
      remediation: "A recall removes an elected representative before the term ends, but India's Constitution gives no recall for MPs. Voters can only vote an MP out at the next election.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Mixes up recall with referendum: thinks a recall is a vote of the people on a law.",
      remediation: "A referendum is a vote on a law or a question. A recall is a vote on a person: it removes an elected representative before the term ends. India's Constitution has no recall for MPs.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks a recall just means voting a representative out at the next election.",
      remediation: "Voting someone out at the next election is not a recall. A recall removes a representative before the term ends, and India's Constitution has none for MPs.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks every monarchy is absolute, so a monarchy cannot be a democracy and a ruler limited by a constitution cannot be a monarch.",
      remediation: "In a constitutional monarchy, such as the UK or Japan, a hereditary monarch reigns but an elected government rules. Only some monarchies, such as Saudi Arabia, are absolute.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/world-polity-democracy-and-international-relations/practice ef92aecd" },
      stem: t`Who set out the doctrine that law-making, executing and judging must be kept in separate hands, so that no one body holds all power?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sep" } },
      options: [
        { key: "A", text: t`Aristotle`, correct: false, misconceptionId: "C01-M1", value: "aristotle" },
        { key: "B", text: t`Montesquieu`, correct: true, value: "montesquieu" },
        { key: "C", text: t`Jean-Jacques Rousseau`, correct: false, misconceptionId: "C01-M2", value: "rousseau" },
        { key: "D", text: t`Thomas Jefferson`, correct: false, misconceptionId: "C01-M3", value: "jefferson" },
      ],
      solution: {
        steps: [
          t`Montesquieu set out the separation of powers in The Spirit of the Laws (1748).`,
          t`Aristotle classified governments; Rousseau taught the general will; Jefferson drafted the US Declaration of Independence.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/world-polity-democracy-and-international-relations/2022 Apr 3e024f99" },
      stem: t`Who described democracy as government of the people, by the people, for the people?`,
      verify: { kind: "value", inputs: {  }, params: { q: "lincoln" } },
      options: [
        { key: "A", text: t`Aristotle`, correct: false, misconceptionId: "C01-M1", value: "aristotle" },
        { key: "B", text: t`Jean-Jacques Rousseau`, correct: false, misconceptionId: "C01-M2", value: "rousseau" },
        { key: "C", text: t`Thomas Jefferson`, correct: false, misconceptionId: "C01-M3", value: "jefferson" },
        { key: "D", text: t`Abraham Lincoln`, correct: true, value: "lincoln" },
      ],
      solution: {
        steps: [
          t`Abraham Lincoln used these words in the Gettysburg Address (1863).`,
          t`Jefferson drafted the Declaration of Independence; Rousseau taught the general will; Aristotle classified governments.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`A country is called a republic when`,
      verify: { kind: "value", inputs: {  }, params: { q: "republic" } },
      options: [
        { key: "A", text: t`its head of state holds the real executive power`, correct: false, misconceptionId: "C01-M5", value: "real_head" },
        { key: "B", text: t`its ruler's power is limited by a constitution`, correct: false, misconceptionId: "C01-M10", value: "limited_power" },
        { key: "C", text: t`its head of state is elected, not hereditary`, correct: true, value: "elected_head" },
        { key: "D", text: t`its people elect the legislature and the government`, correct: false, misconceptionId: "C01-M4", value: "elected_govt" },
      ],
      solution: {
        steps: [
          t`A republic is a state whose head of state is elected, not hereditary.`,
          t`An elected government or a constitution limiting the ruler is found in constitutional monarchies too, such as the UK.`,
          t`The head of state need not hold real power: India's President is elected but acts on the ministers' advice.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following is true of India's system of government?`,
      verify: { kind: "value", inputs: {  }, params: { q: "india_sys" } },
      options: [
        { key: "A", text: t`The President is elected directly by all adult citizens.`, correct: false, misconceptionId: "C01-M4", value: "direct_president" },
        { key: "B", text: t`The President holds the real power and may set aside the ministers' advice.`, correct: false, misconceptionId: "C01-M5", value: "president_real" },
        { key: "C", text: t`The Council of Ministers is collectively responsible to the Lok Sabha.`, correct: true, value: "collective_ls" },
        { key: "D", text: t`Ministers may not be members of Parliament, to keep the powers separate.`, correct: false, misconceptionId: "C01-M6", value: "ministers_outside" },
      ],
      solution: {
        steps: [
          t`Article 75(3): the Council of Ministers is collectively responsible to the Lok Sabha.`,
          t`The President is elected indirectly, by elected MPs and MLAs, and acts on the ministers' advice (Article 74).`,
          t`Ministers must be members of Parliament, or become members within six months.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Consider the following statements: (1) In a recall, voters can remove an elected representative before the end of the term. (2) Under the Constitution of India, voters can recall their Member of Parliament. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "recall" } },
      options: [
        { key: "A", text: t`Both 1 and 2`, correct: false, misconceptionId: "C01-M7", value: "both_true" },
        { key: "B", text: t`1 only`, correct: true, value: "one_only" },
        { key: "C", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C01-M8", value: "neither_true" },
        { key: "D", text: t`2 only`, correct: false, misconceptionId: "C01-M9", value: "two_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: a recall removes an elected representative before the term ends.`,
          t`Statement 2 is wrong: India's Constitution gives no recall for MPs; voters can only vote an MP out at the next election.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "countries" } },
      options: [
        { key: "A", text: t`Japan is a democracy, though its Emperor inherits the throne.`, correct: true, value: "japan_democracy" },
        { key: "B", text: t`The United Kingdom, like Saudi Arabia, is an absolute monarchy.`, correct: false, misconceptionId: "C01-M10", value: "uk_absolute" },
        { key: "C", text: t`The United Kingdom is a republic, since its government is elected.`, correct: false, misconceptionId: "C01-M4", value: "uk_republic" },
        { key: "D", text: t`India, like the USA, has a presidential system, since it elects a President.`, correct: false, misconceptionId: "C01-M5", value: "both_presidential" },
      ],
      solution: {
        steps: [
          t`Japan is a constitutional monarchy: the Emperor inherits the throne, and an elected government rules.`,
          t`The UK is a constitutional monarchy too: a democracy, but not a republic and not absolute like Saudi Arabia.`,
          t`India elects a President but has a parliamentary system: the Council of Ministers answers to the Lok Sabha.`,
        ],
      },
    },
  ],
};
