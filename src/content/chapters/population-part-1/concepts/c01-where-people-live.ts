import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Asia has about 30% of the world's land. Does it have about 30% of the world's people?`,
    reveal: t`No, about twice that: close to 60% of all people live in Asia. People are not spread evenly over the earth.`,
  },
  explanation: {
    intuition: [
      t`**Population distribution** is the way people are spread over the earth's surface.`,
      t`The spread is very uneven: Asia has about 30% of the land but about 60% of the people (2019).`,
      t`Australia has about 6% of the land and less than 1% of the people.`,
    ],
    formal: [
      {
        title: "Counting people per square kilometre",
        points: [
          t`**Population density** is the number of people living on one unit of area, usually one square kilometre.`,
          t`Density = total population ÷ total area in sq km.`,
          t`So a country can have many people and still a low density, if it is very large.`,
        ],
        figure: F.densityIdea,
      },
      {
        title: "The pattern on the map",
        points: [
          t`People crowd together in South and East Asia, western Europe and the north-eastern United States.`,
          t`Snow-covered lands near the poles, such as northern Canada and Siberia, have few people.`,
          t`Hot deserts such as the Sahara and central Australia also have few people.`,
          t`The Amazon valley is a river valley, yet its dense forest keeps people few.`,
        ],
        figure: F.denseAndSparse,
      },
      {
        title: "Reading the book's dot map",
        points: [
          t`Each dot stands for a settlement with more than 200 people per sq km.`,
          t`Coasts and plains are thick with dots; high mountains are nearly blank.`,
          t`Antarctica has no permanent settlement, so it is missing from charts of population share.`,
        ],
        figure: F.populationMap,
      },
    ],
    worked: {
      prompt: t`In 2018 China had 142.8 crore people on 96 lakh sq km and India 135.3 crore on 32.9 lakh sq km. Which was more densely populated?`,
      steps: [
        t`The populations are nearly equal, so compare the areas: China's is about three times India's.`,
        t`China: 142.8 crore ÷ 96 lakh = about 149 people per sq km.`,
        t`India: 135.3 crore ÷ 32.9 lakh = about 411 people per sq km.`,
      ],
      answer: t`India, with about 411 people per sq km against China's 149.`,
      figure: F.densityWorked,
    },
    figure: F.continentShares,
    visualSpec: t`Continents' land and people shares as bars; a dot map; density as dots in equal squares`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Judges how crowded a place is by its total population, ignoring its area.",
      remediation: "A large total can be spread over a large area. Divide the population by the area before you call a place crowded.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Turns the density formula upside down, dividing area by population.",
      remediation: "Density tells how many people share one sq km, so the population goes on top: population ÷ area.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Assumes people are shared out in proportion to land, so more land always means more people.",
      remediation: "Land and people do not match: Asia has about 30% of the land and 60% of the people, Australia 6% of the land and under 1% of the people.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Assumes every river valley or warm, wet place is crowded.",
      remediation: "The Amazon valley is wet and well watered but thinly peopled: dense forest and an unhealthy climate keep people away.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Loses or adds a zero while changing lakhs and crores into plain numbers.",
      remediation: "1 lakh is 1,00,000 and 1 crore is 1,00,00,000, so 1 crore = 100 lakh. Write both numbers out before you divide.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`A district has 24 lakh people and an area of 6,000 sq km. What is its population density?`,
      verify: { kind: "value", inputs: { p: "2400000", a: "6000" }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`400 people per sq km`, correct: true, value: "400" },
        { key: "B", text: t`24,00,000 people per sq km`, correct: false, misconceptionId: "C01-M1", value: "2400000" },
        { key: "C", text: t`0.0025 people per sq km`, correct: false, misconceptionId: "C01-M2", value: "1/400" },
        { key: "D", text: t`40 people per sq km`, correct: false, misconceptionId: "C01-M5", value: "40" },
      ],
      solution: {
        steps: [
          t`Density = population ÷ area.`,
          t`24,00,000 ÷ 6,000 = 400.`,
          t`So 400 people live on each square kilometre, on average.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Region P has 90 lakh people on 1,50,000 sq km. Region Q has 40 lakh people on 10,000 sq km. Which region is more crowded?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Q, because 400 people share each sq km there`, correct: true, value: "q_because_400" },
        { key: "B", text: t`P, because it has 50 lakh more people in all`, correct: false, misconceptionId: "C01-M1", value: "p_because_has" },
        { key: "C", text: t`P, because its area divided by its people is less`, correct: false, misconceptionId: "C01-M2", value: "p_because_area" },
        { key: "D", text: t`P, because it has 15 times as much land`, correct: false, misconceptionId: "C01-M3", value: "p_because_has_15" },
      ],
      solution: {
        steps: [
          t`P: 90,00,000 ÷ 1,50,000 = 60 people per sq km.`,
          t`Q: 40,00,000 ÷ 10,000 = 400 people per sq km.`,
          t`Q has fewer people in all, but they are packed much closer.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Which statement about the continents in 2019 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Africa was the most crowded, with its 54 countries`, correct: false, misconceptionId: "C01-M1", value: "africa_most_crowded" },
        { key: "B", text: t`South America was crowded because the Amazon waters it`, correct: false, misconceptionId: "C01-M4", value: "south_america_crowded" },
        { key: "C", text: t`Asia had about 60% of the people on about 30% of the land`, correct: true, value: "asia_had_about" },
        { key: "D", text: t`Asia had about 30% of the people, matching its land`, correct: false, misconceptionId: "C01-M3", value: "asia_had_about_30" },
      ],
      solution: {
        steps: [
          t`The book's charts give Asia 29.2% of the land and 59.65% of the people.`,
          t`Africa had about 20% of the land and 17% of the people.`,
          t`South America had 12% of the land and 8.4% of the people, few of them in the Amazon forest.`,
        ],
        figure: whole(F.continentShares),
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Which of these places has few people even though a great river flows through it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`The Amazon basin`, correct: true, value: "amazon_basin_3" },
        { key: "B", text: t`The Ganga plain`, correct: false, misconceptionId: "C01-M4", value: "ganga_plain_3" },
        { key: "C", text: t`The Nile valley`, correct: false, misconceptionId: "C01-M3", value: "nile_valley_3" },
        { key: "D", text: t`Eastern China`, correct: false, misconceptionId: "C01-M1", value: "eastern_china_3" },
      ],
      solution: {
        steps: [
          t`The Ganga plain, the Nile valley and eastern China are among the most crowded places on earth.`,
          t`The Amazon basin is covered by dense equatorial forest with a hot, wet, unhealthy climate.`,
          t`So a river alone does not draw people.`,
        ],
        figure: whole(F.denseAndSparse),
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Two countries have equal populations, but the area of the first is four times that of the second. How do their densities compare?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`The first has one-fourth the density of the second`, correct: true, value: "first_has_one" },
        { key: "B", text: t`The first has four times the density of the second`, correct: false, misconceptionId: "C01-M2", value: "first_has_four" },
        { key: "C", text: t`Both have the same density, as their people are equal`, correct: false, misconceptionId: "C01-M1", value: "both_have_same" },
        { key: "D", text: t`The first must be the more crowded, having more land`, correct: false, misconceptionId: "C01-M3", value: "first_must_more" },
      ],
      solution: {
        steps: [
          t`Density = population ÷ area.`,
          t`With the same number on top, four times the area gives one-fourth the density.`,
          t`The same people spread over more land are less crowded.`,
        ],
        figure: whole(F.densityIdea),
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Why is Antarctica missing from a pie chart of the world's population by continent?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Its small population was counted with Australia's`, correct: false, misconceptionId: "C01-M1", value: "small_population_counted" },
        { key: "B", text: t`Its people live on the ice-free coast, uncounted`, correct: false, misconceptionId: "C01-M4", value: "people_live_ice" },
        { key: "C", text: t`It has no permanent human settlement`, correct: true, value: "has_no_permanent" },
        { key: "D", text: t`It has too little land to be shown`, correct: false, misconceptionId: "C01-M3", value: "has_too_little" },
      ],
      solution: {
        steps: [
          t`Antarctica has about 9% of the world's land, more than Europe.`,
          t`It is frozen all year, so nobody lives there permanently; only visiting scientists stay.`,
          t`With no permanent people, its share of population is zero.`,
        ],
      },
    },
  ],
};
