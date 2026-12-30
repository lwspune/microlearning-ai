import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`A Prairie farmer gets less wheat from each hectare than a small farmer gets rice, and yet is far richer. How?`,
    reveal: t`The Prairie farm covers hundreds of hectares and is worked by one or two people with machines. Little from each hectare, but a lot for each person.`,
  },
  explanation: {
    intuition: [
      t`**Commercial farming** grows crops to sell.`,
      t`There are four main kinds: extensive grain farming, plantations, market gardening and horticulture.`,
    ],
    formal: [
      {
        title: "Extensive commercial farming",
        points: [
          t`One crop, such as wheat or maize, covers a very large field: **monoculture**.`,
          t`Machines do the work, from sowing to harvest. Animals are often reared too.`,
        ],
        figure: F.extensive,
      },
      {
        title: "Low per hectare, high per person",
        points: [
          t`Per hectare: low, since little labour goes into each one.`,
          t`Per person: high, since few people work a huge farm.`,
        ],
        figure: F.yieldBars,
      },
      {
        title: "Plantation farming",
        points: [
          t`A large estate grows one crop: tea, coffee, rubber or cocoa.`,
          t`Local people do the work. Once planted, the crop gives a harvest for 10 to 15 years.`,
        ],
        figure: F.plantation,
      },
      {
        title: "Market gardening",
        points: [
          t`Vegetables, fruit, milk, eggs and flowers are produced for a city.`,
          t`A small area is worked with much labour, money and science.`,
        ],
        figure: F.marketGarden,
      },
      {
        title: "Close to the city",
        points: [
          t`The farms lie on the edge of the city, or not far from it.`,
          t`Goods arrive fresh after one night by lorry, as they do in Pune from Saswad.`,
        ],
        figure: F.cityRing,
      },
      {
        title: "Horticulture",
        points: [
          t`Fruit, flowers, medicinal plants and ornamental plants are grown for sale.`,
          t`It uses both hand labour and machines, often under cover.`,
        ],
        figure: F.horticulture,
      },
      {
        title: "Where the big farms lie",
        points: [
          t`Plantations lie in the tropics: Brazil, India, Sri Lanka, Malaysia, Indonesia.`,
          t`Extensive grain farms lie in temperate grasslands: Prairies, Steppes, Pampas.`,
        ],
        figure: F.plantationMap,
      },
      {
        title: "Who still works on the land?",
        points: [
          t`The share of people in primary work, in 2018:`,
          t`Africa 47%, Asia 24%.`,
          t`North America 15%, Europe 8%: machines do much of the work.`,
        ],
        figure: F.primaryShare,
      },
    ],
    worked: {
      prompt: t`Name the farm: (a) wheat, huge field, machines; (b) tea, one estate, local workers; (c) spinach near Pune, sent overnight; (d) roses in a greenhouse.`,
      steps: [
        t`(a) One grain crop with machines: extensive commercial.`,
        t`(b) An estate of one tropical crop: plantation.`,
        t`(c) Fresh vegetables for a city nearby: market gardening.`,
        t`(d) Flowers for sale: horticulture.`,
      ],
      answer: t`Extensive, plantation, market gardening, horticulture.`,
      figure: F.pickFarm,
    },
    figure: F.forSaleIdea,
    visualSpec: t`Two farms with their buyers; the book's photographs of the four kinds; bars per hectare and per person; the ring round a city`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Thinks extensive farming gives a high yield from each hectare.",
      remediation: "Its yield per hectare is low. Its harvest per person is high.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Mixes up plantations with extensive grain farms.",
      remediation: "Plantations are tropical and use local labour. Grain farms are temperate and use machines.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Thinks an extensive farm is small.",
      remediation: "Extensive means spread over a very large area.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M4",
      mistake: "Thinks market gardens can lie any distance from the city.",
      remediation: "Their goods spoil quickly, so they lie within about one night's journey.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Thinks commercial farming feeds only the farmer's family.",
      remediation: "Commercial farms grow crops to sell. Farming for the family is subsistence farming.",
      fallback: { kind: "concept", id: "C05" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "authored" },
      stem: t`Which set describes extensive commercial farming?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Small farm, machines, one crop, wheat`, correct: false, misconceptionId: "C06-M3", value: "small_farm_machines" },
        { key: "B", text: t`Large farm, local labour, one crop, tea`, correct: false, misconceptionId: "C06-M2", value: "large_farm_local" },
        { key: "C", text: t`Large farm, food for the family only`, correct: false, misconceptionId: "C06-M5", value: "large_farm_food" },
        { key: "D", text: t`Large farm, machines, one crop, wheat`, correct: true, value: "large_farm_machines" },
      ],
      solution: {
        steps: [
          t`Extensive means a very large area.`,
          t`One crop, usually wheat or maize, is grown with machines.`,
          t`It is grown to sell, in temperate grasslands.`,
        ],
        figure: whole(F.extensive),
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "authored" },
      stem: t`In extensive farming the yield per hectare is low. Why is the income per person high?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`A few people with machines work a very large area`, correct: true, value: "few_people_machines" },
        { key: "B", text: t`Each hectare gives more than a small farm's does`, correct: false, misconceptionId: "C06-M1", value: "each_hectare_gives" },
        { key: "C", text: t`The farm is small, so its costs are low`, correct: false, misconceptionId: "C06-M3", value: "farm_small_so" },
        { key: "D", text: t`The family eats the crop and needs no income`, correct: false, misconceptionId: "C06-M5", value: "family_eats_crop" },
      ],
      solution: {
        steps: [
          t`Little labour goes into each hectare, so the yield per hectare is low.`,
          t`But the area is huge, so the total harvest is large.`,
          t`It is shared among few people, so each earns a lot.`,
        ],
        figure: whole(F.yieldBars),
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "authored" },
      stem: t`Tea, coffee, rubber and cocoa grown on large estates are examples of`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`plantation farming`, correct: true, value: "plantation_farming_3" },
        { key: "B", text: t`extensive grain farming`, correct: false, misconceptionId: "C06-M2", value: "extensive_grain_farming" },
        { key: "C", text: t`market gardening beside cities`, correct: false, misconceptionId: "C06-M4", value: "market_gardening_beside" },
        { key: "D", text: t`subsistence farming`, correct: false, misconceptionId: "C06-M5", value: "subsistence_farming_3" },
      ],
      solution: {
        steps: [
          t`Each estate grows a single crop to sell.`,
          t`The crops belong to the tropics, and local labour tends them.`,
          t`This is plantation farming.`,
        ],
        figure: whole(F.plantationMap),
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Why are market gardens close to big cities?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`The growers eat most of what they grow`, correct: false, misconceptionId: "C06-M5", value: "growers_eat_most" },
        { key: "B", text: t`Vegetables and milk must arrive fresh, within a night`, correct: true, value: "vegetables_milk_must" },
        { key: "C", text: t`By chance: distance does not matter to their goods`, correct: false, misconceptionId: "C06-M4", value: "chance_distance_does" },
        { key: "D", text: t`Their very large fields need city machines`, correct: false, misconceptionId: "C06-M3", value: "very_large_fields" },
      ],
      solution: {
        steps: [
          t`Vegetables, milk and flowers spoil quickly.`,
          t`The city is the market, so a short journey keeps them fresh.`,
          t`An overnight lorry trip is about the limit.`,
        ],
        figure: whole(F.cityRing),
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "authored" },
      stem: t`How does a plantation differ from an extensive grain farm?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`It is tropical and depends on local labour`, correct: true, value: "tropical_depends_local" },
        { key: "B", text: t`It is temperate and depends on machines`, correct: false, misconceptionId: "C06-M2", value: "temperate_depends_machines" },
        { key: "C", text: t`It is very small and grows many crops`, correct: false, misconceptionId: "C06-M3", value: "very_small_grows" },
        { key: "D", text: t`It gives the higher yield of wheat`, correct: false, misconceptionId: "C06-M1", value: "gives_higher_yield" },
      ],
      solution: {
        steps: [
          t`Both are large, and both grow one crop to sell.`,
          t`Plantations grow tropical crops such as tea with local labour.`,
          t`Grain farms use machines in temperate grasslands.`,
        ],
        figure: whole(F.plantationMap),
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "authored" },
      stem: t`The book's 2018 figures for people in primary work are: Africa 47%, Asia 24%, North America 15%, Europe 8%. What does Europe's low share suggest?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Its farms feed only the farmer's family`, correct: false, misconceptionId: "C06-M5", value: "farms_feed_only" },
        { key: "B", text: t`Each hectare there needs no labour at all`, correct: false, misconceptionId: "C06-M1", value: "each_hectare_there" },
        { key: "C", text: t`Machines do most of the farm work there`, correct: true, value: "machines_do_most" },
        { key: "D", text: t`Its farms are too small to need workers`, correct: false, misconceptionId: "C06-M3", value: "farms_too_small" },
      ],
      solution: {
        steps: [
          t`Europe has wide areas under agriculture.`,
          t`Yet only about 8 in 100 people do primary work.`,
          t`So each worker, with machines, must cover a large area. This is usual in developed countries.`,
        ],
        figure: whole(F.primaryShare),
      },
    },
  ],
};
