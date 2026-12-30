import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Two countries have the same population. One needs thousands of new schools, the other needs hospitals for the old. What picture would show you this at a glance?`,
    reveal: t`A population pyramid. It shows how many people there are in each age group, so you can see at once whether children or old people are many.`,
  },
  explanation: {
    intuition: [
      t`A **population pyramid** is a graph with a bar for each age group.`,
      t`Males are on the left and females on the right.`,
      t`Children are at the base, and the old are at the top, the **apex**.`,
      t`The longer a bar, the more people in that age group.`,
    ],
    formal: [
      {
        title: "Three types of pyramid",
        points: [
          t`**Expansive:** a broad base and a narrow top. There are many children, and fewer people survive to each higher age.`,
          t`It goes with high birth and death rates: a young, developing country.`,
          t`**Constrictive:** the base is narrower than the bars above it, and the top is broad.`,
          t`It goes with low birth and death rates: fewer young people, more elderly.`,
          t`**Stationary:** nearly equal bars up to old age. Birth and death rates are both very low, so numbers hardly change.`,
        ],
        figure: F.threePyramids,
      },
      {
        title: "Reading who needs what",
        points: [
          t`Many children (under 15) means spending on schools, food and child health.`,
          t`A large middle (15 to 59) means many workers.`,
          t`Many people of 60 and above means higher spending on medical care and pensions.`,
        ],
        figure: F.ageBands,
      },
    ],
    worked: {
      prompt: t`A country's pyramid has a narrow base and a broad apex. Name its type and say what the government will spend more on.`,
      steps: [
        t`The narrow base means few births, so the share of children is small.`,
        t`The broad apex means many people live to old age, so the elderly are many.`,
      ],
      answer: t`It is a constrictive pyramid; medical care and pensions for the elderly will cost more.`,
      figure: F.pyramidWorked,
    },
    figure: F.pyramidParts,
    visualSpec: t`A labelled pyramid; the three types side by side; age bands coloured by who works`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Reads a pyramid upside down, taking the base as the old and the apex as the children.",
      remediation: "The base is the youngest group, 0 to 5 years; age rises as you go up. A broad base means many children.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Swaps the names expansive and constrictive.",
      remediation: "Expansive has an expanding, broad base: many children. Constrictive has a constricted, narrow base: few children.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Takes the shape as a sign of the country's total population.",
      remediation: "The shape shows the share of each age group, not the total. A small country can have an expansive pyramid.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks a broad base always goes with a rich, long-lived population.",
      remediation: "A broad base means a high birth rate, usual in developing countries. Long lives show at the top, as a broad apex.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Takes the two sides of the pyramid as two countries or two years.",
      remediation: "The left side is males and the right side females of the same population.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`What does a broad base in a population pyramid show?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`A large number of children`, correct: true, value: "large_number_children" },
        { key: "B", text: t`A large number of old people`, correct: false, misconceptionId: "C01-M1", value: "large_number_old" },
        { key: "C", text: t`A large total population`, correct: false, misconceptionId: "C01-M3", value: "large_total_population" },
        { key: "D", text: t`A long average length of life`, correct: false, misconceptionId: "C01-M4", value: "long_average_length" },
      ],
      solution: {
        steps: [
          t`The base stands for the youngest age groups.`,
          t`A long bar there means many children, so the birth rate is high.`,
          t`The elderly are shown at the apex.`,
        ],
        figure: whole(F.pyramidParts),
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Which type of pyramid is shown here?`,
      figure: F.quizPyramid,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Expansive`, correct: true, value: "expansive_answer_3" },
        { key: "B", text: t`Constrictive`, correct: false, misconceptionId: "C01-M2", value: "constrictive_answer_3" },
        { key: "C", text: t`Stationary`, correct: false, misconceptionId: "C01-M3", value: "stationary_answer_3" },
        { key: "D", text: t`Two countries compared`, correct: false, misconceptionId: "C01-M5", value: "two_countries_compared" },
      ],
      solution: {
        steps: [
          t`The base is the longest bar and each bar above is shorter.`,
          t`A broad base with a narrowing apex is the expansive type.`,
          t`Constrictive has a narrow base; stationary has bars of nearly equal length.`,
        ],
        figure: whole(F.threePyramids),
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Which description fits a constrictive pyramid?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Few old people, many children, a low birth rate`, correct: false, misconceptionId: "C01-M1", value: "few_old_people" },
        { key: "B", text: t`Equal bars, showing a very small population`, correct: false, misconceptionId: "C01-M3", value: "equal_bars_showing" },
        { key: "C", text: t`A narrow base, a broad apex, low birth and death rates`, correct: true, value: "narrow_base_broad" },
        { key: "D", text: t`A broad base, a narrow apex, high birth and death rates`, correct: false, misconceptionId: "C01-M2", value: "broad_base_narrow" },
      ],
      solution: {
        steps: [
          t`Constricted means squeezed: the base is narrow.`,
          t`So births are few and the elderly are many.`,
          t`Both birth and death rates are low, as in many developed countries.`,
        ],
        figure: whole(F.threePyramids),
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`A country has a broad apex in its pyramid. On what will it probably have to spend more?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Medical care for the elderly`, correct: true, value: "medical_care_elderly" },
        { key: "B", text: t`Primary schools for children`, correct: false, misconceptionId: "C01-M1", value: "primary_schools_children" },
        { key: "C", text: t`Care for its large families`, correct: false, misconceptionId: "C01-M4", value: "care_large_families" },
        { key: "D", text: t`Food for a rising population`, correct: false, misconceptionId: "C01-M3", value: "food_rising_population" },
      ],
      solution: {
        steps: [
          t`The apex shows the people of 60 and above.`,
          t`If it is broad, the elderly are a large share.`,
          t`They need more medical care and pensions.`,
        ],
        figure: whole(F.ageBands),
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`The bars of a pyramid are almost equal from the base up to old age. What does this tell you?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Birth and death rates are very low, so growth is tiny`, correct: true, value: "birth_death_rates" },
        { key: "B", text: t`Birth and death rates are high, so few grow old`, correct: false, misconceptionId: "C01-M4", value: "birth_death_rates_high" },
        { key: "C", text: t`The base is expanding, so growth is very fast`, correct: false, misconceptionId: "C01-M2", value: "base_expanding_so" },
        { key: "D", text: t`Two countries have equal numbers of people`, correct: false, misconceptionId: "C01-M5", value: "two_countries_have" },
      ],
      solution: {
        steps: [
          t`Nearly equal bars mean each group is about as large as the one above it.`,
          t`So few die young and few are born.`,
          t`This is the stationary type: the population hardly grows.`,
        ],
        figure: whole(F.threePyramids),
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`In a population pyramid, what do the bars to the left and right of the middle line show?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Old people and children of each year`, correct: false, misconceptionId: "C01-M1", value: "old_people_children" },
        { key: "B", text: t`The total population and its growth`, correct: false, misconceptionId: "C01-M3", value: "total_population_growth" },
        { key: "C", text: t`Males and females of each age group`, correct: true, value: "males_females_each" },
        { key: "D", text: t`The population of two different years`, correct: false, misconceptionId: "C01-M5", value: "population_two_different" },
      ],
      solution: {
        steps: [
          t`The middle axis gives the age groups.`,
          t`The left side shows males and the right side females.`,
          t`So the pyramid gives both the age and the sex composition of one population.`,
        ],
        figure: whole(F.pyramidParts),
      },
    },
  ],
};
