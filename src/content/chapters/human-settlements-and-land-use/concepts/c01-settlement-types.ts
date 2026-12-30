import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Villages in the old days were often built tight inside a wall, with every field outside. Why not live beside your own field?`,
    reveal: t`For safety. Attacks were common, and people living close together could defend themselves. In a safe, well-watered land, houses can spread out.`,
  },
  explanation: {
    intuition: [
      t`A **settlement** is a place where people build houses, live and work.`,
      t`Level land, water, good soil and a mild climate invite settlement.`,
      t`Steep, dry or frozen land is left empty.`,
    ],
    formal: [
      {
        title: "Four types, by spacing",
        points: [
          t`**Compact** (clustered or nucleated): houses stand close together, with the fields around them.`,
          t`**Semi-clustered** (fragmented): a main group, with smaller groups a little apart.`,
          t`**Dispersed:** single houses spread widely over the land.`,
          t`**Isolated:** a house, or two or three, alone in a forest or on a hill.`,
        ],
        figure: F.fourTypes,
      },
      {
        title: "Small and large settlements",
        points: [
          t`A **hamlet** is a very small settlement; a village is larger. Both are rural.`,
          t`Towns, cities and metropolises are urban: larger, and usually compact.`,
          t`The larger a settlement, the more kinds of services it offers.`,
        ],
        figure: F.sizeLadder,
      },
    ],
    worked: {
      prompt: t`Settlement A has a wall, a gate and houses pressed together. In settlement B each family lives beside its own field. Name the types and a likely reason for each.`,
      steps: [
        t`A: houses close together make it compact; the wall points to defence.`,
        t`B: single houses far apart make it dispersed; land and water are found everywhere, so nobody needs to crowd.`,
      ],
      answer: t`A is compact, for security; B is dispersed.`,
      figure: F.typesWorked,
    },
    figure: F.site,
    visualSpec: t`A site beside a river; four panels of houses by spacing; settlements growing in size`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Swaps compact and dispersed settlements.",
      remediation: "Compact means close together. Dispersed means scattered.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Judges the type by the number of houses instead of their spacing.",
      remediation: "Type depends on how far apart the houses stand. A small hamlet can be compact.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks nature alone decides how a settlement is built.",
      remediation: "Social reasons matter too: fear of attack once made people build close together.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks settlements grow on any land, whatever its slope or water supply.",
      remediation: "People settle first where the land is level and water is near. In dry lands houses follow the water.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`Houses stand close together in one group with farmland all round them. What type of settlement is this?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Compact settlement`, correct: true, value: "compact_settlement_3" },
        { key: "B", text: t`Dispersed settlement`, correct: false, misconceptionId: "C01-M1", value: "dispersed_settlement_3" },
        { key: "C", text: t`Isolated settlement, as it is only one group`, correct: false, misconceptionId: "C01-M2", value: "isolated_settlement_only" },
        { key: "D", text: t`No type: it depends on the slope of the land`, correct: false, misconceptionId: "C01-M4", value: "no_type_depends" },
      ],
      solution: {
        steps: [
          t`Look at the spacing of the houses.`,
          t`They are close together, in one group.`,
          t`That is a compact, or clustered or nucleated, settlement.`,
        ],
        figure: whole(F.fourTypes),
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`For a long time, fear of attack by outsiders led people to build`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`nucleated settlements`, correct: true, value: "nucleated_settlements_3" },
        { key: "B", text: t`dispersed settlements`, correct: false, misconceptionId: "C01-M1", value: "dispersed_settlements_3" },
        { key: "C", text: t`no differently, as only nature decides`, correct: false, misconceptionId: "C01-M3", value: "no_differently_only" },
        { key: "D", text: t`settlements of a single house`, correct: false, misconceptionId: "C01-M2", value: "settlements_single_house" },
      ],
      solution: {
        steps: [
          t`People living close together could warn and help one another.`,
          t`A nucleated group could also be walled.`,
          t`So security favoured nucleated, or compact, settlements.`,
        ],
        figure: whole(F.typesWorked),
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`On what basis are settlements divided into compact, semi-clustered, dispersed and isolated?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`The rainfall and soil of the place`, correct: false, misconceptionId: "C01-M3", value: "rainfall_soil_place" },
        { key: "B", text: t`The height of the land above the sea`, correct: false, misconceptionId: "C01-M4", value: "height_land_above" },
        { key: "C", text: t`The spacing between the houses`, correct: true, value: "spacing_between_houses" },
        { key: "D", text: t`The number of people in them`, correct: false, misconceptionId: "C01-M2", value: "number_people_them" },
      ],
      solution: {
        steps: [
          t`In a compact settlement the houses are close; in a dispersed one they are far apart.`,
          t`So the test is the distance between houses.`,
          t`Population gives the size (hamlet, village, town), not this type.`,
        ],
        figure: whole(F.fourTypes),
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`In a dry region, where are you most likely to find the houses?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Along the source of water`, correct: true, value: "along_source_water" },
        { key: "B", text: t`Spread evenly over all the land`, correct: false, misconceptionId: "C01-M4", value: "spread_evenly_over" },
        { key: "C", text: t`Wherever an army once camped`, correct: false, misconceptionId: "C01-M3", value: "wherever_army_once" },
        { key: "D", text: t`On hilltops, one house on each`, correct: false, misconceptionId: "C01-M2", value: "hilltops_one_house" },
      ],
      solution: {
        steps: [
          t`Every settlement needs water.`,
          t`In a dry region it is found only in a few places.`,
          t`So houses gather along a stream, or round a well or lake.`,
        ],
        figure: whole(F.site),
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`A hamlet has only eight houses, all standing close together. Which description is right?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`It is small and compact`, correct: true, value: "small_compact_3" },
        { key: "B", text: t`It is dispersed, as it has few houses`, correct: false, misconceptionId: "C01-M2", value: "dispersed_has_few" },
        { key: "C", text: t`It is dispersed, as the houses are close`, correct: false, misconceptionId: "C01-M1", value: "dispersed_houses_close" },
        { key: "D", text: t`It is isolated from all water and soil`, correct: false, misconceptionId: "C01-M4", value: "isolated_all_water" },
      ],
      solution: {
        steps: [
          t`Eight houses make it small: a hamlet.`,
          t`They stand close together, so its type is compact.`,
          t`Size and type are two different things.`,
        ],
        figure: whole(F.sizeLadder),
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Which place is the least likely to have a settlement?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`A plain with no fort near it`, correct: false, misconceptionId: "C01-M3", value: "plain_no_fort" },
        { key: "B", text: t`A flat field at a crossroads`, correct: false, misconceptionId: "C01-M1", value: "flat_field_crossroads" },
        { key: "C", text: t`A steep, dry hillside`, correct: true, value: "steep_dry_hillside" },
        { key: "D", text: t`A level river bank above flood level`, correct: false, misconceptionId: "C01-M4", value: "level_river_bank" },
      ],
      solution: {
        steps: [
          t`People need level ground to build and water to live.`,
          t`A steep, dry hillside has neither.`,
          t`The other three places are level and easy to reach.`,
        ],
        figure: whole(F.site),
      },
    },
  ],
};
