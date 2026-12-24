import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`An NDA 2025 paragraph on exploitation had these four middle sentences. P: Both of these are prohibited under the Constitution of India. Q: One such form of exploitation in our country has been begar, or forced labour without payment. R: The marginalised are often subjected to exploitation by their fellow human beings. S: Another closely related form of exploitation is buying and selling of human beings and using them as slaves. What is their order?`,
    reveal: t`Follow the words that point back. *One such form of exploitation* (Q) needs exploitation named first, in R. *Another closely related form* (S) needs one form first, Q. *Both of these* (P) needs two, Q and S. So the order is R Q S P.`,
  },
  explanation: {
    intuition: [
      t`The sentences of a good paragraph are tied together by small words that point back to what came before.`,
      t`A **pronoun** is a word that stands for a noun, such as he, it, they or this.`,
      t`A pronoun usually comes after the sentence that names its noun.`,
      t`A **connector** is a word such as however, therefore or for example that links a sentence to an earlier idea.`,
      t`Time words such as first, then and later set events in the order they happened.`,
      t`Find these clues, and most pairs of sentences fall into place before you read the options.`,
    ],
    formal: [
      {
        title: "Pointing words look back",
        points: [
          t`*He*, *she*, *it* and *they* usually stand for a noun named earlier: *He* in sentence 2 is Ashoka.`,
          t`*The* before a common noun often marks something already named: first *a war*, then *the war*.`,
          t`*This*, *that*, *these* and *those* usually point back to an idea already stated; but *this year* and *these days* mean now and can open.`,
          t`So the sentence that names the thing comes first, and the sentence with the pointing word follows it.`,
          t`Check that the noun fits: *they* needs a plural noun, and one that can do what the sentence says.`,
          t`*There* (in that place) and *then* (at that time) point back; *there is* and *there are* point to nothing and can open.`,
        ],
        figure: {
          alt: "Four sentences in order: Ashoka ruled a vast empire. He fought a war against Kalinga. The war killed a great many people. After this, he gave up war. Arrows run up from He to Ashoka, from The war to a war, and from this to the war.",
          axes: "none",
          view: { x: [0, 10], y: [0.7, 8.3] },
          elements: [
            { kind: "box", at: [5, 7.5], w: 8.6, h: 0.9, label: "Ashoka ruled a vast empire.", step: 1 },
            { kind: "box", at: [5, 5.5], w: 8.6, h: 0.9, label: "He fought a war against Kalinga.", step: 1 },
            { kind: "vector", from: [2.4, 6], to: [3.1, 7], step: 1 },
            { kind: "label", at: [4, 6.5], label: "He → Ashoka", labelAt: "e", tone: "accent", step: 1 },
            { kind: "box", at: [5, 3.5], w: 8.6, h: 0.9, label: "The war killed a great many people.", step: 2 },
            { kind: "vector", from: [2.6, 4], to: [4.3, 5], step: 2 },
            { kind: "label", at: [5, 4.5], label: "The war → a war", labelAt: "e", tone: "accent", step: 2 },
            { kind: "box", at: [5, 1.5], w: 8.6, h: 0.9, label: "After this, he gave up war.", step: 3 },
            { kind: "vector", from: [3.7, 2], to: [2.6, 3], step: 3 },
            { kind: "label", at: [4.6, 2.5], label: "this → the war", labelAt: "e", tone: "accent", step: 3 },
          ],
        },
      },
      {
        title: "Words that need a first mention",
        points: [
          t`*Another*, *the other* and *others* follow a first one: *some scholars say* comes before *others say*.`,
          t`*Also*, *too* and *as well* add to something already said, so they come after it.`,
          t`*Such* used alone, *the same*, *both of these* and *one such* need the things they refer to named first.`,
          t`A sentence that leans back on one of these words cannot open the passage.`,
          t`But a one-of-a-kind thing takes *the* even in a first sentence: the Sun, the President, the Indian Navy.`,
          t`A noun pinned down in its own sentence takes *the* too: *the fort of Raigad* needs no earlier mention.`,
        ],
      },
      {
        title: "Connectors answer an earlier idea",
        points: [
          t`Contrast: *however*, *but*, *yet* and *on the other hand* turn against what was just said.`,
          t`Result: *therefore*, *hence*, *so*, *thus* and *as a result* follow the cause they come from.`,
          t`Addition: *moreover*, *besides*, *in addition* and *further* add a point to one already made.`,
          t`Example: *for example* and *for instance* follow the claim they illustrate.`,
          t`Conclusion: *finally*, *in short* and *in the end* close a line of thought, so they come late.`,
          t`Each of these answers something said before it, so a sentence that starts with one does not open the passage.`,
        ],
      },
      {
        title: "Time and sequence words",
        points: [
          t`A story is usually told in the order its events happened.`,
          t`Dates usually set that order: in a paragraph on one story, an event of 1885 comes before one of 1905.`,
          t`*First*, *then*, *next*, *after that* and *finally* give the steps of a process in order.`,
          t`Relative time words, such as *later*, *three years later* and *after this*, measure from an earlier event.`,
          t`So they follow that event: *In 1947 India became free* comes before *three years later*.`,
          t`A date or a season alone (*in 1950*, *every winter*) does not tie a sentence to an earlier one.`,
        ],
      },
      {
        title: "The logical order of ideas",
        points: [
          t`**General before particular**: a claim comes first, then the example or detail that supports it.`,
          t`A question comes before its answer: *the answer is* and *the reason is* point back to it.`,
          t`A cause usually comes before its effect, and *therefore* or *so* marks the effect.`,
          t`But *this was because* and *this was due to* give the cause after the effect they explain.`,
          t`A problem usually comes before its solution.`,
          t`Read a pair you have joined as one: it should sound like a single train of thought.`,
        ],
        figure: {
          alt: "Two columns headed first and then. Claim, then For example. Question, then The answer. Cause, then Therefore. Effect, then This was because.",
          axes: "none",
          view: { x: [0, 10], y: [0.2, 5.6] },
          elements: [
            { kind: "label", at: [2, 5.2], label: "first", labelAt: "n", tone: "muted" },
            { kind: "label", at: [7.3, 5.2], label: "then", labelAt: "n", tone: "muted" },
            { kind: "box", at: [2, 4.4], w: 3.4, h: 0.8, label: "Claim", step: 1 },
            { kind: "vector", from: [3.75, 4.4], to: [4.85, 4.4], step: 1 },
            { kind: "box", at: [7.3, 4.4], w: 4.8, h: 0.8, label: "For example, …", step: 1 },
            { kind: "box", at: [2, 3.2], w: 3.4, h: 0.8, label: "Question", step: 2 },
            { kind: "vector", from: [3.75, 3.2], to: [4.85, 3.2], step: 2 },
            { kind: "box", at: [7.3, 3.2], w: 4.8, h: 0.8, label: "The answer", step: 2 },
            { kind: "box", at: [2, 2], w: 3.4, h: 0.8, label: "Cause", step: 3 },
            { kind: "vector", from: [3.75, 2], to: [4.85, 2], step: 3 },
            { kind: "box", at: [7.3, 2], w: 4.8, h: 0.8, label: "Therefore, …", step: 3 },
            { kind: "box", at: [2, 0.8], w: 3.4, h: 0.8, label: "Effect", tone: "good", step: 4 },
            { kind: "vector", from: [3.75, 0.8], to: [4.85, 0.8], tone: "good", step: 4 },
            { kind: "box", at: [7.3, 0.8], w: 4.8, h: 0.8, label: "This was because …", tone: "good", step: 4 },
          ],
        },
      },
    ],
    worked: {
      prompt: t`Put these four sentences in order. P: It first met in December 1946. Q: India's Constitution was framed by a Constituent Assembly. R: Almost three years later, in November 1949, it adopted the Constitution. S: The Constitution then came into force on 26 January 1950.`,
      steps: [
        t`Find the opener: Q has no word that points back, and it names the Assembly with *a*.`,
        t`P's *It* needs a singular noun named before it: the Assembly in Q. So Q comes before P.`,
        t`R's *Almost three years later* needs an earlier date: December 1946, in P. So P comes before R.`,
        t`S's *then* follows the adoption in R. So the order is Q P R S.`,
      ],
      answer: t`Q P R S`,
    },
    visualSpec: t`A paragraph builder: tap a pronoun or connector to draw an arrow to the words it points back to, then drag the sentences into the order the arrows give.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Joins two sentences because they share a topic or a word, though no pointing word or logical tie (an answer for a question, an example for a claim) links them.",
      remediation: "Sharing a topic is not enough. Look for the tie: a word that points back, or the answer to a question just asked.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Matches a pointing word (he, it, they, these, there) to the nearest noun, even one it cannot stand for in number or sense, or one not yet named.",
      remediation: "Check that the noun fits the pointing word: they needs a plural noun, named before it, that can do what the sentence says.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Thinks a connector (therefore, however, for example, as a result, finally) can be the first sentence of a passage, or come before the idea it answers.",
      remediation: "A connector answers an earlier idea: therefore follows its cause, for example follows its claim, and finally comes late.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Thinks the always shows that its noun was named in an earlier sentence, even for a one-of-a-kind thing (the President, the Border Roads Organisation) or a noun its own sentence pins down (the fort of Raigad).",
      remediation: "The often points back, but a one-of-a-kind thing, or a noun its own sentence pins down, takes the even in an opening sentence.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Does not tell absolute time words (in 1950, every winter, overnight), which can open a paragraph, from relative ones (then, later, after passing out), which need an earlier event, and so reads any time word as a sign of where a sentence goes.",
      remediation: "A sentence with only a date or a season in it can be the first sentence of a passage. Words like then, later and after that measure from an earlier event, so they follow it.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Thinks a sentence with a pointing word (this, it, they) introduces the idea, so puts it before the sentence that names what the word stands for.",
      remediation: "A pointing word looks back: the sentence that names the thing comes first, then the one with this, it or they.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Puts an example before the general claim it supports, as if the case led up to the claim.",
      remediation: "General comes before particular: state the claim first, and for example then gives its case.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Thinks a sentence that names a particular person, place or body (New Delhi, the Border Roads Organisation) is a detail, so it cannot open a paragraph.",
      remediation: "The first sentence of a passage often names its topic. A name by itself does not tie a sentence to an earlier one; a pointing word or a connector does.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M9",
      mistake: "Thinks a cause must always come before its effect, so misses that a sentence such as this was because follows the effect it explains.",
      remediation: "A cause usually comes first, but a sentence such as this was because, this was due to or the reason was gives the cause after its effect.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`S1 opens a paragraph, and the four sentences in the options follow it in some order. Which one comes right after S1?

S1: Ravi joined the National Defence Academy at seventeen.`,
      verify: { kind: "value", inputs: {  }, params: { q: "cadet" } },
      options: [
        { key: "A", text: t`These years taught him discipline and teamwork.`, correct: false, misconceptionId: "C01-M2", value: "these_years" },
        { key: "B", text: t`There he trained for three years with cadets of all three services.`, correct: true, value: "there_he_trained" },
        { key: "C", text: t`After passing out, he spent a further year at the Indian Military Academy.`, correct: false, misconceptionId: "C01-M5", value: "after_passing_out" },
        { key: "D", text: t`Finally, he was commissioned as a lieutenant.`, correct: false, misconceptionId: "C01-M3", value: "finally_commissioned" },
      ],
      solution: {
        steps: [
          t`*There* needs a place named before it, and *he* a man: S1 names both, the Academy and Ravi.`,
          t`*These years* needs the three years named first. *After passing out* and *a further year* need the training told first: put that sentence second and *There* would point to the Indian Military Academy, where he spent one year, not three with all three services.`,
          t`*Finally* closes the story, so it comes last. The sentence right after S1 is the one that begins *There he trained*.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Two sentences of a paragraph are given. Which must come first, and why?

X: For example, the fort of Raigad stands on a steep hill in the Sahyadris.

Y: Maratha forts were often built on hilltops.`,
      verify: { kind: "value", inputs: {  }, params: { q: "forts" } },
      options: [
        { key: "A", text: t`X first: the case comes first and leads up to the claim.`, correct: false, misconceptionId: "C01-M7", value: "x_case_leads_up" },
        { key: "B", text: t`X first: a connector such as *for example* can begin a passage.`, correct: false, misconceptionId: "C01-M3", value: "x_connector_opens" },
        { key: "C", text: t`Y first: *the* in X points back to Raigad, named in Y.`, correct: false, misconceptionId: "C01-M4", value: "y_the_points_back" },
        { key: "D", text: t`Y first: *For example* in X gives a case of the claim in Y.`, correct: true, value: "y_for_example" },
      ],
      solution: {
        steps: [
          t`*For example* gives a case of a claim already made, so X follows the claim it illustrates.`,
          t`Y makes that claim: Maratha forts were often built on hilltops. Raigad is one case of it.`,
          t`*The fort of Raigad* is pinned down by its own words, not by Y, which never names Raigad. So Y comes first.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Which word or phrase in this sentence shows that it cannot be the first sentence of a passage?

Every winter, the Border Roads Organisation also clears snow from high mountain passes.`,
      verify: { kind: "value", inputs: {  }, params: { q: "bro" } },
      options: [
        { key: "A", text: t`the`, correct: false, misconceptionId: "C01-M4", value: "the" },
        { key: "B", text: t`Border Roads Organisation`, correct: false, misconceptionId: "C01-M8", value: "bro_name" },
        { key: "C", text: t`also`, correct: true, value: "also" },
        { key: "D", text: t`Every winter`, correct: false, misconceptionId: "C01-M5", value: "every_winter" },
      ],
      solution: {
        steps: [
          t`*Also* adds to something already said, so the sentence needs an earlier one that it adds to.`,
          t`*Every winter* is a season, which can open a paragraph; it does not point back.`,
          t`*The Border Roads Organisation* is one body, named by its full name, so its *the* needs no earlier mention. The word is *also*.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`S1 opens a paragraph, and the four sentences in the options follow it in some order. Which one comes right after S1?

S1: Why do the Western Ghats get heavy rain from June to September?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ghats" } },
      options: [
        { key: "A", text: t`In those months, moist sea winds blow against these hills.`, correct: true, value: "winds_strike" },
        { key: "B", text: t`They cool as they rise, and their moisture falls as rain.`, correct: false, misconceptionId: "C01-M2", value: "they_cool" },
        { key: "C", text: t`As a result, the western slopes are among the wettest parts of India.`, correct: false, misconceptionId: "C01-M3", value: "as_a_result" },
        { key: "D", text: t`The eastern slopes lie in a rain shadow and stay much drier.`, correct: false, misconceptionId: "C01-M1", value: "eastern_slopes" },
      ],
      solution: {
        steps: [
          t`A question is followed by its answer. The answer begins with what happens in those months.`,
          t`*In those months* points back to June to September, and *these hills* to the Western Ghats, both in S1.`,
          t`*They cool* needs the winds named first; *as a result* needs the cause told; the eastern slopes do not answer the question.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Two sentences of a paragraph are given. Which must come first, and why?

X: The roads of the town were flooded overnight.

Y: This was because of a cloudburst in the hills above it.`,
      verify: { kind: "value", inputs: {  }, params: { q: "flood" } },
      options: [
        { key: "A", text: t`X first: *overnight* is a time word, and time words open.`, correct: false, misconceptionId: "C01-M5", value: "x_time_word_opens" },
        { key: "B", text: t`Y first: *This* introduces the event that X then describes.`, correct: false, misconceptionId: "C01-M6", value: "y_this_introduces" },
        { key: "C", text: t`Y first: a cause must always come before its effect.`, correct: false, misconceptionId: "C01-M9", value: "y_cause_first" },
        { key: "D", text: t`X first: *This* in Y points back to the flood in X.`, correct: true, value: "x_this_points_back" },
      ],
      solution: {
        steps: [
          t`*This* in Y points back to an event already named: the flood in X.`,
          t`*Because of* gives the cause, the cloudburst, after the effect it explains.`,
          t`*Overnight* tells when the flood came; it does not decide the order. X comes first because Y's *This* points back to it.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Which word or phrase in this sentence shows that it cannot be the first sentence of a passage?

On 26 January, they march past the President in New Delhi.`,
      verify: { kind: "value", inputs: {  }, params: { q: "parade" } },
      options: [
        { key: "A", text: t`the President`, correct: false, misconceptionId: "C01-M4", value: "the_president" },
        { key: "B", text: t`they`, correct: true, value: "they" },
        { key: "C", text: t`On 26 January`, correct: false, misconceptionId: "C01-M5", value: "on_26_january" },
        { key: "D", text: t`New Delhi`, correct: false, misconceptionId: "C01-M8", value: "new_delhi" },
      ],
      solution: {
        steps: [
          t`*They* needs a plural noun named in an earlier sentence: we are not told who marches.`,
          t`*On 26 January* is a date, which can open a paragraph; *New Delhi* only names a place.`,
          t`*The President* is one person, so that *the* needs no earlier mention. The word is *they*.`,
        ],
      },
    },
  ],
};
