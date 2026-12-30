import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c05: Concept = {
  id: "C05",
  status: "approved",
  hook: {
    prompt: t`A cloth mill can be called agro-based and also a consumer industry. How can one mill have two labels?`,
    reveal: t`The labels answer two questions. Agro-based says what comes in; consumer says who uses what goes out.`,
  },
  explanation: {
    intuition: [
      t`Ask **what comes in**: this groups industries by raw material.`,
      t`Ask **who uses what goes out**: this groups them by output.`,
    ],
    formal: [
      {
        title: "By raw material",
        points: [
          t`**Agro-based** use crops: sugar, cotton cloth.`,
          t`**Marine-based** use fish and other sea products.`,
          t`**Forest-based** use wood, gum and resin: paper.`,
          t`**Mineral-based** use ores and oil: steel, aluminium.`,
          t`**Pastoral-based** use milk, hide and wool: cheese, leather.`,
        ],
        figure: F.byMaterial,
      },
      {
        title: "By output",
        points: [
          t`**Basic** (heavy) industries make material for other industries: steel.`,
          t`**Ancillary** industries make parts for other industries: tyres, nails.`,
          t`**Consumer** (light) industries make goods for people to use at once: watches, medicines.`,
        ],
        figure: F.byOutput,
      },
      {
        title: "Three kinds, one lorry",
        points: [
          t`The basic industry supplies steel.`,
          t`Ancillary industries supply tyres and other parts.`,
          t`The lorry factory puts them together.`,
        ],
        figure: F.heavyLight,
      },
    ],
    worked: {
      prompt: t`Give both labels for a steel plant, a shoe factory using leather, and a factory making rubber tyres for cars.`,
      steps: [
        t`Steel plant: ore from a mine, and steel for other industries.`,
        t`Shoe factory: leather from animals, and shoes for people.`,
        t`Tyre factory: natural rubber from trees, and a part for cars.`,
      ],
      answer: t`Mineral-based and basic; pastoral-based and consumer; forest-based and ancillary.`,
      figure: F.classifyWorked,
    },
    figure: F.outputIdea,
    visualSpec: t`One mill, two questions; a table by raw material; chains by output; a lorry in the making`,
  },
  misconceptions: [
    {
      id: "C05-M1",
      mistake: "Mixes up basic industries with consumer industries.",
      remediation: "Basic industries sell to other industries. Consumer industries sell goods ready for people to use.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M2",
      mistake: "Calls an industry that makes parts a consumer industry.",
      remediation: "Nails and tyres go into other products. Industries that make parts are ancillary.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M3",
      mistake: "Calls every industry that uses a living thing agro-based.",
      remediation: "Agro-based means crops. Milk, wool and leather are pastoral; wood is forest-based.",
      fallback: { kind: "none" },
    },
    {
      id: "C05-M4",
      mistake: "Mixes up the raw-material grouping with the output grouping.",
      remediation: "Agro, forest and mineral describe what comes in. Basic and consumer describe who uses the product.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C05-Q1",
      source: { kind: "authored" },
      stem: t`Leather bags and shoes are made by which kind of industry?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Heavy, as people wear them`, correct: false, misconceptionId: "C05-M1", value: "heavy_people_wear" },
        { key: "B", text: t`Pastoral-based`, correct: true, value: "pastoral_based_3" },
        { key: "C", text: t`Agro-based`, correct: false, misconceptionId: "C05-M3", value: "agro_based_3" },
        { key: "D", text: t`Basic, by its raw material`, correct: false, misconceptionId: "C05-M4", value: "basic_raw_material" },
      ],
      solution: {
        steps: [
          t`Leather is made from the hides of animals.`,
          t`Industries that use animal products are pastoral-based.`,
          t`Agro-based industries use crops.`,
        ],
        figure: whole(F.byMaterial),
      },
    },
    {
      id: "C05-Q2",
      source: { kind: "authored" },
      stem: t`Why is the iron and steel industry called a basic industry?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`Its product is ready for people to use at home`, correct: false, misconceptionId: "C05-M1", value: "product_ready_people" },
        { key: "B", text: t`It makes small parts such as nails for lorries`, correct: false, misconceptionId: "C05-M2", value: "makes_small_parts" },
        { key: "C", text: t`Its raw material is dug from a mine`, correct: false, misconceptionId: "C05-M4", value: "raw_material_dug" },
        { key: "D", text: t`Its product is used by other industries`, correct: true, value: "product_used_other" },
      ],
      solution: {
        steps: [
          t`Steel goes to makers of cars, machines and bridges.`,
          t`Other industries are built on its product.`,
          t`So it is a basic, or heavy, industry.`,
        ],
        figure: whole(F.byOutput),
      },
    },
    {
      id: "C05-Q3",
      source: { kind: "authored" },
      stem: t`A factory makes tyres and sells them to a car company. It is`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`an ancillary industry`, correct: true, value: "ancillary_industry_3" },
        { key: "B", text: t`a consumer industry`, correct: false, misconceptionId: "C05-M2", value: "consumer_industry_3" },
        { key: "C", text: t`a basic industry that sells to families`, correct: false, misconceptionId: "C05-M1", value: "basic_industry_sells" },
        { key: "D", text: t`an agro-based industry, by its output`, correct: false, misconceptionId: "C05-M3", value: "agro_based_industry" },
      ],
      solution: {
        steps: [
          t`Tyres are parts of a car.`,
          t`They are used by another industry.`,
          t`An industry that makes parts is ancillary.`,
        ],
        figure: whole(F.heavyLight),
      },
    },
    {
      id: "C05-Q4",
      source: { kind: "authored" },
      stem: t`Which pair is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Nails and tyres: consumer industry`, correct: false, misconceptionId: "C05-M2", value: "nails_tyres_consumer" },
        { key: "B", text: t`Cheese: agro-based industry`, correct: false, misconceptionId: "C05-M3", value: "cheese_agro_based" },
        { key: "C", text: t`Medicines: consumer industry`, correct: true, value: "medicines_consumer_industry" },
        { key: "D", text: t`Steel: consumer industry`, correct: false, misconceptionId: "C05-M1", value: "steel_consumer_industry" },
      ],
      solution: {
        steps: [
          t`Medicines are ready for people to use.`,
          t`Steel is a basic product; nails and tyres are parts.`,
          t`Cheese comes from milk, so it is pastoral-based.`,
        ],
        figure: whole(F.byOutput),
      },
    },
    {
      id: "C05-Q5",
      source: { kind: "authored" },
      stem: t`Paper and resin are products of which kind of industry, by raw material?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Forest-based`, correct: true, value: "forest_based_3" },
        { key: "B", text: t`Agro-based`, correct: false, misconceptionId: "C05-M3", value: "agro_based_3" },
        { key: "C", text: t`Consumer`, correct: false, misconceptionId: "C05-M4", value: "consumer_answer_3" },
        { key: "D", text: t`Basic, for home use`, correct: false, misconceptionId: "C05-M1", value: "basic_home_use" },
      ],
      solution: {
        steps: [
          t`Wood pulp and resin both come from trees.`,
          t`So the raw material is from the forest.`,
          t`Consumer describes the output, not the raw material.`,
        ],
        figure: whole(F.byMaterial),
      },
    },
    {
      id: "C05-Q6",
      source: { kind: "authored" },
      stem: t`A sugar mill sells sugar in shops. Which two labels fit it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Agro-based and consumer`, correct: true, value: "agro_based_consumer" },
        { key: "B", text: t`Consumer by material, agro-based by output`, correct: false, misconceptionId: "C05-M4", value: "consumer_material_agro" },
        { key: "C", text: t`Agro-based and basic`, correct: false, misconceptionId: "C05-M1", value: "agro_based_basic" },
        { key: "D", text: t`Pastoral-based and consumer`, correct: false, misconceptionId: "C05-M3", value: "pastoral_based_consumer" },
      ],
      solution: {
        steps: [
          t`Its raw material, sugarcane, is a crop: agro-based.`,
          t`Its product is ready for people to use: consumer.`,
          t`Material and output are two separate labels.`,
        ],
        figure: whole(F.outputIdea),
      },
    },
  ],
};
