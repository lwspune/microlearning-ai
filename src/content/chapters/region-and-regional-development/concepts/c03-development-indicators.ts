import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`Two villages have the same average income. In one, every family eats well. In the other, one family is rich and the rest go hungry. What did the average hide?`,
    reveal: t`How the income is shared. One number cannot tell us whether a region is truly developed.`,
  },
  explanation: {
    intuition: [
      t`Income is one sign of development.`,
      t`So are literacy, health and electricity.`,
      t`So are equality and a clean environment. No single sign is enough.`,
    ],
    formal: [
      {
        title: "Per capita income",
        points: [
          t`Take the region's total income.`,
          t`Divide it by the number of people.`,
          t`The result is the average income per head. A rise in population lowers it.`,
        ],
        figure: F.perCapita,
      },
      {
        title: "Reading three regions",
        points: [
          t`Region A has the highest income per head: about ₹15,000 against ₹10,000 and ₹5,000.`,
          t`It has the fewest people below the poverty line.`,
          t`It has the most people in towns. So A seems the most developed.`,
        ],
        figure: F.abc,
      },
      {
        title: "What an average hides",
        points: [
          t`Here everyone has the same.`,
          t`Here one person has nearly all. Yet the average is still 20.`,
        ],
        figure: F.averageHides,
      },
      {
        title: "Better signs, taken together",
        points: [
          t`The richer region usually earns less from primary work and more from services.`,
          t`The **Human Development Index (HDI)** joins income, education and length of life. It runs from 0 to 1.`,
        ],
        figure: F.hdiSectors,
      },
    ],
    worked: {
      prompt: t`Region P earns ₹600 crore and has 2 lakh people. Region Q earns ₹900 crore and has 6 lakh. Which has the higher per capita income?`,
      steps: [
        t`P: ₹600 crore ÷ 2 lakh = ₹30,000.`,
        t`Q: ₹900 crore ÷ 6 lakh = ₹15,000.`,
      ],
      answer: t`P, although its total income is smaller.`,
      figure: F.perCapitaWorked,
    },
    figure: F.manySigns,
    visualSpec: t`Development with six signs round it; income shared per head; the book's regions A, B and C; two villages with one average; HDI`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks the region with the larger total income is always the more developed.",
      remediation: "Divide by the number of people. A big total shared by many may be little for each.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks per capita income shows how income is shared.",
      remediation: "It is only an average. A few may hold most of the income.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks one indicator is enough to judge development.",
      remediation: "Income, literacy, health, equality and environment must be read together.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks a high share of primary work is a sign of high development.",
      remediation: "Developed regions usually earn most from services and little from primary work.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Reads a high poverty or dropout rate as a good sign.",
      remediation: "For some indicators lower is better: poverty, dropouts, infant deaths.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`A region earns ₹400 crore in a year and has 5,00,000 people. What is its per capita income?`,
      verify: { kind: "value", inputs: { y: "4000000000", p: "500000" }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`₹40,000`, correct: false, misconceptionId: "C03-M2", value: "40000" },
        { key: "B", text: t`₹800`, correct: false, misconceptionId: "C03-M3", value: "800" },
        { key: "C", text: t`₹8,000`, correct: true, value: "8000" },
        { key: "D", text: t`₹400 crore`, correct: false, misconceptionId: "C03-M1", value: "4000000000" },
      ],
      solution: {
        steps: [
          t`Per capita income = total income ÷ population.`,
          t`₹400,00,00,000 ÷ 5,00,000 = ₹8,000.`,
          t`This is an average. It does not say what each person really gets.`,
        ],
        figure: whole(F.perCapita),
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`Why is per capita income alone not a true sign of development?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`It rises with poverty, so a high figure is a bad sign`, correct: false, misconceptionId: "C03-M5", value: "rises_poverty_so" },
        { key: "B", text: t`It counts farming, which is the best sign of development`, correct: false, misconceptionId: "C03-M4", value: "counts_farming_which" },
        { key: "C", text: t`It hides how income is shared, and ignores health`, correct: true, value: "hides_how_income" },
        { key: "D", text: t`It ignores the total income, which alone shows development`, correct: false, misconceptionId: "C03-M1", value: "ignores_total_income" },
      ],
      solution: {
        steps: [
          t`Per capita income is an average.`,
          t`A few very rich people can raise it while most stay poor.`,
          t`It leaves out education, health, equality and environment.`,
        ],
        figure: whole(F.averageHides),
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`Region X: 14% below the poverty line and 45% in towns. Region Y: 48% and 16%. Which seems more developed?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Y, as its poverty figure is higher`, correct: false, misconceptionId: "C03-M5", value: "y_poverty_figure" },
        { key: "B", text: t`Y, as more of its people live off the land`, correct: false, misconceptionId: "C03-M4", value: "y_more_people" },
        { key: "C", text: t`X, as its town figure alone proves it`, correct: false, misconceptionId: "C03-M3", value: "x_town_figure" },
        { key: "D", text: t`X`, correct: true, value: "x_answer_3" },
      ],
      solution: {
        steps: [
          t`Fewer poor people is a good sign, so X does better there.`,
          t`More town dwellers usually means more industry and services.`,
          t`Both signs point to X, though more indicators would make it surer.`,
        ],
        figure: whole(F.abc),
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`What does the Human Development Index combine?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Total income and total area`, correct: false, misconceptionId: "C03-M1", value: "total_income_total" },
        { key: "B", text: t`Farm output and number of farmers`, correct: false, misconceptionId: "C03-M4", value: "farm_output_number" },
        { key: "C", text: t`Income, education and length of life`, correct: true, value: "income_education_length" },
        { key: "D", text: t`Income alone, for every country`, correct: false, misconceptionId: "C03-M3", value: "income_alone_every" },
      ],
      solution: {
        steps: [
          t`Development has several sides.`,
          t`The HDI puts three of them together in one number from 0 to 1.`,
          t`So it gives a fuller picture than income alone.`,
        ],
        figure: whole(F.hdiSectors),
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Region M gets 1% of its income from primary work and 65% from services; region N gets 14% and 56%. Which is likely to have the higher HDI?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`M`, correct: true, value: "m_answer_3" },
        { key: "B", text: t`N, as it depends more on primary work`, correct: false, misconceptionId: "C03-M4", value: "n_depends_more" },
        { key: "C", text: t`Whichever has the larger total income`, correct: false, misconceptionId: "C03-M1", value: "whichever_has_larger" },
        { key: "D", text: t`N, as a lower HDI is the better one`, correct: false, misconceptionId: "C03-M5", value: "n_lower_hdi" },
      ],
      solution: {
        steps: [
          t`Developed regions depend less on primary work and more on services.`,
          t`M fits this better.`,
          t`In the book's table their HDIs are 0.93 and 0.65.`,
        ],
        figure: whole(F.hdiSectors),
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Region P's income stays the same while its population doubles. What happens to its per capita income?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`It is halved`, correct: true, value: "halved_answer_3" },
        { key: "B", text: t`It stays the same, as total income is the same`, correct: false, misconceptionId: "C03-M1", value: "stays_same_total" },
        { key: "C", text: t`It stays the same, as each person's share is fixed`, correct: false, misconceptionId: "C03-M2", value: "stays_same_each" },
        { key: "D", text: t`It doubles, as there are more farmers`, correct: false, misconceptionId: "C03-M4", value: "doubles_there_more" },
      ],
      solution: {
        steps: [
          t`Per capita income = total income ÷ population.`,
          t`The same income is divided among twice as many people.`,
          t`So the average is half as much.`,
        ],
        figure: whole(F.perCapita),
      },
    },
  ],
};
