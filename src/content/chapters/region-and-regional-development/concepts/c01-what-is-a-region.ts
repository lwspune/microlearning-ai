import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`The Sahara, the Thar and the Gobi are thousands of kilometres apart. Yet a geographer puts them in one group. Why?`,
    reveal: t`They share one feature: a very dry climate. Shared features are how geographers mark out regions.`,
  },
  explanation: {
    intuition: [
      t`A **region** is an area whose parts share some feature.`,
      t`Where the feature changes, another region begins.`,
    ],
    formal: [
      {
        title: "What the feature can be",
        points: [
          t`**Natural:** relief, climate, soil, vegetation. The Himalaya; the Ganga basin.`,
          t`**Human:** government, language, economy. Maharashtra; the Marathi-speaking belt.`,
        ],
        figure: F.basisCards,
      },
      {
        title: "One feature, many places",
        points: [
          t`These are all deserts: dry land with few plants.`,
        ],
        figure: F.deserts,
      },
      {
        title: "Another feature: mountains",
        points: [
          t`Each range is high and rugged, so each is a mountain region.`,
        ],
        figure: F.rangesMap,
      },
      {
        title: "Four marks of a region",
        points: [
          t`**Location:** it can be given in latitude and longitude.`,
          t`**Extent:** the area it covers.`,
          t`**Boundary:** the line where it ends and another begins.`,
          t`**Order:** it may contain smaller regions.`,
        ],
        figure: F.attributes,
      },
      {
        title: "Regions within regions",
        points: [
          t`A State contains districts.`,
          t`A district contains talukas, and a taluka contains villages. Each is a region.`,
        ],
        figure: F.nested,
      },
    ],
    worked: {
      prompt: t`What does each group have in common? (a) Thar, Sahara, Gobi (b) Alps, Rockies (c) Konkan, Vidarbha`,
      steps: [
        t`(a) All are very dry: deserts, a natural feature.`,
        t`(b) All are high ranges: mountains, a natural feature.`,
        t`(c) Both are divisions of Maharashtra: a human feature.`,
      ],
      answer: t`Climate; relief; the State they belong to.`,
      figure: F.oddOne,
    },
    figure: F.commonFeature,
    visualSpec: t`Two areas side by side; two cards of bases; maps of deserts and ranges; a labelled region; boxes inside boxes`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Thinks a region must be large.",
      remediation: "A region can be any size. A village is a region, and so is a continent.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Thinks only natural features can mark a region.",
      remediation: "Language, government and economy mark regions too, such as a State or a language belt.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks a region cannot contain smaller regions.",
      remediation: "A State contains districts, and a district contains talukas. Each is a region.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Groups places by nearness instead of by the shared feature.",
      remediation: "What counts is the common feature. The Thar and the Sahara are far apart, yet both are deserts.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`What makes an area a region?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`A feature shared by all its parts`, correct: true, value: "feature_shared_all" },
        { key: "B", text: t`A size of at least one State`, correct: false, misconceptionId: "C01-M1", value: "size_least_one" },
        { key: "C", text: t`A river or a mountain inside it`, correct: false, misconceptionId: "C01-M2", value: "river_or_mountain" },
        { key: "D", text: t`Its nearness to other such areas`, correct: false, misconceptionId: "C01-M4", value: "nearness_other_such" },
      ],
      solution: {
        steps: [
          t`A region is marked out by something its parts have in common.`,
          t`That may be relief, climate, language or government.`,
          t`Its size does not matter.`,
        ],
        figure: whole(F.commonFeature),
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Which does **not** belong with the others: Thar, Sahara, Himalaya, Gobi?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Himalaya`, correct: true, value: "himalaya_answer_3" },
        { key: "B", text: t`Sahara, as it is far from the others`, correct: false, misconceptionId: "C01-M4", value: "sahara_far_others" },
        { key: "C", text: t`Thar, as it is the smallest of them`, correct: false, misconceptionId: "C01-M1", value: "thar_smallest_them" },
        { key: "D", text: t`None: all of them are natural regions`, correct: false, misconceptionId: "C01-M2", value: "none_all_them" },
      ],
      solution: {
        steps: [
          t`The Thar, Sahara and Gobi are deserts.`,
          t`The Himalaya is a mountain range.`,
          t`The group is formed by the shared feature, not by size or distance.`,
        ],
        figure: whole(F.deserts),
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Which of these is a political region?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`The hills near Pune city`, correct: false, misconceptionId: "C01-M4", value: "hills_near_pune" },
        { key: "B", text: t`None: a district is too small to be a region`, correct: false, misconceptionId: "C01-M1", value: "none_district_too" },
        { key: "C", text: t`Pune district`, correct: true, value: "pune_district_3" },
        { key: "D", text: t`The Ganga river basin`, correct: false, misconceptionId: "C01-M2", value: "ganga_river_basin" },
      ],
      solution: {
        steps: [
          t`A political region has a boundary fixed by government.`,
          t`A district is such an area.`,
          t`A river basin and hills are physical regions.`,
        ],
        figure: whole(F.basisCards),
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Haveli taluka lies in Pune district, which lies in Maharashtra. Which statement is right?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`All three are regions, one inside another`, correct: true, value: "all_three_regions" },
        { key: "B", text: t`Only the State is a region, as it holds the rest`, correct: false, misconceptionId: "C01-M3", value: "only_state_region" },
        { key: "C", text: t`Only the State is large enough to be a region`, correct: false, misconceptionId: "C01-M1", value: "only_state_large" },
        { key: "D", text: t`None is a region, as people made the borders`, correct: false, misconceptionId: "C01-M2", value: "none_region_people" },
      ],
      solution: {
        steps: [
          t`Each has its own location, extent and boundary.`,
          t`Regions can contain smaller regions.`,
          t`So the taluka, the district and the State are all regions.`,
        ],
        figure: whole(F.nested),
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Which is a natural base for dividing an area into regions?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Relief`, correct: true, value: "relief_answer_3" },
        { key: "B", text: t`Language, as people are born with it`, correct: false, misconceptionId: "C01-M2", value: "language_people_born" },
        { key: "C", text: t`Distance from the capital`, correct: false, misconceptionId: "C01-M4", value: "distance_capital_3" },
        { key: "D", text: t`The number of talukas`, correct: false, misconceptionId: "C01-M3", value: "number_talukas_3" },
      ],
      solution: {
        steps: [
          t`Relief means the height and shape of the land. It is part of nature.`,
          t`Language and government come from people.`,
          t`The Himalaya and the Northern Plains are separated by relief.`,
        ],
        figure: whole(F.basisCards),
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`The Northern Plains of India include the Ganga–Yamuna plains and the Brahmaputra plains. What are these two?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Too small to be called regions`, correct: false, misconceptionId: "C01-M1", value: "too_small_called" },
        { key: "B", text: t`Parts that share only their nearness`, correct: false, misconceptionId: "C01-M4", value: "parts_share_only" },
        { key: "C", text: t`Sub-regions of one larger region`, correct: true, value: "sub_regions_one" },
        { key: "D", text: t`Not regions, as they lie inside another`, correct: false, misconceptionId: "C01-M3", value: "not_regions_lie" },
      ],
      solution: {
        steps: [
          t`Both are level river plains, so they belong to the Northern Plains.`,
          t`Each also has a river of its own.`,
          t`So each is a smaller region within the larger one.`,
        ],
        figure: whole(F.attributes),
      },
    },
  ],
};
