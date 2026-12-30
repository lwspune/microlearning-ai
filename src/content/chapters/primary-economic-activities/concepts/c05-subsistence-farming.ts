import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`One farmer burns forest, farms it for three years and leaves. Another works one tiny field all year, every year. Both feed only their families. What differs?`,
    reveal: t`The first lets nature rebuild the soil and moves on. The second stays, and puts great labour into a small plot.`,
  },
  explanation: {
    intuition: [
      t`**Subsistence farming** grows food mainly for the farmer's own family.`,
      t`**Shifting** farming moves to new forest every few years.`,
      t`**Intensive** farming takes the most it can from one small plot, year after year.`,
    ],
    formal: [
      {
        title: "Shifting farming",
        points: [
          t`Forest is burnt and the cleared patch is farmed.`,
          t`The patch is very small, and so is the harvest.`,
        ],
        figure: F.shifting,
      },
      {
        title: "The cycle",
        points: [
          t`Trees are cut and burnt.`,
          t`Crops grow for only two or three years.`,
          t`The soil loses its goodness.`,
          t`The land is left fallow, and the farmers move on. Forest shrinks and soil is washed away.`,
        ],
        figure: F.shiftCycle,
      },
      {
        title: "Intensive subsistence farming",
        points: [
          t`People do most of the work by hand, helped by animals.`,
          t`Rice is the main crop.`,
        ],
        figure: F.intensive,
      },
      {
        title: "Small plots, high yield",
        points: [
          t`Many people share the land, so each holding is small.`,
          t`Much labour goes into every plot.`,
          t`So the yield from each hectare is high.`,
          t`Food crops come first, and rice leads.`,
        ],
        figure: F.smallPlots,
      },
      {
        title: "Where each is found",
        points: [
          t`Shifting: tropical forests of Asia, South and Central America and Africa.`,
          t`Intensive: India, China, Japan, Korea, Sri Lanka and other crowded parts of Asia.`,
        ],
        figure: F.subsistenceMap,
      },
    ],
    worked: {
      prompt: t`Compare the two kinds of subsistence farming under four heads: field, land, yield and purpose.`,
      steps: [
        t`Field: one moves on after two or three years; the other stays.`,
        t`Land: one uses burnt forest, the other small permanent plots.`,
        t`Yield: very low against high.`,
        t`Purpose: both grow food mainly for the family.`,
      ],
      answer: t`Same purpose; different field, land and yield.`,
      figure: F.farmTable,
    },
    figure: F.farmTableWhole,
    visualSpec: t`The book's two photographs; the ring of shifting farming; a map; small rice plots`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Swaps shifting and intensive farming.",
      remediation: "Shifting farmers move after two or three years. Intensive farmers stay on small plots.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Thinks small plots must give a low yield per hectare.",
      remediation: "Much labour on a small plot gives a high yield from each hectare.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Thinks burning a forest keeps the soil fertile for good.",
      remediation: "Ash helps for two or three years. Then the soil is worn out, and the bare land erodes.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Thinks subsistence farming grows crops mainly to sell.",
      remediation: "It grows food mainly for the family. Growing to sell is commercial farming.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`In which type of farming is forest burnt and the field left after two or three years?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Farming on land that stays fertile`, correct: false, misconceptionId: "C05-M3", value: "farming_land_stays" },
        { key: "B", text: t`Shifting farming`, correct: true, value: "shifting_farming_3" },
        { key: "C", text: t`Intensive subsistence farming`, correct: false, misconceptionId: "C05-M1", value: "intensive_subsistence_farming" },
        { key: "D", text: t`Farming for the city market`, correct: false, misconceptionId: "C05-M4", value: "farming_city_market" },
      ],
      solution: {
        steps: [
          t`Forest is burnt to clear a small patch.`,
          t`The soil is worn out after two or three years.`,
          t`The farmers then shift to a new patch.`,
        ],
        figure: whole(F.shiftCycle),
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`Why do shifting cultivators leave a field after two or three years?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`The ash has made it fertile for good`, correct: false, misconceptionId: "C05-M3", value: "ash_has_made" },
        { key: "B", text: t`Small fields always give low yields`, correct: false, misconceptionId: "C05-M2", value: "small_fields_always" },
        { key: "C", text: t`They have sold all the crop they need`, correct: false, misconceptionId: "C05-M4", value: "have_sold_all" },
        { key: "D", text: t`The soil has lost its fertility`, correct: true, value: "soil_has_lost" },
      ],
      solution: {
        steps: [
          t`Ash from the burnt trees feeds the soil for a short time.`,
          t`Crops use this up in two or three years.`,
          t`The land is left fallow so that it can recover.`,
        ],
        figure: whole(F.shiftCycle),
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`What is the yield per hectare in intensive subsistence farming, and why?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`High, as much labour works a small plot`, correct: true, value: "high_much_labour" },
        { key: "B", text: t`Low, as the plots are very small`, correct: false, misconceptionId: "C05-M2", value: "low_plots_very" },
        { key: "C", text: t`Low, as the field is left every three years`, correct: false, misconceptionId: "C05-M1", value: "low_field_left" },
        { key: "D", text: t`High, as the crop is grown only to sell`, correct: false, misconceptionId: "C05-M4", value: "high_crop_grown" },
      ],
      solution: {
        steps: [
          t`The holdings are small and many people work them.`,
          t`Every part of the plot is used with care.`,
          t`So each hectare gives a high yield.`,
        ],
        figure: whole(F.smallPlots),
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`Which is the main crop of intensive subsistence farming?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Any crop, on forest burnt each time`, correct: false, misconceptionId: "C05-M1", value: "any_crop_forest" },
        { key: "B", text: t`None, as small plots yield so little`, correct: false, misconceptionId: "C05-M2", value: "none_small_plots" },
        { key: "C", text: t`Rice, in crowded parts of Asia`, correct: true, value: "rice_crowded_parts" },
        { key: "D", text: t`Tea, grown mainly to export`, correct: false, misconceptionId: "C05-M4", value: "tea_grown_mainly" },
      ],
      solution: {
        steps: [
          t`Intensive subsistence farming feeds the dense population of Asia.`,
          t`Food crops come first there.`,
          t`Rice is the main one.`,
        ],
        figure: whole(F.intensive),
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`What do shifting and intensive subsistence farming have in common?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Both grow food mainly for the farmer's family`, correct: true, value: "both_grow_food" },
        { key: "B", text: t`Both grow crops mainly for sale in cities`, correct: false, misconceptionId: "C05-M4", value: "both_grow_crops" },
        { key: "C", text: t`Both leave the field after a few years`, correct: false, misconceptionId: "C05-M1", value: "both_leave_field" },
        { key: "D", text: t`Both get little from each hectare`, correct: false, misconceptionId: "C05-M2", value: "both_get_little" },
      ],
      solution: {
        steps: [
          t`Subsistence means living on what you grow.`,
          t`Both kinds feed the farmer's own family first.`,
          t`They differ in the field, the land and the yield.`,
        ],
        figure: whole(F.farmTableWhole),
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`Which harm does shifting farming do as more people take it up?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Forest shrinks and the soil is washed away`, correct: true, value: "forest_shrinks_soil" },
        { key: "B", text: t`None, as burning makes land richer for good`, correct: false, misconceptionId: "C05-M3", value: "none_burning_makes" },
        { key: "C", text: t`One field is worked too hard, all year round`, correct: false, misconceptionId: "C05-M1", value: "one_field_worked" },
        { key: "D", text: t`Food is sold abroad and families go hungry`, correct: false, misconceptionId: "C05-M4", value: "food_sold_abroad" },
      ],
      solution: {
        steps: [
          t`Each move needs a new patch of forest.`,
          t`Bare land left behind loses its soil to the rain.`,
          t`So forest and soil are both lost.`,
        ],
        figure: whole(F.shifting),
      },
    },
  ],
};
