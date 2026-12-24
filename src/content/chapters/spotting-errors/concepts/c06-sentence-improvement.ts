import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c06: Concept = {
  id: "C06",
  status: "approved",
  hook: {
    prompt: t`An NDA paper (2017) gave: They kept the idea **secretly**. The options were *secretive*, *secret*, *secretively* and No improvement. Which is right?`,
    reveal: t`*Secret*. *Kept* here needs a word that describes the idea, an adjective, as in *keep it safe*. Predict that one change before you look: *secretly* becomes *secret*. *Secretive* means fond of hiding things, and *secretively* is still an adverb.`,
  },
  explanation: {
    intuition: [
      t`In **sentence improvement**, part of a sentence is in bold, and you choose a better version of that part.`,
      t`Three options rewrite the part; the fourth, No improvement, keeps it as it is.`,
      t`First find what is wrong with the part, before you read the options.`,
      t`Then say your own fix, and look for the option that makes it.`,
      t`Read the whole sentence with your choice: it must be correct and still mean the same.`,
      t`If the part is already right, choose No improvement, however smart another option sounds.`,
    ],
    formal: [
      {
        title: "NDA's format",
        points: [
          t`The paper prints a sentence with one part in bold or underlined.`,
          t`Options (a), (b) and (c) are three replacements for that part; (d) is No improvement.`,
          t`Only the marked part may change; take the rest of the sentence as correct.`,
          t`The right option makes the sentence correct and keeps what it was meant to say.`,
          t`A wrong answer costs marks, so test every option before you mark one.`,
        ],
      },
      {
        title: "Step 1: find the fault",
        points: [
          t`Read the whole sentence first, then run the error checklist on the marked part.`,
          t`Check the part against the words around it: a time word, a subject, a word that needs a partner.`,
          t`Name the rule the part breaks, such as tense, idiom, preposition or word order.`,
          t`*He ought not to tell me your secret, but he did*: *but he did* shows the telling is past.`,
          t`For a past act that was wrong, *ought not to* takes *have* and the past participle: *ought not to have told*.`,
        ],
      },
      {
        title: "Step 2: predict the fix",
        points: [
          t`Before you read the options, say your own correct version of the part.`,
          t`The fix is usually small: change only the word that breaks the rule.`,
          t`*I look it after in the dictionary*: *look after* means care for, so predict *look it up*.`,
          t`Now look for your fix among the options; it is often there word for word.`,
          t`If it is not there, look for an option that fixes the same fault another way.`,
        ],
      },
      {
        title: "Step 3: test each option",
        points: [
          t`Put each option into the sentence and read the whole sentence aloud in your head.`,
          t`Reject an option that keeps the fault, even if it changes something else.`,
          t`Reject an option that fixes the fault but adds a new error.`,
          t`Reject an option that is correct English but changes the meaning.`,
          t`Correct is not enough: *she has gone to Delhi* (she is there) and *she has been to Delhi* (and come back) differ.`,
          t`The option left after these tests is the answer.`,
        ],
      },
      {
        title: "When to choose No improvement",
        points: [
          t`Choose No improvement only when the marked part passes every check.`,
          t`Do not change a right part because an option sounds more formal or longer.`,
          t`*Between you and I* sounds grand but is wrong: after *between*, use *me*.`,
          t`A plain, short part is not wrong for that: *He got a lot of help* is correct.`,
          t`Ask what rule the part breaks; if you cannot name one, it is probably right.`,
        ],
      },
      {
        title: "Common fixes: tense and order",
        points: [
          t`An action in progress at a past moment takes the past continuous: *when I rang, she was cooking*.`,
          t`In the pattern *hardly* / *scarcely* … *when*, the partner is *when* (or *before*), not *than*; *no sooner* pairs with *than*.`,
          t`For a past event, the first action usually takes the past perfect: *Hardly had the bell rung when the boys ran out*.`,
          t`Put first in a sentence, *hardly*, *scarcely* and *no sooner* turn the order round: *had the bell rung*.`,
          t`A question inside a sentence takes statement order: *tell me where he lives*, not *where does he live*.`,
          t`In a reported question no *that* comes before *where*, *what* or *why*: *she asked why I was late*.`,
        ],
      },
      {
        title: "Common fixes: words",
        points: [
          t`Fixed partners: *prefer* one thing *to* another (with verbs, *prefer to walk rather than drive*), *not so much* one thing *as* another.`,
          t`Some verbs need a fixed preposition: *avail yourself of* a chance; *look a word up* in a dictionary.`,
          t`An idiom keeps its own words: *a blessing in disguise*, not *a blessing in hiding*.`,
          t`Cut a word that repeats the sense: *return back*, *repeat again*, *prefer … more*.`,
          t`*Lest* means *so that … not*, so it takes no second *not*: *lest he should fall*.`,
        ],
      },
    ],
    worked: {
      prompt: t`Improve the part in bold: When we saw him last, he **ran** to catch a bus. (a) has run (b) had run (c) was running (d) No improvement`,
      steps: [
        t`The sense: at the moment we saw him, he was in the middle of running for the bus.`,
        t`Fault: an action in progress at a past moment needs the past continuous, not the simple past.`,
        t`Predict the fix: *was running*. It is option (c).`,
        t`Test the others: *has run* clashes with the past time *when we saw him*; *had run* says the running was over before we saw him.`,
      ],
      answer: t`(c) was running: when we saw him last, he was running to catch a bus.`,
    },
    visualSpec: t`A sentence with its bold part as a slot: drag each option into the slot to read the whole sentence, with a tick or a cross and the rule it keeps or breaks.`,
  },
  misconceptions: [
    {
      id: "C06-M1",
      mistake: "Takes the longer or grander-sounding option as better English without checking it against the rules (revert back to, has a preference of).",
      remediation: "Sounding formal is not a fix. Name the rule an option repairs; a grand option can still break one, and a plain one can be right.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M2",
      mistake: "Picks an option that cures the first fault he notices and stops, though it keeps another fault in the part (hardly have we reached ... when it began).",
      remediation: "Read the whole sentence with each option. An option that keeps any fault is wrong, even if it fixes one.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M3",
      mistake: "Chooses No improvement because the meaning is clear, missing the word that breaks a rule.",
      remediation: "A clear meaning is not enough. Run the checklist on the marked part, and keep it only when every check passes.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C06-M4",
      mistake: "Picks an option that is correct English but says something different from what the sentence meant (where he had gone, unless you get wet).",
      remediation: "An improvement fixes the error and keeps the meaning. If an option changes the time or the sense, reject it.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M5",
      mistake: "Gives a fixed pattern the wrong partner word: not so much ... but also (from not only ... but also), prefer ... than, hardly ... than, no sooner ... when.",
      remediation: "These partners are fixed: prefer one thing to another; not so much one thing as another; hardly or scarcely ... when; no sooner ... than.",
      fallback: { kind: "ext", topic: "idioms and fixed phrases" },
    },
    {
      id: "C06-M6",
      mistake: "Keeps question word order in a question inside a sentence (asked where was he going).",
      remediation: "A reported or embedded question takes statement order: subject before verb. He asked where I was going; tell me where he lives.",
      fallback: { kind: "ext", topic: "reported questions" },
    },
    {
      id: "C06-M7",
      mistake: "Adds or keeps a word whose sense another word already carries (return back, go back again, as much for after so much, prefer ... more than, lest ... not).",
      remediation: "Cut the repeated sense: return means go back, prefer means like more, and lest already means so that ... not.",
      fallback: { kind: "none" },
    },
    {
      id: "C06-M8",
      mistake: "Keeps the normal subject-verb order after hardly, scarcely or no sooner at the start of a sentence (hardly we had reached).",
      remediation: "When hardly, scarcely or no sooner opens the sentence, the helping verb comes before the subject: hardly had we reached.",
      fallback: { kind: "ext", topic: "inversion after negative adverbs" },
    },
    {
      id: "C06-M9",
      mistake: "Treats a reported question like a quoted one: puts that before the question word and keeps the question order (asked that where was he going).",
      remediation: "A reported question joins with its own question word, with no that: asked where he was going; asked why I was late.",
      fallback: { kind: "ext", topic: "reported questions" },
    },
  ],
  items: [
    {
      id: "C06-Q1",
      source: { kind: "authored" },
      stem: t`Choose the option that improves the part in bold. If it needs no change, choose No improvement. **Hardly we have reached** the camp when it began to rain.`,
      verify: { kind: "value", inputs: {  }, params: { q: "hardly" } },
      options: [
        { key: "A", text: t`Hardly we had reached`, correct: false, misconceptionId: "C06-M8", value: "hardly_we_had" },
        { key: "B", text: t`Hardly had we reached`, correct: true, value: "hardly_had_we" },
        { key: "C", text: t`Hardly have we reached`, correct: false, misconceptionId: "C06-M2", value: "hardly_have_we" },
        { key: "D", text: t`No improvement`, correct: false, misconceptionId: "C06-M3", value: "no_improvement" },
      ],
      solution: {
        steps: [
          t`Fault: *hardly* opens the sentence, so the helping verb must come before the subject.`,
          t`Tense: *began* is past, so the first action takes the past perfect, not the present perfect.`,
          t`*Hardly had we reached* fixes both. *Hardly have we reached* keeps the wrong tense; *hardly we had reached* keeps the wrong order.`,
        ],
      },
    },
    {
      id: "C06-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/2017 Apr 2d9d25ba" },
      stem: t`Choose the option that improves the part in bold. If it needs no change, choose No improvement. I disliked him not so much for his meanness **but for** his dishonesty.`,
      verify: { kind: "value", inputs: {  }, params: { q: "notsomuch" } },
      options: [
        { key: "A", text: t`but also for`, correct: false, misconceptionId: "C06-M5", value: "but_also_for" },
        { key: "B", text: t`as much for`, correct: false, misconceptionId: "C06-M7", value: "as_much_for" },
        { key: "C", text: t`as for`, correct: true, value: "as_for" },
        { key: "D", text: t`No improvement`, correct: false, misconceptionId: "C06-M3", value: "no_improvement" },
      ],
      solution: {
        steps: [
          t`Fault: *not so much* pairs with *as*, not with *but*.`,
          t`Predict: *as for*, which is there: not so much for his meanness as for his dishonesty.`,
          t`*But also for* borrows the partner of *not only*, and *as much for* repeats *much*.`,
        ],
      },
    },
    {
      id: "C06-Q3",
      source: { kind: "authored" },
      stem: t`Choose the option that improves the part in bold. If it needs no change, choose No improvement. The sentry asked the stranger **where was he going** at that hour.`,
      verify: { kind: "value", inputs: {  }, params: { q: "where" } },
      options: [
        { key: "A", text: t`where he was going`, correct: true, value: "where_he_was" },
        { key: "B", text: t`where he had gone`, correct: false, misconceptionId: "C06-M4", value: "where_he_had_gone" },
        { key: "C", text: t`that where was he going`, correct: false, misconceptionId: "C06-M9", value: "that_where" },
        { key: "D", text: t`No improvement`, correct: false, misconceptionId: "C06-M6", value: "no_improvement" },
      ],
      solution: {
        steps: [
          t`Fault: a question reported after *asked* takes statement order, subject before verb.`,
          t`Predict: *where he was going*. *That where was he going* adds *that* and keeps the question order.`,
          t`*Where he had gone* is correct English but changes the question: it asks about a trip already made, not where he was heading then.`,
        ],
      },
    },
    {
      id: "C06-Q4",
      source: { kind: "authored" },
      stem: t`Choose the option that improves the part in bold. If it needs no change, choose No improvement. After the drill, the cadets were told to **return back to** the barracks by six.`,
      verify: { kind: "value", inputs: {  }, params: { q: "return" } },
      options: [
        { key: "A", text: t`revert back to`, correct: false, misconceptionId: "C06-M1", value: "revert_back" },
        { key: "B", text: t`go back again to`, correct: false, misconceptionId: "C06-M7", value: "go_back_again" },
        { key: "C", text: t`return to`, correct: true, value: "return_to" },
        { key: "D", text: t`No improvement`, correct: false, misconceptionId: "C06-M3", value: "no_improvement" },
      ],
      solution: {
        steps: [
          t`Fault: *return* already means go back, so *back* repeats it.`,
          t`Predict: *return to*, which is there: told to return to the barracks by six.`,
          t`*Go back again* says it twice, since *back* already means *again* here; *revert back* is grander but still repeats *back*, and *revert* means go back to an old state, not to a place.`,
        ],
      },
    },
    {
      id: "C06-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/practice 613540ca" },
      stem: t`Choose the option that improves the part in bold. If it needs no change, choose No improvement. Do take an umbrella with you **lest you do not get wet**.`,
      verify: { kind: "value", inputs: {  }, params: { q: "lest" } },
      options: [
        { key: "A", text: t`unless you get wet`, correct: false, misconceptionId: "C06-M4", value: "unless_get" },
        { key: "B", text: t`lest you should get wet`, correct: true, value: "lest_should" },
        { key: "C", text: t`lest you should not get wet`, correct: false, misconceptionId: "C06-M7", value: "lest_should_not" },
        { key: "D", text: t`No improvement`, correct: false, misconceptionId: "C06-M3", value: "no_improvement" },
      ],
      solution: {
        steps: [
          t`Fault: *lest* means *so that ... not*, so a second *not* turns the sense round.`,
          t`*Lest* takes *should*, or the plain verb: *lest you should get wet*.`,
          t`*Lest you should not get wet* keeps the extra *not*; *unless you get wet* changes the meaning.`,
        ],
      },
    },
    {
      id: "C06-Q6",
      source: { kind: "authored" },
      stem: t`Choose the option that improves the part in bold. If it needs no change, choose No improvement. At breakfast, Arjun **prefers tea to coffee**.`,
      verify: { kind: "value", inputs: {  }, params: { q: "prefer" } },
      options: [
        { key: "A", text: t`prefers tea than coffee`, correct: false, misconceptionId: "C06-M5", value: "than_coffee" },
        { key: "B", text: t`has a preference of tea over coffee`, correct: false, misconceptionId: "C06-M1", value: "preference_of" },
        { key: "C", text: t`prefers tea more than coffee`, correct: false, misconceptionId: "C06-M7", value: "more_than" },
        { key: "D", text: t`No improvement`, correct: true, value: "no_improvement" },
      ],
      solution: {
        steps: [
          t`*Prefer* takes *to* before the thing not chosen: *prefers tea to coffee* passes the check.`,
          t`*Than* is the wrong partner; *more than* repeats the sense of *prefer*.`,
          t`*Has a preference of* is longer but wrong: one has a preference *for* something. No improvement.`,
        ],
      },
    },
  ],
};
