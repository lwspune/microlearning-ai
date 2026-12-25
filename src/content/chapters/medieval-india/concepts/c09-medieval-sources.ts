import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c09: Concept = {
  id: "C09",
  status: "approved",
  hook: {
    prompt: t`A traveller in fourteenth-century India wrote of a nut that looked like a man's head: it seemed to have two eyes and a mouth, and inside, when green, something like a brain. What was the nut, and who wrote this?`,
    reveal: t`It was the coconut, and the writer was Ibn Battuta, a Moroccan who served the Sultan of Delhi. What locals took for granted struck a traveller as strange, which is why historians read travellers.`,
  },
  explanation: {
    intuition: [
      t`Two written sources that historians of medieval India read closely are travellers' accounts and court histories.`,
      t`Travellers such as al-Biruni, Ibn Battuta and François Bernier came from abroad and described what struck them.`,
      t`A **chronicle** is a court history of a ruler's reign, told in order of events, usually by a courtier.`,
      t`Most court histories were written in **Persian**, the language of the Sultans' and the Mughals' courts.`,
      t`Before printing, every book was a **manuscript**, a text copied out by hand.`,
      t`Each source shows its writer's point of view, so historians compare one source with another.`,
    ],
    figure: F.sourcesIdea,
    formal: [
      {
        title: "Why historians read travellers",
        figure: F.travellersEye,
        points: [
          t`Travellers noticed things that local people took for granted, such as food, dress, customs and markets.`,
          t`They wrote for readers back home, so they kept comparing what they saw with their own lands.`,
          t`That comparison helped them notice everyday life that court histories leave out.`,
          t`It also led some to misunderstand what they saw, or to judge India by the standards of home.`,
          t`So historians read each account with care and check it against other sources.`,
        ],
      },
      {
        title: "Al-Biruni and the Kitab-ul-Hind",
        figure: F.alBiruniLife,
        points: [
          t`**Al-Biruni** was born in 973 in Khwarizm, in present-day Uzbekistan.`,
          t`When Mahmud of Ghazni conquered Khwarizm in 1017, al-Biruni was taken to Ghazni.`,
          t`He spent years with Brahmana priests and scholars, learning Sanskrit and studying religious and philosophical texts.`,
          t`He wrote the **Kitab-ul-Hind** (Kitab al-Hind) in Arabic, in 80 chapters.`,
          t`It covers religion, philosophy, festivals, astronomy, customs, social life, weights and measures, and laws.`,
          t`He also translated Sanskrit works into Arabic.`,
        ],
      },
      {
        title: "Al-Biruni's barriers",
        figure: F.biruniBarriers,
        points: [
          t`Al-Biruni named barriers that made India hard for an outsider to understand.`,
          t`The first was language: Sanskrit was very different from Arabic and Persian.`,
          t`The second was religious beliefs and practices that differed from his own.`,
          t`The third was the **insularity**, or self-absorption, of the local people.`,
          t`He relied almost entirely on Sanskrit texts by Brahmanas, such as the Vedas, the Puranas and the Manusmriti.`,
          t`So his account of caste, for example, follows these texts more than everyday practice.`,
        ],
      },
      {
        title: "Ibn Battuta",
        figure: F.ibnBattutaLife,
        points: [
          t`**Ibn Battuta** was born in Tangier, Morocco, into a family of scholars of Islamic law.`,
          t`After travelling through West Asia and beyond, he reached Sind in 1333.`,
          t`Sultan Muhammad bin Tughluq made him the **qazi**, or judge, of Delhi.`,
          t`In 1342 the Sultan sent him as his envoy to the Mongol ruler of China.`,
          t`He returned to Morocco in 1354; his account of his travels, the **Rihla**, is in Arabic.`,
        ],
      },
      {
        title: "What Ibn Battuta described",
        figure: F.postSystem,
        points: [
          t`He described the coconut and **paan**, the betel leaf, as strange new things.`,
          t`He described Delhi as a vast and crowded city.`,
          t`He described two kinds of post: the horse-post, **uluq**, and the foot-post, **dawa**.`,
          t`The uluq used royal horses stationed every four miles; the dawa had three stations to every mile.`,
          t`Historians use the Rihla for detail on Muhammad bin Tughluq's reign.`,
        ],
      },
      {
        title: "François Bernier",
        figure: F.bernierLife,
        points: [
          t`**François Bernier** was a French doctor, political philosopher and historian.`,
          t`He was in the Mughal empire for twelve years, from 1656 to 1668.`,
          t`He was physician to Prince **Dara Shukoh**, Shah Jahan's eldest son, and later served the noble Danishmand Khan.`,
          t`He wrote **Travels in the Mogul Empire**.`,
          t`He kept comparing Mughal India with Europe, usually to Europe's advantage.`,
        ],
      },
      {
        title: "Bernier on land",
        figure: F.bernierLand,
        points: [
          t`Bernier held that the Mughal emperor owned all the land, so there was no **private property** in land.`,
          t`He argued that holders who could not pass land to their children did not invest in it.`,
          t`He blamed this crown ownership for the decline he thought he saw in Mughal India.`,
          t`Montesquieu later drew on such accounts for his idea of **oriental despotism**, a ruler with unchecked power.`,
          t`Karl Marx's idea of an **Asiatic mode of production** was also shaped partly by such accounts.`,
          t`Historians point out that no Mughal official document shows the state as the sole owner of land.`,
        ],
      },
      {
        title: "Other travellers",
        figure: F.otherTravellers,
        points: [
          t`**Marco Polo** of Venice describes the south Indian coast, reached late in the thirteenth century on his way home from China.`,
          t`Vijayanagara's visitors, such as Abdur Razzaq, Nicolo de Conti, Paes and Nuniz, are covered with that kingdom.`,
          t`Afanasii Nikitin came from Russia in the fifteenth century, and Seydi Ali Reis from Turkey in the sixteenth.`,
          t`Jean-Baptiste Tavernier, a French jeweller, and Niccolao Manucci, a Venetian, came in the seventeenth century.`,
        ],
      },
      {
        title: "Chroniclers of the Sultanate",
        figure: F.sultanateChroniclers,
        points: [
          t`**Minhaj-i Siraj** wrote the **Tabaqat-i Nasiri**, a history that covers the early Delhi Sultans.`,
          t`**Ziauddin Barani** wrote the **Tarikh-i Firuz Shahi** in the reign of Firuz Shah Tughluq.`,
          t`**Amir Khusrau**, a poet at the Sultans' court and a disciple of Nizamuddin Auliya, wrote in Persian.`,
          t`His works include the **Nuh Sipihr** and the **Tarikh-i Alai**, an account of Alauddin Khalji's reign.`,
          t`He is remembered by the title **Tuti-e-Hind**, the Parrot of India.`,
          t`Chroniclers wrote for the Sultans, so historians weigh their praise and blame with care.`,
        ],
      },
      {
        title: "Mughal chronicles",
        figure: F.mughalChronicles,
        points: [
          t`**Babur** wrote his memoirs, the **Babur Nama**, in Turki, his mother tongue.`,
          t`**Gulbadan Begum**, Babur's daughter, wrote the **Humayun Nama** about her half-brother Humayun.`,
          t`**Abul Fazl** wrote the **Akbar Nama** in three volumes; the third is the **Ain-i Akbari**.`,
          t`**Abdul Hamid Lahori** wrote the **Badshah Nama**, the official history of Shah Jahan's reign.`,
          t`Official histories such as the Akbar Nama and the Badshah Nama were written by courtiers, not by the emperor.`,
        ],
      },
      {
        title: "Persian at court",
        figure: F.persianCourt,
        points: [
          t`The Sultans and the Mughals used **Persian** as the language of the court and of written history.`,
          t`The Mughals' mother tongue was Turki, but Akbar chose Persian as the main language of his court.`,
          t`Persian took in Indian words, and its mixing with **Hindavi**, the speech of north India, gave rise to Urdu.`,
          t`Under Akbar the Mahabharata was translated into Persian as the **Razmnama**, the Book of War.`,
          t`**Dara Shukoh**'s **Majma-ul-Bahrain**, the Mingling of Two Oceans, sought common ground between Sufi and Hindu thought.`,
          t`He also had about fifty Upanishads put into Persian, a collection called the **Sirr-i Akbar**.`,
        ],
      },
      {
        title: "Manuscripts and the kitabkhana",
        figure: F.kitabkhana,
        points: [
          t`Mughal manuscripts were made in the imperial **kitabkhana**, where the emperor's books were kept and new ones produced.`,
          t`Paper makers, scribes, gilders, painters and bookbinders each did part of the work.`,
          t`**Calligraphy**, the art of handwriting, was highly prized; Akbar's favourite style was **nastaliq**.`,
          t`Nastaliq is a fluid style, with long horizontal strokes.`,
          t`Under Jahangir, painters turned more to albums and single portraits than to illustrating whole books.`,
          t`Scribes copying by hand made small changes and slips, so historians compare different copies of a text.`,
        ],
      },
      {
        title: "Texts in other concepts",
        points: [
          t`In Kashmir, **Kalhana** wrote the Rajatarangini, a Sanskrit history of its kings (early medieval kingdoms).`,
          t`**Tulsidas** wrote the Ramcharitmanas in Awadhi (bhakti and Sufi traditions).`,
          t`**Kabir**'s verses survive in the Bijak, the Kabir Granthavali and the Adi Granth (bhakti and Sufi traditions).`,
        ],
      },
    ],
    worked: {
      prompt: t`A historian studying Muhammad bin Tughluq's Delhi has two sources: Barani's Tarikh-i Firuz Shahi and Ibn Battuta's Rihla. What does each offer, and what care does each need?`,
      steps: [
        t`Barani was a courtier who wrote a Persian chronicle of the Sultans: he gives the court's view of events and policies.`,
        t`A chronicler wrote for rulers, so his praise and blame reflect his own ideals and loyalties.`,
        t`Ibn Battuta was a Moroccan who served as qazi of Delhi: he saw the city as an outsider and an eyewitness.`,
        t`He noticed everyday things, such as the uluq and dawa, but judged India against the lands he knew.`,
        t`So the historian reads the two side by side and gives most weight to what they agree on.`,
      ],
      answer: t`Barani gives the court's view in a Persian chronicle; Ibn Battuta gives an outsider's eyewitness account in Arabic. Each has a point of view, so the historian compares them.`,
      figure: F.twoSources,
    },
    visualSpec: t`A map with a slider from the eleventh to the seventeenth century: al-Biruni's, Ibn Battuta's and Bernier's journeys light up in turn, each tagged with the ruler he met and the language he wrote in.`,
  },
  misconceptions: [
    {
      id: "C09-M1",
      mistake: "Swaps al-Biruni and Ibn Battuta, or what each of them wrote.",
      remediation: "Al-Biruni, from Khwarizm, came in Mahmud of Ghazni's time and wrote the Kitab-ul-Hind. Ibn Battuta, from Morocco, served Muhammad bin Tughluq as qazi and described the uluq and dawa in his Rihla.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M2",
      mistake: "Puts a traveller or writer in the wrong age or at the wrong court.",
      remediation: "Al-Biruni came in the eleventh century, Ibn Battuta under Muhammad bin Tughluq from 1333, and Bernier under Shah Jahan and Aurangzeb, 1656 to 1668. Barani wrote under the Tughluqs, Badauni under Akbar, Lahori under Shah Jahan.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M3",
      mistake: "Gets a traveller's homeland wrong.",
      remediation: "Ibn Battuta came from Morocco, François Bernier from France, Marco Polo from Venice in Italy, and al-Biruni from Khwarizm in Central Asia.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M4",
      mistake: "Thinks the travellers wrote in Persian, the court language.",
      remediation: "Persian was the language of the courts, but al-Biruni wrote the Kitab-ul-Hind in Arabic, and Ibn Battuta's Rihla is in Arabic too.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M5",
      mistake: "Thinks Bernier praised Mughal India as better run than Europe.",
      remediation: "Bernier compared India with Europe, usually to Europe's advantage. He held that the emperor owned all the land and blamed this for decline, though Mughal records do not bear it out.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M6",
      mistake: "Thinks al-Biruni found India easy to understand.",
      remediation: "Al-Biruni named barriers: Sanskrit was very unlike Arabic, religious practices differed, and the people were insular. He drew on Sanskrit texts written by Brahmanas.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M7",
      mistake: "Swaps the authors of the court histories.",
      remediation: "Abul Fazl wrote the Akbar Nama, Abdul Hamid Lahori the Badshah Nama, and Gulbadan Begum the Humayun Nama. Ziauddin Barani wrote the Tarikh-i Firuz Shahi.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M8",
      mistake: "Takes a history named after an emperor for the emperor's own work.",
      remediation: "The Akbar Nama and the Badshah Nama were written by courtiers, Abul Fazl and Abdul Hamid Lahori. Babur, by contrast, wrote his own memoirs, the Babur Nama.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M9",
      mistake: "Thinks the Mughal court histories were written in Arabic or Turki, not Persian.",
      remediation: "Babur wrote his memoirs in Turki, his mother tongue, but Akbar made Persian the main language of the court. The Akbar Nama is in Persian.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M10",
      mistake: "Mixes up Marco Polo and Ibn Battuta, the two great travellers of the age.",
      remediation: "Marco Polo, from Venice, reached the south Indian coast late in the thirteenth century. Ibn Battuta, from Morocco, came in 1333 and served Muhammad bin Tughluq.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C09-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2022 Sep cf66240d" },
      stem: t`Who among the following described the medieval Indian postal system as being of two kinds, the horse-post called uluq and the foot-post called dawa?`,
      verify: { kind: "value", inputs: {  }, params: { q: "postal" } },
      options: [
        { key: "A", text: t`François Bernier`, correct: false, misconceptionId: "C09-M2", value: "bernier" },
        { key: "B", text: t`Marco Polo`, correct: false, misconceptionId: "C09-M10", value: "marco_polo" },
        { key: "C", text: t`Ibn Battuta`, correct: true, value: "ibn_battuta" },
        { key: "D", text: t`Al-Biruni`, correct: false, misconceptionId: "C09-M1", value: "al_biruni" },
      ],
      solution: {
        steps: [
          t`Ibn Battuta, qazi of Delhi under Muhammad bin Tughluq, described the horse-post uluq and the foot-post dawa in his Rihla.`,
          t`Al-Biruni wrote three centuries earlier, in Mahmud of Ghazni's time; Bernier came in the Mughal age.`,
          t`Marco Polo, a Venetian, saw the south Indian coast late in the thirteenth century, not Tughluq Delhi.`,
        ],
      },
    },
    {
      id: "C09-Q2",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about al-Biruni is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "biruni" } },
      options: [
        { key: "A", text: t`He drew on Sanskrit texts written by Brahmanas, such as the Puranas.`, correct: true, value: "sanskrit_texts" },
        { key: "B", text: t`He wrote his Kitab-ul-Hind in Persian, the court language of Ghazni.`, correct: false, misconceptionId: "C09-M4", value: "kitab_persian" },
        { key: "C", text: t`He served Muhammad bin Tughluq as the qazi, or judge, of Delhi.`, correct: false, misconceptionId: "C09-M1", value: "biruni_qazi" },
        { key: "D", text: t`He found India easy to understand, since its language was close to Arabic.`, correct: false, misconceptionId: "C09-M6", value: "biruni_easy" },
      ],
      solution: {
        steps: [
          t`Al-Biruni relied on Sanskrit texts by Brahmanas, such as the Vedas and the Puranas: this is right.`,
          t`He wrote the Kitab-ul-Hind in Arabic, and he named Sanskrit's difference from Arabic as a barrier.`,
          t`The qazi of Delhi under Muhammad bin Tughluq was Ibn Battuta, three centuries later.`,
        ],
      },
    },
    {
      id: "C09-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about François Bernier is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "bernier" } },
      options: [
        { key: "A", text: t`He judged Mughal India to be better governed than Europe.`, correct: false, misconceptionId: "C09-M5", value: "india_better_governed" },
        { key: "B", text: t`He served as a physician at the Mughal court of Akbar.`, correct: false, misconceptionId: "C09-M2", value: "bernier_akbar" },
        { key: "C", text: t`He was a physician who had come from Portugal.`, correct: false, misconceptionId: "C09-M3", value: "bernier_portugal" },
        { key: "D", text: t`He held that the Mughal emperor owned all the land.`, correct: true, value: "emperor_owned_land" },
      ],
      solution: {
        steps: [
          t`Bernier held that the Mughal emperor owned all the land: this is right.`,
          t`He was a French physician, in India from 1656 to 1668, under Shah Jahan and Aurangzeb.`,
          t`He compared India with Europe, usually to Europe's advantage.`,
        ],
      },
    },
    {
      id: "C09-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2017 Apr 31ae75b1" },
      stem: t`Who among the following was the author of the Badshah Nama?`,
      verify: { kind: "value", inputs: {  }, params: { q: "badshah" } },
      options: [
        { key: "A", text: t`Abdul Hamid Lahori`, correct: true, value: "lahori" },
        { key: "B", text: t`Abul Fazl`, correct: false, misconceptionId: "C09-M7", value: "abul_fazl" },
        { key: "C", text: t`Shah Jahan`, correct: false, misconceptionId: "C09-M8", value: "shah_jahan" },
        { key: "D", text: t`Abdul Qadir Badauni`, correct: false, misconceptionId: "C09-M2", value: "badauni" },
      ],
      solution: {
        steps: [
          t`Abdul Hamid Lahori wrote the Badshah Nama, the official history of Shah Jahan's reign.`,
          t`Abul Fazl wrote the Akbar Nama; like it, the Badshah Nama was a courtier's work, not the emperor's own.`,
          t`Abdul Qadir Badauni wrote under Akbar, not Shah Jahan.`,
        ],
      },
    },
    {
      id: "C09-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2018 Apr 1933c50d" },
      stem: t`Which one of the following pairs of a traveller and his homeland is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "homeland" } },
      options: [
        { key: "A", text: t`Marco Polo : Morocco`, correct: false, misconceptionId: "C09-M10", value: "polo_morocco" },
        { key: "B", text: t`Al-Biruni : Morocco`, correct: false, misconceptionId: "C09-M1", value: "biruni_morocco" },
        { key: "C", text: t`François Bernier : France`, correct: true, value: "bernier_france" },
        { key: "D", text: t`Ibn Battuta : Persia`, correct: false, misconceptionId: "C09-M3", value: "battuta_persia" },
      ],
      solution: {
        steps: [
          t`François Bernier was French: this pair is right.`,
          t`Ibn Battuta came from Morocco, not Persia.`,
          t`Marco Polo came from Venice, and al-Biruni from Khwarizm in Central Asia.`,
        ],
      },
    },
    {
      id: "C09-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/practice 6499a170" },
      stem: t`Which one of the following statements about texts of the Mughal age is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "mughal_texts" } },
      options: [
        { key: "A", text: t`Abdul Hamid Lahori wrote the Humayun Nama.`, correct: false, misconceptionId: "C09-M7", value: "lahori_humayunnama" },
        { key: "B", text: t`Babur wrote his memoirs, the Babur Nama, in Turki.`, correct: true, value: "babur_turki" },
        { key: "C", text: t`Akbar wrote the Akbar Nama about his own reign.`, correct: false, misconceptionId: "C09-M8", value: "akbar_wrote_akbarnama" },
        { key: "D", text: t`Abul Fazl wrote the Akbar Nama in Arabic.`, correct: false, misconceptionId: "C09-M9", value: "akbarnama_arabic" },
      ],
      solution: {
        steps: [
          t`Babur wrote his memoirs, the Babur Nama, in Turki, his mother tongue: this is right.`,
          t`The Akbar Nama was written in Persian by Abul Fazl, a courtier, not by Akbar.`,
          t`The Humayun Nama was written by Gulbadan Begum; Lahori wrote the Badshah Nama.`,
        ],
      },
    },
  ],
};
