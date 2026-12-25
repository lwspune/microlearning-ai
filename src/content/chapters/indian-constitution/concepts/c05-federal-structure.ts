import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`In 1950 the state of Bombay held both Marathi and Gujarati speakers. By 1960 it had become two states, Maharashtra and Gujarat. What idea was redrawing India's map in those years?`,
    reveal: t`Language. The States Reorganisation Commission (set up 1953, report 1955) accepted that state boundaries should broadly follow languages, and the States Reorganisation Act (1956) redrew the map. Bombay was split in 1960, after movements by Marathi and Gujarati speakers.`,
  },
  explanation: {
    intuition: [
      t`A **federation** is a country with two levels of government, each with powers of its own.`,
      t`In India the two levels are the **Union** (the Centre) and the **states**.`,
      t`Article 1 calls India a “Union of States”: the states did not form it by agreement, and none may break away.`,
      t`The Seventh Schedule shares out law-making between the two levels in three Lists.`,
      t`The design leans towards a strong Centre, to hold a large and varied country together.`,
      t`India also has **Union Territories**: areas the Union governs directly, which are not states.`,
    ],
    figure: F.federationIdea,
    formal: [
      {
        title: "Making and reshaping states",
        figure: F.reshapingStates,
        points: [
          t`India is often called “an indestructible Union of destructible states”: the Union lasts, a state's shape can change.`,
          t`Article 2 lets Parliament admit or set up new states, by law.`,
          t`Article 3 lets Parliament form a new state, or change a state's area, boundaries or name, by law.`,
          t`Such a bill needs the President's recommendation, and the President first sends it to the affected state's legislature for its views.`,
          t`Those views do not bind Parliament: the state cannot block the change.`,
          t`Article 4: such a law is not an amendment under Article 368, so a simple majority passes it.`,
        ],
      },
      {
        title: "Subjects in the three Lists",
        figure: F.threeListsSubjects,
        points: [
          t`**Union List**, where only Parliament makes laws: defence, foreign affairs, currency, banking, railways.`,
          t`**State List**, where the state legislatures make laws: police, public order, public health, agriculture, local government.`,
          t`**Concurrent List**, where both may make laws: criminal law, marriage and divorce, trade unions, education, forests.`,
          t`The 42nd Amendment (1976) moved education and forests, among other subjects, from the State List to the Concurrent List.`,
          t`Article 254: if a state law clashes with Parliament's on a Concurrent subject, Parliament's law prevails.`,
          t`The exception: a state law given the President's assent prevails in that state, until Parliament amends or repeals it by law.`,
        ],
      },
      {
        title: "Residuary powers and a strong Centre",
        figure: F.strongCentre,
        points: [
          t`**Residuary powers** are powers over subjects in none of the Lists; Article 248 gives them to Parliament.`,
          t`Article 249: if two-thirds of the Rajya Sabha's members present and voting so resolve, Parliament may legislate on a State subject in the national interest.`,
          t`Article 252: if two or more state legislatures ask by resolution, Parliament may make a law on a State subject for them.`,
          t`The President appoints each state's **Governor** (Article 155).`,
          t`India has **single citizenship**: one citizenship of India, and no separate citizenship of a state.`,
          t`One **integrated judiciary**, with the Supreme Court above the High Courts, and **all-India services** such as the IAS serving in the states.`,
        ],
      },
      {
        title: "Money: funds and the Finance Commission",
        figure: F.moneyFinance,
        points: [
          t`Article 266: the Union's revenues and loans go into the **Consolidated Fund of India**; money leaves it only under a law of Parliament.`,
          t`Article 267: the **Contingency Fund of India** is at the President's disposal for unforeseen spending, until Parliament approves it.`,
          t`Article 280: the President constitutes a **Finance Commission** every fifth year, or earlier if needed.`,
          t`It has a chairman and four other members.`,
          t`It recommends how the net proceeds of taxes are shared between the Union and the states, and among the states.`,
          t`It advises; the Commission does not itself decide the shares.`,
        ],
      },
      {
        title: "Centre–state relations",
        figure: F.sarkaria,
        points: [
          t`Article 263: the President may establish an **Inter-State Council** to advise on disputes between states and on matters of common interest.`,
          t`The **Sarkaria Commission** (1983–88) studied relations between the Centre and the states.`,
          t`It favoured a permanent Inter-State Council; one was set up by a Presidential Order in 1990.`,
          t`It favoured keeping the office of Governor, with the Chief Minister consulted before a Governor is appointed.`,
          t`It asked that Article 356 (President's Rule in a state) be used sparingly, as a last resort.`,
        ],
      },
      {
        title: "States drawn by language",
        figure: F.linguisticStates,
        points: [
          t`Andhra State was formed in 1953 for Telugu speakers, after a long movement.`,
          t`The **States Reorganisation Commission**, set up in 1953 under Fazl Ali, studied how to redraw state boundaries.`,
          t`It accepted that boundaries should broadly follow languages; the States Reorganisation Act was passed in 1956.`,
          t`Some later states: Maharashtra and Gujarat (1960), Nagaland (1963), Haryana (1966), Sikkim (1975), Goa (1987).`,
          t`Chhattisgarh, Uttarakhand and Jharkhand followed in 2000, and Telangana in 2014.`,
          t`The number of states and Union Territories has changed over time, so learn the rules, not today's count.`,
        ],
      },
      {
        title: "Special provisions for some states",
        figure: F.article371A,
        points: [
          t`States do not all stand on the same footing: Articles 371 to 371J make special provisions for some of them.`,
          t`Article 371A (1962) protects Naga religious and social practices, Naga customary law and procedure, and justice decided under it.`,
          t`It also protects the ownership and transfer of land and its resources in Nagaland.`,
          t`No Act of Parliament on these matters applies to Nagaland unless its Legislative Assembly so decides by a resolution.`,
        ],
      },
      {
        title: "Union Territories",
        figure: F.unionTerritories,
        points: [
          t`Article 239: the President administers each Union Territory through an **administrator** the President appoints.`,
          t`The administrator may be called a Lieutenant Governor or an Administrator; some were once called Chief Commissioners.`,
          t`No term of office is fixed for the post: the administrator serves as long as the President wishes.`,
          t`Parliament may make laws for a Union Territory on any subject, even one in the State List.`,
          t`Some Union Territories, such as Delhi and Puducherry, also have an elected legislature of their own.`,
        ],
      },
      {
        title: "Legislative Councils",
        figure: F.legislativeCouncils,
        points: [
          t`A state's legislature may have one House, the **Legislative Assembly**, or a **Legislative Council** as well.`,
          t`Article 169: Parliament may create or abolish a state's Council by law.`,
          t`It acts only after the Assembly asks by a resolution, passed by a special majority.`,
          t`That majority is a majority of the Assembly's total members, and two-thirds of those present and voting.`,
          t`Such a law is not an amendment under Article 368, so a simple majority in Parliament passes it.`,
          t`Only a few states have a Council, and the number changes as Councils are created or abolished.`,
        ],
      },
    ],
    worked: {
      figure: F.statesOrder,
      prompt: t`Put these states in the order in which they became states: Goa, Telangana, Nagaland, Haryana.`,
      steps: [
        t`Nagaland was carved out of Assam and became a state in 1963.`,
        t`Haryana was carved out of Punjab in 1966.`,
        t`Goa became part of India in 1961 and was governed as part of a Union Territory until it became a state in 1987.`,
        t`Telangana was carved out of Andhra Pradesh in 2014.`,
      ],
      answer: t`Nagaland (1963), Haryana (1966), Goa (1987), Telangana (2014).`,
    },
    visualSpec: t`A map of India over time: a slider moves from 1950 to 2014, and each state appears in the year it was formed, with the law that formed it.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Thinks reshaping a state, or giving it a Legislative Council, needs a constitutional amendment by special majority under Article 368.",
      remediation: "Article 4 says a law forming or reshaping states is not an amendment under Article 368, and Article 169 says the same of a law creating a Council. A simple majority in Parliament passes it.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C05-M2",
      mistake: "Thinks a state decides changes to itself: its consent is needed for new boundaries, and its Assembly alone can create a Council.",
      remediation: "Parliament decides, by law. Under Article 3 the state only gives its views; under Article 169 the Assembly's resolution starts the process, but Parliament's law creates the Council.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Thinks the President acts alone, by order, where the Constitution asks for a law of Parliament or an Assembly's decision.",
      remediation: "The President recommends an Article 3 bill, but Parliament forms states and creates Councils by law. Parliament makes laws for Union Territories, and Article 371A leaves its matters to Nagaland's Assembly.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks a state's law prevails over Parliament's on a Concurrent subject, since the state knows its own needs.",
      remediation: "Under Article 254, Parliament's law prevails on a Concurrent subject. A state law prevails in that state only if it was reserved for the President and got the President's assent.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C05-M5",
      mistake: "Thinks residuary powers, over subjects in no List, are left to the states, as in the USA.",
      remediation: "Article 248 gives residuary powers to Parliament. In India, a subject in none of the three Lists belongs to the Union.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C05-M6",
      mistake: "Thinks the State List and other state matters are closed to Parliament in every circumstance.",
      remediation: "Parliament can make laws on State subjects under Articles 249 and 252, and on any subject for a Union Territory. Under Article 371A it may legislate, but the Act applies to Nagaland only if its Assembly agrees.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Swaps Articles 263 and 280: puts the Inter-State Council under Article 280 and the Finance Commission under Article 263.",
      remediation: "Article 280 provides for the Finance Commission, which recommends how taxes are shared. Article 263 lets the President establish an Inter-State Council.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Thinks the Finance Commission is a statutory body, set up by an Act of Parliament, not a body the Constitution provides for.",
      remediation: "The Finance Commission is a constitutional body: Article 280 itself requires the President to constitute one every fifth year, or earlier.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Thinks the Inter-State Council is set up by an Act of Parliament.",
      remediation: "Article 263 lets the President establish an Inter-State Council. The one set up in 1990 was created by a Presidential Order.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M10",
      mistake: "Thinks every part of India is governed on the same footing as a state, with the same laws applying everywhere alike.",
      remediation: "Union Territories are run by the President through an administrator, and some states have special provisions, such as Article 371A for Nagaland.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`Parliament wants to form a new state out of part of an existing state, under Article 3. Which one of the following is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "new_state" } },
      options: [
        { key: "A", text: t`The President forms the new state by order; Parliament need not pass a law.`, correct: false, misconceptionId: "C05-M3", value: "president_order" },
        { key: "B", text: t`An ordinary law passed by a simple majority will do; the state's views do not bind Parliament.`, correct: true, value: "simple_law" },
        { key: "C", text: t`It needs a constitutional amendment, passed by a special majority under Article 368.`, correct: false, misconceptionId: "C05-M1", value: "art368_amendment" },
        { key: "D", text: t`Parliament may pass the law only if the existing state's legislature agrees to it.`, correct: false, misconceptionId: "C05-M2", value: "state_consent" },
      ],
      solution: {
        steps: [
          t`Article 3 lets Parliament form a new state by law, on the President's recommendation.`,
          t`The affected state's legislature is asked for its views, but they do not bind Parliament.`,
          t`Article 4: such a law is not an amendment under Article 368, so a simple majority passes it.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice 36275533" },
      stem: t`Which one of the following statements about the division of law-making powers between the Union and the states is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "lists" } },
      options: [
        { key: "A", text: t`On a Concurrent subject, a state's law overrides a clashing law of Parliament, as a rule.`, correct: false, misconceptionId: "C05-M4", value: "state_law_prevails" },
        { key: "B", text: t`Subjects that are in none of the three Lists are left to the state legislatures.`, correct: false, misconceptionId: "C05-M5", value: "residuary_states" },
        { key: "C", text: t`Parliament can never make a law on a subject that is in the State List.`, correct: false, misconceptionId: "C05-M6", value: "state_list_closed" },
        { key: "D", text: t`Marriage and divorce, and criminal law, are subjects in the Concurrent List.`, correct: true, value: "marriage_concurrent" },
      ],
      solution: {
        steps: [
          t`Marriage and divorce, and criminal law, are both in the Concurrent List.`,
          t`On a clash over a Concurrent subject, Parliament's law prevails (Article 254), and residuary powers go to Parliament (Article 248).`,
          t`Parliament can make laws on State subjects in some cases, such as under Article 249.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2024 Apr e86e190f" },
      stem: t`Consider the following statements: (1) The President constitutes the Finance Commission under Article 280. (2) The President may establish an Inter-State Council under Article 263. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "fc_isc" } },
      options: [
        { key: "A", text: t`Both 1 and 2`, correct: true, value: "both_true" },
        { key: "B", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C05-M7", value: "neither_true" },
        { key: "C", text: t`2 only`, correct: false, misconceptionId: "C05-M8", value: "two_only" },
        { key: "D", text: t`1 only`, correct: false, misconceptionId: "C05-M9", value: "one_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Article 280 has the President constitute the Finance Commission.`,
          t`Statement 2 is correct: Article 263 lets the President establish an Inter-State Council.`,
          t`So both statements are correct.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice ddd49a0c" },
      stem: t`A Union Territory has no legislature of its own. Which one of the following is correct about the laws made for it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ut_laws" } },
      options: [
        { key: "A", text: t`As in a state, the subjects of the State List are closed to Parliament there.`, correct: false, misconceptionId: "C05-M6", value: "ut_state_list_closed" },
        { key: "B", text: t`Its own Governor and an elected council of ministers make them, as in a state.`, correct: false, misconceptionId: "C05-M10", value: "ut_like_state" },
        { key: "C", text: t`Parliament may make laws for it on any subject, even one in the State List.`, correct: true, value: "parliament_any" },
        { key: "D", text: t`Only the President can make its laws, by order; Parliament cannot.`, correct: false, misconceptionId: "C05-M3", value: "president_only" },
      ],
      solution: {
        steps: [
          t`A Union Territory is not a state: the President administers it through an administrator.`,
          t`Parliament may make laws for it on any subject, including those in the State List.`,
          t`Under Article 240 the President may also make regulations for some such territories, such as Lakshadweep, but Parliament keeps its power (Article 246(4)).`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2024 Apr 067eba3a" },
      stem: t`Article 371A protects Naga customary law and the ownership and transfer of land in Nagaland. When does an Act of Parliament on these matters apply to Nagaland?`,
      verify: { kind: "value", inputs: {  }, params: { q: "art371a" } },
      options: [
        { key: "A", text: t`When the Legislative Assembly of Nagaland so decides by a resolution.`, correct: true, value: "assembly_resolution" },
        { key: "B", text: t`When the President orders that it applies, whatever the Assembly thinks.`, correct: false, misconceptionId: "C05-M3", value: "president_directs" },
        { key: "C", text: t`When Parliament passes it by a two-thirds majority of members present and voting.`, correct: false, misconceptionId: "C05-M1", value: "special_majority_applies" },
        { key: "D", text: t`At once, since every Act of Parliament applies to every state alike.`, correct: false, misconceptionId: "C05-M10", value: "applies_at_once" },
      ],
      solution: {
        steps: [
          t`Article 371A protects Naga customs, customary law and land from Acts of Parliament.`,
          t`Such an Act applies to Nagaland only if the Legislative Assembly of Nagaland so decides by a resolution.`,
          t`Not even a special majority in Parliament makes such an Act apply without that resolution.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/practice c84e74c8" },
      stem: t`A state has only a Legislative Assembly and wants a Legislative Council as well. Under Article 169, how is the Council created?`,
      verify: { kind: "value", inputs: {  }, params: { q: "council" } },
      options: [
        { key: "A", text: t`Parliament passes a law, after the Assembly asks for it by a resolution.`, correct: true, value: "law_after_resolution" },
        { key: "B", text: t`Parliament amends the Constitution under Article 368, by a special majority.`, correct: false, misconceptionId: "C05-M1", value: "council_amendment" },
        { key: "C", text: t`The Assembly creates it by its own resolution; Parliament has no role.`, correct: false, misconceptionId: "C05-M2", value: "assembly_alone" },
        { key: "D", text: t`The President creates it by order, on the Governor's advice.`, correct: false, misconceptionId: "C05-M3", value: "council_by_order" },
      ],
      solution: {
        steps: [
          t`The Assembly first passes a resolution by a special majority asking for a Council.`,
          t`Parliament then creates the Council by law (Article 169).`,
          t`That law is not an amendment under Article 368, so a simple majority passes it.`,
        ],
      },
    },
  ],
};
