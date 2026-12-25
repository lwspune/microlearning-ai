import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c17: Concept = {
  id: "C17",
  status: "approved",
  hook: {
    prompt: t`In mid-1947 India's map was a patchwork: British provinces, and about 565 states ruled by princes. Some rulers hoped to stay on their own. By the end of 1949 almost all had joined India. How?`,
    reveal: t`Through Vallabhbhai Patel, the Home Minister, and V. P. Menon, secretary of the States Department. Most rulers were persuaded to sign the **Instrument of Accession**; in a few cases, such as Hyderabad, India used force.`,
  },
  explanation: {
    intuition: [
      t`Independence in 1947 came with partition, refugees and violence, and Gandhi was killed within six months.`,
      t`The new state had three big tasks: hold the country together, build democracy and grow the economy.`,
      t`A **princely state** was a kingdom ruled by an Indian prince under British overlordship.`,
      t`First the princely states were brought into India, then states were redrawn by language.`,
      t`The first general election, in 1951–52, let adults vote with no test of property or education.`,
      t`Planning at home and non-alignment abroad, under Prime Minister Nehru, set India's course.`,
    ],
    figure: F.threeTasks,
    formal: [
      {
        title: "Gandhi's assassination, 1948",
        points: [
          t`Independence came on 15 August 1947, amid the killings and mass migration of partition.`,
          t`Gandhi spent that day in Calcutta, working to stop riots between Hindus and Muslims.`,
          t`On 30 January 1948, Nathuram Godse shot Gandhi dead at a prayer meeting in Delhi.`,
          t`Godse was a Hindu extremist who accused Gandhi of appeasing Muslims.`,
          t`The government cracked down on communal groups; the RSS was banned for a time.`,
        ],
      },
      {
        title: "The princely states",
        points: [
          t`There were about 565 princely states, some large, most very small.`,
          t`As British rule ended, British overlordship over the states lapsed.`,
          t`Legally, each ruler was free to join India or Pakistan, or to stay independent.`,
          t`Vallabhbhai Patel, Home Minister and Deputy Prime Minister, led the task, with V. P. Menon of the States Department.`,
          t`The **Instrument of Accession** was a document by which a state agreed to join the Union of India.`,
          t`Almost all states bordering India had signed it before 15 August 1947.`,
        ],
      },
      {
        title: "Four difficult cases",
        figure: F.accessionMap,
        points: [
          t`**Junagadh:** its Nawab chose Pakistan; its people rose against him, and a plebiscite in February 1948 went for India.`,
          t`A **plebiscite** is a vote of all the people on one question.`,
          t`**Hyderabad:** the Nizam wanted independence; in September 1948 the Indian Army moved in (Operation Polo) and he surrendered.`,
          t`**Kashmir:** in October 1947 raiders from Pakistan attacked, and Maharaja Hari Singh asked India for troops.`,
          t`India sent them after he signed the Instrument of Accession, in October 1947.`,
          t`**Manipur:** its Maharaja signed a Merger Agreement in September 1949, without consulting its elected assembly.`,
        ],
      },
      {
        title: "French and Portuguese territories",
        figure: F.frenchPortuguese,
        points: [
          t`France still held Pondicherry and a few other small settlements in 1947.`,
          t`France handed Pondicherry over in 1954; the treaty took legal effect in 1962.`,
          t`Portugal held Goa, Daman and Diu, and refused to leave.`,
          t`In December 1961 Indian troops moved in (Operation Vijay) and ended Portuguese rule in Goa.`,
        ],
      },
      {
        title: "States drawn by language",
        points: [
          t`Since its Nagpur session of 1920, the Congress had organised its own committees by language areas.`,
          t`After partition, leaders feared that language states could divide the country further, so they put it off.`,
          t`Telugu speakers pressed for a state of their own, carved out of the Telugu-speaking areas of Madras.`,
          t`In 1952 Potti Sriramulu, a Gandhian, fasted for it and died after 56 days.`,
          t`Protests followed, and Andhra State was formed in October 1953.`,
        ],
      },
      {
        title: "Reorganisation, 1956 onwards",
        figure: F.reorganisationLadder,
        points: [
          t`The **States Reorganisation Commission**, set up in 1953, was chaired by Fazl Ali.`,
          t`Its other members were K. M. Panikkar and H. N. Kunzru; it reported in 1955.`,
          t`The States Reorganisation Act of 1956 redrew states largely by language: 14 states and 6 union territories.`,
          t`Bombay stayed one state at first; in 1960 it was split into Maharashtra and Gujarat.`,
          t`In 1966 Punjab was divided, and Haryana became a separate state.`,
          t`States have been created since, so learn the steps, not one count.`,
        ],
      },
      {
        title: "The first general election",
        figure: F.firstElection,
        points: [
          t`The Constitution, drafted by a committee under B. R. Ambedkar, was adopted on 26 November 1949.`,
          t`It came into force on 26 January 1950, and the Election Commission was set up that month.`,
          t`Sukumar Sen was the first Chief Election Commissioner.`,
          t`Citizens aged 21 or more could vote: **universal adult franchise**, with no test of property or education.`,
          t`Voting ran from October 1951 to February 1952; the Congress won 364 of 489 Lok Sabha seats.`,
          t`Patel had died in December 1950; Nehru led the Congress and stayed Prime Minister.`,
        ],
      },
      {
        title: "Planning",
        figure: F.planningLadder,
        points: [
          t`The Planning Commission was set up in March 1950, with Nehru as its chairman.`,
          t`The First Five-Year Plan (1951–56) put agriculture first.`,
          t`The Second Plan (1956–61), drawn up under P. C. Mahalanobis, stressed heavy industry.`,
          t`In 1951 Vinoba Bhave began the **Bhoodan** (land-gift) movement; the first gift of land came at Pochampally, in Telangana (then in Hyderabad State).`,
        ],
      },
      {
        title: "Non-alignment",
        points: [
          t`**Non-alignment** meant joining neither Cold War bloc, the USA's or the USSR's.`,
          t`**Panchsheel**, five principles of peaceful coexistence, was agreed between India and China in 1954.`,
          t`In 1955 Asian and African nations met at Bandung, in Indonesia.`,
          t`The Non-Aligned Movement held its first summit at Belgrade in 1961.`,
          t`Its five founders: Nehru (India), Tito (Yugoslavia), Nasser (Egypt), Sukarno (Indonesia) and Nkrumah (Ghana).`,
        ],
      },
    ],
    worked: {
      figure: F.postOrder,
      prompt: t`Put these in order, earliest first: (a) the Non-Aligned Movement's first summit at Belgrade; (b) the Planning Commission was set up; (c) India and China agreed on Panchsheel; (d) Asian and African nations met at Bandung.`,
      steps: [
        t`(b) The Planning Commission was set up in March 1950.`,
        t`(c) India and China agreed on Panchsheel in 1954.`,
        t`(d) The Bandung conference met in 1955.`,
        t`(a) The Non-Aligned Movement's first summit was at Belgrade in 1961.`,
      ],
      answer: t`(b), (c), (d), (a).`,
    },
    visualSpec: t`A map of India in 1947 dotted with princely states: a slider runs from 1947 to 1966 and colours each state as it joins India or is redrawn, with a pin for Junagadh, Hyderabad, Kashmir, Manipur, Goa and Andhra.`,
  },
  misconceptions: [
    {
      id: "C17-M1",
      mistake: "Gives Junagadh's plebiscite to another territory: thinks Hyderabad, or Goa, joined India by a vote of its people.",
      remediation: "Junagadh was the state that held a plebiscite, in February 1948, after its Nawab chose Pakistan. Hyderabad joined after the Indian Army moved in, in September 1948.",
      fallback: { kind: "none" },
    },
    {
      id: "C17-M2",
      mistake: "Mixes up Kashmir's accession: gives it to another state, or doubts that Maharaja Hari Singh signed in October 1947.",
      remediation: "In October 1947 raiders from Pakistan attacked Kashmir. Maharaja Hari Singh asked India for troops and signed the Instrument of Accession that month.",
      fallback: { kind: "none" },
    },
    {
      id: "C17-M3",
      mistake: "Lumps Goa in with the princely states of 1947–49: thinks it joined by accession in 1947, or gives Goa's Operation Vijay (1961) to Hyderabad.",
      remediation: "Goa was a Portuguese colony, not a princely state. Indian troops ended Portuguese rule there in December 1961 (Operation Vijay); Hyderabad's operation, in 1948, was Operation Polo.",
      fallback: { kind: "none" },
    },
    {
      id: "C17-M4",
      mistake: "Swaps Patel's and Nehru's roles: gives the integration of the states to Nehru, or has Patel lead the Congress as Prime Minister.",
      remediation: "Vallabhbhai Patel, Home Minister and Deputy Prime Minister, led the integration of the princely states. He died in December 1950; Nehru was Prime Minister from 1947 until his death in 1964.",
      fallback: { kind: "none" },
    },
    {
      id: "C17-M5",
      mistake: "Thinks states were drawn by language from the start, in the Constitution of 1950, before any movement.",
      remediation: "The Constitution did not draw states by language. Leaders put it off after partition; Andhra (1953) and the 1956 Act came only after popular movements.",
      fallback: { kind: "concept", id: "C13" },
    },
    {
      id: "C17-M6",
      mistake: "Thinks Andhra State came out of the States Reorganisation Commission or the 1956 Act.",
      remediation: "Andhra State came first, in 1953, after Potti Sriramulu's death. The commission was set up after that, at the end of 1953, and the Act followed in 1956.",
      fallback: { kind: "none" },
    },
    {
      id: "C17-M7",
      mistake: "Thinks the 1956 Act also split Bombay into Maharashtra and Gujarat.",
      remediation: "The 1956 Act kept Bombay as one state with two languages. Maharashtra and Gujarat were formed from it in 1960.",
      fallback: { kind: "none" },
    },
    {
      id: "C17-M8",
      mistake: "Puts the first general election before the Constitution: takes the 1946 Constituent Assembly elections for it.",
      remediation: "The Constituent Assembly was elected in 1946 by the provincial assemblies, not by every adult. The first general election came in 1951–52, after the Constitution came into force in 1950.",
      fallback: { kind: "concept", id: "C16" },
    },
    {
      id: "C17-M9",
      mistake: "Thinks the first general election kept a colonial limit on voting, by property or tax.",
      remediation: "The first general election used universal adult franchise: citizens aged 21 or more could vote, with no test of property or education.",
      fallback: { kind: "none" },
    },
    {
      id: "C17-M10",
      mistake: "Mixes up the French and Portuguese territories: gives Pondicherry's peaceful handover by France (1954) to Goa.",
      remediation: "France handed over Pondicherry by agreement in 1954. Portugal refused to leave Goa; Indian troops ended its rule in December 1961.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C17-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 3eabe3d0" },
      stem: t`Which one of the following describes how Hyderabad became part of India?`,
      verify: { kind: "value", inputs: {  }, params: { q: "hyderabad" } },
      options: [
        { key: "A", text: t`Its people voted to join India in a plebiscite held in February 1948.`, correct: false, misconceptionId: "C17-M1", value: "plebiscite" },
        { key: "B", text: t`The Nizam signed the Instrument of Accession in October 1947 to get Indian troops against raiders.`, correct: false, misconceptionId: "C17-M2", value: "signed_for_help" },
        { key: "C", text: t`The Indian Army moved in under Operation Polo in September 1948, and the Nizam surrendered.`, correct: true, value: "operation_polo" },
        { key: "D", text: t`It joined only in December 1961, after Indian troops moved in under Operation Vijay.`, correct: false, misconceptionId: "C17-M3", value: "operation_vijay" },
      ],
      solution: {
        steps: [
          t`The Nizam of Hyderabad wanted independence and did not sign the Instrument of Accession in 1947.`,
          t`In September 1948 the Indian Army moved in under Operation Polo, and the Nizam surrendered.`,
          t`The plebiscite was Junagadh's; signing for troops against raiders was Kashmir's; Operation Vijay was Goa, 1961.`,
        ],
      },
    },
    {
      id: "C17-Q2",
      source: { kind: "authored" },
      stem: t`Consider the following statements about the integration of the princely states: (1) As Home Minister, Vallabhbhai Patel, with V. P. Menon, got most rulers to sign the Instrument of Accession. (2) Junagadh's Nawab wanted to join Pakistan, but a plebiscite in 1948 went for India. (3) Kashmir's Maharaja Hari Singh signed the Instrument of Accession before 15 August 1947, as most rulers did. Which of the statements given above are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "integration" } },
      options: [
        { key: "A", text: t`1 and 2 only`, correct: true, value: "one_and_two" },
        { key: "B", text: t`2 and 3 only`, correct: false, misconceptionId: "C17-M4", value: "two_and_three" },
        { key: "C", text: t`1 and 3 only`, correct: false, misconceptionId: "C17-M1", value: "one_and_three" },
        { key: "D", text: t`1, 2 and 3`, correct: false, misconceptionId: "C17-M2", value: "all_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Patel, as Home Minister, with V. P. Menon, got most rulers to sign.`,
          t`Statement 2 is correct: Junagadh's Nawab chose Pakistan, and the plebiscite of February 1948 went for India.`,
          t`Statement 3 is wrong: Hari Singh signed only in October 1947, after raiders from Pakistan attacked.`,
        ],
      },
    },
    {
      id: "C17-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2024 Sep 48316262" },
      stem: t`Consider the following statements about the redrawing of states by language: (1) Andhra State was formed in 1953, after Potti Sriramulu died on a fast for a Telugu-speaking state. (2) When the Constitution came into force in 1950, it drew the states on the basis of language. (3) Bombay State was split into Maharashtra and Gujarat in 1960. Which of the statements given above are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "linguistic" } },
      options: [
        { key: "A", text: t`1 and 2 only`, correct: false, misconceptionId: "C17-M7", value: "one_and_two" },
        { key: "B", text: t`1 and 3 only`, correct: true, value: "one_and_three" },
        { key: "C", text: t`1, 2 and 3`, correct: false, misconceptionId: "C17-M5", value: "all_three" },
        { key: "D", text: t`2 and 3 only`, correct: false, misconceptionId: "C17-M6", value: "two_and_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Sriramulu died in 1952 after a 56-day fast, and Andhra State followed in 1953.`,
          t`Statement 2 is wrong: the Constitution did not draw states by language; that came later, through movements.`,
          t`Statement 3 is correct: the 1956 Act kept Bombay as one bilingual state, and it was split in 1960.`,
        ],
      },
    },
    {
      id: "C17-Q4",
      source: { kind: "authored" },
      stem: t`Put these events in order, earliest first: (a) Indian troops ended Portuguese rule in Goa; (b) India held its first general election; (c) the Constitution of India came into force; (d) Andhra State was formed.`,
      verify: { kind: "value", inputs: {  }, params: { q: "order" } },
      options: [
        { key: "A", text: t`(b), (c), (d), (a)`, correct: false, misconceptionId: "C17-M8", value: "b_c_d_a" },
        { key: "B", text: t`(d), (c), (b), (a)`, correct: false, misconceptionId: "C17-M5", value: "d_c_b_a" },
        { key: "C", text: t`(c), (b), (d), (a)`, correct: true, value: "c_b_d_a" },
        { key: "D", text: t`(a), (c), (b), (d)`, correct: false, misconceptionId: "C17-M3", value: "a_c_b_d" },
      ],
      solution: {
        steps: [
          t`(c) The Constitution came into force on 26 January 1950.`,
          t`(b) The first general election ran from October 1951 to February 1952.`,
          t`(d) Andhra State was formed in October 1953; (a) Goa was freed in December 1961.`,
        ],
      },
    },
    {
      id: "C17-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about India's first general election is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "election" } },
      options: [
        { key: "A", text: t`Held in 1951–52, it was run by the Election Commission, led by Sukumar Sen.`, correct: true, value: "sukumar_sen_ec" },
        { key: "B", text: t`Held in 1946, it let every adult directly elect the members of the Constituent Assembly.`, correct: false, misconceptionId: "C17-M8", value: "assembly_1946" },
        { key: "C", text: t`Held in 1951–52, it let only adults who owned property or paid taxes cast a vote.`, correct: false, misconceptionId: "C17-M9", value: "property_vote" },
        { key: "D", text: t`Held in 1951–52, it was won by the Congress under Vallabhbhai Patel, who became Prime Minister.`, correct: false, misconceptionId: "C17-M4", value: "patel_won" },
      ],
      solution: {
        steps: [
          t`The first general election was held in 1951–52, under the new Constitution.`,
          t`The Election Commission ran it, with Sukumar Sen as the first Chief Election Commissioner.`,
          t`Citizens aged 21 or more could vote; Patel had died in 1950, and Nehru stayed Prime Minister.`,
        ],
      },
    },
    {
      id: "C17-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following describes how Goa became part of India?`,
      verify: { kind: "value", inputs: {  }, params: { q: "goa" } },
      options: [
        { key: "A", text: t`Its ruler signed the Instrument of Accession in 1947, along with the other princely states.`, correct: false, misconceptionId: "C17-M3", value: "accession_1947" },
        { key: "B", text: t`Indian troops moved in under Operation Vijay in December 1961 and ended Portuguese rule.`, correct: true, value: "vijay_1961" },
        { key: "C", text: t`Its people voted to join India in a plebiscite held soon after independence.`, correct: false, misconceptionId: "C17-M1", value: "plebiscite_goa" },
        { key: "D", text: t`Portugal handed it over peacefully in 1954, by an agreement with India.`, correct: false, misconceptionId: "C17-M10", value: "treaty_1954" },
      ],
      solution: {
        steps: [
          t`Goa was a Portuguese colony, not a princely state, so no Instrument of Accession applied.`,
          t`Portugal refused to leave; in December 1961 Indian troops moved in under Operation Vijay.`,
          t`The peaceful handover of 1954 was France's, of Pondicherry.`,
        ],
      },
    },
  ],
};
