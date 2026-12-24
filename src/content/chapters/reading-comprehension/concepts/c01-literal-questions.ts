import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c01: Concept = {
  id: "C01",
  status: "approved",
  hook: {
    prompt: t`NDA 2024 set a passage on the **biotic community**: the plants, animals and microbes living in an area. It asked: 'The nature of the biotic community largely depends on (1) biotic components, (2) abiotic components.' 'Both' sounds sensible. Is it right?`,
    reveal: t`No: the answer is 2 only. The passage's line says the kind of community 'is, in large part, determined by abiotic factors' such as water, temperature and soil. No line says the living things decide it. 'Both' may be true in the world, but the passage does not state it.`,
  },
  explanation: {
    intuition: [
      t`A **literal question** asks for something the passage states outright: a fact, a reason, a number or a detail.`,
      t`NDA words it as 'according to the passage', 'the passage states' or 'which is NOT true according to the passage'.`,
      t`Its answer usually sits in one or two lines of the passage, often in other words.`,
      t`What you know about the topic is not tested: an option can be true and still wrong.`,
      t`The traps borrow the passage's words but change what they mean.`,
      t`So find the line first, then match meanings, not words.`,
    ],
    formal: [
      {
        title: "Five steps for a fact question",
        points: [
          t`**Step 1:** read the questions before the passage, so you know what to look for.`,
          t`**Step 2:** skim the passage once for its plan: what each part is about.`,
          t`**Step 3:** pick each question's key words: a name, a place, a number, a cause.`,
          t`**Step 4:** scan for those words or their synonyms, and read the whole sentence around them.`,
          t`**Step 5:** put that sentence's meaning in your own words, then pick the option that says the same.`,
          t`Strike out each other option for a reason you can name.`,
        ],
      },
      {
        title: "Finding the line",
        points: [
          t`The question's words and the passage's words often differ, so scan for the meaning too.`,
          t`Example: the question asks why the harvest failed; the line says 'the crop was poor because the rains came late'.`,
          t`**Cause-and-effect words** show the direction: after *because, since, due to* comes the cause; after *so, as a result* comes the effect.`,
          t`**Time words** mark when: when, after, before, until, by the time.`,
          t`**Contrast words** turn the sense: but, yet, however, although.`,
          t`**Synonyms** carry the same fact: 'cheap' for 'inexpensive', 'rose' for 'went up'.`,
        ],
      },
      {
        title: "Trap 1: true, but not stated",
        points: [
          t`NDA's directions say: answer 'based solely on the passage'.`,
          t`So your own knowledge cannot supply the answer.`,
          t`Line: 'Neem leaves keep insects away from stored grain.'`,
          t`Option: 'Neem twigs are used to clean teeth.' Many people do this, but the passage does not say it.`,
          t`Ask of each option: which line says this?`,
          t`If no line says it, it cannot be the answer to a 'which is stated' question.`,
        ],
      },
      {
        title: "Trap 2: same words, new meaning",
        points: [
          t`**A reversed cause:** 'the river silted up, so the port declined' becomes 'the port declined, so the river silted up'.`,
          t`**A changed quantifier:** 'some' becomes 'all', 'often' becomes 'always', 'in large part' becomes 'only'.`,
          t`**A changed degree:** 'slows the flood' becomes 'stops the flood'; 'fewer' becomes 'none'.`,
          t`**The wrong part:** a detail the passage gives about another person, place or time.`,
          t`An option that repeats many of the passage's words is no safer for it.`,
          t`Check who did what, why, how much and when against the line.`,
        ],
      },
      {
        title: "NOT questions and statement codes",
        points: [
          t`'Which is NOT stated' (NDA: 'which is NOT true according to the passage') asks for the one option that no line supports.`,
          t`Mark the NOT before reading the options: the three wrong options are all stated.`,
          t`Check each option against the whole passage, not just the part you remember.`,
          t`A fact given in new words counts as stated.`,
          t`In 'which of the statements is/are correct', test each statement alone against its own line.`,
          t`Then pick the code that matches: '1 only', '2 only', 'both' or 'neither'.`,
        ],
      },
    ],
    worked: {
      prompt: t`'Earthworms spend most of their lives underground. As they burrow, they make tunnels that let air and rainwater reach plant roots. They also swallow soil and dead leaves, and their droppings, called casts, are rich in plant food. However, earthworms cannot live in very dry soil, and heavy use of some chemicals reduces their numbers.' According to the passage, how do earthworms help plants? (a) their tunnels let air and water reach the roots (b) they eat the pests that attack roots (c) plant roots feed the worms underground (d) they keep the soil dry around the roots`,
      steps: [
        t`Read the question first: its key words are 'help plants'.`,
        t`Scan for 'plant': the tunnels 'let air and rainwater reach plant roots', and casts are 'rich in plant food'.`,
        t`Option (a) gives the first of these lines in other words, so it is stated.`,
        t`(b) sounds sensible, but no line mentions pests; (c) turns round who feeds whom.`,
        t`(d) takes 'dry soil' from another line, where it is soil that worms cannot live in.`,
      ],
      answer: t`(a) their tunnels let air and water reach the roots`,
    },
    visualSpec: t`A passage card: the student taps the line that answers the question, and each option then lights up as stated, reversed, overstated, from another line or not in the passage.`,
  },
  misconceptions: [
    {
      id: "C01-M1",
      mistake: "Picks an option that is true in the world, or sounds sensible, though no line of the passage says it (trees breaking the wind, the land growing drier, officers leading from the front).",
      remediation: "Answer only from the passage. Ask of each option which line says it; if no line does, it is not the answer, however true it sounds.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M2",
      mistake: "Picks an option that keeps the passage's words but turns its cause and effect around (rubbish made the stepwells useless; the winter losses give bees a poorer diet).",
      remediation: "Find the line and see which thing comes first. 'A, so B' does not mean 'B, so A'; reason words such as because and so show the direction.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M3",
      mistake: "Picks an option that keeps the passage's claim but changes its quantity or degree: some to every, slow down to stop, a poorer diet to no food at all.",
      remediation: "Quantity and degree words are part of the fact. 'Some districts' is not 'every district', and 'slow down' is not 'stop'.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M4",
      mistake: "Builds the answer from a detail the passage gives about a different thing, part or time from the one asked about (the silt, the hot months, the mite, the move to higher ground).",
      remediation: "A detail answers only the question it belongs to. Go to the line about the question's own subject, and answer from that line.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M5",
      mistake: "Thinks a fact is not in the passage because the passage says it in other words (fine soil for silt, cool depths for cool lower floors).",
      remediation: "A fact in new words is still stated. Compare meanings: 'catch the fine soil that rivers carry' says what 'trap silt carried by the rivers' says.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M6",
      mistake: "Judges by matching words, not meaning: trusts the option or statement that copies the passage's words, even with its sense changed, and doubts the one in new words.",
      remediation: "Copied words prove nothing. Read the line and the option for what they mean: 'to show the villagers it was safe' is not 'to check that it was safe'.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M7",
      mistake: "Misses the NOT in the question and picks an option that the passage states almost word for word.",
      remediation: "Mark the NOT before reading the options. In a 'NOT stated' question the three wrong options are stated; the answer is the one no line supports.",
      fallback: { kind: "none" },
    },
    {
      id: "C01-M8",
      mistake: "Checks the options against only part of the passage, and calls a fact 'not stated' when it comes in a line not reread, often the last.",
      remediation: "Before marking an option 'not stated', scan the whole passage for it, last line included.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C01-Q1",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'Mangroves are trees that grow in the salty mud of tropical coasts, where rivers meet the sea. Their tangled roots slow down the waves, so villages behind a mangrove belt suffer less damage when a cyclone strikes. The roots also trap silt carried by the rivers, and over the years this silt builds up new land along the shore. Many kinds of fish lay their eggs among the roots, and the young fish shelter there until they are big enough to swim out to sea. Yet in some districts mangroves have been cleared for shrimp farms, and fishermen there now report smaller catches.' According to the passage, villages behind a mangrove belt suffer less damage in a cyclone because`,
      verify: { kind: "value", inputs: {  }, params: { q: "mangrove_why" } },
      options: [
        { key: "A", text: t`the trees break the force of the winds`, correct: false, misconceptionId: "C01-M1", value: "trees_break_wind" },
        { key: "B", text: t`the roots slow down the incoming waves`, correct: true, value: "roots_slow_waves" },
        { key: "C", text: t`the roots stop the waves from reaching them`, correct: false, misconceptionId: "C01-M3", value: "roots_stop_all_waves" },
        { key: "D", text: t`the silt trapped by the roots forms a wall against waves`, correct: false, misconceptionId: "C01-M4", value: "silt_forms_wall" },
      ],
      solution: {
        steps: [
          t`Scan for 'less damage': 'Their tangled roots slow down the waves, so villages behind a mangrove belt suffer less damage'.`,
          t`So the reason is that the roots slow down the waves.`,
          t`No line mentions winds; 'stop the waves' overstates 'slow down'; the silt builds new land, not a wall.`,
        ],
      },
    },
    {
      id: "C01-Q2",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'Mangroves are trees that grow in the salty mud of tropical coasts, where rivers meet the sea. Their tangled roots slow down the waves, so villages behind a mangrove belt suffer less damage when a cyclone strikes. The roots also trap silt carried by the rivers, and over the years this silt builds up new land along the shore. Many kinds of fish lay their eggs among the roots, and the young fish shelter there until they are big enough to swim out to sea. Yet in some districts mangroves have been cleared for shrimp farms, and fishermen there now report smaller catches.' According to the passage, which of the following is/are correct? (1) Mangrove roots catch the fine soil that rivers carry. (2) Mangroves have been cleared for shrimp farms in every coastal district.`,
      verify: { kind: "value", inputs: {  }, params: { q: "mangrove_stmts" } },
      options: [
        { key: "A", text: t`1 only`, correct: true, value: "one_only" },
        { key: "B", text: t`2 only`, correct: false, misconceptionId: "C01-M6", value: "two_only" },
        { key: "C", text: t`Both 1 and 2`, correct: false, misconceptionId: "C01-M3", value: "both" },
        { key: "D", text: t`Neither 1 nor 2`, correct: false, misconceptionId: "C01-M5", value: "neither" },
      ],
      solution: {
        steps: [
          t`(1): the roots 'trap silt carried by the rivers'. Silt is fine soil, so (1) says the same in new words.`,
          t`(2): the passage says 'in some districts', not every coastal district, so (2) is wrong.`,
          t`So 1 only.`,
        ],
      },
    },
    {
      id: "C01-Q3",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'For centuries, stepwells were built in the dry lands of western India, especially in Gujarat and Rajasthan. Long flights of steps led down to the water, so people could reach it even in the hot months, when the water level sank far below the ground. Because the lower floors stayed cool, travellers often rested there at midday. Some stepwells were richly carved with figures of gods and dancers, and a few were built by queens. When piped water and hand pumps arrived, most stepwells were no longer needed. Many filled with rubbish, but some have now been cleaned and are visited by tourists.' Which one of the following is NOT stated in the passage?`,
      verify: { kind: "value", inputs: {  }, params: { q: "stepwell_not" } },
      options: [
        { key: "A", text: t`A few stepwells were built by queens.`, correct: false, misconceptionId: "C01-M7", value: "built_by_queens" },
        { key: "B", text: t`Travellers often took their midday rest in the cool depths of a stepwell.`, correct: false, misconceptionId: "C01-M5", value: "cool_deep_levels" },
        { key: "C", text: t`Some stepwells have been cleaned and are now visited by tourists.`, correct: false, misconceptionId: "C01-M8", value: "cleaned_for_tourists" },
        { key: "D", text: t`Farmers used the water of stepwells for their fields.`, correct: true, value: "watered_fields" },
      ],
      solution: {
        steps: [
          t`Check each option against the whole passage.`,
          t`'The lower floors stayed cool' and travellers 'rested there at midday': stated. Queens: stated. Tourists: the last line.`,
          t`No line mentions farmers or fields, so that option is the one not stated.`,
        ],
      },
    },
    {
      id: "C01-Q4",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'For centuries, stepwells were built in the dry lands of western India, especially in Gujarat and Rajasthan. Long flights of steps led down to the water, so people could reach it even in the hot months, when the water level sank far below the ground. Because the lower floors stayed cool, travellers often rested there at midday. Some stepwells were richly carved with figures of gods and dancers, and a few were built by queens. When piped water and hand pumps arrived, most stepwells were no longer needed. Many filled with rubbish, but some have now been cleaned and are visited by tourists.' According to the passage, most stepwells were no longer needed because`,
      verify: { kind: "value", inputs: {  }, params: { q: "stepwell_why" } },
      options: [
        { key: "A", text: t`rubbish had filled them and spoilt their water`, correct: false, misconceptionId: "C01-M2", value: "filled_with_rubbish" },
        { key: "B", text: t`the land around them had grown much drier`, correct: false, misconceptionId: "C01-M1", value: "land_grew_drier" },
        { key: "C", text: t`people could now get water from pipes and pumps`, correct: true, value: "pipes_and_pumps" },
        { key: "D", text: t`their water had sunk too far below the ground`, correct: false, misconceptionId: "C01-M4", value: "water_sank_deep" },
      ],
      solution: {
        steps: [
          t`Scan for 'no longer needed': 'When piped water and hand pumps arrived, most stepwells were no longer needed.'`,
          t`So people could now get water from pipes and pumps.`,
          t`The rubbish came after, not before; no line says the land grew drier; the sinking water was the hot-month problem the steps solved.`,
        ],
      },
    },
    {
      id: "C01-Q5",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'Honeybees carry pollen from flower to flower as they collect nectar, and crops such as mustard and sunflower give larger harvests when bees visit them. In recent years, beekeepers in several countries have lost a large share of their colonies each winter. Scientists name several causes. Some pesticides confuse the bees' sense of direction, so they fail to find their way home. A tiny mite feeds on the young bees inside the hive. And where wild flowers are replaced by fields of a single crop, bees get a poorer diet. No single cause explains every loss.' According to the passage, bees get a poorer diet when`,
      verify: { kind: "value", inputs: {  }, params: { q: "bee_diet" } },
      options: [
        { key: "A", text: t`a tiny mite eats the food they bring from wild flowers`, correct: false, misconceptionId: "C01-M4", value: "mite_eats_food" },
        { key: "B", text: t`they can find no food at all in fields of one crop`, correct: false, misconceptionId: "C01-M3", value: "cannot_feed_on_crops" },
        { key: "C", text: t`beekeepers lose a large share of their colonies each winter`, correct: false, misconceptionId: "C01-M2", value: "losses_cause_diet" },
        { key: "D", text: t`fields of one crop take the place of wild flowers`, correct: true, value: "one_crop_replaces_flowers" },
      ],
      solution: {
        steps: [
          t`Scan for 'poorer diet': 'where wild flowers are replaced by fields of a single crop, bees get a poorer diet.'`,
          t`So it happens when one crop takes the place of wild flowers.`,
          t`Winter losses are what a poorer diet helps cause, not its cause; a poorer diet is not 'no food at all'; the mite feeds on young bees, not on the bees' food.`,
        ],
      },
    },
    {
      id: "C01-Q6",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'In a year of heavy floods in Assam, an army engineer team was sent to a village that the water had cut off. The only bridge had been washed away, so the soldiers built a floating bridge of boats and planks. The team's officer, a young major, crossed it first, to show the villagers that it was safe. In two days the team moved nearly four hundred people and their cattle to higher ground. When a reporter later praised him, the major said the credit belonged to his men, who had worked through the night in the rain.' According to the passage, the major crossed the floating bridge first`,
      verify: { kind: "value", inputs: {  }, params: { q: "major_first" } },
      options: [
        { key: "A", text: t`because an officer should cross a risky bridge before his men`, correct: false, misconceptionId: "C01-M1", value: "lead_from_front" },
        { key: "B", text: t`to check that the bridge was safe for the villagers`, correct: false, misconceptionId: "C01-M6", value: "check_bridge_safe" },
        { key: "C", text: t`to let the villagers see that crossing was safe`, correct: true, value: "show_bridge_safe" },
        { key: "D", text: t`to lead the villagers and their cattle to safety`, correct: false, misconceptionId: "C01-M4", value: "lead_villagers_out" },
      ],
      solution: {
        steps: [
          t`Scan for 'crossed': the major 'crossed it first, to show the villagers that it was safe.'`,
          t`So he crossed first to let the villagers see that crossing was safe.`,
          t`'To check' is not 'to show'; no line states a rule for officers; the move to higher ground came later.`,
        ],
      },
    },
  ],
};
