import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`The proposal faced strong opposition from several experts; ____, the committee approved it unanimously. One student fills the blank with **consequently**, another with **nonetheless**. Who is right?`,
    reveal: t`**Nonetheless.** Strong opposition would be expected to stop the approval, yet the committee approved it: the second idea goes against the first. **Consequently** would say the opposition caused the approval. Name the relation first, and the word follows.`,
  },
  explanation: {
    intuition: [
      t`A **conjunction** joins words or **clauses** (word groups with their own subject and verb): and, but, because.`,
      t`A **connector** links one sentence or idea to the next: however, moreover, therefore.`,
      t`Each one signals how two ideas relate: addition, contrast, cause and result, condition, purpose or time.`,
      t`After 'It rained all day', a result takes so or therefore: the match was cancelled.`,
      t`A contrast takes but or however instead: the match went on.`,
      t`So name the relation between the two ideas first; then choose the word.`,
    ],
    formal: [
      {
        title: "Addition and contrast",
        points: [
          t`**Addition** words add a point of the same kind: and, also, moreover, besides, furthermore, what is more.`,
          t`Example: Asha sings well; **moreover**, she writes her own songs.`,
          t`**Contrast** words set one idea against the other: but, yet, however, whereas, on the other hand.`,
          t`**Concession** is a contrast against what we expect: although, though, nevertheless, nonetheless, even so.`,
          t`Example: The road was flooded; **nevertheless**, the bus arrived on time.`,
          t`**Whereas** sets two facts side by side: Asha likes tea, whereas her brother likes coffee.`,
        ],
      },
      {
        title: "Cause, result and condition",
        points: [
          t`**Cause** words introduce the reason: because, since, as.`,
          t`**Result** words introduce what follows from it: so, therefore, hence, consequently, as a result.`,
          t`Check the direction: because goes before the cause, therefore before the result.`,
          t`He stayed at home **because** he was ill = He was ill; **therefore**, he stayed at home.`,
          t`**Condition** words set a condition: if, unless, provided that.`,
          t`**Unless** usually means 'if not', and **provided that** means 'only if': Unless you hurry, you will be late.`,
        ],
      },
      {
        title: "Time and summing up",
        points: [
          t`**Time** words order events: when, while, before, after, until, as soon as.`,
          t`**As soon as** means 'at the moment that': As soon as the bell rang, the children ran out.`,
          t`**Meanwhile** means 'during that time', for a second thing happening alongside the first.`,
          t`**Summing-up** words close or restate what was said: in short, in conclusion, to sum up, in other words.`,
          t`They do not add a fresh point; for that, use moreover, besides or what is more.`,
        ],
      },
      {
        title: "A clause or a noun phrase",
        points: [
          t`A **noun phrase** is a noun with its words: the rain, his illness.`,
          t`Although, though, because and unless take a clause: **Although it rained**, we played (or a short one: although tired, he went on).`,
          t`Despite, in spite of and because of take a noun phrase or an -ing form: **Despite the rain** (or **feeling ill**), we played.`,
          t`So 'although the rain' and 'because his illness' are wrong; so are 'despite it rained' and 'despite of the rain'.`,
          t`Besides the rain means 'in addition to the rain': it adds, it does not contrast.`,
        ],
      },
      {
        title: "Paired conjunctions",
        points: [
          t`**Correlatives** are pairs that work together, one part before each of the two linked parts, both in the same form.`,
          t`**not only ... but also**: Meena is not only a dancer but also a painter.`,
          t`**either ... or** gives a choice of two; **neither ... nor** rules out both.`,
          t`**both ... and** joins two, and **whether ... or** gives two possibilities: Both Kabir and Sana came.`,
          t`Put each half just before its part: he plays not only cricket but also football, not 'he not only plays cricket but also football'.`,
          t`Each first word has a fixed partner: not neither ... or, not either ... nor, not both ... as well as.`,
        ],
      },
      {
        title: "No sooner, hardly and lest",
        points: [
          t`**No sooner ... than** says one event came just after another: No sooner had I sat down than the phone rang.`,
          t`**Hardly ... when** and **scarcely ... when** say the same: Hardly had I sat down when the phone rang.`,
          t`So no sooner takes than; hardly and scarcely take when (or before), not than or then.`,
          t`When they open a sentence, the helping verb comes before the subject: no sooner **had I**, not no sooner I had.`,
          t`**Lest** means 'so that ... not' and takes should or the plain verb: Walk carefully lest you should slip.`,
          t`Lest already holds the 'not': 'lest you should not slip' says the opposite of what is meant.`,
        ],
      },
      {
        title: "One link is enough",
        points: [
          t`Although, because and unless already join two clauses, so they take no extra but or so.`,
          t`Although and though already join: Although it was late, we went on, not 'Although it was late, but we went on'.`,
          t`Because already joins: Because it rained, we stayed in, not 'Because it rained, so we stayed in'.`,
          t`Unless already means 'if not': Unless you call, I will not come, not 'Unless you do not call'.`,
          t`Wren and Martin also allows though ... yet for emphasis; the plain form, without yet, is correct everywhere.`,
        ],
      },
    ],
    worked: {
      prompt: t`Fill both blanks: Hardly had the guests sat down ____ the lights went out. The hosts lit candles ____ anyone should trip in the dark.`,
      steps: [
        t`First blank: one event came just after another, and the sentence opens with hardly.`,
        t`Hardly takes when as its partner, so the first blank is **when** (not than).`,
        t`Second blank: the candles were lit so that no one should trip; that is purpose with a 'not'.`,
        t`'So that ... not' is **lest**, and lest already holds the 'not', so 'should trip' stays as it is.`,
      ],
      answer: t`Hardly had the guests sat down **when** the lights went out. The hosts lit candles **lest** anyone should trip in the dark.`,
    },
    figure: {
      alt: "One idea, 'It rained all day', at the top, with two arrows. The left arrow, marked result, leads to 'Match cancelled', with so and therefore under it. The right arrow, marked contrast, leads to 'Match went on', with but and however under it.",
      axes: "none",
      view: { x: [0, 10], y: [1.6, 6] },
      elements: [
        { kind: "box", at: [5, 5.3], w: 4.4, h: 0.7, label: "It rained all day." },
        { kind: "vector", from: [4.1, 4.9], to: [2.8, 3.6], step: 4 },
        { kind: "label", at: [3.25, 4.3], label: "result", labelAt: "w", tone: "muted", step: 4 },
        { kind: "box", at: [2.4, 3.2], w: 4, h: 0.7, label: "Match cancelled.", step: 4 },
        { kind: "label", at: [2.4, 2.7], label: "so, therefore", labelAt: "s", tone: "muted", step: 4 },
        { kind: "vector", from: [5.9, 4.9], to: [7.2, 3.6], step: 5 },
        { kind: "label", at: [6.75, 4.3], label: "contrast", labelAt: "e", tone: "muted", step: 5 },
        { kind: "box", at: [7.6, 3.2], w: 4, h: 0.7, label: "Match went on.", step: 5 },
        { kind: "label", at: [7.6, 2.7], label: "but, however", labelAt: "s", tone: "muted", step: 5 },
      ],
    },
    visualSpec: t`Two idea cards with a gap between them: the student drags a relation tag (addition, contrast, cause, condition, time) into the gap and sees which connectors fit.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Reaches for a cause-and-result word (therefore, as a result, because, because of) whenever one idea comes after another, without checking that the first really causes the second.",
      remediation: "A cause or result word claims that one idea makes the other happen. Check that link first; if the second idea adds to the first, goes against it or is a condition, choose a word for that relation.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M2",
      mistake: "Treats an addition word (moreover, besides) as a general link for any next point, even one that goes against the first.",
      remediation: "Moreover and besides add a point of the same kind. When the second idea goes against what the first leads us to expect, the relation is contrast: nevertheless, however, despite.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M3",
      mistake: "Reaches for a contrast word (however, although) whenever the second idea is new, even when it agrees with the first, follows from it or is a condition.",
      remediation: "However and although set one idea against another. When the second idea adds to the first or follows from it, use an addition or a cause-and-result word.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M4",
      mistake: "Uses a summing-up word (in short, in conclusion) to bring in a fresh point.",
      remediation: "In short and in conclusion close or restate what was said. To bring in a fresh point, use moreover, besides or what is more; for an unexpected turn, use nevertheless.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M5",
      mistake: "Gets the direction of cause and result backwards: puts because before the result instead of the cause.",
      remediation: "Because goes before the cause, the reason: he fell asleep because he had not slept. Therefore and so go before the result.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Uses two joining words for one link: although ... but, because ... so.",
      remediation: "Although and because already join the two clauses, so drop but or so: Although it was late, we went on working.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M7",
      mistake: "Mixes the partners of no sooner and hardly: no sooner ... when, hardly ... than.",
      remediation: "No sooner takes than; hardly and scarcely take when: No sooner had we sat down than the film began.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M8",
      mistake: "Mixes the partners of correlatives: neither ... or, either ... nor.",
      remediation: "Each correlative has a fixed partner: either ... or, neither ... nor, not only ... but also, both ... and.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Adds not after unless or lest, which already carry the 'not'.",
      remediation: "Unless means 'if not' and lest means 'so that ... not', so they take no second not: Unless you leave now, you will miss the train.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Puts although or because straight before a noun phrase, where despite or because of is needed.",
      remediation: "Although and because are followed by a clause with its own verb. Before a noun phrase such as 'the heavy rain', use despite, in spite of or because of.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2025 Sep f8df9e47" },
      stem: t`Choose the connector that best fills the blank: The difference is that I have been fortunate to find a career that I love and, ____, I am getting paid reasonably for it.`,
      verify: { kind: "value", inputs: {  }, params: { q: "career" } },
      options: [
        { key: "A", text: t`therefore`, correct: false, misconceptionId: "C07-M1", value: "therefore" },
        { key: "B", text: t`in conclusion`, correct: false, misconceptionId: "C07-M4", value: "in_conclusion" },
        { key: "C", text: t`what is more`, correct: true, value: "what_is_more" },
        { key: "D", text: t`however`, correct: false, misconceptionId: "C07-M3", value: "however" },
      ],
      solution: {
        steps: [
          t`Name the relation: getting paid well is one more good thing, added to having a career one loves.`,
          t`That is addition, so the blank needs **what is more**.`,
          t`However would set the ideas against each other, therefore would make one cause the other, and in conclusion would close the point.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/practice f316095b" },
      stem: t`Choose the connector that best fills the blank: The athlete suffered a minor injury. ____, she completed the race.`,
      verify: { kind: "value", inputs: {  }, params: { q: "athlete" } },
      options: [
        { key: "A", text: t`As a result`, correct: false, misconceptionId: "C07-M1", value: "as_a_result" },
        { key: "B", text: t`Moreover`, correct: false, misconceptionId: "C07-M2", value: "moreover" },
        { key: "C", text: t`In short`, correct: false, misconceptionId: "C07-M4", value: "in_short" },
        { key: "D", text: t`Nevertheless`, correct: true, value: "nevertheless" },
      ],
      solution: {
        steps: [
          t`Name the relation: an injury would be expected to stop her, yet she finished the race.`,
          t`That is a contrast against expectation, a concession, so the blank needs **Nevertheless**.`,
          t`As a result would make the injury the cause of finishing; moreover and in short do not mark a contrast.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "authored" },
      stem: t`Which sentence correctly joins these two? (1) Ravi had not slept for two nights. (2) He fell asleep in the lecture.`,
      verify: { kind: "value", inputs: {  }, params: { q: "ravi" } },
      options: [
        { key: "A", text: t`Because Ravi had not slept for two nights, so he fell asleep in the lecture.`, correct: false, misconceptionId: "C07-M6", value: "because_so" },
        { key: "B", text: t`Ravi fell asleep in the lecture because he had not slept for two nights.`, correct: true, value: "fell_because_not_slept" },
        { key: "C", text: t`Ravi had not slept for two nights because he fell asleep in the lecture.`, correct: false, misconceptionId: "C07-M5", value: "not_slept_because_fell" },
        { key: "D", text: t`Ravi fell asleep in the lecture although he had not slept for two nights.`, correct: false, misconceptionId: "C07-M3", value: "fell_although_not_slept" },
      ],
      solution: {
        steps: [
          t`Name the relation: missing sleep is the cause, falling asleep in the lecture is the result.`,
          t`Because goes before the cause: Ravi fell asleep in the lecture **because** he had not slept for two nights.`,
          t`Although would make it a contrast, and because ... so uses two joining words for one link.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "pairs" } },
      options: [
        { key: "A", text: t`Meera is not only clever but also hard-working.`, correct: true, value: "not_only_but_also" },
        { key: "B", text: t`Neither the captain or the coach was at the ground.`, correct: false, misconceptionId: "C07-M8", value: "neither_or" },
        { key: "C", text: t`No sooner had we sat down when the film began.`, correct: false, misconceptionId: "C07-M7", value: "no_sooner_when" },
        { key: "D", text: t`Although it was late, but we went on working.`, correct: false, misconceptionId: "C07-M6", value: "although_but" },
      ],
      solution: {
        steps: [
          t`Not only ... but also is a correct pair: Meera is not only clever but also hard-working.`,
          t`Neither pairs with nor, not or; no sooner pairs with than, not when.`,
          t`Although already joins the clauses, so 'but' must go.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "authored" },
      stem: t`Which sentence means: if you do not leave now, you will miss the train?`,
      verify: { kind: "value", inputs: {  }, params: { q: "train" } },
      options: [
        { key: "A", text: t`Unless you do not leave now, you will miss the train.`, correct: false, misconceptionId: "C07-M9", value: "unless_not_leave" },
        { key: "B", text: t`Although you leave now, you will miss the train.`, correct: false, misconceptionId: "C07-M3", value: "although_leave" },
        { key: "C", text: t`Because you leave now, you will miss the train.`, correct: false, misconceptionId: "C07-M1", value: "because_leave" },
        { key: "D", text: t`Unless you leave now, you will miss the train.`, correct: true, value: "unless_leave" },
      ],
      solution: {
        steps: [
          t`Name the relation: a condition with a 'not' in it: if you do not leave now.`,
          t`Unless means 'if not': **Unless you leave now, you will miss the train.**`,
          t`Unless ... not doubles the not, although makes it a contrast, and because makes leaving the cause of missing the train.`,
        ],
      },
    },
    {
      id: "C07-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2026 Sep b70e273f" },
      stem: t`Choose the word that best fills the blank: ____ the heavy rain, the match continued as scheduled.`,
      verify: { kind: "value", inputs: {  }, params: { q: "rain" } },
      options: [
        { key: "A", text: t`Despite`, correct: true, value: "despite" },
        { key: "B", text: t`Although`, correct: false, misconceptionId: "C07-M10", value: "although" },
        { key: "C", text: t`Because of`, correct: false, misconceptionId: "C07-M1", value: "because_of" },
        { key: "D", text: t`Besides`, correct: false, misconceptionId: "C07-M2", value: "besides" },
      ],
      solution: {
        steps: [
          t`Name the relation: heavy rain would be expected to stop the match, yet it went on: a contrast.`,
          t`The blank is followed by a noun phrase, 'the heavy rain', with no verb, so the word must be **Despite**.`,
          t`Although needs a clause (although it rained heavily); because of makes the rain the cause; besides adds instead of contrasting.`,
        ],
      },
    },
  ],
};
