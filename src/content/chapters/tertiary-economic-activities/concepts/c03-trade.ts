import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`The British drink tea every day, yet hardly any tea grows in Britain. The Gulf states eat bread, yet grow little wheat. How do they manage?`,
    reveal: t`They trade. Each country sells what it has in plenty and buys what it lacks.`,
  },
  explanation: {
    intuition: [
      t`One country has tea; another has coffee.`,
      t`**Trade** is the exchange of goods and services.`,
      t`It is by choice, and both sides gain.`,
    ],
    formal: [
      {
        title: "Kinds of trade",
        points: [
          t`**Bilateral** trade is between two countries.`,
          t`**Multilateral** trade is among many countries.`,
        ],
        figure: F.tradeKinds,
      },
      {
        title: "Unequal resources",
        points: [
          t`The Gulf countries have oil to sell.`,
          t`They have little farmland, so they buy grain.`,
        ],
        figure: F.resourceTrade,
      },
      {
        title: "Different climates",
        points: [
          t`Tropical lands sell coffee, cocoa, tea and bananas.`,
          t`Cool and cold lands sell wheat, wool, meat and fish.`,
        ],
        figure: F.climateTrade,
      },
      {
        title: "Skill and culture",
        points: [
          t`Some places are known for a craft: Iranian carpets, Kashmiri shawls, Chinese porcelain, Indonesian batik.`,
          t`Skills are sold too: India sells computer services.`,
        ],
        figure: F.cultureTrade,
      },
      {
        title: "People, cost and policy",
        points: [
          t`The number of people changes both what is needed and what can be made.`,
          t`It pays to import what is cheaper to buy than to make. Governments can help trade or stop it.`,
        ],
        figure: F.tradeFactors,
      },
      {
        title: "Transport carries trade",
        points: [
          t`Sri Lanka grows far more tea than it drinks.`,
          t`Ships take it to Britain, where the climate does not suit tea. Without transport there would be no trade.`,
        ],
        figure: F.seaTrade,
      },
    ],
    worked: {
      prompt: t`Country A is hot and wet: plenty of tea, no engines. Country B is cold: no tea, plenty of engines. Will they trade?`,
      steps: [
        t`A has tea to spare and B has none.`,
        t`B has engines to spare and A has none.`,
        t`So A sells tea, B sells engines, and both gain.`,
      ],
      answer: t`Yes. Different climates and skills make trade useful to both.`,
      figure: F.tradeWorked,
    },
    figure: F.exchange,
    visualSpec: t`Two countries exchanging tea and coffee; kinds of trade; maps for resources, climate and crafts; the voyage of tea`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks only the seller gains from trade.",
      remediation: "Trade is by choice. Each side gets something it values more than what it gives.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Mixes up bilateral and multilateral trade.",
      remediation: "Bi means two and multi means many: the number of countries taking part.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks countries trade most when they have the same resources.",
      remediation: "Trade grows out of differences: each sells what the other lacks.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Thinks a country should make everything itself, at any cost.",
      remediation: "Where buying costs less than making, importing is wiser.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Mixes up exports with imports.",
      remediation: "Exports are sold to other countries. Imports are bought from them.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`Trade between India and Sri Lanka alone is an example of`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`trade in like goods only`, correct: false, misconceptionId: "C03-M3", value: "trade_like_goods" },
        { key: "B", text: t`trade in which one side loses`, correct: false, misconceptionId: "C03-M1", value: "trade_which_one" },
        { key: "C", text: t`bilateral trade`, correct: true, value: "bilateral_trade_3" },
        { key: "D", text: t`multilateral trade`, correct: false, misconceptionId: "C03-M2", value: "multilateral_trade_3" },
      ],
      solution: {
        steps: [
          t`Only two countries take part.`,
          t`Bi means two.`,
          t`If many countries traded under one agreement, it would be multilateral.`,
        ],
        figure: whole(F.tradeKinds),
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`Why do the Gulf countries import grain?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`They have grain to spare and sell it abroad`, correct: false, misconceptionId: "C03-M5", value: "have_grain_spare" },
        { key: "B", text: t`They will not buy what they could make at more cost`, correct: false, misconceptionId: "C03-M4", value: "will_not_buy" },
        { key: "C", text: t`They have oil, but little farmland`, correct: true, value: "have_oil_but" },
        { key: "D", text: t`They grow as much grain as their sellers`, correct: false, misconceptionId: "C03-M3", value: "grow_much_grain" },
      ],
      solution: {
        steps: [
          t`Much of the Gulf is desert, so it grows little grain.`,
          t`It has plenty of mineral oil to export.`,
          t`It sells oil and buys grain: a difference in resources leads to trade.`,
        ],
        figure: whole(F.resourceTrade),
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`Country C grows tea but no coffee; country D grows coffee but no tea. What is likely?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`They trade, but only the seller of tea gains`, correct: false, misconceptionId: "C03-M1", value: "trade_but_only" },
        { key: "B", text: t`They do not trade, as their crops differ`, correct: false, misconceptionId: "C03-M3", value: "do_not_trade" },
        { key: "C", text: t`Each grows both crops, whatever the cost`, correct: false, misconceptionId: "C03-M4", value: "each_grows_both" },
        { key: "D", text: t`They trade, and both gain`, correct: true, value: "trade_both_gain" },
      ],
      solution: {
        steps: [
          t`Each has what the other lacks.`,
          t`The difference probably comes from climate and soil.`,
          t`Exchange gives both countries tea and coffee.`,
        ],
        figure: whole(F.exchange),
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`Growing tea in glasshouses in Britain would cost far more than buying it from Sri Lanka. What should Britain do?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Export the tea to Sri Lanka`, correct: false, misconceptionId: "C03-M5", value: "export_tea_sri" },
        { key: "B", text: t`Stop trading, as Sri Lanka alone would gain`, correct: false, misconceptionId: "C03-M1", value: "stop_trading_sri" },
        { key: "C", text: t`Import the tea`, correct: true, value: "import_tea_3" },
        { key: "D", text: t`Grow it at home, as buying is a loss`, correct: false, misconceptionId: "C03-M4", value: "grow_home_buying" },
      ],
      solution: {
        steps: [
          t`The climate of Britain does not suit tea.`,
          t`Buying is much cheaper than producing.`,
          t`So import is the sensible choice, and both sides gain.`,
        ],
        figure: whole(F.seaTrade),
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Iranian carpets and Chinese porcelain are bought all over the world. Which factor in trade is this?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Culture: special arts and crafts`, correct: true, value: "culture_special_arts" },
        { key: "B", text: t`Sameness: every country makes them`, correct: false, misconceptionId: "C03-M3", value: "sameness_every_country" },
        { key: "C", text: t`Import: Iran buys its carpets abroad`, correct: false, misconceptionId: "C03-M5", value: "import_iran_buys" },
        { key: "D", text: t`Bilateral trade: only two countries buy them`, correct: false, misconceptionId: "C03-M2", value: "bilateral_trade_only" },
      ],
      solution: {
        steps: [
          t`These goods come from old skills of the region.`,
          t`Other places do not make them in the same way.`,
          t`So culture itself can lead to trade.`,
        ],
        figure: whole(F.cultureTrade),
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`What does a policy of free trade do?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Lets people buy from and sell to other countries`, correct: true, value: "lets_people_buy" },
        { key: "B", text: t`Lets a country import goods but not export any`, correct: false, misconceptionId: "C03-M5", value: "lets_country_import" },
        { key: "C", text: t`Makes a country produce all that it needs`, correct: false, misconceptionId: "C03-M4", value: "makes_country_produce" },
        { key: "D", text: t`Limits trade to two countries at a time`, correct: false, misconceptionId: "C03-M2", value: "limits_trade_two" },
      ],
      solution: {
        steps: [
          t`A government can put limits on trade or remove them.`,
          t`Free trade leaves citizens free to buy and sell abroad.`,
          t`So such a policy increases trade.`,
        ],
        figure: whole(F.tradeFactors),
      },
    },
  ],
};
