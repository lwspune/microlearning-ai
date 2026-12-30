import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`The slopes of volcanoes in Java are crowded with villages. Why would anyone farm beside a volcano?`,
    reveal: t`For the soil. Volcanic ash weathers into very fertile soil, and good harvests feed many people, even though an eruption may force them to leave.`,
  },
  explanation: {
    intuition: [
      t`Nature makes some places easier to live in than others.`,
      t`**Relief** (the shape of the land) and **climate** come first: people prefer level land and mild weather.`,
      t`People also need fresh water to drink and farm.`,
      t`Fertile soil grows food for many people.`,
    ],
    formal: [
      {
        title: "Relief: plains before mountains",
        points: [
          t`Plains are crowded: crops, roads and factories are easy to set up on level land.`,
          t`Gentle slopes hold fewer people than plains.`,
          t`Mountains hold few people, except where there is a livelihood, as at Dehradun or Leh.`,
        ],
        figure: F.reliefProfile,
      },
      {
        title: "Climate: the milder the better",
        points: [
          t`Very cold lands near the poles have few people; the Eskimos and Lapps are specially adapted to them.`,
          t`Hot deserts such as the Sahara are too dry for most people.`,
          t`The Amazon and Congo lowlands are hot and very wet, with dense forest, so they too are thinly peopled.`,
          t`An **equable climate**, with little change between seasons, attracts people, as round the Mediterranean.`,
        ],
        figure: F.harshClimates,
      },
      {
        title: "Water and soil: the river plains",
        points: [
          t`River valleys give fresh water, so the Nile valley is among the most crowded places on earth.`,
          t`Flood plains also have deep, fertile soil: the Ganga, Irrawaddy, Yangtze and Mississippi plains are crowded.`,
          t`Volcanic soil draws people too, as on the slopes of Java. Black (regur) soil does the same in India.`,
        ],
        figure: F.riverPlains,
      },
      {
        title: "Living at an oasis",
        points: [
          t`An **oasis** is a place in a desert where water reaches the surface, so houses gather round it.`,
          t`Phalodi in the Thar and Al-Ahsa in Saudi Arabia grew round oases.`,
        ],
        figure: F.oasis,
      },
    ],
    worked: {
      prompt: t`Explain why the Ganga plain is crowded while the Himalayas beside it are thinly peopled.`,
      steps: [
        t`Relief: the plain is level and easy to plough and build on; the Himalayas are steep.`,
        t`Climate: the plain is warm enough for crops all year; the high mountains are very cold.`,
        t`Water: the Ganga and its tributaries water the plain.`,
        t`Soil: the plain has deep loam laid down by rivers; mountain soil is thin and stony.`,
      ],
      answer: t`Every physical factor favours the plain, so people settle there.`,
      figure: F.factorTable,
    },
    figure: F.fourPhysical,
    visualSpec: t`A relief profile with houses; maps of harsh climates and river plains; an oasis`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Assumes no one lives in mountains or that all high land is empty.",
      remediation: "Mountains are thinly peopled, not empty. Where there is work, towns grow: Dehradun and Leh are examples.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks more rain and more heat always make a place better to live in.",
      remediation: "Extremes keep people away. The Amazon and Congo basins get heavy rain and heat all year, yet have few people.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M3",
      mistake: "Names a human factor, such as jobs or transport, when a physical one is asked.",
      remediation: "Physical factors come from nature: relief, climate, water and soil. Jobs, roads and laws are made by people.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks danger from a volcano or flood keeps a fertile area empty.",
      remediation: "People weigh the danger against the soil. Volcanic slopes and flood plains are often crowded because they are so fertile.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Assumes a desert has no settlements at all.",
      remediation: "A desert has settlements wherever water can be had, at an oasis or along a river such as the Nile.",
      fallback: { kind: "concept", id: "C01" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`Which of these is a physical factor affecting the distribution of population?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Relief`, correct: true, value: "relief_answer_3" },
        { key: "B", text: t`Transport`, correct: false, misconceptionId: "C02-M3", value: "transport_answer_3" },
        { key: "C", text: t`Urbanisation`, correct: false, misconceptionId: "C02-M1", value: "urbanisation_answer_3" },
        { key: "D", text: t`Mining`, correct: false, misconceptionId: "C02-M2", value: "mining_answer_3" },
      ],
      solution: {
        steps: [
          t`Physical factors come from nature: relief, climate, water and soil.`,
          t`Transport, urbanisation and mining are the work of people, so they are human factors.`,
          t`Relief, the shape of the land, is the physical one here.`,
        ],
        figure: whole(F.fourPhysical),
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Why do many people live on the slopes of volcanoes in Java?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`The volcanoes there can never erupt again`, correct: false, misconceptionId: "C02-M4", value: "volcanoes_there_can" },
        { key: "B", text: t`Every flat part of the island is under water`, correct: false, misconceptionId: "C02-M1", value: "every_flat_part" },
        { key: "C", text: t`The government pays people to settle there`, correct: false, misconceptionId: "C02-M3", value: "government_pays_people" },
        { key: "D", text: t`Weathered ash and lava make the soil very fertile`, correct: true, value: "weathered_ash_lava" },
      ],
      solution: {
        steps: [
          t`Volcanic material weathers into soil rich in plant food.`,
          t`Good harvests support many people on a small area.`,
          t`The danger remains: people had to leave their homes when Mount Agung in Bali erupted.`,
        ],
        figure: whole(F.evacuation),
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`The Congo basin gets heavy rain and heat all through the year. Its population is sparse mainly because`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`it is a high mountain where no one can live`, correct: false, misconceptionId: "C02-M1", value: "high_mountain_where" },
        { key: "B", text: t`its climate is unhealthy and its forest dense`, correct: true, value: "climate_unhealthy_forest" },
        { key: "C", text: t`it needs still more rain and heat for farming`, correct: false, misconceptionId: "C02-M2", value: "needs_still_more" },
        { key: "D", text: t`it is a desert except at a few oases`, correct: false, misconceptionId: "C02-M5", value: "desert_except_few" },
      ],
      solution: {
        steps: [
          t`The Congo basin is an equatorial lowland.`,
          t`Heat and rain all year grow dense forest and make the climate unhealthy.`,
          t`Clearing land and building roads is hard, so few people live there.`,
        ],
        figure: whole(F.harshClimates),
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Al-Ahsa in Saudi Arabia and Phalodi in the Thar are both settlements that grew`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`on the slopes of an old volcano`, correct: false, misconceptionId: "C02-M4", value: "slopes_old_volcano" },
        { key: "B", text: t`round an oasis in a desert`, correct: true, value: "round_oasis_desert" },
        { key: "C", text: t`on a mountain pass between two valleys`, correct: false, misconceptionId: "C02-M1", value: "mountain_pass_between" },
        { key: "D", text: t`in a rainforest with rain all year`, correct: false, misconceptionId: "C02-M2", value: "rainforest_rain_all" },
      ],
      solution: {
        steps: [
          t`Both places lie in deserts, where water decides everything.`,
          t`At an oasis, water reaches the surface.`,
          t`People, date palms and animals gather there, so a town grows.`,
        ],
        figure: whole(F.oasis),
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Which pair of places would you expect to be thinly peopled because of climate?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`The Nile valley and coastal India`, correct: false, misconceptionId: "C02-M5", value: "nile_valley_coastal" },
        { key: "B", text: t`Greenland and the Sahara`, correct: true, value: "greenland_sahara_3" },
        { key: "C", text: t`The Mediterranean coast and Java`, correct: false, misconceptionId: "C02-M2", value: "mediterranean_coast_java" },
        { key: "D", text: t`The Ganga plain and the Yangtze plain`, correct: false, misconceptionId: "C02-M4", value: "ganga_plain_yangtze" },
      ],
      solution: {
        steps: [
          t`Greenland is covered with ice and is too cold for farming.`,
          t`The Sahara is too hot and dry.`,
          t`The other places have water and a climate that allows good crops, so they are crowded.`,
        ],
        figure: whole(F.harshClimates),
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Leh lies high in the Himalayas, yet it is a fair-sized town. What does this show?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Mountains can hold people where there is a livelihood`, correct: true, value: "mountains_can_hold" },
        { key: "B", text: t`High mountains are as crowded as the plains`, correct: false, misconceptionId: "C02-M1", value: "high_mountains_crowded" },
        { key: "C", text: t`The colder a place is, the more people it draws`, correct: false, misconceptionId: "C02-M2", value: "colder_place_more" },
        { key: "D", text: t`Relief has no effect on where people live`, correct: false, misconceptionId: "C02-M3", value: "relief_has_no" },
      ],
      solution: {
        steps: [
          t`Mountains are usually thinly peopled.`,
          t`But where people can earn a living, through trade, travel or government work, they gather.`,
          t`Leh and Dehradun are the book's examples.`,
        ],
        figure: whole(F.reliefProfile),
      },
    },
  ],
};
