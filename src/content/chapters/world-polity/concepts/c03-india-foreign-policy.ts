import type { Concept } from "../../../types.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`In 1954 India and China agreed on mutual non-aggression: not to attack each other. In 1962 they fought a war. So were those principles simply dropped?`,
    reveal: t`No. The 1954 agreement lapsed in June 1962 and the war broke its spirit, but its five principles, Panchsheel, lived on. The Bandung conference of 1955 took them into its own principles, and India kept them in its foreign policy.`,
  },
  explanation: {
    intuition: [
      t`A country's **foreign policy** is how it deals with other countries: its aims and the rules it follows.`,
      t`Since 1947 India's aims have been peace, the freedom to decide for itself, and its own economic development.`,
      t`Under Nehru, India set out **Panchsheel**, five principles for living in peace with other states.`,
      t`In the **Cold War**, the long rivalry of the US and the Soviet Union, India joined neither side's bloc: this is **non-alignment**.`,
      t`Later India tested nuclear devices, and adopted a policy of not being the first to use nuclear weapons.`,
      t`Since 1991 India has also looked east, building ties with South-East Asia.`,
    ],
    figure: F.foreignPolicyYears,
    formal: [
      {
        title: "Article 51 and the UN",
        figure: F.article51,
        points: [
          t`Article 51 asks the State to promote international peace and security.`,
          t`It asks for just and honourable relations between nations, and respect for international law and treaty obligations.`,
          t`It also asks the State to encourage settling international disputes by **arbitration**: a decision by a neutral third party.`,
          t`Article 51 is a **Directive Principle** (Part IV): it guides the government, but no court can enforce it.`,
          t`India was a founding member of the United Nations in 1945, and uses it as a forum for these aims.`,
        ],
      },
      {
        title: "Panchsheel, 1954",
        figure: F.panchsheel,
        points: [
          t`**Panchsheel** means five principles: rules for peaceful relations between states.`,
          t`They were first formally set out in an agreement that India and China signed on 29 April 1954.`,
          t`That agreement was on trade and travel between India and the Tibet region of China.`,
          t`Principles 1 and 2: mutual respect for each other's territorial integrity and sovereignty, and mutual non-aggression.`,
          t`Principles 3 to 5: mutual non-interference in internal affairs, equality and mutual benefit, and peaceful coexistence.`,
          t`**Non-aggression** means not attacking each other; it is not **collective security**, a pledge to defend any member attacked.`,
        ],
      },
      {
        title: "The Cold War and non-alignment",
        figure: F.coldWarBlocs,
        points: [
          t`After the Second World War, the **Cold War** split much of the world into two blocs.`,
          t`The US led one bloc and the Soviet Union the other, each with military alliances such as NATO and the Warsaw Pact.`,
          t`**Non-alignment** meant India joined neither bloc and kept the freedom to judge each issue on its merits.`,
          t`Non-alignment is not **neutrality**: India took clear stands, for example against colonial rule.`,
        ],
      },
      {
        title: "Bandung and the NAM",
        figure: F.bandungNam,
        points: [
          t`In 1955 Asian and African states met at **Bandung**, in Indonesia: the Afro-Asian conference.`,
          t`Bandung's ten principles took in the five principles of Panchsheel.`,
          t`The **Non-Aligned Movement** (NAM) began at its first summit, at Belgrade in 1961.`,
          t`Its founders included Nehru (India), Tito (Yugoslavia), Nasser (Egypt), Sukarno (Indonesia) and Nkrumah (Ghana).`,
          t`NAM is a movement of states outside the blocs, not a third military bloc.`,
        ],
      },
      {
        title: "Wars and agreements",
        figure: F.warsAgreements,
        points: [
          t`In 1962 China and India fought a border war; it ended when China declared a ceasefire on its own.`,
          t`After the 1965 war, India and Pakistan signed the **Tashkent Agreement** (1966), with Soviet help.`,
          t`In August 1971 India signed a Treaty of Peace, Friendship and Cooperation with the Soviet Union.`,
          t`India said this treaty did not end its non-alignment.`,
          t`After the 1971 war, India and Pakistan signed the **Simla Agreement** (1972).`,
          t`At Simla they resolved to settle their differences peacefully, by **bilateral** talks (between the two alone) or other agreed means.`,
        ],
      },
      {
        title: "Nuclear policy",
        figure: F.nuclearPolicy,
        points: [
          t`India's first nuclear test, **Pokhran I** (1974), was called a peaceful nuclear explosion.`,
          t`After the **Pokhran II** tests (1998), India declared itself a state with nuclear weapons.`,
          t`**No first use**: India's doctrine says it will not be the first to use nuclear weapons.`,
          t`They are for retaliation after a nuclear attack; India also keeps the option of a nuclear reply to a major chemical or biological attack.`,
          t`India has not signed the **NPT** (Non-Proliferation Treaty, 1968), which India sees as unfair: it lets only five states keep nuclear weapons.`,
          t`Nor has India signed the **CTBT** (Comprehensive Nuclear-Test-Ban Treaty, 1996).`,
        ],
      },
      {
        title: "Neighbours and the East",
        figure: F.neighboursEast,
        points: [
          t`The **Gujral Doctrine** (1996 to 1997) is named after I. K. Gujral, foreign minister and then Prime Minister.`,
          t`Under it, India helps its smaller neighbours without asking for **reciprocity**: an equal favour in return.`,
          t`In 1991, under Prime Minister P. V. Narasimha Rao, India began its **Look East Policy**.`,
          t`It built trade and ties with South-East Asia, above all with **ASEAN** (the Association of Southeast Asian Nations).`,
          t`In 2014 it became the **Act East Policy**, wider in scope and reaching across the Asia-Pacific.`,
          t`Act East also aims to link India's North-East with South-East Asia.`,
        ],
      },
      {
        title: "Groupings India belongs to",
        figure: F.groupings,
        points: [
          t`**SAARC**, the South Asian Association for Regional Cooperation, was founded at Dhaka in 1985.`,
          t`SAARC's secretariat, its permanent office, is in Kathmandu.`,
          t`**BIMSTEC** joins states of the Bay of Bengal region; the Bangkok Declaration of 1997 set it up.`,
          t`**BRICS** began as BRIC: Brazil, Russia, India and China; South Africa joined in 2010, attending its first summit in 2011.`,
          t`The **Quad** is an informal dialogue of India, the US, Japan and Australia on the Indo-Pacific.`,
          t`The Quad is not a military alliance, and India is not part of any military bloc.`,
        ],
      },
    ],
    worked: {
      prompt: t`A student says: SAARC, BIMSTEC and BRICS are all groups of countries in India's own region. Check each grouping.`,
      steps: [
        t`SAARC, founded at Dhaka in 1985, is a group of South Asian states; its secretariat is in Kathmandu.`,
        t`BIMSTEC, set up by the Bangkok Declaration of 1997, joins states of the Bay of Bengal region.`,
        t`BRICS began as BRIC: Brazil, Russia, India and China; South Africa joined in 2010, attending its first summit in 2011.`,
        t`Brazil and South Africa are on other continents, so BRICS is not a regional group.`,
      ],
      answer: t`SAARC and BIMSTEC are groups of India's region; BRICS is a group of large emerging economies on several continents.`,
      figure: F.regionalGroups,
    },
    visualSpec: t`A timeline from 1947 to 2014: tapping each marker (Panchsheel, Bandung, NAM, the wars, the agreements, the nuclear tests, Look East, Act East) shows its year and one line.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Mixes up Panchsheel with non-alignment: takes keeping out of the blocs as a Panchsheel principle, or the 1961 Belgrade summit as its source.",
      remediation: "Panchsheel is five principles for relations between states, first set out by India and China in 1954. Non-alignment is India's stand of joining neither Cold War bloc; NAM began at Belgrade in 1961.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Thinks Panchsheel was first formally set out at the Bandung conference of 1955.",
      remediation: "Panchsheel was first formally set out in the India–China agreement of April 1954. The Bandung conference of 1955 took its five principles into its own ten.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks non-alignment means neutrality: taking no stand on world issues.",
      remediation: "Non-alignment means joining neither military bloc while judging each issue on its merits. India took clear stands, for example against colonial rule.",
      fallback: { kind: "ext", topic: "the Cold War and its blocs" },
    },
    {
      id: "C03-M4",
      mistake: "Reads India's peace and friendship policies as military pacts: non-aggression as collective security, NAM as a third bloc, Act East as an alliance.",
      remediation: "India kept out of military blocs. Non-aggression means not attacking each other, NAM is a movement and not a bloc, and Act East builds ties without an alliance.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Thinks India is bound by a nuclear non-proliferation pledge: in Panchsheel, or as a party to the NPT.",
      remediation: "Panchsheel says nothing about nuclear weapons. India has not signed the NPT or the CTBT, and it carried out nuclear tests in 1974 and 1998.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Reads no first use as a promise never to use nuclear weapons at all.",
      remediation: "No first use means India will not be the first to use nuclear weapons. It keeps them to strike back, for example after a nuclear attack.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M7",
      mistake: "Swaps the Tashkent and Simla agreements, which followed different wars with Pakistan.",
      remediation: "The Tashkent Agreement (1966) followed the 1965 war. The Simla Agreement (1972) followed the 1971 war and chose bilateral talks.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M8",
      mistake: "Places later policies in Nehru's time: Act East, the first nuclear test, or the treaty with the Soviet Union.",
      remediation: "Nehru died in 1964. The Indo-Soviet Treaty (1971) and Pokhran I (1974) came under Indira Gandhi; Look East began in 1991 and Act East in 2014.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M9",
      mistake: "Takes Act East as a policy mainly for India's South Asian neighbours.",
      remediation: "Act East looks to South-East Asia and the Asia-Pacific, with ASEAN at its core. Ties with South Asian neighbours are a separate concern, as in the Gujral Doctrine.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M10",
      mistake: "Thinks Panchsheel was the peace deal that ended the 1962 India–China war.",
      remediation: "Panchsheel came first, in the 1954 agreement. The 1962 war broke its spirit, and it ended with a ceasefire that China declared on its own.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/world-polity-democracy-and-international-relations/2026 Sep 1b205c2a" },
      stem: t`Which one of the following is one of the five principles of Panchsheel?`,
      verify: { kind: "value", inputs: {  }, params: { q: "principle" } },
      options: [
        { key: "A", text: t`Collective security: joint defence of any party attacked`, correct: false, misconceptionId: "C03-M4", value: "collective_security_p" },
        { key: "B", text: t`Nuclear non-proliferation by both the parties`, correct: false, misconceptionId: "C03-M5", value: "non_proliferation_p" },
        { key: "C", text: t`Mutual non-interference in each other's internal affairs`, correct: true, value: "non_interference" },
        { key: "D", text: t`Keeping out of the military blocs of the Cold War`, correct: false, misconceptionId: "C03-M1", value: "non_alignment_p" },
      ],
      solution: {
        steps: [
          t`Panchsheel's first two principles: mutual respect for territorial integrity and sovereignty, and mutual non-aggression.`,
          t`The other three: mutual non-interference in internal affairs, equality and mutual benefit, and peaceful coexistence.`,
          t`Collective security, keeping out of blocs and nuclear non-proliferation are not among the five.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/world-polity-democracy-and-international-relations/practice 3a93f76e" },
      stem: t`The five principles of Panchsheel were first formally set out in`,
      verify: { kind: "value", inputs: {  }, params: { q: "origin" } },
      options: [
        { key: "A", text: t`the 1955 Bandung conference of Asian and African states`, correct: false, misconceptionId: "C03-M2", value: "bandung_1955" },
        { key: "B", text: t`the ceasefire that ended the 1962 India–China war`, correct: false, misconceptionId: "C03-M10", value: "ceasefire_1962" },
        { key: "C", text: t`the 1954 India–China agreement on trade with Tibet`, correct: true, value: "india_china_1954" },
        { key: "D", text: t`the 1961 Belgrade summit that began the Non-Aligned Movement`, correct: false, misconceptionId: "C03-M1", value: "belgrade_1961" },
      ],
      solution: {
        steps: [
          t`Panchsheel was first set out in the India–China agreement of 29 April 1954, on trade with the Tibet region.`,
          t`The Bandung conference (1955) and NAM's Belgrade summit (1961) came later.`,
          t`The 1962 war ended with a ceasefire that China declared on its own.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`In the Cold War, as India practised it under Nehru, non-alignment meant`,
      verify: { kind: "value", inputs: {  }, params: { q: "nonalign" } },
      options: [
        { key: "A", text: t`the five principles of Panchsheel under another name`, correct: false, misconceptionId: "C03-M1", value: "panchsheel_renamed" },
        { key: "B", text: t`staying neutral and taking no stand on any world issue`, correct: false, misconceptionId: "C03-M3", value: "neutral_no_stand" },
        { key: "C", text: t`leading a third military bloc of newly independent states`, correct: false, misconceptionId: "C03-M4", value: "third_bloc" },
        { key: "D", text: t`joining neither bloc and judging each issue on its merits`, correct: true, value: "own_judgement" },
      ],
      solution: {
        steps: [
          t`Non-alignment meant joining neither Cold War bloc, and keeping the freedom to judge each issue on its merits.`,
          t`It was not neutrality: India took clear stands, for example against colonial rule.`,
          t`NAM was not a military bloc, and Panchsheel is a separate set of five principles.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/world-polity-democracy-and-international-relations/2017 Apr a4769a03" },
      stem: t`Which one of the following statements about India's Act East Policy is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "act_east" } },
      options: [
        { key: "A", text: t`Nehru began it in the 1950s, alongside non-alignment.`, correct: false, misconceptionId: "C03-M8", value: "nehru_began" },
        { key: "B", text: t`Its main aim is closer ties with India's South Asian neighbours.`, correct: false, misconceptionId: "C03-M9", value: "south_asia_aim" },
        { key: "C", text: t`It grew out of the Look East Policy, begun in 1991.`, correct: true, value: "from_look_east" },
        { key: "D", text: t`It is a military alliance with the states of East Asia.`, correct: false, misconceptionId: "C03-M4", value: "military_alliance_e" },
      ],
      solution: {
        steps: [
          t`The Look East Policy began in 1991, under Prime Minister P. V. Narasimha Rao.`,
          t`In 2014 it became the Act East Policy, looking to South-East Asia and the Asia-Pacific.`,
          t`It is not a military alliance, and ties with South Asian neighbours are a separate concern.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about India's nuclear policy is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "nuclear" } },
      options: [
        { key: "A", text: t`India has signed neither the NPT nor the CTBT.`, correct: true, value: "neither_npt_ctbt" },
        { key: "B", text: t`The NPT binds India, as a state without nuclear weapons.`, correct: false, misconceptionId: "C03-M5", value: "signed_npt" },
        { key: "C", text: t`Under no first use, India will never use nuclear weapons.`, correct: false, misconceptionId: "C03-M6", value: "never_use" },
        { key: "D", text: t`India first tested a nuclear device in Nehru's time.`, correct: false, misconceptionId: "C03-M8", value: "nehru_test" },
      ],
      solution: {
        steps: [
          t`India has not signed the NPT (1968) or the CTBT (1996).`,
          t`No first use means India will not use nuclear weapons first; it keeps them to strike back.`,
          t`India's first test, Pokhran I, came in 1974, about ten years after Nehru's death.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about India's agreements is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "agreements" } },
      options: [
        { key: "A", text: t`In the Simla Agreement (1972), India and Pakistan chose bilateral talks.`, correct: true, value: "simla_bilateral" },
        { key: "B", text: t`In the Tashkent Agreement (1972), India and Pakistan ended the 1971 war.`, correct: false, misconceptionId: "C03-M7", value: "tashkent_1972" },
        { key: "C", text: t`In 1955, Nehru signed India's Treaty of Friendship with the Soviet Union.`, correct: false, misconceptionId: "C03-M8", value: "soviet_treaty_nehru" },
        { key: "D", text: t`In the Panchsheel Agreement (1962), India and China ended their war.`, correct: false, misconceptionId: "C03-M10", value: "panchsheel_ended_war" },
      ],
      solution: {
        steps: [
          t`$$\begin{array}{l|l} \text{Agreement} & \text{Year} \\ \hline \text{Tashkent Agreement} & 1966 \\ \text{Indo-Soviet Treaty} & 1971 \\ \text{Simla Agreement} & 1972 \end{array}$$`,
          t`Tashkent followed the 1965 war; Simla followed the 1971 war, and chose bilateral talks.`,
          t`The Indo-Soviet Treaty was signed under Indira Gandhi, not Nehru.`,
          t`Panchsheel (1954) came before the 1962 war, which ended with a ceasefire China declared.`,
        ],
      },
    },
  ],
};
