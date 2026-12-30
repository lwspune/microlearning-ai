import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`Census 2011 gave India a sex ratio of 943. Does this mean 943 women in every 1,000 people?`,
    reveal: t`No. In India it means 943 females for every 1,000 males, so females were a little under half of the people.`,
  },
  explanation: {
    intuition: [
      t`Take 1,000 males of a place.`,
      t`Count the females that match them. In India there were 943.`,
      t`The **sex ratio** is the number of females for every 1,000 males.`,
    ],
    formal: [
      {
        title: "Reading a sex ratio",
        points: [
          t`1,000 means equal numbers; above it, females are more, and below it, males are more.`,
          t`The book gives a world average of 990 females per 1,000 males.`,
          t`The highest ratios, about 1,162, are in countries such as Latvia, Estonia, Russia and Ukraine.`,
          t`The lowest, 667, is in Saudi Arabia. In general Asia has low ratios.`,
        ],
        figure: F.ratioLine,
      },
      {
        title: "Who counts as literate",
        points: [
          t`In India, the literacy rate is worked out for people above seven years of age.`,
          t`A **literate** person can read, write and do arithmetic with understanding.`,
          t`Every country has its own definition, so compare literacy rates with care.`,
        ],
        figure: F.literacyTest,
      },
      {
        title: "Literacy and development",
        points: [
          t`Around the world women are less often literate than men: 83% against 90% in 2016.`,
          t`Where everyone is literate, as in Central Asia, the gap disappears.`,
          t`The gap is wide in Southern Asia and Sub-Saharan Africa, which had the lowest rate of all.`,
          t`Literacy shows living standards, the status of women, and the reach of schools, so it is an indicator of development.`,
        ],
        figure: F.literacyBars,
      },
    ],
    worked: {
      prompt: t`A town has 60,000 males and 54,000 females. What is its sex ratio in the Indian way?`,
      steps: [
        t`Sex ratio = females ÷ males × 1,000 = 54,000 ÷ 60,000 × 1,000.`,
        t`54,000 ÷ 60,000 = 0.9, and 0.9 × 1,000 = 900.`,
      ],
      answer: t`900 females per 1,000 males.`,
      figure: F.keralaMumbai,
    },
    figure: F.sexRatioIdea,
    visualSpec: t`Two bars for males and females; ratio bars against a line at 1,000; literacy bars`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Turns the sex ratio round, counting males per 1,000 females.",
      remediation: "In India females go on top: females ÷ males × 1,000. Below 1,000, females are fewer.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Takes the sex ratio as females per 1,000 people.",
      remediation: "The 1,000 are males, not people. With 943 females for 1,000 males, there are 1,943 people in the group.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks being able to sign or read a little counts as literacy.",
      remediation: "Literacy needs reading, writing and arithmetic, all with understanding.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Includes small children when working out the literacy rate.",
      remediation: "Children up to seven are still learning, so India counts only people above seven.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks literacy tells nothing about a country's economy or society.",
      remediation: "Literacy depends on schools, incomes and the status of women, so it rises with development and helps it too.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`A district has 5,00,000 males and 4,60,000 females. What is its sex ratio?`,
      verify: { kind: "value", inputs: { m: "500000", f: "460000" }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`920`, correct: true, value: "920" },
        { key: "B", text: t`1,087`, correct: false, misconceptionId: "C02-M1", value: "25000/23" },
        { key: "C", text: t`479`, correct: false, misconceptionId: "C02-M2", value: "2875/6" },
        { key: "D", text: t`40`, correct: false, misconceptionId: "C02-M5", value: "40" },
      ],
      solution: {
        steps: [
          t`Sex ratio = females ÷ males × 1,000.`,
          t`4,60,000 ÷ 5,00,000 = 0.92.`,
          t`0.92 × 1,000 = 920 females per 1,000 males.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Kerala's sex ratio in Census 2011 was 1,084. This means that Kerala had`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`more males than females`, correct: false, misconceptionId: "C02-M1", value: "more_males_than" },
        { key: "B", text: t`1,084 females in every 1,084 people`, correct: false, misconceptionId: "C02-M2", value: "n_1_084_females" },
        { key: "C", text: t`a high income in every family`, correct: false, misconceptionId: "C02-M5", value: "high_income_every" },
        { key: "D", text: t`more females than males`, correct: true, value: "more_females_than" },
      ],
      solution: {
        steps: [
          t`In India the ratio is females per 1,000 males.`,
          t`1,084 is above 1,000.`,
          t`So females were more than males in Kerala.`,
        ],
        figure: whole(F.ratioLine),
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`For India's literacy rate, which of these people is counted as literate?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`A man of 40 with a good income who has never learnt to read`, correct: false, misconceptionId: "C02-M5", value: "man_40_good" },
        { key: "B", text: t`A woman of 40 who reads, writes and calculates with understanding`, correct: true, value: "woman_40_who" },
        { key: "C", text: t`A man of 40 who can sign his name but cannot read or write`, correct: false, misconceptionId: "C02-M3", value: "man_40_who" },
        { key: "D", text: t`A child of 5 who knows the alphabet and can count to ten`, correct: false, misconceptionId: "C02-M4", value: "child_5_who" },
      ],
      solution: {
        steps: [
          t`The person must be above seven.`,
          t`They must be able to read, write and do arithmetic, with understanding.`,
          t`Signing a name, knowing letters or earning well is not enough.`,
        ],
        figure: whole(F.literacyTest),
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Why is literacy treated as an indicator of social and economic development?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`It counts the children below seven who go to school`, correct: false, misconceptionId: "C02-M4", value: "counts_children_below" },
        { key: "B", text: t`It reflects schools, living standards and women's status`, correct: true, value: "reflects_schools_living" },
        { key: "C", text: t`It is the same as the income of each person in the country`, correct: false, misconceptionId: "C02-M5", value: "same_income_each" },
        { key: "D", text: t`It tells how many females there are for every 1,000 people`, correct: false, misconceptionId: "C02-M2", value: "tells_how_many" },
      ],
      solution: {
        steps: [
          t`Where incomes, schools and women's status are better, more people are literate.`,
          t`Literate people in turn work more productively.`,
          t`So literacy is both a cause and a result of development.`,
        ],
        figure: whole(F.literacyBars),
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`The 2016 graph gives adult literacy as 80% for men and 63% for women in Southern Asia, and 100% for both in Central Asia. What does it suggest?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Children under seven were counted in Central Asia`, correct: false, misconceptionId: "C02-M4", value: "children_under_seven" },
        { key: "B", text: t`The gap between men and women closes when all are literate`, correct: true, value: "gap_between_men" },
        { key: "C", text: t`More women than men are literate in Southern Asia`, correct: false, misconceptionId: "C02-M1", value: "more_women_than" },
        { key: "D", text: t`Schools and women's status do not affect literacy`, correct: false, misconceptionId: "C02-M5", value: "schools_women_s" },
      ],
      solution: {
        steps: [
          t`In Southern Asia the gap is 17 points, against women.`,
          t`In Central Asia both rates are 100%, so there is no gap.`,
          t`Full literacy leaves neither men nor women behind.`,
        ],
        figure: whole(F.literacyBars),
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`In India the lower age limit for working out the literacy rate is`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`seven years`, correct: true, value: "seven_years_3" },
        { key: "B", text: t`no limit: every person is counted`, correct: false, misconceptionId: "C02-M4", value: "no_limit_every" },
        { key: "C", text: t`the age of the first signature`, correct: false, misconceptionId: "C02-M3", value: "age_first_signature" },
        { key: "D", text: t`the age of the first job`, correct: false, misconceptionId: "C02-M5", value: "age_first_job" },
      ],
      solution: {
        steps: [
          t`Very young children are only beginning to learn.`,
          t`So the census leaves out children up to about seven.`,
          t`The literacy rate is the percentage of literates among those above seven.`,
        ],
        figure: whole(F.literacyTest),
      },
    },
  ],
};
