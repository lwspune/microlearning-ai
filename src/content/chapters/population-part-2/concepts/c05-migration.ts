import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`You visit your grandparents' village for two weeks and come home. Have you migrated?`,
    reveal: t`No. Migration means moving to live or work in another place, for a season, for years or for good. A short visit is only travel.`,
  },
  explanation: {
    intuition: [
      t`People leave a **donor region**. What drives them out is a **push factor**: drought, few jobs, war.`,
      t`They reach a **recipient region**. What draws them is a **pull factor**: jobs, colleges, safety.`,
      t`The movement of people from one place to live in another is **migration**.`,
    ],
    formal: [
      {
        title: "Internal or external",
        points: [
          t`**Internal migration** stays within the country: from a village to Mumbai, or from one state to another.`,
          t`**External migration** crosses the country's border: from India to the USA.`,
        ],
        figure: F.internalExternal,
      },
      {
        title: "Short, long or permanent",
        points: [
          t`**Seasonal migration** is short and comes round every year, as when tribes move with their herds.`,
          t`Labourers who cut sugar cane in Maharashtra and go back afterwards are seasonal migrants too.`,
          t`**Long-term migration** lasts for years; the person returns only after a very long time.`,
          t`**Permanent migration** means the person never goes back to live.`,
        ],
        figure: F.durations,
      },
      {
        title: "Why people move",
        points: [
          t`Physical: drought, flood, earthquake or volcanic eruption.`,
          t`Economic: a job, a business, a better living.`,
          t`Social: marriage, education, health, or escape from discrimination.`,
          t`Political: war or unrest. Such migration is often **involuntary**, not by choice.`,
        ],
        figure: F.reasons,
      },
    ],
    worked: {
      prompt: t`Babanrao, a small farmer of Marathwada, lost his crops to drought, sold his land and moved to the nearby city, where he now works. Classify his migration.`,
      steps: [
        t`He stayed inside India, so it is internal migration, from rural to urban.`,
        t`Drought pushed him out: a physical cause.`,
        t`Work in the city drew him: an economic pull factor.`,
      ],
      answer: t`Internal, rural to urban migration, with drought as the push and work as the pull.`,
      figure: F.babanrao,
    },
    figure: F.pushPull,
    visualSpec: t`Donor and recipient regions with push and pull; internal and external moves; durations against time`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Swaps push and pull factors.",
      remediation: "A push factor is a trouble in the place left. A pull factor is an attraction in the place reached.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Calls every long-distance move external.",
      remediation: "External means crossing the country's border. Kashmir to Kerala is far, but still internal.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Calls any trip, such as a holiday, migration.",
      remediation: "Migration means moving to live or work elsewhere, even if only for a season. A holiday is travel.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Assumes migration is always permanent.",
      remediation: "Many migrants return: seasonal ones every year, long-term ones after many years.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Assumes people always migrate by choice.",
      remediation: "War, disaster or discrimination can force people out. That is involuntary migration.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M6",
      mistake: "Swaps donor and recipient regions.",
      remediation: "The donor region gives people, so they leave it. The recipient region receives them.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`Which of these is a pull factor?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Falling wages in the donor region`, correct: false, misconceptionId: "C05-M6", value: "falling_wages_donor" },
        { key: "B", text: t`Better jobs in a city`, correct: true, value: "better_jobs_city" },
        { key: "C", text: t`Drought in a village`, correct: false, misconceptionId: "C05-M1", value: "drought_village_3" },
        { key: "D", text: t`War in the home country`, correct: false, misconceptionId: "C05-M5", value: "war_home_country" },
      ],
      solution: {
        steps: [
          t`A pull factor attracts people to the new place.`,
          t`Better jobs in a city draw people in.`,
          t`Drought, war and lack of schools drive people out: push factors.`,
        ],
        figure: whole(F.pushPull),
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`Workers move to the sugar cane fields for the harvest and go back when it is over, every year. This is`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`permanent migration`, correct: false, misconceptionId: "C05-M4", value: "permanent_migration_3" },
        { key: "B", text: t`not migration, only travel`, correct: false, misconceptionId: "C05-M3", value: "not_migration_only" },
        { key: "C", text: t`external migration`, correct: false, misconceptionId: "C05-M2", value: "external_migration_3" },
        { key: "D", text: t`seasonal migration`, correct: true, value: "seasonal_migration_3" },
      ],
      solution: {
        steps: [
          t`They move to work, so it is migration.`,
          t`They return after the season and repeat it each year.`,
          t`Short-term migration that follows the seasons is seasonal migration.`,
        ],
        figure: whole(F.durations),
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`A family moves from Guwahati in Assam to Kochi in Kerala for work. This is`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`internal migration, within India`, correct: true, value: "internal_migration_within" },
        { key: "B", text: t`external migration, as the distance is great`, correct: false, misconceptionId: "C05-M2", value: "external_migration_distance" },
        { key: "C", text: t`not migration, as they are still Indians`, correct: false, misconceptionId: "C05-M3", value: "not_migration_still" },
        { key: "D", text: t`involuntary migration, as nobody likes to move`, correct: false, misconceptionId: "C05-M5", value: "involuntary_migration_nobody" },
      ],
      solution: {
        steps: [
          t`Both places are in India.`,
          t`Migration inside a country is internal, however long the distance.`,
          t`They chose to move for work, so it is voluntary.`,
        ],
        figure: whole(F.internalExternal),
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`People flee a war and take shelter in the neighbouring country. How is this migration classified?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`External and voluntary, with an economic cause`, correct: false, misconceptionId: "C05-M5", value: "external_voluntary_economic" },
        { key: "B", text: t`External, with war acting as the pull factor`, correct: false, misconceptionId: "C05-M1", value: "external_war_acting" },
        { key: "C", text: t`External and involuntary, with a political cause`, correct: true, value: "external_involuntary_political" },
        { key: "D", text: t`Internal and involuntary, as the country is near`, correct: false, misconceptionId: "C05-M2", value: "internal_involuntary_country" },
      ],
      solution: {
        steps: [
          t`They crossed a national border: external.`,
          t`They were forced to leave: involuntary.`,
          t`War is a political cause and a push factor.`,
        ],
        figure: whole(F.reasons),
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Many young people leave a dry village for a city. Which is the donor region, and why?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`The village, because people leave it`, correct: true, value: "village_because_people" },
        { key: "B", text: t`The city, because it gives people work`, correct: false, misconceptionId: "C05-M6", value: "city_because_gives" },
        { key: "C", text: t`The city, because it pushes people in`, correct: false, misconceptionId: "C05-M1", value: "city_because_pushes" },
        { key: "D", text: t`Neither, because they may visit home`, correct: false, misconceptionId: "C05-M3", value: "neither_because_may" },
      ],
      solution: {
        steps: [
          t`The donor region gives up people; here they leave the village.`,
          t`The city receives them, so it is the recipient region.`,
          t`Going home on visits does not change this.`,
        ],
        figure: whole(F.pushPull),
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Which statement about migration is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`It may last a season, some years or for ever`, correct: true, value: "may_last_season" },
        { key: "B", text: t`It is migration only if the person never returns`, correct: false, misconceptionId: "C05-M4", value: "migration_only_if" },
        { key: "C", text: t`It always happens by the person's own choice`, correct: false, misconceptionId: "C05-M5", value: "always_happens_person" },
        { key: "D", text: t`It includes a week's holiday by the sea`, correct: false, misconceptionId: "C05-M3", value: "includes_week_s" },
      ],
      solution: {
        steps: [
          t`Seasonal, long-term and permanent moves are all migration.`,
          t`It can be voluntary or forced.`,
          t`A holiday is travel, because the person does not go to live or work there.`,
        ],
        figure: whole(F.durations),
      },
    },
  ],
};
