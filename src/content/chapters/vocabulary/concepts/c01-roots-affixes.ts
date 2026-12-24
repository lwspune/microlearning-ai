import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`NDA 2018 asked for the word nearest in meaning to **interlocutor's** in: The confusion on the interlocutor's face was gratifying. The options: government officer, party worker, dialogist, revolutionary. Never met the word?`,
    reveal: t`Split it: inter- (between) + locu (speak) + -tor (one who). An interlocutor is one who speaks with another in a conversation: a dialogist.`,
  },
  explanation: {
    intuition: [
      t`Many hard English words are built from parts that came from Latin or Greek.`,
      t`A **root** is the core part that carries the meaning: *spec* means look, as in *inspect*.`,
      t`A **prefix** is a part put before the root: *re-* (back or again) turns *call* into *recall*.`,
      t`A **suffix** is a part put after it: *-less* (without) turns *care* into *careless*.`,
      t`Know the parts, and you can often work out a word you have never seen.`,
      t`The meaning then leads to its **synonym** (a word of the same meaning) and its **antonym** (a word of the opposite meaning).`,
    ],
    formal: [
      {
        title: "The method in four steps",
        points: [
          t`Step 1: split the word into its parts. *Incredible* is in- + cred + -ible.`,
          t`Step 2: give each part its meaning: in- means not, cred means believe, -ible means can be.`,
          t`Step 3: join the meanings. *Incredible* means that cannot be believed.`,
          t`Step 4: test that meaning in the sentence, because the sentence decides the sense.`,
          t`A part you don't know may sit in a word you do: *cred* is also in *credit* and *credible*.`,
          t`For an antonym, first strike out the options that mean the same as the word: they are a common trap.`,
        ],
        figure: {
          alt: "The word incredible split into three boxes joined by plus signs, in-, cred and -ible, with their meanings not, believe and can be below them, and an arrow down to the joined meaning: cannot be believed.",
          axes: "none",
          view: { x: [0, 10], y: [0, 5] },
          elements: [
            { kind: "box", at: [2.2, 4.2], w: 1.8, h: 0.75, label: "in-", step: 1 },
            { kind: "label", at: [3.35, 4.2], label: "+", labelAt: "e", step: 1 },
            { kind: "box", at: [5, 4.2], w: 1.8, h: 0.75, label: "cred", step: 1 },
            { kind: "label", at: [6.15, 4.2], label: "+", labelAt: "e", step: 1 },
            { kind: "box", at: [7.8, 4.2], w: 1.8, h: 0.75, label: "-ible", step: 1 },
            { kind: "label", at: [2.2, 3.7], label: "not", labelAt: "s", tone: "muted", step: 2 },
            { kind: "label", at: [5, 3.7], label: "believe", labelAt: "s", tone: "muted", step: 2 },
            { kind: "label", at: [7.8, 3.7], label: "can be", labelAt: "s", tone: "muted", step: 2 },
            { kind: "vector", from: [5, 2.95], to: [5, 1.85], step: 3 },
            { kind: "box", at: [5, 1.3], w: 4.8, h: 0.75, label: "cannot be believed", tone: "good", step: 3 },
          ],
        },
      },
      {
        title: "Negative prefixes give antonyms",
        points: [
          t`**in-** means not. It usually becomes **im-** before b, m or p, **il-** before l, and **ir-** before r.`,
          t`So *active*, *patient*, *legal* and *regular* become their antonyms *inactive*, *impatient*, *illegal* and *irregular*.`,
          t`**un-** also means not, and goes with many everyday words: *unkind*, *unjust*, *unaware*.`,
          t`**dis-** means not, apart or the reverse: *dishonest*, *disagree*, *dismount*.`,
          t`**mis-** means wrongly, and **mal-** means badly: *mislead*, *misuse*; *malpractice*, *malnutrition*.`,
          t`**a-** or **an-** (Greek) means without: *anarchy* is a state with no ruler or government; *amoral* means with no sense of right and wrong.`,
        ],
        figure: {
          alt: "A box, in- (not), with arrows to three boxes: im- before b, m or p; il- before l; ir- before r. Under them the examples impatient, illegal and irregular.",
          axes: "none",
          view: { x: [0, 10], y: [0, 5] },
          elements: [
            { kind: "box", at: [5, 4.3], w: 2.8, h: 0.75, label: "in- (not)", step: 1 },
            { kind: "vector", from: [4.1, 3.9], to: [2.2, 2.65], step: 1 },
            { kind: "vector", from: [5, 3.9], to: [5, 2.65], step: 1 },
            { kind: "vector", from: [5.9, 3.9], to: [7.8, 2.65], step: 1 },
            { kind: "box", at: [1.9, 2.25], w: 3, h: 0.75, label: "im- (b, m, p)", step: 1 },
            { kind: "box", at: [5, 2.25], w: 1.9, h: 0.75, label: "il- (l)", step: 1 },
            { kind: "box", at: [8.1, 2.25], w: 1.9, h: 0.75, label: "ir- (r)", step: 1 },
            { kind: "label", at: [1.9, 1.7], label: "impatient", labelAt: "s", tone: "muted", step: 2 },
            { kind: "label", at: [5, 1.7], label: "illegal", labelAt: "s", tone: "muted", step: 2 },
            { kind: "label", at: [8.1, 1.7], label: "irregular", labelAt: "s", tone: "muted", step: 2 },
          ],
        },
      },
      {
        title: "Prefixes of value and direction",
        points: [
          t`**bene-** means well or good: a *benefit* does good, and a *benefactor* gives help or money.`,
          t`**ex-** or **e-** means out: *exit*, *expel* (drive out), *emigrate* (leave one's country to live in another).`,
          t`**re-** means back or again, and **retro-** backwards: *recall*, *rebuild*, *retrospect* (a look back).`,
          t`**pre-** means before, and **pro-** forward: *prejudge*, *preview*; *proceed*, *progress*.`,
          t`**inter-** means between or among: an *interval* lies between two events; *international* means between nations.`,
          t`**contra-** or **counter-** means against: *contradict* (speak against), *counterattack*.`,
        ],
      },
      {
        title: "Latin roots of will and voice",
        points: [
          t`**vol** means will or wish: a *volunteer* acts by free will; *volition* is the power to choose.`,
          t`**fid** means trust or faith: *fidelity* is faithfulness; a *diffident* person lacks trust in their own ability.`,
          t`**voc** or **vok** means voice or call: *vocal*, *invoke* (call upon), *vocation* (a calling).`,
          t`**loqu** or **locu** means speak: an *eloquent* speaker speaks well; a *loquacious* one talks a lot.`,
          t`**spec** or **spic** means look: *inspect*, *spectator*, *conspicuous* (easy to see).`,
          t`**mort** means death: *mortal* (bound to die), *immortal* (never dying), *mortuary*.`,
        ],
      },
      {
        title: "Roots of birth, luck and people",
        points: [
          t`**gen** means birth or kind: *genesis* (a beginning), *generation*, *congenital* (present from birth).`,
          t`**greg** means flock or herd: a *congregation* is a gathering; to *segregate* is to set apart.`,
          t`**hap** (from Old Norse) means luck or chance: *happen*, *mishap*, *perhaps*.`,
          t`**anthrop** (Greek) means human being: *anthropology* is the study of humans.`,
          t`**phil** (Greek) means love: *philosophy* is the love of wisdom; a *bibliophile* loves books.`,
          t`**miso-** (Greek) means hate, mis- before a vowel: a *misogynist* hates women. It is not the English mis-, wrongly.`,
        ],
      },
      {
        title: "Suffixes",
        points: [
          t`A suffix mostly sets the word's class (noun, verb or adjective); some also add a meaning.`,
          t`**-less** means without: *careless*, *harmless*, *boundless* (with no limits).`,
          t`**-ful** and **-ous** mean full of: *joyful*, *courageous*, *perilous* (full of danger).`,
          t`**-able** or **-ible** means can be: *readable*, *visible*, *curable*.`,
          t`**-cide** means killing: a *pesticide* kills pests; *homicide* is the killing of a person.`,
          t`**-phobia** means fear: *acrophobia* is a fear of heights; *claustrophobia*, a fear of closed spaces.`,
        ],
      },
      {
        title: "Where the method fails",
        points: [
          t`The parts give a first guess; the sentence has the last word.`,
          t`Words drift: *terrific* shares its root with *terror* and once meant causing terror; now it usually means very good or very great.`,
          t`*Nice* comes from Latin *nescius*, not knowing, and once meant foolish; today it means pleasant.`,
          t`Some words only look like a familiar part: *malleable* (easily shaped) comes from Latin malleus, a hammer, not mal-.`,
          t`And in- is not always not: it can mean in or into, so *inflammable* means easily set on fire, like *flammable*.`,
          t`So split the word, make a guess, then read the sentence again and pick the option that fits it.`,
        ],
      },
    ],
    worked: {
      prompt: t`NDA 2022: choose the word most nearly opposite in meaning to **irrefutable** in: The scholar quoted irrefutable evidence for her thesis. The options: overwhelming, undeniable, certain, questionable.`,
      steps: [
        t`Split it: ir- + refute + -able. Before r, in- becomes ir-, so ir- means not.`,
        t`To **refute** is to prove wrong, and -able means can be. So *irrefutable* means that cannot be proved wrong.`,
        t`The opposite is evidence that can be doubted.`,
        t`Strike out *undeniable*, *certain* and *overwhelming*: they mean the same as irrefutable, or nearly so.`,
      ],
      answer: t`questionable`,
    },
    visualSpec: t`A word builder: drag prefix, root and suffix tiles together to see the meaning grow, then flip the prefix to see the antonym.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Picks the option that looks or sounds most like the tested word (indigent for indigenous, helpless for hapless), though it means something else.",
      remediation: "Look-alike words are traps. Split both words into their parts and compare their meanings, not their spellings.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Mixes up the direction: gives a word of the opposite meaning when a synonym is asked, or a word of the same meaning when an antonym is asked.",
      remediation: "Read the question again: nearest in meaning wants the same sense, opposite wants the reverse. Strike out the wrong kind first.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Settles for a word that fits the sentence's topic or a nearby sense, not the word's own meaning (heroic for an indelible impression, natural for indigenous, a cynic for a hater of mankind).",
      remediation: "Work out the word's own meaning from its parts, then pick the option with that meaning, not one that only fits the topic.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Reads in- as not where it means in or within, so takes indigenous as not native.",
      remediation: "in- can also mean in, into or within, as in inhale and inflammable. Indigenous is indi- (within) + gen (birth): native to the place.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Reads one part and ignores the rest: drops the negative prefix, stops at the root, or decodes the root without its prefix.",
      remediation: "Every part counts. Give the prefix, the root and the suffix each its meaning, then join all of them.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Trusts the parts' old literal meaning over the sentence, for a word whose sense has drifted (egregious as outstanding in a good sense).",
      remediation: "Some words have drifted from their parts. Egregious once meant standing out from the flock; now it means outstandingly bad. Let the sentence decide.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/vocabulary/2025 Apr 8dc1fbb8" },
      stem: t`Choose the word nearest in meaning to the word in bold. The brave soldiers left an **indelible** impression on the people of the land.`,
      verify: { kind: "value", inputs: {  }, params: { q: "indelible" } },
      options: [
        { key: "A", text: t`erasable`, correct: false, misconceptionId: "C01-M5", value: "erasable" },
        { key: "B", text: t`permanent`, correct: true, value: "permanent" },
        { key: "C", text: t`heroic`, correct: false, misconceptionId: "C01-M3", value: "heroic" },
        { key: "D", text: t`inedible`, correct: false, misconceptionId: "C01-M1", value: "inedible" },
      ],
      solution: {
        steps: [
          t`Split it: in- (not) + del (wipe out, as in *delete*) + -ible (can be).`,
          t`So *indelible* means that cannot be wiped out or removed.`,
          t`An indelible impression is a permanent one. *Erasable* is its opposite, and *inedible* only looks like it.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/vocabulary/2017 Sep 8c81c6aa" },
      stem: t`Choose the word most nearly opposite in meaning to the word in bold. This TV has many **indigenous** components.`,
      verify: { kind: "value", inputs: {  }, params: { q: "indigenous" } },
      options: [
        { key: "A", text: t`native`, correct: false, misconceptionId: "C01-M4", value: "native" },
        { key: "B", text: t`indigent`, correct: false, misconceptionId: "C01-M1", value: "indigent" },
        { key: "C", text: t`unnatural`, correct: false, misconceptionId: "C01-M3", value: "unnatural" },
        { key: "D", text: t`foreign`, correct: true, value: "foreign" },
      ],
      solution: {
        steps: [
          t`Split it: indi- (an old form of in-, within) + gen (birth) + -ous.`,
          t`*Indigenous* means born or made within the place: native, here made in India.`,
          t`Its opposite is *foreign*. *Indigent* (very poor) only looks like it.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/vocabulary/2026 Sep 845e3380" },
      stem: t`Choose the word nearest in meaning to the word in bold. The judge ruled on the **egregious** violations of human rights by the authorities.`,
      verify: { kind: "value", inputs: {  }, params: { q: "egregious" } },
      options: [
        { key: "A", text: t`gregarious`, correct: false, misconceptionId: "C01-M1", value: "gregarious" },
        { key: "B", text: t`concealed`, correct: false, misconceptionId: "C01-M2", value: "concealed" },
        { key: "C", text: t`flagrant`, correct: true, value: "flagrant" },
        { key: "D", text: t`distinguished`, correct: false, misconceptionId: "C01-M6", value: "distinguished" },
      ],
      solution: {
        steps: [
          t`Split it: e- (out) + greg (flock). Once it meant standing out from the flock.`,
          t`The word has drifted: today *egregious* means outstandingly bad.`,
          t`Violations of rights are bad, so the sentence wants *flagrant*: openly and shockingly bad.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/vocabulary/2022 Sep 0bd77854" },
      stem: t`Choose the word most nearly opposite in meaning to the word in bold. The novel depicts the **hapless** status of certain sections of society.`,
      verify: { kind: "value", inputs: {  }, params: { q: "hapless" } },
      options: [
        { key: "A", text: t`fortunate`, correct: true, value: "fortunate" },
        { key: "B", text: t`helpless`, correct: false, misconceptionId: "C01-M1", value: "helpless" },
        { key: "C", text: t`rural`, correct: false, misconceptionId: "C01-M3", value: "rural" },
        { key: "D", text: t`wretched`, correct: false, misconceptionId: "C01-M2", value: "wretched" },
      ],
      solution: {
        steps: [
          t`Split it: hap (luck) + -less (without). *Hapless* means unlucky.`,
          t`Its opposite is *fortunate*.`,
          t`*Wretched* is close to hapless in sense, and *helpless* (unable to help oneself) only looks like it, so neither is its opposite.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/vocabulary/practice dc51cdfc" },
      stem: t`Choose the one word for: **one who hates mankind**.`,
      verify: { kind: "value", inputs: {  }, params: { q: "misanthrope" } },
      options: [
        { key: "A", text: t`misanthrope`, correct: true, value: "misanthrope" },
        { key: "B", text: t`anthropologist`, correct: false, misconceptionId: "C01-M5", value: "anthropologist" },
        { key: "C", text: t`cynic`, correct: false, misconceptionId: "C01-M3", value: "cynic" },
        { key: "D", text: t`philanthropist`, correct: false, misconceptionId: "C01-M2", value: "philanthropist" },
      ],
      solution: {
        steps: [
          t`miso- (Greek, hate; mis- before a vowel) + anthrop (human being) gives *misanthrope*: one who hates mankind.`,
          t`A *philanthropist* loves mankind, and an *anthropologist* studies it.`,
          t`A *cynic* distrusts people's motives but need not hate them.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/vocabulary/2022 Apr 801f0410" },
      stem: t`Choose the word most nearly opposite in meaning to the word in bold. She is a **benevolent** individual.`,
      verify: { kind: "value", inputs: {  }, params: { q: "benevolent" } },
      options: [
        { key: "A", text: t`charitable`, correct: false, misconceptionId: "C01-M2", value: "charitable" },
        { key: "B", text: t`malevolent`, correct: true, value: "malevolent" },
        { key: "C", text: t`unwilling`, correct: false, misconceptionId: "C01-M5", value: "unwilling" },
        { key: "D", text: t`ambivalent`, correct: false, misconceptionId: "C01-M1", value: "ambivalent" },
      ],
      solution: {
        steps: [
          t`Split it: bene- (well) + vol (wish). *Benevolent* means wishing others well: kind.`,
          t`Change bene- to mal- (badly): *malevolent* means wishing others harm.`,
          t`*Charitable* means nearly the same as benevolent, so it is not the opposite.`,
        ],
      },
    },
  ],
};
