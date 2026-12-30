import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`From space at night, a few parts of the world glow far more than the rest. Many of these are also the places with the most factories. Why there?`,
    reveal: t`Coal and iron, ports, workers, money and markets came together there. Factories then drew more factories.`,
  },
  explanation: {
    intuition: [
      t`An **industrial region** is an area with a great concentration of industries.`,
      t`It has many factories and people, and many jobs.`,
      t`It has banks, transport and good communication.`,
    ],
    formal: [
      {
        title: "Unevenly spread",
        points: [
          t`The factors of location are not the same everywhere.`,
          t`So industries crowd into a few pockets, often near coasts and minerals.`,
        ],
        figure: F.regionsBook,
      },
      {
        title: "The main regions",
        points: [
          t`North America: round the Great Lakes. Europe: the Ruhr in Germany. Russia: Moscow and the Urals.`,
          t`Asia: the lower Yangtze and Beijing in China; Tokyo and Osaka in Japan; Chhota Nagpur and Mumbai–Pune in India.`,
          t`Africa: the Witwatersrand, known for gold. South America: parts of Brazil and Argentina.`,
        ],
        figure: F.regionsMap,
      },
      {
        title: "North and south",
        points: [
          t`Most industry lies in the Northern Hemisphere, in the middle latitudes.`,
          t`In the southern continents it is less, and lies mostly near coasts and mines.`,
        ],
        figure: F.northBand,
      },
      {
        title: "The help of the Great Lakes",
        points: [
          t`Ships carry iron ore cheaply across the lakes.`,
          t`Coal comes by rail from the Appalachians.`,
          t`They meet at the lake ports, where steel is made and sold to a large market.`,
        ],
        figure: F.greatLakes,
      },
    ],
    worked: {
      prompt: t`Explain why steel plants gathered on the Chhota Nagpur plateau in India.`,
      steps: [
        t`Iron ore is mined there.`,
        t`Coal is mined close by.`,
        t`Rivers of the plateau supply water.`,
        t`Workers are available, and railways lead to Kolkata port.`,
      ],
      answer: t`Heavy raw materials, water, labour and transport meet there.`,
      figure: F.nagpurWorked,
    },
    figure: F.regionSignsIdea,
    visualSpec: t`The book's map of industrial regions; a simple map with names; the northern belt; how the Great Lakes helped`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Thinks industries are spread evenly over the world.",
      remediation: "They crowd where raw material, power, labour, money and markets come together.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Puts most industrial regions in the Southern Hemisphere.",
      remediation: "Most lie in the Northern Hemisphere, in North America, Europe and Asia.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Matches an industrial region with the wrong country.",
      remediation: "Ruhr: Germany. Yangtze: China. Witwatersrand: South Africa. Chhota Nagpur: India.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Thinks minerals alone make an industrial region.",
      remediation: "Money, workers, transport and markets are needed too. Japan has few minerals but much industry.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`What is an industrial region?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Any area where minerals are dug up`, correct: false, misconceptionId: "C04-M4", value: "any_area_where" },
        { key: "B", text: t`An area in the south set aside for industry`, correct: false, misconceptionId: "C04-M2", value: "area_south_set" },
        { key: "C", text: t`An area with a high concentration of industries`, correct: true, value: "area_high_concentration" },
        { key: "D", text: t`Any area, as industry is spread evenly`, correct: false, misconceptionId: "C04-M1", value: "any_area_industry" },
      ],
      solution: {
        steps: [
          t`Industries gather where conditions favour them.`,
          t`Such a pocket has many factories, workers, banks and roads.`,
          t`It is called an industrial region.`,
        ],
        figure: whole(F.regionSigns),
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`In which hemisphere are most of the world's industrial regions?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Southern`, correct: false, misconceptionId: "C04-M2", value: "southern_answer_3" },
        { key: "B", text: t`Both equally`, correct: false, misconceptionId: "C04-M1", value: "both_equally_3" },
        { key: "C", text: t`Whichever has more mines`, correct: false, misconceptionId: "C04-M4", value: "whichever_has_more" },
        { key: "D", text: t`Northern`, correct: true, value: "northern_answer_3" },
      ],
      solution: {
        steps: [
          t`The great regions are in North America, Europe, China and Japan.`,
          t`All of these lie north of the equator.`,
          t`The southern continents have fewer.`,
        ],
        figure: whole(F.northBand),
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`Which industrial region is in Germany?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Any region with iron ore`, correct: false, misconceptionId: "C04-M4", value: "any_region_iron" },
        { key: "B", text: t`The Witwatersrand, in the south`, correct: false, misconceptionId: "C04-M2", value: "witwatersrand_south_3" },
        { key: "C", text: t`The Ruhr`, correct: true, value: "ruhr_answer_3" },
        { key: "D", text: t`The Yangtze valley`, correct: false, misconceptionId: "C04-M3", value: "yangtze_valley_3" },
      ],
      solution: {
        steps: [
          t`The Ruhr valley had large coal deposits.`,
          t`The Rhine gave it cheap transport.`,
          t`The Yangtze is in China and the Witwatersrand in South Africa.`,
        ],
        figure: whole(F.regionsMap),
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`How did the Great Lakes help industry in the USA?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`They gave iron ore, and nothing else was needed`, correct: false, misconceptionId: "C04-M4", value: "gave_iron_ore" },
        { key: "B", text: t`They spread industry evenly across the country`, correct: false, misconceptionId: "C04-M1", value: "spread_industry_evenly" },
        { key: "C", text: t`They joined the Ruhr to the steel towns by water`, correct: false, misconceptionId: "C04-M3", value: "joined_ruhr_steel" },
        { key: "D", text: t`Ships carried ore and coal across them cheaply`, correct: true, value: "ships_carried_ore" },
      ],
      solution: {
        steps: [
          t`Iron ore lies to the west of the lakes and coal to the south-east.`,
          t`Water transport is the cheapest for heavy goods.`,
          t`So steel towns grew up on the shores.`,
        ],
        figure: whole(F.greatLakes),
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Japan has few minerals, yet it is a great industrial country. What does this show?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Industry grows best in the southern half of Asia`, correct: false, misconceptionId: "C04-M2", value: "industry_grows_best" },
        { key: "B", text: t`Ports, skill and money can make up for few minerals`, correct: true, value: "ports_skill_money" },
        { key: "C", text: t`Minerals decide everything, so Japan must have many`, correct: false, misconceptionId: "C04-M4", value: "minerals_decide_everything" },
        { key: "D", text: t`Any country at all will have as much industry`, correct: false, misconceptionId: "C04-M1", value: "any_country_all" },
      ],
      solution: {
        steps: [
          t`Japan brings in raw material by sea through good harbours.`,
          t`It has skilled workers, power and capital.`,
          t`So minerals are only one factor among many.`,
        ],
        figure: whole(F.regionsMap),
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`Why is industry on many southern continents found near the coast?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Ports there bring in goods and send products out`, correct: true, value: "ports_there_bring" },
        { key: "B", text: t`Industry is even, so some of it must be on the coast`, correct: false, misconceptionId: "C04-M1", value: "industry_even_so" },
        { key: "C", text: t`All of their minerals lie on the beaches`, correct: false, misconceptionId: "C04-M4", value: "all_minerals_lie" },
        { key: "D", text: t`The south has more industry than land to hold it`, correct: false, misconceptionId: "C04-M2", value: "south_has_more" },
      ],
      solution: {
        steps: [
          t`Factories need to receive materials and send out products.`,
          t`Ports make this cheap, and many big cities are ports.`,
          t`So the coast has more industry than the interior.`,
        ],
        figure: whole(F.northBand),
      },
    },
  ],
};
