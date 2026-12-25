import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`In July 1944, with World War II still being fought, delegates of the Allied nations met at a hotel in the hills of New Hampshire, USA. They came to plan money and loans, not battles. Why plan the world's finances before the war had even ended?`,
    reveal: t`In the 1930s countries had cut their currencies' values and raised taxes on imports to grab trade from one another, and world trade shrank. The Bretton Woods Conference set up the IMF, to keep currencies steady, and the IBRD, to lend for rebuilding after the war.`,
  },
  explanation: {
    intuition: [
      t`After World War II, countries wanted to avoid the trade wars and currency fights of the 1930s.`,
      t`Three world bodies came out of that wish: the IMF, the World Bank and, much later, the WTO.`,
      t`The **IMF** helps a country that runs short of foreign money, and works for steady exchange rates.`,
      t`The **World Bank** lends for long-term development: roads, power, schools.`,
      t`The **WTO** runs the rules of trade among its members and settles their trade disputes.`,
      t`India was a founding member of all three.`,
    ],
    figure: F.worldBodies,
    formal: [
      {
        title: "The Bretton Woods Conference",
        figure: F.brettonWoods,
        points: [
          t`In July 1944, delegates of the Allied nations met at Bretton Woods, New Hampshire, in the USA.`,
          t`The conference set up the **International Monetary Fund** (IMF).`,
          t`It also set up the **International Bank for Reconstruction and Development** (IBRD), the first part of the World Bank.`,
          t`So the IMF and the World Bank are called the **Bretton Woods twins**.`,
          t`India was a founding member of both.`,
          t`The conference set up no trade body: GATT came in 1947, and the WTO only in 1995.`,
        ],
      },
      {
        title: "What the IMF does",
        figure: F.imfJobs,
        points: [
          t`An **exchange rate** is the price of one currency in another, such as rupees per dollar.`,
          t`A **balance-of-payments** problem: a country cannot earn or borrow enough foreign currency to pay for its imports and debts.`,
          t`The IMF works for stable exchange rates and a smooth flow of payments between countries.`,
          t`It gives mainly short-term loans to members in balance-of-payments trouble, usually on conditions such as reforms.`,
          t`**Surveillance**: the IMF watches each member's economy and policies, and gives advice.`,
          t`Each member pays a **quota** (its subscription), set roughly by the size of its economy; its votes depend mainly on its quota.`,
        ],
      },
      {
        title: "Special Drawing Rights",
        figure: F.sdr,
        points: [
          t`A **reserve asset** is something a central bank holds to pay other countries, such as gold or US dollars.`,
          t`In 1969 the IMF created the **Special Drawing Right** (SDR), a reserve asset of its own.`,
          t`The SDR's value is set by a basket of major currencies, such as the US dollar and the euro.`,
          t`SDRs are not notes or coins: they are held by member governments, the IMF and a few official bodies.`,
          t`A member can swap its SDRs with other members for the currencies it needs.`,
        ],
      },
      {
        title: "India's 1991 crisis",
        figure: F.crisis1991,
        points: [
          t`By 1991 India's foreign exchange reserves could pay for only about two weeks of imports.`,
          t`India came close to failing to repay its foreign loans, and prices were rising fast.`,
          t`It turned to the IMF and the World Bank, and got about 7 billion dollars in loans.`,
          t`In return they expected reforms, and India began its **New Economic Policy** in 1991.`,
          t`Its three parts were **liberalisation**, **privatisation** and **globalisation**, often called LPG.`,
        ],
      },
      {
        title: "The World Bank Group",
        figure: F.worldBankGroup,
        points: [
          t`The **IBRD** (1944) gives long-term loans, mainly to member governments: first to rebuild after the war, then for development.`,
          t`The **International Development Association** (IDA, 1960) gives **soft loans**, at little or no interest, and grants to the poorest countries.`,
          t`The name World Bank means the IBRD and the IDA together.`,
          t`The **International Finance Corporation** (IFC, 1956) lends to and invests in private firms in developing countries.`,
          t`**MIGA** insures foreign investors against risks such as war; **ICSID** helps settle disputes between investors and countries.`,
          t`These five bodies together form the **World Bank Group**.`,
        ],
      },
      {
        title: "Twins with different jobs",
        figure: F.twins,
        points: [
          t`The IMF looks after short-term stability: exchange rates and the balance of payments.`,
          t`The World Bank lends for long-term development: projects such as power, roads and schools.`,
          t`The IMF and the World Bank are both in Washington, D.C.; the WTO is in Geneva.`,
          t`Newer lenders include the BRICS countries' New Development Bank (Shanghai) and the AIIB (Beijing).`,
        ],
      },
      {
        title: "From GATT to the WTO",
        figure: F.gattWto,
        points: [
          t`A **tariff** is a tax on imported goods.`,
          t`The **General Agreement on Tariffs and Trade** (GATT), signed in 1947, cut tariffs through rounds of talks.`,
          t`India was one of GATT's founding members.`,
          t`The last round, the **Uruguay Round**, ran from 1986 to 1994 and ended in the **Marrakesh Agreement** (1994).`,
          t`That agreement set up the **World Trade Organization** (WTO), which took over from GATT on 1 January 1995.`,
          t`India was a founding member of the WTO. The WTO is not a UN body, though it works with the UN.`,
        ],
      },
      {
        title: "WTO principles",
        figure: F.wtoPrinciples,
        points: [
          t`**Most-favoured-nation** (MFN): as a rule, a member gives every other member the best terms it gives any one.`,
          t`So a tariff cut for one member must go to all; free-trade areas and help for poorer countries are exceptions.`,
          t`**National treatment**: as a rule, once imported goods are inside a country, they are treated no worse than home-made goods.`,
          t`For example, a sales tax on imported goods must be no higher than on the same home-made goods.`,
          t`**Dispute settlement**: a member that thinks another has broken the rules can take the case to a WTO panel.`,
        ],
      },
      {
        title: "WTO agreements",
        figure: F.wtoAgreements,
        points: [
          t`**Intellectual property** is a right over a creation of the mind, such as an invention, a book or a brand name.`,
          t`**TRIPS** (Trade-Related Aspects of Intellectual Property Rights) sets rules on patents, copyrights and trademarks.`,
          t`**TRIMS** (Trade-Related Investment Measures) limits investment rules that distort trade in goods, such as local-content rules.`,
          t`**GATS** (General Agreement on Trade in Services) covers services such as banking, insurance and transport.`,
          t`The **Agreement on Agriculture** limits **farm subsidies**: government support to farmers.`,
        ],
      },
      {
        title: "Farm subsidy boxes",
        figure: F.subsidyBoxes,
        points: [
          t`The Agreement on Agriculture sorts farm subsidies into coloured boxes.`,
          t`**Amber box**: support that distorts trade, such as price support; it is capped, and the cap was to come down.`,
          t`**Blue box**: amber-type support tied to limits on production; it has no cap.`,
          t`**Green box**: support that hardly distorts trade, such as research or disease control; it is allowed without limit, if it meets set conditions.`,
        ],
      },
    ],
    worked: {
      figure: F.c03Worked,
      prompt: t`Country X (a) cannot pay for its imports this year; (b) wants a 25-year loan to build a power station; (c) finds that another member taxes X's goods more than it taxes the same goods from other members. To which body can X turn in each case?`,
      steps: [
        t`(a) Too little foreign currency for imports is a balance-of-payments problem: the IMF gives short-term help.`,
        t`(b) A long-term loan for a project is the World Bank's job: the IBRD, or the IDA if X is among the poorest.`,
        t`(c) A higher tax on one member's goods breaks the most-favoured-nation rule: X can take it to WTO dispute settlement.`,
        t`The twins side by side: $$\begin{array}{l|l} \text{IMF} & \text{World Bank} \\ \hline \text{short-term loans} & \text{long-term loans} \\ \text{balance of payments} & \text{development projects} \\ \text{exchange rates} & \text{poverty reduction} \end{array}$$`,
      ],
      answer: t`(a) the IMF; (b) the World Bank; (c) the WTO`,
    },
    visualSpec: t`Three cards, the IMF, the World Bank Group and the WTO: tap each to see when it was set up, what it does and India's place in it.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks the Bretton Woods Conference also set up the world's trade bodies, GATT and later the WTO.",
      remediation: "Bretton Woods (1944) set up the IMF and the IBRD only. GATT was signed in 1947, and the WTO took over from it in 1995.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks the IDA came from Bretton Woods, so takes the IBRD and the IDA for the twins.",
      remediation: "The IDA was set up in 1960. The Bretton Woods twins are the IMF and the World Bank, which began as the IBRD in 1944.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Takes the Bretton Woods twins to be the best-known world bodies, the UN and the WTO.",
      remediation: "The UN came from the San Francisco Conference (1945), and the WTO (1995) from the Uruguay Round. Bretton Woods made the IMF and the World Bank.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Swaps the jobs of the IMF and the World Bank.",
      remediation: "The IMF gives mainly short-term help with the balance of payments. The World Bank gives long-term loans for development projects.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Mixes up the IDA and the IFC.",
      remediation: "The IDA (1960) gives soft loans and grants to the governments of the poorest countries. The IFC (1956) lends to and invests in private firms.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Thinks every IMF member has one equal vote, as in the UN General Assembly.",
      remediation: "An IMF member's votes depend mainly on its quota, which is set roughly by the size of its economy. So large economies have more votes.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Thinks the SDR is a currency of notes and coins that people use.",
      remediation: "The SDR (1969) is a reserve asset held by member governments and the IMF, valued on a basket of major currencies. No one spends it in a shop.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Thinks most-favoured-nation means a member picks a few favoured partners for its best terms.",
      remediation: "Under MFN, as a rule, a member gives every other member the best terms it gives any one of them. Free-trade areas are an exception, not the rule.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Swaps most-favoured-nation and national treatment.",
      remediation: "MFN is about treating all members alike at the border: the same tariff for all. National treatment is about treating imports no worse than home-made goods once inside.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Mixes up TRIPS and TRIMS.",
      remediation: "TRIPS is about intellectual property: patents, copyrights and trademarks. TRIMS is about investment measures, such as local-content rules.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-economy/practice b8649122" },
      stem: t`Which of the following are known as the Bretton Woods twins?`,
      verify: { kind: "value", inputs: {  }, params: { q: "twins" } },
      options: [
        { key: "A", text: t`the IMF and the World Bank`, correct: true, value: "imf_wb" },
        { key: "B", text: t`the IBRD and the IDA`, correct: false, misconceptionId: "C03-M2", value: "ibrd_ida" },
        { key: "C", text: t`the UN and the WTO`, correct: false, misconceptionId: "C03-M3", value: "un_wto" },
        { key: "D", text: t`GATT and the WTO`, correct: false, misconceptionId: "C03-M1", value: "gatt_wto" },
      ],
      solution: {
        steps: [
          t`The Bretton Woods Conference of July 1944 set up the IMF and the IBRD, the first part of the World Bank.`,
          t`The IDA came in 1960, GATT in 1947 and the WTO in 1995; the UN came from the San Francisco Conference of 1945.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the International Monetary Fund (IMF) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "imf" } },
      options: [
        { key: "A", text: t`It gives mainly long-term loans for projects such as dams and roads.`, correct: false, misconceptionId: "C03-M4", value: "long_term_projects" },
        { key: "B", text: t`Its Special Drawing Rights are notes and coins that people spend.`, correct: false, misconceptionId: "C03-M7", value: "sdr_cash" },
        { key: "C", text: t`It gives mainly short-term loans to members in balance-of-payments trouble.`, correct: true, value: "short_term_bop" },
        { key: "D", text: t`Each member has one equal vote, whatever the size of its quota.`, correct: false, misconceptionId: "C03-M6", value: "equal_votes" },
      ],
      solution: {
        steps: [
          t`The IMF gives mainly short-term loans to members in balance-of-payments trouble.`,
          t`Long-term project loans are the World Bank's job, and a member's IMF votes depend mainly on its quota.`,
          t`SDRs are a reserve asset held by governments and the IMF, not notes and coins.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "wbg" } },
      options: [
        { key: "A", text: t`IMF : long-term loans for dams and roads`, correct: false, misconceptionId: "C03-M4", value: "imf_dams" },
        { key: "B", text: t`IDA : loans to and stakes in private firms`, correct: false, misconceptionId: "C03-M5", value: "ida_private" },
        { key: "C", text: t`IFC : loans to and stakes in private firms`, correct: true, value: "ifc_private" },
        { key: "D", text: t`IDA : set up at Bretton Woods in 1944`, correct: false, misconceptionId: "C03-M2", value: "ida_1944" },
      ],
      solution: {
        steps: [
          t`The IFC (1956) is the World Bank Group's arm for private firms: it lends to them and buys stakes in them.`,
          t`The IDA (1960) gives soft loans to the poorest countries; it did not come from Bretton Woods.`,
          t`Long-term loans for dams and roads come from the World Bank, not the IMF.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the World Trade Organization (WTO) is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "wto" } },
      options: [
        { key: "A", text: t`Its TRIPS agreement sets the rules on foreign investment.`, correct: false, misconceptionId: "C03-M10", value: "trips_investment" },
        { key: "B", text: t`Its MFN rule lets a member pick which members get its lowest tariffs.`, correct: false, misconceptionId: "C03-M8", value: "mfn_pick" },
        { key: "C", text: t`It was set up at the Bretton Woods Conference of 1944.`, correct: false, misconceptionId: "C03-M1", value: "wto_1944" },
        { key: "D", text: t`It took over from GATT on 1 January 1995, after the Uruguay Round.`, correct: true, value: "wto_1995" },
      ],
      solution: {
        steps: [
          t`The WTO took over from GATT on 1 January 1995, after the Uruguay Round of 1986 to 1994.`,
          t`Bretton Woods (1944) set up no trade body, and TRIPS covers intellectual property, not investment.`,
          t`Under MFN, as a rule, a member gives every other member its best terms; it does not pick favourites.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mixed" } },
      options: [
        { key: "A", text: t`The IFC gives soft loans to the governments of the poorest countries.`, correct: false, misconceptionId: "C03-M5", value: "ifc_soft" },
        { key: "B", text: t`GATT was set up at the Bretton Woods Conference in 1944.`, correct: false, misconceptionId: "C03-M1", value: "gatt_1944" },
        { key: "C", text: t`The World Bank lends mainly for the short term, to ease balance-of-payments trouble.`, correct: false, misconceptionId: "C03-M4", value: "wb_bop" },
        { key: "D", text: t`India was a founding member of GATT and of the WTO.`, correct: true, value: "india_founder" },
      ],
      solution: {
        steps: [
          t`India was among GATT's founding members in 1947, and a founding member of the WTO in 1995.`,
          t`GATT was signed in 1947, not at Bretton Woods, and the World Bank lends mainly for the long term.`,
          t`Soft loans to the poorest countries come from the IDA; the IFC deals with private firms.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/indian-economy/practice 8e0a6ae4" },
      stem: t`Consider the following statements about the WTO: (1) Its TRIMS agreement sets the rules on patents and copyrights. (2) Under the most-favoured-nation (MFN) principle, a member, as a rule, gives every other member the best tariff terms it gives any one member. (3) Under national treatment, a member, as a rule, charges every other member the same tariff. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rules" } },
      options: [
        { key: "A", text: t`1 and 2 only`, correct: false, misconceptionId: "C03-M10", value: "one_two" },
        { key: "B", text: t`2 only`, correct: true, value: "two_only" },
        { key: "C", text: t`None of them`, correct: false, misconceptionId: "C03-M8", value: "none_true" },
        { key: "D", text: t`3 only`, correct: false, misconceptionId: "C03-M9", value: "three_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is wrong: patents and copyrights come under TRIPS; TRIMS deals with investment measures.`,
          t`Statement 2 is correct: that is the most-favoured-nation principle.`,
          t`Statement 3 is wrong: one tariff for all is MFN; national treatment means imports are treated no worse than home-made goods once inside.`,
        ],
      },
    },
  ],
};
