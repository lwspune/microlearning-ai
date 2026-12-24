import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`A weaver of Benares, who probably lived in the fifteenth century, called God Allah, Khuda and Pir, and also Alakh, the unseen, and Nirakar, the formless. Was he a Hindu saint or a Muslim one?`,
    reveal: t`He was Kabir, and his verses claim neither label. He mocked the outward worship of both Hinduism and Islam, and sang of one formless God.`,
  },
  explanation: {
    intuition: [
      t`**Bhakti** means loving devotion to a god, a path its saints said was open to people of every caste.`,
      t`Some of the earliest bhakti movements, from the sixth century, were led by the Alvars and Nayanars of the Tamil land.`,
      t`Later saints across India sang to god in their own languages, such as Kannada, Marathi, Hindi and Bengali.`,
      t`Some worshipped a god with form; others, such as Kabir and Guru Nanak, a god without form.`,
      t`**Sufis** were Muslim mystics who sought to come close to God through love, devotion and a master's guidance.`,
      t`Sufi masters taught their disciples in hospices called **khanqahs**, and orders such as the Chishtis spread across India.`,
    ],
    figure: F.bhaktiMap,
    formal: [
      {
        title: "The Alvars and Nayanars",
        points: [
          t`From the sixth century, the **Alvars**, devotees of Vishnu, travelled the Tamil land singing hymns in Tamil.`,
          t`The **Nayanars**, devotees of Shiva, did the same.`,
          t`They came from many castes, from Brahmanas to artisans and cultivators, and even castes treated as untouchable.`,
          t`By the tenth century the Alvars' hymns were gathered in the **Nalayira Divyaprabandham**, the Four Thousand Sacred Compositions.`,
          t`Women saints included **Andal**, an Alvar, and **Karaikkal Ammaiyar**, a Nayanar.`,
          t`Some of their hymns were hostile to the Buddhists and Jainas, their rivals for royal support.`,
        ],
      },
      {
        title: "Shankara and Ramanuja",
        points: [
          t`**Shankara**, born in Kerala in the eighth century, taught **advaita**: the soul and the supreme God are one.`,
          t`He saw the world as illusion, **maya**, and taught renunciation and the path of knowledge.`,
          t`Tradition credits him with founding monasteries, or **mathas**, such as the one at Sringeri.`,
          t`**Ramanuja**, born in Tamil Nadu in the eleventh century, was deeply influenced by the Alvars.`,
          t`He taught that intense devotion to Vishnu was the best way to salvation.`,
          t`His **vishishtadvaita**, or qualified oneness, held that the soul stays distinct even when united with God.`,
        ],
      },
      {
        title: "The Virashaivas of Karnataka",
        points: [
          t`In the twelfth century **Basavanna**, a Brahmana and a minister at a king's court, led a movement in Karnataka.`,
          t`His followers were the **Virashaivas**, heroes of Shiva, also called **Lingayats**.`,
          t`They worshipped Shiva as a **linga**; men wore a small linga in a silver case on the left shoulder.`,
          t`Their verses, the **vachanas**, were composed in Kannada.`,
          t`They challenged caste and the idea of pollution, and questioned the theory of rebirth.`,
          t`They encouraged post-puberty marriage and the remarriage of widows, which the Dharmashastras disapproved of.`,
        ],
      },
      {
        title: "The saints of Maharashtra",
        points: [
          t`From the thirteenth to the seventeenth century, saint-poets of Maharashtra sang in Marathi.`,
          t`Among them were **Jnaneshwar** (Dnyaneshwar), **Namdev**, **Eknath** and **Tukaram**.`,
          t`Their devotion centred on **Vitthala**, a form of Vishnu, and his temple at **Pandharpur**.`,
          t`Their followers, who walk to Pandharpur on pilgrimage, form the **Varkari** tradition.`,
          t`They rejected ritual, outward show of piety and differences based on birth.`,
        ],
      },
      {
        title: "Nirguna and saguna bhakti",
        points: [
          t`**Saguna** bhakti worships a god with form and attributes, such as Shiva, or Vishnu and his avatars.`,
          t`**Nirguna** bhakti worships a god without form or attributes.`,
          t`Bhakti held both streams: Kabir and Guru Nanak were nirguna, while Tulsidas, Surdas and Mirabai were saguna.`,
          t`**Surdas** sang of Krishna; **Tulsidas** wrote the **Ramcharitmanas**, on Rama, in Awadhi.`,
          t`Kabir's verses also call God Rama, but by it he meant a God without form, not the avatar.`,
        ],
      },
      {
        title: "Kabir",
        points: [
          t`Kabir was brought up in a family of Muslim weavers, **julahas**, in or near Benares (Varanasi).`,
          t`He ridiculed the outward worship of both Hinduism and Islam, the power of priests and the caste system.`,
          t`Many of his verses are short two-line poems called **dohas**.`,
          t`The **Bijak** holds his verses as kept by the Kabirpanth in Varanasi and elsewhere in Uttar Pradesh.`,
          t`The **Kabir Granthavali** is linked with the Dadupanth in Rajasthan, and many verses are in the Adi Granth.`,
        ],
      },
      {
        title: "Guru Nanak",
        points: [
          t`Guru Nanak was born in 1469 at Talwandi, now Nankana Sahib, in Pakistan.`,
          t`He travelled widely, then set up a centre at **Kartarpur**, on the river Ravi.`,
          t`There his followers, whatever their caste, creed or sex, ate together in a common kitchen, the **langar**.`,
          t`He taught the worship of one God without form, and rejected sacrifices, ritual baths and image worship.`,
          t`He summed up his teaching as **nam**, **dan** and **isnan**: right worship, the welfare of others and pure conduct.`,
        ],
      },
      {
        title: "The Adi Granth",
        points: [
          t`In 1604 **Guru Arjan**, the fifth Guru, compiled the **Adi Granth**.`,
          t`It holds Guru Nanak's hymns, those of the Gurus after him, and verses of saints such as Kabir, Raidas and Baba Farid.`,
          t`Guru Gobind Singh added the hymns of his father, Guru Tegh Bahadur.`,
          t`The scripture then came to be called the **Guru Granth Sahib**.`,
        ],
      },
      {
        title: "Mirabai, Chaitanya and Shankaradeva",
        points: [
          t`**Mirabai**, a Rajput princess of the fifteenth or sixteenth century, was married into the royal family of Mewar.`,
          t`She was a devotee of Krishna; some traditions hold that her guru was **Raidas**, a leather worker.`,
          t`**Chaitanya**, a sixteenth-century saint of Bengal, spread devotion to Krishna through **kirtans**, devotional singing.`,
          t`In Assam, from the late fifteenth century, **Shankaradeva** taught devotion to Vishnu.`,
          t`His teaching, called **Bhagavati dharma**, stressed singing the god's name, **naam kirtan**.`,
          t`He encouraged **satras**, or monasteries, and **namghars**, or prayer halls.`,
        ],
      },
      {
        title: "Sufi masters and disciples",
        points: [
          t`A **khanqah** was a hospice where a Sufi master lived, taught and received visitors.`,
          t`The master was called a **shaikh**, **pir** or **murshid**; his disciples were **murids**.`,
          t`A **silsila**, literally a chain, linked a master to his disciples; it also means a Sufi order.`,
          t`Sufis who obeyed the sharia, Islamic law, were called **ba-sharia**; those who ignored it, **be-sharia**.`,
          t`**Sama**, mystical music and song, was used by some orders, above all the Chishtis, to draw near to God.`,
        ],
      },
      {
        title: "Dargahs and ziyarat",
        points: [
          t`When a master died, his tomb-shrine, the **dargah** (Persian for court), became a centre of devotion.`,
          t`A pilgrimage to a Sufi saint's tomb is called **ziyarat**.`,
          t`Pilgrims came to seek the saint's spiritual grace, **barakat**.`,
          t`Each year the saint's death anniversary, his **urs**, is marked at the dargah.`,
        ],
      },
      {
        title: "The Chishtis and Suhrawardis",
        points: [
          t`The **Chishti** silsila, named after the town of Chisht in Afghanistan, became one of India's most influential orders.`,
          t`The dargah of **Khwaja Muinuddin Chishti** at **Ajmer** drew pilgrims; Akbar visited it many times.`,
          t`**Shaikh Nizamuddin Auliya** kept his khanqah at **Delhi**; the poet **Amir Khusrau** was his disciple.`,
          t`**Shaikh Salim Chishti** lived at Sikri, where Akbar later built Fatehpur Sikri.`,
          t`In India, the **Suhrawardi** silsila's great centre was Multan, under **Shaikh Bahauddin Zakariya**.`,
        ],
      },
    ],
    worked: {
      prompt: t`Three devotional songs reach a collector: a Kannada vachana saying the devotee's body is Shiva's temple; a Tamil hymn from the Nalayira Divyaprabandham; and a Marathi song sung on the road to Pandharpur. Which tradition, region and god does each belong to?`,
      steps: [
        t`A vachana in Kannada belongs to the Virashaivas of Karnataka, Basavanna's followers; their god was Shiva.`,
        t`The Nalayira Divyaprabandham gathers the Tamil hymns of the Alvars, devotees of Vishnu.`,
        t`A song on the road to Pandharpur belongs to the Varkari tradition of Maharashtra, devoted to Vitthala.`,
        t`Each region sang bhakti in its own language, to its own form of god.`,
      ],
      answer: t`The vachana is Virashaiva (Karnataka, Shiva); the hymn is the Alvars' (the Tamil land, Vishnu); the song is Varkari (Maharashtra, Vitthala).`,
    },
    visualSpec: t`A map of India with a slider from the sixth to the seventeenth century: bhakti saints light up region by region, from the Tamil land to Karnataka, Maharashtra, the north, Bengal and Assam, beside Chishti dargahs at Ajmer and Delhi.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Swaps the Alvars and the Nayanars, or mixes up which god a bhakti group worshipped.",
      remediation: "The Alvars were devotees of Vishnu and the Nayanars of Shiva; Andal was an Alvar. The Virashaivas of Karnataka worshipped Shiva in the form of a linga.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M2",
      mistake: "Swaps the teachings of Shankara and Ramanuja.",
      remediation: "Shankara taught advaita: the soul and the supreme God are one. Ramanuja taught vishishtadvaita, qualified oneness: the soul stays distinct even when united with God.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Thinks the bhakti saints upheld caste and the Dharmashastras' rules.",
      remediation: "The Virashaivas challenged caste and encouraged the remarriage of widows, which the Dharmashastras disapproved of. At Guru Nanak's Kartarpur, followers of every caste ate together in the langar.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Swaps the meanings of nirguna and saguna.",
      remediation: "Saguna bhakti worships a god with form, such as Rama or Krishna; Tulsidas followed it. Nirguna bhakti worships a god without form; Kabir followed it.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Puts Kabir or Guru Nanak among the saguna saints, because their verses name God as Rama or Hari.",
      remediation: "Kabir and Guru Nanak worshipped one God without form: the nirguna path. When Kabir calls God Rama, he means this formless God, not the avatar.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M6",
      mistake: "Thinks all bhakti saints rejected gods with form, as Kabir did.",
      remediation: "Bhakti had two streams. Kabir and Guru Nanak were nirguna, but Tulsidas, Surdas and Mirabai worshipped Rama or Krishna in human form: the saguna path.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Puts a saint or his centre in the wrong region.",
      remediation: "The Nayanars sang in the Tamil land, Basavanna taught in Karnataka, and the Varkaris gathered at Pandharpur in Maharashtra. Chaitanya taught in Bengal and Shankaradeva, with his namghars, in Assam; Guru Nanak's centre was Kartarpur, and Muinuddin Chishti's dargah is at Ajmer.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Swaps pir and murid, the Sufi master and his disciple.",
      remediation: "The pir, or shaikh, was the Sufi master; his disciples were murids. Amir Khusrau was a disciple of Nizamuddin Auliya.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M9",
      mistake: "Mixes up the khanqah and the dargah.",
      remediation: "A khanqah was the hospice where a living master taught. A dargah is the shrine over a saint's tomb, the goal of ziyarat.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Mixes up the Chishti and Suhrawardi silsilas.",
      remediation: "Muinuddin Chishti, Nizamuddin Auliya and Salim Chishti were Chishtis. Shaikh Bahauddin Zakariya of Multan was a Suhrawardi.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2021 Apr c6319e5c" },
      stem: t`Which one of the following pairs of a Sufi term and its meaning is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "sufi_terms" } },
      options: [
        { key: "A", text: t`Ziyarat : a pilgrimage to the tomb of a Sufi saint`, correct: true, value: "ziyarat_pilgrimage" },
        { key: "B", text: t`Pir : a disciple who learns from a Sufi master`, correct: false, misconceptionId: "C08-M8", value: "pir_disciple" },
        { key: "C", text: t`Khanqah : the shrine built over a Sufi saint's grave`, correct: false, misconceptionId: "C08-M9", value: "khanqah_tomb" },
        { key: "D", text: t`Suhrawardi : the silsila of Nizamuddin Auliya of Delhi`, correct: false, misconceptionId: "C08-M10", value: "suhrawardi_nizamuddin" },
      ],
      solution: {
        steps: [
          t`Ziyarat is a pilgrimage to the tomb of a Sufi saint: this pair is right.`,
          t`The pir was the master and the murid his disciple; a khanqah housed a living master, while the tomb-shrine is a dargah.`,
          t`Nizamuddin Auliya was a Chishti, not a Suhrawardi.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2017 Sep d62d5bb4" },
      stem: t`Which one of the following statements about the Chishti silsila is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "chishti" } },
      options: [
        { key: "A", text: t`Shaikh Bahauddin Zakariya of Multan was one of its leading saints.`, correct: false, misconceptionId: "C08-M10", value: "zakariya_chishti" },
        { key: "B", text: t`The poet Amir Khusrau was the pir who guided Nizamuddin Auliya.`, correct: false, misconceptionId: "C08-M8", value: "khusrau_pir" },
        { key: "C", text: t`Khwaja Muinuddin Chishti's dargah, which Akbar visited, is at Delhi.`, correct: false, misconceptionId: "C08-M7", value: "muinuddin_delhi" },
        { key: "D", text: t`Its saints used sama, mystical music and song, to draw near to God.`, correct: true, value: "chishti_sama" },
      ],
      solution: {
        steps: [
          t`The Chishtis, such as Nizamuddin Auliya, valued sama: this is right.`,
          t`Shaikh Bahauddin Zakariya of Multan was a Suhrawardi.`,
          t`Amir Khusrau was Nizamuddin's disciple, not his pir; Muinuddin Chishti's dargah is at Ajmer.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2023 Sep b630a477" },
      stem: t`Consider the following statements: (1) Kabir followed the nirguna path of bhakti. (2) Tulsidas followed the saguna path of bhakti. Which of the statements given above is/are correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "paths" } },
      options: [
        { key: "A", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C08-M4", value: "neither_true" },
        { key: "B", text: t`2 only`, correct: false, misconceptionId: "C08-M5", value: "two_only" },
        { key: "C", text: t`1 only`, correct: false, misconceptionId: "C08-M6", value: "one_only" },
        { key: "D", text: t`Both 1 and 2`, correct: true, value: "both_true" },
      ],
      solution: {
        steps: [
          t`Kabir worshipped a God without form: the nirguna path. Statement 1 is right.`,
          t`Tulsidas worshipped Rama in human form: the saguna path. Statement 2 is right.`,
          t`So both statements are correct.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2018 Sep f1a0a69e" },
      stem: t`Which one of the following pairs is correctly matched?`,
      verify: { kind: "value", inputs: {  }, params: { q: "teachers" } },
      options: [
        { key: "A", text: t`Chaitanya : the namghars, or prayer halls, of Assam`, correct: false, misconceptionId: "C08-M7", value: "chaitanya_namghar" },
        { key: "B", text: t`Andal : a woman Nayanar saint, devoted to Shiva`, correct: false, misconceptionId: "C08-M1", value: "andal_nayanar" },
        { key: "C", text: t`Ramanuja : vishishtadvaita, or qualified oneness`, correct: true, value: "ramanuja_vishishtadvaita" },
        { key: "D", text: t`Shankara : the soul stays distinct even when united with God`, correct: false, misconceptionId: "C08-M2", value: "shankara_distinct_soul" },
      ],
      solution: {
        steps: [
          t`Ramanuja taught vishishtadvaita, qualified oneness: this pair is right.`,
          t`That the soul stays distinct from God is Ramanuja's idea; Shankara taught advaita, the oneness of soul and God.`,
          t`Namghars belong to Shankaradeva in Assam, not Chaitanya of Bengal; Andal was an Alvar, devoted to Vishnu.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/medieval-india/2019 Sep 3563a277" },
      stem: t`Which one of the following statements about the Virashaivas (Lingayats) of Karnataka is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "virashaiva" } },
      options: [
        { key: "A", text: t`Their leader, Basavanna, was one of the Tamil Nayanar saints.`, correct: false, misconceptionId: "C08-M7", value: "basavanna_nayanar" },
        { key: "B", text: t`They challenged caste and questioned the theory of rebirth.`, correct: true, value: "caste_rebirth" },
        { key: "C", text: t`They followed the Dharmashastras and forbade widows to remarry.`, correct: false, misconceptionId: "C08-M3", value: "dharmashastra_widows" },
        { key: "D", text: t`They worshipped Vishnu, wearing his image in a case on the shoulder.`, correct: false, misconceptionId: "C08-M1", value: "vishnu_shoulder" },
      ],
      solution: {
        steps: [
          t`The Virashaivas challenged caste and questioned the theory of rebirth: this is right.`,
          t`They encouraged the remarriage of widows, which the Dharmashastras disapproved of.`,
          t`They worshipped Shiva, wearing a linga on the shoulder; Basavanna taught in Karnataka, and the Nayanars were Tamil.`,
        ],
      },
    },
    {
      id: "C08-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about Guru Nanak is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "nanak" } },
      options: [
        { key: "A", text: t`He followed saguna bhakti, worshipping God in a human form.`, correct: false, misconceptionId: "C08-M5", value: "nanak_saguna" },
        { key: "B", text: t`He set up his centre at Pandharpur, by the temple of Vitthala.`, correct: false, misconceptionId: "C08-M7", value: "nanak_pandharpur" },
        { key: "C", text: t`Guru Arjan compiled his hymns, with Kabir's, in the Adi Granth.`, correct: true, value: "adi_granth_arjan" },
        { key: "D", text: t`He kept caste rules, so his followers ate apart by caste at Kartarpur.`, correct: false, misconceptionId: "C08-M3", value: "caste_meals" },
      ],
      solution: {
        steps: [
          t`In 1604 Guru Arjan compiled Guru Nanak's hymns, with Kabir's and others', in the Adi Granth: this is right.`,
          t`Guru Nanak worshipped one God without form, and his followers of every caste ate together in the langar.`,
          t`His centre was Kartarpur, on the Ravi; Pandharpur was the centre of the Varkari saints.`,
        ],
      },
    },
  ],
};
