import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`The hot, wet forests near the equator have huge trees. Why does so much of the world's timber come from cold Canada and Russia instead?`,
    reveal: t`Their conifers stand together, all of one kind, with straight soft trunks. Near the equator each tree wanted is hidden among hundreds of other kinds.`,
  },
  explanation: {
    intuition: [
      t`**Lumbering** is cutting trees for wood.`,
      t`Commercial lumbering belongs mostly to the **temperate coniferous forests**.`,
      t`There one species covers a wide area, so machines can fell many trees together.`,
      t`The trees grow tall and straight, and their softwood is easy to cut.`,
    ],
    formal: [
      {
        title: "Two forests compared",
        points: [
          t`**Coniferous:** one kind of tree over a wide area, tall and straight.`,
          t`**Equatorial:** many kinds crowded together in a small area.`,
        ],
        figure: F.twoForests,
      },
      {
        title: "Why lumbering lags near the equator",
        points: [
          t`The wood there is hard and difficult to cut.`,
          t`The useful trees are scattered among many others.`,
          t`Dense forest makes it hard to bring in machines and take logs out.`,
          t`Hardwood is also in less demand than softwood.`,
        ],
        figure: F.forestTable,
      },
      {
        title: "Monsoon forests",
        points: [
          t`Monsoon forests are less dense, with bushes growing below the trees.`,
          t`They lie near farms and crowded areas, so much has been cleared for fields.`,
        ],
        figure: F.monsoonForest,
      },
      {
        title: "The cost of cutting too much",
        points: [
          t`Bare soil is washed away by rain.`,
          t`Birds and animals lose their homes.`,
          t`Fewer trees take up less carbon dioxide, which adds to warming.`,
        ],
        figure: F.deforestation,
      },
    ],
    worked: {
      prompt: t`Give reasons: lumbering is developed on a large scale in Canada.`,
      steps: [
        t`A wide belt of conifers gives tall softwood trees of one kind.`,
        t`Rivers have long carried logs down to the mills.`,
        t`Machines cut and move the trees quickly.`,
        t`Paper and pulp mills give a steady market.`,
      ],
      answer: t`Suitable trees, easy transport, machines and a ready market.`,
      figure: F.canadaWorked,
    },
    figure: F.forestMap,
    visualSpec: t`Two forests side by side; a world map of both; a comparison table`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Thinks the densest forest gives the most commercial timber.",
      remediation: "Dense equatorial forest is hard to enter, and its useful trees are scattered.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Swaps softwood and hardwood forests.",
      remediation: "Conifers of cool lands give softwood. Trees of the tropical forests give hardwood.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks many species in one place help a lumber company.",
      remediation: "A company wants many trees of the same kind together. Mixed species make felling slow and costly.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks monsoon forests remain large because they lie near people.",
      remediation: "Being near farms and crowds is why they were cleared.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`Commercial lumbering is mainly carried on in`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`temperate coniferous forests`, correct: true, value: "temperate_coniferous_forests" },
        { key: "B", text: t`dense equatorial evergreen forests`, correct: false, misconceptionId: "C02-M1", value: "dense_equatorial_evergreen" },
        { key: "C", text: t`tropical forests with mixed species`, correct: false, misconceptionId: "C02-M3", value: "tropical_forests_mixed" },
        { key: "D", text: t`monsoon forests close to villages`, correct: false, misconceptionId: "C02-M4", value: "monsoon_forests_close" },
      ],
      solution: {
        steps: [
          t`Conifers are tall and straight, and one kind covers a wide area.`,
          t`Machines can fell and move them easily.`,
          t`So most commercial lumbering is in the coniferous belt.`,
        ],
        figure: whole(F.forestMap),
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Why does having one species over a wide area help lumbering?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`It gives less choice than a useful mixed forest`, correct: false, misconceptionId: "C02-M3", value: "gives_less_choice" },
        { key: "B", text: t`It makes all the wood in the forest hardwood`, correct: false, misconceptionId: "C02-M2", value: "makes_all_wood" },
        { key: "C", text: t`It makes the forest denser and harder to enter`, correct: false, misconceptionId: "C02-M1", value: "makes_forest_denser" },
        { key: "D", text: t`Many like trees can be felled together by machine`, correct: true, value: "many_like_trees" },
      ],
      solution: {
        steps: [
          t`A buyer usually wants one kind of wood.`,
          t`In a coniferous forest that kind stands together.`,
          t`Machines can cut it in one go, which keeps the cost low.`,
        ],
        figure: whole(F.twoForests),
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Which pair is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Monsoon forest: untouched by farmers`, correct: false, misconceptionId: "C02-M4", value: "monsoon_forest_untouched" },
        { key: "B", text: t`Coniferous forest: softwood`, correct: true, value: "coniferous_forest_softwood" },
        { key: "C", text: t`Equatorial forest: softwood`, correct: false, misconceptionId: "C02-M2", value: "equatorial_forest_softwood" },
        { key: "D", text: t`Coniferous forest: mixed species`, correct: false, misconceptionId: "C02-M3", value: "coniferous_forest_mixed" },
      ],
      solution: {
        steps: [
          t`Conifers such as pine and spruce give softwood.`,
          t`Equatorial trees give hardwood.`,
          t`Monsoon forests have been cleared widely for farming.`,
        ],
        figure: whole(F.forestTable),
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Assertion: Equatorial evergreen forests have hardwood trees. Reason: Lumbering is not developed commercially there.`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`The reason is false; mixed species help lumbering`, correct: false, misconceptionId: "C02-M3", value: "reason_false_mixed" },
        { key: "B", text: t`Both are true; hard wood is one cause of the low lumbering`, correct: true, value: "both_true_hard" },
        { key: "C", text: t`The assertion is false; those trees give only softwood`, correct: false, misconceptionId: "C02-M2", value: "assertion_false_those" },
        { key: "D", text: t`The reason is false; thick forests give most timber`, correct: false, misconceptionId: "C02-M1", value: "reason_false_thick" },
      ],
      solution: {
        steps: [
          t`Equatorial trees do have hard wood, so the assertion is true.`,
          t`Commercial lumbering is little developed there, so the reason is true too.`,
          t`The hardness of the wood is one cause of that, not the result of it.`,
        ],
        figure: whole(F.forestTable),
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Why have monsoon forests been cut down on a large scale?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`They have only conifers, which paper mills buy`, correct: false, misconceptionId: "C02-M2", value: "have_only_conifers" },
        { key: "B", text: t`They lie near farms and crowded areas, so land was needed`, correct: true, value: "lie_near_farms" },
        { key: "C", text: t`They lie near people, who have kept them all standing`, correct: false, misconceptionId: "C02-M4", value: "lie_near_people" },
        { key: "D", text: t`They are the densest forests, so they give most timber`, correct: false, misconceptionId: "C02-M1", value: "densest_forests_so" },
      ],
      solution: {
        steps: [
          t`Monsoon forests are open enough to clear.`,
          t`They lie next to farmland and dense population.`,
          t`So they were turned into fields.`,
        ],
        figure: whole(F.monsoonForest),
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`A company finds 40 useful trees in one square kilometre of forest, scattered among 300 other kinds. Which forest is this likely to be?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Equatorial forest`, correct: true, value: "equatorial_forest_3" },
        { key: "B", text: t`Coniferous forest`, correct: false, misconceptionId: "C02-M2", value: "coniferous_forest_3" },
        { key: "C", text: t`A thin, dry scrub forest`, correct: false, misconceptionId: "C02-M1", value: "thin_dry_scrub" },
        { key: "D", text: t`A single-species forest`, correct: false, misconceptionId: "C02-M3", value: "single_species_forest" },
      ],
      solution: {
        steps: [
          t`So many kinds in a small area is typical of the equatorial forest.`,
          t`In a coniferous forest the same kind stands together.`,
          t`Finding and moving 40 scattered trees would cost too much.`,
        ],
        figure: whole(F.twoForests),
      },
    },
  ],
};
