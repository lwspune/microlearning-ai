import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`A farmer leaves a good field empty for a whole year. Is this laziness?`,
    reveal: t`No. The field is resting. Soil that has given many crops regains its fertility when left unsown. Such land is called fallow.`,
  },
  explanation: {
    intuition: [
      t`**Forests** are one use of a village's land.`,
      t`**Barren land**, such as rocky hills, cannot be farmed.`,
      t`**Pastures** are for grazing.`,
      t`The **net sown area** has crops; orchards are counted apart.`,
      t`**Fallow** is land left unsown for a time.`,
      t`Houses, roads and factories make up **non-agricultural** land.`,
    ],
    formal: [
      {
        title: "Fallow or waste? Count the years",
        points: [
          t`**Current fallow:** unsown for one year or less, to rest the soil.`,
          t`**Fallow other than current:** unsown for more than one year but less than five.`,
          t`**Culturable wasteland:** unsown for more than five years. It can be farmed again after improvement.`,
        ],
        figure: F.fallowLine,
      },
      {
        title: "Three questions to classify land",
        points: [
          t`Can the land be ploughed with the methods we have? If not, it is **barren and wasteland**: deserts, ravines, bare hills.`,
          t`Does it carry a crop this year? Then it is part of the **net sown area**.`,
          t`If it could be ploughed but is empty, count the years: fallow or culturable waste.`,
        ],
        figure: F.canItGrow,
      },
    ],
    worked: {
      prompt: t`A field was last sown three years ago and has stood empty since. In which class of land use does it belong?`,
      steps: [
        t`It was sown once, so it can be cultivated: it is not barren.`,
        t`It has been unsown for three years, which is more than one year.`,
        t`It is less than five years, so it is not yet culturable waste.`,
      ],
      answer: t`Fallow other than current fallow.`,
      figure: F.fallowWorked,
    },
    figure: F.villageLand,
    visualSpec: t`A village's land in patches; a time line of fallow; a decision chart`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Takes barren land and culturable wasteland as the same.",
      remediation: "Barren land cannot be farmed with today's methods. Culturable waste can be, once it is improved.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Mixes up the time limits of the fallow classes.",
      remediation: "Up to one year is current fallow, one to five years is other fallow, and more than five is culturable waste.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Counts pastures, orchards or fallow in the net sown area.",
      remediation: "Net sown area is land with crops sown and harvested that year. Pastures and orchards have their own classes.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Counts roads, canals and houses as barren land because nothing grows there.",
      remediation: "Land under houses, roads, canals and factories is in non-agricultural use. Barren land is unused.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`Land that has been left without cultivation for eight months to regain its fertility is called`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`barren land`, correct: false, misconceptionId: "C04-M1", value: "barren_land_3" },
        { key: "B", text: t`net sown area`, correct: false, misconceptionId: "C04-M3", value: "net_sown_area" },
        { key: "C", text: t`current fallow`, correct: true, value: "current_fallow_3" },
        { key: "D", text: t`culturable wasteland`, correct: false, misconceptionId: "C04-M2", value: "culturable_wasteland_3" },
      ],
      solution: {
        steps: [
          t`Eight months is less than one agricultural year.`,
          t`The land is resting between crops.`,
          t`That is current fallow.`,
        ],
        figure: whole(F.fallowLine),
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`Which of these lands is culturable wasteland?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`A rocky hill that no plough can work`, correct: false, misconceptionId: "C04-M1", value: "rocky_hill_no" },
        { key: "B", text: t`A field unsown for two years, to rest it`, correct: false, misconceptionId: "C04-M2", value: "field_unsown_two" },
        { key: "C", text: t`A plot taken over for a road or a canal`, correct: false, misconceptionId: "C04-M4", value: "plot_taken_over" },
        { key: "D", text: t`A field unused for seven years but reclaimable`, correct: true, value: "field_unused_seven" },
      ],
      solution: {
        steps: [
          t`Culturable waste has been left for more than five years.`,
          t`It can be brought back under crops after improvement.`,
          t`The rocky hill is barren, and the road is non-agricultural use.`,
        ],
        figure: whole(F.canItGrow),
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`A village has 200 hectares of wheat, 30 hectares of mango orchard and 50 hectares of grazing land. What is its net sown area?`,
      verify: { kind: "value", inputs: { w: "200", o: "30", g: "50" }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`80 hectares`, correct: false, misconceptionId: "C04-M2", value: "80" },
        { key: "B", text: t`230 hectares`, correct: false, misconceptionId: "C04-M4", value: "230" },
        { key: "C", text: t`200 hectares`, correct: true, value: "200" },
        { key: "D", text: t`280 hectares`, correct: false, misconceptionId: "C04-M3", value: "280" },
      ],
      solution: {
        steps: [
          t`Net sown area is land sown with crops and harvested.`,
          t`The wheat is sown on 200 hectares.`,
          t`Orchards and pastures are recorded in their own classes.`,
        ],
        figure: whole(F.villageLand),
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`In the rural land record, where is the land under village houses, roads and canals entered?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Barren and wastelands`, correct: false, misconceptionId: "C04-M4", value: "barren_wastelands_3" },
        { key: "B", text: t`Net area sown`, correct: false, misconceptionId: "C04-M3", value: "net_area_sown" },
        { key: "C", text: t`Current fallow`, correct: false, misconceptionId: "C04-M2", value: "current_fallow_3" },
        { key: "D", text: t`Non-agricultural uses`, correct: true, value: "non_agricultural_uses" },
      ],
      solution: {
        steps: [
          t`This land is in use, but not for farming.`,
          t`Settlements, roads, canals and industries go under non-agricultural uses.`,
          t`Barren land is not used at all.`,
        ],
        figure: whole(F.villageLand),
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Why are ravines and deserts placed apart from culturable wasteland?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`They are used to graze the village cattle`, correct: false, misconceptionId: "C04-M3", value: "used_graze_village" },
        { key: "B", text: t`They cannot be farmed with today's methods`, correct: true, value: "cannot_farmed_today" },
        { key: "C", text: t`They can be farmed with a little improvement`, correct: false, misconceptionId: "C04-M1", value: "can_farmed_little" },
        { key: "D", text: t`They have been empty for only two years`, correct: false, misconceptionId: "C04-M2", value: "have_been_empty" },
      ],
      solution: {
        steps: [
          t`Culturable waste is land that could be farmed after reclamation.`,
          t`Ravines and deserts normally cannot be brought under cultivation with the available technology.`,
          t`So they are barren and wasteland.`,
        ],
        figure: whole(F.canItGrow),
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`A field was last cropped in 2018 and is still empty in 2021. In 2021 it is`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`fallow other than current fallow`, correct: true, value: "fallow_other_than" },
        { key: "B", text: t`current fallow`, correct: false, misconceptionId: "C04-M2", value: "current_fallow_3" },
        { key: "C", text: t`barren land`, correct: false, misconceptionId: "C04-M1", value: "barren_land_3" },
        { key: "D", text: t`part of the net sown area`, correct: false, misconceptionId: "C04-M3", value: "part_net_sown" },
      ],
      solution: {
        steps: [
          t`The field has been empty for three years.`,
          t`That is more than one year and less than five.`,
          t`So it is fallow other than current fallow.`,
        ],
        figure: whole(F.fallowLine),
      },
    },
  ],
};
