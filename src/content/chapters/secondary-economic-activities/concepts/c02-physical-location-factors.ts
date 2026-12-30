import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`Sugar mills stand among the cane fields, but bakeries stand in the city. Both use farm products. Why the difference?`,
    reveal: t`Cane is heavy and gives little sugar, so the mill goes to the cane. A cake is heavier and more delicate than its flour, so the bakery goes to the buyer.`,
  },
  explanation: {
    intuition: [
      t`Industries that **lose weight** stand near the raw material.`,
      t`Industries that **gain weight** stand near the market.`,
    ],
    formal: [
      {
        title: "Weight lost, weight gained",
        points: [
          t`Weight-losing: heavy raw material, light product. Sugar from cane.`,
          t`Weight-gaining: light raw material, heavier product. Cakes and bread.`,
        ],
        figure: F.scales,
      },
      {
        title: "Climate, water and land",
        points: [
          t`A mild climate suits industry. Cotton thread breaks in dry air, so early mills grew up in humid Mumbai.`,
          t`Most industries need plenty of water, so many stand by rivers and lakes.`,
          t`They need flat land with room, now often outside the city.`,
        ],
        figure: F.climateSite,
      },
      {
        title: "Power",
        points: [
          t`Coal is heavy, so industries that burn it stand near the mine.`,
          t`Electricity goes by wire and oil by pipe, so their users can be far away.`,
        ],
        figure: F.powerFig,
      },
      {
        title: "The cost of carrying",
        points: [
          t`Cost rises with weight and distance. Perishable goods also need speed.`,
          t`Carriage by water is cheap, so many industries stand near ports.`,
        ],
        figure: F.transportCost,
      },
    ],
    worked: {
      prompt: t`Ten tonnes of cane make about one tonne of sugar. The fields are 60 km from the city. Where should the mill stand?`,
      steps: [
        t`At the fields, ten tonnes of cane travel hardly any distance.`,
        t`So the mill belongs beside the fields.`,
        t`Only one tonne of sugar then goes to the city. Fresh cane also keeps its sugar.`,
      ],
      answer: t`Beside the cane fields.`,
      figure: F.sugarWorked,
    },
    figure: F.nearRaw,
    visualSpec: t`A line from raw material to market with two factories; blocks for weight lost and gained; needs of a site; coal and wires`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Puts weight-losing industries near the market.",
      remediation: "When weight is lost, carrying the raw material costs more. The factory goes to the raw material.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Puts weight-gaining industries near the raw material.",
      remediation: "When the product is heavier, carrying it costs more. The factory goes to the market.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks dry air suits the spinning of cotton thread.",
      remediation: "Cotton thread breaks in dry air. Humid coasts such as Mumbai suited the early mills.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks a user of electricity must stand near the power plant.",
      remediation: "Electricity travels through wires. It is coal that is heavy to carry.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`Why are sugar mills built close to sugarcane fields?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Cane is heavy and loses sugar after it is cut`, correct: true, value: "cane_heavy_loses" },
        { key: "B", text: t`Sugar weighs more than the cane it is made from`, correct: false, misconceptionId: "C02-M2", value: "sugar_weighs_more" },
        { key: "C", text: t`Power for a mill can be had only in a village`, correct: false, misconceptionId: "C02-M4", value: "power_mill_can" },
        { key: "D", text: t`Dry air near the fields keeps sugar from breaking`, correct: false, misconceptionId: "C02-M3", value: "dry_air_near" },
      ],
      solution: {
        steps: [
          t`About ten tonnes of cane give one tonne of sugar.`,
          t`Cut cane also loses weight and sugar with time.`,
          t`So it is crushed close to the field.`,
        ],
        figure: whole(F.nearRawWhole),
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Which industry gains weight, and so stands near its market?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`A sugar mill`, correct: false, misconceptionId: "C02-M1", value: "sugar_mill_3" },
        { key: "B", text: t`A spinning mill in dry air`, correct: false, misconceptionId: "C02-M3", value: "spinning_mill_dry" },
        { key: "C", text: t`An aluminium works with its own power`, correct: false, misconceptionId: "C02-M4", value: "aluminium_works_own" },
        { key: "D", text: t`A bakery`, correct: true, value: "bakery_answer_3" },
      ],
      solution: {
        steps: [
          t`A cake is heavier than the flour it is made from.`,
          t`It is also delicate, and must be sold fresh.`,
          t`So the bakery stands near the buyers.`,
        ],
        figure: whole(F.scales),
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Why did the early cotton mills grow up in Mumbai?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Electricity could be used only on the coast`, correct: false, misconceptionId: "C02-M4", value: "electricity_could_used" },
        { key: "B", text: t`Its humid air kept the thread from breaking`, correct: true, value: "humid_air_kept" },
        { key: "C", text: t`Its dry air made the thread stronger`, correct: false, misconceptionId: "C02-M3", value: "dry_air_made" },
        { key: "D", text: t`Cloth weighs far less than the cotton used`, correct: false, misconceptionId: "C02-M1", value: "cloth_weighs_far" },
      ],
      solution: {
        steps: [
          t`Cotton thread breaks easily in dry air.`,
          t`Mumbai stands on the coast, where the air is humid.`,
          t`Today machines can make air humid elsewhere, but at a cost.`,
        ],
        figure: whole(F.climateSite),
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Assertion: Mumbai's humid climate helped its cotton textile industry. Reason: Industries need plenty of water.`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`The assertion is false, as mills had to stand in cotton fields`, correct: false, misconceptionId: "C02-M1", value: "assertion_false_mills" },
        { key: "B", text: t`Both are true, but the reason does not explain the assertion`, correct: true, value: "both_true_but" },
        { key: "C", text: t`The assertion is false, as cotton thread needs dry air`, correct: false, misconceptionId: "C02-M3", value: "assertion_false_cotton" },
        { key: "D", text: t`The reason is false, as most industries need only electricity`, correct: false, misconceptionId: "C02-M4", value: "reason_false_most" },
      ],
      solution: {
        steps: [
          t`Humid air did help the mills.`,
          t`Industries do need plenty of water for cooling and washing.`,
          t`But the mills gained from moist air, which kept thread from breaking. That is a different reason.`,
        ],
        figure: whole(F.climateSite),
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Which factory is most free to stand far from its source of power?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`One that bakes with firewood from a forest`, correct: false, misconceptionId: "C02-M2", value: "one_bakes_firewood" },
        { key: "B", text: t`One that runs on electricity`, correct: true, value: "one_runs_electricity" },
        { key: "C", text: t`One that burns coal, as coal is light`, correct: false, misconceptionId: "C02-M4", value: "one_burns_coal" },
        { key: "D", text: t`One that melts ore with coal at the mine`, correct: false, misconceptionId: "C02-M1", value: "one_melts_ore" },
      ],
      solution: {
        steps: [
          t`Coal is heavy and costly to carry.`,
          t`Electricity travels by wire over long distances.`,
          t`So a factory using electricity can choose its place.`,
        ],
        figure: whole(F.powerFig),
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`8 tonnes of ore give 1 tonne of metal. Where is the metal works cheapest to run, if carriage is the main cost?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Near the ore mine`, correct: true, value: "near_ore_mine" },
        { key: "B", text: t`Near the city that buys the metal`, correct: false, misconceptionId: "C02-M2", value: "near_city_buys" },
        { key: "C", text: t`In any dry place, as metal rusts`, correct: false, misconceptionId: "C02-M3", value: "any_dry_place" },
        { key: "D", text: t`Next to the power station only`, correct: false, misconceptionId: "C02-M4", value: "next_power_station" },
      ],
      solution: {
        steps: [
          t`Carrying ore means moving 8 tonnes for each tonne of metal.`,
          t`At the mine, only 1 tonne has to travel to the market.`,
          t`Weight is lost, so the raw material decides the place.`,
        ],
        figure: whole(F.scales),
      },
    },
  ],
};
