import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`To find where dengue will spread next, you need to know about mosquitoes, rain, crowds and maps. Which subject is that?`,
    reveal: t`Geography, with help from biology, meteorology, demography and computing. Geography joins what other subjects study apart.`,
  },
  explanation: {
    intuition: [
      t`Geography shares ground with almost every other subject.`,
      t`Where two subjects meet, a branch of geography grows.`,
    ],
    formal: [
      {
        title: "The whole picture",
        points: [
          t`Physical geography meets the natural sciences. Human geography meets the social sciences.`,
          t`The techniques come from mathematics, statistics, engineering and computing.`,
        ],
        figure: F.linksBook,
      },
      {
        title: "Links with the natural sciences",
        points: [
          t`Geology studies rocks: geomorphology studies landforms.`,
          t`Meteorology studies weather: climatology studies climate.`,
          t`Hydrology studies water: oceanography studies oceans.`,
          t`Pedology studies soil: geography of soils studies where each soil lies.`,
        ],
        figure: F.physicalPairs,
      },
      {
        title: "Links with the social sciences",
        points: [
          t`Demography: population geography.`,
          t`Economics: economic geography.`,
          t`Political science: political geography.`,
          t`History: historical geography.`,
          t`Sociology: social geography.`,
        ],
        figure: F.humanPairs,
      },
      {
        title: "Tools it borrows",
        points: [
          t`Mathematics: map projections and scales.`,
          t`Statistics: averages, correlation.`,
          t`Computer science: Geographic Information Systems (GIS).`,
        ],
        figure: F.toolPairs,
      },
    ],
    worked: {
      prompt: t`Which subjects would help a geographer to predict where dengue will spread?`,
      steps: [
        t`Biology: how the mosquito lives and breeds.`,
        t`Meteorology: where and when it rains.`,
        t`Demography: where people are crowded.`,
        t`Computing: a GIS map that puts these together.`,
      ],
      answer: t`Several subjects together, joined on one map.`,
      figure: F.dengueWorked,
    },
    figure: F.overlap,
    visualSpec: t`Two overlapping circles; the book's wheel of links; three tables of pairs; a study of dengue`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Matches a subject with the wrong branch of geography.",
      remediation: "Look at what is studied: rocks and landforms, weather and climate, soil, people.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Links human geography with the natural sciences only.",
      remediation: "Human geography is tied to the social sciences: economics, history, politics, sociology.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks geography needs no mathematics or statistics.",
      remediation: "Maps need projections and scales. Data needs averages and correlation.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Thinks a shared topic means geography only copies the other subject.",
      remediation: "Geography asks where and why there. That view over space is its own.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`Climatology is most closely linked with which subject?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Sociology`, correct: false, misconceptionId: "C04-M2", value: "sociology_answer_3" },
        { key: "B", text: t`None that uses numbers`, correct: false, misconceptionId: "C04-M3", value: "none_uses_numbers" },
        { key: "C", text: t`Meteorology`, correct: true, value: "meteorology_answer_3" },
        { key: "D", text: t`Pedology`, correct: false, misconceptionId: "C04-M1", value: "pedology_answer_3" },
      ],
      solution: {
        steps: [
          t`Meteorology studies weather and the air.`,
          t`Climate is weather averaged over many years.`,
          t`So climatology and meteorology are closely linked.`,
        ],
        figure: whole(F.physicalPairs),
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`Why is human geography called multidisciplinary?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`It draws on geology, pedology and meteorology alone`, correct: false, misconceptionId: "C04-M2", value: "draws_geology_pedology" },
        { key: "B", text: t`It copies the other subjects and adds nothing new`, correct: false, misconceptionId: "C04-M4", value: "copies_other_subjects" },
        { key: "C", text: t`It uses words only, never figures or statistics`, correct: false, misconceptionId: "C04-M3", value: "uses_words_only" },
        { key: "D", text: t`It draws on economics, history, politics and sociology`, correct: true, value: "draws_economics_history" },
      ],
      solution: {
        steps: [
          t`People's lives have economic, political, social and historical sides.`,
          t`Each is studied by a social science.`,
          t`Human geography uses them all and asks how they vary from place to place.`,
        ],
        figure: whole(F.humanPairs),
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`Population geography has its closest link with`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`hydrology, a natural science`, correct: false, misconceptionId: "C04-M2", value: "hydrology_natural_science" },
        { key: "B", text: t`no subject that counts things`, correct: false, misconceptionId: "C04-M3", value: "no_subject_counts" },
        { key: "C", text: t`demography`, correct: true, value: "demography_answer_3" },
        { key: "D", text: t`geology`, correct: false, misconceptionId: "C04-M1", value: "geology_answer_3" },
      ],
      solution: {
        steps: [
          t`Demography is the study of population.`,
          t`Population geography asks how people are spread over the earth.`,
          t`So the two meet.`,
        ],
        figure: whole(F.humanPairs),
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`Where does a geographer use mathematics?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Nowhere: maps are drawn by eye`, correct: false, misconceptionId: "C04-M3", value: "nowhere_maps_drawn" },
        { key: "B", text: t`In pedology, the study of population`, correct: false, misconceptionId: "C04-M1", value: "pedology_study_population" },
        { key: "C", text: t`Only in copying a mathematics book`, correct: false, misconceptionId: "C04-M4", value: "only_copying_mathematics" },
        { key: "D", text: t`In map projections and scales`, correct: true, value: "map_projections_scales" },
      ],
      solution: {
        steps: [
          t`The round earth has to be shown on a flat sheet.`,
          t`Projections do this by calculation, and every map has a scale.`,
          t`So mathematics is essential for maps.`,
        ],
        figure: whole(F.toolPairs),
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Economics and geography both study trade. What does geography add?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`A study of trade without any figures`, correct: false, misconceptionId: "C04-M3", value: "study_trade_without" },
        { key: "B", text: t`Where trade takes place, and why there`, correct: true, value: "where_trade_takes" },
        { key: "C", text: t`Nothing: it repeats what economics says`, correct: false, misconceptionId: "C04-M4", value: "nothing_repeats_what" },
        { key: "D", text: t`The rocks and weather, and no people`, correct: false, misconceptionId: "C04-M2", value: "rocks_weather_no" },
      ],
      solution: {
        steps: [
          t`Economics looks at prices, costs and incomes.`,
          t`Geography asks where trade flows and how place affects it.`,
          t`The view over space is geography's own.`,
        ],
        figure: whole(F.overlap),
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`Which pair is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Geology: geomorphology`, correct: true, value: "geology_geomorphology_3" },
        { key: "B", text: t`Pedology: climatology`, correct: false, misconceptionId: "C04-M1", value: "pedology_climatology_3" },
        { key: "C", text: t`History: geography of soils`, correct: false, misconceptionId: "C04-M2", value: "history_geography_soils" },
        { key: "D", text: t`Statistics: not used in geography`, correct: false, misconceptionId: "C04-M3", value: "statistics_not_used" },
      ],
      solution: {
        steps: [
          t`Geology studies rocks and the earth's crust.`,
          t`Geomorphology studies the landforms made from them.`,
          t`Pedology goes with soils, and history with historical geography.`,
        ],
        figure: whole(F.physicalPairs),
      },
    },
  ],
};
