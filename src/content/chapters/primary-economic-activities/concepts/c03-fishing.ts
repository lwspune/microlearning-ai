import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`Off Japan, two ocean currents meet, one warm and one cold. Fishing boats crowd there. What are they after?`,
    reveal: t`Where such currents meet, plankton grows in plenty. Small fish eat the plankton, big fish eat the small ones, and boats follow them all.`,
  },
  explanation: {
    intuition: [
      t`The best fishing grounds share a few natural gifts.`,
      t`A wide, shallow **continental shelf**, less than about 200 m deep.`,
      t`Sunlight reaches down, so **plankton**, the food of fish, grows.`,
      t`In the deep ocean, far from the shelf, fish are fewer.`,
    ],
    formal: [
      {
        title: "Where warm and cold currents meet",
        points: [
          t`Off Japan the warm Kuroshio meets the cold Oyashio.`,
          t`Mixing water brings up food for plankton, and fish gather to feed.`,
        ],
        figure: F.currents,
      },
      {
        title: "Coast and climate",
        points: [
          t`A broken coast gives sheltered harbours.`,
          t`Along a straight coast, boats have little shelter from the waves.`,
        ],
        figure: F.coastHarbour,
      },
      {
        title: "Nature and people",
        points: [
          t`Shallow seas, meeting currents, plankton and a cool climate, which keeps fish fresh.`,
          t`Skill, need for food, modern boats and cold storage. Japan has little farmland and many people.`,
        ],
        figure: F.fishFactors,
      },
      {
        title: "The great fishing grounds",
        points: [
          t`Grand Bank, off the east coast of North America.`,
          t`Dogger Bank, in the North Sea of the north-east Atlantic.`,
          t`The north-west Pacific, round Japan.`,
          t`The coast of Peru, in South America.`,
        ],
        figure: F.fishingMap,
      },
    ],
    worked: {
      prompt: t`Two seas: P is 100 m deep, cool, and has two currents meeting. Q is 4,000 m deep and hot. Which suits commercial fishing, and why?`,
      steps: [
        t`P is shallow, its currents bring plankton, and the cool air keeps the catch fresh.`,
        t`Q is too deep for much plankton near its floor, and fish spoil quickly in the heat.`,
      ],
      answer: t`Sea P has the natural conditions for fishing.`,
      figure: F.twoSeas,
    },
    figure: F.shelfIdea,
    visualSpec: t`Section of the continental shelf; the currents off Japan; a map of fishing grounds; two kinds of coast`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks deep water holds more fish because it is bigger.",
      remediation: "Fish food grows where sunlight reaches. Shallow shelf seas are the richest.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks a hot climate helps commercial fishing.",
      remediation: "Fish spoil quickly in heat. Cool climates keep the catch fresh.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks fish need only one kind of current, warm or cold.",
      remediation: "Fish are plentiful where a warm and a cold current meet, because plankton grows there.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks a straight, smooth coast is best for fishing boats.",
      remediation: "A broken coast has inlets that shelter boats and make good harbours.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Puts a fishing ground in the wrong ocean.",
      remediation: "Grand Bank and Dogger Bank are in the Atlantic. Japan fishes in the north-west Pacific.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`Which is the ideal set of conditions for a fishing ground?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Deep sea, meeting currents, plankton, cool climate`, correct: false, misconceptionId: "C03-M1", value: "deep_sea_meeting" },
        { key: "B", text: t`Shallow sea, one warm current, little plankton`, correct: false, misconceptionId: "C03-M3", value: "shallow_sea_one" },
        { key: "C", text: t`Shallow sea, meeting currents, plankton, cool climate`, correct: true, value: "shallow_sea_meeting" },
        { key: "D", text: t`Shallow sea, meeting currents, plankton, hot climate`, correct: false, misconceptionId: "C03-M2", value: "shallow_sea_meeting_currents" },
      ],
      solution: {
        steps: [
          t`Shallow, sunlit water and meeting currents help plankton to grow.`,
          t`Plankton feeds the fish.`,
          t`A cool climate keeps the catch from spoiling.`,
        ],
        figure: whole(F.fishFactors),
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`Why does plankton matter to fishing?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`It needs hot air, as commercial fishing does`, correct: false, misconceptionId: "C03-M2", value: "needs_hot_air" },
        { key: "B", text: t`It grows only where one current flows alone`, correct: false, misconceptionId: "C03-M3", value: "grows_only_where" },
        { key: "C", text: t`It is the food on which fish life depends`, correct: true, value: "food_which_fish" },
        { key: "D", text: t`It grows on the floor of the deepest seas`, correct: false, misconceptionId: "C03-M1", value: "grows_floor_deepest" },
      ],
      solution: {
        steps: [
          t`Plankton are tiny living things that drift in sunlit water.`,
          t`Small fish eat them, and larger fish eat the small ones.`,
          t`So more plankton means more fish.`,
        ],
        figure: whole(F.shelfIdea),
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`Which two currents meet near Japan and make a rich fishing ground?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Two warm currents from the south`, correct: false, misconceptionId: "C03-M3", value: "two_warm_currents" },
        { key: "B", text: t`The currents of the Grand Bank`, correct: false, misconceptionId: "C03-M5", value: "currents_grand_bank" },
        { key: "C", text: t`Two currents that warm the air`, correct: false, misconceptionId: "C03-M2", value: "two_currents_warm" },
        { key: "D", text: t`Warm Kuroshio and cold Oyashio`, correct: true, value: "warm_kuroshio_cold" },
      ],
      solution: {
        steps: [
          t`The Kuroshio comes from the south and is warm.`,
          t`The Oyashio comes from the north and is cold.`,
          t`Plankton grows well where they meet.`,
        ],
        figure: whole(F.currents),
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`In which waters is the Dogger Bank?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`The deepest part of the open Atlantic`, correct: false, misconceptionId: "C03-M1", value: "deepest_part_open" },
        { key: "B", text: t`The hot seas along the equator`, correct: false, misconceptionId: "C03-M2", value: "hot_seas_along" },
        { key: "C", text: t`The North Sea, in the north-east Atlantic`, correct: true, value: "north_sea_north" },
        { key: "D", text: t`The north-west Pacific, close to Japan`, correct: false, misconceptionId: "C03-M5", value: "north_west_pacific" },
      ],
      solution: {
        steps: [
          t`The Dogger Bank lies between Britain and Denmark.`,
          t`That is the North Sea, part of the north-east Atlantic.`,
          t`It is shallow, as a good fishing bank should be.`,
        ],
        figure: whole(F.fishingMap),
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`How does a broken coastline help fishing?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Its inlets give sheltered harbours`, correct: true, value: "inlets_give_sheltered" },
        { key: "B", text: t`It lets waves reach boats more easily`, correct: false, misconceptionId: "C03-M4", value: "lets_waves_reach" },
        { key: "C", text: t`It makes the sea near land deeper`, correct: false, misconceptionId: "C03-M1", value: "makes_sea_near" },
        { key: "D", text: t`It keeps cold currents away from land`, correct: false, misconceptionId: "C03-M3", value: "keeps_cold_currents" },
      ],
      solution: {
        steps: [
          t`A broken coast has bays and inlets.`,
          t`Boats lie safe from the waves in them, and ports can be built.`,
          t`A straight coast gives no such shelter.`,
        ],
        figure: whole(F.coastHarbour),
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`What does a tropical country need more than a cold one, to sell its fish far away?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Refrigeration`, correct: true, value: "refrigeration_answer_3" },
        { key: "B", text: t`Nothing, as heat keeps fish fresh`, correct: false, misconceptionId: "C03-M2", value: "nothing_heat_keeps" },
        { key: "C", text: t`Boats that fish only in deep water`, correct: false, misconceptionId: "C03-M1", value: "boats_fish_only" },
        { key: "D", text: t`A coast without bays or inlets`, correct: false, misconceptionId: "C03-M4", value: "coast_without_bays" },
      ],
      solution: {
        steps: [
          t`Fish spoil quickly in hot weather.`,
          t`A cold climate preserves them naturally.`,
          t`A tropical country must build artificial cold storage.`,
        ],
        figure: whole(F.fishFactors),
      },
    },
  ],
};
