import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`One city had 3,250 births in a year and another had 3,000. Can you say which has the higher birth rate?`,
    reveal: t`Not yet. You also need each city's population. A birth rate counts births for every 1,000 people, so that places of different size can be compared.`,
  },
  explanation: {
    intuition: [
      t`A population is like the water in a tank. **Births** add to it.`,
      t`**Deaths** take away from it.`,
      t`**Migration** does both: people move in and people move out.`,
    ],
    formal: [
      {
        title: "Crude birth and death rates",
        points: [
          t`Rates are counted for every 1,000 people, so that big and small places can be compared.`,
          t`**Crude birth rate (CBR)** = live births in a year ÷ total population × 1,000.`,
          t`**Crude death rate (CDR)** = deaths in a year ÷ total population × 1,000.`,
          t`They are called crude because they ignore age: children and the very old are counted too.`,
        ],
        figure: F.perThousand,
      },
      {
        title: "Comparing countries",
        points: [
          t`Niger's birth rate was 46.5 in 2017 and its death rate 8.5: a wide gap, so very fast growth.`,
          t`India's gap was narrower (18.1 and 7.2), and Sweden's narrower still (11.5 and 9.1).`,
          t`In Greece deaths (11.6) were more than births (8.2), so its own population was shrinking.`,
        ],
        figure: F.ratesByCountry,
      },
      {
        title: "Growth and growth rate",
        points: [
          t`Start from the earlier population.`,
          t`The present population minus the earlier one is the **population growth**.`,
          t`Growth is positive when the number rises and negative when it falls.`,
          t`**Growth rate** = growth ÷ earlier population × 100, a percentage.`,
        ],
        figure: F.growthBars,
      },
    ],
    worked: {
      prompt: t`In 2019 a city of 2,23,000 people had 3,250 births and 2,986 deaths. Find its CBR and CDR. Leaving migration aside, is it growing?`,
      steps: [
        t`Both rates divide by the same population, 2,23,000, and multiply by 1,000.`,
        t`CBR = 3,250 ÷ 2,23,000 × 1,000 = 14.57.`,
        t`CDR = 2,986 ÷ 2,23,000 × 1,000 = 13.39.`,
        t`Births are more than deaths, by about 1.2 per 1,000.`,
      ],
      answer: t`CBR 14.57, CDR 13.39 per 1,000: the city is growing slowly.`,
      figure: F.cbrWorked,
    },
    figure: F.populationTank,
    visualSpec: t`A tank filled and drained; rates per 1,000; bars by country; growth as an added piece`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Takes the birth or death rate as a percentage, multiplying by 100 instead of 1,000.",
      remediation: "Crude birth and death rates are per 1,000 people. Only the growth rate is a percentage, per 100.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Leaves migration out, treating births and deaths as the only causes of population change.",
      remediation: "There are three components of change: births, deaths and migration. A town can grow by people moving in even if births are few.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks a population grows only when the birth rate rises.",
      remediation: "What matters is the gap. If the death rate falls while the birth rate stays the same, the population also grows.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Divides the growth by the present population instead of the earlier one.",
      remediation: "The growth rate measures the change from where the population started, so divide by the earlier population.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Uses births or deaths alone as the change in population.",
      remediation: "Natural change is births minus deaths. Take both before you say how many people were added.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`A town of 50,000 people had 900 live births in a year. What was its crude birth rate?`,
      verify: { kind: "value", inputs: { b: "900", p: "50000" }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`900 per 1,000`, correct: false, misconceptionId: "C04-M5", value: "900" },
        { key: "B", text: t`17.7 per 1,000`, correct: false, misconceptionId: "C04-M4", value: "9000/509" },
        { key: "C", text: t`18 per 1,000`, correct: true, value: "18" },
        { key: "D", text: t`1.8 per 1,000`, correct: false, misconceptionId: "C04-M1", value: "9/5" },
      ],
      solution: {
        steps: [
          t`CBR = live births ÷ total population × 1,000.`,
          t`900 ÷ 50,000 = 0.018.`,
          t`0.018 × 1,000 = 18 births for every 1,000 people.`,
        ],
        figure: whole(F.perThousand),
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`A region's population rose from 4,00,000 to 4,60,000 in ten years. What was its growth rate for the decade?`,
      verify: { kind: "value", inputs: { a: "400000", b: "460000" }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`13%`, correct: false, misconceptionId: "C04-M4", value: "300/23" },
        { key: "B", text: t`150%`, correct: false, misconceptionId: "C04-M1", value: "150" },
        { key: "C", text: t`115%`, correct: false, misconceptionId: "C04-M5", value: "115" },
        { key: "D", text: t`15%`, correct: true, value: "15" },
      ],
      solution: {
        steps: [
          t`Growth = 4,60,000 − 4,00,000 = 60,000.`,
          t`Growth rate = growth ÷ earlier population × 100.`,
          t`60,000 ÷ 4,00,000 × 100 = 15%.`,
        ],
        figure: whole(F.growthBars),
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`In a country the birth rate has stayed at 40 for years, but the death rate has fallen from 38 to 20. What happens to its population?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`It falls, because fewer deaths are recorded`, correct: false, misconceptionId: "C04-M5", value: "falls_because_fewer" },
        { key: "B", text: t`It grows by exactly 20% every year`, correct: false, misconceptionId: "C04-M1", value: "grows_exactly_20" },
        { key: "C", text: t`It grows faster than before`, correct: true, value: "grows_faster_than" },
        { key: "D", text: t`It stays level, as births have not risen`, correct: false, misconceptionId: "C04-M3", value: "stays_level_births" },
      ],
      solution: {
        steps: [
          t`Before, births were ahead of deaths by 40 − 38 = 2 per 1,000.`,
          t`Now they are ahead by 40 − 20 = 20 per 1,000, which is 2% a year.`,
          t`A falling death rate alone makes a population grow.`,
        ],
        figure: whole(F.populationTank),
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`Which set lists all the components of population change?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Births and deaths only`, correct: false, misconceptionId: "C04-M2", value: "births_deaths_only" },
        { key: "B", text: t`Birth rate only`, correct: false, misconceptionId: "C04-M3", value: "birth_rate_only" },
        { key: "C", text: t`Births, marriages and literacy`, correct: false, misconceptionId: "C04-M5", value: "births_marriages_literacy" },
        { key: "D", text: t`Births, deaths and migration`, correct: true, value: "births_deaths_migration" },
      ],
      solution: {
        steps: [
          t`Births add people and deaths take them away.`,
          t`People also move in and move out: migration.`,
          t`Literacy and marriage describe a population but do not themselves change its number.`,
        ],
        figure: whole(F.populationTank),
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`In 2017 Greece had a crude birth rate of 8.2 and a crude death rate of 11.6. Leaving migration aside, its population was`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`steady, as its birth rate had not changed`, correct: false, misconceptionId: "C04-M3", value: "steady_birth_rate" },
        { key: "B", text: t`shrinking by 3.4 for every 1,000 people`, correct: true, value: "shrinking_3_4" },
        { key: "C", text: t`growing by 8.2 for every 1,000 people`, correct: false, misconceptionId: "C04-M5", value: "growing_8_2" },
        { key: "D", text: t`shrinking by 3.4 for every 100 people`, correct: false, misconceptionId: "C04-M1", value: "shrinking_3_4_every" },
      ],
      solution: {
        steps: [
          t`Natural change = birth rate − death rate.`,
          t`8.2 − 11.6 = −3.4 per 1,000.`,
          t`The minus sign means a decline.`,
        ],
        figure: whole(F.ratesByCountry),
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`Last year a town had 500 births and 500 deaths, yet its population rose by 1,200. What explains the rise?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`More people moved into the town than left it`, correct: true, value: "more_people_moved" },
        { key: "B", text: t`Nothing can: births and deaths were equal`, correct: false, misconceptionId: "C04-M2", value: "nothing_can_births" },
        { key: "C", text: t`Its birth rate must have gone up that year`, correct: false, misconceptionId: "C04-M3", value: "birth_rate_must" },
        { key: "D", text: t`The growth rate used the wrong population`, correct: false, misconceptionId: "C04-M4", value: "growth_rate_used" },
      ],
      solution: {
        steps: [
          t`Births and deaths cancel out here: natural change is zero.`,
          t`The only other component is migration.`,
          t`So 1,200 more people came in than went out.`,
        ],
        figure: whole(F.populationTank),
      },
    },
  ],
};
