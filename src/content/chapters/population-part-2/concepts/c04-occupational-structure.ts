import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`In 1901 about 72 of every 100 workers in India were in primary work. Was it still so in 2011?`,
    reveal: t`No, it was about 49 of every 100. Workers have been moving into factories, building work and services as the economy develops.`,
  },
  explanation: {
    intuition: [
      t`**Primary** work takes from nature: farming, fishing, mining.`,
      t`**Secondary** work makes goods in factories and workshops.`,
      t`**Tertiary** work gives services: trade, transport, teaching.`,
      t`**Quaternary** work deals in knowledge. As a country develops, its workers move up these steps.`,
    ],
    formal: [
      {
        title: "India's workers since 1901",
        points: [
          t`**Occupational structure** is the share of workers in each kind of work. In 1901 and 1951 about 72% of India's workers were in primary work.`,
          t`By 1991 it had begun to fall, and services had grown to about 20%.`,
          t`In 2011 the primary share was about 49%, secondary 23.5% and tertiary 27.5%.`,
        ],
        figure: F.indiaJobs,
      },
      {
        title: "Rural and urban populations",
        points: [
          t`In rural areas most people do primary work; villages are smaller and less crowded.`,
          t`In urban areas most workers do non-primary work.`,
          t`Each country fixes its own limits for calling a place urban.`,
        ],
        figure: F.ruralUrban,
      },
    ],
    worked: {
      prompt: t`Region X has 60% of its workers in primary, 15% in secondary and 25% in tertiary work. Region Y has 4%, 28% and 68%. Which is more developed?`,
      steps: [
        t`In X most people still depend directly on nature.`,
        t`In Y few farm; most are in services and factories.`,
        t`Industry and services can take in so many workers only in a developed economy.`,
      ],
      answer: t`Region Y.`,
      figure: F.jobsWorked,
    },
    figure: F.ladder,
    visualSpec: t`Rising steps of occupations; stacked columns of India's workers; rural and urban halves`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Takes a large primary share as a sign of development.",
      remediation: "A large share in farming usually means there are few factories and services to work in. The share falls with development.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Thinks a small farming share means a country grows little food.",
      remediation: "Machines let a few farmers grow much food. In developed countries few people farm, but output is high.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Puts an occupation in the wrong sector.",
      remediation: "Ask what the work gives: something straight from nature (primary), a manufactured good (secondary) or a service (tertiary).",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Separates rural from urban by population alone.",
      remediation: "What people do matters: an urban area has most of its workers in non-primary work, and the limits differ between countries.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`In which sector was the largest share of India's workers in 2011?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Tertiary, with about 72%, as few farmed`, correct: false, misconceptionId: "C04-M2", value: "tertiary_about_72" },
        { key: "B", text: t`Primary, with about 72%, as India developed`, correct: false, misconceptionId: "C04-M1", value: "primary_about_72" },
        { key: "C", text: t`Primary, with about 49%`, correct: true, value: "primary_about_49" },
        { key: "D", text: t`Secondary, with about 49%, as farming makes goods`, correct: false, misconceptionId: "C04-M3", value: "secondary_about_49" },
      ],
      solution: {
        steps: [
          t`The book's table gives 2011 as primary 48.96%, secondary 23.52% and tertiary 27.52%.`,
          t`The primary share was still the largest.`,
          t`But it had fallen from about 72% in 1901.`,
        ],
        figure: whole(F.indiaJobs),
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`Why is the percentage of people in agriculture low in developed countries?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Those countries grow almost no food of their own`, correct: false, misconceptionId: "C04-M2", value: "those_countries_grow" },
        { key: "B", text: t`Their economies are at an early stage of growth`, correct: false, misconceptionId: "C04-M1", value: "economies_early_stage" },
        { key: "C", text: t`Farm work there is counted as a tertiary service`, correct: false, misconceptionId: "C04-M3", value: "farm_work_there" },
        { key: "D", text: t`Machines do much of the farm work, and other jobs abound`, correct: true, value: "machines_do_much" },
      ],
      solution: {
        steps: [
          t`Machinery lets a few farmers work large areas.`,
          t`Industries and services offer better-paid jobs.`,
          t`So only a small share of workers stays in agriculture.`,
        ],
        figure: whole(F.ladder),
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`Which list has one primary, one secondary and one tertiary occupation, in that order?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Village work, city work, office work`, correct: false, misconceptionId: "C04-M4", value: "village_work_city" },
        { key: "B", text: t`Farming, mining, lumbering`, correct: false, misconceptionId: "C04-M1", value: "farming_mining_lumbering" },
        { key: "C", text: t`Fishing, cloth-making, banking`, correct: true, value: "fishing_cloth_making" },
        { key: "D", text: t`Banking, fishing, cloth-making`, correct: false, misconceptionId: "C04-M3", value: "banking_fishing_cloth" },
      ],
      solution: {
        steps: [
          t`Fishing takes a product straight from nature: primary.`,
          t`Cloth-making turns fibre into a product: secondary.`,
          t`Banking is a service: tertiary.`,
        ],
        figure: whole(F.ladder),
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`Between 1951 and 2011 the tertiary share of India's workers rose from about 17% to about 27%. This suggests that India's economy`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`was slipping back, with less farming`, correct: false, misconceptionId: "C04-M1", value: "slipping_back_less" },
        { key: "B", text: t`was no longer growing its own food`, correct: false, misconceptionId: "C04-M2", value: "no_longer_growing" },
        { key: "C", text: t`was moving its workers into mining`, correct: false, misconceptionId: "C04-M3", value: "moving_workers_into" },
        { key: "D", text: t`was developing, with more services`, correct: true, value: "developing_more_services" },
      ],
      solution: {
        steps: [
          t`As an economy develops, trade, transport and other services grow.`,
          t`They take in more workers.`,
          t`The falling primary share tells the same story.`,
        ],
        figure: whole(F.indiaJobs),
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`In general, an area is called urban when most of its working people are in`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`large farms, which show a developed place`, correct: false, misconceptionId: "C04-M1", value: "large_farms_which" },
        { key: "B", text: t`non-primary work, such as industry and services`, correct: true, value: "non_primary_work" },
        { key: "C", text: t`primary work, such as farming and fishing`, correct: false, misconceptionId: "C04-M3", value: "primary_work_such" },
        { key: "D", text: t`any work, once its people pass one lakh`, correct: false, misconceptionId: "C04-M4", value: "any_work_once" },
      ],
      solution: {
        steps: [
          t`Rural people mainly do primary work.`,
          t`Urban people mainly do non-primary work.`,
          t`Countries set their own population limits, but the kind of work is the general test.`,
        ],
        figure: whole(F.ruralUrban),
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`Country P has 70% of its workers in primary work and country Q has 5%. Which is the best conclusion?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Q is probably the more developed of the two`, correct: true, value: "q_probably_more" },
        { key: "B", text: t`P is probably the more developed of the two`, correct: false, misconceptionId: "C04-M1", value: "p_probably_more" },
        { key: "C", text: t`Q must be short of food for its own people`, correct: false, misconceptionId: "C04-M2", value: "q_must_short" },
        { key: "D", text: t`P must have the larger population of the two`, correct: false, misconceptionId: "C04-M4", value: "p_must_have" },
      ],
      solution: {
        steps: [
          t`A large primary share goes with an agrarian economy.`,
          t`A small one goes with industry and services.`,
          t`So Q is probably more developed; the shares say nothing about total population.`,
        ],
        figure: whole(F.jobsWorked),
      },
    },
  ],
};
