import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`In the seventeenth century the Ahom kings of Assam took a census of their people, and moved families from crowded villages to empty ones. Why would a king need to count his men?`,
    reveal: t`The Ahom state ran on forced labour. Each village had to send a number of men, called paiks, to work or fight in turn. A count told the state how many men each village owed.`,
  },
  explanation: {
    intuition: [
      t`In the seventeenth and eighteenth centuries, new regional powers rose to challenge the Mughals.`,
      t`In the Deccan, Shivaji built a Maratha kingdom and was crowned king in 1674.`,
      t`Later the kings' chief ministers, the **Peshwas**, held real power and spread Maratha power far beyond the Deccan.`,
      t`In the Punjab, Guru Gobind Singh founded the **Khalsa**, a community of initiated Sikhs, in 1699 as tradition dates it.`,
      t`Sikh bands fought the Mughals, and Ranjit Singh later united the Punjab under one rule.`,
      t`In Assam, the **Ahoms** built a strong state and resisted Mughal armies.`,
    ],
    figure: F.regionalPowers,
    formal: [
      {
        title: "Shivaji and his wars",
        figure: F.shivajiWars,
        points: [
          t`Shivaji (died 1680) built a kingdom with the help of powerful warrior families called **deshmukhs**.`,
          t`Mobile peasant-pastoralists, the **kunbis**, were the backbone of his army.`,
          t`In 1659 he killed **Afzal Khan**, a general sent against him by the Sultan of Bijapur.`,
          t`In 1663 he made a surprise night attack on **Shaista Khan**, the Mughal governor of the Deccan, at Pune.`,
          t`In 1665 the Mughal general **Jai Singh** forced him to sign the **Treaty of Purandar**, giving up many forts.`,
          t`In 1666 he visited Aurangzeb's court at Agra, was kept under watch, and escaped.`,
        ],
      },
      {
        title: "The Chhatrapati and his council",
        points: [
          t`In 1674 Shivaji was crowned at **Raigad**, with the title **Chhatrapati**, meaning king.`,
          t`He ruled with a council of eight ministers, the **Ashtapradhan**.`,
          t`The **Peshwa** was the chief minister, and the **Amatya** looked after finance and accounts.`,
          t`The **Senapati** commanded the army, and the **Sumant** dealt with foreign affairs.`,
          t`The **Nyayadhish** was in charge of justice, and the **Panditrao** of religious affairs and grants.`,
        ],
      },
      {
        title: "Chauth and sardeshmukhi",
        points: [
          t`The Marathas claimed two dues from lands beyond their own kingdom, which they did not rule directly.`,
          t`**Chauth** was 25 per cent, a quarter, of the land revenue.`,
          t`**Sardeshmukhi** was a further 9 to 10 per cent, about a tenth, of the land revenue.`,
          t`Paying them was a way of accepting Maratha overlordship, and it spared a region from Maratha raids.`,
        ],
      },
      {
        title: "The Peshwas",
        points: [
          t`After Shivaji, his descendants stayed kings, but a family of Brahmanas, serving them as Peshwas, came to hold effective power.`,
          t`In 1713 Shivaji's grandson Shahu made **Balaji Vishwanath** his Peshwa; his son Baji Rao I followed in 1720.`,
          t`Under the Peshwas, **Poona** (Pune) became the capital of the Maratha kingdom.`,
          t`Maratha armies avoided Mughal forts, raided cities and cut enemy supply lines.`,
          t`Between 1720 and 1761 Maratha power spread; in 1737 Baji Rao I raided Delhi.`,
        ],
      },
      {
        title: "The Maratha confederacy",
        points: [
          t`Great Maratha chiefs, or **sardars**, ruled large regions under the Peshwa's lead.`,
          t`Among them were the Sindhias of Gwalior, the Holkars of Indore, the Gaekwads of Baroda and the Bhonsles of Nagpur.`,
          t`Their campaigns made other rulers hostile, so few helped the Marathas against Ahmad Shah Abdali.`,
          t`Abdali defeated the Marathas at the third battle of Panipat in 1761.`,
          t`The Marathas' later wars with the British are part of Modern India.`,
        ],
      },
      {
        title: "Guru Gobind Singh and Banda",
        points: [
          t`Guru Gobind Singh, the tenth Guru, was the son of Guru Tegh Bahadur, whom Aurangzeb had executed in 1675.`,
          t`He fought battles against Rajput and Mughal rulers, both before and after he instituted the Khalsa.`,
          t`Tradition dates the founding of the Khalsa to 1699, at Anandpur.`,
          t`After the Guru's death in 1708, **Banda Bahadur** led the Khalsa in revolt against Mughal rule.`,
          t`Banda Bahadur struck coins in the names of Guru Nanak and Guru Gobind Singh, and set up his own administration.`,
          t`He was captured in 1715 and executed in 1716.`,
        ],
      },
      {
        title: "Misls and Ranjit Singh",
        points: [
          t`In the eighteenth century the Sikhs organised themselves into bands, first called **jathas** and later **misls**.`,
          t`Their combined forces were called the grand army, the **Dal Khalsa**.`,
          t`The whole body met at Amritsar to take collective decisions called **gurmatas**.`,
          t`Sikh lands stretched from the Indus to the Jamuna, but were divided among different chiefs.`,
          t`**Ranjit Singh** reunited them and made **Lahore** his capital in 1799; the British annexation is part of Modern India.`,
        ],
      },
      {
        title: "The Ahoms of Assam",
        points: [
          t`The **Ahoms** came to the Brahmaputra valley from present-day Myanmar in the thirteenth century.`,
          t`Their state depended on forced labour: those made to work for it were called **paiks**.`,
          t`Each village sent a number of paiks in turn; almost all adult men served in the army in war.`,
          t`In peace, paiks built dams, irrigation works and other public works.`,
          t`Their histories, the **buranjis**, were written first in the Ahom language and later in Assamese.`,
        ],
      },
      {
        title: "The Ahoms and the Mughals",
        points: [
          t`In 1662 a Mughal army under **Mir Jumla** invaded and took Garhgaon, the Ahom capital.`,
          t`Direct Mughal control of the region did not last long.`,
          t`In 1671 the Ahom general **Lachit Borphukan** defeated the Mughals in the battle of **Saraighat**, on the Brahmaputra.`,
        ],
      },
      {
        title: "Another new state: Awadh",
        points: [
          t`As Mughal power weakened, some Mughal governors built states of their own.`,
          t`In 1722 **Saadat Khan Burhan-ul-Mulk** was made governor of Awadh; he founded its line of nawabs.`,
        ],
      },
    ],
    worked: {
      prompt: t`In the 1730s a Maratha army reaches a district it does not rule. The district's land revenue is 40,000 rupees a year. What would the Marathas claim as chauth and as sardeshmukhi, and why might the district pay?`,
      steps: [
        t`Chauth was a quarter of the land revenue: a quarter of 40,000 is 10,000 rupees.`,
        t`Sardeshmukhi was about a tenth more: about 4,000 rupees.`,
        t`Together the Marathas would claim about 14,000 rupees a year.`,
        t`Paying meant accepting Maratha overlordship, and it spared the district from Maratha raids.`,
      ],
      answer: t`Chauth 10,000 rupees and sardeshmukhi about 4,000 rupees; the district paid to accept Maratha overlordship and escape their raids.`,
    },
    visualSpec: t`A map of India from 1650 to 1800 with a slider for the year: the Maratha lands grow from the Deccan, Sikh lands form in the Punjab, and the Ahom kingdom holds the Brahmaputra valley.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Mixes up the Chhatrapati and the Peshwa: thinks the Peshwa was the Maratha king, or that Shivaji was a Peshwa.",
      remediation: "Shivaji was crowned Chhatrapati, king, in 1674. The Peshwa was the king's chief minister; later Peshwas held effective power, but the title of king stayed with Shivaji's family.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M2",
      mistake: "Mixes up Afzal Khan, Bijapur's general, with the Mughal commanders sent against Shivaji.",
      remediation: "Afzal Khan was a general of the Sultan of Bijapur, killed by Shivaji in 1659. The Mughal general Jai Singh made the Treaty of Purandar with him in 1665.",
      fallback: { kind: "concept", id: "C05" },
    },
    {
      id: "C07-M3",
      mistake: "Mixes up the Treaty of Purandar and the visit to Agra: puts the escape from Agra before the treaty.",
      remediation: "Jai Singh forced Shivaji to sign the Treaty of Purandar in 1665. Shivaji went to Aurangzeb's court at Agra after it, in 1666, and escaped.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M4",
      mistake: "Mixes up the roles in the Ashtapradhan: thinks the Amatya was the chief minister.",
      remediation: "In Shivaji's council of eight ministers, the Peshwa was the chief minister. The Amatya looked after finance and accounts.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M5",
      mistake: "Swaps the rates of chauth and sardeshmukhi.",
      remediation: "Chauth was a quarter (25 per cent) of the land revenue. Sardeshmukhi was a further 9 to 10 per cent, about a tenth.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Credits Guru Nanak, who began the Sikh tradition, with founding the Khalsa.",
      remediation: "Guru Nanak lived in the fifteenth and early sixteenth centuries. The Khalsa was founded by the tenth Guru, Guru Gobind Singh, as tradition dates it, in 1699.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M7",
      mistake: "Mixes up who founded and who later led: credits a later leader with the founding.",
      remediation: "Shivaji founded the Maratha kingdom; Balaji Vishwanath became Peshwa in 1713. Guru Gobind Singh founded the Khalsa; Banda Bahadur led it in revolt after 1708. Lachit Borphukan was a later Ahom general.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M8",
      mistake: "Puts Ranjit Singh too early, before the misls or in the time of Guru Gobind Singh and Banda Bahadur.",
      remediation: "The Khalsa was founded in 1699 and Banda Bahadur was executed in 1716. The misls rose after that; Ranjit Singh united them and took Lahore in 1799.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Swaps the Ahom terms paik and buranji.",
      remediation: "Paiks were the men who owed the Ahom state forced labour, by turns. Buranjis were the Ahom histories, written in Ahom and later in Assamese.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Thinks the Ahoms never lost to the Mughals.",
      remediation: "Mir Jumla's Mughal army took the Ahom capital, Garhgaon, in 1662. Mughal control did not last, and Lachit Borphukan beat the Mughals at Saraighat in 1671.",
      fallback: { kind: "concept", id: "C05" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice 4ee656bc" },
      stem: t`Which one of the following statements about Shivaji is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "shivaji" } },
      options: [
        { key: "A", text: t`He escaped from Agra in 1666 and then made the Treaty of Purandar.`, correct: false, misconceptionId: "C07-M3", value: "agra_then_purandar" },
        { key: "B", text: t`He served as Peshwa of the Marathas before his coronation in 1674.`, correct: false, misconceptionId: "C07-M1", value: "shivaji_peshwa" },
        { key: "C", text: t`He made the Treaty of Purandar (1665) with the Mughal general Jai Singh.`, correct: true, value: "purandar_jai_singh" },
        { key: "D", text: t`He killed Afzal Khan, a Mughal general sent by Aurangzeb, in 1659.`, correct: false, misconceptionId: "C07-M2", value: "afzal_mughal" },
      ],
      solution: {
        steps: [
          t`In 1665 the Mughal general Jai Singh made Shivaji sign the Treaty of Purandar: this is right.`,
          t`Afzal Khan, killed in 1659, was a general of Bijapur, not of the Mughals.`,
          t`Shivaji went to Agra after the treaty, in 1666; he was crowned Chhatrapati in 1674 and was never a Peshwa.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice ffdfa2d0" },
      stem: t`Which one of the following pairs of a term and its meaning is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "terms" } },
      options: [
        { key: "A", text: t`Amatya : chief minister of the Maratha state`, correct: false, misconceptionId: "C07-M4", value: "amatya_chief" },
        { key: "B", text: t`Sardeshmukhi : a quarter of the land revenue`, correct: false, misconceptionId: "C07-M5", value: "sardeshmukhi_quarter" },
        { key: "C", text: t`Buranji : forced labour owed to the Ahom state`, correct: false, misconceptionId: "C07-M9", value: "buranji_labour" },
        { key: "D", text: t`Senapati : commander of the Maratha army`, correct: true, value: "senapati_army" },
      ],
      solution: {
        steps: [
          t`The Senapati commanded the Maratha army: this pair is right.`,
          t`The Peshwa, not the Amatya, was the chief minister; the Amatya looked after finance.`,
          t`Chauth was a quarter, sardeshmukhi about a tenth; buranjis were Ahom histories, and paiks gave the labour.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the Maratha state in the eighteenth century is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "peshwas" } },
      options: [
        { key: "A", text: t`Balaji Vishwanath founded the Maratha kingdom in 1713, at Poona.`, correct: false, misconceptionId: "C07-M7", value: "balaji_founded" },
        { key: "B", text: t`The Peshwas, ministers of the Maratha kings, came to hold effective power.`, correct: true, value: "peshwas_effective_power" },
        { key: "C", text: t`The Peshwas took the title Chhatrapati and ruled in place of the kings.`, correct: false, misconceptionId: "C07-M1", value: "peshwas_chhatrapati" },
        { key: "D", text: t`In the council of eight ministers, the Amatya was the chief minister.`, correct: false, misconceptionId: "C07-M4", value: "amatya_chief_minister" },
      ],
      solution: {
        steps: [
          t`The Peshwas were ministers of the Maratha kings who came to hold effective power: this is right.`,
          t`The title Chhatrapati stayed with Shivaji's family; the Peshwa, not the Amatya, was the chief minister.`,
          t`Shivaji founded the kingdom; Balaji Vishwanath only became Peshwa in 1713.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2025 Sep a8ff025a" },
      stem: t`Who among the following founded the Khalsa?`,
      verify: { kind: "value", inputs: {  }, params: { q: "khalsa" } },
      options: [
        { key: "A", text: t`Guru Gobind Singh`, correct: true, value: "gobind_singh" },
        { key: "B", text: t`Guru Nanak`, correct: false, misconceptionId: "C07-M6", value: "guru_nanak" },
        { key: "C", text: t`Banda Bahadur`, correct: false, misconceptionId: "C07-M7", value: "banda_bahadur" },
        { key: "D", text: t`Maharaja Ranjit Singh`, correct: false, misconceptionId: "C07-M8", value: "ranjit_singh" },
      ],
      solution: {
        steps: [
          t`Guru Gobind Singh, the tenth Guru, founded the Khalsa; tradition dates it to 1699.`,
          t`Guru Nanak lived long before; Banda Bahadur led the Khalsa's revolt after 1708.`,
          t`Ranjit Singh came later still: he took Lahore in 1799.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice 1f217814" },
      stem: t`Which one of the following statements about the Ahoms of Assam is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ahoms" } },
      options: [
        { key: "A", text: t`Their paiks were court historians who wrote the buranjis.`, correct: false, misconceptionId: "C07-M9", value: "paik_historians" },
        { key: "B", text: t`No Mughal army ever managed to capture their capital, Garhgaon.`, correct: false, misconceptionId: "C07-M10", value: "capital_never_taken" },
        { key: "C", text: t`Lachit Borphukan founded their kingdom in the thirteenth century.`, correct: false, misconceptionId: "C07-M7", value: "lachit_founded" },
        { key: "D", text: t`Their state relied on forced labour by paiks, men called up in turn.`, correct: true, value: "paik_labour" },
      ],
      solution: {
        steps: [
          t`The Ahom state relied on forced labour by paiks, sent by each village in turn: this is right.`,
          t`Buranjis were Ahom histories, not men; Mir Jumla's army did take Garhgaon, in 1662.`,
          t`The Ahoms came from Myanmar in the thirteenth century; Lachit Borphukan was a general of the seventeenth.`,
        ],
      },
    },
    {
      id: "C07-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2023 Apr c7fd979f" },
      stem: t`Which one of the following pairs of a person and an event is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pairs" } },
      options: [
        { key: "A", text: t`Lachit Borphukan : the Ahom victory at Saraighat`, correct: true, value: "lachit_saraighat" },
        { key: "B", text: t`Guru Nanak : the founding of the Khalsa`, correct: false, misconceptionId: "C07-M6", value: "nanak_khalsa" },
        { key: "C", text: t`Ranjit Singh : a Sikh revolt crushed in 1716`, correct: false, misconceptionId: "C07-M8", value: "ranjit_1716" },
        { key: "D", text: t`Afzal Khan : the Treaty of Purandar with Shivaji`, correct: false, misconceptionId: "C07-M2", value: "afzal_purandar" },
      ],
      solution: {
        steps: [
          t`Lachit Borphukan led the Ahoms to victory over the Mughals at Saraighat in 1671: this pair is right.`,
          t`Guru Gobind Singh, not Guru Nanak, founded the Khalsa.`,
          t`Banda Bahadur's revolt was crushed in 1716, and Jai Singh, not Afzal Khan, made the Treaty of Purandar.`,
        ],
      },
    },
  ],
};
