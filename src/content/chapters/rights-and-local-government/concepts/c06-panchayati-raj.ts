import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`From 1950 the Constitution asked the State to organise village panchayats. Yet many states went for years without panchayat elections. What changed in 1992?`,
    reveal: t`The 73rd Amendment (1992) gave panchayats constitutional status: a five-year term, elections run by a State Election Commission, and seats reserved for women, SCs and STs.`,
  },
  explanation: {
    intuition: [
      t`**Local government** is government at the level of a village or a town, the level closest to the people.`,
      t`**Local self-government** means the local people elect the bodies that run their own local affairs.`,
      t`In villages these bodies are **panchayats**; the system of panchayats is called **Panchayati Raj**.`,
      t`In towns and cities the bodies are **municipalities**.`,
      t`The **gram sabha** is the body of all the voters of a village, not the elected panchayat.`,
      t`The 73rd and 74th Amendments (1992) wrote into the Constitution how panchayats and municipalities are formed and elected.`,
    ],
    figure: F.localGovIdea,
    formal: [
      {
        title: "Before the Constitution",
        figure: F.beforeConstitution,
        points: [
          t`In 1882 the Viceroy, Lord Ripon, took the initiative in creating local bodies, then called **local boards**.`,
          t`Ripon's resolution of 1882 is called the **Magna Carta** (the founding charter) of local self-government in India.`,
          t`After the Government of India Act, 1919, village panchayats were set up in many provinces.`,
          t`In the national movement, Gandhiji wanted power decentralised, with village panchayats at its base.`,
          t`The Constitution of 1950 made local government a subject of the states, in the State List.`,
          t`Article 40, a Directive Principle, asked the State to organise village panchayats as units of self-government. No court enforces it.`,
        ],
      },
      {
        title: "Committees after 1950",
        figure: F.committees,
        points: [
          t`In 1957 the **Balwantrai Mehta Committee** proposed three tiers: the village, the block and the district.`,
          t`Rajasthan was the first state to start this Panchayati Raj, at Nagaur in 1959.`,
          t`The **Ashok Mehta Committee** (1977–78) proposed two tiers instead: the zila parishad and, below it, the mandal panchayat.`,
          t`The **G.V.K. Rao Committee** (1985) wanted the district to be the main unit for planning rural development.`,
          t`The **L.M. Singhvi Committee** (1986) recommended constitutional recognition for local bodies.`,
          t`The **P.K. Thungon Committee** (set up 1988, reported 1989) also recommended constitutional recognition, a five-year term and a State Finance Commission.`,
        ],
      },
      {
        title: "The 73rd Amendment (1992)",
        figure: F.amendment73,
        points: [
          t`The 73rd Amendment was passed in 1992 and came into force in 1993.`,
          t`It added **Part IX**, The Panchayats, Articles 243 to 243O, and the **Eleventh Schedule**.`,
          t`Article 243B: panchayats at the village, intermediate and district levels.`,
          t`A state with a population of not more than 20 lakh need not have the intermediate level.`,
          t`Article 243A: the gram sabha may use the powers that the state's law gives it.`,
          t`Panchayats are institutions of self-government for rural areas.`,
        ],
      },
      {
        title: "Term and elections",
        figure: F.panchayatTerm,
        points: [
          t`Article 243E: a panchayat's term is five years from the date appointed for its first meeting, unless it is dissolved sooner.`,
          t`If it is dissolved early, a new one is elected within six months, unless less than six months of the term were left.`,
          t`A panchayat elected after such a dissolution serves only the rest of the five-year term.`,
          t`Article 243K: a **State Election Commission** conducts the panchayat elections, not the Election Commission of India.`,
        ],
      },
      {
        title: "Reserved seats",
        figure: F.panchayatReservation,
        points: [
          t`Article 243D: seats for SCs and STs are reserved in proportion to their population in the panchayat's area.`,
          t`At least one-third of the seats filled by direct election are reserved for women.`,
          t`That one-third includes SC and ST women: at least a third of the seats reserved for SCs and STs go to women of those groups.`,
          t`At least one-third of the chairpersons' posts at each level are also reserved for women.`,
        ],
      },
      {
        title: "Powers and money",
        figure: F.panchayatPowers,
        points: [
          t`Article 243G: the state's legislature may, by law, give panchayats powers to work as institutions of self-government.`,
          t`These include plans for **economic development and social justice**, and schemes on the Eleventh Schedule's 29 subjects.`,
          t`The 29 subjects include agriculture, land improvement, minor irrigation, drinking water, roads, primary and secondary schools, and health.`,
          t`Higher education, police and public order are not among them; police and public order stay with the state.`,
          t`Article 243H: the legislature may let panchayats levy taxes, duties, tolls and fees.`,
          t`Article 243I: every five years the Governor sets up a **State Finance Commission** to review the panchayats' finances.`,
        ],
      },
      {
        title: "The 74th Amendment (1992)",
        figure: F.amendment74,
        points: [
          t`The 74th Amendment added **Part IXA**, The Municipalities, Articles 243P to 243ZG, and the **Twelfth Schedule**.`,
          t`The Twelfth Schedule lists 18 subjects for municipalities, such as town planning, water supply and fire services.`,
          t`The State Election Commission conducts municipal elections too (Article 243ZA).`,
          t`Article 243ZD: a **District Planning Committee** in each district consolidates the plans of its panchayats and municipalities.`,
          t`Article 243ZE: a **Metropolitan Planning Committee** prepares a draft development plan for each metropolitan area.`,
        ],
      },
      {
        title: "PESA, 1996",
        figure: F.pesa,
        points: [
          t`**Scheduled Areas** are tribal areas named by the President under the Fifth Schedule.`,
          t`Article 243M: Part IX does not, by itself, apply to the Scheduled Areas or the Sixth Schedule's tribal areas.`,
          t`The **PESA Act, 1996** (Panchayats (Extension to the Scheduled Areas) Act) extends Part IX, with changes, to these areas.`,
          t`It gives the gram sabha and the panchayats there powers such as the ownership of minor forest produce.`,
          t`They also get the power to prevent the **alienation** (passing to others) of land in the Scheduled Areas.`,
          t`PESA does not cover the Sixth Schedule's tribal areas, which have their own district councils.`,
        ],
      },
    ],
    worked: {
      figure: F.panchayatTermWorked,
      prompt: t`A state with a population of 18 lakh dissolves all its panchayats two years into their term. (a) Must it have panchayats at the intermediate level? (b) By when must the new panchayats be elected, and for how long? (c) Who conducts that election?`,
      steps: [
        t`(a) Article 243B lets a state of not more than 20 lakh people skip the intermediate level. 18 lakh is under 20 lakh, so it need not have one.`,
        t`(b) Article 243E: after an early dissolution, the election must be held within six months, since more than six months of the term remain.`,
        t`The new panchayats serve only the rest of the old term, ending when it would have ended: at most three years.`,
        t`(c) Article 243K: the State Election Commission conducts panchayat elections.`,
      ],
      answer: t`(a) No; (b) within six months, for the rest of the old term (at most three years); (c) the State Election Commission`,
    },
    visualSpec: t`A three-step ladder from gram panchayat to zila parishad beside a town's municipality; tapping each rung shows its Part, its Schedule's subjects and who runs its elections.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Thinks Article 40 (1950) itself gave panchayats their constitutional set-up: tiers, a fixed term and elections.",
      remediation: "Article 40 is a Directive Principle: it only asks the State to organise village panchayats, and no court enforces it. Tiers, a five-year term and regular elections came with the 73rd Amendment (1992).",
      fallback: { kind: "concept", id: "C03" },
    },
    {
      id: "C06-M2",
      mistake: "Swaps the two Mehta committees: takes Balwantrai Mehta's plan to be two-tier and Ashok Mehta's to be three-tier.",
      remediation: "The Balwantrai Mehta Committee (1957) proposed three tiers: village, block and district. The Ashok Mehta Committee (1977–78) proposed two: the zila parishad and the mandal panchayat.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Mixes up the 73rd and 74th Amendments: puts panchayats in Part IXA and municipalities in Part IX, and swaps the Eleventh and Twelfth Schedules.",
      remediation: "The 73rd Amendment added Part IX and the Eleventh Schedule (29 subjects) for panchayats. The 74th added Part IXA and the Twelfth Schedule (18 subjects) for municipalities.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M4",
      mistake: "Thinks the Election Commission of India conducts panchayat and municipal elections.",
      remediation: "Each state's State Election Commission conducts its panchayat and municipal elections (Articles 243K and 243ZA). The Election Commission of India conducts elections to Parliament and the state legislatures.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Thinks the President sets up the Finance Commission that reviews panchayats' finances, mixing Article 243I with Article 280.",
      remediation: "Under Article 243I the Governor sets up a State Finance Commission every five years to review the panchayats' finances. The President sets up the Finance Commission of India under Article 280.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M6",
      mistake: "Thinks every village matter, police and public order included, is a panchayat subject in the Eleventh Schedule.",
      remediation: "The Eleventh Schedule's 29 subjects are about development and welfare: farming, water, roads, schools, health. Police and public order stay with the state, in the State List.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M7",
      mistake: "Thinks every state must have all three tiers of panchayats.",
      remediation: "Article 243B asks for panchayats at the village, intermediate and district levels, but a state with a population of not more than 20 lakh need not have the intermediate level.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Thinks the three-tier system began with the 73rd Amendment (1992).",
      remediation: "The Balwantrai Mehta Committee proposed three tiers in 1957, and Rajasthan began the system in 1959. The 73rd Amendment (1992) gave the tiers constitutional status.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M9",
      mistake: "Takes the Eleventh Schedule's 'education, including primary and secondary schools' to cover all education, up to colleges.",
      remediation: "The Eleventh Schedule lists education including primary and secondary schools, technical and vocational training, and adult education. Higher education is not among its subjects.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M10",
      mistake: "Swaps Articles 243ZD and 243ZE: puts the District Planning Committee in 243ZE and the Metropolitan Planning Committee in 243ZD.",
      remediation: "Article 243ZD provides for a District Planning Committee in each district. Article 243ZE provides for a Metropolitan Planning Committee for each metropolitan area.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2025 Apr 9da4df1b" },
      stem: t`Which one of these statements about local government in India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "history" } },
      options: [
        { key: "A", text: t`Article 40, from 1950, gave panchayats a five-year term and regular elections.`, correct: false, misconceptionId: "C06-M1", value: "art40_terms" },
        { key: "B", text: t`The 74th Amendment (1992) gave panchayats their constitutional status.`, correct: false, misconceptionId: "C06-M3", value: "amend74_panchayats" },
        { key: "C", text: t`The three-tier system of panchayats was first proposed in the 73rd Amendment (1992).`, correct: false, misconceptionId: "C06-M8", value: "tiers_from_73rd" },
        { key: "D", text: t`Lord Ripon's resolution of 1882 is called the Magna Carta of local self-government.`, correct: true, value: "ripon_1882" },
      ],
      solution: {
        steps: [
          t`Lord Ripon's resolution of 1882 pushed for local boards; it is called the Magna Carta of local self-government.`,
          t`Article 40 only directs the State; the five-year term and regular elections came with the 73rd Amendment.`,
          t`The 73rd Amendment, not the 74th, covers panchayats; it gave the three tiers, proposed decades earlier, constitutional status.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2025 Sep 6a946eb6" },
      stem: t`The three-tier system of Panchayati Raj, from the village to the district, was first proposed by`,
      verify: { kind: "value", inputs: {  }, params: { q: "three_tier" } },
      options: [
        { key: "A", text: t`the Balwantrai Mehta Committee`, correct: true, value: "balwantrai_mehta" },
        { key: "B", text: t`the Ashok Mehta Committee`, correct: false, misconceptionId: "C06-M2", value: "ashok_mehta" },
        { key: "C", text: t`the 73rd Amendment`, correct: false, misconceptionId: "C06-M8", value: "amend_73rd" },
        { key: "D", text: t`Article 40 of the Constitution`, correct: false, misconceptionId: "C06-M1", value: "article_40" },
      ],
      solution: {
        steps: [
          t`The Balwantrai Mehta Committee (1957) proposed three tiers: village, block and district.`,
          t`The Ashok Mehta Committee (1977–78) later proposed two tiers.`,
          t`Article 40 names no tiers, and the 73rd Amendment (1992) gave constitutional status to tiers that already existed.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2017 Sep 20e04ac2" },
      stem: t`Under Article 243G, a state's legislature may give panchayats powers over the subjects listed in the Eleventh Schedule. Which one of these is listed there?`,
      verify: { kind: "value", inputs: {  }, params: { q: "eleventh" } },
      options: [
        { key: "A", text: t`Land improvement and soil conservation`, correct: true, value: "land_improvement" },
        { key: "B", text: t`Police and public order`, correct: false, misconceptionId: "C06-M6", value: "police" },
        { key: "C", text: t`Urban planning, including town planning`, correct: false, misconceptionId: "C06-M3", value: "urban_planning" },
        { key: "D", text: t`Higher education in colleges and universities`, correct: false, misconceptionId: "C06-M9", value: "higher_education" },
      ],
      solution: {
        steps: [
          t`The Eleventh Schedule's second subject is land improvement, land reforms, land consolidation and soil conservation.`,
          t`Police and public order stay with the state; urban planning is in the Twelfth Schedule, for municipalities.`,
          t`The Eleventh Schedule's education covers primary and secondary schools, not higher education.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Which one of these statements about panchayats under Part IX of the Constitution is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "part_ix" } },
      options: [
        { key: "A", text: t`Every state must have panchayats at the intermediate level, between the village and the district.`, correct: false, misconceptionId: "C06-M7", value: "intermediate_always" },
        { key: "B", text: t`Seats for SCs and STs in a panchayat are reserved in proportion to their population in its area.`, correct: true, value: "sc_st_proportion" },
        { key: "C", text: t`Elections to the panchayats are conducted by the Election Commission of India.`, correct: false, misconceptionId: "C06-M4", value: "eci_panchayats" },
        { key: "D", text: t`Under Article 243I, the President sets up a Finance Commission to review the panchayats' finances.`, correct: false, misconceptionId: "C06-M5", value: "president_243i" },
      ],
      solution: {
        steps: [
          t`Article 243D reserves seats for SCs and STs in proportion to their population in the panchayat's area.`,
          t`The State Election Commission conducts panchayat elections (Article 243K), and the Governor sets up the State Finance Commission (Article 243I).`,
          t`A state of not more than 20 lakh people need not have the intermediate level.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/fundamental-rights-dpsp-and-local-governance/2023 Sep a71f5db5" },
      stem: t`Consider the following pairs: (I) Part IXA: the Municipalities; (II) Article 243ZD: the Metropolitan Planning Committee; (III) the Ashok Mehta Committee: a two-tier system of Panchayati Raj; (IV) the Eleventh Schedule: the subjects of the panchayats. How many of the pairs given above are correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pairs" } },
      options: [
        { key: "A", text: t`Three`, correct: true, value: "three" },
        { key: "B", text: t`One`, correct: false, misconceptionId: "C06-M3", value: "one" },
        { key: "C", text: t`Two`, correct: false, misconceptionId: "C06-M2", value: "two" },
        { key: "D", text: t`All four`, correct: false, misconceptionId: "C06-M10", value: "all_four" },
      ],
      solution: {
        steps: [
          t`(I) is correct: Part IXA is The Municipalities.`,
          t`(II) is wrong: Article 243ZD is the District Planning Committee; the Metropolitan Planning Committee is Article 243ZE.`,
          t`(III) and (IV) are correct: Ashok Mehta proposed two tiers, and the Eleventh Schedule lists the panchayats' subjects.`,
          t`So three pairs are correctly matched.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-constitution-making-foundation-and-amendments/2025 Apr e8bf863e" },
      stem: t`Which one of these statements about the 74th Amendment (1992) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "amend74" } },
      options: [
        { key: "A", text: t`It provides for District Planning Committees in Article 243ZE.`, correct: false, misconceptionId: "C06-M10", value: "dpc_243ze" },
        { key: "B", text: t`It makes the Election Commission of India hold the municipal elections.`, correct: false, misconceptionId: "C06-M4", value: "eci_municipal" },
        { key: "C", text: t`It added the Twelfth Schedule, which lists 18 subjects for municipalities.`, correct: true, value: "twelfth_18" },
        { key: "D", text: t`It added Part IX and the Eleventh Schedule, on the panchayats.`, correct: false, misconceptionId: "C06-M3", value: "part_ix_eleventh" },
      ],
      solution: {
        steps: [
          t`The 74th Amendment added Part IXA and the Twelfth Schedule, whose 18 subjects are for municipalities.`,
          t`Part IX and the Eleventh Schedule came with the 73rd Amendment.`,
          t`The District Planning Committee is Article 243ZD, and the State Election Commission holds municipal elections.`,
        ],
      },
    },
  ],
};
