import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`A satellite picture shows a large green field in a city. Is it a cricket ground, a racecourse or an army parade ground?`,
    reveal: t`The picture alone cannot tell you. It shows what covers the ground, grass. To know what people do there, you must go and find out.`,
  },
  explanation: {
    intuition: [
      t`**Land cover** is what lies on the ground: grass, water, buildings. **Land use** is what people do with it.`,
      t`A satellite shows the cover: here, water. Its use must be learnt on the ground.`,
      t`The same cover can have different uses: a building may be a home or an office.`,
    ],
    formal: [
      {
        title: "How a town uses its land",
        points: [
          t`**Commercial:** shops and offices, crowded in the **CBD** (Central Business District) at the core.`,
          t`**Residential:** houses and flats, the largest use in most towns.`,
          t`**Industrial** and **transport:** factories, roads, railways, stations.`,
          t`**Recreational:** parks, playgrounds, theatres.`,
          t`**Institutional:** colleges, universities, cantonments.`,
          t`**Plot layouts:** empty plots at the edge of the town, ready for building.`,
        ],
        figure: F.townPlan,
      },
      {
        title: "Ichalkaranji in 2007",
        points: [
          t`The dense town (pink) sits in the middle of farmland.`,
          t`Pale pink areas have only a few buildings.`,
          t`Light purple areas are scrub wasteland.`,
        ],
        figure: F.ichalkaranji07,
      },
      {
        title: "Ichalkaranji in 2017",
        points: [
          t`Many thinly built areas have filled up.`,
          t`Scrub has turned into industrial areas (dark blue).`,
          t`Building has spread along the roads at the edge of the city.`,
        ],
        figure: F.ichalkaranji17,
      },
      {
        title: "A city also grows upward",
        points: [
          t`When land in the centre becomes costly, buildings rise instead of spreading.`,
          t`So the skyline changes as land use changes.`,
        ],
        figure: F.skyline,
      },
    ],
    worked: {
      prompt: t`A building has a shop on the ground floor, a clinic and an office above it, and flats on top. What are its land cover and its land use?`,
      steps: [
        t`Land cover: a building, so built-up land.`,
        t`Land use: commercial and residential together on one plot.`,
      ],
      answer: t`Built-up cover, with **mixed land use**.`,
      figure: F.mixedWorked,
    },
    figure: F.coverUse,
    visualSpec: t`Cover and use compared; a town plan; Ichalkaranji in 2007 and 2017`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Swaps land use and land cover.",
      remediation: "Cover is what is on the ground, such as water or forest. Use is what people do there, such as recreation.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Thinks a satellite picture alone shows how land is used.",
      remediation: "A picture shows the cover. The use has to be found out on the ground, from maps or from people.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Puts a piece of city land in the wrong class of use.",
      remediation: "Ask what people do there: live (residential), buy and sell (commercial), make goods (industrial), learn (institutional), relax (recreational).",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks each area of a city can have only one use.",
      remediation: "Homes, shops, schools and clinics often stand together. That is mixed land use.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`A lake is used for boating and swimming. What is its land use?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`None: water has no land use`, correct: false, misconceptionId: "C05-M4", value: "none_water_has" },
        { key: "B", text: t`Recreational`, correct: true, value: "recreational_answer_3" },
        { key: "C", text: t`Water`, correct: false, misconceptionId: "C05-M1", value: "water_answer_3" },
        { key: "D", text: t`Institutional`, correct: false, misconceptionId: "C05-M3", value: "institutional_answer_3" },
      ],
      solution: {
        steps: [
          t`Land use is what people do with the place.`,
          t`They go there to enjoy themselves.`,
          t`So the use is recreational; water is the land cover.`,
        ],
        figure: whole(F.coverUse),
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`Which of these can be read directly from a satellite picture?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`That a building is used as a bank`, correct: false, misconceptionId: "C05-M2", value: "building_used_bank" },
        { key: "B", text: t`That a hall is used for examinations`, correct: false, misconceptionId: "C05-M3", value: "hall_used_examinations" },
        { key: "C", text: t`That a field is used for cricket matches`, correct: false, misconceptionId: "C05-M1", value: "field_used_cricket" },
        { key: "D", text: t`That an area is covered with forest`, correct: true, value: "area_covered_forest" },
      ],
      solution: {
        steps: [
          t`Satellites record the surface: land cover.`,
          t`Forest is a kind of cover.`,
          t`The use of a building, hall or field has to be checked on the ground.`,
        ],
        figure: whole(F.coverUse),
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`What is the CBD of a city?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`The core area where business is concentrated`, correct: true, value: "core_area_where" },
        { key: "B", text: t`The outer area where empty plots are sold`, correct: false, misconceptionId: "C05-M3", value: "outer_area_where" },
        { key: "C", text: t`The only area where people may live`, correct: false, misconceptionId: "C05-M4", value: "only_area_where" },
        { key: "D", text: t`The part of the city covered with grass`, correct: false, misconceptionId: "C05-M1", value: "part_city_covered" },
      ],
      solution: {
        steps: [
          t`CBD stands for Central Business District.`,
          t`It is the cluster of shops, banks and offices at the core.`,
          t`Empty plot layouts lie at the edge of the town.`,
        ],
        figure: whole(F.townPlan),
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`A street has flats, shops, a school and a clinic side by side. This is an example of`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`industrial land use`, correct: false, misconceptionId: "C05-M3", value: "industrial_land_use" },
        { key: "B", text: t`mixed land cover`, correct: false, misconceptionId: "C05-M1", value: "mixed_land_cover" },
        { key: "C", text: t`mixed land use`, correct: true, value: "mixed_land_use" },
        { key: "D", text: t`residential use only`, correct: false, misconceptionId: "C05-M4", value: "residential_use_only" },
      ],
      solution: {
        steps: [
          t`Several kinds of use exist together in one area.`,
          t`That is mixed land use.`,
          t`Their cover is all the same: built-up land.`,
        ],
        figure: whole(F.mixedWorked),
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Between 2007 and 2017 the maps of Ichalkaranji show scrub wasteland changing into`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`industrial areas`, correct: true, value: "industrial_areas_3" },
        { key: "B", text: t`parks and gardens`, correct: false, misconceptionId: "C05-M3", value: "parks_gardens_3" },
        { key: "C", text: t`the use of a forest`, correct: false, misconceptionId: "C05-M1", value: "use_forest_3" },
        { key: "D", text: t`no use of any kind`, correct: false, misconceptionId: "C05-M4", value: "no_use_any" },
      ],
      solution: {
        steps: [
          t`Compare the light purple scrub of 2007 with the same places in 2017.`,
          t`Several have turned dark blue.`,
          t`Dark blue is the colour for industrial land.`,
        ],
        figure: whole(F.ichalkaranji17),
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Universities, insurance offices and cantonments are placed under which urban land use?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Institutional`, correct: true, value: "institutional_answer_3" },
        { key: "B", text: t`Residential`, correct: false, misconceptionId: "C05-M3", value: "residential_answer_3" },
        { key: "C", text: t`Mixed, as all city land is`, correct: false, misconceptionId: "C05-M4", value: "mixed_all_city" },
        { key: "D", text: t`Built-up`, correct: false, misconceptionId: "C05-M1", value: "built_up_3" },
      ],
      solution: {
        steps: [
          t`These places house institutions and their work.`,
          t`They are grouped as institutional areas.`,
          t`Built-up is a land cover, not a use.`,
        ],
        figure: whole(F.townPlan),
      },
    },
  ],
};
