import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c16: Concept = {
  id: "C16",
  status: "approved",
  hook: {
    prompt: t`India became independent at midnight on 14–15 August 1947. Yet for two more days, people in many villages of Punjab and Bengal could not tell whether they were in India or in Pakistan. Why not?`,
    reveal: t`The new border had not yet been made public. Sir Cyril Radcliffe's boundary awards, dividing Punjab and Bengal, were published only on 17 August 1947.`,
  },
  explanation: {
    intuition: [
      t`By 1946 Britain, worn down by the Second World War, was ready to leave India.`,
      t`The question was who would take over: one India, or two countries.`,
      t`The Congress wanted India to stay united.`,
      t`The Muslim League demanded **Pakistan**, a separate homeland for the Muslim-majority areas.`,
      t`**Partition** means dividing one country into two or more; the Cabinet Mission (1946) tried to avoid it, and failed.`,
      t`Mountbatten's plan of 3 June 1947 divided British India; Pakistan and India became free on 14 and 15 August 1947.`,
    ],
    figure: F.partitionIdea,
    formal: [
      {
        title: "The elections of 1945–46",
        points: [
          t`After the war, elections to the central and provincial legislatures were held in the winter of 1945–46.`,
          t`The vote was limited: only about 10 to 12 per cent of the people could vote in the provincial elections.`,
          t`The Congress swept the general seats, those not reserved for Muslims.`,
          t`The Muslim League won all 30 Muslim seats at the Centre and most Muslim seats in the provinces.`,
          t`The League could now claim to speak for most Muslim voters, and it pressed its demand for Pakistan.`,
        ],
      },
      {
        title: "The Cabinet Mission, 1946",
        points: [
          t`In March 1946 Britain's Labour government sent three cabinet ministers to India: the **Cabinet Mission**.`,
          t`They were Lord Pethick-Lawrence, Sir Stafford Cripps and A. V. Alexander.`,
          t`They were to agree how Indians would frame a constitution, and to set up an interim government.`,
          t`The Mission rejected the League's demand for a separate, sovereign Pakistan.`,
          t`Its plan, announced on 16 May 1946, kept India united under a weak centre.`,
        ],
      },
      {
        title: "Three sections of provinces",
        figure: F.threeSections,
        points: [
          t`A **Union of India**, of British India and the princely states, would deal with foreign affairs, defence and communications.`,
          t`All other powers would stay with the provinces and the princely states.`,
          t`The provincial assemblies would be grouped into three **sections** to elect the Constituent Assembly.`,
          t`Section A: the Hindu-majority provinces, such as Madras, Bombay and the United Provinces.`,
          t`Section B: the Muslim-majority north-west, Punjab, Sind and the North-West Frontier Province.`,
          t`Section C: Bengal and Assam, in the north-east; each section could set up its own executive and legislature.`,
        ],
      },
      {
        title: "The plan breaks down",
        figure: F.groupingDispute,
        points: [
          t`At first all the major parties accepted the plan; the League accepted it in June 1946.`,
          t`But they read it in opposite ways.`,
          t`The League wanted **grouping**, the joining of provinces into sections, to be compulsory.`,
          t`It wanted Sections B and C to grow strong, with the right to leave the Union later.`,
          t`The Congress wanted each province to be free to decide whether to join a group.`,
          t`The Congress would not agree, so in July 1946 the League withdrew its acceptance of the plan.`,
        ],
      },
      {
        title: "The Constituent Assembly",
        figure: F.assemblyLadder,
        points: [
          t`A **Constituent Assembly** is a body chosen to frame a constitution.`,
          t`In July 1946 the provincial assemblies elected the members from the provinces; the people did not elect them directly.`,
          t`It first met on 9 December 1946, with Sachchidananda Sinha as provisional president.`,
          t`On 11 December 1946 it elected Rajendra Prasad as its president.`,
          t`On 13 December 1946 Nehru moved the **Objectives Resolution**, setting out the ideals of the future Constitution.`,
          t`The Muslim League boycotted the Assembly until partition.`,
        ],
      },
      {
        title: "Direct Action Day, 1946",
        figure: F.directAction,
        points: [
          t`After leaving the plan, the League called for **direct action**, open mass struggle, to win Pakistan.`,
          t`It named 16 August 1946 as **Direct Action Day**.`,
          t`That day riots broke out in Calcutta; they lasted several days and killed several thousand people.`,
          t`Violence spread to Noakhali in east Bengal and to Bihar later in 1946.`,
          t`By March 1947 it had spread to many parts of northern India, Punjab among them.`,
        ],
      },
      {
        title: "The Interim Government",
        points: [
          t`An **interim government** is a temporary one that runs a country until a permanent one takes over.`,
          t`On 2 September 1946 Congress leaders and others took office as an Interim Government, in the Viceroy's Executive Council.`,
          t`Jawaharlal Nehru was its vice-president; the Viceroy, Lord Wavell, stayed its president.`,
          t`The League joined it in October 1946, with Liaquat Ali Khan as finance member.`,
          t`The two sides quarrelled inside it, and the League still kept out of the Constituent Assembly.`,
        ],
      },
      {
        title: "Attlee's statement, February 1947",
        points: [
          t`On 20 February 1947 the British Prime Minister, Clement Attlee, announced that Britain would leave India.`,
          t`Power would pass into Indian hands by June 1948 at the latest.`,
          t`**Paramountcy** was Britain's supreme power over the princely states.`,
          t`Britain would not hand paramountcy over to any government of British India.`,
          t`Lord Mountbatten would replace Wavell as Viceroy; he arrived in March 1947.`,
        ],
      },
      {
        title: "The 3 June Plan",
        figure: F.june3Table,
        points: [
          t`Mountbatten soon judged that partition could not be avoided, and Congress leaders came to accept it.`,
          t`On 3 June 1947 he announced his plan: British India would become two **dominions**, India and Pakistan.`,
          t`A **dominion** is a fully self-governing country with the British king as its formal head.`,
          t`The Punjab and Bengal assemblies met in two parts, Muslim-majority districts and the rest; either part could vote to divide.`,
          t`The North-West Frontier Province and Sylhet district of Assam held a **referendum**, a direct vote of the people.`,
          t`Punjab and Bengal were divided; both referendums went for Pakistan, and boundary commissions would draw the borders.`,
        ],
      },
      {
        title: "Freedom on 14–15 August 1947",
        points: [
          t`Mountbatten brought the date of the handover forward, to 15 August 1947.`,
          t`In July 1947 the British Parliament passed the Indian Independence Act, which put the plan into law.`,
          t`Pakistan became independent on 14 August 1947, and India on 15 August 1947.`,
          t`Nehru became India's Prime Minister; Jinnah became Pakistan's Governor-General.`,
          t`Paramountcy lapsed: each princely state's ruler could accede to India or Pakistan, or, in law, stay independent.`,
        ],
      },
      {
        title: "The Radcliffe line",
        figure: F.freedomDates,
        points: [
          t`Sir Cyril Radcliffe, a British lawyer, chaired the boundary commissions for Punjab and Bengal.`,
          t`His boundary awards were published on 17 August 1947, two days after independence.`,
          t`Until then, many people did not know which country their homes would fall in.`,
        ],
      },
      {
        title: "Violence and migration",
        figure: F.partitionMigration,
        points: [
          t`Partition brought mass killing, worst of all in Punjab and Bengal.`,
          t`Several hundred thousand people were killed, and many women were abducted or raped.`,
          t`Millions were uprooted: about 15 million people crossed the new borders as refugees.`,
          t`Gandhi spent the winter of 1946–47 in Noakhali, walking from village to village to restore peace.`,
          t`On 15 August 1947 he was not at the celebrations in Delhi but in Calcutta, working for peace.`,
          t`In September 1947 his fast in Calcutta helped to stop the riots there.`,
        ],
      },
    ],
    worked: {
      figure: F.partitionOrder,
      prompt: t`Put these in order, earliest first: (a) the Interim Government took office; (b) the Cabinet Mission announced its plan; (c) Radcliffe's boundary awards were published; (d) the British Parliament passed the Indian Independence Act.`,
      steps: [
        t`(b) The Cabinet Mission announced its plan on 16 May 1946.`,
        t`(a) The Interim Government took office on 2 September 1946.`,
        t`(d) The Indian Independence Act was passed in July 1947.`,
        t`(c) Radcliffe's awards were published on 17 August 1947, after independence.`,
      ],
      answer: t`(b), (a), (d), (c).`,
    },
    visualSpec: t`A map of British India in 1946: a slider moves from the Cabinet Mission's three sections to the 3 June Plan, the votes in Punjab and Bengal, the referendums in the North-West Frontier Province and Sylhet, and the Radcliffe line of 17 August 1947.`,
  },
  misconceptions: [
    {
      id: "C16-M1",
      mistake: "Mixes up the Cabinet Mission plan (1946) with Mountbatten's plan (1947): thinks the Mission proposed partition, or that its sections decided who joined Pakistan.",
      remediation: "The Cabinet Mission rejected a separate Pakistan and planned one united India, with three sections of provinces. Partition came with Mountbatten's plan of 3 June 1947.",
      fallback: { kind: "none" },
    },
    {
      id: "C16-M2",
      mistake: "Thinks the princely states passed automatically to free India, or that their people voted on which country to join.",
      remediation: "Britain would not hand its paramountcy over the princely states to any new government. When it lapsed in 1947, each state's ruler could accede to India or Pakistan.",
      fallback: { kind: "none" },
    },
    {
      id: "C16-M3",
      mistake: "Mixes up the Cabinet Mission's three sections: puts Bengal and Assam in Section B, or the Muslim-majority north-west in Section C.",
      remediation: "Section A held the Hindu-majority provinces; Section B, Punjab, Sind and the North-West Frontier Province; Section C, Bengal and Assam.",
      fallback: { kind: "none" },
    },
    {
      id: "C16-M4",
      mistake: "Thinks the Constituent Assembly was set up only after independence, or was elected directly by all adult Indians.",
      remediation: "The provincial assemblies elected the Constituent Assembly in July 1946, under the Cabinet Mission plan. It first met on 9 December 1946, eight months before independence.",
      fallback: { kind: "none" },
    },
    {
      id: "C16-M5",
      mistake: "Takes Sachchidananda Sinha, the Constituent Assembly's provisional president, for its permanent president.",
      remediation: "Sachchidananda Sinha presided only at the start, as provisional president. On 11 December 1946 the Assembly elected Rajendra Prasad as its president.",
      fallback: { kind: "none" },
    },
    {
      id: "C16-M6",
      mistake: "Misreads the League's moves in 1946: thinks it rejected the Cabinet Mission plan from the start, or that it sat in the Constituent Assembly.",
      remediation: "The League accepted the plan in June 1946 and withdrew in July 1946. It boycotted the Constituent Assembly until partition, though it joined the Interim Government in October 1946.",
      fallback: { kind: "none" },
    },
    {
      id: "C16-M7",
      mistake: "Mixes up Attlee's statement and Mountbatten's plan: thinks Attlee fixed 15 August 1947, or that his statement came after the 3 June Plan.",
      remediation: "On 20 February 1947 Attlee said power would pass by June 1948 at the latest. Mountbatten's plan followed on 3 June 1947, and he brought the date forward to 15 August 1947.",
      fallback: { kind: "none" },
    },
    {
      id: "C16-M8",
      mistake: "Thinks the Radcliffe boundary was drawn early, as part of the 3 June Plan, and was known before independence.",
      remediation: "The 3 June Plan only set up boundary commissions. Sir Cyril Radcliffe's awards for Punjab and Bengal were published on 17 August 1947, two days after independence.",
      fallback: { kind: "none" },
    },
    {
      id: "C16-M9",
      mistake: "Thinks Punjab and Bengal decided on partition by referendum.",
      remediation: "The Punjab and Bengal assemblies voted, sitting in two parts. Referendums, direct votes of the people, were held in the North-West Frontier Province and in Sylhet district of Assam.",
      fallback: { kind: "none" },
    },
    {
      id: "C16-M10",
      mistake: "Thinks the communal violence of partition began only after the 3 June Plan or after independence.",
      remediation: "The killing began in 1946: in Calcutta on Direct Action Day, 16 August 1946, then in Noakhali and Bihar. Gandhi walked through Noakhali's villages that winter to restore peace.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C16-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice c26b4cc8" },
      stem: t`Consider the following statements about the Cabinet Mission plan of 1946: (1) It proposed a Union of India, of British India and the princely states, to deal with foreign affairs, defence and communications. (2) It grouped the provincial assemblies into three sections, with Bengal and Assam forming Section C. (3) The Muslim League rejected it as soon as it was announced. Which of the statements given above are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "statements" } },
      options: [
        { key: "A", text: t`1, 2 and 3`, correct: false, misconceptionId: "C16-M6", value: "all_three" },
        { key: "B", text: t`2 and 3 only`, correct: false, misconceptionId: "C16-M1", value: "two_and_three" },
        { key: "C", text: t`1 and 3 only`, correct: false, misconceptionId: "C16-M3", value: "one_and_three" },
        { key: "D", text: t`1 and 2 only`, correct: true, value: "one_and_two" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: the plan's Union of India covered British India and the princely states.`,
          t`Statement 2 is correct: Bengal and Assam formed Section C.`,
          t`Statement 3 is wrong: the League accepted the plan in June 1946 and withdrew only in July.`,
        ],
      },
    },
    {
      id: "C16-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2023 Apr 8d045579" },
      stem: t`Under Mountbatten's plan of 3 June 1947, which areas held a referendum to decide whether they would join Pakistan?`,
      verify: { kind: "value", inputs: {  }, params: { q: "referendum" } },
      options: [
        { key: "A", text: t`The North-West Frontier Province and Sylhet`, correct: true, value: "nwfp_sylhet" },
        { key: "B", text: t`Punjab and Bengal`, correct: false, misconceptionId: "C16-M9", value: "punjab_bengal" },
        { key: "C", text: t`The princely states of Hyderabad and Travancore`, correct: false, misconceptionId: "C16-M2", value: "hyderabad_travancore" },
        { key: "D", text: t`The provinces of Bengal and Assam`, correct: false, misconceptionId: "C16-M1", value: "bengal_assam" },
      ],
      solution: {
        steps: [
          t`Referendums were held in the North-West Frontier Province and in Sylhet district of Assam.`,
          t`Punjab and Bengal decided by votes in their assemblies, sitting in two parts.`,
          t`Princely rulers chose which country to join; the Cabinet Mission's sections had been dropped.`,
        ],
      },
    },
    {
      id: "C16-Q3",
      source: { kind: "authored" },
      stem: t`Put these events in order, earliest first: (a) Prime Minister Attlee announced that Britain would leave India; (b) the Constituent Assembly met for the first time; (c) the Muslim League observed Direct Action Day; (d) Mountbatten announced his plan to partition British India.`,
      verify: { kind: "value", inputs: {  }, params: { q: "order" } },
      options: [
        { key: "A", text: t`(b), (a), (d), (c)`, correct: false, misconceptionId: "C16-M10", value: "b_a_d_c" },
        { key: "B", text: t`(c), (b), (a), (d)`, correct: true, value: "c_b_a_d" },
        { key: "C", text: t`(c), (b), (d), (a)`, correct: false, misconceptionId: "C16-M7", value: "c_b_d_a" },
        { key: "D", text: t`(c), (a), (d), (b)`, correct: false, misconceptionId: "C16-M4", value: "c_a_d_b" },
      ],
      solution: {
        steps: [
          t`(c) Direct Action Day was 16 August 1946; (b) the Constituent Assembly first met on 9 December 1946.`,
          t`(a) Attlee made his statement on 20 February 1947.`,
          t`(d) Mountbatten announced his plan on 3 June 1947.`,
        ],
      },
    },
    {
      id: "C16-Q4",
      source: { kind: "authored" },
      stem: t`The Constituent Assembly of India first met in New Delhi on 9 December 1946. Which one of the following statements about it is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "assembly" } },
      options: [
        { key: "A", text: t`Members of the provincial legislative assemblies had elected its members from the provinces.`, correct: true, value: "provincial_assemblies" },
        { key: "B", text: t`All adult Indians had voted directly, in a general election, to choose its members.`, correct: false, misconceptionId: "C16-M4", value: "adult_franchise" },
        { key: "C", text: t`Sachchidananda Sinha, who chaired its first meeting, was made its permanent president.`, correct: false, misconceptionId: "C16-M5", value: "sinha_permanent" },
        { key: "D", text: t`Muslim League members took their seats at that first meeting.`, correct: false, misconceptionId: "C16-M6", value: "league_attended" },
      ],
      solution: {
        steps: [
          t`The provincial assemblies elected its members in July 1946; there was no direct election.`,
          t`Sachchidananda Sinha was only provisional president; Rajendra Prasad was elected president on 11 December 1946.`,
          t`The Muslim League boycotted the Assembly in 1946–47.`,
        ],
      },
    },
    {
      id: "C16-Q5",
      source: { kind: "authored" },
      stem: t`On 20 February 1947 the British Prime Minister, Clement Attlee, made a statement about India. What did he announce?`,
      verify: { kind: "value", inputs: {  }, params: { q: "attlee" } },
      options: [
        { key: "A", text: t`Britain would transfer its power over the princely states to a free India.`, correct: false, misconceptionId: "C16-M2", value: "states_to_india" },
        { key: "B", text: t`Britain would transfer power into Indian hands by June 1948.`, correct: true, value: "by_june_1948" },
        { key: "C", text: t`Britain would transfer power to two dominions on 15 August 1947.`, correct: false, misconceptionId: "C16-M7", value: "on_15_august" },
        { key: "D", text: t`Britain would transfer power to two countries, as the Cabinet Mission had planned.`, correct: false, misconceptionId: "C16-M1", value: "split_as_mission_planned" },
      ],
      solution: {
        steps: [
          t`Attlee said power would pass into Indian hands by a date not later than June 1948.`,
          t`The date 15 August 1947 was fixed later, by Mountbatten, after the 3 June Plan.`,
          t`He did not announce partition, and said paramountcy would not pass to any government of British India.`,
        ],
      },
    },
    {
      id: "C16-Q6",
      source: { kind: "authored" },
      stem: t`Gandhi spent several months walking from village to village in Noakhali, in east Bengal. Why did he go there?`,
      verify: { kind: "value", inputs: {  }, params: { q: "noakhali" } },
      options: [
        { key: "A", text: t`Hindu–Muslim riots had broken out there, and he went to restore peace.`, correct: true, value: "calm_riots" },
        { key: "B", text: t`Refugees were crossing the new border there, after independence.`, correct: false, misconceptionId: "C16-M10", value: "refugees_after_border" },
        { key: "C", text: t`He was campaigning in a referendum on whether Bengal should join Pakistan.`, correct: false, misconceptionId: "C16-M9", value: "referendum_campaign" },
        { key: "D", text: t`He was helping the boundary commission decide which villages went to Pakistan.`, correct: false, misconceptionId: "C16-M8", value: "boundary_commission" },
      ],
      solution: {
        steps: [
          t`Hindu–Muslim riots broke out in Noakhali in 1946, after the Calcutta killings.`,
          t`Gandhi walked through its villages that winter to restore peace, months before partition.`,
          t`Bengal held no referendum, and the boundary commissions came only in 1947.`,
        ],
      },
    },
  ],
};
