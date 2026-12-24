import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`Find the error: *The skull bones of a woodpecker has a different chemical composition and density.* It reads smoothly at first. Why is it wrong?`,
    reveal: t`**Has** should be **have**. Cover the words *of a woodpecker* and read what is left: *the skull bones has* is plainly wrong. The singular *woodpecker* sits next to the verb, but the subject is *bones*, which is plural.`,
  },
  explanation: {
    intuition: [
      t`A verb **agrees** with its subject in number: a singular subject takes a singular verb, a plural subject a plural verb.`,
      t`With he, she, it or a singular noun, a present-tense verb usually ends in -s: the boy runs, the boys run.`,
      t`Be and have change too: is or are, was or were, has or have.`,
      t`The trap: the noun just before the verb is often not its subject.`,
      t`So find the **true subject** first, and only then choose the verb.`,
      t`A few words and pairs (each, either ... or, one of, the number of) follow rules of their own.`,
    ],
    formal: [
      {
        title: "Find the true subject",
        points: [
          t`The **true subject** is the word the verb tells about; find it before you choose the verb.`,
          t`An **of-phrase** usually just describes the subject: The list of items **is** on the desk.`,
          t`Other words in between change nothing either: The man who sold us these tickets **has** left.`,
          t`Test: cover the words in between, then read the subject with the verb: the man has left.`,
          t`Quantity words are different: after some of, most of, half of, all of and a lot of, the verb follows the noun after of.`,
          t`So: Most of the milk **is** sour, but most of the eggs **are** fresh.`,
        ],
        figure: {
          alt: "The sentence 'The list of items is on the desk' in four boxes: The list, of items, is, on the desk. A line runs from the box 'is' over the box 'of items' to an arrowhead on 'The list', marked agrees. Under 'of items' a note says: describes the list.",
          axes: "none",
          view: { x: [0, 10], y: [1.4, 5] },
          elements: [
            { kind: "box", at: [1.3, 2.8], w: 2.2, h: 0.7, label: "The list", tone: "good" },
            { kind: "box", at: [3.9, 2.8], w: 2.4, h: 0.7, label: "of items" },
            { kind: "box", at: [6, 2.8], w: 1.2, h: 0.7, label: "is", tone: "good" },
            { kind: "box", at: [8.25, 2.8], w: 2.7, h: 0.7, label: "on the desk" },
            { kind: "segment", from: [6, 3.15], to: [6, 4.1], tone: "good", step: 2 },
            { kind: "segment", from: [6, 4.1], to: [1.3, 4.1], tone: "good", step: 2 },
            { kind: "vector", from: [1.3, 4.1], to: [1.3, 3.2], tone: "good", step: 2 },
            { kind: "label", at: [3.65, 4.1], label: "agrees", labelAt: "n", tone: "muted", step: 2 },
            { kind: "label", at: [3.9, 2.35], label: "describes the list", labelAt: "s", tone: "muted", step: 2 },
          ],
        },
      },
      {
        title: "As well as, along with",
        points: [
          t`**As well as, along with, together with, with, in addition to** and **like** do not make a second subject.`,
          t`They add words to the first subject, so the verb follows it.`,
          t`Sunita, as well as her brothers, **plays** chess.`,
          t`The captain, with all his men, **was** taken prisoner.`,
          t`Only **and** joins two subjects into one plural subject: Sunita and her brothers **play** chess.`,
        ],
      },
      {
        title: "One of and the number of",
        points: [
          t`**One of** + a plural noun takes a singular verb, because the subject is one: One of my friends **lives** in Pune.`,
          t`The noun after one of stays plural: one of my friends, not one of my friend.`,
          t`**The number of** means the count, one figure, so its verb is singular.`,
          t`The number of cars on our road **has** doubled.`,
          t`**A number of** means many, so its verb is plural: A number of cars **were** parked outside.`,
        ],
      },
      {
        title: "Each, every, either, neither",
        points: [
          t`**Each, every, either** and **neither** take one at a time, so they take a singular verb.`,
          t`So do everyone, everybody, someone, anybody, nobody and no one: Everybody **knows** the answer.`,
          t`Each of, every one of + a plural noun is singular too: Each of the rooms **has** a fan.`,
          t`Formal English also uses a singular verb after either of and neither of: Neither of the answers **is** right.`,
          t`**Many a** + a singular noun is singular: Many a soldier **has** died for his country.`,
          t`But each after a plural subject leaves the verb plural: They each **have** a ticket.`,
        ],
      },
      {
        title: "Either ... or, neither ... nor",
        points: [
          t`With **either ... or** and **neither ... nor**, the verb agrees with the subject nearer to it.`,
          t`Neither the teacher nor the students **were** late.`,
          t`Neither the students nor the teacher **was** late.`,
          t`The same holds for plain **or** and for **not only ... but also**: Not only Ravi but also his friends **were** there.`,
          t`With pronouns too: Either you or he **is** wrong; either he or I **am** wrong.`,
          t`Putting the plural subject last makes the sentence read most naturally.`,
        ],
      },
      {
        title: "Subjects joined by and",
        points: [
          t`Two subjects joined by **and** make a plural subject: Ravi and Meena **are** cousins.`,
          t`A pair that names **one idea** takes a singular verb: Rice and curry **is** my favourite dish.`,
          t`So does a proverb's pair: Slow and steady **wins** the race.`,
          t`Two titles of **one person** are singular: The secretary and treasurer **has** resigned (one person holds both posts).`,
          t`With *the* before each title, they are two people: The secretary and the treasurer **have** resigned.`,
          t`**Each** or **every** before the pair makes it singular: Every boy and girl **was** given a prize.`,
        ],
      },
      {
        title: "Nouns that mislead",
        points: [
          t`**News** is singular, and so are subjects of study in -ics: mathematics, physics, economics.`,
          t`But an -ics word that does not name a subject of study can be plural: Statistics **is** a hard subject, but these statistics **are** wrong.`,
          t`A sum of money, a time or a distance taken as one amount is singular: Ten thousand rupees **is** a large sum.`,
          t`A title is singular even if it looks plural: *The Arabian Nights* **is** an interesting book.`,
          t`Things made of two parts are plural (scissors, trousers, spectacles), but with a pair of, the verb follows pair: A pair of scissors **is** here.`,
          t`The police, cattle and people are plural without an -s: The police **have** arrived.`,
        ],
      },
      {
        title: "Collective nouns",
        points: [
          t`A **collective noun** names a group: team, family, jury, committee, army, crowd.`,
          t`When the group acts as one unit, it takes a singular verb: The jury **has** given its verdict.`,
          t`Keep the pronoun in step with the verb: has ... its, not has ... their.`,
          t`British English may use a plural verb when the members act separately: The committee **were** divided.`,
          t`That plural use varies between writers; the singular, for a group acting as one, is correct everywhere.`,
        ],
      },
      {
        title: "There is, there are and who",
        points: [
          t`After **there**, the subject comes after the verb, so look ahead: There **is** a letter; there **are** two letters.`,
          t`A **relative pronoun** (who, which, that) takes the number of the noun it stands for, its **antecedent**.`,
          t`One of the boys who **play** cricket **is** my brother: who stands for boys (play), the main verb for one (is).`,
          t`In informal English you may hear who plays here; in the exam, follow the noun who stands for: who play.`,
          t`It is Asha who **sings** best: who stands for Asha, so sings is singular.`,
          t`The only one of the boys who **has** passed: who stands for the only one, so has is singular.`,
        ],
      },
    ],
    worked: {
      prompt: t`Choose the verbs: The coach, along with two of her players, (is / are) unwell, and either the doctor or the physiotherapists (has / have) to decide whether she travels.`,
      steps: [
        t`First blank: cover *along with two of her players*; it only adds words to the subject.`,
        t`The true subject is *the coach*, singular, so the verb is **is**.`,
        t`Second blank: with either ... or, the verb agrees with the nearer subject.`,
        t`The nearer subject is *the physiotherapists*, plural, so the verb is **have**.`,
      ],
      answer: t`The coach, along with two of her players, **is** unwell, and either the doctor or the physiotherapists **have** to decide whether she travels.`,
    },
    visualSpec: t`A sentence on cards: the student drags a cover over the words between the subject and the verb, and the verb card flips to the form that agrees.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Makes the verb agree with the noun nearest to it, not the true subject: across an of-phrase or other words in between (a time slot of fifteen minutes are, one of the cadets are, the number of applicants have).",
      remediation: "Cover the words between the subject and the verb, then read the two together: a time slot is, one of the cadets is, the number of applicants has.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M2",
      mistake: "Treats as well as, along with, together with and with like and, so makes the subject plural.",
      remediation: "Only and joins two subjects. As well as, along with and with add words to the first subject, so the verb follows it: The principal, along with the teachers, is attending.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Mixes up a number of and the number of: takes a number of as a single count, or the number of as 'many'.",
      remediation: "The number of is the count, one figure, so it takes a singular verb: the number has fallen. A number of means many: a number of cadets have joined.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Gives each, every, either, neither, everyone and many a a plural verb because they point to several people (each of the girls have, everyone know).",
      remediation: "Each, every, either, neither, everyone and many a take one at a time, so the verb is singular: each of the girls has, everyone knows, every one of them has.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "With either ... or and neither ... nor, uses a plural verb because two subjects are named, or a singular one because neither sounds singular, instead of following the nearer subject.",
      remediation: "With either ... or and neither ... nor, the verb agrees with the nearer subject: Neither the manager nor his assistants were there; either the guards or the officer is to blame.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M6",
      mistake: "Makes every pair joined by and plural, even a pair that names one idea (bread and butter, slow and steady) or one person.",
      remediation: "And usually makes a plural, but a pair that names one idea or one person takes a singular verb: Bread and butter is his breakfast; slow and steady wins the race.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Takes a noun that ends in -s as plural: news, mathematics, a title such as The Arabian Nights, a sum such as ten thousand rupees.",
      remediation: "News, subjects such as mathematics, titles and sums taken as one amount are singular: The news was a surprise; mathematics is his best subject.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C08-M8",
      mistake: "Takes a plural noun with no -s (the police, cattle), or a thing made of two parts (trousers, scissors), as singular.",
      remediation: "The police, cattle and people are plural, and so are things in two parts such as trousers and scissors: the police have arrived; his trousers are too long.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C08-M9",
      mistake: "Uses there is before a plural noun, or thinks there are is wrong, as if there were the subject.",
      remediation: "After there, the subject comes after the verb, so look ahead to it: there are several reasons; there are many reasons why.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M10",
      mistake: "Lets one in one of those ... who make the verb of the who-clause singular too (one of the cadets who has won).",
      remediation: "Who takes the number of the noun it stands for. In one of the cadets who have won medals, who stands for cadets, so have; the main verb agrees with one: is.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error: (a) Everyone knows that one of the cadets (b) who have won medals (c) is my cousin. If there is no error, choose No error.`,
      verify: { kind: "value", inputs: {  }, params: { q: "cadets" } },
      options: [
        { key: "A", text: t`(a) Everyone knows that one of the cadets`, correct: false, misconceptionId: "C08-M4", value: "a" },
        { key: "B", text: t`(b) who have won medals`, correct: false, misconceptionId: "C08-M10", value: "b" },
        { key: "C", text: t`(c) is my cousin.`, correct: false, misconceptionId: "C08-M1", value: "c" },
        { key: "D", text: t`No error`, correct: true, value: "no_error" },
      ],
      solution: {
        steps: [
          t`(a): everyone takes a singular verb, so *everyone knows* is right.`,
          t`(b): who stands for *the cadets*, plural, so *who have won medals* is right.`,
          t`(c): the main subject is *one*, singular, so *one ... is my cousin* is right.`,
          t`Every part agrees, so the answer is **No error**.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "authored" },
      stem: t`Choose the words that best fill the blank: ____ cadets from our school have joined the Navy this year.`,
      verify: { kind: "value", inputs: {  }, params: { q: "navy" } },
      options: [
        { key: "A", text: t`The number of`, correct: false, misconceptionId: "C08-M3", value: "the_number_of" },
        { key: "B", text: t`A number of`, correct: true, value: "a_number_of" },
        { key: "C", text: t`Every one of the`, correct: false, misconceptionId: "C08-M4", value: "every_one_of_the" },
        { key: "D", text: t`One of the`, correct: false, misconceptionId: "C08-M1", value: "one_of_the" },
      ],
      solution: {
        steps: [
          t`The verb is *have joined*, plural, so the subject must be plural.`,
          t`**A number of** means many, so *a number of cadets have joined* agrees.`,
          t`The number of (the count), one of and every one of all need a singular verb: *has joined*.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "authored" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "office" } },
      options: [
        { key: "A", text: t`Neither the manager nor his assistants were at the office.`, correct: true, value: "neither_nor_were" },
        { key: "B", text: t`The principal, along with the teachers, are attending the meeting.`, correct: false, misconceptionId: "C08-M2", value: "along_with_are" },
        { key: "C", text: t`His new trousers is too long for him.`, correct: false, misconceptionId: "C08-M8", value: "trousers_is" },
        { key: "D", text: t`Each of the girls have a bicycle of her own.`, correct: false, misconceptionId: "C08-M4", value: "each_have" },
      ],
      solution: {
        steps: [
          t`With neither ... nor, the verb agrees with the nearer subject, *his assistants*, so **were** is right.`,
          t`Along with does not make a plural: *the principal ... is attending*.`,
          t`*Trousers* is a plural noun, so *his new trousers are*; *each of the girls* takes *has*.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/grammar/2019 Sep 30de5447" },
      stem: t`Which one of the following sentences has an error of agreement?`,
      verify: { kind: "value", inputs: {  }, params: { q: "slot" } },
      options: [
        { key: "A", text: t`Bread and butter is his usual breakfast.`, correct: false, misconceptionId: "C08-M6", value: "bread_butter_is" },
        { key: "B", text: t`A time slot of fifteen minutes are allowed to each speaker.`, correct: true, value: "time_slot_are" },
        { key: "C", text: t`The police have arrested two men near the old railway station.`, correct: false, misconceptionId: "C08-M8", value: "police_have" },
        { key: "D", text: t`Mathematics is his best subject at school.`, correct: false, misconceptionId: "C08-M7", value: "mathematics_is" },
      ],
      solution: {
        steps: [
          t`Cover *of fifteen minutes*: *a time slot are allowed* is wrong, since the subject is *slot*.`,
          t`So **A time slot of fifteen minutes are allowed to each speaker** has the error: it should be *is allowed*.`,
          t`The rest are right: *police* is a plural noun (*have*), *mathematics* a singular one (*is*), and bread and butter is one dish (*is*).`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/spotting-errors/2026 Apr be32ec96" },
      stem: t`Which one of the following sentences is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ramesh" } },
      options: [
        { key: "A", text: t`Of all the players, it is Ramesh who plans with the utmost care.`, correct: true, value: "ramesh_who_plans" },
        { key: "B", text: t`There is several reasons for the delay in the results.`, correct: false, misconceptionId: "C08-M9", value: "there_is_several" },
        { key: "C", text: t`Either the guards or the officer on duty are to blame for the loss.`, correct: false, misconceptionId: "C08-M5", value: "either_or_are" },
        { key: "D", text: t`The news of his selection were a surprise to everyone.`, correct: false, misconceptionId: "C08-M7", value: "news_were" },
      ],
      solution: {
        steps: [
          t`Who stands for *Ramesh*, singular, not for *the players*, so **who plans** is right.`,
          t`After there the subject is *several reasons*, so *there are*.`,
          t`With either ... or, the nearer subject *the officer on duty* is singular: *is to blame*; news takes *was*.`,
        ],
      },
    },
    {
      id: "C08-Q6",
      source: { kind: "authored" },
      stem: t`Find the part of the sentence that has an error: (a) There are many reasons why (b) the number of applicants (c) have fallen by half this year. If there is no error, choose No error.`,
      verify: { kind: "value", inputs: {  }, params: { q: "applicants" } },
      options: [
        { key: "A", text: t`(a) There are many reasons why`, correct: false, misconceptionId: "C08-M9", value: "a" },
        { key: "B", text: t`(b) the number of applicants`, correct: false, misconceptionId: "C08-M3", value: "b" },
        { key: "C", text: t`(c) have fallen by half this year.`, correct: true, value: "c" },
        { key: "D", text: t`No error`, correct: false, misconceptionId: "C08-M1", value: "no_error" },
      ],
      solution: {
        steps: [
          t`(a): after there, the subject is *many reasons*, plural, so *there are* is right.`,
          t`(b) and (c): the subject is *the number*, the count, so its verb must be singular.`,
          t`So the error is in **(c)**: *have fallen by half* should be *has fallen by half*.`,
        ],
      },
    },
  ],
};
