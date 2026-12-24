import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`India's Five-Year Plans ran from 1951 to 2017: 66 years. Twelve plans of five years make only 60. What filled the gap?`,
    reveal: t`Breaks between plans: three Annual Plans (1966–69); the Rolling Plan (1978–80), after the Fifth Plan was ended a year early; and two Annual Plans (1990–92). The 3 + 2 + 2 break years, less the Fifth's lost year, fill the 6.`,
  },
  explanation: {
    intuition: [
      t`A **Five-Year Plan** set India's targets and spending priorities for the next five years.`,
      t`The Planning Commission drew up twelve such plans, from 1951 to 2017.`,
      t`Each plan had a **focus**: the area it put first, such as farming, heavy industry or poverty.`,
      t`Some early plans rested on an economic **model**: a set of rules linking saving, investment and growth.`,
      t`Between some plans came breaks, filled by **Annual Plans**: plans made for one year at a time.`,
      t`Learn each plan as three things: its years, its focus and, for the first two, its model.`,
    ],
    figure: F.planTimeline,
    formal: [
      {
        title: "The First Plan (1951–56)",
        figure: F.firstPlan,
        points: [
          t`The First Plan came soon after Independence, to repair the damage of the Second World War and Partition.`,
          t`It gave top priority to agriculture, with irrigation and power projects such as dams.`,
          t`It was based on the **Harrod–Domar model**: the more a country saves and invests, the faster it grows.`,
          t`Food was short after Partition, so farming came first.`,
          t`The First Plan beat the growth target it had set.`,
        ],
      },
      {
        title: "The Second Plan (1956–61)",
        figure: F.secondPlan,
        points: [
          t`It was based on the **Mahalanobis model**, designed by the statistician P. C. Mahalanobis, often called the architect of Indian planning.`,
          t`It aimed at rapid industrialisation, putting **heavy and basic industries** first: steel, machines, chemicals.`,
          t`These make **capital goods**: machines and materials used to make other goods. Consumer goods came second.`,
          t`The **Industrial Policy Resolution of 1956** made the state responsible for new units in key industries, such as steel.`,
          t`The public sector steel plants at Bhilai, Durgapur and Rourkela were built in this plan.`,
          t`Its stated goal was a 'socialistic pattern of society'.`,
        ],
      },
      {
        title: "The Third Plan and a break",
        figure: F.thirdPlan,
        points: [
          t`The Third Plan (1961–66) aimed at a self-reliant, **self-generating** economy: one that grows on its own savings.`,
          t`It kept the stress on industry and also sought self-sufficiency in food grains.`,
          t`Many GK books call it the 'Gadgil Yojana'.`,
          t`It fell well short of its targets: wars with China (1962) and Pakistan (1965), then a severe drought.`,
          t`So three **Annual Plans** followed, from 1966 to 1969: the **plan holiday**.`,
          t`The **Green Revolution**, using high-yielding seeds, fertiliser and irrigation, began in these years.`,
        ],
      },
      {
        title: "The Fourth and Fifth Plans",
        figure: F.fourthFifth,
        points: [
          t`The Fourth Plan (1969–74) aimed at 'growth with stability and progressive achievement of self-reliance'.`,
          t`In 1969, its first year, 14 major private banks were **nationalised**: taken over by the government.`,
          t`The Fifth Plan (1974–79) aimed at removing poverty, **Garibi Hatao**, and at self-reliance.`,
          t`The Janata government ended the Fifth Plan in 1978, a year early.`,
          t`A **Rolling Plan** (1978–80) followed: a plan revised every year and carried forward one more year.`,
        ],
      },
      {
        title: "The Sixth and Seventh Plans",
        figure: F.sixthSeventh,
        points: [
          t`The Sixth Plan (1980–85) aimed at removing poverty.`,
          t`Its chief anti-poverty programme was the **IRDP** (Integrated Rural Development Programme): loans and subsidies for poor rural families to buy assets.`,
          t`The Seventh Plan (1985–90) stressed 'food, work and productivity'.`,
          t`Two Annual Plans (1990–92) followed, amid political change at the Centre.`,
          t`A **balance of payments crisis** also struck in 1991: India was running short of foreign currency to pay for imports.`,
          t`So the Eighth Plan began two years late, in 1992.`,
        ],
      },
      {
        title: "Plans after the 1991 reforms",
        figure: F.reforms1991,
        points: [
          t`The **1991 reforms** opened up the economy: **liberalisation** (fewer controls) and **privatisation** (a bigger role for private firms).`,
          t`They also brought **globalisation**, closer links with world trade; the three together are called **LPG**.`,
          t`The Eighth Plan (1992–97) was the first plan after these reforms; its main focus was human resource development.`,
          t`GK books often call its approach the 'Rao–Manmohan model', after Prime Minister P. V. Narasimha Rao and Finance Minister Manmohan Singh.`,
          t`The Ninth Plan (1997–2002), in India's 50th year of Independence, aimed at 'growth with social justice and equality'.`,
          t`The Tenth Plan (2002–07) set **monitorable targets**, goals whose progress can be measured, including 8% growth a year.`,
        ],
      },
      {
        title: "The last two plans",
        figure: F.lastPlans,
        points: [
          t`The Eleventh Plan (2007–12) was titled 'Towards Faster and More Inclusive Growth'.`,
          t`**Inclusive growth** is growth whose gains reach the poor and the regions left behind.`,
          t`The Twelfth Plan (2012–17) was titled 'Faster, More Inclusive and Sustainable Growth'.`,
          t`**Sustainable growth** does not use up the resources and environment that future generations will need.`,
          t`Tip: the Twelfth's title drops the Eleventh's 'Towards' and adds 'Sustainable'.`,
          t`The Twelfth was the last Five-Year Plan; NITI Aayog's longer-term vision documents came after it.`,
        ],
      },
    ],
    worked: {
      figure: F.c02Worked,
      prompt: t`A Five-Year Plan began in 1969, the year 14 major banks were nationalised. Which plan was it, what was its aim, and what came just before it?`,
      steps: [
        t`The First, Second and Third Plans ran from 1951 to 1966.`,
        t`Three Annual Plans, the plan holiday, filled 1966 to 1969.`,
        t`So the plan that began in 1969 was the Fourth Plan, which ran to 1974.`,
        t`Its aim was growth with stability and progressive achievement of self-reliance.`,
      ],
      answer: t`The Fourth Plan (1969–74), aiming at growth with stability and self-reliance; just before it came the plan holiday of 1966–69.`,
    },
    visualSpec: t`A timeline from 1951 to 2017: each plan is a block that opens to show its years, focus and model, with the three breaks shaded between them.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Swaps the First and Second Plans: puts the Mahalanobis model and heavy industry on the First.",
      remediation: "The First Plan (1951–56) used the Harrod–Domar model and put agriculture first. The Mahalanobis model and heavy industry came with the Second Plan.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Mixes up the two models: takes the Harrod–Domar model for the heavy-industry model.",
      remediation: "The Harrod–Domar model was behind the First Plan, which put agriculture first. The Second Plan's push for heavy industry came from the Mahalanobis model.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks the Second Plan's industrial push was for consumer goods.",
      remediation: "The Second Plan put heavy and basic industries first, such as steel and machines. Consumer goods came second.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Has the four aims in reverse order of time, putting the newest aim on the oldest plan.",
      remediation: "Garibi Hatao was the Fifth Plan's aim, food, work and productivity the Seventh's, social justice and equality the Ninth's, and inclusive growth the Eleventh's.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Swaps Garibi Hatao and inclusive growth, since both are about reaching the poor.",
      remediation: "Garibi Hatao was the Fifth Plan's aim (1974–79). 'Towards Faster and More Inclusive Growth' was the Eleventh Plan's title (2007–12).",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Swaps the aims of the Seventh and Ninth Plans.",
      remediation: "Food, work and productivity was the Seventh Plan's slogan (1985–90). Growth with social justice and equality was the Ninth Plan's aim (1997–2002).",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Mixes up the titles of the Eleventh and Twelfth Plans.",
      remediation: "The Eleventh was 'Towards Faster and More Inclusive Growth'. The Twelfth dropped 'Towards' and added 'Sustainable': 'Faster, More Inclusive and Sustainable Growth'.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Mixes the plan holiday of 1966–69 with the Rolling Plan of 1978–80, which followed the Fifth Plan.",
      remediation: "The plan holiday's three Annual Plans (1966–69) followed the Third Plan. The Rolling Plan (1978–80) followed the Fifth Plan, which was ended a year early.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Mixes the plan holiday of 1966–69 with the two Annual Plans of 1990–92, which followed the Seventh Plan.",
      remediation: "The plan holiday's three Annual Plans (1966–69) followed the Third Plan. Two more Annual Plans (1990–92) came between the Seventh and Eighth Plans.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Reads the Ninth Plan's 'growth with social justice and equality' as the inclusive-growth title.",
      remediation: "The Ninth Plan aimed at growth with social justice and equality. 'Towards Faster and More Inclusive Growth' was the Eleventh Plan's title.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-economy/2024 Apr 658eec5d" },
      stem: t`The Second Five-Year Plan (1956–61) was built on`,
      verify: { kind: "value", inputs: {  }, params: { q: "second" } },
      options: [
        { key: "A", text: t`the Mahalanobis model, with stress on heavy and basic industries`, correct: true, value: "mahal_heavy" },
        { key: "B", text: t`the Harrod–Domar model, with stress on agriculture and irrigation`, correct: false, misconceptionId: "C02-M1", value: "hd_agri" },
        { key: "C", text: t`the Harrod–Domar model, with stress on heavy and basic industries`, correct: false, misconceptionId: "C02-M2", value: "hd_heavy" },
        { key: "D", text: t`the Mahalanobis model, with stress on consumer goods industries`, correct: false, misconceptionId: "C02-M3", value: "mahal_consumer" },
      ],
      solution: {
        steps: [
          t`The Second Plan (1956–61) was based on the Mahalanobis model.`,
          t`It put heavy and basic industries first, such as steel and machines; consumer goods came second.`,
          t`The Harrod–Domar model, with its stress on agriculture, belonged to the First Plan.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-economy/2025 Apr 1ba5a265" },
      stem: t`Match each Five-Year Plan with its aim: (i) the Fifth Plan, (ii) the Seventh Plan, (iii) the Ninth Plan, (iv) the Eleventh Plan.`,
      verify: { kind: "value", inputs: {  }, params: { q: "slogans" } },
      options: [
        { key: "A", text: t`(i) faster and more inclusive growth, (ii) growth with social justice and equality, (iii) food, work and productivity, (iv) Garibi Hatao`, correct: false, misconceptionId: "C02-M4", value: "inc_sj_fwp_gh" },
        { key: "B", text: t`(i) faster and more inclusive growth, (ii) food, work and productivity, (iii) growth with social justice and equality, (iv) Garibi Hatao`, correct: false, misconceptionId: "C02-M5", value: "inc_fwp_sj_gh" },
        { key: "C", text: t`(i) Garibi Hatao, (ii) growth with social justice and equality, (iii) food, work and productivity, (iv) faster and more inclusive growth`, correct: false, misconceptionId: "C02-M6", value: "gh_sj_fwp_inc" },
        { key: "D", text: t`(i) Garibi Hatao, (ii) food, work and productivity, (iii) growth with social justice and equality, (iv) faster and more inclusive growth`, correct: true, value: "gh_fwp_sj_inc" },
      ],
      solution: {
        steps: [
          t`(i) The Fifth Plan (1974–79) took up Garibi Hatao. (ii) The Seventh (1985–90) stressed food, work and productivity.`,
          t`(iii) The Ninth (1997–2002) aimed at growth with social justice and equality.`,
          t`(iv) The Eleventh (2007–12) aimed at faster and more inclusive growth.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-economy/2026 Sep 4889bef2" },
      stem: t`Which Five-Year Plan was titled 'Towards Faster and More Inclusive Growth'?`,
      verify: { kind: "value", inputs: {  }, params: { q: "title11" } },
      options: [
        { key: "A", text: t`The Ninth Plan`, correct: false, misconceptionId: "C02-M10", value: "ninth" },
        { key: "B", text: t`The Eleventh Plan`, correct: true, value: "eleventh" },
        { key: "C", text: t`The Fifth Plan`, correct: false, misconceptionId: "C02-M5", value: "fifth" },
        { key: "D", text: t`The Twelfth Plan`, correct: false, misconceptionId: "C02-M7", value: "twelfth" },
      ],
      solution: {
        steps: [
          t`The Eleventh Plan (2007–12) was titled 'Towards Faster and More Inclusive Growth'.`,
          t`The Twelfth's title added 'sustainable'; the Ninth aimed at social justice and equality; the Fifth at Garibi Hatao.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Arrange these in the order they happened, earliest first: (1) a Five-Year Plan takes up Garibi Hatao (removal of poverty) as its aim; (2) the plan holiday, when three Annual Plans replace a Five-Year Plan; (3) a Five-Year Plan is built around food, work and productivity.`,
      verify: { kind: "value", inputs: {  }, params: { q: "order" } },
      options: [
        { key: "A", text: t`1, 3, 2`, correct: false, misconceptionId: "C02-M9", value: "o132" },
        { key: "B", text: t`2, 1, 3`, correct: true, value: "o213" },
        { key: "C", text: t`2, 3, 1`, correct: false, misconceptionId: "C02-M5", value: "o231" },
        { key: "D", text: t`1, 2, 3`, correct: false, misconceptionId: "C02-M8", value: "o123" },
      ],
      solution: {
        steps: [
          t`(2) The plan holiday's three Annual Plans ran from 1966 to 1969, after the Third Plan.`,
          t`(1) The Fifth Plan (1974–79) took up Garibi Hatao.`,
          t`(3) The Seventh Plan (1985–90) was built around food, work and productivity. So the order is 2, 1, 3.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/indian-economy/practice 1112727c" },
      stem: t`Which one of the following pairs of a Five-Year Plan and what marks it is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "third" } },
      options: [
        { key: "A", text: t`Seventh Plan: followed by the three Annual Plans of 1966–69`, correct: false, misconceptionId: "C02-M9", value: "seventh_holiday" },
        { key: "B", text: t`Third Plan: aimed at a self-reliant, self-generating economy`, correct: true, value: "third_selfreliant" },
        { key: "C", text: t`First Plan: based on the Mahalanobis model`, correct: false, misconceptionId: "C02-M1", value: "first_mahal" },
        { key: "D", text: t`Second Plan: put consumer goods industries first`, correct: false, misconceptionId: "C02-M3", value: "second_consumer" },
      ],
      solution: {
        steps: [
          t`The Third Plan (1961–66) aimed at a self-reliant, self-generating economy.`,
          t`The First Plan used the Harrod–Domar model; the Second put heavy industry, not consumer goods, first.`,
          t`The three Annual Plans of 1966–69 followed the Third Plan, not the Seventh.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-economy/practice 555a6ec6" },
      stem: t`Which one of the following pairs of a Five-Year Plan and what marks it is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "eighth" } },
      options: [
        { key: "A", text: t`Eighth Plan: the first Five-Year Plan after the 1991 reforms`, correct: true, value: "eighth_reforms" },
        { key: "B", text: t`Ninth Plan: its slogan was 'food, work and productivity'`, correct: false, misconceptionId: "C02-M6", value: "ninth_fwp" },
        { key: "C", text: t`Eleventh Plan: titled 'Faster, More Inclusive and Sustainable Growth'`, correct: false, misconceptionId: "C02-M7", value: "eleventh_sustainable" },
        { key: "D", text: t`Fifth Plan: followed by the three Annual Plans of 1966–69`, correct: false, misconceptionId: "C02-M8", value: "fifth_holiday" },
      ],
      solution: {
        steps: [
          t`The Eighth Plan (1992–97) was the first Five-Year Plan after the 1991 reforms.`,
          t`Food, work and productivity was the Seventh Plan's slogan; 'sustainable' was added in the Twelfth Plan's title.`,
          t`The Annual Plans of 1966–69 followed the Third Plan; the Fifth was followed by the Rolling Plan.`,
        ],
      },
    },
  ],
};
