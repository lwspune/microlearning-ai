import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`An NDA paper in 2021 gave: 'My brother is ____ punctual, but he is late today.' The options were normatively, primarily, normally and basically. All four can stand before 'punctual'. How do you choose?`,
    reveal: t`Look at the word **but**: it signals a contrast. Today he is late, so the first half must say what he usually is. The blank means 'as a rule': **normally**.`,
  },
  explanation: {
    intuition: [
      t`A one-blank sentence almost always carries a hint to the missing word.`,
      t`That hint is a **context clue**: words near the blank that point to its meaning.`,
      t`**Signal words** show which way a clue points: and, also and moreover carry the idea on; but and although turn it round.`,
      t`So read the whole sentence, find the clue, and guess a word of your own.`,
      t`Then pick the option nearest your guess, and test it in the sentence.`,
      t`Grammar helps too: the words round the blank show what kind of word fits.`,
    ],
    formal: [
      {
        title: "Four steps for one blank",
        points: [
          t`Step 1: read the whole sentence, past the blank, before you look at the options.`,
          t`Step 2: find the clue; it is often a signal word such as but, because or that is.`,
          t`Step 3: predict a plain word of your own for the blank, such as weak, usually or lazy.`,
          t`Step 4: choose the option closest to your word, then read the sentence again with it in.`,
          t`If two options still seem to fit, go back to the clue: in a well-made question only one agrees with it fully.`,
          t`Predicting first matters: it stops a clever-sounding option from pulling you off the clue.`,
        ],
      },
      {
        title: "Definition and example clues",
        points: [
          t`A **definition** or **restatement** clue says the blank's meaning again in other words.`,
          t`It often comes after that is, or, a colon, a semicolon or a dash.`,
          t`'He is a philatelist, that is, a stamp collector': the words after 'that is' define philatelist.`,
          t`An **example** clue gives instances of the blank, after such as, for example, like or including.`,
          t`'Citrus fruits, such as lemons, oranges and limes, are rich in vitamin C': the examples show what citrus means.`,
          t`Ask what the examples share: that shared thing is the blank.`,
        ],
      },
      {
        title: "Contrast clues",
        points: [
          t`A **contrast** clue shows that the blank goes against another part of the sentence.`,
          t`Its signals: but, yet, although, though, despite, however, unlike, whereas, and while when it means whereas.`,
          t`'Unlike the noisy city, the village was tranquil': tranquil (calm and quiet) is the opposite of noisy.`,
          t`'Although he is wealthy, he lives a frugal life': frugal (spending little) goes against what wealth leads you to expect.`,
          t`So predict the opposite of the clue word, or of what the other half leads you to expect.`,
        ],
      },
      {
        title: "Cause, effect and continuation",
        points: [
          t`A **cause and effect** clue links a reason and its result: predict the word that makes the result follow.`,
          t`Because and since (meaning because) come before the cause; so, therefore and as a result come before the effect.`,
          t`'The road was so ____ that two trucks skidded': the result, skidding, points to the cause: slippery.`,
          t`A **continuation** clue adds an idea that points the same way: and, also, moreover, besides, in addition.`,
          t`'The plan was costly; moreover, it was impractical': after moreover comes another fault, not a merit.`,
          t`So predict a word with the same direction as the idea before the signal.`,
        ],
      },
      {
        title: "The charge of the blank",
        points: [
          t`A word's **charge** is whether it sounds good (positive), bad (negative) or neither (neutral).`,
          t`Decide the blank's charge from the clue first: praise, blame, success or failure.`,
          t`'The actor won wide ____ for his fine performance': won and fine make it positive, so acclaim, not condemnation.`,
          t`Then cross out the options with the wrong charge; often two go at once.`,
          t`Check the strength too: a word with the right charge can still be too strong or too weak.`,
          t`'He was not furious, only a little ____': irritated fits, but enraged is far too strong.`,
        ],
      },
      {
        title: "Grammar narrows the options",
        points: [
          t`The words round the blank show its **part of speech**: 'a ____ dinner' usually needs an adjective, 'to ____ the truth' a verb.`,
          t`**a** or **an** goes by the next word's first sound, not its letter: an hour, an honest man.`,
          t`So a comes before a consonant sound, even when the word starts with a vowel letter: a university, a one-day match.`,
          t`A plural subject takes a plural verb: 'The cadets ____ every morning' takes run, not runs.`,
          t`An -ed adjective tells how a person feels (disappointed); an -ing one, what causes it (disappointing).`,
          t`An adverb such as normally describes a verb or an adjective, not a noun: 'is normally punctual'.`,
        ],
      },
      {
        title: "Three traps",
        points: [
          t`Trap 1: a word on the sentence's topic that does not say what the clue says.`,
          t`A crime can be heinous (very wicked), and a bad accident ghastly (horrible): heinous is said of wicked acts, not accidents.`,
          t`Trap 2: a word that is too strong or too weak for the clue: a slightly hard test is challenging, not impossible.`,
          t`Trap 3: a look-alike: elicit (draw out) and illicit (unlawful); defuse (calm a tense situation) and diffuse (spread out).`,
          t`The cure for all three: predict first, then test each option in the whole sentence.`,
        ],
      },
    ],
    worked: {
      prompt: t`Choose the word that fills the blank: 'Although the new recruit looked ____, he finished the 10 km run ahead of everyone.' The options are robust, frail, frill and frailty.`,
      steps: [
        t`Read the whole sentence: the clue comes after the blank, in 'finished … ahead of everyone'.`,
        t`'Although' signals a contrast: his looks went against his strong finish.`,
        t`Predict the opposite of strong: weak.`,
        t`Frail means weak and delicate, so it matches; test it: 'Although he looked frail, he finished ahead.' It reads true.`,
        t`Robust (strong) agrees instead of contrasting; frill (a decorative edge) only looks like frail; frailty is a noun, but after 'looked' the blank needs an adjective.`,
      ],
      answer: t`frail`,
      figure: {
        alt: "Five boxes in a column joined by downward arrows: clue: ahead of everyone; although: contrast; predict: weak; frail fits; robust, frill, frailty out.",
        axes: "none",
        view: { x: [0, 10], y: [0.3, 7.7] },
        elements: [
          { kind: "box", at: [5, 7.2], w: 8.6, h: 0.7, label: "clue: ahead of everyone", step: 1 },
          { kind: "vector", from: [5, 6.8], to: [5, 6.25], step: 2 },
          { kind: "box", at: [5, 5.8], w: 8.6, h: 0.7, label: "although: contrast", step: 2 },
          { kind: "vector", from: [5, 5.4], to: [5, 4.85], step: 3 },
          { kind: "box", at: [5, 4.4], w: 8.6, h: 0.7, label: "predict: weak", step: 3 },
          { kind: "vector", from: [5, 4], to: [5, 3.45], step: 4 },
          { kind: "box", at: [5, 3], w: 8.6, h: 0.7, label: "frail: fits", step: 4, tone: "good" },
          { kind: "vector", from: [5, 2.6], to: [5, 2.05], step: 5 },
          { kind: "box", at: [5, 1.6], w: 8.6, h: 0.7, label: "robust, frill, frailty: out", step: 5, tone: "bad" },
        ],
      },
    },
    figure: {
      alt: "Top: 'and, also, moreover' with two arrows pointing the same way, labelled same way. Bottom: 'but, although' with an arrow forward and then an arrow back, labelled turns round.",
      axes: "none",
      view: { x: [0, 10], y: [0.4, 4.4] },
      elements: [
        { kind: "label", at: [0.3, 3.6], label: "and, also, moreover", labelAt: "e", step: 3 },
        { kind: "vector", from: [4.2, 3.6], to: [6.1, 3.6], step: 3, tone: "good" },
        { kind: "vector", from: [6.3, 3.6], to: [8.2, 3.6], step: 3, tone: "good" },
        { kind: "label", at: [6.2, 3.3], label: "same way", labelAt: "s", step: 3 },
        { kind: "label", at: [0.3, 1.9], label: "but, although", labelAt: "e", step: 3 },
        { kind: "vector", from: [4.2, 1.9], to: [7.4, 1.9], step: 3, tone: "good" },
        { kind: "vector", from: [7.4, 1.5], to: [4.8, 1.5], step: 3, tone: "bad" },
        { kind: "label", at: [6.1, 1.2], label: "turns round", labelAt: "s", step: 3 },
      ],
    },
    visualSpec: t`A sentence with a blank and a highlighted signal word: tapping the signal shows an arrow that carries on or turns back, and the options slide in to be tested one by one.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Misreads the signal word's direction: treats a contrast (unlike, but, although) as agreement, so picks a word like the other half (loquacious after 'unlike his talkative sister'), or treats a continuation (moreover, and) as a turn, so picks the opposite (indolent after 'clever; moreover').",
      remediation: "Contrast signals (but, although, unlike) turn the idea round, so the blank opposes the other part; continuation signals (and, also, moreover) carry it on, so the blank points the same way.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Picks a word of the wrong charge: a positive word where the clue is negative (sensible for someone who trusts everyone, inspiring for a lecture that sent people to sleep) or a negative or plain one where the clue is praise (awful, austere, insolent after 'clever; moreover').",
      remediation: "Decide first whether the clue is praise or blame, then keep only the options with that charge: a lecture that sends people to sleep is dull, and a dinner that impressed every guest was grand.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Picks a word that belongs to the sentence's topic but does not say what the clue says: fallible (liable to err) for someone who trusts everyone, brief for a lecture that sent people to sleep, public for a dinner that impressed every guest.",
      remediation: "A word can suit the topic and still miss the clue. Ask what the clue says about the blank: trusting everyone means easily fooled, and falling asleep means the lecture was dull.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Ignores the degree the clue sets: picks a word that goes past it (mute, not speaking at all, for someone who rarely speaks) or falls short of it (adequate for a choice nobody could better).",
      remediation: "Match the degree as well as the sense: someone who rarely speaks still speaks sometimes, so is reticent, not mute (not speaking at all); 'no one could have done better' needs ideal, not merely adequate.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Picks a word that looks or sounds like the right one: credible (believable) for gullible, reverent (respectful) for reticent, summary (brief) for sumptuous, tenuous (thin, weak) for tenacious.",
      remediation: "Look-alikes differ in sense, so check the meaning, not the shape: credible describes a story you can believe, a summary is a short account, and tenuous means thin or weak.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Ignores the word's form: uses an -ed adjective (bored) for the thing that causes a feeling, or a noun or adverb where the slot needs an adjective.",
      remediation: "An -ed adjective describes how a person feels (the cadets were bored); an -ing or other adjective describes what causes it (the lecture was tedious).",
      fallback: { kind: "ext", topic: "parts of speech" },
    },
    {
      id: "C01-M7",
      mistake: "Ignores the grammar fixed before the blank: chooses a or an by the first letter rather than the first sound, so accepts 'an useful', or ignores whether the subject is singular or plural.",
      remediation: "An goes before a vowel sound and a before a consonant sound: useful begins with a y sound, so it takes a (a useful choice), and 'an ____' rules it out.",
      fallback: { kind: "ext", topic: "articles" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/fill-in-the-blanks/2021 Apr f84e4e18" },
      stem: t`Choose the word that fills the blank: 'My son is very ____; he trusts everyone.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "gullible" } },
      options: [
        { key: "A", text: t`fallible`, correct: false, misconceptionId: "C01-M3", value: "fallible" },
        { key: "B", text: t`gullible`, correct: true, value: "gullible" },
        { key: "C", text: t`sensible`, correct: false, misconceptionId: "C01-M2", value: "sensible" },
        { key: "D", text: t`credible`, correct: false, misconceptionId: "C01-M5", value: "credible" },
      ],
      solution: {
        steps: [
          t`The clause after the semicolon restates the blank: he trusts everyone.`,
          t`Predict 'easily fooled': gullible means exactly that.`,
          t`Credible means believable, said of a story; sensible points the other way; fallible means liable to make mistakes, as everyone is.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Choose the word that fills the blank: 'Unlike his talkative sister, Arjun is ____ and rarely speaks in class.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "reticent" } },
      options: [
        { key: "A", text: t`loquacious`, correct: false, misconceptionId: "C01-M1", value: "loquacious" },
        { key: "B", text: t`reverent`, correct: false, misconceptionId: "C01-M5", value: "reverent" },
        { key: "C", text: t`mute`, correct: false, misconceptionId: "C01-M4", value: "mute" },
        { key: "D", text: t`reticent`, correct: true, value: "reticent" },
      ],
      solution: {
        steps: [
          t`'Unlike his talkative sister' is a contrast clue, and 'rarely speaks' restates the blank.`,
          t`Predict 'quiet': reticent means quiet and slow to say what one thinks.`,
          t`Loquacious means talkative, like the sister; mute means not speaking at all, which 'rarely speaks' rules out; reverent means respectful.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Choose the word that fills the blank: 'The lecture was so ____ that half the cadets fell asleep before it ended.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "tedious" } },
      options: [
        { key: "A", text: t`tedious`, correct: true, value: "tedious" },
        { key: "B", text: t`bored`, correct: false, misconceptionId: "C01-M6", value: "bored" },
        { key: "C", text: t`inspiring`, correct: false, misconceptionId: "C01-M2", value: "inspiring" },
        { key: "D", text: t`brief`, correct: false, misconceptionId: "C01-M3", value: "brief" },
      ],
      solution: {
        steps: [
          t`'So … that' is a cause and effect clue: the lecture made the cadets fall asleep.`,
          t`Predict 'dull': tedious means long and dull.`,
          t`Inspiring has the wrong charge; a brief lecture would not send people to sleep; bored describes the cadets, not the lecture.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Choose the word that fills the blank: 'The selectors made an ____ choice when they named Priya captain: no one could have done the job better.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "ideal" } },
      options: [
        { key: "A", text: t`adequate`, correct: false, misconceptionId: "C01-M4", value: "adequate" },
        { key: "B", text: t`useful`, correct: false, misconceptionId: "C01-M7", value: "useful" },
        { key: "C", text: t`ideal`, correct: true, value: "ideal" },
        { key: "D", text: t`awful`, correct: false, misconceptionId: "C01-M2", value: "awful" },
      ],
      solution: {
        steps: [
          t`After the colon, 'no one could have done the job better' restates the blank: the best possible.`,
          t`Predict 'perfect': ideal means exactly that, and 'an ideal' fits the vowel sound.`,
          t`Adequate is too weak, awful has the wrong charge, and useful begins with a y sound, so it would need a.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/fill-in-the-blanks/2018 Apr 146cd8b5" },
      stem: t`Choose the word that fills the blank: 'They gave a ____ dinner to celebrate the occasion, which impressed every guest.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "sumptuous" } },
      options: [
        { key: "A", text: t`austere`, correct: false, misconceptionId: "C01-M2", value: "austere" },
        { key: "B", text: t`public`, correct: false, misconceptionId: "C01-M3", value: "public_dinner" },
        { key: "C", text: t`sumptuous`, correct: true, value: "sumptuous" },
        { key: "D", text: t`summary`, correct: false, misconceptionId: "C01-M5", value: "summary" },
      ],
      solution: {
        steps: [
          t`The dinner celebrated an occasion and impressed every guest: the blank is strong praise.`,
          t`Predict 'grand': sumptuous means rich and splendid.`,
          t`Austere (plain, without luxury) is the opposite of grand, and after 'a' it would need an; public fits a dinner but gives no reason why every guest was impressed; summary (short, quick) only looks like sumptuous.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Choose the word that fills the blank: 'Kavya is clever; moreover, she is ____: she keeps working at a problem until she has solved it.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "tenacious" } },
      options: [
        { key: "A", text: t`tenuous`, correct: false, misconceptionId: "C01-M5", value: "tenuous" },
        { key: "B", text: t`indolent`, correct: false, misconceptionId: "C01-M1", value: "indolent" },
        { key: "C", text: t`insolent`, correct: false, misconceptionId: "C01-M2", value: "insolent" },
        { key: "D", text: t`tenacious`, correct: true, value: "tenacious" },
      ],
      solution: {
        steps: [
          t`Moreover is a continuation clue: after 'clever' comes another good quality.`,
          t`The colon explains it: she keeps working until she has solved the problem. Predict 'determined': tenacious.`,
          t`Indolent (lazy) turns the wrong way; insolent (rude) is a fault, not a second merit; tenuous means thin or weak.`,
        ],
      },
    },
  ],
};
