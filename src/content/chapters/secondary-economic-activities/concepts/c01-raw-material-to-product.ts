import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`A kilogram of cotton sells for little. The shirt made from it sells for many times more. Where did the extra worth come from?`,
    reveal: t`From the work done on it: spinning, weaving and stitching. Secondary activities add value.`,
  },
  explanation: {
    intuition: [
      t`A **secondary activity** takes the products of primary work as raw material.`,
      t`The place where they are changed is a **factory**.`,
      t`A finished product leaves it, ready to sell.`,
    ],
    formal: [
      {
        title: "What industries make",
        points: [
          t`Jam from fruit, ornaments from gold, electricity from coal, ships from steel.`,
          t`Each finished product is different from its raw material.`,
        ],
        figure: F.activities,
      },
      {
        title: "Adding value",
        points: [
          t`Raw material costs little.`,
          t`Each stage of work makes it more useful, more durable and worth more.`,
        ],
        figure: F.valueAdded,
      },
      {
        title: "Three kinds of secondary work",
        points: [
          t`**Manufacturing** makes a new article.`,
          t`**Processing** changes a natural product so that it can be used or kept.`,
          t`**Construction** builds roads, bridges and houses.`,
        ],
        figure: F.secondaryKinds,
      },
    ],
    worked: {
      prompt: t`Follow a loaf of bread from the field to the shop. Which steps are secondary?`,
      steps: [
        t`Growing wheat takes a product from nature: primary.`,
        t`Milling the flour and baking the bread change it: secondary.`,
        t`Selling the loaf is a service: tertiary.`,
      ],
      answer: t`Milling and baking.`,
      figure: F.breadWorked,
    },
    figure: F.chain,
    visualSpec: t`The sugar chain; the book's four photographs; rising bars of value; three kinds of secondary work`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Calls taking a product from nature secondary.",
      remediation: "Taking it from nature is primary. Changing it is secondary.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Calls carrying or selling a product secondary.",
      remediation: "The product does not change when it is carried or sold. That is a service: tertiary.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks processing leaves a material's worth as it was.",
      remediation: "Processing makes it more useful and durable, so its value rises.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks only factories count, so building work is not secondary.",
      remediation: "Construction turns cement, sand and steel into roads and buildings. It is secondary.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`Which of these is a secondary activity?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Making paper from wood`, correct: true, value: "making_paper_wood" },
        { key: "B", text: t`Cutting trees for wood`, correct: false, misconceptionId: "C01-M1", value: "cutting_trees_wood" },
        { key: "C", text: t`Carrying wood by lorry`, correct: false, misconceptionId: "C01-M2", value: "carrying_wood_lorry" },
        { key: "D", text: t`None: only machines made in a factory count`, correct: false, misconceptionId: "C01-M4", value: "none_only_machines" },
      ],
      solution: {
        steps: [
          t`Cutting trees is primary; carrying the wood is a service.`,
          t`Paper is a new product made from wood.`,
          t`So making paper is secondary.`,
        ],
        figure: whole(F.chain),
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Secondary activities are said to add value. What does this mean?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`The changed product is more useful and worth more`, correct: true, value: "changed_product_more" },
        { key: "B", text: t`The product costs the same, but there is more of it`, correct: false, misconceptionId: "C01-M3", value: "product_costs_same" },
        { key: "C", text: t`The seller raises the price while carrying it`, correct: false, misconceptionId: "C01-M2", value: "seller_raises_price" },
        { key: "D", text: t`Nature gives a better harvest each year`, correct: false, misconceptionId: "C01-M1", value: "nature_gives_better" },
      ],
      solution: {
        steps: [
          t`Raw material goes in and a more useful, durable article comes out.`,
          t`People will pay more for it.`,
          t`The difference is the value added.`,
        ],
        figure: whole(F.valueAdded),
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Workers are building a bridge. What kind of activity is it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Tertiary, as people will travel over it`, correct: false, misconceptionId: "C01-M2", value: "tertiary_people_will" },
        { key: "B", text: t`Primary, as it stands on the ground`, correct: false, misconceptionId: "C01-M1", value: "primary_stands_ground" },
        { key: "C", text: t`Secondary, as construction makes a new thing`, correct: true, value: "secondary_construction_makes" },
        { key: "D", text: t`Not secondary, as it is outside a factory`, correct: false, misconceptionId: "C01-M4", value: "not_secondary_outside" },
      ],
      solution: {
        steps: [
          t`Cement, sand and steel are changed into a bridge.`,
          t`That makes it construction.`,
          t`Construction is counted with the secondary activities.`,
        ],
        figure: whole(F.secondaryKinds),
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`A factory buys milk and sells cheese. What is its raw material, and where did it come from?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Milk, from a primary activity`, correct: true, value: "milk_primary_activity" },
        { key: "B", text: t`Milk, from a secondary activity`, correct: false, misconceptionId: "C01-M1", value: "milk_secondary_activity" },
        { key: "C", text: t`Cheese, worth the same as the milk`, correct: false, misconceptionId: "C01-M3", value: "cheese_worth_same" },
        { key: "D", text: t`Cheese, from a tertiary activity`, correct: false, misconceptionId: "C01-M2", value: "cheese_tertiary_activity" },
      ],
      solution: {
        steps: [
          t`The factory changes milk, so milk is the raw material.`,
          t`Milk comes from rearing animals, a primary activity.`,
          t`Cheese is the finished product.`,
        ],
        figure: whole(F.chain),
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Which list is in the order primary, secondary, tertiary?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Mining iron ore, making steel, selling steel`, correct: true, value: "mining_iron_ore" },
        { key: "B", text: t`Making steel, mining iron ore, selling steel`, correct: false, misconceptionId: "C01-M1", value: "making_steel_mining" },
        { key: "C", text: t`Mining iron ore, selling steel, making steel`, correct: false, misconceptionId: "C01-M2", value: "mining_iron_ore_selling" },
        { key: "D", text: t`Selling steel, making steel, building a bridge`, correct: false, misconceptionId: "C01-M4", value: "selling_steel_making" },
      ],
      solution: {
        steps: [
          t`Mining takes ore from the earth: primary.`,
          t`Making steel changes it: secondary.`,
          t`Selling it is a service: tertiary.`,
        ],
        figure: whole(F.breadWorked),
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Fruit rots in days, but jam keeps for months. Which benefit of secondary activity does this show?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`The product reaches the shop sooner`, correct: false, misconceptionId: "C01-M2", value: "product_reaches_shop" },
        { key: "B", text: t`The product is taken from nature`, correct: false, misconceptionId: "C01-M1", value: "product_taken_nature" },
        { key: "C", text: t`The product becomes more durable`, correct: true, value: "product_becomes_more" },
        { key: "D", text: t`The product keeps the worth it had`, correct: false, misconceptionId: "C01-M3", value: "product_keeps_worth" },
      ],
      solution: {
        steps: [
          t`Jam is processed fruit.`,
          t`It keeps longer, so it can be stored and sold far away.`,
          t`Durability is part of the value that processing adds.`,
        ],
        figure: whole(F.activities),
      },
    },
  ],
};
