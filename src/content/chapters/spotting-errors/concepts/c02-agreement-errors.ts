import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`An NDA paper (2018) gave: *(a) This view has been taken (b) by one of the ablest persons (c) who has written on this subject. (d) No error*. It reads smoothly. Is there an error?`,
    reveal: t`Yes, in (c). *Who* stands for *the ablest persons*, plural: of all the persons who **have** written on it, he is one of the ablest. So *who has written* should be *who have written*.`,
  },
  explanation: {
    intuition: [
      t`An **agreement error** is a verb or pronoun whose number, one or more than one, does not match its noun.`,
      t`It is one of NDA's commonest errors, and among the hardest to hear.`,
      t`The setter puts a noun of the other number just before the verb, so the wrong verb sounds right.`,
      t`So do not listen for it: find each verb's own subject, then read the two together.`,
      t`Five quick tests cover almost every case: cover the middle, the head noun, one and each, or and there, who and the pronoun.`,
      t`Then mark the part that holds the faulty verb or pronoun.`,
    ],
    formal: [
      {
        title: "Where agreement errors hide",
        points: [
          t`Agreement errors usually sit where a verb or pronoun is far from its noun, or a decoy noun stands near it.`,
          t`The setter splits them across parts: *(a) The toll (b) of the floods (c) have risen*.`,
          t`The plural *floods* sits just before the verb, so the ear accepts *floods have* and passes it.`,
          t`The verb's subject is *toll*, singular, so the part *have risen* holds the error: *has risen*.`,
          t`Other hiding places: after *or* and *nor*, after *there*, in a who-clause and in a later pronoun.`,
          t`Mark the part with the faulty verb or pronoun, not the part that holds its subject.`,
        ],
        figure: {
          alt: "The sentence 'The toll of the floods have risen' in three boxes, one per part: The toll, of the floods, have risen. Above, a dashed line runs from 'have risen' to 'of the floods', marked: the ear hears floods have. Below, a solid line runs from 'have risen' back to 'The toll', marked: the subject is toll, so has risen.",
          axes: "none",
          view: { x: [0, 10], y: [0.9, 5.2] },
          elements: [
            { kind: "box", at: [1.4, 2.9], w: 2.2, h: 0.7, label: "The toll", tone: "good", step: 2 },
            { kind: "box", at: [4.6, 2.9], w: 3.3, h: 0.7, label: "of the floods", step: 2 },
            { kind: "box", at: [8.1, 2.9], w: 2.7, h: 0.7, label: "have risen", tone: "bad", step: 2 },
            { kind: "segment", from: [8.1, 3.25], to: [8.1, 4], dashed: true, tone: "bad", step: 3 },
            { kind: "segment", from: [8.1, 4], to: [5.2, 4], dashed: true, tone: "bad", step: 3 },
            { kind: "vector", from: [5.2, 4], to: [5.2, 3.3], tone: "bad", step: 3 },
            { kind: "label", at: [6.65, 4], label: "ear: floods have", labelAt: "n", tone: "muted", step: 3 },
            { kind: "segment", from: [8.1, 2.55], to: [8.1, 1.8], tone: "good", step: 4 },
            { kind: "segment", from: [8.1, 1.8], to: [1.4, 1.8], tone: "good", step: 4 },
            { kind: "vector", from: [1.4, 1.8], to: [1.4, 2.5], tone: "good", step: 4 },
            { kind: "label", at: [4.75, 1.8], label: "subject: toll, so has risen", labelAt: "s", tone: "muted", step: 4 },
          ],
        },
      },
      {
        title: "Test 1: cover the middle",
        points: [
          t`Cover every word between the subject and its verb: an of-phrase, a who-clause, *as well as*, *along with*, *with*.`,
          t`Read what is left: *the toll ... have risen* fails at once.`,
          t`A pair of commas often marks the words to cover: *The minister, as well as his advisers, has*.`,
          t`NDA 2023: *layers of sediments builds up*: cover *of sediments*, read *layers builds*, so it must be *build*.`,
          t`The test works the other way too: a plural subject keeps its plural verb across a singular noun: *the walls of the room need paint*.`,
        ],
      },
      {
        title: "Test 2: find the head noun",
        points: [
          t`In a phrase such as *the quality of the roads*, the **head noun** is the one before *of*: *quality*.`,
          t`Ask *the what?*: the pile of books is a pile, so *the pile of books is missing*.`,
          t`Exception: after *a lot of*, *most of*, *some of*, *half of* and *all of*, the noun after *of* decides.`,
          t`So *a lot of the work is done*, but *a lot of the players are tired*.`,
          t`*The number of guests is* 500 (one count); *a number of guests are* here (many).`,
        ],
      },
      {
        title: "Test 3: one, each, either",
        points: [
          t`*One of*, *each of*, *every one of*, *either of* and *neither of* point to one person or thing at a time.`,
          t`Circle that word: it is the subject, not the plural noun after *of*, so the verb is singular (in formal English).`,
          t`*One of the girls is*; *each of these chairs is broken*; *neither of the letters was useful*.`,
          t`The noun after *of* stays plural: *one of my friends*, never *one of my friend*.`,
          t`Trap: *they each have a ticket* is right, because *they* is the subject and *each* only follows it.`,
        ],
      },
      {
        title: "Test 4: or, nor and there",
        points: [
          t`With *or*, *either ... or* and *neither ... nor*, the verb follows the subject nearer to it.`,
          t`*Either Ankit or Jyoti has done this*; *either he or I am wrong*.`,
          t`*Neither the coach nor the players were late*: the nearer subject, *players*, is plural.`,
          t`After **there**, the subject comes after the verb, so look ahead: *there is a reason*; *there are two reasons*.`,
          t`So with *or* and *nor* the deciding noun usually comes just before the verb; with *there*, just after it.`,
        ],
      },
      {
        title: "Test 5: who and the pronoun",
        points: [
          t`*Who*, *which* and *that* take the number of the noun they stand for: *one of those writers who have won*, but *one ... is*.`,
          t`In speech the singular is often heard (*one of those who never gives up*), but written English and NDA take the plural.`,
          t`But *who* is singular when it stands for one: *It is Ramesh who plans the trips*; *the only one of the boys who has passed*.`,
          t`A later pronoun matches its noun: *neither the coach nor the players ... their bats*; *each of the girls ... her*.`,
          t`Modern grammars (Swan, Oxford, Cambridge) accept *their* after *everyone*; Wren and Martin want *his or her*.`,
          t`NDA 2022 keyed *their* as the error in *Every person ... for their convictions*, so mark it only when no other part is wrong.`,
        ],
      },
      {
        title: "Traps: nouns that look plural",
        points: [
          t`Some nouns end in *-s* but take a singular verb: *news*, and subjects such as *mathematics*, *physics* and *economics*.`,
          t`A sum, a time or a distance taken as one amount is singular: NDA 2023 keyed *Ten thousand dollars is the prize money* as correct.`,
          t`A title is one book: *The Arabian Nights is* an interesting book.`,
          t`The reverse trap: *scissors*, *trousers* and *the police* take a plural verb, though *a pair of scissors is*.`,
          t`Before you mark one of these, check the noun, not the sound of the verb.`,
        ],
      },
      {
        title: "The routine, part by part",
        points: [
          t`Underline every verb in the sentence, and every pronoun that points back to a noun.`,
          t`For each one, find its noun with the five tests.`,
          t`Read the noun and the verb together, with the middle covered.`,
          t`If they clash, mark the part with the verb or pronoun.`,
          t`If every pair matches and the other checks pass, choose No error.`,
        ],
      },
    ],
    worked: {
      prompt: t`Find the error, if any: (a) Each of the girls in the choir (b) have been asked to bring (c) her own songbook. (d) No error`,
      steps: [
        t`The verb is *have been asked* in (b); its subject is in (a).`,
        t`Test 3: circle *each*. Each of the girls counts one at a time, so the subject is singular.`,
        t`Cover *of the girls in the choir*: *each have been asked* fails; it must be *has been asked*.`,
        t`The pronoun in (c), *her*, matches *each*, one girl, so (c) is right.`,
      ],
      answer: t`(b): Each of the girls in the choir **has** been asked to bring her own songbook.`,
    },
    visualSpec: t`A sentence in three part tiles: the student drags a line from each verb to the noun it agrees with, and a wrong link to a decoy noun flashes red.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Makes the verb agree with the noun just before it, across an of-phrase or an as well as phrase (the taste of the meals have; the minister, as well as his advisers, have).",
      remediation: "Cover the words between the subject and the verb, then read the two together: the taste has got worse; the minister has approved.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C02-M2",
      mistake: "Covers every of-phrase, even after a lot of, most of, some of and half of, so takes a lot of the cadets as singular (a lot of the cadets feels).",
      remediation: "After a lot of, most of, some of, half of and all of, the noun after of decides the verb: a lot of the cadets feel; a lot of the work is done.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C02-M3",
      mistake: "Gives one of + a plural noun a plural verb, because the noun next to the verb is plural (one of the boys have won).",
      remediation: "One of picks out one, so its verb is singular: one of the boys has won. The noun after of stays plural.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C02-M4",
      mistake: "Gives each of, every one of, either of and neither of + a plural noun a plural verb (each of her coaches say; every one of the secretaries have).",
      remediation: "Each, every one, either and neither count one at a time, so the verb is singular: each of her coaches says; every one of them has read it.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C02-M5",
      mistake: "With either ... or and neither ... nor, follows the first subject, or uses a singular verb because neither sounds singular, instead of the nearer subject (neither the captain nor his players was told).",
      remediation: "With or, either ... or and neither ... nor, the verb agrees with the subject nearer to it: neither the captain nor his players were told.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C02-M6",
      mistake: "Thinks a pronoun after each of the students or everyone must be plural, since the group is many, so marks his or her as wrong.",
      remediation: "Each and everyone are singular, so his or her is correct after them: each of the students brings his or her own copy.",
      fallback: { kind: "ext", topic: "pronoun agreement" },
    },
    {
      id: "C02-M7",
      mistake: "Treats there as the subject, so thinks the verb after there is singular even before a plural noun (marks there were two new rules as wrong).",
      remediation: "There is not the subject; the subject comes after the verb, so look ahead to it: there were two new rules; there is one rule.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C02-M8",
      mistake: "Gives the verb in a who-clause the number of one, not of the plural noun who stands for (one of those athletes who never gives up; one of the boys who sits).",
      remediation: "Who takes the number of the noun it stands for: in one of those athletes who never give up, who stands for athletes, so give.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C02-M9",
      mistake: "Takes a singular noun that ends in -s as plural: news, mathematics, physics, a sum such as ten thousand rupees.",
      remediation: "News, subjects such as mathematics and a sum taken as one amount are singular: the news was a shock; mathematics is taught daily.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
    {
      id: "C02-M10",
      mistake: "Spots the clash but marks the part that holds the subject, or the noun who stands for, instead of the part with the faulty verb.",
      remediation: "The subject sets the rule and is right; the verb that fails to match it is wrong. Mark the part with the faulty verb or pronoun.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M11",
      mistake: "Thinks one of takes a singular noun, so marks one of the boys as wrong (wants one of the boy, as in one of my friend).",
      remediation: "One of picks one from many, so the noun after it is plural: one of the boys; only the verb is singular.",
      fallback: { kind: "ext", topic: "subject-verb agreement" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) A lot of the cadets in the hostel feel (b) that the taste of the meals (c) have got worse this term.`,
      verify: { kind: "value", inputs: {  }, params: { q: "meals" } },
      options: [
        { key: "A", text: t`(a) A lot of the cadets in the hostel feel`, correct: false, misconceptionId: "C02-M2", value: "part_a" },
        { key: "B", text: t`(b) that the taste of the meals`, correct: false, misconceptionId: "C02-M10", value: "part_b" },
        { key: "C", text: t`(c) have got worse this term.`, correct: true, value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C02-M1", value: "no_error" },
      ],
      solution: {
        steps: [
          t`Cover *of the meals*: *the taste ... have got worse* fails, so the verb must be *has got worse*.`,
          t`*A lot of the cadets in the hostel feel* is right: after *a lot of*, the noun after of, *cadets*, decides.`,
          t`So the error is in the part *have got worse this term*; the part with *taste* is right.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Kavita is one of those athletes who (b) never gives up, (c) and each of her coaches says so.`,
      verify: { kind: "value", inputs: {  }, params: { q: "athletes" } },
      options: [
        { key: "A", text: t`(a) Kavita is one of those athletes who`, correct: false, misconceptionId: "C02-M10", value: "part_a" },
        { key: "B", text: t`(b) never gives up,`, correct: true, value: "part_b" },
        { key: "C", text: t`(c) and each of her coaches says so.`, correct: false, misconceptionId: "C02-M4", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C02-M8", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Who* stands for *those athletes*, plural: of the athletes who never give up, Kavita is one.`,
          t`So *who never gives up* should be *who never give up*: the error is in *never gives up*.`,
          t`*Each of her coaches says so* is right: each counts one at a time.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Neither the captain nor his players was told (b) that there were two new rules, (c) and the news was a shock to all.`,
      verify: { kind: "value", inputs: {  }, params: { q: "captain" } },
      options: [
        { key: "A", text: t`(a) Neither the captain nor his players was told`, correct: true, value: "part_a" },
        { key: "B", text: t`(b) that there were two new rules,`, correct: false, misconceptionId: "C02-M7", value: "part_b" },
        { key: "C", text: t`(c) and the news was a shock to all.`, correct: false, misconceptionId: "C02-M9", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C02-M5", value: "no_error" },
      ],
      solution: {
        steps: [
          t`With neither ... nor, the verb follows the nearer subject, *his players*, plural: *were told*.`,
          t`So the part *Neither the captain nor his players was told* has the error.`,
          t`*There were two new rules* is right, since the subject is *rules*, and *news* takes *was*.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) Each of the students has to bring (b) his or her own copy of the book, (c) because mathematics is taught from it daily.`,
      verify: { kind: "value", inputs: {  }, params: { q: "students" } },
      options: [
        { key: "A", text: t`(a) Each of the students has to bring`, correct: false, misconceptionId: "C02-M4", value: "part_a" },
        { key: "B", text: t`(b) his or her own copy of the book,`, correct: false, misconceptionId: "C02-M6", value: "part_b" },
        { key: "C", text: t`(c) because mathematics is taught from it daily.`, correct: false, misconceptionId: "C02-M9", value: "part_c" },
        { key: "D", text: t`No error`, correct: true, value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Each of the students has to bring*: each is singular, so *has* is right.`,
          t`*His or her own copy* matches *each*, one student at a time, so it is right.`,
          t`*Mathematics is taught* is right, since mathematics is one subject. Every part passes: **No error**.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) One of the boys (b) who sit behind me (c) have won a scholarship.`,
      verify: { kind: "value", inputs: {  }, params: { q: "boys" } },
      options: [
        { key: "A", text: t`(a) One of the boys`, correct: false, misconceptionId: "C02-M11", value: "part_a" },
        { key: "B", text: t`(b) who sit behind me`, correct: false, misconceptionId: "C02-M8", value: "part_b" },
        { key: "C", text: t`(c) have won a scholarship.`, correct: true, value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C02-M3", value: "no_error" },
      ],
      solution: {
        steps: [
          t`*Who sit behind me*: *who* stands for *the boys*, plural, so *sit* is right.`,
          t`The main subject is *one*, so its verb must be singular: *has won*, not *have won*.`,
          t`So the error is in *have won a scholarship*; the part with *one of the boys* is right.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error. If there is none, choose No error. (a) The minister, as well as his key advisers, (b) have approved the draft, (c) which every one of the secretaries has read.`,
      verify: { kind: "value", inputs: {  }, params: { q: "minister" } },
      options: [
        { key: "A", text: t`(a) The minister, as well as his key advisers,`, correct: false, misconceptionId: "C02-M10", value: "part_a" },
        { key: "B", text: t`(b) have approved the draft,`, correct: true, value: "part_b" },
        { key: "C", text: t`(c) which every one of the secretaries has read.`, correct: false, misconceptionId: "C02-M4", value: "part_c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C02-M1", value: "no_error" },
      ],
      solution: {
        steps: [
          t`Cover *as well as his key advisers*: *the minister have approved* fails; it must be *has approved*.`,
          t`So the error is in *have approved the draft*; the subject's part is right.`,
          t`*Every one of the secretaries has read* is right: every one counts one at a time.`,
        ],
      },
    },
  ],
};
