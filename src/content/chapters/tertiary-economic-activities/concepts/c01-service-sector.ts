import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`A barber, a bank clerk and a bus driver make nothing you can hold. Are they producing anything?`,
    reveal: t`Yes, a service. People pay for it just as they pay for goods. This is the tertiary sector.`,
  },
  explanation: {
    intuition: [
      t`Primary work gives raw materials; secondary work makes goods.`,
      t`**Tertiary activities** link the two, and link both to the buyer.`,
      t`They give services, so they are also called the **service sector**.`,
    ],
    formal: [
      {
        title: "Kinds of services",
        points: [
          t`**Trade and commerce:** wholesale and retail.`,
          t`**Transport:** rail, road, water, air and pipeline.`,
          t`**Communication:** post, telephone, radio, internet, satellite.`,
          t`**Other services:** banking, insurance, tourism, personal services.`,
        ],
        figure: F.serviceKinds,
      },
      {
        title: "Geography still matters",
        points: [
          t`Grapes spoil quickly, so they are exported by air.`,
          t`Cotton is heavy and keeps well, so it goes by sea.`,
          t`Markets, too, always grow near settlements.`,
        ],
        figure: F.grapeCotton,
      },
      {
        title: "Services and national income",
        points: [
          t`Tanzania: 38% of income came from services in 2018.`,
          t`India: 56%.`,
          t`USA: 77%. Developed countries earn most from services.`,
        ],
        figure: F.nationalIncome,
      },
    ],
    worked: {
      prompt: t`Sort these workers by sector: a doctor, a potter, a lorry driver carrying onions, and the farmer who grew them.`,
      steps: [
        t`The doctor gives a service: tertiary.`,
        t`The potter makes a new product: secondary.`,
        t`The driver moves goods without changing them: tertiary.`,
        t`The farmer takes a crop from the land: primary.`,
      ],
      answer: t`Doctor and driver tertiary; potter secondary; farmer primary.`,
      figure: F.sortWorked,
    },
    figure: F.link,
    visualSpec: t`Farm, factory and home linked by services; four cards of services; two exports; bars of national income`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Calls carrying or selling goods secondary, as goods are involved.",
      remediation: "The goods are not changed. Moving and selling them are services: tertiary.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Calls taking a product from nature tertiary.",
      remediation: "Fishing, farming and mining are primary. Services come later.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks services do not depend on geography at all.",
      remediation: "Climate, relief, the sea and settlements decide where many services grow.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks a developed country earns most of its income from farming.",
      remediation: "In developed countries most income comes from services, and very little from primary work.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`Which of these is a tertiary activity?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Transport of goods by road`, correct: true, value: "transport_goods_road" },
        { key: "B", text: t`Catching fish at sea`, correct: false, misconceptionId: "C01-M2", value: "catching_fish_sea" },
        { key: "C", text: t`Making cloth from yarn`, correct: false, misconceptionId: "C01-M1", value: "making_cloth_yarn" },
        { key: "D", text: t`Growing wheat in a rich country`, correct: false, misconceptionId: "C01-M4", value: "growing_wheat_rich" },
      ],
      solution: {
        steps: [
          t`Fishing and farming take products from nature: primary.`,
          t`Making cloth changes a material: secondary.`,
          t`Transport is a service: tertiary.`,
        ],
        figure: whole(F.link),
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Why are tertiary activities called the service sector?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`People pay for the help given, not for a product`, correct: true, value: "people_pay_help" },
        { key: "B", text: t`They change raw materials into finished goods`, correct: false, misconceptionId: "C01-M1", value: "change_raw_materials" },
        { key: "C", text: t`They give the raw materials that others need`, correct: false, misconceptionId: "C01-M2", value: "give_raw_materials" },
        { key: "D", text: t`They are free of climate, land and sea`, correct: false, misconceptionId: "C01-M3", value: "free_climate_land" },
      ],
      solution: {
        steps: [
          t`A bank or a bus gives no new material product.`,
          t`It does something useful for the customer.`,
          t`Such help is a service, and it is paid for.`,
        ],
        figure: whole(F.serviceKinds),
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Fresh grapes are exported by air, but cotton by sea. Why?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Grapes are made in factories; cotton is a service`, correct: false, misconceptionId: "C01-M1", value: "grapes_made_factories" },
        { key: "B", text: t`Grapes are primary; cotton is tertiary`, correct: false, misconceptionId: "C01-M2", value: "grapes_primary_cotton" },
        { key: "C", text: t`Grapes spoil quickly; cotton is heavy and keeps`, correct: true, value: "grapes_spoil_quickly" },
        { key: "D", text: t`By chance, as nature has no effect on transport`, correct: false, misconceptionId: "C01-M3", value: "chance_nature_has" },
      ],
      solution: {
        steps: [
          t`Grapes must reach the buyer in a day or two.`,
          t`Cotton does not spoil, so the cheaper way is best.`,
          t`The nature of the goods decides the way they travel.`,
        ],
        figure: whole(F.grapeWhole),
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Shares of national income in 2018 (primary, secondary, tertiary): P is 29%, 33%, 38%; Q is 1%, 22%, 77%. Which is more likely the developed country?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Q, as most of its income is from services`, correct: true, value: "q_most_income" },
        { key: "B", text: t`P, as developed countries live by farming`, correct: false, misconceptionId: "C01-M4", value: "p_developed_countries" },
        { key: "C", text: t`P, as transport and trade count as secondary`, correct: false, misconceptionId: "C01-M1", value: "p_transport_trade" },
        { key: "D", text: t`Neither, as services do not depend on place`, correct: false, misconceptionId: "C01-M3", value: "neither_services_do" },
      ],
      solution: {
        steps: [
          t`Developed countries earn most of their income from services.`,
          t`Q earns 77% from services and only 1% from primary work.`,
          t`Q is in fact the USA; P is Tanzania.`,
        ],
        figure: whole(F.nationalIncome),
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`A shopkeeper buys pots from a potter and sells them. What are the two people's activities?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Potter secondary, shopkeeper tertiary`, correct: true, value: "potter_secondary_shopkeeper" },
        { key: "B", text: t`Both secondary, as both handle pots`, correct: false, misconceptionId: "C01-M1", value: "both_secondary_both" },
        { key: "C", text: t`Potter tertiary, shopkeeper primary`, correct: false, misconceptionId: "C01-M2", value: "potter_tertiary_shopkeeper" },
        { key: "D", text: t`Both primary, as in most rich countries`, correct: false, misconceptionId: "C01-M4", value: "both_primary_most" },
      ],
      solution: {
        steps: [
          t`The potter turns clay into pots: secondary.`,
          t`The shopkeeper sells them without changing them.`,
          t`Selling is a service: tertiary.`,
        ],
        figure: whole(F.sortWorked),
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Why are markets always found near settlements?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Raw material is dug up under towns`, correct: false, misconceptionId: "C01-M2", value: "raw_material_dug" },
        { key: "B", text: t`Farm land is richest inside a town`, correct: false, misconceptionId: "C01-M4", value: "farm_land_richest" },
        { key: "C", text: t`The buyers live there`, correct: true, value: "buyers_live_there" },
        { key: "D", text: t`Markets can be anywhere, so it is chance`, correct: false, misconceptionId: "C01-M3", value: "markets_can_anywhere" },
      ],
      solution: {
        steps: [
          t`A market needs people who will buy.`,
          t`People live in settlements.`,
          t`So retail and wholesale markets grow near them: geography at work.`,
        ],
        figure: whole(F.serviceKinds),
      },
    },
  ],
};
