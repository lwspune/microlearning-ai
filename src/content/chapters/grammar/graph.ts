import type { GraphNode } from "../../types.ts";

const t = String.raw;

/**
 * Grammar prerequisite graph (Wren and Martin's High School English Grammar and Composition, with Oxford and Cambridge usage guides, for NDA's General Ability Test):
 * the parts of speech, tenses, voice, reported speech, agreement and the build of a correct sentence.
 * `sources`: PYQ Vault's NDA English subtopics (PLAN.md "NDA General Ability and Computer Science").
 */
const G = (sub: string) => `nda/grammar#${sub}`;

export const graph: GraphNode[] = [
  {
    id: "C01", slug: "nouns-pronouns", title: "Nouns and Pronouns", group: "Words", tier: "core",
    oneLiner: t`A noun names a person, place, thing or idea, countable or not; a pronoun stands for a noun and takes its case: I, he and who as subjects, me, him and whom as objects`,
    prereqs: [], ext: [], sources: [G("Parts of Speech")],
  },
  {
    id: "C02", slug: "verbs-tenses", title: "Verbs and Tenses", group: "Verbs", tier: "core",
    oneLiner: t`A verb's tense places an action in time: simple, continuous, perfect and perfect continuous forms of the present, past and future, each with its own time words such as since, already and by the time`,
    prereqs: [], ext: [], sources: [G("Parts of Speech"), G("Sentence Completion")],
  },
  {
    id: "C03", slug: "conditionals-sequence-of-tenses", title: "Conditionals and the Sequence of Tenses", group: "Verbs", tier: "core",
    oneLiner: t`If-sentences follow fixed tense patterns (if it rains, I will stay; if it rained, I would stay; if it had rained, I would have stayed), and a past main verb usually pulls the verb of its clause into the past`,
    prereqs: ["C02"], ext: [], sources: [G("Sentence Completion"), G("Parts of Speech")],
  },
  {
    id: "C04", slug: "adjectives-adverbs", title: "Adjectives, Adverbs and Comparison", group: "Words", tier: "core",
    oneLiner: t`An adjective describes a noun and an adverb a verb, adjective or adverb; comparison has three degrees (tall, taller, tallest), and some forms are irregular or never compared, such as unique and superior to`,
    prereqs: [], ext: [], sources: [G("Parts of Speech")],
  },
  {
    id: "C05", slug: "articles-determiners", title: "Articles, Determiners and Quantifiers", group: "Words", tier: "core",
    oneLiner: t`A and an go before singular countable nouns by sound (an hour, a university), the marks something known or unique, and quantifiers such as few, a few, little and much fit countable or uncountable nouns`,
    prereqs: [], ext: [], sources: [G("Articles, Determiners and Quantifiers"), G("Parts of Speech")],
  },
  {
    id: "C06", slug: "prepositions", title: "Prepositions", group: "Words", tier: "core",
    oneLiner: t`A preposition links a noun to the rest of the sentence: at, on and in for time and place, since and for for duration, and the fixed pairs such as different from, consist of and prefer to`,
    prereqs: [], ext: [], sources: [G("Preposition Usage"), G("Parts of Speech")],
  },
  {
    id: "C07", slug: "conjunctions-connectors", title: "Conjunctions and Connectors", group: "Sentences", tier: "core",
    oneLiner: t`Conjunctions and connectors show how two ideas relate: addition (moreover), contrast (however, although), cause (because, therefore) and condition (unless); paired ones go together, as in not only ... but also`,
    prereqs: [], ext: [], sources: [G("Discourse Markers and Connectors"), G("Parts of Speech")],
  },
  {
    id: "C08", slug: "subject-verb-agreement", title: "Subject-Verb Agreement", group: "Sentences", tier: "core",
    oneLiner: t`A verb agrees with its true subject in number: each and every take a singular verb, words between subject and verb do not change it, and with either ... or and neither ... nor the nearer subject decides`,
    prereqs: ["C01"], ext: [], sources: [G("Subject-Verb Agreement"), G("Parts of Speech")],
  },
  {
    id: "C09", slug: "active-passive-voice", title: "Active and Passive Voice", group: "Verbs", tier: "core",
    oneLiner: t`In the passive the object becomes the subject and the verb becomes be + past participle in the same tense (they built it, it was built by them); questions, commands and modal verbs follow their own patterns`,
    prereqs: ["C02"], ext: [], sources: [G("Active and Passive Voice")],
  },
  {
    id: "C10", slug: "direct-indirect-speech", title: "Direct and Indirect Speech", group: "Verbs", tier: "core",
    oneLiner: t`Reporting a speaker's words after a past reporting verb shifts tenses one step back, changes pronouns and words of time and place (now to then, here to there), and turns questions and commands into statements`,
    prereqs: ["C02"], ext: [], sources: [G("Direct and Indirect Speech")],
  },
  {
    id: "C11", slug: "modals-non-finites", title: "Modals, Infinitives and Gerunds", group: "Verbs", tier: "core",
    oneLiner: t`Modals such as can, must, should and may add ability, duty or possibility and take a bare verb; some verbs take an infinitive (decide to go), some a gerund (avoid going), and a few both with a change in meaning`,
    prereqs: ["C02"], ext: [], sources: [G("Parts of Speech"), G("Sentence Completion")],
  },
  {
    id: "C12", slug: "clauses-correct-sentences", title: "Clauses and the Correct Sentence", group: "Sentences", tier: "core",
    oneLiner: t`A sentence is one or more clauses, each with a subject and a finite verb; a correct one has no dangling modifier, keeps parallel items in the same form, and puts words like only next to what they limit`,
    prereqs: [], ext: [], sources: [G("Correct Sentence Identification"), G("Sentence Completion"), G("Parts of Speech")],
  },
];
