import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Why does it rain so much in Konkan? Why do so many people move to Mumbai? Both are questions for a geographer. How do they differ?`,
    reveal: t`The first is about nature: physical geography. The second is about people: human geography.`,
  },
  explanation: {
    intuition: [
      t`**Physical geography** studies the natural earth: land, air, water and life.`,
      t`**Human geography** studies people, their work and their settlements.`,
      t`Each acts on the other.`,
    ],
    formal: [
      {
        title: "Physical geography: four spheres",
        points: [
          t`**Lithosphere:** landforms, rocks, slopes.`,
          t`**Atmosphere:** weather, climate, winds.`,
          t`**Hydrosphere:** oceans, seas, lakes, rivers.`,
          t`**Biosphere:** plants, animals, people, food chains.`,
        ],
        figure: F.spheres,
      },
      {
        title: "Human geography",
        points: [
          t`It studies the relation between people and their environment, and how human activities are spread over the earth.`,
        ],
        figure: F.humanBranches,
      },
      {
        title: "The two meet",
        points: [
          t`Nature shapes human life: rivers bring soil, and farms follow.`,
          t`People change nature: a dam changes the river.`,
        ],
        figure: F.bothSides,
      },
    ],
    worked: {
      prompt: t`Physical or human geography? Soil types, migration, ocean currents, trade between countries.`,
      steps: [
        t`Soil types are part of nature: physical.`,
        t`Migration is people moving: human.`,
        t`Ocean currents are part of nature: physical.`,
        t`Trade is a human activity: human.`,
      ],
      answer: t`Soil and currents physical; migration and trade human.`,
      figure: F.sortTopics,
    },
    figure: F.twoBranches,
    visualSpec: t`Geography dividing in two; a slice of the earth with four spheres; branches of human geography; a river and its people`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Puts a human activity such as farming or trade under physical geography.",
      remediation: "If people do it, it belongs to human geography, even when it depends on nature.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Puts a natural feature under human geography because people use it.",
      remediation: "Rivers, soils and climate are natural features: physical geography.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Mixes up the four spheres.",
      remediation: "Lithosphere: rock. Atmosphere: air. Hydrosphere: water. Biosphere: life.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks the two branches have nothing to do with each other.",
      remediation: "Nature shapes human life, and people change nature.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`Which topic belongs to human geography?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Migration`, correct: true, value: "migration_answer_3" },
        { key: "B", text: t`Rivers, as people use them`, correct: false, misconceptionId: "C01-M2", value: "rivers_people_use" },
        { key: "C", text: t`The hydrosphere, as people live there`, correct: false, misconceptionId: "C01-M3", value: "hydrosphere_people_live" },
        { key: "D", text: t`None: people are not part of geography`, correct: false, misconceptionId: "C01-M4", value: "none_people_not" },
      ],
      solution: {
        steps: [
          t`Migration is the movement of people.`,
          t`It is a human activity.`,
          t`Rivers and the hydrosphere are natural: physical geography.`,
        ],
        figure: whole(F.twoBranches),
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Ocean currents and salinity belong to the study of the`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`hydrosphere`, correct: true, value: "hydrosphere_answer_3" },
        { key: "B", text: t`atmosphere`, correct: false, misconceptionId: "C01-M3", value: "atmosphere_answer_3" },
        { key: "C", text: t`human environment`, correct: false, misconceptionId: "C01-M1", value: "human_environment_3" },
        { key: "D", text: t`biosphere, as fishermen use them`, correct: false, misconceptionId: "C01-M2", value: "biosphere_fishermen_use" },
      ],
      solution: {
        steps: [
          t`Hydro means water.`,
          t`Oceans, seas, lakes and rivers make up the hydrosphere.`,
          t`It is one part of physical geography.`,
        ],
        figure: whole(F.spheresWhole),
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Which does **not** belong: geomorphology, climatology, biogeography, historical geography?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Biogeography, as people keep animals`, correct: false, misconceptionId: "C01-M2", value: "biogeography_people_keep" },
        { key: "B", text: t`Geomorphology, as it studies the air`, correct: false, misconceptionId: "C01-M3", value: "geomorphology_studies_air" },
        { key: "C", text: t`Historical geography`, correct: true, value: "historical_geography_3" },
        { key: "D", text: t`Climatology, as crops need climate`, correct: false, misconceptionId: "C01-M1", value: "climatology_crops_need" },
      ],
      solution: {
        steps: [
          t`Geomorphology studies landforms, climatology climate, and biogeography life.`,
          t`All three are branches of physical geography.`,
          t`Historical geography is a branch of human geography.`,
        ],
        figure: whole(F.humanBranches),
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`A dam is built and the river below it carries less soil. What does this show?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`People can change the natural environment`, correct: true, value: "people_can_change" },
        { key: "B", text: t`Human and physical geography never meet`, correct: false, misconceptionId: "C01-M4", value: "human_physical_geography" },
        { key: "C", text: t`A dam is a natural part of the river`, correct: false, misconceptionId: "C01-M2", value: "dam_natural_part" },
        { key: "D", text: t`Dam building is physical geography`, correct: false, misconceptionId: "C01-M1", value: "dam_building_physical" },
      ],
      solution: {
        steps: [
          t`The dam is made by people.`,
          t`It changes the river, which is part of nature.`,
          t`So the two branches of geography are closely tied.`,
        ],
        figure: whole(F.bothSides),
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Weather, winds and climate types are studied under which sphere?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Atmosphere`, correct: true, value: "atmosphere_answer_3" },
        { key: "B", text: t`Lithosphere`, correct: false, misconceptionId: "C01-M3", value: "lithosphere_answer_3" },
        { key: "C", text: t`Biosphere, as all living things feel them`, correct: false, misconceptionId: "C01-M2", value: "biosphere_all_living" },
        { key: "D", text: t`None, as they do not affect people`, correct: false, misconceptionId: "C01-M4", value: "none_do_not" },
      ],
      solution: {
        steps: [
          t`The atmosphere is the air round the earth.`,
          t`Winds and weather take place in it.`,
          t`It is a part of physical geography.`,
        ],
        figure: whole(F.spheres),
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Which pair is matched correctly?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Trade: lithosphere`, correct: false, misconceptionId: "C01-M1", value: "trade_lithosphere_3" },
        { key: "B", text: t`Rivers: human geography`, correct: false, misconceptionId: "C01-M2", value: "rivers_human_geography" },
        { key: "C", text: t`Food chains: biosphere`, correct: true, value: "food_chains_biosphere" },
        { key: "D", text: t`Mountains: hydrosphere`, correct: false, misconceptionId: "C01-M3", value: "mountains_hydrosphere_3" },
      ],
      solution: {
        steps: [
          t`Food chains link living things, and life makes up the biosphere.`,
          t`Mountains belong to the lithosphere.`,
          t`Trade is human geography; rivers belong to the hydrosphere.`,
        ],
        figure: whole(F.spheres),
      },
    },
  ],
};
