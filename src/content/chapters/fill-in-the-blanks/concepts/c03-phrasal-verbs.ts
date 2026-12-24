import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c03: Concept = {
  id: "C03",
  status: "approved",
  hook: {
    prompt: t`An NDA paper in 2026 gave: 'The car tended to ____ every time the rains decided to ____.' The options paired act up or act out with come down or come in. Which pair fits?`,
    reveal: t`Rain falls, and down's usual sense is downward, so the rains **come down**. The particle does not help with the car: **act up** simply means to stop working properly, said of a machine, while act out means to show feelings through actions. So: act up; come down.`,
  },
  explanation: {
    intuition: [
      t`A **phrasal verb** is a verb with a **particle**, a small word such as up, down, out or off.`,
      t`Together they often mean something new: **put off** means postpone, and **give in** means surrender.`,
      t`The verb alone does not tell you: put off, put out and put up with mean three different things.`,
      t`Like an idiom (see Idioms and Phrases), learn each one whole, with its one-word meaning.`,
      t`In a blank, the four options often share one verb, so the particle decides the answer.`,
      t`Swap in the one-word meaning and read the sentence: if it makes sense, the option fits.`,
    ],
    formal: [
      {
        title: "What the particle usually adds",
        points: [
          t`Common particles have usual senses; they are a guide that helps you guess, not a rule.`,
          t`**up**: upward (pick up, stand up), or completely (use up, eat up, fill up).`,
          t`**down**: downward (come down), less (slow down, cut down) or onto paper (write down, note down).`,
          t`**out**: outward (go out, take out), to the end or gone (run out, wear out), or into view (find out).`,
          t`**off**: away (set off, see off, take off), or stopped and cancelled (switch off, call off).`,
          t`Many break the pattern: give in, make up, take after and put up with must be learnt as they are.`,
        ],
        figure: {
          alt: "Four rows. up, with an arrow pointing up: upward; completely. down, with an arrow pointing down: downward; less; on paper. out, with an arrow leaving a small box: outward; to the end; into view. off, with an arrow moving away from an upright line: away; stopped, cancelled.",
          axes: "none",
          view: { x: [0, 11], y: [0.4, 5.3] },
          elements: [
            { kind: "box", at: [1, 4.7], w: 1.5, h: 0.7, label: "up", step: 2 },
            { kind: "vector", from: [2.9, 4.3], to: [2.9, 5.1], step: 2, tone: "good" },
            { kind: "label", at: [3.9, 4.7], label: "upward; completely", labelAt: "e", step: 2 },
            { kind: "box", at: [1, 3.5], w: 1.5, h: 0.7, label: "down", step: 3 },
            { kind: "vector", from: [2.9, 3.9], to: [2.9, 3.1], step: 3, tone: "good" },
            { kind: "label", at: [3.9, 3.5], label: "downward; less; on paper", labelAt: "e", step: 3 },
            { kind: "box", at: [1, 2.3], w: 1.5, h: 0.7, label: "out", step: 4 },
            { kind: "box", at: [2.5, 2.3], w: 0.6, h: 0.6, step: 4 },
            { kind: "vector", from: [2.5, 2.3], to: [3.2, 2.3], step: 4, tone: "good" },
            { kind: "label", at: [3.9, 2.3], label: "outward; to the end; into view", labelAt: "e", step: 4 },
            { kind: "box", at: [1, 1.1], w: 1.5, h: 0.7, label: "off", step: 5 },
            { kind: "segment", from: [2.3, 0.75], to: [2.3, 1.45], step: 5 },
            { kind: "vector", from: [2.45, 1.1], to: [3.2, 1.1], step: 5, tone: "good" },
            { kind: "label", at: [3.9, 1.1], label: "away; stopped, cancelled", labelAt: "e", step: 5 },
          ],
        },
      },
      {
        title: "Four steps for a blank",
        points: [
          t`**Step 1:** read the whole sentence and find the clue to the blank.`,
          t`**Step 2:** predict a plain one-word meaning, such as escape, cancel or reduce.`,
          t`**Step 3:** if the options share a verb, compare their particles: the particle carries the difference.`,
          t`**Step 4:** replace each option with its one-word meaning and read the sentence again.`,
          t`Keep the one that fits every clue; a near meaning, such as delay for cancel, is the usual trap.`,
          t`Example: 'The thief got ____ before the police arrived': predict escaped; get away means escape.`,
        ],
      },
      {
        title: "Cancel, delay and refuse",
        points: [
          t`**call off**: cancel (a match, a strike, a search).`,
          t`**put off**: postpone; the event is moved to a later time.`,
          t`**hold off**: delay (a decision or a move), waiting for a better time.`,
          t`**turn down**: refuse (an offer, a request or a person).`,
          t`**back out**: withdraw from something already agreed, such as a deal.`,
          t`**give in**: surrender, or agree at last to something under pressure.`,
        ],
      },
      {
        title: "Start, end and fail",
        points: [
          t`**break out**: start suddenly (a war, a fire, a disease).`,
          t`**set up**: establish (a firm, a school, a committee).`,
          t`**give up**: quit (a habit or an attempt).`,
          t`**fall through**: fail to happen; the plan is never carried out.`,
          t`**break down**: stop working (a machine), fail (talks), or lose control and weep (a person).`,
          t`**wind up**: end (a meeting), or close (a business).`,
        ],
      },
      {
        title: "Find, get and confirm",
        points: [
          t`**look into**: investigate (a complaint, a case).`,
          t`**come across**: find or meet by chance; **come upon** is a more formal way to say it.`,
          t`**come by**: obtain, usually something hard to get: good jobs are hard to come by.`,
          t`**find out**: discover (a fact or the truth).`,
          t`**bear out**: confirm; the facts bore out her story.`,
          t`**carry out**: perform (a task, an order, a test).`,
        ],
      },
      {
        title: "People and feelings",
        points: [
          t`**take after**: resemble an older relative, such as a parent.`,
          t`**look up to**: respect and admire.`,
          t`**look down on**: think oneself better than someone; regard them as inferior.`,
          t`**put up with**: tolerate something or someone unpleasant.`,
          t`**ask after**: enquire how someone is, especially about their health.`,
          t`**bring up**: rear (a child), or raise (a subject in talk).`,
        ],
      },
      {
        title: "Force, escape and arrival",
        points: [
          t`**get away**: escape (from a place or a person).`,
          t`**run over**: knock down and drive over, said of a vehicle.`,
          t`**pull down**: demolish (a building).`,
          t`**blow up**: explode, or destroy by an explosion (a bridge, a building).`,
          t`**put out**: extinguish (a fire, a cigarette, a light).`,
          t`**turn up**: arrive or appear, often when not expected.`,
        ],
      },
    ],
    worked: {
      prompt: t`Choose the phrasal verb that fills the blank: 'The old cinema was no longer safe, so the city had it ____.' The options are pulled up, pulled down, pulled off and pulled through.`,
      steps: [
        t`The clue is 'no longer safe': an unsafe building is knocked to the ground.`,
        t`Predict one word: demolished.`,
        t`All four options share pull, so compare the particles: down's usual sense, downward, points to the ground.`,
        t`Pulled down means demolished; test it: 'the city had it pulled down'. It reads true.`,
        t`Pull up is said of a vehicle that stops; pull off means to succeed at something hard; pull through means to recover from an illness.`,
      ],
      answer: t`pulled down`,
    },
    visualSpec: t`A verb card with four particle tiles: dropping up, down, out or off beside it shows an arrow for the particle's sense and the one-word meaning of the pair.`,
  },
  misconceptions: [
    {
      id: "C03-M1",
      mistake: "Reads the verb and particle word by word, as a picture of the scene: move off for leaving a job (move off is said of a vehicle or a group starting to move away), broke into pieces for a bus that broke down.",
      remediation: "A phrasal verb is one unit with its own meaning, so do not read its words as a picture: move on means go on to the next stage, and a bus that breaks down stops working.",
      fallback: { kind: "ext", topic: "idioms and phrases" },
    },
    {
      id: "C03-M2",
      mistake: "Takes a phrasal verb of close sense for the one the clue needs: put off (postpone) for call off (cancel), hold on (wait) for hold off (delay), fell behind for fell through, cut out (stop) for cut down (reduce), and takes put up with for put somebody up (give a room).",
      remediation: "Near meanings differ in the detail the clue tests: put off delays an event but call off cancels it, and cut out stops a habit but cut down reduces it. Check the one-word meaning against every clue, such as 'shared the trophy' or 'not give it up'.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M3",
      mistake: "Thinks the particle hardly matters, so takes the same verb with a paired particle (on for off, off for on, up for down): move off (said of a vehicle or a group starting to move away) for move on, hold on for hold off, cut up for cut down.",
      remediation: "The particle changes the meaning, so its pair is no spare: move off is said of a vehicle or a group starting to move away, hold on means wait, and cut up means cut into pieces.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M4",
      mistake: "Picks a phrasal verb or a meaning that suits the sentence's topic but names another action: fell out (quarrelled) for a plan whose sponsors withdrew, obeyed for a rude warden, crashed for a bus that broke down.",
      remediation: "A word from the sentence's topic can still name the wrong action, so check the one-word meaning against the clue: fall out means quarrel, and a bus that breaks down has stopped working, not crashed.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M5",
      mistake: "Treats the particle's usual sense as a rule and takes any verb with that particle: off means stopped, so turned off for a match, fell off for a plan, cut off for sugar; down means less, so 'went slower' for broke down.",
      remediation: "The particle's sense is a guide, not a rule: the whole verb decides. Turn off is said of a machine or a tap, fall off means decrease, cut off means stop a supply, and break down means stop working.",
      fallback: { kind: "none" },
    },
    {
      id: "C03-M6",
      mistake: "Reads the clue the wrong way and picks the opposite sense: carried on (continued) for a match that a flood stopped, complained about for put up with after 'rude, but'.",
      remediation: "Follow the clue's direction: a flooded ground stops a match, and 'rude, but' turns towards bearing with him, not complaining.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C03-Q1",
      source: { kind: "authored" },
      stem: t`Choose the phrasal verb that fills the blank: 'The final had to be ____ because the ground was flooded, so the two teams shared the trophy.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "called_off" } },
      options: [
        { key: "A", text: t`carried on`, correct: false, misconceptionId: "C03-M6", value: "carried_on" },
        { key: "B", text: t`turned off`, correct: false, misconceptionId: "C03-M5", value: "turned_off" },
        { key: "C", text: t`put off`, correct: false, misconceptionId: "C03-M2", value: "put_off" },
        { key: "D", text: t`called off`, correct: true, value: "called_off" },
      ],
      solution: {
        steps: [
          t`The ground was flooded and the teams shared the trophy, so the final was never played.`,
          t`Predict 'cancelled': **called off** means exactly that.`,
          t`Put off means postponed, but a postponed final would be played later, with no trophy shared yet; carried on means continued; turned off is said of a machine or a light.`,
        ],
      },
    },
    {
      id: "C03-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/fill-in-the-blanks/2026 Sep 817711e9" },
      stem: t`Choose the pair of phrasal verbs that fills the blanks: 'He was eager to ____ after having resigned his position, but was advised to ____ his next move given the prevailing market situation.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "move_on_hold_off" } },
      options: [
        { key: "A", text: t`move on; hold off`, correct: true, value: "move_on_hold_off" },
        { key: "B", text: t`move off; hold on`, correct: false, misconceptionId: "C03-M3", value: "move_off_hold_on" },
        { key: "C", text: t`move on; hold on`, correct: false, misconceptionId: "C03-M2", value: "move_on_hold_on" },
        { key: "D", text: t`move off; hold off`, correct: false, misconceptionId: "C03-M1", value: "move_off_hold_off" },
      ],
      solution: {
        steps: [
          t`After resigning, he wants to go on to the next stage: **move on**. Move off is said of a vehicle or a group starting to move away.`,
          t`Given the market, he is advised to delay his next move: **hold off** means delay.`,
          t`Hold on means wait; in that sense it takes no object, so 'hold on his next move' does not work. So: move on; hold off.`,
        ],
      },
    },
    {
      id: "C03-Q3",
      source: { kind: "authored" },
      stem: t`Choose the word that fills the blank: 'The sponsors withdrew at the last minute, so the plan for a new stadium fell ____, and it was never built.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "fell_through" } },
      options: [
        { key: "A", text: t`out`, correct: false, misconceptionId: "C03-M4", value: "fell_out" },
        { key: "B", text: t`behind`, correct: false, misconceptionId: "C03-M2", value: "fell_behind" },
        { key: "C", text: t`through`, correct: true, value: "fell_through" },
        { key: "D", text: t`off`, correct: false, misconceptionId: "C03-M5", value: "fell_off" },
      ],
      solution: {
        steps: [
          t`The sponsors withdrew and the stadium was never built: the plan failed to happen.`,
          t`**Fall through** means exactly that.`,
          t`Fall off means decrease in amount; fall out means quarrel; fall behind means be late or slower than planned, but the stadium was never built at all.`,
        ],
      },
    },
    {
      id: "C03-Q4",
      source: { kind: "authored" },
      stem: t`Choose the meaning of the phrasal verb in bold: 'The hostel warden was rude, but the cadets **put up with** him for a whole year.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "tolerated" } },
      options: [
        { key: "A", text: t`gave him a room`, correct: false, misconceptionId: "C03-M2", value: "gave_room" },
        { key: "B", text: t`obeyed him`, correct: false, misconceptionId: "C03-M4", value: "obeyed" },
        { key: "C", text: t`tolerated him`, correct: true, value: "tolerated" },
        { key: "D", text: t`complained about him`, correct: false, misconceptionId: "C03-M6", value: "complained" },
      ],
      solution: {
        steps: [
          t`'Rude, but' signals a contrast: in spite of his rudeness, they lived under his charge for a whole year.`,
          t`**Put up with** means tolerate: they tolerated him.`,
          t`Complaining goes against the contrast; giving someone a room is put somebody up, without with; obeying suits a warden but is not what the phrasal verb means.`,
        ],
      },
    },
    {
      id: "C03-Q5",
      source: { kind: "authored" },
      stem: t`Choose the phrasal verb that fills the blank: 'The doctor told my uncle to ____ the sugar in his tea, not to give it up altogether.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "cut_down" } },
      options: [
        { key: "A", text: t`cut off`, correct: false, misconceptionId: "C03-M5", value: "cut_off" },
        { key: "B", text: t`cut up`, correct: false, misconceptionId: "C03-M3", value: "cut_up" },
        { key: "C", text: t`cut out`, correct: false, misconceptionId: "C03-M2", value: "cut_out" },
        { key: "D", text: t`cut down`, correct: true, value: "cut_down" },
      ],
      solution: {
        steps: [
          t`'Not to give it up altogether' says the sugar stays, but less of it: predict 'reduce'.`,
          t`**Cut down** means reduce, and down's usual sense, less, agrees.`,
          t`Cut out means stop eating it, which the clue rules out; cut off means stop a supply, such as electricity; cut up means cut into pieces.`,
        ],
      },
    },
    {
      id: "C03-Q6",
      source: { kind: "authored" },
      stem: t`Choose the meaning of the phrasal verb in bold: 'Our bus **broke down** halfway to Shimla, so we waited three hours for a mechanic.'`,
      verify: { kind: "value", inputs: {  }, params: { q: "stopped_working" } },
      options: [
        { key: "A", text: t`crashed`, correct: false, misconceptionId: "C03-M4", value: "crashed" },
        { key: "B", text: t`stopped working`, correct: true, value: "stopped_working" },
        { key: "C", text: t`broke into pieces`, correct: false, misconceptionId: "C03-M1", value: "broke_into_pieces" },
        { key: "D", text: t`went slower`, correct: false, misconceptionId: "C03-M5", value: "went_slower" },
      ],
      solution: {
        steps: [
          t`The clue is the mechanic: the bus needed repair, and nothing says it hit anything.`,
          t`**Break down**, said of a machine, means stop working: the bus stopped working.`,
          t`It did not crash or break into pieces, and down here does not mean less: it did not just go slower.`,
        ],
      },
    },
  ],
};
