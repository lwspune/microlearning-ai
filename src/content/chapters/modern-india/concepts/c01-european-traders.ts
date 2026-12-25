import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`Pepper bought on India's Malabar coast sold in Europe for far more. Why did that send European ships all the way round Africa?`,
    reveal: t`Arab and Venetian middlemen controlled the old routes and took much of the profit. A direct sea route let Europeans buy spices at the source, and the Portuguese found it first.`,
  },
  explanation: {
    intuition: [
      t`European merchants wanted Indian pepper and spices, and fine cotton and silk cloth.`,
      t`A **factory** was a trading post: warehouses and offices where a company's agents bought and stored goods.`,
      t`A **charter** was a document from a European ruler giving a company special rights.`,
      t`A **monopoly** is the sole right to trade, with rivals shut out.`,
      t`A **farman** was a royal order; Indian rulers used farmans to let a company trade in their lands.`,
      t`The European companies competed for the same goods, and fought one another at sea and on land.`,
    ],
    figure: F.tradeTerms,
    formal: [
      {
        title: "The Portuguese came first",
        figure: F.portugueseRoute,
        points: [
          t`Vasco da Gama sailed round Africa and reached Calicut, on the Malabar coast, in 1498.`,
          t`His voyage opened a direct sea route from Europe to India.`,
          t`Afonso de Albuquerque captured Goa in 1510; from 1530 Goa was the Portuguese headquarters in India.`,
          t`The Portuguese made Asian ships buy a pass, the **cartaz**, to sail the seas they controlled.`,
          t`A ship caught without a cartaz could be seized.`,
        ],
      },
      {
        title: "The Dutch and the Danes",
        figure: F.dutchDanes,
        points: [
          t`The Dutch East India Company was formed in 1602, soon after the English one (1600).`,
          t`Its main prize was the spice islands of Indonesia, ruled from Batavia (today's Jakarta).`,
          t`In India its first factory was at Masulipatnam (1605); it also held Pulicat and Nagapatnam.`,
          t`The Danes, from Denmark, held Tranquebar on the Tamil coast and Serampore in Bengal.`,
        ],
      },
      {
        title: "The English East India Company",
        figure: F.englishCompany,
        points: [
          t`Queen Elizabeth I gave the Company a charter on 31 December 1600.`,
          t`The charter gave it the sole right among English merchants to trade with the East.`,
          t`It gave no rights inside India: those needed the permission of Indian rulers.`,
          t`The Company began trading at Masulipatnam, on the east coast, in 1611, and set up a factory at Surat in 1613.`,
          t`William Hawkins, who reached Surat in 1608, and Sir Thomas Roe, ambassador from 1615, went to Jahangir's court.`,
          t`Jahangir let the Company trade at Surat, which became its chief early base.`,
        ],
      },
      {
        title: "Three English towns",
        figure: F.englishTowns,
        points: [
          t`Madras: in 1639 the Company got land from a local Nayaka and built Fort St George.`,
          t`Bombay: Portugal gave it to Charles II of England in 1661, as Catherine of Braganza's dowry.`,
          t`Charles II leased Bombay to the Company in 1668 for a small yearly rent.`,
          t`Calcutta: Job Charnock set up a Company settlement on the Hugli in 1690.`,
          t`In 1698 the Company won **zamindari rights**, the right to collect rent, over Sutanuti, Kalikata and Gobindapur.`,
          t`A fort was begun there in the 1690s and named Fort William.`,
        ],
      },
      {
        title: "Farrukhsiyar's farman (1717)",
        figure: F.farmanChain,
        points: [
          t`Farrukhsiyar's farman of 1717 let the Company trade in Bengal free of customs duty, for a fixed yearly sum.`,
          t`Company officials issued **dastaks**, passes that let the Company's goods move without paying duty.`,
          t`Officials misused dastaks for their own private trade, so Bengal lost revenue.`,
          t`This angered the Nawabs of Bengal.`,
          t`The farman was a trade grant: it did not give the right to rule Bengal or its diwani (Bengal's land revenue).`,
        ],
      },
      {
        title: "The French and Dupleix",
        points: [
          t`The French East India Company was formed in 1664, long after the Dutch and English companies.`,
          t`Its first factory was at Surat (1668); Pondicherry, on the south-east coast, became its headquarters.`,
          t`Dupleix, the French governor at Pondicherry from 1742, wanted power, not only trade.`,
          t`He backed rival claimants in disputed successions to the thrones of Hyderabad and the Carnatic.`,
          t`The English backed the rival princes, so the two companies fought.`,
        ],
      },
      {
        title: "The Carnatic Wars",
        figure: F.carnaticWars,
        points: [
          t`The **Carnatic** was the south-east coast region, ruled by a Nawab under the Nizam of Hyderabad.`,
          t`Between the 1740s and 1763 the English and the French fought three Carnatic Wars there.`,
          t`In the first, the French took Madras; the peace of 1748 gave it back to the English.`,
          t`In the second, Robert Clive seized Arcot (1751), and the French called Dupleix home in 1754.`,
          t`In the third, Eyre Coote beat the French at Wandiwash (1760), and Pondicherry fell in 1761.`,
          t`The Treaty of Paris (1763) gave Pondicherry back, but French hopes of an empire in India were over.`,
        ],
      },
      {
        title: "From trade to conquest",
        points: [
          t`Meanwhile, in Bengal, the Company began to win territory at Plassey (1757): the next concept.`,
        ],
      },
    ],
    worked: {
      figure: F.coromandelSettlements,
      prompt: t`Name the European power behind each: (a) Pulicat; (b) Pondicherry; (c) Tranquebar; (d) Fort St George.`,
      steps: [
        t`(a) Pulicat, on the Coromandel coast, was a Dutch settlement.`,
        t`(b) Pondicherry was the French headquarters, where Dupleix was governor.`,
        t`(c) Tranquebar, on the Tamil coast, belonged to the Danes.`,
        t`(d) Fort St George was the English fort at Madras.`,
      ],
      answer: t`(a) the Dutch, (b) the French, (c) the Danes, (d) the English`,
    },
    visualSpec: t`A map of India's coasts with each European power's settlements as coloured pins, appearing as a timeline slider moves from da Gama's voyage to the Treaty of Paris.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Thinks the English, who later ruled India, were the first Europeans to trade there.",
      remediation: "The Portuguese came first: Vasco da Gama reached Calicut in 1498. The Dutch, the English and the French followed in the seventeenth century.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Treats the order in which the companies were formed as the order in which they set up in India.",
      remediation: "The English company was chartered first (1600), the Dutch in 1602. But the Dutch opened a factory in India (Masulipatnam, 1605) before the English did (1611).",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks the French company was one of the first, because the French were the English company's great rival.",
      remediation: "The French company was formed in 1664, long after the Dutch and English ones, and opened its first factory at Surat in 1668. The rivalry came later, in the Carnatic Wars.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Mixes up Calicut, where Vasco da Gama landed in 1498, with Goa, which the Portuguese took in 1510 and made their headquarters.",
      remediation: "Da Gama landed at Calicut, on the Malabar coast, in 1498. Albuquerque captured Goa in 1510; from 1530 Goa was the Portuguese headquarters.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Mixes up the stories of the English towns: Madras with Fort St George, Calcutta with Job Charnock and Fort William.",
      remediation: "Fort St George is at Madras (1639). Job Charnock's settlement (1690) grew into Calcutta, guarded by Fort William. Bombay came through a royal dowry.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks the Company itself won Bombay, by force or as a gift from the Mughal emperor.",
      remediation: "Bombay was Portuguese. Portugal gave it to Charles II of England as a dowry (1661), and he leased it to the Company in 1668.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Mixes up the English charter with Indian rulers' grants: thinks the charter gave rights in India, or a farman gave the monopoly.",
      remediation: "Queen Elizabeth I's charter (1600) gave the Company a monopoly: it kept other English merchants out of the eastern trade. Rights inside India came from Indian rulers, through farmans.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Thinks the 1717 farman gave the Company the right to collect revenue (the diwani), not just trade privileges.",
      remediation: "Farrukhsiyar's farman (1717) was about trade: no customs duty in Bengal, and dastaks for its goods. The diwani of Bengal came much later, in 1765.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks the Battle of Plassey (1757), in Bengal, ended the English contest with the French.",
      remediation: "The Anglo-French contest was fought in the Carnatic, on the south-east coast. Its decisive battle was Wandiwash (1760), where Eyre Coote beat the French.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M10",
      mistake: "Thinks the French were driven out of India after the Carnatic Wars.",
      remediation: "The Treaty of Paris (1763) gave Pondicherry back to the French. They kept it and a few other posts as traders, but their hopes of an empire were over.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2022 Sep 801ffa23" },
      stem: t`Which one of these statements about the early European trading companies is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "early" } },
      options: [
        { key: "A", text: t`The Dutch East India Company was formed in 1602, soon after the English one (1600).`, correct: true, value: "dutch_after_english" },
        { key: "B", text: t`The English opened factories in India before the Dutch did, as their company was older.`, correct: false, misconceptionId: "C01-M2", value: "english_factory_first" },
        { key: "C", text: t`Vasco da Gama's fleet first reached India at Goa, which became the Portuguese base.`, correct: false, misconceptionId: "C01-M4", value: "gama_at_goa" },
        { key: "D", text: t`The English built Fort William at Madras in 1639, on land from a local Nayaka.`, correct: false, misconceptionId: "C01-M5", value: "fort_william_madras" },
      ],
      solution: {
        steps: [
          t`The English company was chartered in 1600 and the Dutch company in 1602, so the Dutch one came second.`,
          t`Yet the Dutch opened a factory in India (Masulipatnam, 1605) before the English (1611).`,
          t`Da Gama landed at Calicut, not Goa; and the English fort at Madras is Fort St George.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 0a52fa1b" },
      stem: t`Arrange these European powers in the order in which they set up their first factories (trading posts) in India, earliest first: the English, the French, the Portuguese, the Dutch.`,
      verify: { kind: "value", inputs: {  }, params: { q: "order" } },
      options: [
        { key: "A", text: t`Portuguese, Dutch, English, French`, correct: true, value: "p_d_e_f" },
        { key: "B", text: t`English, Portuguese, Dutch, French`, correct: false, misconceptionId: "C01-M1", value: "e_p_d_f" },
        { key: "C", text: t`Portuguese, English, Dutch, French`, correct: false, misconceptionId: "C01-M2", value: "p_e_d_f" },
        { key: "D", text: t`Portuguese, Dutch, French, English`, correct: false, misconceptionId: "C01-M3", value: "p_d_f_e" },
      ],
      solution: {
        steps: [
          t`Portuguese: after Vasco da Gama reached Calicut in 1498, they set up factories at Calicut and Cochin from 1500.`,
          t`Dutch: a factory at Masulipatnam in 1605. English: trade at Masulipatnam from 1611, a factory at Surat in 1613.`,
          t`French: the company was formed in 1664 and opened its first factory at Surat in 1668.`,
          t`So the order is Portuguese, Dutch, English, French.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`In 1717 the Mughal emperor Farrukhsiyar issued a farman (a royal order) to the English East India Company. What did it give the Company?`,
      verify: { kind: "value", inputs: {  }, params: { q: "farman" } },
      options: [
        { key: "A", text: t`The sole right among English merchants to trade with the East`, correct: false, misconceptionId: "C01-M7", value: "english_monopoly" },
        { key: "B", text: t`The diwani: the right to collect the land revenue of Bengal`, correct: false, misconceptionId: "C01-M8", value: "diwani_bengal" },
        { key: "C", text: t`Duty-free trade in Bengal, with passes (dastaks)`, correct: true, value: "duty_free_bengal" },
        { key: "D", text: t`The island of Bombay, as a gift from the emperor to the Company`, correct: false, misconceptionId: "C01-M6", value: "bombay_gift" },
      ],
      solution: {
        steps: [
          t`Farrukhsiyar's farman (1717) let the Company trade in Bengal free of customs duty, for a fixed yearly sum.`,
          t`Company officials issued dastaks, passes for its goods, and later misused them for private trade.`,
          t`The monopoly came from Queen Elizabeth I's charter (1600), Bombay from a Portuguese dowry, and the diwani only in 1765.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Which one of these statements about the French in India is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "french" } },
      options: [
        { key: "A", text: t`The English victory at Wandiwash (1760) was decisive in their contest with the French.`, correct: true, value: "wandiwash_decisive" },
        { key: "B", text: t`The French East India Company was formed before the Dutch and English companies.`, correct: false, misconceptionId: "C01-M3", value: "french_formed_first" },
        { key: "C", text: t`The French lost their contest with the English at the Battle of Plassey (1757).`, correct: false, misconceptionId: "C01-M9", value: "plassey_ended_french" },
        { key: "D", text: t`The Treaty of Paris (1763) took Pondicherry from the French for good.`, correct: false, misconceptionId: "C01-M10", value: "pondicherry_lost" },
      ],
      solution: {
        steps: [
          t`The French company was formed in 1664, after the Dutch (1602) and English (1600) companies.`,
          t`The Anglo-French contest was fought in the Carnatic; Plassey was a battle against the Nawab of Bengal.`,
          t`Eyre Coote's victory at Wandiwash (1760) decided it. The Treaty of Paris (1763) gave Pondicherry back to France.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`How did Bombay come into the hands of the English East India Company?`,
      verify: { kind: "value", inputs: {  }, params: { q: "bombay" } },
      options: [
        { key: "A", text: t`Portugal gave it to Charles II of England as a dowry; he leased it to the Company`, correct: true, value: "dowry_lease" },
        { key: "B", text: t`Job Charnock founded it in 1690, and the Company built Fort William to guard it`, correct: false, misconceptionId: "C01-M5", value: "charnock_founded" },
        { key: "C", text: t`The Company's ships and soldiers seized it from the Portuguese by force`, correct: false, misconceptionId: "C01-M6", value: "seized_by_force" },
        { key: "D", text: t`Queen Elizabeth I's charter of 1600 granted it to the Company`, correct: false, misconceptionId: "C01-M7", value: "charter_grant" },
      ],
      solution: {
        steps: [
          t`Bombay was Portuguese until 1661, when Portugal gave it to Charles II as Catherine of Braganza's dowry.`,
          t`In 1668 Charles II leased it to the Company for a small yearly rent.`,
          t`Job Charnock and Fort William belong to Calcutta, and the 1600 charter granted no land in India.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice db6d5730" },
      stem: t`Which one of these statements is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "roe" } },
      options: [
        { key: "A", text: t`The Portuguese made Calicut, where Vasco da Gama landed, their capital in India.`, correct: false, misconceptionId: "C01-M4", value: "calicut_capital" },
        { key: "B", text: t`The Mughal emperor gave the English the diwani of Bengal by his farman of 1717.`, correct: false, misconceptionId: "C01-M8", value: "diwani_1717" },
        { key: "C", text: t`Sir Thomas Roe, England's ambassador, sought trading rights at the court of Jahangir.`, correct: true, value: "roe_jahangir" },
        { key: "D", text: t`The English were the first Europeans to reach India by the sea route round Africa.`, correct: false, misconceptionId: "C01-M1", value: "english_first_by_sea" },
      ],
      solution: {
        steps: [
          t`Sir Thomas Roe was England's ambassador at Jahangir's court from 1615 to 1619, seeking trading rights.`,
          t`The Portuguese came first, by da Gama's voyage, and made Goa, not Calicut, their headquarters.`,
          t`The 1717 farman was a trade grant; the diwani of Bengal came in 1765.`,
        ],
      },
    },
  ],
};
