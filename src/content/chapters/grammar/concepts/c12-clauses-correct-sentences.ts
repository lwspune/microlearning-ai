import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c12: Concept = {
  id: "C12",
  status: "approved",
  hook: {
    prompt: t`An NDA paper (2026) asked which is correct: **I shall base my decision on how much free time can I manage**, or **I shall base my decision on how much free time I can manage**. Which, and why?`,
    reveal: t`The second. The words after *on* are a clause inside the sentence, not a question of their own, so the subject comes before the verb: *I can manage*.`,
  },
  explanation: {
    intuition: [
      t`A sentence is built from **clauses**: each has a subject (who or what) and a verb (what it does or is).`,
      t`*Ravi ran* is a clause; *Ravi running* is not, because *running* on its own shows no time.`,
      t`Longer sentences join clauses with words such as *and*, *but*, *because*, *when* and *who*.`,
      t`In NDA's which-sentence-is-correct items, each wrong sentence usually hides one fault.`,
      t`The faults repeat: a missing verb, a comma joining clauses, a phrase on the wrong noun, a mixed list, a double negative.`,
      t`So check every sentence the same way: find each clause's subject and verb, then what hangs on them.`,
    ],
    formal: [
      {
        title: "The clause",
        points: [
          t`A **clause** has a subject and a **finite verb**, one showing tense (*goes*, *went*, *is*); in a command, *you* is understood: *(You) do not panic.*`,
          t`*Running* and *to run* show no tense, so they are not finite verbs: *the boy running fast* is not a clause.`,
          t`A **main clause** makes sense alone; a **subordinate clause** (*because he was late*) leans on a main clause.`,
          t`A **fragment** is a word group written as a sentence with no main clause: *Because the bus was late.*`,
          t`A **run-on** joins two main clauses with only a comma, or nothing: *It rained, we stayed in.*`,
          t`Mend a run-on with a full stop, a semicolon or a joining word: *It rained, so we stayed in.*`,
        ],
      },
      {
        title: "Simple, compound and complex",
        points: [
          t`A **simple** sentence has one main clause: *Ravi plays hockey.*`,
          t`A **compound** sentence joins main clauses with *and*, *but*, *or* or *so*: *Ravi plays hockey, but Meena plays chess.*`,
          t`A **complex** sentence has a main clause and at least one subordinate clause: *Ravi plays when it is dry.*`,
          t`To count the clauses, find each finite verb and ask who or what does it.`,
          t`One joining word joins two clauses: *Although it rained, we played*, with no *but* after it.`,
          t`*However* links two ideas but does not join two clauses: *It rained; however, we played.*`,
        ],
      },
      {
        title: "One sentence, three clauses",
        points: [
          t`In *The cadet who won the race got a medal because he ran fastest*, the main clause is *the cadet got a medal*.`,
          t`*Who won the race* is a relative clause: its subject is *who*, its verb *won*, and it tells which cadet.`,
          t`*Because he ran fastest* is an adverb clause: its subject is *he*, its verb *ran*, and it tells why.`,
          t`One main clause with two subordinate clauses makes this a complex sentence.`,
        ],
        figure: {
          alt: "The sentence 'The cadet who won the race got a medal because he ran fastest' split into three boxes: the main clause 'The cadet … got a medal' at the top, and below it the relative clause 'who won the race' and the adverb clause 'because he ran fastest', each with an arrow up to the main clause and a note naming its subject and verb.",
          axes: "none",
          view: { x: [0, 10], y: [-0.9, 5.2] },
          elements: [
            { kind: "box", at: [5.5, 4.4], w: 8.4, h: 0.7, label: "The cadet … got a medal", step: 1, tone: "accent" },
            { kind: "label", at: [5.5, 3.95], label: "main clause: cadet + got", labelAt: "s", tone: "muted", step: 1 },
            { kind: "box", at: [5.8, 2.6], w: 6, h: 0.7, label: "who won the race", step: 2, tone: "good" },
            { kind: "label", at: [5.8, 2.15], label: "relative clause: who + won", labelAt: "s", tone: "muted", step: 2 },
            { kind: "segment", from: [2.8, 2.6], to: [2, 2.6], step: 2, tone: "muted" },
            { kind: "vector", from: [2, 2.6], to: [2, 4.05], step: 2, tone: "muted" },
            { kind: "box", at: [5.8, 0.8], w: 6.6, h: 0.7, label: "because he ran fastest", step: 3, tone: "good" },
            { kind: "label", at: [5.8, 0.35], label: "adverb clause: he + ran", labelAt: "s", tone: "muted", step: 3 },
            { kind: "segment", from: [2.5, 0.8], to: [1.6, 0.8], step: 3, tone: "muted" },
            { kind: "vector", from: [1.6, 0.8], to: [1.6, 4.05], step: 3, tone: "muted" },
            { kind: "label", at: [5.5, -0.45], label: "1 main + 2 subordinate = complex", labelAt: "s", tone: "accent", step: 4 },
          ],
        },
      },
      {
        title: "Relative clauses",
        points: [
          t`A **relative clause** describes a noun: it begins with *who*, *whom*, *whose*, *which*, *that*, *where* or *when*.`,
          t`Use **who** for people as subject, **whom** for people as object, **which** for things and animals, **whose** for possession.`,
          t`**That** fits people or things, but only in a defining clause.`,
          t`A **defining** clause tells which one, with no commas: *Students who cheat are punished*; an object pronoun may drop: *the book I bought*.`,
          t`A **non-defining** clause adds an extra fact between commas, or after one comma at the end, and takes *who*, *whom*, *whose* or *which*, never *that*.`,
          t`Commas change the sense: *my brother who lives in Pune* suggests I have more than one brother.`,
        ],
      },
      {
        title: "Noun and adverb clauses",
        points: [
          t`A **noun clause** does a noun's job, as subject or object: *I know that he is honest.*`,
          t`A question inside a sentence is a noun clause in statement order: *Tell me where she lives.*`,
          t`So write *where she lives*, not *where does she live*, and *what he wanted*, not *what did he want*.`,
          t`An **adverb clause** tells when, where, why, on what condition or in spite of what: *when*, *because*, *if*, *unless*, *although*.`,
          t`A time or condition clause about the future usually takes the present tense: *I will call you when I arrive.*`,
        ],
      },
      {
        title: "Dangling and misplaced modifiers",
        points: [
          t`A **modifier** is a word or phrase that describes another word.`,
          t`An opening phrase such as *walking down the road* has no subject of its own.`,
          t`It is read as describing the subject that comes right after the comma.`,
          t`*Walking down the road, the trees looked green* says the trees were walking: a **dangling modifier**.`,
          t`Mend it by naming the doer: *Walking down the road, I saw green trees.*`,
          t`In speech *only* often goes before the verb; in writing, and in the test, put it next to the word it limits.`,
        ],
      },
      {
        title: "Lists, negatives and subjects",
        points: [
          t`Items joined by *and* or *or* are **parallel**: same form, as in *reading, swimming and cycling*, not *to swim*.`,
          t`*Hardly*, *scarcely* and *barely* already mean almost not: *I can hardly hear*, not *I cannot hardly hear*.`,
          t`After them use *any* or *ever*, not *no* or *never*: *hardly any time*, not *hardly no time*.`,
          t`Each clause names its subject once: *The man who called is my uncle*, not *The man who called, he is my uncle*.`,
          t`Inside a relative clause, *who* is already the subject: *the woman who lives here*, not *who she lives here*.`,
          t`The check: find each clause's subject and finite verb, then test modifiers, lists, negatives and subjects.`,
        ],
      },
    ],
    worked: {
      prompt: t`Find the faults and mend the sentence: **The boy who lives next door, he plays the flute, his sister sings.**`,
      steps: [
        t`The finite verbs are *lives*, *plays* and *sings*, so there are three clauses.`,
        t`*Who lives next door* is a relative clause describing *the boy*, so *the boy* is the main subject.`,
        t`*He* repeats that subject: drop it, so *the boy* goes straight to its verb *plays*.`,
        t`*His sister sings* is a second main clause joined by only a comma: a run-on, so join it with *and*.`,
      ],
      answer: t`The boy who lives next door plays the flute, and his sister sings.`,
    },
    visualSpec: t`A sentence the student taps apart: each clause lights up in its own colour with its subject and verb underlined, and a faulty sentence shows its broken link in red.`,
  },
  misconceptions: [
    {
      id: "C12-M1",
      mistake: "Takes a word group with no finite verb, or with only a subordinate clause, as a complete sentence or clause (the situation under control; who living next door; Only Ravi, who solved two sums).",
      remediation: "A sentence needs a main clause, and every clause needs a subject with a finite verb that shows tense, such as *is*, *lived* or *solved*. Supply the missing verb or main clause.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M2",
      mistake: "Thinks a comma, or a linking word such as however, can join two main clauses as and, but or because do.",
      remediation: "Two main clauses need a joining word (*and*, *but*, *so*, *because*), a semicolon or a full stop between them. A comma alone, or *however* alone, makes a run-on.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M3",
      mistake: "Thinks an opening phrase such as walking to the station can describe any noun in the sentence, not just the subject that follows it.",
      remediation: "An opening phrase like *walking to the station* or *having finished the paper* is read as describing the subject right after the comma. Make that subject the doer: *Walking to the station, I got wet.*",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M4",
      mistake: "Thinks the items of a list may take different forms (reading, chatting and to eat) as long as each makes sense.",
      remediation: "Items joined by *and* or *or* take the same form: *reading, chatting and eating*, or *his sums, his spellings and his diagrams*.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M5",
      mistake: "Thinks only gives the same meaning wherever it stands in the sentence.",
      remediation: "In speech *only* often goes before the verb; in writing, and in the test, put it next to the word it limits. *Only Ravi solved two sums* means nobody else did; *Ravi solved only two sums* means he solved no more.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M6",
      mistake: "Adds not or no to hardly, scarcely or barely, not seeing that these words are already negative.",
      remediation: "*Hardly*, *scarcely* and *barely* already mean almost not, so they take no second negative: *Rohan hardly checked his sums.*",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M7",
      mistake: "Says the subject twice, adding a pronoun after a long subject, a name or a relative pronoun (the situation, it is; who she lived).",
      remediation: "Each clause names its subject once. After a name, a relative clause or *who* itself, go straight to the verb: *the woman who lived next door*.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M8",
      mistake: "Treats who and which as interchangeable, using which for a person or who for a thing.",
      remediation: "Use *who* for people and *which* for things and animals; *that* fits both, but only in a defining clause.",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M9",
      mistake: "Thinks that can begin a non-defining clause set off by commas, as who and which can.",
      remediation: "A relative clause set off by commas (or by one comma at the end of the sentence) takes *who*, *whom*, *whose* or *which*, never *that*: *The Godavari, which flows past Nashik, is a holy river.*",
      fallback: { kind: "none" },
    },
    {
      id: "C12-M10",
      mistake: "Keeps question word order (where was the market) inside a sentence that only reports the question.",
      remediation: "A question inside a sentence becomes a noun clause, so it takes statement order, subject before verb: *Nobody could tell us where the market was.*",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C12-Q1",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "platform" } },
      options: [
        { key: "A", text: t`The train was late, we sat on a bench for an hour.`, correct: false, misconceptionId: "C12-M2", value: "late_comma" },
        { key: "B", text: t`As we stood on the platform, a cool wind blew.`, correct: true, value: "as_we_stood" },
        { key: "C", text: t`We spent the hour reading, chatting and to eat snacks.`, correct: false, misconceptionId: "C12-M4", value: "reading_to_eat" },
        { key: "D", text: t`Walking to the station, the rain soaked my shirt.`, correct: false, misconceptionId: "C12-M3", value: "walking_rain" },
      ],
      solution: {
        steps: [
          t`*As we stood on the platform* is an adverb clause with its own subject, *we*; the main clause is *a cool wind blew*.`,
          t`*Walking to the station, the rain soaked my shirt* makes the rain the walker: a dangling modifier.`,
          t`*The train was late, we sat* joins two main clauses with only a comma: a run-on.`,
          t`*Reading, chatting and to eat* mixes forms; the list should be *reading, chatting and eating*.`,
        ],
      },
    },
    {
      id: "C12-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2024 Apr 2c9de580" },
      stem: t`Choose the part that completes the sentence correctly: They told us about the woman …`,
      verify: { kind: "value", inputs: {  }, params: { q: "woman" } },
      options: [
        { key: "A", text: t`who living next door.`, correct: false, misconceptionId: "C12-M1", value: "who_living" },
        { key: "B", text: t`which lived next door.`, correct: false, misconceptionId: "C12-M8", value: "which_lived" },
        { key: "C", text: t`who she lived next door.`, correct: false, misconceptionId: "C12-M7", value: "who_she_lived" },
        { key: "D", text: t`who lived next door.`, correct: true, value: "who_lived" },
      ],
      solution: {
        steps: [
          t`The clause describes *the woman*, a person, and the relative pronoun is its subject, so *who lived next door* is right.`,
          t`*Which* is for things; *who she lived* says the subject twice; *who living* has no finite verb.`,
        ],
      },
    },
    {
      id: "C12-Q3",
      source: { kind: "authored" },
      stem: t`Ravi solved two sums and no more. Which one of the following sentences is correct and says exactly this?`,
      verify: { kind: "value", inputs: {  }, params: { q: "only" } },
      options: [
        { key: "A", text: t`Ravi solved only two sums.`, correct: true, value: "solved_only_two" },
        { key: "B", text: t`Only Ravi solved two sums.`, correct: false, misconceptionId: "C12-M5", value: "only_ravi" },
        { key: "C", text: t`Only Ravi, who solved two sums.`, correct: false, misconceptionId: "C12-M1", value: "only_ravi_who" },
        { key: "D", text: t`Ravi, he solved only two sums.`, correct: false, misconceptionId: "C12-M7", value: "ravi_he_solved" },
      ],
      solution: {
        steps: [
          t`*Only* limits the word next to it, so *Ravi solved only two sums* means he solved no more.`,
          t`*Only Ravi solved two sums* means nobody else solved them: a different sense.`,
          t`*Only Ravi, who solved two sums* has no main clause, and *Ravi, he solved* says the subject twice.`,
        ],
      },
    },
    {
      id: "C12-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "relative" } },
      options: [
        { key: "A", text: t`Nobody could tell us where was the market.`, correct: false, misconceptionId: "C12-M10", value: "where_was_market" },
        { key: "B", text: t`The Godavari, that flows past Nashik, is a holy river.`, correct: false, misconceptionId: "C12-M9", value: "godavari_that" },
        { key: "C", text: t`My mother, who teaches in Pune, grows roses.`, correct: true, value: "mother_who" },
        { key: "D", text: t`The bus who goes to Nashik leaves at six.`, correct: false, misconceptionId: "C12-M8", value: "bus_who" },
      ],
      solution: {
        steps: [
          t`*Who teaches in Pune* adds an extra fact between commas, and *who* is right for a person.`,
          t`A relative clause set off by commas (or by one comma at the end of the sentence) takes *who*, *whom*, *whose* or *which*, never *that*: *The Godavari, which flows past Nashik*.`,
          t`A bus is a thing, so *the bus which goes*; and a reported question takes statement order: *where the market was*.`,
        ],
      },
    },
    {
      id: "C12-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2026 Sep 343f2dd2" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "panic" } },
      options: [
        { key: "A", text: t`Do not panic because the situation is under control.`, correct: true, value: "because_is" },
        { key: "B", text: t`Do not panic however the situation is under control.`, correct: false, misconceptionId: "C12-M2", value: "however_join" },
        { key: "C", text: t`Do not panic because the situation under control.`, correct: false, misconceptionId: "C12-M1", value: "no_verb" },
        { key: "D", text: t`Do not panic however the situation, it is under control.`, correct: false, misconceptionId: "C12-M7", value: "however_situation_it" },
      ],
      solution: {
        steps: [
          t`*Because the situation is under control* has its subject, *situation*, and its finite verb, *is*; *because* gives the reason.`,
          t`Without *is*, *the situation under control* has no verb, so the clause is broken.`,
          t`*However* cannot join two clauses and shows contrast, not reason; the sentence with *the situation, it* also says the subject twice.`,
        ],
      },
    },
    {
      id: "C12-Q6",
      source: { kind: "authored" },
      stem: t`Choose the part that completes the sentence correctly: Having finished the paper early, …`,
      verify: { kind: "value", inputs: {  }, params: { q: "paper" } },
      options: [
        { key: "A", text: t`his sums and his spellings were checked again by Rohan.`, correct: false, misconceptionId: "C12-M3", value: "sums_were_checked" },
        { key: "B", text: t`Rohan checked his sums, his spellings and to label his diagrams.`, correct: false, misconceptionId: "C12-M4", value: "to_label" },
        { key: "C", text: t`Rohan did not hardly check his sums or his spellings.`, correct: false, misconceptionId: "C12-M6", value: "not_hardly" },
        { key: "D", text: t`Rohan checked his sums, his spellings and his diagrams.`, correct: true, value: "rohan_checked" },
      ],
      solution: {
        steps: [
          t`*Having finished the paper early* describes the subject after the comma, so that subject must be Rohan.`,
          t`*His sums and his spellings were checked again by Rohan* makes the sums the ones who finished the paper.`,
          t`*His sums, his spellings and to label* breaks the list's form, and *did not hardly* is a double negative.`,
        ],
      },
    },
  ],
};
