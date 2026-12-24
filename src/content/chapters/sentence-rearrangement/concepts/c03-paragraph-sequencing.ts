import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`NDA 2025 gave S1: Al-Biruni was born in 973, in Khwarizm in present-day Uzbekistan. S6: He arrived in Ghazni as a hostage, but gradually developed a liking for the city. P: In 1017, when Sultan Mahmud invaded Khwarizm, he took several scholars back to his capital, Ghazni; Al-Biruni was one among them. Q: He was well versed in several languages: Syriac, Arabic, Persian, Hebrew and Sanskrit. R: Khwarizm was an important centre of learning, and Al-Biruni received the best education available at the time. S: However, he did not know Greek, although he was familiar with the works of Plato and other Greek philosophers. The options were Q S R P, R Q S P, P Q S R and R P S Q. Can you pick one without ordering all four first?`,
    reveal: t`Start from S6: he arrives in Ghazni, so the sentence before it must take him there, P. Only Q S R P and R Q S P end in P. R carries on from S1's Khwarizm and gives the education behind Q's languages, so R opens: R Q S P.`,
  },
  explanation: {
    intuition: [
      t`In NDA's paragraph items, S1 and S6 are given; only the four middle sentences, P, Q, R and S, are jumbled.`,
      t`So read S1 and S6 first: S1 shows where the idea starts, and S6 where it must end.`,
      t`The **opener**, the first of the four, carries straight on from S1.`,
      t`The **closer**, the last of the four, leads straight into S6.`,
      t`A **pair** is two sentences that must sit together, such as a noun and an *it* that no other sentence could fit.`,
      t`Then strike every option that breaks one of these clues; usually only one is left.`,
    ],
    figure: {
      alt: "A column of six boxes. S1, given first, at the top and S6, given last, at the bottom. Below S1 the opener, which carries on from S1. In the middle two boxes, a pair that sits together. Above S6 the closer, which leads into S6.",
      axes: "none",
      view: { x: [0, 10], y: [0.1, 7.1] },
      elements: [
        { kind: "box", at: [5, 6.5], w: 8.4, h: 0.8, label: "S1: given first", tone: "muted", step: 1 },
        { kind: "box", at: [5, 0.7], w: 8.4, h: 0.8, label: "S6: given last", tone: "muted", step: 1 },
        { kind: "box", at: [5, 5.35], w: 8.4, h: 0.8, label: "opener: carries on from S1", tone: "good", step: 3 },
        { kind: "box", at: [5, 1.85], w: 8.4, h: 0.8, label: "closer: leads into S6", tone: "good", step: 4 },
        { kind: "box", at: [5, 4.15], w: 8.4, h: 0.8, label: "pair: first a noun …", step: 5 },
        { kind: "box", at: [5, 3.05], w: 8.4, h: 0.8, label: "… then the word that points to it", step: 5 },
      ],
    },
    formal: [
      {
        title: "Find the opener",
        points: [
          t`The opener must follow S1 with no gap: it explains, answers or carries on what S1 says.`,
          t`It may point back to S1: *Its creation* follows *The South African Constitution was inaugurated in December 1996*.`,
          t`It may begin with *so*, *this* or *it*, because S1 comes before it and can hold what that word needs.`,
          t`A sentence whose clue needs something S1 does not give cannot open: *Others derive it* needs a first view.`,
          t`Sharing a word with S1 is not enough: the opener has to carry S1's idea one step on.`,
          t`If two sentences could open, check what each needs: the one that leans on the other comes second.`,
        ],
      },
      {
        title: "Find the closer",
        points: [
          t`The closer is the last of the four: S6 must follow it without a jump.`,
          t`If S6 begins with *it*, *they* or *these*, the closer usually names that thing or those people, or is the last word on that topic.`,
          t`If S6 adds (*also*, *another*), the closer gives one of the same kind, often the last of a list.`,
          t`If S6 begins *since then*, the closer tells the event it counts from.`,
          t`So *Others came by bus* comes just before an S6 such as *A few also walked*.`,
          t`S6 often names the closer for you: read its first few words before anything else.`,
        ],
      },
      {
        title: "Find the pairs",
        points: [
          t`A pair is two sentences that must sit side by side, in a fixed order.`,
          t`A noun and a pointing word only it can fit: *mined from greater depths*, then *This will increase the cost of mining*.`,
          t`A first and a second: *some scholars* before *others*, *first* before *then*.`,
          t`A claim, then the sentence that turns against it (*however*) or gives its case (*for example*).`,
          t`Pairs can join into chains: a crisis (P), a budget *responding to the crisis* (S), its measures (Q), then *Apart from these measures* (R).`,
          t`One sure pair fixes two places at once, and often rules out two or three options.`,
        ],
      },
      {
        title: "Time order and summing up",
        points: [
          t`A story or a history usually runs in time order: founding, rise, fall, memory.`,
          t`Check every date and stage word (*founded*, *heyday*, *later*) against the others, not one at a time.`,
          t`A problem is usually told before its solution, and a plan before the work it leads to.`,
          t`A summing-up word (*thus*, *hence*, *this is why*) closes only the part it sums up.`,
          t`So it may sit in the middle: *Thus the first battle was won* comes before the second battle.`,
          t`The closer is whichever sentence S6 needs, not the one that sounds most final.`,
        ],
      },
      {
        title: "Use the options to eliminate",
        points: [
          t`Start with your surest clue and strike every option that breaks it.`,
          t`Test the options left with a second clue: the opener, the closer or a pair.`,
          t`Two options often share the same opener; a pair or the closer decides between them.`,
          t`Don't take an option because one pair in it is right: check every link in it.`,
          t`Read the last option left from S1 to S6: it should run as one train of thought.`,
          t`If no option is left, recheck your surest clue: a pointing word may have been misread.`,
        ],
      },
    ],
    worked: {
      prompt: t`S1: Last monsoon, a landslide blocked the only road to Ravi's hill village. S6: The following morning, the first truck in a week drove into the village. P: They cleared the road in a single night. Q: Within days, the village shop ran out of rice and kerosene. R: The next day, soldiers came from the camp with a bulldozer. S: With the shop empty, the headman walked ten kilometres to an army camp to ask for help. Which order is right: Q S P R, S R Q P, Q R S P or Q S R P?`,
      steps: [
        t`Read S6: a truck gets through, so the sentence before it must open the road. P, *They cleared the road*, is the closer: Q S P R is out.`,
        t`S's *the shop empty* needs Q's shop that ran out, so Q comes before S: S R Q P is out.`,
        t`R's *The next day … from the camp* needs S's visit to the camp just before it: Q R S P is out.`,
        t`Read Q S R P through: the shop runs out, the headman asks for help, the soldiers come, and *They* clear the road.`,
      ],
      answer: t`Q S R P`,
      figure: {
        alt: "Four option boxes: Q S P R, S R Q P, Q R S P and Q S R P. One by one the first three are marked out: P must close; Q must come before S; S must come right before R. The last, Q S R P, is marked as reading through.",
        axes: "none",
        view: { x: [0, 10], y: [0.1, 4.3] },
        elements: [
          { kind: "box", at: [1.5, 3.7], w: 2.6, h: 0.7, label: "Q S P R" },
          { kind: "box", at: [1.5, 2.7], w: 2.6, h: 0.7, label: "S R Q P" },
          { kind: "box", at: [1.5, 1.7], w: 2.6, h: 0.7, label: "Q R S P" },
          { kind: "box", at: [1.5, 0.7], w: 2.6, h: 0.7, label: "Q S R P" },
          { kind: "label", at: [3.1, 3.7], label: "out: P must close", labelAt: "e", tone: "bad", step: 1 },
          { kind: "label", at: [3.1, 2.7], label: "out: Q must come before S", labelAt: "e", tone: "bad", step: 2 },
          { kind: "label", at: [3.1, 1.7], label: "out: S must come right before R", labelAt: "e", tone: "bad", step: 3 },
          { kind: "label", at: [3.1, 0.7], label: "reads through", labelAt: "e", tone: "good", step: 4 },
        ],
      },
    },
    visualSpec: t`A sequencer: S1 and S6 sit fixed at the top and bottom; the student drags P, Q, R and S into the four slots, and each option whose order breaks a placed clue greys out.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Thinks the first of P, Q, R and S cannot begin with a connector or pointing word (so, this, it, they), forgetting that S1 comes before it, so opens with a sentence that has none.",
      remediation: "S1 is the passage's first sentence. The first of P, Q, R and S may begin with so, this or it when S1 holds what that word needs.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M2",
      mistake: "Ends the four with a sentence that does not lead into S6, so S6's it, they, also or since then has nothing just before it to point back to.",
      remediation: "Read S6 first. Whatever its it, they, also or since then needs must be in the sentence just before it.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M3",
      mistake: "Puts another sentence between two that must sit together: some scholars and others, a noun and the they or it that stands for it.",
      remediation: "Some sentences come in pairs: some and others, or a noun and a pointing word that only it can fit. Keep each such pair side by side.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M4",
      mistake: "Reverses a pair: puts the sentence that leans back (dug it, others, thus) before the sentence it leans on.",
      remediation: "The sentence with the pointing word or connector comes second: first the pond, then dug it; first some, then others.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M5",
      mistake: "Puts right after S1 a sentence that repeats one of its words (road, city), though nothing in it carries S1's idea on.",
      remediation: "Sharing a word is not a link. The opener carries on from S1: it explains, answers or continues what S1 says.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M6",
      mistake: "Places events out of the order they happened: a later stage before an earlier one, or a problem after its solution.",
      remediation: "A story or a history usually runs in time order. Check each date and stage word (founded, heyday, 1565, after breakfast) against the others.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C03-M7",
      mistake: "Thinks a summing-up sentence (thus, hence, this is why) must be the last of the four, right before S6.",
      remediation: "A summing-up word closes only the part it sums up, so it may sit in the middle. The closer is whichever sentence S6 needs.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/sentence-rearrangement/2025 Apr 502edaa0" },
      stem: t`S1 and S6 are the first and last sentences of a passage. Put P, Q, R and S in the right order between them.

S1: India, at present, has one of the largest road networks in the world.

S6: It passes through Howrah, Delhi and Amritsar and terminates in Kabul (Afghanistan).

P: The importance of roads has been recognised in India since the ancient times.

Q: The Grand Trunk Road was built by Sher Shah Suri across the Indo-Gangetic plain, from Chittagong (Bangladesh) to Peshawar (Pakistan).

R: Kings such as Ashoka and Chandragupta built roads for easy transportation of goods and people.

S: Construction of roads continued as an important activity in the late medieval period.`,
      verify: { kind: "value", inputs: {  }, params: { q: "roads" } },
      options: [
        { key: "A", text: t`Q P R S`, correct: false, misconceptionId: "C03-M5", value: "qprs" },
        { key: "B", text: t`P R Q S`, correct: false, misconceptionId: "C03-M2", value: "prqs" },
        { key: "C", text: t`P R S Q`, correct: true, value: "prsq" },
        { key: "D", text: t`P S R Q`, correct: false, misconceptionId: "C03-M6", value: "psrq" },
      ],
      solution: {
        steps: [
          t`S6's *It passes through Howrah … Kabul* needs a road named just before it: the Grand Trunk Road, in Q. So Q is the closer. (Accounts of where Sher Shah's road ended differ; it was later extended, and S6 describes the road as it runs today.)`,
          t`P carries on from S1: India's roads today, then their importance since ancient times. R gives that claim its ancient case, Ashoka and Chandragupta.`,
          t`S's *continued* in the late medieval period follows R's ancient roads, and Sher Shah's road in Q is its case. The order is P R S Q.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/sentence-rearrangement/2025 Sep 783aae14" },
      stem: t`S1 and S6 are the first and last sentences of a passage. Put P, Q, R and S in the right order between them.

S1: Sufism is an English word coined in the nineteenth century.

S6: It may also have been suffa, the platform outside a place of Islamic worship.

P: Historians have understood this term in several ways.

Q: According to some scholars, it is derived from suf, meaning wool.

R: Others derive it from safa, meaning purity.

S: The word used for Sufism in Islamic texts is tasawwuf.`,
      verify: { kind: "value", inputs: {  }, params: { q: "sufism" } },
      options: [
        { key: "A", text: t`S P Q R`, correct: true, value: "spqr" },
        { key: "B", text: t`S Q P R`, correct: false, misconceptionId: "C03-M3", value: "sqpr" },
        { key: "C", text: t`P Q R S`, correct: false, misconceptionId: "C03-M2", value: "pqrs" },
        { key: "D", text: t`S P R Q`, correct: false, misconceptionId: "C03-M4", value: "sprq" },
      ],
      solution: {
        steps: [
          t`*Some scholars* (Q) and *Others* (R) are a pair, in that order. S6's *may also have been* adds a third root, so R is the closer.`,
          t`P's *several ways* is followed at once by the ways, so P comes right before Q.`,
          t`S fits nowhere else: after P it would cut *several ways* off from the ways, and after R it would cut R off from S6. So S opens, and *this term* in P is tasawwuf. The order is S P Q R.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/sentence-rearrangement/2025 Sep 40743926" },
      stem: t`S1 and S6 are the first and last sentences of a passage. Put P, Q, R and S in the right order between them.

S1: Vijayanagara, or city of victory, was the name of both a city and an empire.

S6: They remembered it as Hampi, a name derived from that of the local mother goddess, Pampadevi.

P: In its heyday it stretched from the river Krishna in the north to the extreme south of the peninsula.

Q: Although it fell into ruin in the seventeenth–eighteenth centuries, it continued to live in the memories of the people who inhabited the Krishna–Tungabhadra doab.

R: In 1565 the city was sacked and subsequently deserted.

S: The empire was founded in the fourteenth century.`,
      verify: { kind: "value", inputs: {  }, params: { q: "vijayanagara" } },
      options: [
        { key: "A", text: t`R Q S P`, correct: false, misconceptionId: "C03-M5", value: "rqsp" },
        { key: "B", text: t`P S Q R`, correct: false, misconceptionId: "C03-M2", value: "psqr" },
        { key: "C", text: t`S R P Q`, correct: false, misconceptionId: "C03-M6", value: "srpq" },
        { key: "D", text: t`S P R Q`, correct: true, value: "sprq" },
      ],
      solution: {
        steps: [
          t`S6's *They remembered it* needs people named just before it: *the people who inhabited the doab*, in Q. So Q is the closer.`,
          t`The rest runs in time order: founded in the fourteenth century (S), its heyday (P), then sacked in 1565 (R).`,
          t`*The empire* in S carries on from S1's empire. The order is S P R Q.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`S1 and S6 are the first and last sentences of a passage. Put P, Q, R and S in the right order between them.

S1: Meena's village in Rajasthan had no well of its own.

S6: The long walk ended, and the village girls had time for school at last.

P: Every morning, its women and girls walked six kilometres to fetch water from the next village.

Q: One summer, Meena persuaded the panchayat to dig a pond to catch the rain.

R: When the monsoon came, it filled to the brim.

S: The villagers dug it themselves over two months.`,
      verify: { kind: "value", inputs: {  }, params: { q: "pond" } },
      options: [
        { key: "A", text: t`Q S R P`, correct: false, misconceptionId: "C03-M6", value: "qsrp" },
        { key: "B", text: t`P Q S R`, correct: true, value: "pqsr" },
        { key: "C", text: t`P S Q R`, correct: false, misconceptionId: "C03-M4", value: "psqr" },
        { key: "D", text: t`Q P S R`, correct: false, misconceptionId: "C03-M3", value: "qpsr" },
      ],
      solution: {
        steps: [
          t`P's *its women* points back to the village of S1, and their long walk is the problem. A problem comes before its solution, so P opens.`,
          t`Q brings the plan, a pond. S's *dug it* needs the pond named first, so Q comes right before S.`,
          t`The pond fills only after it is dug, so R follows S and leads into S6: the walk ends. The order is P Q S R.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`S1 and S6 are the first and last sentences of a passage. Put P, Q, R and S in the right order between them.

S1: Floods in July washed away the only bridge to Sonpur village.

S6: Since then, the children have walked to school, rain or shine.

P: On days of heavy rain, the boat could not cross, and they missed school.

Q: They put up a steel bridge in just ten days.

R: So the village children had to cross the river by boat to reach school.

S: The district sent army engineers to build a new bridge.`,
      verify: { kind: "value", inputs: {  }, params: { q: "bridge" } },
      options: [
        { key: "A", text: t`S Q R P`, correct: false, misconceptionId: "C03-M1", value: "sqrp" },
        { key: "B", text: t`R S P Q`, correct: false, misconceptionId: "C03-M3", value: "rspq" },
        { key: "C", text: t`R P S Q`, correct: true, value: "rpsq" },
        { key: "D", text: t`R S Q P`, correct: false, misconceptionId: "C03-M2", value: "rsqp" },
      ],
      solution: {
        steps: [
          t`R's *So* gives the result of the lost bridge in S1. It can open, because S1 comes before it and holds its cause.`,
          t`P's *the boat* and *they* need R's boat and children, so P follows R.`,
          t`Q's *They put up a steel bridge* needs the engineers of S, so S comes right before Q, and S6's *Since then* counts from the new bridge. The order is R P S Q.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`S1 and S6 are the first and last sentences of a passage. Put P, Q, R and S in the right order between them.

S1: Cadet Arjun's day at the academy begins at five in the morning.

S6: After dinner come two hours of study, and the lights go out at ten.

P: After breakfast, classes in science and the humanities fill the morning.

Q: The first hour goes to physical training on the parade ground.

R: Thus, by lunch, he has worked both body and mind.

S: The afternoon brings games, riding or swimming.`,
      verify: { kind: "value", inputs: {  }, params: { q: "cadet" } },
      options: [
        { key: "A", text: t`Q P R S`, correct: true, value: "qprs" },
        { key: "B", text: t`Q P S R`, correct: false, misconceptionId: "C03-M7", value: "qpsr" },
        { key: "C", text: t`S Q P R`, correct: false, misconceptionId: "C03-M6", value: "sqpr" },
        { key: "D", text: t`Q R P S`, correct: false, misconceptionId: "C03-M4", value: "qrps" },
      ],
      solution: {
        steps: [
          t`Q's *The first hour* is the first hour of the day that S1 starts at five, and P's *After breakfast* follows it.`,
          t`R's *Thus, by lunch* sums up the morning, the training and the classes, so it comes right after P and before the afternoon.`,
          t`S's afternoon leads into S6's evening. The order is Q P R S.`,
        ],
      },
    },
  ],
};
