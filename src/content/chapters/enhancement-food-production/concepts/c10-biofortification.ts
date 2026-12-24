import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c10: Concept = {
  id: "C10",
  status: "approved",
  hook: {
    prompt: t`A child eats enough rice to feel full every day, yet is short of iron. How can the rice itself fix that?`,
    reveal: t`Breed a rice whose grain carries more iron. Breeding crops for more nutrients is biofortification.`,
  },
  explanation: {
    intuition: [
      t`Many people eat enough calories but too few vitamins, minerals and proteins: **hidden hunger**.`,
      t`**Biofortification** breeds crops with more vitamins, minerals, protein or healthier fats.`,
      t`The nutrient is bred into the plant, not added to the food after harvest.`,
    ],
    figure: F.biofortIdea,
    formal: [
      {
        title: "What breeders improve",
        figure: F.breedAims,
        points: [
          t`Protein content and quality.`,
          t`Oil content and quality.`,
          t`Vitamin content.`,
          t`Micronutrient and mineral content.`,
        ],
      },
      {
        title: "Cereals",
        figure: F.cerealsChart,
        points: [
          t`**Atlas 66**, a wheat variety, has a high protein content.`,
          t`New **maize** hybrids have twice the amino acids **lysine and tryptophan** of existing hybrids.`,
          t`An iron-fortified **rice** has five times as much iron as common varieties.`,
        ],
      },
      {
        title: "Vegetables from IARI",
        figure: F.iariVegetables,
        points: [
          t`The Indian Agricultural Research Institute, New Delhi, released biofortified vegetables.`,
          t`Vitamin A: carrots, spinach and pumpkin.`,
          t`Vitamin C: bitter gourd, bathua, mustard and tomato.`,
          t`Iron and calcium: spinach and bathua.`,
          t`Protein: broad, lablab and French beans, and garden peas.`,
        ],
      },
    ],
    worked: {
      prompt: t`Which nutrient were IARI's biofortified pumpkins bred to carry more of?`,
      steps: [
        t`IARI's vitamin A-rich vegetables are carrots, spinach and pumpkin.`,
        t`So the pumpkins carry more vitamin A.`,
      ],
      answer: t`Vitamin A`,
    },
    visualSpec: t`Three cereals and four groups of vegetables, each tagged with the nutrient it was bred to carry more of.`,
  },
  misconceptions: [
    {
      id: "C10-M1",
      mistake: "Thinks biofortification adds vitamins and minerals to food after harvest.",
      remediation: "Adding nutrients to processed food is fortification; biofortification breeds the nutrient into the crop itself.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M2",
      mistake: "Thinks biofortification raises yield with chemical fertilizers.",
      remediation: "Biofortification is breeding for nutritional quality, not for more yield.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C10-M3",
      mistake: "Takes biofortification for breeding crops that resist pests.",
      remediation: "Breeding for resistance protects the crop; biofortification raises the nutrients the crop gives us.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C10-M4",
      mistake: "Gives Atlas 66 wheat the maize hybrids' lysine and tryptophan.",
      remediation: "Atlas 66 is the high-protein wheat; the maize hybrids have twice the lysine and tryptophan.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M5",
      mistake: "Gives another cereal the rice's extra iron.",
      remediation: "The iron-fortified crop is rice, with five times the iron of common varieties.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M6",
      mistake: "Gives a cereal the vegetables' vitamin C.",
      remediation: "Vitamin C was bred into bitter gourd, bathua, mustard and tomato, not into a cereal.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M7",
      mistake: "Gives maize the vitamin A of carrots, spinach and pumpkin.",
      remediation: "The maize hybrids have twice the lysine and tryptophan; vitamin A was bred into carrots, spinach and pumpkin.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M8",
      mistake: "Gives maize Atlas 66's high protein.",
      remediation: "Atlas 66 is the high-protein wheat; the maize hybrids gain the amino acids lysine and tryptophan.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M9",
      mistake: "Gives rice Atlas 66's high protein.",
      remediation: "Atlas 66 is the high-protein wheat; the biofortified rice has five times the iron.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M10",
      mistake: "Gives rice the maize hybrids' lysine and tryptophan.",
      remediation: "The maize hybrids have twice the lysine and tryptophan; the rice has five times the iron.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M11",
      mistake: "Swaps the vitamin A and vitamin C vegetables.",
      remediation: "Vitamin A: carrots, spinach, pumpkin. Vitamin C: bitter gourd, bathua, mustard, tomato.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M12",
      mistake: "Thinks leafy vegetables were bred for protein.",
      remediation: "The protein-rich ones are beans and garden peas; spinach was bred for vitamin A, iron and calcium.",
      fallback: { kind: "none" },
    },
    {
      id: "C10-M13",
      mistake: "Gives mustard the iron and calcium of spinach and bathua.",
      remediation: "Mustard was bred for vitamin C; iron and calcium went into spinach and bathua.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C10-Q1",
      source: { kind: "authored" },
      stem: t`Biofortification means`,
      verify: { kind: "value", inputs: {  }, params: { q: "meaning" } },
      options: [
        { key: "A", text: t`raising a crop's yield with chemical fertilizers`, correct: false, misconceptionId: "C10-M2", value: "fertilizer_yield" },
        { key: "B", text: t`adding vitamins and minerals to food after harvest`, correct: false, misconceptionId: "C10-M1", value: "adding_after_harvest" },
        { key: "C", text: t`breeding crops for higher levels of vitamins, minerals, protein or healthy fats`, correct: true, value: "breeding_for_nutrients" },
        { key: "D", text: t`breeding crops that resist insect pests`, correct: false, misconceptionId: "C10-M3", value: "pest_resistance" },
      ],
      solution: {
        steps: [
          t`Biofortification is a goal of plant breeding.`,
          t`It breeds the nutrient into the crop: more vitamins, minerals, protein or healthy fats.`,
        ],
      },
    },
    {
      id: "C10-Q2",
      source: { kind: "authored" },
      stem: t`The wheat variety Atlas 66, bred by biofortification, is rich in`,
      verify: { kind: "value", inputs: {  }, params: { q: "atlas" } },
      options: [
        { key: "A", text: t`protein`, correct: true, value: "protein_n" },
        { key: "B", text: t`lysine and tryptophan`, correct: false, misconceptionId: "C10-M4", value: "lysine_tryptophan" },
        { key: "C", text: t`iron`, correct: false, misconceptionId: "C10-M5", value: "iron_n" },
        { key: "D", text: t`vitamin C`, correct: false, misconceptionId: "C10-M6", value: "vitamin_c_n" },
      ],
      solution: {
        steps: [
          t`Atlas 66 was bred to improve the grain's protein.`,
          t`It has a high protein content.`,
        ],
      },
    },
    {
      id: "C10-Q3",
      source: { kind: "authored" },
      stem: t`New maize hybrids bred by biofortification have twice the amount of`,
      verify: { kind: "value", inputs: {  }, params: { q: "maize" } },
      options: [
        { key: "A", text: t`iron`, correct: false, misconceptionId: "C10-M5", value: "iron_n" },
        { key: "B", text: t`protein, like Atlas 66`, correct: false, misconceptionId: "C10-M8", value: "protein_n" },
        { key: "C", text: t`vitamin A`, correct: false, misconceptionId: "C10-M7", value: "vitamin_a_n" },
        { key: "D", text: t`the amino acids lysine and tryptophan`, correct: true, value: "lysine_tryptophan" },
      ],
      solution: {
        steps: [
          t`The maize hybrids were bred for better protein quality.`,
          t`They have twice the lysine and tryptophan of existing hybrids.`,
        ],
      },
    },
    {
      id: "C10-Q4",
      source: { kind: "authored" },
      stem: t`A biofortified rice variety has about five times as much`,
      verify: { kind: "value", inputs: {  }, params: { q: "rice" } },
      options: [
        { key: "A", text: t`lysine and tryptophan`, correct: false, misconceptionId: "C10-M10", value: "lysine_tryptophan" },
        { key: "B", text: t`iron`, correct: true, value: "iron_n" },
        { key: "C", text: t`vitamin C`, correct: false, misconceptionId: "C10-M6", value: "vitamin_c_n" },
        { key: "D", text: t`protein`, correct: false, misconceptionId: "C10-M9", value: "protein_n" },
      ],
      solution: {
        steps: [
          t`The rice was bred for a mineral.`,
          t`It has five times as much iron as common varieties.`,
        ],
      },
    },
    {
      id: "C10-Q5",
      source: { kind: "authored" },
      stem: t`Which biofortified vegetable is paired with the nutrient it was bred for?`,
      verify: { kind: "value", inputs: {  }, params: { q: "vegetable" } },
      options: [
        { key: "A", text: t`Spinach: protein`, correct: false, misconceptionId: "C10-M12", value: "spinach_protein" },
        { key: "B", text: t`Mustard: iron and calcium`, correct: false, misconceptionId: "C10-M13", value: "mustard_iron_calcium" },
        { key: "C", text: t`Carrot: vitamin C`, correct: false, misconceptionId: "C10-M11", value: "carrot_vitamin_c" },
        { key: "D", text: t`Bitter gourd: vitamin C`, correct: true, value: "bitter_gourd_vitamin_c" },
      ],
      solution: {
        steps: [
          t`IARI's vitamin C-rich vegetables are bitter gourd, bathua, mustard and tomato.`,
          t`Carrot is vitamin A, spinach vitamin A, iron and calcium, and mustard vitamin C: only bitter gourd is paired rightly.`,
        ],
      },
    },
  ],
};
