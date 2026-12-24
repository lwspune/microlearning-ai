import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`A forest sells nothing, yet a city downstream would pay heavily to replace what it does. What does it do?`,
    reveal: t`It cleans the air and water, holds the soil and soaks up floods, free of cost. These are ecosystem services.`,
  },
  explanation: {
    intuition: [
      t`**Ecosystem services** are the benefits people get from ecosystems.`,
      t`They come from the ecosystem's own processes: forests purify air and water, cycle nutrients, form fertile soil and house pollinators.`,
      t`The **Millennium Ecosystem Assessment** (2005) sorts them into four categories.`,
    ],
    figure: F.servicesIdea,
    formal: [
      {
        title: "Four categories",
        figure: F.fourServices,
        points: [
          t`**Provisioning**: products we take, such as food, fresh water, timber, fibre and genetic resources for crop improvement.`,
          t`**Regulating**: control of natural processes, such as climate, floods, purification of air and water, and decomposition and detoxification of wastes.`,
          t`**Cultural**: non-material benefits, such as recreation, beauty and spiritual value.`,
          t`**Supporting**: the processes all the others rest on, such as photosynthesis, soil formation and nutrient cycling.`,
        ],
      },
      {
        title: "The services crops need",
        figure: F.cropServices,
        points: [
          t`**Photosynthesis** fixes $\ce{CO2}$ and releases $\ce{O2}$: the most important service, since all food and oxygen come from it.`,
          t`**Pollination** by insects, birds and bats is needed before crops can form fruits and seeds.`,
          t`A degraded ecosystem loses its services, and people must then pay to replace them.`,
        ],
      },
    ],
    worked: {
      prompt: t`A wetland filters dirty water before it reaches a river. Which category of ecosystem service is this?`,
      steps: [
        t`Filtering dirty water is purification of water.`,
        t`Purification controls a natural process, so it is a regulating service.`,
      ],
      answer: t`A regulating service`,
      figure: F.wetlandWorked,
    },
    visualSpec: t`Four boxes around a forest: provisioning (food, timber), regulating (clean air and water, waste decomposition), cultural (recreation) and supporting (photosynthesis, soil formation).`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Thinks ecosystem services are the harm ecosystems do, such as floods or pests.",
      remediation: "A service is a benefit: clean air and water, fertile soil, pollination.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M2",
      mistake: "Thinks ecosystem services are inputs people add, such as fertilizer.",
      remediation: "Services come from the ecosystem's own processes, free of cost.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M3",
      mistake: "Thinks ecosystem services are only the goods sold in markets, such as timber.",
      remediation: "Goods are one category (provisioning); regulating, cultural and supporting services are benefits too, though nobody sells them.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M4",
      mistake: "Leaves out the supporting services and counts three categories.",
      remediation: "Provisioning, regulating, cultural and supporting: four categories.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M5",
      mistake: "Splits ecosystem services only into goods and services.",
      remediation: "The Millennium Ecosystem Assessment names four categories: provisioning, regulating, cultural and supporting.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Thinks all ecosystem services form one group.",
      remediation: "They are sorted into four categories by what they give: products, regulation, non-material benefits and support.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M7",
      mistake: "Calls waste decomposition a provisioning service.",
      remediation: "Provisioning services are products we take, such as food and timber; breaking down wastes controls a process, so it is regulating.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M8",
      mistake: "Calls waste decomposition and detoxification a supporting service, like nutrient cycling.",
      remediation: "Decomposition and detoxification of wastes keep the environment clean: a regulating service. Supporting services are photosynthesis, soil formation and nutrient cycling.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Calls a clean environment a cultural service.",
      remediation: "Cultural services are non-material benefits such as recreation and beauty; cleaning up wastes is regulating.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Thinks respiration supplies the oxygen we breathe.",
      remediation: "Respiration uses up O₂ and releases CO₂; photosynthesis fixes CO₂ and releases O₂.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C07-M11",
      mistake: "Thinks chemoautotrophs make most of the food.",
      remediation: "Chemoautotrophs are few; nearly all food is made by photoautotrophs, the green plants, by photosynthesis.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C07-M12",
      mistake: "Ranks predation as the most important service.",
      remediation: "Predation only keeps prey numbers in check; every food chain, predators included, rests on photosynthesis.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M13",
      mistake: "Thinks photosynthesis alone makes crops set fruit.",
      remediation: "Photosynthesis makes food, but a flower forms fruit and seed only after pollination.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M14",
      mistake: "Thinks pest control makes crops set fruit.",
      remediation: "Pest control protects a crop; fruit forms only after its flowers are pollinated.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M15",
      mistake: "Thinks fertile soil alone makes crops set fruit.",
      remediation: "Soil feeds the plant; fruit forms only after its flowers are pollinated.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "authored" },
      stem: t`Ecosystem services are`,
      verify: { kind: "value", inputs: {  }, params: { q: "meaning" } },
      options: [
        { key: "A", text: t`the harmful effects of ecosystems on people`, correct: false, misconceptionId: "C07-M1", value: "harmful_effects" },
        { key: "B", text: t`the benefits people obtain from ecosystems`, correct: true, value: "benefits_to_people" },
        { key: "C", text: t`only the goods from ecosystems that are sold, such as timber`, correct: false, misconceptionId: "C07-M3", value: "goods_sold_only" },
        { key: "D", text: t`artificial inputs, such as fertilizer, added to ecosystems`, correct: false, misconceptionId: "C07-M2", value: "artificial_inputs" },
      ],
      solution: {
        steps: [
          t`Ecosystem services are products of the ecosystem's own processes.`,
          t`They are the benefits people get from ecosystems, sold or not.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "authored" },
      stem: t`The Millennium Ecosystem Assessment (2005) groups ecosystem services into how many categories?`,
      verify: { kind: "value", inputs: {  }, params: { q: "categories" } },
      options: [
        { key: "A", text: t`Two`, correct: false, misconceptionId: "C07-M5", value: "two" },
        { key: "B", text: t`One`, correct: false, misconceptionId: "C07-M6", value: "one" },
        { key: "C", text: t`Three`, correct: false, misconceptionId: "C07-M4", value: "three" },
        { key: "D", text: t`Four`, correct: true, value: "four" },
      ],
      solution: {
        steps: [
          t`The categories are provisioning, regulating, cultural and supporting.`,
          t`That makes four.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "authored" },
      stem: t`Decomposition of wastes and detoxification are examples of which kind of ecosystem service?`,
      verify: { kind: "value", inputs: {  }, params: { q: "waste" } },
      options: [
        { key: "A", text: t`Regulating`, correct: true, value: "regulating" },
        { key: "B", text: t`Supporting`, correct: false, misconceptionId: "C07-M8", value: "supporting" },
        { key: "C", text: t`Cultural`, correct: false, misconceptionId: "C07-M9", value: "cultural" },
        { key: "D", text: t`Provisioning`, correct: false, misconceptionId: "C07-M7", value: "provisioning" },
      ],
      solution: {
        steps: [
          t`Breaking down wastes and removing toxins controls a natural process.`,
          t`Services that control natural processes are regulating services.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "authored" },
      stem: t`The most important service an ecosystem provides is`,
      verify: { kind: "value", inputs: {  }, params: { q: "main" } },
      options: [
        { key: "A", text: t`predation, which keeps prey populations in check`, correct: false, misconceptionId: "C07-M12", value: "predation_s" },
        { key: "B", text: t`synthesis of food by chemoautotrophs`, correct: false, misconceptionId: "C07-M11", value: "chemosynthesis_s" },
        { key: "C", text: t`photosynthesis by photoautotrophs, which fixes $\ce{CO2}$ and releases $\ce{O2}$`, correct: true, value: "photosynthesis_s" },
        { key: "D", text: t`respiration by all aerobic organisms`, correct: false, misconceptionId: "C07-M10", value: "respiration_s" },
      ],
      solution: {
        steps: [
          t`All food and the oxygen we breathe come from photosynthesis.`,
          t`So photosynthesis by green plants is the most important service.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "authored" },
      stem: t`Which ecosystem service must happen before a crop can form fruits?`,
      verify: { kind: "value", inputs: {  }, params: { q: "fruit" } },
      options: [
        { key: "A", text: t`Soil formation`, correct: false, misconceptionId: "C07-M15", value: "soil_formation_s" },
        { key: "B", text: t`Pollination`, correct: true, value: "pollination_s" },
        { key: "C", text: t`Pest control`, correct: false, misconceptionId: "C07-M14", value: "pest_control_s" },
        { key: "D", text: t`Photosynthesis`, correct: false, misconceptionId: "C07-M13", value: "photosynthesis_s" },
      ],
      solution: {
        steps: [
          t`A flower forms fruit and seed only after it is pollinated.`,
          t`Insects, birds and bats pollinate crops: pollination is the service fruit formation needs.`,
        ],
      },
    },
  ],
};
