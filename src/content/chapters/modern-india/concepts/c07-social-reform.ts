import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`Rammohun Roy wanted sati ended, and he admired Western learning. Yet in his campaign he leaned on old Sanskrit texts. Why quote the scriptures his opponents relied on?`,
    reveal: t`His opponents said the scriptures required sati. By showing that the oldest texts did not, he took away their strongest argument. Sati was banned in 1829.`,
  },
  explanation: {
    intuition: [
      t`In the early 1800s, many customs bore hard on women and on the 'lower' castes.`,
      t`**Sati** was the burning of a widow on her husband's funeral pyre.`,
      t`Child marriage was common, and upper-caste widows were not allowed to remarry.`,
      t`**Caste** ranked people by birth; the 'lowest' were treated as untouchable.`,
      t`Printed books, newspapers and pamphlets let reformers argue these questions in public.`,
      t`A **social reformer** works to change such customs, by persuasion, by new societies and by laws.`,
    ],
    figure: F.customsReform,
    formal: [
      {
        title: "Rammohun Roy",
        points: [
          t`Rammohun Roy, a scholar from Bengal who died in 1833, knew Sanskrit, Persian and English.`,
          t`He founded the **Atmiya Sabha**, a circle for discussing religion and reform.`,
          t`In 1828 he founded the **Brahmo Sabha**, which later came to be called the **Brahmo Samaj**.`,
          t`It worshipped one God and opposed idol worship; he drew on the Upanishads for this.`,
          t`He wanted Western learning, including science, spread in India, and freedom and equality for women.`,
          t`His Bengali paper Sambad Kaumudi carried his arguments to readers.`,
        ],
      },
      {
        title: "The campaign against sati",
        points: [
          t`Rammohun Roy wrote and spoke against sati for years.`,
          t`He quoted ancient texts to show that they did not require a widow to burn.`,
          t`In 1829 the Governor-General, Lord William Bentinck, banned sati in Bengal; Madras and Bombay followed in 1830.`,
          t`A ban did not end a custom at once: reformers had to keep changing opinion.`,
        ],
      },
      {
        title: "The Brahmo Samaj after Rammohun",
        figure: F.brahmoLineage,
        points: [
          t`Debendranath Tagore founded the **Tattvabodhini Sabha** in 1839.`,
          t`Its journal, the Tattvabodhini Patrika, promoted a systematic study of India's past in Bengali.`,
          t`Debendranath joined the Brahmo Samaj in the 1840s and led it for many years.`,
          t`Keshub Chandra Sen joined later and soon pressed for faster social reform.`,
          t`In 1866 Keshub broke away and set up the **Brahmo Samaj of India**.`,
          t`So Rammohun founded the movement, Debendranath led it later, and Keshub led a breakaway.`,
        ],
      },
      {
        title: "Derozio and Young Bengal",
        points: [
          t`Henry Louis Vivian Derozio taught at Hindu College, Calcutta, from 1826 until 1831.`,
          t`He encouraged his pupils to question all authority.`,
          t`His students, called **Young Bengal**, attacked tradition and custom.`,
          t`They demanded education for women and freedom of thought and expression.`,
        ],
      },
      {
        title: "Vidyasagar and widow remarriage",
        points: [
          t`Ishwar Chandra Vidyasagar, a Sanskrit scholar, headed the Sanskrit College in Calcutta.`,
          t`He quoted ancient texts to argue that widows could remarry.`,
          t`British officials accepted the case, and a law of 1856 allowed widows to remarry.`,
          t`Many orthodox Hindus opposed him, and even boycotted him.`,
          t`Yet few widows actually remarried, and those who did were not easily accepted.`,
          t`Vidyasagar also set up schools for girls in Calcutta.`,
        ],
      },
      {
        title: "Reform in western India",
        points: [
          t`The **Paramhansa Mandali** in Maharashtra believed in one God and broke caste rules.`,
          t`Atmaram Pandurang founded the **Prarthana Samaj** in Bombay in 1867, encouraged by Keshub Chandra Sen.`,
          t`It worked to remove caste rules, end child marriage and allow widows to remarry.`,
          t`It also worked for the education of women.`,
          t`M. G. Ranade and R. G. Bhandarkar joined it after its founding and became its leaders.`,
          t`Reformers in Bombay also set up girls' schools and backed widow remarriage.`,
        ],
      },
      {
        title: "Jyotirao Phule and caste",
        points: [
          t`Jyotirao Phule of Pune came from a 'low' caste and attacked the Brahmans' claim to superiority.`,
          t`He argued that 'upper' castes descended from Aryan outsiders who had subdued the land's own people.`,
          t`In 1873 he founded the **Satyashodhak Samaj** (Truth-Seeking Society) to work for caste equality.`,
          t`In Gulamgiri (Slavery), 1873, he compared the 'lower' castes' plight to that of slaves in America.`,
          t`With his wife, Savitribai Phule, he opened schools for girls in Pune from 1848.`,
        ],
      },
      {
        title: "Other voices against caste",
        figure: F.casteMap,
        points: [
          t`Sree Narayana Guru, of the Ezhava caste in Kerala, worked for his people's dignity.`,
          t`He called for 'one caste, one religion, one god' for all humankind.`,
          t`In 1925 E. V. Ramaswamy Naicker, called Periyar, founded the **Self-Respect Movement** in the Tamil region.`,
          t`Each worked in his own region: Phule in Maharashtra, Narayana Guru in Kerala, Periyar in the Tamil region.`,
          t`Religious reform bodies such as the Arya Samaj are taught in the next concept.`,
        ],
      },
      {
        title: "Women's own voices",
        points: [
          t`Pandita Ramabai, a Sanskrit scholar, wrote about the hard lives of upper-caste Hindu women.`,
          t`She founded a home at Poona to shelter widows and teach them skills.`,
          t`Tarabai Shinde, educated at home in Poona, wrote Stripurushtulana (A Comparison between Women and Men).`,
          t`It criticised the social differences between men and women.`,
          t`The Age of Consent Act (1891) raised the age of consent for girls from ten to twelve.`,
          t`The Child Marriage Restraint Act (Sarda Act, 1929) set a minimum age for marriage.`,
        ],
      },
      {
        title: "Orientalists and Anglicists",
        figure: F.orientAnglicist,
        points: [
          t`**Orientalists** wanted Indians taught their own classical learning in Sanskrit, Persian and Arabic.`,
          t`William Jones founded the Asiatic Society of Bengal in 1784 to study Indian texts.`,
          t`The Company opened a madrasa at Calcutta (1781) and a Hindu college at Benaras (1791).`,
          t`**Anglicists** wanted English and Western knowledge taught instead.`,
          t`In his Minute of 1835, Thomas Babington Macaulay dismissed Eastern learning and urged English education.`,
          t`The English Education Act (1835) followed: English became the medium of higher education.`,
        ],
      },
      {
        title: "Wood's Despatch (1854)",
        figure: F.woodsDespatch,
        points: [
          t`In 1854 the Company's directors sent an education despatch, issued by Charles Wood: **Wood's Despatch**.`,
          t`It praised the practical benefits of European learning for trade and good government.`,
          t`It laid out a graded system, from vernacular primary schools up to colleges.`,
          t`Education departments were set up in the provinces.`,
          t`In 1857 universities were set up at Calcutta, Bombay and Madras.`,
        ],
      },
    ],
    worked: {
      figure: F.reformerCauses,
      prompt: t`Match each reformer to the cause they are best known for: (a) Rammohun Roy, (b) Ishwar Chandra Vidyasagar, (c) Jyotirao Phule.`,
      steps: [
        t`(a) Rammohun Roy campaigned against sati, and it was banned in 1829.`,
        t`(b) Vidyasagar campaigned for widow remarriage, allowed by the Act of 1856.`,
        t`(c) Phule fought caste, founding the Satyashodhak Samaj in 1873.`,
      ],
      answer: t`(a) ending sati, (b) widow remarriage, (c) ending caste discrimination`,
    },
    visualSpec: t`A map of India with a pin for each reformer and society (Calcutta, Bombay, Pune, Kerala, Tamil region), and a timeline from 1815 to 1929 that lights up as each pin is tapped.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Mixes up who founded a reform body and who led it later (Rammohun, Debendranath, Keshub; the Prarthana Samaj and Ranade).",
      remediation: "Rammohun Roy founded the Brahmo Sabha (1828). Debendranath Tagore led the Brahmo Samaj later; Keshub Chandra Sen broke away in 1866. Ranade joined the Prarthana Samaj after its founding.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M2",
      mistake: "Mixes up the campaign against sati with the campaign for widow remarriage.",
      remediation: "Rammohun Roy campaigned against sati, banned in 1829. Vidyasagar campaigned for widow remarriage, allowed by a separate law of 1856, long after Rammohun's death in 1833.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M3",
      mistake: "Thinks the reformers rejected the scriptures and argued from Western reason alone.",
      remediation: "Rammohun Roy and Vidyasagar both quoted ancient texts: Rammohun to show they did not require sati, Vidyasagar to show they allowed widows to remarry.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M4",
      mistake: "Thinks a reform law changed the custom at once.",
      remediation: "A law was only a start. After 1856 few widows actually remarried, and those who did were not easily accepted.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M5",
      mistake: "Mixes up the Prarthana Samaj (Bombay, 1867) with Phule's Satyashodhak Samaj (Pune, 1873), and their people.",
      remediation: "The Prarthana Samaj was set up in Bombay in 1867; Ranade and Bhandarkar led it later. Jyotirao Phule founded the Satyashodhak Samaj in Pune in 1873.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Takes a social reform body for Dayananda's Arya Samaj, a movement that looked back to the Vedas.",
      remediation: "Dayananda Saraswati founded the Arya Samaj in Bombay in 1875; it looked back to the Vedas and used shuddhi. The Brahmo, Prarthana and Satyashodhak Samajes were different bodies.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M7",
      mistake: "Mixes up the caste reformers of different regions.",
      remediation: "Jyotirao Phule worked in Maharashtra (Satyashodhak Samaj, 1873). Sree Narayana Guru worked in Kerala. Periyar founded the Self-Respect Movement (1925) in the Tamil region.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M8",
      mistake: "Mixes up Macaulay's Minute (1835) with Wood's Despatch (1854).",
      remediation: "Macaulay's Minute (1835) argued for English education in place of Eastern learning. Wood's Despatch (1854) laid out a graded system and led to the universities of 1857.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Mixes up the Orientalists with the Anglicists such as Macaulay (Rammohun Roy had earlier urged Western learning too).",
      remediation: "Orientalists such as William Jones valued Sanskrit, Persian and Arabic learning. Macaulay dismissed it and urged English; Rammohun Roy too wanted Western learning spread.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Thinks Wood's Despatch cared only for higher education.",
      remediation: "Wood's Despatch (1854) laid out a whole graded system, from vernacular primary schools up to colleges, not just universities.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice ec8357a2" },
      stem: t`Which one of these statements about Rammohun Roy is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "rammohun" } },
      options: [
        { key: "A", text: t`He campaigned for the law that allowed widows to remarry, passed in 1856.`, correct: false, misconceptionId: "C07-M2", value: "widow_law_1856" },
        { key: "B", text: t`He urged the Company to fund Sanskrit learning rather than Western science.`, correct: false, misconceptionId: "C07-M9", value: "sanskrit_over_science" },
        { key: "C", text: t`He founded the Brahmo Sabha in 1828; it later came to be called the Brahmo Samaj.`, correct: true, value: "founded_brahmo_sabha" },
        { key: "D", text: t`He led the Brahmo Samaj, which Debendranath Tagore had founded before him.`, correct: false, misconceptionId: "C07-M1", value: "led_debendranath_body" },
      ],
      solution: {
        steps: [
          t`Rammohun Roy founded the Brahmo Sabha in 1828; it later came to be called the Brahmo Samaj.`,
          t`Debendranath Tagore led it later; he did not found it.`,
          t`Rammohun died in 1833, long before the widow remarriage law of 1856, and he wanted Western learning spread.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2025 Sep 5db2243e" },
      stem: t`Which one of these statements about the Brahmo Samaj is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "brahmo" } },
      options: [
        { key: "A", text: t`Keshub Chandra Sen founded it, and Debendranath Tagore later broke away from it.`, correct: false, misconceptionId: "C07-M1", value: "keshub_founded" },
        { key: "B", text: t`Rammohun Roy founded it to reject the Upanishads along with the other ancient texts.`, correct: false, misconceptionId: "C07-M3", value: "rejected_upanishads" },
        { key: "C", text: t`It was founded to bring converts back into Hinduism through shuddhi, a purification rite.`, correct: false, misconceptionId: "C07-M6", value: "shuddhi" },
        { key: "D", text: t`Debendranath Tagore, founder of the Tattvabodhini Sabha, later led the Brahmo Samaj.`, correct: true, value: "debendranath_led" },
      ],
      solution: {
        steps: [
          t`Debendranath Tagore founded the Tattvabodhini Sabha (1839) and later led the Brahmo Samaj.`,
          t`Keshub Chandra Sen was the one who broke away, in 1866; Rammohun drew on the Upanishads.`,
          t`Shuddhi, bringing converts back into Hinduism, was used by the Arya Samaj, not the Brahmo Samaj.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice 637cbc53" },
      stem: t`Ishwar Chandra Vidyasagar's campaign led to the Hindu Widows' Remarriage Act of 1856. Which one of these statements about it is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "widow" } },
      options: [
        { key: "A", text: t`The same Act also banned sati, which Rammohun Roy had campaigned against.`, correct: false, misconceptionId: "C07-M2", value: "act_banned_sati" },
        { key: "B", text: t`Vidyasagar quoted ancient texts to argue that widows could remarry.`, correct: true, value: "quoted_texts" },
        { key: "C", text: t`Vidyasagar argued that the shastras had no authority over a widow's life.`, correct: false, misconceptionId: "C07-M3", value: "set_texts_aside" },
        { key: "D", text: t`After the Act, widow remarriage soon became common among upper castes.`, correct: false, misconceptionId: "C07-M4", value: "soon_common" },
      ],
      solution: {
        steps: [
          t`Vidyasagar quoted ancient texts to argue that widows could remarry.`,
          t`Sati had been banned separately, in 1829.`,
          t`Even after the Act, few widows actually remarried.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/2022 Apr 6dbec513" },
      stem: t`Who founded the Satyashodhak Samaj (Truth-Seeking Society) in 1873?`,
      verify: { kind: "value", inputs: {  }, params: { q: "satyashodhak" } },
      options: [
        { key: "A", text: t`Jyotirao Phule`, correct: true, value: "phule" },
        { key: "B", text: t`Mahadev Govind Ranade`, correct: false, misconceptionId: "C07-M5", value: "ranade" },
        { key: "C", text: t`Swami Dayananda Saraswati`, correct: false, misconceptionId: "C07-M6", value: "dayananda" },
        { key: "D", text: t`Sree Narayana Guru`, correct: false, misconceptionId: "C07-M7", value: "narayana_guru" },
      ],
      solution: {
        steps: [
          t`Jyotirao Phule founded the Satyashodhak Samaj in Pune in 1873 to work for caste equality.`,
          t`Ranade led the Prarthana Samaj in Bombay, and Dayananda founded the Arya Samaj.`,
          t`Sree Narayana Guru worked against caste in Kerala.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "authored" },
      stem: t`Which one of these statements about the Prarthana Samaj is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "prarthana" } },
      options: [
        { key: "A", text: t`M. G. Ranade founded it in Bombay and was its leader from its first meeting.`, correct: false, misconceptionId: "C07-M1", value: "ranade_founded" },
        { key: "B", text: t`Jyotirao Phule set it up in Pune in 1873 to unite the 'lower' castes against caste.`, correct: false, misconceptionId: "C07-M5", value: "phule_pune_1873" },
        { key: "C", text: t`It was set up in Bombay in 1875 to take Hindus back to the authority of the Vedas.`, correct: false, misconceptionId: "C07-M6", value: "bombay_1875_vedas" },
        { key: "D", text: t`It was set up in Bombay in 1867 and worked against caste rules and child marriage.`, correct: true, value: "bombay_1867_reform" },
      ],
      solution: {
        steps: [
          t`The Prarthana Samaj was set up in Bombay in 1867, inspired by the Brahmo Samaj.`,
          t`It worked against caste rules and child marriage; Ranade joined it after its founding.`,
          t`Phule's Satyashodhak Samaj (Pune, 1873) and Dayananda's Arya Samaj (Bombay, 1875) were different bodies.`,
        ],
      },
    },
    {
      id: "C07-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/modern-india/practice f7dae494" },
      stem: t`Which one of these statements about education policy under the East India Company is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "education" } },
      options: [
        { key: "A", text: t`Wood's Despatch (1854) led to universities at Calcutta, Bombay and Madras in 1857.`, correct: true, value: "wood_universities" },
        { key: "B", text: t`Macaulay's Minute (1835) laid out a graded system, from village schools to universities.`, correct: false, misconceptionId: "C07-M8", value: "macaulay_graded" },
        { key: "C", text: t`Macaulay's Minute (1835) urged the Company to support Sanskrit and Arabic learning.`, correct: false, misconceptionId: "C07-M9", value: "macaulay_sanskrit" },
        { key: "D", text: t`Wood's Despatch (1854) was about higher education only, and left out primary schools.`, correct: false, misconceptionId: "C07-M10", value: "wood_higher_only" },
      ],
      solution: {
        steps: [
          t`Macaulay's Minute (1835) dismissed Eastern learning and urged English education.`,
          t`Wood's Despatch (1854) laid out a graded system, from vernacular primary schools to colleges.`,
          t`After it, universities were set up at Calcutta, Bombay and Madras in 1857.`,
        ],
      },
    },
  ],
};
