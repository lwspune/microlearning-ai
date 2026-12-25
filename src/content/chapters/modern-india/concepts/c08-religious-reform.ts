import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`Within about ten years, two Muslim schools opened in north India. One trained scholars in the old religious learning; the other taught Western science in English. Why such different roads?`,
    reveal: t`The Darul Uloom at Deoband (1866–67) kept traditional learning alive under foreign rule. Sayyid Ahmad Khan's college at Aligarh (1875) held that Muslims needed modern education to get ahead.`,
  },
  explanation: {
    intuition: [
      t`In the 19th century many Indians felt their faiths needed new life under British rule.`,
      t`**Reform** means changing customs one thinks are wrong, such as idol worship or caste by birth.`,
      t`**Revival** means bringing back what one thinks is the pure, older form of a faith.`,
      t`Hindu, Muslim and Sikh leaders each set up societies, schools and colleges for this work.`,
      t`Rammohun Roy's Brahmo Sabha, later the Brahmo Samaj, and the campaign against sati belong to the social reform concept.`,
      t`Exams ask who **founded** each body, who **led** it later, and where it was based.`,
    ],
    figure: F.reformCentres,
    formal: [
      {
        title: "Dayananda and the Arya Samaj",
        points: [
          t`**Swami Dayananda Saraswati** (1824–1883) was a Hindu reformer from Gujarat.`,
          t`He founded the **Arya Samaj** in Bombay in 1875.`,
          t`His call was 'back to the Vedas': he regarded the **Vedas** as infallible, free of error.`,
          t`He opposed the worship of idols, and the rituals built on later texts such as the Puranas.`,
          t`He rejected caste by birth and child marriage, and supported widow remarriage.`,
        ],
      },
      {
        title: "What the Arya Samaj did",
        points: [
          t`Dayananda set out his teaching in his book, the **Satyarth Prakash** (1875).`,
          t`Through **shuddhi**, a purification rite, it brought back into Hinduism people who had converted to other faiths.`,
          t`The Arya Samaj grew strongest in Punjab.`,
          t`After his death, his followers opened the first **Dayanand Anglo-Vedic (DAV)** school at Lahore in 1886.`,
          t`DAV schools taught English and modern subjects alongside Vedic learning.`,
        ],
      },
      {
        title: "Ramakrishna and Vivekananda",
        points: [
          t`**Ramakrishna Paramahamsa** (1836–1886) was a priest of the Kali temple at Dakshineswar, near Calcutta.`,
          t`He taught that all religions are different paths to the same God.`,
          t`His disciple Narendranath Datta became the monk **Swami Vivekananda**.`,
          t`In 1893 Vivekananda spoke at the **Parliament of Religions** in Chicago and won fame abroad.`,
          t`He spoke of Hindu thought, Vedanta, with pride and urged Indians to serve the poor.`,
        ],
      },
      {
        title: "The Ramakrishna Mission",
        figure: F.missionChain,
        points: [
          t`Ramakrishna died in 1886; he did not found the Mission himself.`,
          t`Vivekananda founded the **Ramakrishna Mission** in his guru's name in 1897.`,
          t`Its headquarters are at **Belur Math**, near Calcutta.`,
          t`It stressed salvation through social service and selfless action.`,
          t`Its monks ran schools and hospitals and gave help in famines and floods.`,
        ],
      },
      {
        title: "The Theosophical Society",
        figure: F.theosophyLadder,
        points: [
          t`Madame Blavatsky and Colonel Olcott founded the **Theosophical Society** in New York in 1875.`,
          t`They came to India in 1879, and set up its headquarters at **Adyar**, near Madras, in 1882.`,
          t`Its members praised ancient Hindu and Buddhist thought and worked to revive it.`,
          t`**Annie Besant**, born in England, joined the Society in 1889 and settled in India.`,
          t`She led the Society as its president from 1907, from Adyar.`,
          t`She founded the Central Hindu College at Benares in 1898.`,
        ],
      },
      {
        title: "Sayyid Ahmad Khan and Aligarh",
        points: [
          t`**Sayyid Ahmad Khan** (1817–1898) wanted Muslims to take up modern, Western education.`,
          t`He set up a society to translate English books on science into Urdu.`,
          t`In 1875 he founded the **Muhammadan Anglo-Oriental College** at Aligarh.`,
          t`It offered modern education, including Western science, in English.`,
          t`Hindus, Parsis and Christians also gave money to his college.`,
          t`It became **Aligarh Muslim University** in 1920; his work is called the **Aligarh movement**.`,
        ],
      },
      {
        title: "Deoband and the Singh Sabha",
        figure: F.aligarhDeoband,
        points: [
          t`Muslim religious scholars founded the **Darul Uloom** at Deoband in 1866–67.`,
          t`It trained Muslim scholars in traditional religious learning, not in Western subjects.`,
          t`So Aligarh stood for modern learning, and Deoband for traditional learning.`,
          t`Sikh reformers began the **Singh Sabha** movement at Amritsar in 1873.`,
          t`It worked to purify Sikh practice and to spread education, and founded Khalsa College at Amritsar.`,
        ],
      },
    ],
    worked: {
      figure: F.reformerClues,
      prompt: t`Name the reformer from each clue: (a) wrote the Satyarth Prakash; (b) a priest of the Kali temple at Dakshineswar; (c) joined the Theosophists in 1889 and founded a college at Benares; (d) set up a society to translate science books into Urdu.`,
      steps: [
        t`(a) The Satyarth Prakash set out Dayananda Saraswati's teaching: back to the Vedas.`,
        t`(b) The priest at Dakshineswar was Ramakrishna Paramahamsa, Vivekananda's guru.`,
        t`(c) Annie Besant joined in 1889 and founded the Central Hindu College at Benares.`,
        t`(d) Sayyid Ahmad Khan's society translated science books into Urdu, before his Aligarh college.`,
      ],
      answer: t`(a) Dayananda Saraswati; (b) Ramakrishna Paramahamsa; (c) Annie Besant; (d) Sayyid Ahmad Khan.`,
    },
    visualSpec: t`A map of India with a pin for each body (Bombay, Belur, Adyar, Aligarh, Deoband, Amritsar): tapping a pin shows who founded it, when, and who led it later.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Mixes up Dayananda Saraswati and Swami Vivekananda, giving each the other's body and beliefs.",
      remediation: "Dayananda Saraswati founded the Arya Samaj in Bombay in 1875 and opposed idol worship. Swami Vivekananda, Ramakrishna's disciple, founded the Ramakrishna Mission in 1897.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M2",
      mistake: "Thinks Ramakrishna Paramahamsa founded the Ramakrishna Mission himself.",
      remediation: "Ramakrishna died in 1886 and did not found the Mission himself. His disciple Swami Vivekananda founded the Mission in his name in 1897.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Credits Annie Besant with founding the Theosophical Society, or thinks it was founded in India.",
      remediation: "Madame Blavatsky and Colonel Olcott founded the Society in New York in 1875. Annie Besant joined in 1889 and led it as president from 1907.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Thinks Dayananda accepted idol worship and the rituals of later texts.",
      remediation: "Dayananda opposed idol worship and the rituals built on later texts such as the Puranas. He called Hindus back to the Vedas.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Thinks Dayananda, as a reformer, set reason above the Vedas and denied their authority.",
      remediation: "Dayananda regarded the Vedas as infallible, the final authority on religion. His call was 'back to the Vedas'.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M6",
      mistake: "Mixes up Aligarh and Deoband: credits Sayyid Ahmad Khan with the Deoband school, or puts the Darul Uloom at Aligarh.",
      remediation: "Sayyid Ahmad Khan founded a college at Aligarh in 1875 for modern education. Muslim religious scholars founded the Darul Uloom at Deoband in 1866–67 for traditional learning.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Thinks the Ramakrishna Mission taught monks to withdraw from the world.",
      remediation: "The Ramakrishna Mission stressed salvation through social service and selfless action. Its monks ran schools and hospitals and gave relief in famines.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Thinks these reformers were hostile to other faiths: Theosophists scorning Hindu thought, Aligarh refusing others' help.",
      remediation: "The Theosophists, Annie Besant among them, praised ancient Hindu and Buddhist thought. Hindus, Parsis and Christians gave money to Sayyid Ahmad Khan's college.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M9",
      mistake: "Mixes up the headquarters at Belur and Adyar.",
      remediation: "The Ramakrishna Mission's headquarters are at Belur Math, near Calcutta. The Theosophical Society's are at Adyar, near Madras.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Takes the Aligarh college for Aligarh Muslim University, and dates its founding to 1920.",
      remediation: "Sayyid Ahmad Khan founded the Muhammadan Anglo-Oriental College in 1875. It became Aligarh Muslim University in 1920, after his death in 1898.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2021 Apr 501b1027" },
      stem: t`Consider the following statements about Swami Dayananda Saraswati: (1) He opposed the worship of idols of gods and goddesses. (2) He regarded the Vedas as infallible. (3) He founded the Ramakrishna Mission. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "dayananda" } },
      options: [
        { key: "A", text: t`1 and 2 only`, correct: true, value: "one_and_two" },
        { key: "B", text: t`2 and 3 only`, correct: false, misconceptionId: "C08-M4", value: "two_and_three" },
        { key: "C", text: t`1 and 3 only`, correct: false, misconceptionId: "C08-M5", value: "one_and_three" },
        { key: "D", text: t`1, 2 and 3`, correct: false, misconceptionId: "C08-M1", value: "all_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: Dayananda opposed idol worship.`,
          t`Statement 2 is correct: he regarded the Vedas as infallible and called Hindus back to them.`,
          t`Statement 3 is wrong: Dayananda founded the Arya Samaj; Vivekananda founded the Ramakrishna Mission.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about Swami Vivekananda is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "vivekananda" } },
      options: [
        { key: "A", text: t`He founded the Arya Samaj in Bombay in 1875.`, correct: false, misconceptionId: "C08-M1", value: "founded_arya_samaj" },
        { key: "B", text: t`He joined the Ramakrishna Mission that his guru had founded.`, correct: false, misconceptionId: "C08-M2", value: "joined_guru_mission" },
        { key: "C", text: t`He taught that monks should keep away from social work.`, correct: false, misconceptionId: "C08-M7", value: "no_social_work" },
        { key: "D", text: t`He spoke at the Parliament of Religions in Chicago in 1893.`, correct: true, value: "chicago_1893" },
      ],
      solution: {
        steps: [
          t`Vivekananda spoke at the Parliament of Religions in Chicago in 1893.`,
          t`He founded the Ramakrishna Mission himself in 1897; his guru Ramakrishna had died in 1886.`,
          t`The Mission stressed social service, and the Arya Samaj was Dayananda's.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following bodies is correctly matched with its founder?`,
      verify: { kind: "value", inputs: {  }, params: { q: "founders" } },
      options: [
        { key: "A", text: t`Ramakrishna Mission: Ramakrishna Paramahamsa`, correct: false, misconceptionId: "C08-M2", value: "mission_ramakrishna" },
        { key: "B", text: t`Theosophical Society: Annie Besant`, correct: false, misconceptionId: "C08-M3", value: "ts_besant" },
        { key: "C", text: t`Darul Uloom at Deoband: Sayyid Ahmad Khan`, correct: false, misconceptionId: "C08-M6", value: "deoband_sayyid" },
        { key: "D", text: t`Arya Samaj: Dayananda Saraswati`, correct: true, value: "arya_dayananda" },
      ],
      solution: {
        steps: [
          t`Dayananda Saraswati founded the Arya Samaj in 1875.`,
          t`Vivekananda, not Ramakrishna, founded the Ramakrishna Mission; Blavatsky and Olcott founded the Theosophical Society.`,
          t`Muslim religious scholars founded the Darul Uloom at Deoband; Sayyid Ahmad Khan's college was at Aligarh.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2018 Sep 5167adca" },
      stem: t`Which one of the following statements about Annie Besant and the Theosophical Society is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "besant" } },
      options: [
        { key: "A", text: t`Annie Besant led it in scorning Hindu and Buddhist thought.`, correct: false, misconceptionId: "C08-M8", value: "scorned_hindu_thought" },
        { key: "B", text: t`Annie Besant led it from Belur Math, near Calcutta.`, correct: false, misconceptionId: "C08-M9", value: "led_from_belur" },
        { key: "C", text: t`Annie Besant led it as its president from 1907.`, correct: true, value: "led_from_1907" },
        { key: "D", text: t`Annie Besant founded it in India in 1875.`, correct: false, misconceptionId: "C08-M3", value: "founded_in_india" },
      ],
      solution: {
        steps: [
          t`Annie Besant joined the Society in 1889 and was its president from 1907.`,
          t`It had been founded in New York in 1875 by Blavatsky and Olcott.`,
          t`It praised Hindu and Buddhist thought, and its headquarters were at Adyar, near Madras.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2021 Apr 8097fcc6" },
      stem: t`Consider the following statements about Sayyid Ahmad Khan: (1) He founded the Muhammadan Anglo-Oriental College at Aligarh in 1875. (2) He founded the Darul Uloom, the religious school at Deoband. (3) Hindus, Parsis and Christians contributed to the funds of his college. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sayyid" } },
      options: [
        { key: "A", text: t`1 and 2 only`, correct: false, misconceptionId: "C08-M8", value: "one_and_two" },
        { key: "B", text: t`1 and 3 only`, correct: true, value: "one_and_three" },
        { key: "C", text: t`2 and 3 only`, correct: false, misconceptionId: "C08-M10", value: "two_and_three" },
        { key: "D", text: t`1, 2 and 3`, correct: false, misconceptionId: "C08-M6", value: "all_three" },
      ],
      solution: {
        steps: [
          t`Statement 1 is correct: he founded the Muhammadan Anglo-Oriental College in 1875.`,
          t`Statement 2 is wrong: Muslim religious scholars founded the Darul Uloom at Deoband.`,
          t`Statement 3 is correct: Hindus, Parsis and Christians gave money to his college.`,
        ],
      },
    },
    {
      id: "C08-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following pairs of a reform body and its place is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "places" } },
      options: [
        { key: "A", text: t`Darul Uloom: founded at Aligarh`, correct: false, misconceptionId: "C08-M6", value: "darul_uloom_aligarh" },
        { key: "B", text: t`Theosophical Society: founded at Madras`, correct: false, misconceptionId: "C08-M3", value: "ts_madras" },
        { key: "C", text: t`Singh Sabha: founded at Amritsar`, correct: true, value: "singh_sabha_amritsar" },
        { key: "D", text: t`Ramakrishna Mission: headquarters at Adyar`, correct: false, misconceptionId: "C08-M9", value: "mission_adyar" },
      ],
      solution: {
        steps: [
          t`The Singh Sabha movement began at Amritsar in 1873.`,
          t`The Ramakrishna Mission's headquarters are at Belur Math; the Darul Uloom is at Deoband.`,
          t`The Theosophical Society was founded in New York; its headquarters later moved to Adyar, near Madras.`,
        ],
      },
    },
  ],
};
