import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`A family has two earners and four children. Ten years later all six are earning and there is one baby. What happens to the family's savings?`,
    reveal: t`They rise, because more people earn and fewer depend on them. The same thing can happen to a whole country.`,
  },
  explanation: {
    intuition: [
      t`Children and the old depend on those who work: they are **dependants**.`,
      t`When births fall, the children become fewer while the workers are still many.`,
      t`Each worker then has fewer people to support, and money is left to save and invest.`,
    ],
    formal: [
      {
        title: "From falling births to growth",
        points: [
          t`Birth rates fall as a country passes through the demographic transition.`,
          t`So fewer children need support.`,
          t`The working-age group, 15 to 59, becomes large beside the dependants: the **dependency ratio** falls.`,
          t`Savings, investment and income rise. This growth is the **demographic dividend**.`,
        ],
        figure: F.dividendChain,
      },
      {
        title: "India's window",
        points: [
          t`The share of working age in India was 57.1% in 2001–10 and 60.5% in 2011–20.`,
          t`The Economic Survey projected it to peak at about 64% in 2021–30.`,
          t`After that it is projected to fall, as the workers of today grow old.`,
        ],
        figure: F.indiaDividend,
      },
      {
        title: "What the dividend gives, and needs",
        points: [
          t`Personal savings grow and can be invested.`,
          t`Parents of fewer children can spend more on educating each one.`,
          t`More women can join the workforce.`,
          t`Income per head rises.`,
          t`None of this is automatic: it needs good policies on education, health and jobs.`,
        ],
        figure: F.dividendUses,
      },
    ],
    worked: {
      prompt: t`Country A has 60% of its people of working age and country B 50%. Which has the better chance of a demographic dividend?`,
      steps: [
        t`A: 60 workers to 40 dependants = 1.5 to 1.`,
        t`B: 50 workers to 50 dependants = 1 to 1. Fewer workers support each dependant.`,
      ],
      answer: t`Country A, provided it gives its workers education, health care and jobs.`,
      figure: F.dividendWorked,
    },
    figure: F.dependency,
    visualSpec: t`Workers and dependants before and after; a chain of causes; India's working share by decade`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks more children bring the dividend.",
      remediation: "Children are dependants. The dividend comes when births fall and the workers outnumber the dependants.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks the dividend comes by itself once workers are many.",
      remediation: "Without schooling, health care and jobs, many young workers only mean many unemployed. Policy decides.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Counts old people or children as part of the working population.",
      remediation: "The working ages are taken as 15 to 59. Those below 15 and those of 60 and above are dependants.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M4",
      mistake: "Takes a higher dependency ratio as good for the economy.",
      remediation: "A high dependency ratio means many people for each worker to support, which leaves less to save.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks the dividend lasts for ever.",
      remediation: "Today's workers grow old. After some decades the elderly become many and the dividend ends.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`The demographic dividend is`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`money paid by each worker to support more dependants`, correct: false, misconceptionId: "C03-M4", value: "money_paid_each" },
        { key: "B", text: t`pension money paid to those who are 60 and above`, correct: false, misconceptionId: "C03-M3", value: "pension_money_paid" },
        { key: "C", text: t`growth in the economy when workers outnumber dependants`, correct: true, value: "growth_economy_when" },
        { key: "D", text: t`growth in the population when births rise every year`, correct: false, misconceptionId: "C03-M1", value: "growth_population_when" },
      ],
      solution: {
        steps: [
          t`Fewer births mean fewer young dependants.`,
          t`Workers become a larger share of the people.`,
          t`More earning and more saving make the economy grow: that extra growth is the dividend.`,
        ],
        figure: whole(F.dividendChain),
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`Which change starts a demographic dividend?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`A rise in the number of old people`, correct: false, misconceptionId: "C03-M3", value: "rise_number_old" },
        { key: "B", text: t`A rise in the dependency ratio`, correct: false, misconceptionId: "C03-M4", value: "rise_dependency_ratio" },
        { key: "C", text: t`A fall in the birth rate`, correct: true, value: "fall_birth_rate" },
        { key: "D", text: t`A rise in the birth rate`, correct: false, misconceptionId: "C03-M1", value: "rise_birth_rate" },
      ],
      solution: {
        steps: [
          t`When births fall, the group under 15 shrinks.`,
          t`The workers born earlier are still many.`,
          t`So the share of workers rises and the dependency ratio falls.`,
        ],
        figure: whole(F.dividendChain),
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`In a town, 6,000 people are of working age and 4,000 are dependants. How many workers are there for each dependant?`,
      verify: { kind: "value", inputs: { w: "6000", d: "4000" }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`0.67`, correct: false, misconceptionId: "C03-M4", value: "2/3" },
        { key: "B", text: t`2.5`, correct: false, misconceptionId: "C03-M3", value: "5/2" },
        { key: "C", text: t`0.6`, correct: false, misconceptionId: "C03-M1", value: "3/5" },
        { key: "D", text: t`1.5`, correct: true, value: "3/2" },
      ],
      solution: {
        steps: [
          t`Divide the workers by the dependants.`,
          t`6,000 ÷ 4,000 = 1.5.`,
          t`The higher this ratio, the lighter the load on each worker.`,
        ],
        figure: whole(F.dividendWorked),
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`Two countries both have 64% of their people of working age. One gains a dividend and the other has mass unemployment. What is the likely cause of the difference?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`One had more children than the other`, correct: false, misconceptionId: "C03-M1", value: "one_had_more" },
        { key: "B", text: t`One will have young workers for ever`, correct: false, misconceptionId: "C03-M5", value: "one_will_have" },
        { key: "C", text: t`Policies on education, health and jobs`, correct: true, value: "policies_education_health" },
        { key: "D", text: t`None: the dividend always comes by itself`, correct: false, misconceptionId: "C03-M2", value: "none_dividend_always" },
      ],
      solution: {
        steps: [
          t`The same share of workers gives both the same chance.`,
          t`The gain depends on schooling, health, and jobs for those workers.`,
          t`The benefits are not achieved automatically.`,
        ],
        figure: whole(F.dividendUses),
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Why is India's working-age share projected to fall after 2030 or so?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Many of today's workers will have grown old`, correct: true, value: "many_today_s" },
        { key: "B", text: t`It cannot fall: a dividend is permanent`, correct: false, misconceptionId: "C03-M5", value: "cannot_fall_dividend" },
        { key: "C", text: t`Old people will be counted as workers`, correct: false, misconceptionId: "C03-M3", value: "old_people_will" },
        { key: "D", text: t`Births will rise sharply after that year`, correct: false, misconceptionId: "C03-M1", value: "births_will_rise" },
      ],
      solution: {
        steps: [
          t`A dividend is a window of some decades.`,
          t`The large working group moves up the pyramid and crosses 60.`,
          t`The share of the elderly then rises, as it already has in many developed countries.`,
        ],
        figure: whole(F.indiaDividend),
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Many developed countries are raising the age of retirement. What is the main reason?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`The elderly are many and pensions are costly`, correct: true, value: "elderly_many_pensions" },
        { key: "B", text: t`Children are many and schools are costly`, correct: false, misconceptionId: "C03-M1", value: "children_many_schools" },
        { key: "C", text: t`Each worker has fewer people to support`, correct: false, misconceptionId: "C03-M4", value: "each_worker_has" },
        { key: "D", text: t`Workers there give a dividend by themselves`, correct: false, misconceptionId: "C03-M2", value: "workers_there_give" },
      ],
      solution: {
        steps: [
          t`People live longer, so the elderly are a growing share.`,
          t`Pensions and medical care weigh on fewer workers.`,
          t`Working for more years keeps people earning and eases the pressure on pension funds.`,
        ],
        figure: whole(F.dependency),
      },
    },
  ],
};
