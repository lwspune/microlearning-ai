import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`Land in one district costs half the usual price for a factory owner, and the first years are tax-free. Who would offer that, and why?`,
    reveal: t`The government, to draw industries to a backward region. Costs and policies decide a factory's place as much as ore and water do.`,
  },
  explanation: {
    intuition: [
      t`A **market** close by saves transport.`,
      t`**Capital** and **labour** gather in big cities.`,
      t`**Government** may offer land, loans and special zones.`,
      t`Other factories nearby attract still more.`,
    ],
    formal: [
      {
        title: "What a government can do",
        points: [
          t`Attract industries to a backward region with cheap land and lower tax.`,
          t`Mark out a **Special Economic Zone (SEZ)**, mainly for exports, such as SEEPZ in Mumbai.`,
          t`Keep industries away from fragile places, such as some coasts.`,
        ],
        figure: F.government,
      },
      {
        title: "Industries attract industries",
        points: [
          t`A steel plant is set up.`,
          t`Works that use steel gather round it and share roads, banks and workers. This is **agglomeration**.`,
        ],
        figure: F.agglomeration,
      },
      {
        title: "Split location",
        points: [
          t`Each part is made where it is cheapest.`,
          t`All the parts are put together at one place, as with cars and mobile phones.`,
        ],
        figure: F.splitFig,
      },
      {
        title: "Footloose industries",
        points: [
          t`Some industries use light materials and make light, costly goods. Honey, watches and cut diamonds are examples.`,
          t`Transport costs them little, so they can work almost anywhere.`,
        ],
        figure: F.footloose,
      },
    ],
    worked: {
      prompt: t`What decides the place of (a) a cement works, (b) a bakery, (c) a diamond-cutting workshop?`,
      steps: [
        t`(a) Limestone is heavy and loses weight: the raw material decides.`,
        t`(b) Bread gains weight and must be fresh: the market decides.`,
        t`(c) Diamonds are tiny and costly: neither decides.`,
      ],
      answer: t`Raw material; market; free to choose, so footloose.`,
      figure: F.factorWorked,
    },
    figure: F.economicWheel,
    visualSpec: t`A factory site with arrows from each factor; what governments do; a steel plant and its neighbours; a car from many towns`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks a footloose industry is tied to its raw material.",
      remediation: "Footloose industries use light materials and make light goods. They can stand almost anywhere.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Mixes up split location with agglomeration.",
      remediation: "Split location makes the parts in different places. Agglomeration is many industries gathering in one.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks a government can only stop industries, or never affects them.",
      remediation: "Governments attract industries with land, loans and lower tax, and can also forbid them.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks an SEZ is set up chiefly to protect nature.",
      remediation: "A Special Economic Zone is set up for industry, mainly to raise exports.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`Which of these is a footloose industry?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Car making, with parts from many towns`, correct: false, misconceptionId: "C03-M2", value: "car_making_parts" },
        { key: "B", text: t`Any industry inside a nature park`, correct: false, misconceptionId: "C03-M4", value: "any_industry_inside" },
        { key: "C", text: t`Diamond cutting`, correct: true, value: "diamond_cutting_3" },
        { key: "D", text: t`Cement making, near limestone`, correct: false, misconceptionId: "C03-M1", value: "cement_making_near" },
      ],
      solution: {
        steps: [
          t`Diamonds are light and very valuable.`,
          t`The cost of carrying them hardly matters.`,
          t`So the workshop can stand almost anywhere.`,
        ],
        figure: whole(F.footloose),
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`What is the main purpose of a Special Economic Zone?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`To stop private firms from working`, correct: false, misconceptionId: "C03-M3", value: "stop_private_firms" },
        { key: "B", text: t`To tie each industry to its ore`, correct: false, misconceptionId: "C03-M1", value: "tie_each_industry" },
        { key: "C", text: t`To increase production for export`, correct: true, value: "increase_production_export" },
        { key: "D", text: t`To keep factories off fragile land`, correct: false, misconceptionId: "C03-M4", value: "keep_factories_off" },
      ],
      solution: {
        steps: [
          t`An SEZ is an area marked out for industry.`,
          t`It has special facilities and rules.`,
          t`Its main aim is goods of export quality.`,
        ],
        figure: whole(F.government),
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`Makers of utensils, car parts and rail engines settle round a steel plant. What is this called?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Split location`, correct: false, misconceptionId: "C03-M2", value: "split_location_3" },
        { key: "B", text: t`Footloose industry`, correct: false, misconceptionId: "C03-M1", value: "footloose_industry_3" },
        { key: "C", text: t`Protected zone`, correct: false, misconceptionId: "C03-M4", value: "protected_zone_3" },
        { key: "D", text: t`Agglomeration`, correct: true, value: "agglomeration_answer_3" },
      ],
      solution: {
        steps: [
          t`Each of these works uses the steel.`,
          t`Together they share roads, banks and skilled workers.`,
          t`Such gathering of industries is agglomeration.`,
        ],
        figure: whole(F.agglomeration),
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`A car's engine, glass and tyres are made in three towns and joined in a fourth. What is this called?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Government control`, correct: false, misconceptionId: "C03-M3", value: "government_control_3" },
        { key: "B", text: t`A footloose market`, correct: false, misconceptionId: "C03-M1", value: "footloose_market_3" },
        { key: "C", text: t`Split location`, correct: true, value: "split_location_3" },
        { key: "D", text: t`Agglomeration`, correct: false, misconceptionId: "C03-M2", value: "agglomeration_answer_3" },
      ],
      solution: {
        steps: [
          t`The stages of production are in different places.`,
          t`Each part is made where it costs least.`,
          t`This is split location.`,
        ],
        figure: whole(F.splitFig),
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`How can a government draw industries to a backward region?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`By offering land, loans and lower taxes there`, correct: true, value: "offering_land_loans" },
        { key: "B", text: t`It cannot: only owners decide on a site`, correct: false, misconceptionId: "C03-M3", value: "cannot_only_owners" },
        { key: "C", text: t`By declaring the region a protected forest`, correct: false, misconceptionId: "C03-M4", value: "declaring_region_protected" },
        { key: "D", text: t`By spreading each factory over ten towns`, correct: false, misconceptionId: "C03-M2", value: "spreading_each_factory" },
      ],
      solution: {
        steps: [
          t`Factories go where costs are low.`,
          t`Cheaper land, loans and tax relief cut the cost.`,
          t`Maharashtra does this for its less developed areas.`,
        ],
        figure: whole(F.government),
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Why do footloose industries have no strong tie to one place?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Their materials and products are light, so transport costs little`, correct: true, value: "materials_products_light" },
        { key: "B", text: t`Their raw material is heavy, but it is found in every place`, correct: false, misconceptionId: "C03-M1", value: "raw_material_heavy" },
        { key: "C", text: t`Their parts must be made by many neighbouring works`, correct: false, misconceptionId: "C03-M2", value: "parts_must_made" },
        { key: "D", text: t`Their owners are not allowed to choose a place`, correct: false, misconceptionId: "C03-M3", value: "owners_not_allowed" },
      ],
      solution: {
        steps: [
          t`Transport cost depends on weight and distance.`,
          t`Watches or diamonds weigh little and are worth a lot.`,
          t`So the cost is nearly the same from anywhere.`,
        ],
        figure: whole(F.footloose),
      },
    },
  ],
};
