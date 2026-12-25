import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`India became independent on 15 August 1947, yet Lord Mountbatten, the last Viceroy, stayed on as its Governor-General until June 1948. How could a British lord head a free India?`,
    reveal: t`The Indian Independence Act 1947 made India a **dominion**: fully self-governing, with the British king as its formal head. The king's representative was a Governor-General, appointed on the Indian cabinet's advice. India became a republic on 26 January 1950.`,
  },
  explanation: {
    intuition: [
      t`After 1858 the Crown ruled India through the Viceroy, answering to a Secretary of State in London.`,
      t`The Viceroy's **executive council** ran the government, much like a cabinet of department heads.`,
      t`When it met with extra members to make laws, it was called the **legislative council**.`,
      t`From 1861 Parliament passed Acts that slowly let Indians into these councils.`,
      t`At first Indians were **nominated** (picked by the government); later some were **elected** (chosen by voters).`,
      t`Each Act gave Indians a little more say, until the Indian Independence Act of 1947.`,
    ],
    figure: F.viceroyCouncils,
    formal: [
      {
        title: "1861: Indians join the council",
        points: [
          t`In 1861 Parliament passed the **Indian Councils Act**, the first big reform under the Crown.`,
          t`For making laws, the Viceroy could add 6 to 12 members to his executive council.`,
          t`At least half were **non-official** members, people outside government service; some could be Indians.`,
          t`In 1862 Lord Canning nominated three Indians: the Raja of Benares, the Maharaja of Patiala and Sir Dinkar Rao.`,
          t`They were nominated by the Viceroy, not elected, and could not question the government.`,
        ],
      },
      {
        title: "1861: other changes",
        points: [
          t`The Act gave back to Bombay and Madras the law-making powers the 1833 Act had taken away.`,
          t`New legislative councils followed in other provinces, starting with Bengal in 1862.`,
          t`It recognised the **portfolio system**, begun by Canning in 1859: each councillor ran certain departments.`,
          t`The Viceroy could issue **ordinances**, laws made without the council, in an emergency.`,
          t`An ordinance lasted at most six months.`,
        ],
      },
      {
        title: "The Indian Councils Act 1892",
        points: [
          t`The 1892 Act added more members to the central and provincial councils; officials kept a majority.`,
          t`Bodies such as universities, municipalities and chambers of commerce could now recommend some non-official members.`,
          t`The government then nominated the people they recommended.`,
          t`This was **indirect election**: members picked through such bodies, not by voters. The Act avoided the word 'election'.`,
          t`Members could now discuss the budget and ask the government questions.`,
          t`They could not vote on the budget or ask follow-up questions.`,
        ],
      },
      {
        title: "The Morley–Minto reforms (1909)",
        figure: F.separateElectorate,
        points: [
          t`The **Indian Councils Act 1909** is named after John Morley, the Secretary of State, and Lord Minto, the Viceroy.`,
          t`It enlarged the councils: the central one's additional members grew from 16 to 60.`,
          t`Members could ask follow-up questions and move resolutions on the budget.`,
          t`Satyendra Prasad Sinha became the first Indian on the Viceroy's executive council, as its law member.`,
          t`A **separate electorate** gives a community its own seats, filled only by that community's voters.`,
          t`The Act gave Muslims separate electorates; it is often said to have 'legalised communalism'.`,
        ],
      },
      {
        title: "The Montagu–Chelmsford reforms (1919)",
        figure: F.dyarchyTree,
        points: [
          t`In August 1917 Edwin Montagu, the Secretary of State, announced the goal of **responsible government** for India.`,
          t`Responsible government means ministers who answer to an elected legislature.`,
          t`The **Government of India Act 1919** took a first step; Lord Chelmsford was the Viceroy.`,
          t`It divided subjects into central ones and provincial ones.`,
          t`Provincial subjects were divided again into **transferred** and **reserved** subjects.`,
          t`This double rule in the provinces is called **dyarchy**.`,
        ],
      },
      {
        title: "Dyarchy in the provinces",
        figure: F.dyarchyTable,
        points: [
          t`Transferred subjects, such as education, health and local government, went to ministers answerable to the legislature.`,
          t`Reserved subjects, such as police, law and order, and land revenue, stayed with the Governor and his executive council.`,
          t`The Governor's executive council did not answer to the legislature.`,
          t`Finance was reserved, so ministers depended on the Governor's side for money.`,
          t`Dyarchy worked badly, and the 1935 Act ended it in the provinces.`,
        ],
      },
      {
        title: "1919: changes at the Centre",
        points: [
          t`The Centre got a **bicameral** (two-house) legislature: the Council of State and the Legislative Assembly.`,
          t`Most members of both Houses were directly elected, by voters who met tests of property, tax or education.`,
          t`Direct election came to India for the first time.`,
          t`Separate electorates were extended to Sikhs, Indian Christians, Anglo-Indians and Europeans.`,
          t`A **High Commissioner for India** in London took over some of the Secretary of State's work.`,
        ],
      },
      {
        title: "The Government of India Act 1935",
        figure: F.threeLists,
        points: [
          t`The **Government of India Act 1935** planned an **All-India Federation** of the provinces and the princely states.`,
          t`The Federation needed the princes to join; they did not, so it never came into being.`,
          t`Powers were divided into three lists: federal, provincial and **concurrent** (shared by both).`,
          t`**Residuary powers**, over subjects in no list, went to the Governor-General (the Viceroy).`,
          t`It provided for **dyarchy at the Centre** too, but that part never came into force.`,
          t`A **Federal Court** was set up under the Act; it began work in 1937.`,
        ],
      },
      {
        title: "1935: autonomy for the provinces",
        points: [
          t`The Act ended dyarchy in the provinces and gave them **provincial autonomy**, from 1937.`,
          t`Under provincial autonomy, ministers answerable to elected assemblies ran all provincial subjects; the Governor kept special powers.`,
          t`Six of the eleven provinces got two-house legislatures.`,
          t`It gave special seats to more groups, among them women and labour.`,
          t`Burma was separated from India, from 1937.`,
          t`The Act provided for a Reserve Bank of India; the RBI itself opened in 1935, under a separate Act of 1934.`,
        ],
      },
      {
        title: "The Indian Independence Act 1947",
        figure: F.twoDominions1947,
        points: [
          t`The **Indian Independence Act 1947** was based on the Mountbatten plan of June 1947.`,
          t`From 15 August 1947 it made two independent dominions, India and Pakistan.`,
          t`The Viceroy's office ended; each dominion got a Governor-General, appointed on its own cabinet's advice.`,
          t`Each dominion's Constituent Assembly became sovereign: free to frame any constitution and repeal British laws.`,
          t`Until their new constitutions came, both were governed under the 1935 Act, as adapted.`,
          t`The king was allowed to drop the title 'Emperor of India'; he did so in 1948.`,
        ],
      },
      {
        title: "Six Acts at a glance",
        figure: F.sixActs,
        points: [
          t`1861: Indians nominated to the Viceroy's council for making laws.`,
          t`1892: indirect election, without the word; the budget could be discussed.`,
          t`1909: separate electorates for Muslims; the first Indian on the executive council.`,
          t`1919: dyarchy in the provinces; a two-house central legislature.`,
          t`1935: provincial autonomy; three lists; a Federation that never came into being.`,
          t`1947: two dominions from 15 August; India became a republic on 26 January 1950.`,
        ],
      },
    ],
    worked: {
      figure: F.crownActsOrder,
      prompt: t`Put these in order, earliest first: (a) dyarchy in the provinces; (b) Indians first nominated to the Viceroy's council for making laws; (c) a Federal Court begins work; (d) indirect election, with the word 'election' avoided.`,
      steps: [
        t`Indians were first nominated under the Indian Councils Act 1861: (b).`,
        t`Indirect election, without the word, came with the Indian Councils Act 1892: (d).`,
        t`Dyarchy in the provinces came with the Government of India Act 1919: (a).`,
        t`The Federal Court was set up under the 1935 Act and began work in 1937: (c).`,
      ],
      answer: t`(b), (d), (a), (c).`,
    },
    visualSpec: t`A timeline from 1861 to 1947: tapping each Act lights up who sat in the councils, how they were chosen, and what the provinces controlled.`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Puts elections too early: thinks members were elected under the 1861 Act, or directly elected before 1919.",
      remediation: "Elections came step by step: nomination only in 1861, indirect election (the word avoided) in 1892, indirect election, now named as such, in 1909, and direct election in 1919.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Dates separate electorates for Muslims to an Act other than 1909, most often to the 1919 Act.",
      remediation: "The Indian Councils Act 1909 (Morley–Minto) gave Muslims separate electorates. The 1919 Act extended them to Sikhs, Indian Christians, Anglo-Indians and Europeans.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Mixes up dyarchy in the provinces (1919) and provincial autonomy (1935), or puts either in another Act.",
      remediation: "The Government of India Act 1919 brought dyarchy to the provinces. The 1935 Act ended it there and gave the provinces autonomy, from 1937.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks the All-India Federation planned by the 1935 Act came into being.",
      remediation: "The Federation needed the princely states to join, and they did not, so it never came into being. Dyarchy at the Centre, part of the same plan, never came into force either.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Swaps reserved and transferred subjects: thinks education and health were reserved.",
      remediation: "Under dyarchy (1919), transferred subjects such as education and health went to ministers answerable to the legislature. Reserved subjects such as police and land revenue stayed with the Governor and his executive council.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Thinks the Indian Independence Act made India a republic in 1947.",
      remediation: "The 1947 Act made India a dominion, with the British king as its formal head. India became a republic on 26 January 1950, when its Constitution came into force.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M7",
      mistake: "Misdates the two-house central legislature, which came with the 1919 Act.",
      remediation: "The Government of India Act 1919 set up a two-house central legislature: the Council of State and the Legislative Assembly. Before that the Viceroy had a single legislative council.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M8",
      mistake: "Mixes up the Viceroy's two councils: thinks an Indian sat on the executive council from 1861.",
      remediation: "From 1861 Indians were nominated to the council for making laws. The first Indian on the executive council was Satyendra Prasad Sinha, its law member, in 1909.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M9",
      mistake: "Mixes up 1833 and 1861: thinks the 1861 Act took law-making powers away from Bombay and Madras.",
      remediation: "The Charter Act of 1833 took law-making powers away from Bombay and Madras. The Indian Councils Act 1861 gave them back.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C05-M10",
      mistake: "Thinks the Indian Independence Act 1947 set up the Constituent Assembly.",
      remediation: "The Constituent Assembly already existed: it first met on 9 December 1946. The 1947 Act made it sovereign, free to frame any constitution.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2021 Sep befebe04" },
      stem: t`Which one of these was a provision of the Indian Councils Act 1861?`,
      verify: { kind: "value", inputs: {  }, params: { q: "act1861" } },
      options: [
        { key: "A", text: t`Members of the provincial councils were chosen by election.`, correct: false, misconceptionId: "C05-M1", value: "provincial_elections" },
        { key: "B", text: t`The Viceroy could nominate Indians to his council for making laws.`, correct: true, value: "nominated_indians" },
        { key: "C", text: t`Bombay and Madras lost their power to make laws.`, correct: false, misconceptionId: "C05-M9", value: "bombay_madras_lost" },
        { key: "D", text: t`An Indian joined the Viceroy's executive council as law member.`, correct: false, misconceptionId: "C05-M8", value: "indian_exec_member" },
      ],
      solution: {
        steps: [
          t`The Indian Councils Act 1861 let the Viceroy nominate Indians as non-official members of his council for making laws.`,
          t`It gave Bombay and Madras back the law-making powers the 1833 Act had taken away.`,
          t`Election came only later, and the first Indian on the executive council came in 1909.`,
        ],
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`Which one of these did the Indian Councils Act 1909, the Morley–Minto reforms, bring in?`,
      verify: { kind: "value", inputs: {  }, params: { q: "act1909" } },
      options: [
        { key: "A", text: t`Direct election to the central legislature`, correct: false, misconceptionId: "C05-M1", value: "direct_central" },
        { key: "B", text: t`Dyarchy in the provinces`, correct: false, misconceptionId: "C05-M3", value: "provincial_dyarchy" },
        { key: "C", text: t`A two-house central legislature`, correct: false, misconceptionId: "C05-M7", value: "two_house_centre" },
        { key: "D", text: t`Separate electorates for Muslims`, correct: true, value: "separate_muslim" },
      ],
      solution: {
        steps: [
          t`The Indian Councils Act 1909 gave Muslims separate electorates: seats filled only by Muslim voters.`,
          t`Dyarchy in the provinces, the two-house central legislature and direct election all came in 1919.`,
        ],
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice f2da535f" },
      stem: t`Which one of these was a feature of the Government of India Act 1919, the Montagu–Chelmsford reforms?`,
      verify: { kind: "value", inputs: {  }, params: { q: "act1919" } },
      options: [
        { key: "A", text: t`It set up a two-house central legislature with directly elected members.`, correct: true, value: "two_house_centre" },
        { key: "B", text: t`It made education and health reserved subjects, kept by the Governor.`, correct: false, misconceptionId: "C05-M5", value: "education_reserved" },
        { key: "C", text: t`It replaced dyarchy in the provinces with provincial autonomy.`, correct: false, misconceptionId: "C05-M3", value: "autonomy_replaced" },
        { key: "D", text: t`It brought in separate electorates for Muslims for the first time.`, correct: false, misconceptionId: "C05-M2", value: "first_separate_muslim" },
      ],
      solution: {
        steps: [
          t`The 1919 Act set up the Council of State and the Legislative Assembly; most of their members were directly elected.`,
          t`Education and health were transferred subjects, run by ministers; provincial autonomy came in 1935.`,
          t`Separate electorates for Muslims dated from 1909; in 1919 they were extended to other groups.`,
        ],
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice ee162ce0" },
      stem: t`Which one of these statements about the Government of India Act 1935 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "act1935" } },
      options: [
        { key: "A", text: t`It brought dyarchy, with reserved and transferred subjects, to the provinces.`, correct: false, misconceptionId: "C05-M3", value: "provincial_dyarchy" },
        { key: "B", text: t`It set up a two-house central legislature for the first time.`, correct: false, misconceptionId: "C05-M7", value: "first_two_house" },
        { key: "C", text: t`It divided powers into federal, provincial and concurrent lists.`, correct: true, value: "three_lists" },
        { key: "D", text: t`Its All-India Federation, with the princely states, began in 1937.`, correct: false, misconceptionId: "C05-M4", value: "federation_1937" },
      ],
      solution: {
        steps: [
          t`The 1935 Act divided powers into federal, provincial and concurrent lists.`,
          t`Its All-India Federation never came into being, because the princes did not join.`,
          t`It ended dyarchy in the provinces, and the two-house central legislature dated from 1919.`,
        ],
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Which one of these was a provision of the Indian Independence Act 1947?`,
      verify: { kind: "value", inputs: {  }, params: { q: "act1947" } },
      options: [
        { key: "A", text: t`It made India and Pakistan two independent dominions.`, correct: true, value: "two_dominions" },
        { key: "B", text: t`It made India a sovereign republic with an elected President.`, correct: false, misconceptionId: "C05-M6", value: "sovereign_republic" },
        { key: "C", text: t`It set up a Constituent Assembly to frame India's constitution.`, correct: false, misconceptionId: "C05-M10", value: "assembly_set_up" },
        { key: "D", text: t`It ended dyarchy and gave the provinces autonomy for the first time.`, correct: false, misconceptionId: "C05-M3", value: "autonomy_first" },
      ],
      solution: {
        steps: [
          t`The Indian Independence Act 1947 made India and Pakistan two independent dominions from 15 August 1947.`,
          t`India became a republic only on 26 January 1950, under its Constitution.`,
          t`The Constituent Assembly had met since December 1946, and the provinces had had autonomy since 1937.`,
        ],
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Which one of these was a feature of the Indian Councils Act 1892?`,
      verify: { kind: "value", inputs: {  }, params: { q: "act1892" } },
      options: [
        { key: "A", text: t`Members could discuss the budget and ask questions.`, correct: true, value: "budget_questions" },
        { key: "B", text: t`Voters directly elected the council members for the first time.`, correct: false, misconceptionId: "C05-M1", value: "direct_first" },
        { key: "C", text: t`Muslims got separate electorates for the councils.`, correct: false, misconceptionId: "C05-M2", value: "separate_muslim" },
        { key: "D", text: t`A two-house central legislature was set up.`, correct: false, misconceptionId: "C05-M7", value: "two_house_centre" },
      ],
      solution: {
        steps: [
          t`The Indian Councils Act 1892 let council members discuss the budget and ask the government questions.`,
          t`Direct election and the two-house central legislature came in 1919; separate electorates for Muslims in 1909.`,
        ],
      },
    },
  ],
};
