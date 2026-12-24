import type { Concept } from "../../../types.ts";

const t = String.raw;

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`NDA 2025 set a passage on world farming. Line after line was gloomy: farmland and fresh water shrinking, deserts spreading, tropical forests halved. It asked for the author's conclusion about farming's prospects. 'The author is sceptical' looks obvious. Is it right?`,
    reveal: t`No: the answer is 'both hopeful and sceptical'. The last line weighs both sides: 'we may remain hopeful about humankind's agricultural prospects, but we can scarcely look forward optimistically'. A conclusion or a tone comes from the whole passage, its last turn included.`,
  },
  explanation: {
    intuition: [
      t`An **inference** is a point the lines make certain, or for 'suggests' support best, though no line states it.`,
      t`NDA asks it as 'it can be inferred', 'the passage suggests' or 'the author would agree that'.`,
      t`The **main idea** is the point the whole passage makes; a good title names it.`,
      t`The **tone** is the author's attitude to the subject, shown by the words the author chooses.`,
      t`All three come from the passage alone, as literal questions do.`,
      t`The traps go further than the lines: too far, too strong, too narrow or too broad.`,
    ],
    formal: [
      {
        title: "What an inference is",
        points: [
          t`To infer, put the lines together and ask what they make certain.`,
          t`For 'suggests' or 'would most likely agree', choose the option the lines support best; it still never goes beyond them.`,
          t`Line 1: 'Snow shuts the pass from November to April.' Line 2: 'The convoy reached the pass in January.'`,
          t`Together they make it certain that the convoy could not cross the pass then.`,
          t`'The convoy went back to base' may be true, but it need not be: it may have waited.`,
          t`Small words imply things too: 'no longer' tells you it once was so; 'still' tells you it was so before.`,
        ],
        figure: {
          alt: "Two boxes at the top, 'Pass shut Nov–Apr' and 'Convoy came in Jan', each with an arrow down to one box, 'Could not cross in Jan', with 'both lines' between the arrows. A dashed line runs on down from it to a box 'Went back to base?', marked too far.",
          axes: "none",
          view: { x: [0, 10], y: [0.8, 5.6] },
          elements: [
            { kind: "box", at: [2.5, 5], w: 4.7, h: 0.7, label: "Pass shut Nov–Apr", step: 3 },
            { kind: "box", at: [7.5, 5], w: 4.7, h: 0.7, label: "Convoy came in Jan", step: 3 },
            { kind: "vector", from: [2.5, 4.6], to: [4.2, 3.5], step: 4 },
            { kind: "vector", from: [7.5, 4.6], to: [5.8, 3.5], step: 4 },
            { kind: "label", at: [5, 3.75], label: "both lines", labelAt: "n", tone: "muted", step: 4 },
            { kind: "box", at: [5, 3.1], w: 5.8, h: 0.7, label: "Could not cross in Jan", tone: "good", step: 4 },
            { kind: "segment", from: [5, 2.75], to: [5, 1.9], dashed: true, step: 5 },
            { kind: "box", at: [5, 1.5], w: 4.8, h: 0.7, label: "Went back to base?", tone: "bad", step: 5 },
            { kind: "label", at: [7.6, 1.5], label: "too far", labelAt: "e", tone: "bad", step: 5 },
          ],
        },
      },
      {
        title: "Where inference options go wrong",
        points: [
          t`**Too far:** the option adds a cause, a result or a forecast that no line gives, however likely it sounds.`,
          t`**Too strong:** it turns 'some', 'several' or 'can' into 'all', 'every', 'only' or 'always'.`,
          t`'Some cadets failed the swimming test' does not prove 'most cadets cannot swim'.`,
          t`**Outside knowledge:** a fact true in the world but not drawn from the passage is no inference.`,
          t`**Stated:** an option a line already says is true; reject it only when the question asks what is implied, not stated.`,
          t`'The author would agree' asks for the author's own view; a view the author only reports, from officials or critics, is not it.`,
        ],
      },
      {
        title: "Main idea and best title",
        points: [
          t`The **main idea** is the one point that every part of the passage supports.`,
          t`Find it: say in a few words what each part is about, then join them in one sentence.`,
          t`**Too narrow:** an option that covers only one example, detail or paragraph.`,
          t`**Too broad:** an option wider than the passage, like 'Rivers of India' for a passage on one river's clean-up.`,
          t`A **title** names the main idea briefly: NDA 2018's key was 'Importance of Liberty', not 'The Policeman at a Road Crossing', one example.`,
          t`The first or last line often states the main idea; check that it covers the rest.`,
        ],
        figure: {
          alt: "Three boxes in a row, 'The cause', 'The clean-up' and 'The result', each with an arrow up to one wide box, 'Main idea: one river's clean-up'. 'The cause' is marked too narrow. Above the wide box, a box 'Rivers of India' is marked too broad.",
          axes: "none",
          view: { x: [0, 10], y: [0.8, 5.5] },
          elements: [
            { kind: "box", at: [1.7, 2], w: 3.2, h: 0.7, label: "The cause", step: 1 },
            { kind: "box", at: [5, 2], w: 3.2, h: 0.7, label: "The clean-up", step: 1 },
            { kind: "box", at: [8.3, 2], w: 3.2, h: 0.7, label: "The result", step: 1 },
            { kind: "vector", from: [1.7, 2.35], to: [2.6, 3.35], step: 1 },
            { kind: "vector", from: [5, 2.35], to: [5, 3.35], step: 1 },
            { kind: "vector", from: [8.3, 2.35], to: [7.4, 3.35], step: 1 },
            { kind: "box", at: [5, 3.7], w: 8.4, h: 0.7, label: "Main idea: one river's clean-up", tone: "good", step: 1 },
            { kind: "label", at: [1.7, 1.6], label: "too narrow", labelAt: "s", tone: "bad", step: 3 },
            { kind: "box", at: [5, 4.95], w: 4.4, h: 0.7, label: "Rivers of India", tone: "bad", step: 4 },
            { kind: "label", at: [7.4, 4.95], label: "too broad", labelAt: "e", tone: "bad", step: 4 },
          ],
        },
      },
      {
        title: "Reading the tone",
        points: [
          t`**Tone** is the author's attitude to the subject: for it, against it, mixed or neutral.`,
          t`Look for **loaded words**: words that judge as well as tell, like 'reckless' or 'admirable'.`,
          t`Fault-finding words show a critical tone, praise words an appreciative one (unless the praise clashes with the facts: see irony), plain facts an objective one.`,
          t`Judge by the author's words, not the topic: a passage about a flood can be hopeful.`,
          t`**Irony** says the opposite of what it means: 'A brilliant timetable: the 9 o'clock train leaves at noon.'`,
          t`Read to the end: a 'but' can turn the tone, as in the hook's 'hopeful, but'.`,
        ],
        figure: {
          alt: "A line with three marks: critical at the left, over fault-finding words; objective in the middle, over plain facts; appreciative at the right, over praise words.",
          axes: "none",
          view: { x: [0, 10], y: [1.5, 3.5] },
          elements: [
            { kind: "segment", from: [0.4, 2.5], to: [9.6, 2.5], tone: "muted", step: 3 },
            { kind: "point", at: [1.6, 2.5], label: "critical", labelAt: "n", tone: "bad", step: 3 },
            { kind: "point", at: [5, 2.5], label: "objective", labelAt: "n", step: 3 },
            { kind: "point", at: [8.3, 2.5], label: "appreciative", labelAt: "n", tone: "good", step: 3 },
            { kind: "label", at: [1.6, 2.5], label: "fault-finding", labelAt: "s", tone: "muted", step: 3 },
            { kind: "label", at: [5, 2.5], label: "plain facts", labelAt: "s", tone: "muted", step: 3 },
            { kind: "label", at: [8.3, 2.5], label: "praise words", labelAt: "s", tone: "muted", step: 3 },
          ],
        },
      },
      {
        title: "Tone words to know",
        points: [
          t`**Critical:** finds fault and points out what is wrong. **Appreciative:** sees and praises the good in something.`,
          t`**Objective** or **neutral:** reports the facts and takes no side.`,
          t`**Optimistic:** expects things to turn out well. **Pessimistic:** expects the worst.`,
          t`**Sceptical:** doubts a claim and wants proof. **Hopeful:** believes a good outcome is possible.`,
          t`**Ironic:** says the opposite of what is meant. **Sarcastic:** uses such irony to mock or wound.`,
          t`**Indifferent** or **apathetic:** does not care either way; rarely right when the passage is full of judging words.`,
        ],
      },
    ],
    worked: {
      prompt: t`'The hill road to Kalimpur was finished in 2010. Before that, the village's oranges went down to the market town on mules, a full day's journey. Ripe oranges begin to spoil after about half a day in the sun. Now trucks reach the town in two hours, and within a few years of the road opening, several families had built brick houses.' Which one of the following can be inferred from the passage? (a) Every family in Kalimpur now lives in a brick house (b) The road was built so that the village could sell its oranges (c) The oranges can now reach the market before they begin to spoil (d) A new road always makes a hill village richer`,
      steps: [
        t`The question asks for an inference: a point the lines make certain together, though no line states it.`,
        t`Join the lines: oranges begin to spoil after about half a day, and the trucks take two hours.`,
        t`So the oranges can now reach the market before they begin to spoil: that is (c).`,
        t`(a) turns 'several families' into 'every family': too strong.`,
        t`(b) gives a purpose no line states, and (d) makes a rule for every village out of one: both go too far.`,
      ],
      answer: t`(c) The oranges can now reach the market before they begin to spoil`,
    },
    visualSpec: t`A passage card: the student taps two lines to join them, and each option then slides onto a scale from 'stated' through 'must follow' to 'too far' or 'too strong'.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Picks an inference that goes too far: a cause, result, forecast or remedy the lines make possible at most, not certain (wells filling again, rice prices falling, springs watering a district, replacing the planners).",
      remediation: "An inference must follow from the lines with no extra step. Ask: if every line is true, must this be true? If it only might be, reject it.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Picks an option that hardens the passage's 'some', 'several' or 'can' into 'all', 'never', 'only' or 'always'.",
      remediation: "Keep the passage's own strength. 'Several of them earn less' does not mean all do, and 'a belief can guard a forest' does not mean only a belief can.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Picks a fact that is true in the world (ragi is rich in calcium) though the passage neither says nor implies it.",
      remediation: "An inference is drawn from the passage alone. A true fact that the passage does not lead to is not an inference from it.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M4",
      mistake: "Picks an option that a line states outright when the question asks for what the passage implies but does not state.",
      remediation: "Mark 'implies' and 'no line states it' in the question. If a line says the option, it is stated, so it is not the answer here.",
      fallback: { kind: "concept", id: "C01" },
    },
    {
      id: "C02-M5",
      mistake: "Takes one detail, example or paragraph (the springs, the footpaths used for parking) as the main idea or the title.",
      remediation: "The main idea is the point every part supports. Check that your choice covers each part of the passage, not just one example.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Picks a main idea or title wider than the passage (village religion across India, the growth of Indian towns).",
      remediation: "The main idea is as wide as the passage, no wider. If most of what the option covers is not in the passage, it is too broad.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Judges the tone by the subject (floods, broken roads, dry wells) rather than by the author's own words, and so calls it pessimistic.",
      remediation: "Tone lies in the author's words, not the topic. A passage about a flood can mock, praise or simply report; read the judging words.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Takes ironic praise at face value ('a rare gift for timing', 'handy parking') and so reads mockery as real praise.",
      remediation: "When the praise clashes with the facts beside it, the author means the opposite: that is irony. Drains dug up in June are not good timing.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Takes a view the passage reports from others (officials calling the groves wasted land) as the author's own view.",
      remediation: "Ask who holds each view. 'Some officials have called...' reports others, and the 'Yet' after it shows that the author disagrees.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Calls a passage objective because it reports events and dates, missing the judging and ironic words around them.",
      remediation: "An objective passage has no judging words. Words like 'rare gift', 'handy' and 'truly' show the author taking a side, however plain the facts.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'From the 1970s, farmers in many dry districts of southern India gave up ragi for rice and sugarcane, which fetched better prices. Both crops need far more water than ragi, and in these districts that water comes mostly from wells. Over the years the farmers dug deeper and deeper: wells that once struck water at fifteen metres must now go down two hundred. In some villages, farmers have lately returned to ragi, which needs only a few rains and keeps for years without spoiling. Several of them say they earn less than before, but they no longer borrow money to dig new wells.' Which one of the following can be inferred from the passage?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ragi_infer" } },
      options: [
        { key: "A", text: t`Ragi is rich in calcium and is good for health.`, correct: false, misconceptionId: "C02-M3", value: "ragi_calcium" },
        { key: "B", text: t`Growing rice and sugarcane made farmers draw far more water from wells.`, correct: true, value: "more_well_water" },
        { key: "C", text: t`Farmers who grow ragi never need to borrow money to dig wells.`, correct: false, misconceptionId: "C02-M2", value: "never_borrow" },
        { key: "D", text: t`Wells in these villages will fill up again as farmers return to ragi.`, correct: false, misconceptionId: "C02-M1", value: "wells_will_refill" },
      ],
      solution: {
        steps: [
          t`Join two lines: the farmers took up rice and sugarcane, and both need far more water than ragi, which comes mostly from wells.`,
          t`So the change made them draw far more water from wells. No line says this, but the lines together make it certain.`,
          t`'Never need to borrow' hardens what several farmers say; refilling wells is a forecast no line makes; the calcium fact is not from the passage.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'From the 1970s, farmers in many dry districts of southern India gave up ragi for rice and sugarcane, which fetched better prices. Both crops need far more water than ragi, and in these districts that water comes mostly from wells. Over the years the farmers dug deeper and deeper: wells that once struck water at fifteen metres must now go down two hundred. In some villages, farmers have lately returned to ragi, which needs only a few rains and keeps for years without spoiling. Several of them say they earn less than before, but they no longer borrow money to dig new wells.' Which one of the following does the passage imply, though no line of it states it?`,
      verify: { kind: "value", inputs: {  }, params: { q: "ragi_implied" } },
      options: [
        { key: "A", text: t`The farmers returned to ragi because rice no longer fetched a good price.`, correct: false, misconceptionId: "C02-M1", value: "rice_price_fell" },
        { key: "B", text: t`All the farmers who returned to ragi now earn less than before.`, correct: false, misconceptionId: "C02-M2", value: "all_earn_less" },
        { key: "C", text: t`Some farmers who returned to ragi used to borrow money for new wells.`, correct: true, value: "used_to_borrow" },
        { key: "D", text: t`Ragi needs only a few rains and keeps for years without spoiling.`, correct: false, misconceptionId: "C02-M4", value: "few_rains_keeps" },
      ],
      solution: {
        steps: [
          t`'They no longer borrow money to dig new wells' implies that they once did. No line says so outright.`,
          t`The rains-and-storage option is stated in the passage, so it cannot answer an 'implied, not stated' question.`,
          t`No line gives rice prices as the reason for returning, and 'several of them' earn less, not all.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'In the hills of the Western Ghats, many villages keep a patch of forest as a sacred grove, set aside for a local deity. Trees are rarely if ever cut there, and even fallen branches are often left where they lie. Because of this custom, some groves still hold trees and herbs that have vanished from the forests around them, and the springs that rise in them flow even in the dry months. Some officials have called the groves wasted land that could be used for roads or schools. Yet in several villages where a grove was cleared, the spring dried up within a few years. A simple belief, faithfully kept, can guard a forest for centuries.' Which one of the following is the most suitable title for the passage?`,
      verify: { kind: "value", inputs: {  }, params: { q: "grove_title" } },
      options: [
        { key: "A", text: t`Religion in Indian Village Life`, correct: false, misconceptionId: "C02-M6", value: "village_religion" },
        { key: "B", text: t`Old Customs That Waste Good Land`, correct: false, misconceptionId: "C02-M9", value: "customs_waste_land" },
        { key: "C", text: t`The Forests That Faith Protects`, correct: true, value: "faith_protects_forests" },
        { key: "D", text: t`The Springs of the Western Ghats`, correct: false, misconceptionId: "C02-M5", value: "springs_of_ghats" },
      ],
      solution: {
        steps: [
          t`The parts: what a sacred grove is, what its rule protects, an officials' view with the author's answer, and the closing line.`,
          t`Every part supports one point: faith in the grove's rule protects the forest. 'The Forests That Faith Protects' covers it.`,
          t`The springs are one detail; village religion across India is wider than the passage; 'wasted land' is the officials' view, which the author rejects.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'In the hills of the Western Ghats, many villages keep a patch of forest as a sacred grove, set aside for a local deity. Trees are rarely if ever cut there, and even fallen branches are often left where they lie. Because of this custom, some groves still hold trees and herbs that have vanished from the forests around them, and the springs that rise in them flow even in the dry months. Some officials have called the groves wasted land that could be used for roads or schools. Yet in several villages where a grove was cleared, the spring dried up within a few years. A simple belief, faithfully kept, can guard a forest for centuries.' The author of the passage would most likely agree that`,
      verify: { kind: "value", inputs: {  }, params: { q: "grove_agree" } },
      options: [
        { key: "A", text: t`the groves' springs can keep a whole district's farms watered`, correct: false, misconceptionId: "C02-M1", value: "springs_water_district" },
        { key: "B", text: t`the groves would serve the villages better as roads or schools`, correct: false, misconceptionId: "C02-M9", value: "better_as_roads" },
        { key: "C", text: t`a village can keep its grove only through a religious rule`, correct: false, misconceptionId: "C02-M2", value: "only_religious_rule" },
        { key: "D", text: t`clearing a grove can cost a village its spring`, correct: true, value: "clearing_costs_spring" },
      ],
      solution: {
        steps: [
          t`The author answers the officials with 'Yet': where a grove was cleared, the spring dried up within a few years.`,
          t`So the author would agree that clearing a grove can cost a village its spring.`,
          t`The roads-and-schools view is the officials', not the author's; the passage never says 'only'; no line speaks of a district's farms.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'Our town's planners have a rare gift for timing. They dug up the main road for new drains in the first week of June, so that we could enjoy the monsoon in rivers of our own. The new footpaths, laid at great cost, now make handy parking for scooters, which saves walkers the trouble of using them. Last year a flyover was opened with music and speeches; this year it is closed for repairs. Truly, a town so well served need never fear a dull day.' The tone of the passage is best described as`,
      verify: { kind: "value", inputs: {  }, params: { q: "town_tone" } },
      options: [
        { key: "A", text: t`sarcastic`, correct: true, value: "sarcastic" },
        { key: "B", text: t`appreciative`, correct: false, misconceptionId: "C02-M8", value: "appreciative" },
        { key: "C", text: t`pessimistic`, correct: false, misconceptionId: "C02-M7", value: "pessimistic" },
        { key: "D", text: t`objective`, correct: false, misconceptionId: "C02-M10", value: "objective" },
      ],
      solution: {
        steps: [
          t`The praise ('a rare gift for timing', 'handy parking', 'so well served') clashes with the facts: a flooded road, blocked footpaths, a flyover shut after a year.`,
          t`Praise that means the opposite, used to mock, is sarcasm. So the tone is sarcastic.`,
          t`It is not real praise; floods as a topic do not make it pessimistic; its judging words rule out objective.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "authored" },
      stem: t`Read the passage and answer the item that follows it, based only on the passage. 'Our town's planners have a rare gift for timing. They dug up the main road for new drains in the first week of June, so that we could enjoy the monsoon in rivers of our own. The new footpaths, laid at great cost, now make handy parking for scooters, which saves walkers the trouble of using them. Last year a flyover was opened with music and speeches; this year it is closed for repairs. Truly, a town so well served need never fear a dull day.' Which one of the following best states the main point of the passage?`,
      verify: { kind: "value", inputs: {  }, params: { q: "town_main" } },
      options: [
        { key: "A", text: t`The town's planners should be replaced before the next monsoon.`, correct: false, misconceptionId: "C02-M1", value: "replace_planners" },
        { key: "B", text: t`The town's public works are planned and carried out badly.`, correct: true, value: "works_done_badly" },
        { key: "C", text: t`The town's new footpaths are being used to park scooters.`, correct: false, misconceptionId: "C02-M5", value: "footpaths_parking" },
        { key: "D", text: t`Indian towns are growing faster than they can be planned.`, correct: false, misconceptionId: "C02-M6", value: "towns_outgrow_plans" },
      ],
      solution: {
        steps: [
          t`Each example shows a public work gone wrong: drains dug in June, footpaths taken over by scooters, a flyover shut for repairs.`,
          t`So the main point is that the town's public works are planned and carried out badly.`,
          t`The author mocks but proposes no remedy, so replacing the planners goes too far; the footpaths are one example; Indian towns in general are wider than the passage.`,
        ],
      },
    },
  ],
};
