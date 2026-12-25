import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`In 1788 Warren Hastings, who had governed Bengal for the East India Company, was put on trial by the British Parliament. Why would Parliament try a company's servant?`,
    reveal: t`The Company now ruled lands and people, not just warehouses, so Parliament treated its rule as Britain's business. The Regulating Act (1773) and Pitt's India Act (1784) had put that rule under Parliament's control. Hastings was acquitted in 1795.`,
  },
  explanation: {
    intuition: [
      t`By 1765 the East India Company, a trading company, had become the real power in Bengal.`,
      t`A company run from London now taxed and governed millions of people in India.`,
      t`The British **Parliament**, Britain's law-making body, decided it must control how the Company ruled.`,
      t`It did so through **Acts**: laws it passed, one after another, from 1773 to 1858.`,
      t`Step by step, the Acts gave London more control and the Company less, until the Crown took over.`,
      t`The **Crown** means the British monarch, and the British government acting in the monarch's name.`,
    ],
    figure: F.companyActs,
    formal: [
      {
        title: "The Regulating Act (1773)",
        figure: F.regulatingAct,
        points: [
          t`In 1772 the Company, deep in debt, asked the British government for a loan.`,
          t`In 1773 Parliament passed the **Regulating Act** to control how the Company governed.`,
          t`The Governor of Bengal became the **Governor-General of Bengal**; Warren Hastings was the first.`,
          t`He ruled with an **executive council**, a body that shared his decisions, of four members.`,
          t`The governors of Bombay and Madras were made subordinate to him: they had to obey him.`,
          t`Company servants were barred from private trade and from taking presents or bribes.`,
        ],
      },
      {
        title: "A Supreme Court at Calcutta",
        points: [
          t`The Regulating Act also provided for a **Supreme Court** at Calcutta, set up in 1774.`,
          t`Elijah Impey was its first Chief Justice, sitting with three other judges.`,
          t`The Act of Settlement (1781) freed the Governor-General and council from the Court for their official acts.`,
          t`Parliament later **impeached** Hastings (tried him for misconduct in office): the trial began in 1788.`,
          t`It lasted seven years, and Hastings was acquitted in 1795.`,
        ],
      },
      {
        title: "Pitt's India Act (1784)",
        figure: F.pittsAct,
        points: [
          t`Pitt's India Act, named after the Prime Minister William Pitt the Younger, was passed in 1784.`,
          t`It set up a **Board of Control** in London to oversee the Company's political affairs.`,
          t`The Company's **Court of Directors**, its governing board, kept charge of its trade.`,
          t`This split of control between the two bodies is called **double government**.`,
          t`Do not mix it with Clive's dual government in Bengal (1765 to 1772), shared with the Nawab.`,
          t`The Act called the Company's territories in India 'British possessions in India'.`,
        ],
      },
      {
        title: "The Charter Act of 1813",
        points: [
          t`The Company's **charter**, its grant of rights, was renewed by Parliament through **Charter Acts**.`,
          t`The Charter Act of 1813 ended the Company's monopoly of trade with India.`,
          t`A **monopoly** is the sole right to trade: now other British merchants could trade with India too.`,
          t`The Company kept its monopoly of the tea trade and of trade with China.`,
          t`The Act set aside Rs 1 lakh a year for education in India.`,
          t`It also allowed Christian missionaries to come to India.`,
        ],
      },
      {
        title: "The Charter Act of 1833",
        points: [
          t`The Governor-General of Bengal became the **Governor-General of India**; Lord William Bentinck was the first.`,
          t`He and his council now made laws for all British India; Bombay and Madras lost their law-making powers.`,
          t`A fourth member, the **law member**, joined his council; Thomas Macaulay took the post in 1834.`,
          t`The Company's trade, tea and China included, came to an end: it became an administrative body only.`,
          t`The Act tried to fill civil service posts by open competition, but the Court of Directors blocked it.`,
        ],
      },
      {
        title: "The Charter Act of 1853",
        points: [
          t`It separated the law-making work of the Governor-General's council from its executive work.`,
          t`Six new members, called **legislative councillors**, were added for making laws.`,
          t`Civil service posts were opened to open competition, and Indians could compete too.`,
          t`Unlike earlier Charter Acts, it did not renew the Company's charter for a fixed term.`,
          t`It was the last Charter Act: five years later, the Company's rule ended.`,
        ],
      },
      {
        title: "The Government of India Act 1858",
        figure: F.crownTakeover,
        points: [
          t`After the Revolt of 1857, Parliament passed this Act ending the Company's rule over India.`,
          t`The Crown took over; the Board of Control and the Court of Directors were abolished.`,
          t`A **Secretary of State for India**, a British cabinet minister, now controlled Indian affairs.`,
          t`A 15-member **Council of India** advised him.`,
          t`The Governor-General also took the title of **Viceroy**, the Crown's representative; Lord Canning was the first.`,
          t`Queen Victoria's Proclamation, read out at Allahabad on 1 November 1858, announced the change.`,
        ],
      },
      {
        title: "Three titles, three Acts",
        figure: F.threeTitles,
        points: [
          t`1773: the Governor of Bengal became Governor-General of Bengal (Warren Hastings).`,
          t`1833: the Governor-General of Bengal became Governor-General of India (Bentinck).`,
          t`1858: the Governor-General of India also took the title of Viceroy (Canning).`,
          t`The Crown's later Acts, from 1861 to 1947, come in the next concept.`,
        ],
      },
    ],
    worked: {
      figure: F.companyActsOrder,
      prompt: t`Put these in order, earliest first: (a) the Governor-General is also made Viceroy; (b) a Supreme Court is set up at Calcutta; (c) six legislative councillors join the Governor-General's council; (d) the Governor-General of Bengal becomes Governor-General of India.`,
      steps: [
        t`The Supreme Court at Calcutta came from the Regulating Act; it was set up in 1774: (b).`,
        t`The title Governor-General of India came with the Charter Act of 1833: (d).`,
        t`The legislative councillors came with the Charter Act of 1853: (c).`,
        t`The title of Viceroy came with the Crown's takeover in 1858: (a).`,
      ],
      answer: t`(b), (d), (c), (a).`,
    },
    visualSpec: t`A timeline from 1773 to 1858: tapping each Act shows what it changed in London and what it changed in India.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Mixes up the two title changes: 1773 (Governor of Bengal to Governor-General of Bengal) and 1833 (to Governor-General of India).",
      remediation: "In 1773 the Governor of Bengal became Governor-General of Bengal (Warren Hastings). Only in 1833 did that post become Governor-General of India (Bentinck).",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Mixes up 1833 and 1858: dates the Viceroy title to 1833, or takes Bentinck for the first Viceroy.",
      remediation: "The Charter Act of 1833 made Bentinck the first Governor-General of India. The Viceroy title came in 1858, and Lord Canning was the first Viceroy.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Credits the Regulating Act (1773) with the Board of Control, which came from Pitt's India Act (1784).",
      remediation: "The Regulating Act created the Governor-General of Bengal and provided for the Supreme Court. Pitt's India Act (1784) set up the Board of Control.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Mixes up the Board of Control (1784) with the Secretary of State for India (1858).",
      remediation: "Pitt's India Act (1784) set up the Board of Control. The Act of 1858 abolished it and put a Secretary of State for India, with a Council of India, in its place.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Thinks the Charter Act of 1813 ended every Company monopoly, tea and China included.",
      remediation: "The 1813 Act ended the monopoly of trade with India only. The Company kept tea and the China trade until the Charter Act of 1833 ended its trade altogether.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Thinks the Company's monopoly of trade with India lasted until 1833.",
      remediation: "The Charter Act of 1813 opened trade with India to other British merchants. The 1833 Act ended what was left: tea, the China trade, and the Company's trade as a whole.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Mixes up the 1853 split of the council's law-making and executive work with Pitt's 1784 split of political and commercial control.",
      remediation: "Pitt's India Act (1784) split control between the Board of Control (politics) and the Court of Directors (trade). The 1853 Act split law-making from executive work in India.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Takes Warren Hastings, the first Governor-General, for the first holder of every top title: Governor-General of India and Viceroy too.",
      remediation: "Warren Hastings was the first Governor-General of Bengal (1773). Bentinck was the first Governor-General of India (1833), and Canning the first Viceroy (1858).",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Mixes up the Regulating Act's ban on its servants' private trade with the end of the Company's own monopoly.",
      remediation: "The Regulating Act (1773) barred Company servants from private trade and bribes; the Company kept its monopoly. The Charter Act of 1813 ended its monopoly of trade with India.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Thinks the Company kept trading until the Crown took over in 1858.",
      remediation: "The Company's monopoly of trade with India ended in 1813, and the 1833 Act ended its trade altogether. From 1833 to 1858 it only governed.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2025 Sep cf2f64ae" },
      stem: t`Which of the following Acts established the Board of Control to guide and control the work of the Court of Directors and the Government of India?`,
      verify: { kind: "value", inputs: {  }, params: { q: "board" } },
      options: [
        { key: "A", text: t`The Charter Act of 1853`, correct: false, misconceptionId: "C04-M7", value: "charter_1853" },
        { key: "B", text: t`The Government of India Act of 1858`, correct: false, misconceptionId: "C04-M4", value: "goi_1858" },
        { key: "C", text: t`Pitt's India Act of 1784`, correct: true, value: "pitt_1784" },
        { key: "D", text: t`The Regulating Act of 1773`, correct: false, misconceptionId: "C04-M3", value: "regulating_1773" },
      ],
      solution: {
        steps: [
          t`Pitt's India Act (1784) set up the Board of Control in London to oversee the Company's political affairs.`,
          t`The Regulating Act (1773) had created the Governor-General of Bengal; the 1853 Act added legislative councillors.`,
          t`The Act of 1858 abolished the Board of Control and put a Secretary of State in its place.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 5233eea9" },
      stem: t`The East India Company's monopoly of trade with India was abolished by the`,
      verify: { kind: "value", inputs: {  }, params: { q: "monopoly" } },
      options: [
        { key: "A", text: t`Regulating Act of 1773`, correct: false, misconceptionId: "C04-M9", value: "regulating_1773" },
        { key: "B", text: t`Charter Act of 1833`, correct: false, misconceptionId: "C04-M6", value: "charter_1833" },
        { key: "C", text: t`Government of India Act of 1858`, correct: false, misconceptionId: "C04-M10", value: "goi_1858" },
        { key: "D", text: t`Charter Act of 1813`, correct: true, value: "charter_1813" },
      ],
      solution: {
        steps: [
          t`The Charter Act of 1813 ended the Company's monopoly of trade with India; it kept tea and the China trade.`,
          t`The 1773 ban was on Company servants' private trade, not on the Company's monopoly.`,
          t`The 1833 Act ended the Company's remaining trade, so by 1858 it was no longer trading.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`Which one of these changes was made by the Charter Act of 1833?`,
      verify: { kind: "value", inputs: {  }, params: { q: "act1833" } },
      options: [
        { key: "A", text: t`Lord Canning became the first Governor-General to be called Viceroy.`, correct: false, misconceptionId: "C04-M2", value: "viceroy_title" },
        { key: "B", text: t`Other British merchants were first allowed to trade with India.`, correct: false, misconceptionId: "C04-M6", value: "trade_opened" },
        { key: "C", text: t`Lord William Bentinck became the first Governor-General of India.`, correct: true, value: "gg_india" },
        { key: "D", text: t`Warren Hastings became the first Governor-General of Bengal.`, correct: false, misconceptionId: "C04-M1", value: "gg_bengal" },
      ],
      solution: {
        steps: [
          t`The Charter Act of 1833 made the Governor-General of Bengal the Governor-General of India; Bentinck was the first.`,
          t`The Governor of Bengal had become Governor-General of Bengal in 1773, and the Viceroy title came in 1858.`,
          t`Other British merchants could trade with India from 1813.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 34889291" },
      stem: t`Consider the following statements: (1) The Regulating Act of 1773 made Warren Hastings the first Governor-General of India. (2) Lord Canning, the Governor-General when the Crown took over India in 1858, became the first Viceroy. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "titles" } },
      options: [
        { key: "A", text: t`Both 1 and 2`, correct: false, misconceptionId: "C04-M1", value: "both_true" },
        { key: "B", text: t`1 only`, correct: false, misconceptionId: "C04-M8", value: "one_only" },
        { key: "C", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C04-M2", value: "neither_true" },
        { key: "D", text: t`2 only`, correct: true, value: "two_only" },
      ],
      solution: {
        steps: [
          t`Statement 1 is wrong: in 1773 Warren Hastings became Governor-General of Bengal, not of India.`,
          t`The title Governor-General of India came in 1833, with Bentinck.`,
          t`Statement 2 is correct: in 1858 the Governor-General also took the title of Viceroy, and Canning was the first.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Which one of these was a provision of the Charter Act of 1813?`,
      verify: { kind: "value", inputs: {  }, params: { q: "act1813" } },
      options: [
        { key: "A", text: t`It first barred Company servants from private trade and bribes.`, correct: false, misconceptionId: "C04-M9", value: "servants_barred" },
        { key: "B", text: t`It set aside Rs 1 lakh a year for education in India.`, correct: true, value: "education_lakh" },
        { key: "C", text: t`It ended the Company's monopoly of the tea and China trade.`, correct: false, misconceptionId: "C04-M5", value: "tea_china_ended" },
        { key: "D", text: t`It renewed the Company's monopoly of trade with India.`, correct: false, misconceptionId: "C04-M6", value: "india_monopoly_renewed" },
      ],
      solution: {
        steps: [
          t`The Charter Act of 1813 set aside Rs 1 lakh a year for education in India.`,
          t`It ended the Company's monopoly of trade with India, but the Company kept tea and the China trade.`,
          t`The ban on Company servants' private trade and bribes came from the Regulating Act (1773).`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 8a701de0" },
      stem: t`Which one of these statements about the Government of India Act 1858 is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "act1858" } },
      options: [
        { key: "A", text: t`It ended Company rule; a Secretary of State for India took charge.`, correct: true, value: "sec_of_state" },
        { key: "B", text: t`It set up a Board of Control to oversee the Company's rule.`, correct: false, misconceptionId: "C04-M4", value: "board_set_up" },
        { key: "C", text: t`It ended the Company's trade monopoly, which it had kept till then.`, correct: false, misconceptionId: "C04-M10", value: "trade_ended" },
        { key: "D", text: t`It made Lord William Bentinck the first Viceroy of India.`, correct: false, misconceptionId: "C04-M2", value: "bentinck_viceroy" },
      ],
      solution: {
        steps: [
          t`The Act of 1858 ended Company rule; a Secretary of State for India, with a Council of India, took charge.`,
          t`It abolished the Board of Control, set up in 1784; the Company's trade had ended by 1833.`,
          t`Lord Canning became the first Viceroy; Bentinck had been the first Governor-General of India.`,
        ],
      },
    },
  ],
};
