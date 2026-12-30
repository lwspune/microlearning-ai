import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`Kerala had 1,084 females per 1,000 males in Census 2011, but Mumbai only 832. Are more girls born in Kerala?`,
    reveal: t`That is not the main reason. Many working men leave Kerala for jobs abroad, while many men come to Mumbai alone to work. Migration changes the sex ratio at both ends.`,
  },
  explanation: {
    intuition: [
      t`The **donor region** loses people.`,
      t`The **recipient region** gains them, so its density rises. Migration changes both places.`,
    ],
    formal: [
      {
        title: "Donor and recipient compared",
        points: [
          t`The number of people falls in the donor region and rises in the recipient one.`,
          t`Mostly people of working age move, so the donor keeps more children and old people.`,
          t`Often men move first: the donor's sex ratio rises and the recipient's falls.`,
          t`Schools and houses lie unused in one place while services are strained in the other.`,
        ],
        figure: F.donorRecipient,
      },
      {
        title: "The sex ratio on the map",
        points: [
          t`Kerala had 1,084 females per 1,000 males in Census 2011: many of its men work abroad.`,
          t`Women are fewer than men in cities that draw workers.`,
          t`Mumbai had 832 and Pune 948.`,
        ],
        figure: F.ratioMap,
      },
      {
        title: "What the city gains and suffers",
        points: [
          t`Housing falls short, so slums grow and land becomes costly.`,
          t`Water supply and transport are overloaded.`,
          t`Farmland round the city is built over.`,
          t`But the city also gains workers.`,
          t`People from many places bring new ideas, so research, technology and the economy grow.`,
        ],
        figure: F.cityEffects,
      },
    ],
    worked: {
      prompt: t`Young men leave village P in large numbers to work in city Q. How will the age-sex pyramids of P and Q change?`,
      steps: [
        t`In P the bars for men of about 20 to 40 become short, so its sex ratio rises.`,
        t`In Q the same bars become long, so its sex ratio falls and its working share rises.`,
      ],
      answer: t`P shows a gap and Q a bulge among young men.`,
      figure: F.twoPyramids,
    },
    figure: F.twoTanks,
    visualSpec: t`A thinned and a crowded tank; a map of three sex ratios; a comparison table; two pyramids`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Thinks the sex ratio rises in the place men move to.",
      remediation: "The ratio is females per 1,000 males. Where men arrive, males rise, so the ratio falls.",
      fallback: { kind: "concept", id: "C02" },
    },
    {
      id: "C06-M2",
      mistake: "Thinks the donor region is left with mostly young workers.",
      remediation: "Working-age people are the ones who go. Children and the old stay behind.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Sees only harm, or only good, in migration for a city.",
      remediation: "A city gains workers, ideas and growth, but its housing, water and transport come under strain.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M4",
      mistake: "Swaps the effects on the donor and recipient regions.",
      remediation: "The donor loses people and its services lie unused. The recipient gains people and its services are strained.",
      fallback: { kind: "concept", id: "C05" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "authored" },
      stem: t`Men of working age leave a region in large numbers. What happens to its sex ratio?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`It falls`, correct: false, misconceptionId: "C06-M1", value: "falls_answer_3" },
        { key: "B", text: t`It cannot change at all`, correct: false, misconceptionId: "C06-M3", value: "cannot_change_all" },
        { key: "C", text: t`It becomes equal to the city's`, correct: false, misconceptionId: "C06-M4", value: "becomes_equal_city" },
        { key: "D", text: t`It rises`, correct: true, value: "rises_answer_3" },
      ],
      solution: {
        steps: [
          t`Sex ratio = females per 1,000 males.`,
          t`Fewer males are left, while the females are about the same.`,
          t`So the ratio rises, as in Kerala (1,084 in Census 2011).`,
        ],
        figure: whole(F.donorRecipient),
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "authored" },
      stem: t`Which is a likely effect of migration on a recipient city?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Housing falls short and slums grow`, correct: true, value: "housing_falls_short" },
        { key: "B", text: t`Houses and schools lie empty and unused`, correct: false, misconceptionId: "C06-M4", value: "houses_schools_lie" },
        { key: "C", text: t`Only children and old people are left`, correct: false, misconceptionId: "C06-M2", value: "only_children_old" },
        { key: "D", text: t`Women soon far outnumber men`, correct: false, misconceptionId: "C06-M1", value: "women_soon_far" },
      ],
      solution: {
        steps: [
          t`People arrive faster than houses can be built.`,
          t`Land becomes costly, and many must live in slums.`,
          t`Empty houses and a missing working age group are effects on the donor region.`,
        ],
        figure: whole(F.cityEffects),
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "authored" },
      stem: t`After heavy out-migration, which groups form a larger share of a donor region's people?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Children and the elderly`, correct: true, value: "children_elderly_3" },
        { key: "B", text: t`Men and women of 20 to 40`, correct: false, misconceptionId: "C06-M2", value: "men_women_20" },
        { key: "C", text: t`New arrivals looking for work`, correct: false, misconceptionId: "C06-M4", value: "new_arrivals_looking" },
        { key: "D", text: t`Males, as women leave first`, correct: false, misconceptionId: "C06-M1", value: "males_women_leave" },
      ],
      solution: {
        steps: [
          t`Mostly people of working age move out for jobs.`,
          t`Children and old people stay behind.`,
          t`So their share of the remaining population rises.`,
        ],
        figure: whole(F.twoPyramids),
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Mumbai had a sex ratio of 832 in Census 2011. What best explains so low a figure?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Its people are mostly children`, correct: false, misconceptionId: "C06-M2", value: "people_mostly_children" },
        { key: "B", text: t`Many men came alone to work there`, correct: true, value: "many_men_came" },
        { key: "C", text: t`Many women came alone to work there`, correct: false, misconceptionId: "C06-M1", value: "many_women_came" },
        { key: "D", text: t`Many men left it to work elsewhere`, correct: false, misconceptionId: "C06-M4", value: "many_men_left" },
      ],
      solution: {
        steps: [
          t`832 means only 832 females for 1,000 males.`,
          t`Mumbai draws workers from all over India, and many men come without their families.`,
          t`So males outnumber females.`,
        ],
        figure: whole(F.ratioMap),
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "authored" },
      stem: t`Which of these is a gain that migration brings to a recipient region?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`New ideas and research from a mix of people`, correct: true, value: "new_ideas_research" },
        { key: "B", text: t`None, for migration only harms a city`, correct: false, misconceptionId: "C06-M3", value: "none_migration_only" },
        { key: "C", text: t`Less use of its water supply and transport`, correct: false, misconceptionId: "C06-M4", value: "less_use_water" },
        { key: "D", text: t`A smaller share of people of working age`, correct: false, misconceptionId: "C06-M2", value: "smaller_share_people" },
      ],
      solution: {
        steps: [
          t`People from different places exchange ideas and skills.`,
          t`Such cities become centres of research and new technology.`,
          t`Its services are strained, not relieved, and its working share goes up.`,
        ],
        figure: whole(F.cityEffects),
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "authored" },
      stem: t`Town M's population falls, its schools lie half empty, and its elderly are many. Town N's rents soar and its trains are packed. Which is likely?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`N gains nothing at all from its migrants`, correct: false, misconceptionId: "C06-M3", value: "n_gains_nothing" },
        { key: "B", text: t`M's workers stayed, and its elderly moved to N`, correct: false, misconceptionId: "C06-M2", value: "m_s_workers" },
        { key: "C", text: t`M is a donor region and N a recipient region`, correct: true, value: "m_donor_region" },
        { key: "D", text: t`M is a recipient region and N a donor region`, correct: false, misconceptionId: "C06-M4", value: "m_recipient_region" },
      ],
      solution: {
        steps: [
          t`M has lost people, and its services are unused: a donor region.`,
          t`N has gained people, and its services are strained: a recipient region.`,
          t`The elderly are many in M because the workers left.`,
        ],
        figure: whole(F.twoTanks),
      },
    },
  ],
};
