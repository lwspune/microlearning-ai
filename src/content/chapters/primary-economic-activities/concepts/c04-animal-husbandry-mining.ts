import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`Gold is dug in hot Africa and gas is drilled in frozen Siberia. Yet great cattle ranches keep to certain latitudes. Why?`,
    reveal: t`Cattle need grass, and grass needs the right climate. Minerals lie wherever the rocks formed them, hot or cold.`,
  },
  explanation: {
    intuition: [
      t`**Animal husbandry** follows the grass, and grass follows climate.`,
      t`**Mining** follows the ore, and ore lies where the rocks hold it.`,
      t`So animal husbandry is tied to latitude. Mining is not, directly.`,
    ],
    formal: [
      {
        title: "Commercial animal husbandry",
        points: [
          t`It lies mainly between 30° and 60° N, and between 30° and 55° S.`,
          t`These bands hold great grasslands: Prairies, Pampas, Steppes, Veld and Downs.`,
        ],
        figure: F.grasslands,
      },
      {
        title: "What helps, what hinders",
        points: [
          t`Wide grassland gives plenty of fodder; that of the equatorial region is poor.`,
          t`A mild climate helps. Hot, wet climates do not suit it.`,
          t`Large estates, machines and markets made it commercial in the Americas and Australia.`,
        ],
        figure: F.ranchTable,
      },
      {
        title: "Mining is found at every latitude",
        points: [
          t`The spread of minerals is very uneven.`,
          t`Oil and gas also come from under the sea, as at Mumbai High in the Arabian Sea.`,
        ],
        figure: F.minesMap,
      },
      {
        title: "From ore to development",
        points: [
          t`Ore must be there first. Its value and the shape of the rocks matter too.`,
          t`Then mining needs money, machines and skilled workers.`,
          t`Transport and industries grow up near the mines.`,
          t`The region's economy grows, as on the Chhota Nagpur plateau.`,
        ],
        figure: F.mineChain,
      },
    ],
    worked: {
      prompt: t`Animal husbandry can be described by latitude, but mining cannot. Explain with the ladder of latitudes.`,
      steps: [
        t`Commercial cattle rearing appears on the 45° line, where the great grasslands lie.`,
        t`Mines appear near 0°, 25°, 45° and 65°: only the presence of ore decides.`,
      ],
      answer: t`Grass depends on climate, and so on latitude; ore does not.`,
      figure: F.latitudeWorked,
    },
    figure: F.grassAndRock,
    visualSpec: t`Two panels, grass and rock; a map of grasslands; a map of mines; a chain from mine to development`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Thinks mining depends on latitude or climate as farming does.",
      remediation: "Minerals lie where rocks formed them. Mines are found in hot, mild and frozen lands.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Thinks equatorial forests are good for commercial animal rearing.",
      remediation: "Their dense forest, hot wet climate and poor fodder discourage it.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks a mine opens wherever a mineral is present.",
      remediation: "Mining also needs money, machines, skill, transport and a mineral worth the cost.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Matches a grassland with the wrong continent.",
      remediation: "Pampas: South America. Prairies: North America. Steppes: Eurasia. Veld: South Africa. Downs: Australia.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`Which primary activity is **not** directly related to latitude?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Animal husbandry, as cattle do best in hot forests`, correct: false, misconceptionId: "C04-M2", value: "animal_husbandry_cattle" },
        { key: "B", text: t`Wheat farming, as the Pampas lie in Asia`, correct: false, misconceptionId: "C04-M4", value: "wheat_farming_pampas" },
        { key: "C", text: t`Mining`, correct: true, value: "mining_answer_3" },
        { key: "D", text: t`None: every one depends on climate`, correct: false, misconceptionId: "C04-M1", value: "none_every_one" },
      ],
      solution: {
        steps: [
          t`Farming, forests and grazing need the right climate, which changes with latitude.`,
          t`Minerals depend on the rocks below.`,
          t`So mining is not directly related to latitude.`,
        ],
        figure: whole(F.minesMap),
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`In which region of South America is animal husbandry carried on commercially?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`The Prairies`, correct: false, misconceptionId: "C04-M4", value: "prairies_answer_3" },
        { key: "B", text: t`The Amazon forest`, correct: false, misconceptionId: "C04-M2", value: "amazon_forest_3" },
        { key: "C", text: t`The gold mines of its coast`, correct: false, misconceptionId: "C04-M1", value: "gold_mines_coast" },
        { key: "D", text: t`The Pampas`, correct: true, value: "pampas_answer_3" },
      ],
      solution: {
        steps: [
          t`The Pampas are the temperate grasslands of Argentina and Uruguay.`,
          t`Wide pasture and a mild climate suit cattle.`,
          t`The Prairies are in North America.`,
        ],
        figure: whole(F.grasslands),
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`Between which latitudes is animal husbandry mainly found?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`60°–90° N and 55°–90° S`, correct: false, misconceptionId: "C04-M4", value: "n_60_90_n" },
        { key: "B", text: t`All latitudes from 0° to 90°`, correct: false, misconceptionId: "C04-M1", value: "all_latitudes_0" },
        { key: "C", text: t`30°–60° N and 30°–55° S`, correct: true, value: "n_30_60_n" },
        { key: "D", text: t`0°–10° N and 0°–10° S`, correct: false, misconceptionId: "C04-M2", value: "n_0_10_n" },
      ],
      solution: {
        steps: [
          t`The great temperate grasslands lie in the middle latitudes.`,
          t`In the north they lie from 30° to 60°; in the south, from 30° to 55°.`,
          t`The equatorial belt has dense forest and poor fodder.`,
        ],
        figure: whole(F.grasslands),
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`A valuable ore is found in high, roadless mountains, but no mine is opened. What is the best explanation?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`It has not been seen, or a mine would have opened`, correct: false, misconceptionId: "C04-M3", value: "has_not_been" },
        { key: "B", text: t`Ores can be mined only in warm latitudes`, correct: false, misconceptionId: "C04-M1", value: "ores_can_mined" },
        { key: "C", text: t`Mines open first in equatorial forests`, correct: false, misconceptionId: "C04-M2", value: "mines_open_first" },
        { key: "D", text: t`Digging and carrying the ore would cost too much`, correct: true, value: "digging_carrying_ore" },
      ],
      solution: {
        steps: [
          t`Finding a mineral is only the first condition.`,
          t`Mining also needs machines, workers and transport at a reasonable cost.`,
          t`Without roads the ore cannot be taken out profitably.`,
        ],
        figure: whole(F.mineChain),
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Why is animal husbandry little developed in the equatorial region?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`The Steppes there are used for wheat`, correct: false, misconceptionId: "C04-M4", value: "steppes_there_used" },
        { key: "B", text: t`Dense forest, a harsh climate and poor-quality fodder`, correct: true, value: "dense_forest_harsh" },
        { key: "C", text: t`Its fodder is rich, but the people do not need it`, correct: false, misconceptionId: "C04-M2", value: "fodder_rich_but" },
        { key: "D", text: t`There are no mines to feed the animals`, correct: false, misconceptionId: "C04-M1", value: "there_no_mines" },
      ],
      solution: {
        steps: [
          t`The equatorial region is hot and wet all year.`,
          t`Forest leaves little pasture, and the fodder is poor.`,
          t`So commercial animal rearing has not developed.`,
        ],
        figure: whole(F.ranchTable),
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`What does the Mumbai High area in the Arabian Sea produce?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Mineral oil and natural gas`, correct: true, value: "mineral_oil_natural" },
        { key: "B", text: t`Nothing, as mines open only on land`, correct: false, misconceptionId: "C04-M3", value: "nothing_mines_open" },
        { key: "C", text: t`No minerals, as it lies in the tropics`, correct: false, misconceptionId: "C04-M1", value: "no_minerals_lies" },
        { key: "D", text: t`Beef from the Downs grassland`, correct: false, misconceptionId: "C04-M4", value: "beef_downs_grassland" },
      ],
      solution: {
        steps: [
          t`Minerals are also found below the sea floor.`,
          t`Wells at Mumbai High bring up mineral oil and natural gas.`,
          t`This is offshore mining.`,
        ],
        figure: whole(F.minesMap),
      },
    },
  ],
};
