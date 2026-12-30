import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`A country's birth rate does not change at all, yet its population suddenly shoots up. How?`,
    reveal: t`Its death rate fell. Better medicine and food keep people alive while births stay high. This is stage 2 of the demographic transition, the population explosion.`,
  },
  explanation: {
    intuition: [
      t`As a country develops, its birth and death rates change. This change is the **demographic transition**.`,
      t`First the death rate falls while births stay high, so numbers shoot up.`,
      t`Later the birth rate falls too, and growth slows.`,
      t`In the end both rates are low.`,
      t`The birth rate may even drop below the death rate.`,
    ],
    formal: [
      {
        title: "Stages 1 and 2",
        points: [
          t`**Stage 1, high stationary:** birth and death rates are both high, so the population hardly grows.`,
          t`Most people farm, families are big, and disease and poor food keep deaths high. No country is here today.`,
          t`**Stage 2, early expanding:** medicine and health care improve, so the death rate falls quickly.`,
          t`The birth rate stays high, as families have not yet changed.`,
          t`The wide gap makes the fastest growth of all: the **population explosion**.`,
        ],
        figure: F.stagesOneTwo,
      },
      {
        title: "Stages 3, 4 and 5",
        points: [
          t`**Stage 3, late expanding:** the birth rate now falls too, as people plan their families; growth slows but goes on.`,
          t`Incomes, education and secondary and tertiary work all grow in this stage.`,
          t`**Stage 4, low stationary:** both rates are low and almost equal, so growth is very small.`,
          t`Living standards are high and epidemics such as cholera are gone.`,
          t`**Stage 5, declining:** the birth rate drops to the death rate or below it, and old people become many.`,
        ],
        figure: F.stagesThreeFive,
      },
      {
        title: "The book's example countries",
        points: [
          t`Stage 2: Niger, Congo and Uganda.`,
          t`Stage 3: China. India is also passing through stage 3.`,
          t`Stage 4: the United States.`,
          t`Stage 5: Sweden and Finland.`,
        ],
        figure: F.stageCountries,
      },
    ],
    worked: {
      prompt: t`A country has a birth rate of 7 and a death rate of 8 per 1,000. Which stage is it in?`,
      steps: [
        t`The birth rate, 7, is below the death rate, 8. Only stage 5 has births below deaths, so the search can stop here.`,
        t`Check stage 1: there both rates are high, near 40. These are low.`,
        t`Check stage 4: there both are low but births are not below deaths.`,
        t`Stages 2 and 3 have births well above deaths.`,
      ],
      answer: t`Stage 5, the declining stage.`,
      figure: F.stageTest,
    },
    figure: F.transitionGraph,
    visualSpec: t`The five-stage graph; paired columns for each stage; a map of example countries`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Thinks the population explosion comes from a rising birth rate.",
      remediation: "In stage 2 the birth rate stays about the same. The population shoots up because the death rate falls.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C05-M2",
      mistake: "Mixes up stage 1 and stage 4 or 5 because growth is small in all of them.",
      remediation: "Growth is small in stage 1 because both rates are high, and in stage 4 because both are low. Look at the size of the rates, not only the gap.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Thinks the population falls as soon as the birth rate begins to fall, in stage 3.",
      remediation: "In stage 3 births fall but are still above deaths, so the population goes on growing, only more slowly.",
      fallback: { kind: "concept", id: "C04" },
    },
    {
      id: "C05-M4",
      mistake: "Swaps the features of an early stage with those of a late one, such as big families with high income.",
      remediation: "Early stages go with farming, big families and poor health care; late stages with services, small families and many old people.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M5",
      mistake: "Orders the stages wrongly, with the birth rate falling before the death rate.",
      remediation: "The death rate falls first, in stage 2, because medicine spreads quickly. Family size changes later, in stage 3.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`What makes the population grow so fast in stage 2 of the demographic transition?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Both rates are low, so more people survive`, correct: false, misconceptionId: "C05-M2", value: "both_rates_low" },
        { key: "B", text: t`The death rate falls while the birth rate stays high`, correct: true, value: "death_rate_falls" },
        { key: "C", text: t`The birth rate rises while the death rate stays high`, correct: false, misconceptionId: "C05-M1", value: "birth_rate_rises" },
        { key: "D", text: t`The birth rate falls before the death rate does`, correct: false, misconceptionId: "C05-M5", value: "birth_rate_falls" },
      ],
      solution: {
        steps: [
          t`Stage 2 begins when medicine and health care improve.`,
          t`Deaths fall quickly, but families still have many children.`,
          t`The wide gap between births and deaths is the population explosion.`,
        ],
        figure: whole(F.stagesOneTwo),
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`A country has a birth rate of 24 and a death rate of 12, and both have been falling for years. In which stage is it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Stage 1, high stationary`, correct: false, misconceptionId: "C05-M2", value: "stage_1_high" },
        { key: "B", text: t`Stage 5, declining`, correct: false, misconceptionId: "C05-M3", value: "stage_5_declining" },
        { key: "C", text: t`Stage 2, early expanding`, correct: false, misconceptionId: "C05-M5", value: "stage_2_early" },
        { key: "D", text: t`Stage 3, late expanding`, correct: true, value: "stage_3_late" },
      ],
      solution: {
        steps: [
          t`Births are still well above deaths, so the population is growing: not stage 1, 4 or 5.`,
          t`In stage 2 the birth rate is still high and steady.`,
          t`Here the birth rate is falling as well, so it is stage 3.`,
        ],
        figure: whole(F.stageTest),
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`Population growth is very small in both stage 1 and stage 4. How do the two stages differ?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Both rates are high in stage 1 and low in stage 4`, correct: true, value: "both_rates_high" },
        { key: "B", text: t`Both rates are low in stage 1 and high in stage 4`, correct: false, misconceptionId: "C05-M2", value: "both_rates_low" },
        { key: "C", text: t`Stage 1 has better medical care than stage 4`, correct: false, misconceptionId: "C05-M4", value: "stage_1_has" },
        { key: "D", text: t`Births exceed deaths widely in stage 1 alone`, correct: false, misconceptionId: "C05-M1", value: "births_exceed_deaths" },
      ],
      solution: {
        steps: [
          t`Growth is small whenever births and deaths are nearly equal.`,
          t`In stage 1 both are high: many are born and many die.`,
          t`In stage 4 both are low: medicine is good and families are small.`,
        ],
        figure: whole(F.transitionPlain),
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`Which description fits a country in stage 5?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`A rising birth rate and an exploding population`, correct: false, misconceptionId: "C05-M1", value: "rising_birth_rate" },
        { key: "B", text: t`A falling birth rate but still rapid growth`, correct: false, misconceptionId: "C05-M3", value: "falling_birth_rate" },
        { key: "C", text: t`Few children, many old people, a high standard of living`, correct: true, value: "few_children_many" },
        { key: "D", text: t`Large families, mostly farming, little medical care`, correct: false, misconceptionId: "C05-M4", value: "large_families_mostly" },
      ],
      solution: {
        steps: [
          t`In stage 5 the birth rate is at or below the death rate.`,
          t`So children are few and the share of old people is high.`,
          t`The book's examples are Sweden and Finland.`,
        ],
        figure: whole(F.stagesThreeFive),
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`In stage 3 the birth rate is falling. The population of the country`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`still grows, but more slowly than in stage 2`, correct: true, value: "still_grows_but" },
        { key: "B", text: t`begins to fall as soon as stage 3 starts`, correct: false, misconceptionId: "C05-M3", value: "begins_fall_soon" },
        { key: "C", text: t`grows faster than at any other stage`, correct: false, misconceptionId: "C05-M1", value: "grows_faster_than" },
        { key: "D", text: t`stays level, as it did in stage 1`, correct: false, misconceptionId: "C05-M2", value: "stays_level_did" },
      ],
      solution: {
        steps: [
          t`In stage 3 the birth rate is falling but is still above the death rate.`,
          t`So more people are born than die, and numbers rise.`,
          t`The gap is narrowing, so the rise is slower than in stage 2.`,
        ],
        figure: whole(F.transitionPlain),
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Which pair of countries does the textbook give as examples of stage 2?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Niger and Uganda`, correct: true, value: "niger_uganda_3" },
        { key: "B", text: t`Sweden and Finland`, correct: false, misconceptionId: "C05-M2", value: "sweden_finland_3" },
        { key: "C", text: t`The USA and Sweden`, correct: false, misconceptionId: "C05-M4", value: "usa_sweden_3" },
        { key: "D", text: t`China and Finland`, correct: false, misconceptionId: "C05-M3", value: "china_finland_3" },
      ],
      solution: {
        steps: [
          t`Stage 2 has a high birth rate and a falling death rate.`,
          t`Niger's birth rate was 46.5 and its death rate 8.5 in 2017.`,
          t`China is the book's example of stage 3, the USA of stage 4, and Sweden and Finland of stage 5.`,
        ],
        figure: whole(F.stageCountries),
      },
    },
  ],
};
