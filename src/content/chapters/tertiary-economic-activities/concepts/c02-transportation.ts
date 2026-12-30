import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`In 1869 a canal 160-odd kilometres long was opened in Egypt. It shortened the voyage from London to Mumbai by thousands of kilometres. How?`,
    reveal: t`Ships no longer had to sail all the way round Africa. The Suez Canal let them pass straight from the Mediterranean to the Red Sea.`,
  },
  explanation: {
    intuition: [
      t`**Transport** carries people and goods from place to place.`,
      t`It uses land, water or air, and pipelines for liquids and gas.`,
      t`Every other activity, and a country's development, depends on it.`,
    ],
    formal: [
      {
        title: "The world's routes",
        points: [
          t`Waterways link the great ports; airways are thickest between North America and Europe.`,
          t`Long railways cross the continents.`,
        ],
        figure: F.transportMap,
      },
      {
        title: "Each way has its use",
        points: [
          t`Road and rail reach the door, but steep land is costly.`,
          t`Water is the cheapest for heavy goods, but slow. Most world trade goes by sea.`,
          t`Air is the fastest, but costly; fog and high peaks hinder it.`,
          t`Pipelines carry oil and gas steadily.`,
        ],
        figure: F.modes,
      },
      {
        title: "Relief decides the cost",
        points: [
          t`Level land: roads, railways and pipelines are easy to build.`,
          t`Hills, deserts and dense forest make them hard. Large parts of Africa and South America have few long lines.`,
        ],
        figure: F.reliefFig,
      },
      {
        title: "The Suez Canal",
        points: [
          t`Ships between Europe and Asia once sailed round the Cape of Good Hope.`,
          t`The canal joins the Mediterranean and the Red Sea, so the voyage is far shorter.`,
        ],
        figure: F.suezMap,
      },
      {
        title: "The Panama Canal",
        points: [
          t`Ships between the two coasts of America once rounded South America.`,
          t`The canal joins the Atlantic and the Pacific Oceans.`,
        ],
        figure: F.panamaMap,
      },
      {
        title: "Railways across continents",
        points: [
          t`**Trans-Siberian:** Moscow to Vladivostok, joining Europe and Asia.`,
          t`**Trans-Australian:** Perth to Sydney.`,
          t`**Across Canada:** Vancouver to Halifax.`,
        ],
        figure: F.railMap,
      },
    ],
    worked: {
      prompt: t`Choose the best transport for iron ore to Japan, cut flowers to Dubai, and crude oil from the coast to a refinery inland.`,
      steps: [
        t`Iron ore is heavy and does not spoil: ship.`,
        t`Flowers wilt in a day or two and are light: aeroplane.`,
        t`Crude oil is a liquid needed without a break: pipeline.`,
      ],
      answer: t`Ship, aeroplane, pipeline.`,
      figure: F.goodsWorked,
    },
    figure: F.modesIdea,
    visualSpec: t`The book's transport map; a table of ways to travel; plain and hill in section; maps of two canals and three railways`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Swaps the Suez and Panama canals.",
      remediation: "Suez joins the Mediterranean and the Red Sea. Panama joins the Atlantic and the Pacific.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks air carries most of the world's trade.",
      remediation: "Air is fast but costly. Most goods still go by sea, the cheapest way for heavy loads.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks relief makes little difference to building roads and railways.",
      remediation: "Mountains, forests and deserts make them hard and costly. Plains make them easy.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Matches a long railway with the wrong end stations.",
      remediation: "Trans-Siberian: Moscow–Vladivostok. Trans-Australian: Perth–Sydney.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks any coast makes a good natural port.",
      remediation: "A natural port needs deep, sheltered water, usually along a broken coast. Kochi is one.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`Which two oceans does the Panama Canal join?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`The Atlantic and the Pacific`, correct: true, value: "atlantic_pacific_3" },
        { key: "B", text: t`The Atlantic and the Indian, by the Red Sea`, correct: false, misconceptionId: "C02-M1", value: "atlantic_indian_red" },
        { key: "C", text: t`Any two, as every coast has a port`, correct: false, misconceptionId: "C02-M5", value: "any_two_every" },
        { key: "D", text: t`The Pacific and the Arctic, by Vladivostok`, correct: false, misconceptionId: "C02-M4", value: "pacific_arctic_vladivostok" },
      ],
      solution: {
        steps: [
          t`The canal cuts across the narrow neck of land in Central America.`,
          t`The Atlantic lies on one side and the Pacific on the other.`,
          t`The Suez Canal is the one that leads to the Red Sea.`,
        ],
        figure: whole(F.panamaMap),
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Between which two stations does the Trans-Australian Railway run?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Moscow and Vladivostok`, correct: false, misconceptionId: "C02-M4", value: "moscow_vladivostok_3" },
        { key: "B", text: t`Any two, as it avoids no land`, correct: false, misconceptionId: "C02-M3", value: "any_two_avoids" },
        { key: "C", text: t`Suez and Panama`, correct: false, misconceptionId: "C02-M1", value: "suez_panama_3" },
        { key: "D", text: t`Perth and Sydney`, correct: true, value: "perth_sydney_3" },
      ],
      solution: {
        steps: [
          t`The railway crosses Australia from west to east.`,
          t`Perth is on the west coast and Sydney on the east.`,
          t`Moscow–Vladivostok is the Trans-Siberian.`,
        ],
        figure: whole(F.railMap),
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Why does most of the world's trade in goods still go by sea?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Every stretch of coast is a natural harbour`, correct: false, misconceptionId: "C02-M5", value: "every_stretch_coast" },
        { key: "B", text: t`Ships carry heavy loads at the lowest cost`, correct: true, value: "ships_carry_heavy" },
        { key: "C", text: t`Aeroplanes carry most of it, and ships very little`, correct: false, misconceptionId: "C02-M2", value: "aeroplanes_carry_most" },
        { key: "D", text: t`Roads can be built as cheaply over any land`, correct: false, misconceptionId: "C02-M3", value: "roads_can_built" },
      ],
      solution: {
        steps: [
          t`Most trade is in heavy goods such as ore, oil and grain.`,
          t`A ship carries a huge load for little cost.`,
          t`Air is used for people and for light, costly or fresh goods.`,
        ],
        figure: whole(F.modes),
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Why are there few long roads and railways in the Amazon region?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`The coast is broken, so roads are not needed`, correct: false, misconceptionId: "C02-M5", value: "coast_broken_so" },
        { key: "B", text: t`Dense forest makes them hard to build`, correct: true, value: "dense_forest_makes" },
        { key: "C", text: t`Relief and forest have no effect on building`, correct: false, misconceptionId: "C02-M3", value: "relief_forest_have" },
        { key: "D", text: t`All its goods are sent by aeroplane`, correct: false, misconceptionId: "C02-M2", value: "all_goods_sent" },
      ],
      solution: {
        steps: [
          t`Builders must clear thick forest and cross many rivers.`,
          t`The cost is very high and few people live there.`,
          t`So long lines are rare.`,
        ],
        figure: whole(F.reliefFig),
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`A ship sails from Mumbai to London. What does it gain by using the Suez Canal?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`It can load goods at Vladivostok`, correct: false, misconceptionId: "C02-M4", value: "can_load_goods" },
        { key: "B", text: t`It need not sail round Africa`, correct: true, value: "need_not_sail" },
        { key: "C", text: t`It need not sail round South America`, correct: false, misconceptionId: "C02-M1", value: "need_not_sail_round" },
        { key: "D", text: t`It can travel faster than an aeroplane`, correct: false, misconceptionId: "C02-M2", value: "can_travel_faster" },
      ],
      solution: {
        steps: [
          t`The old route went round the Cape of Good Hope.`,
          t`The canal leads from the Red Sea to the Mediterranean.`,
          t`That saves thousands of kilometres of sailing.`,
        ],
        figure: whole(F.suezMap),
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Which feature helps a natural port, such as Kochi?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`A broken coast with deep, sheltered water`, correct: true, value: "broken_coast_deep" },
        { key: "B", text: t`Any straight coast, as all coasts are alike`, correct: false, misconceptionId: "C02-M5", value: "any_straight_coast" },
        { key: "C", text: t`High mountains right along the shore`, correct: false, misconceptionId: "C02-M3", value: "high_mountains_right" },
        { key: "D", text: t`A long runway close to the beach`, correct: false, misconceptionId: "C02-M2", value: "long_runway_close" },
      ],
      solution: {
        steps: [
          t`Ships need deep water that is safe from waves.`,
          t`Bays and inlets of a broken coast give this.`,
          t`So not every coast has a good natural port.`,
        ],
        figure: whole(F.transportMap),
      },
    },
  ],
};
