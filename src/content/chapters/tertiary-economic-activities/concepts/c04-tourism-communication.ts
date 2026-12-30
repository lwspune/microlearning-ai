import type { Concept } from "../../../types.ts";
import { whole } from "../../../../figures/geography.ts";
import * as F from "../figures.ts";

const t = String.raw;

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`In 2018 the Maldives earned nearly 39 of every 100 dollars of its income from tourists. DR Congo earned less than one. Why such a gap?`,
    reveal: t`The Maldives has warm seas, beaches, hotels and easy flights. Dense forest, poor transport and unrest keep tourists away from DR Congo.`,
  },
  explanation: {
    intuition: [
      t`**Tourism** serves people who travel for pleasure, rest or learning.`,
      t`**Communication** carries messages and information.`,
      t`Both are tertiary: they give services.`,
    ],
    formal: [
      {
        title: "Where tourism matters most",
        points: [
          t`In some places it earns a quarter or more of all income.`,
          t`In others it earns almost nothing.`,
        ],
        figure: F.tourismBars,
      },
      {
        title: "Mostly islands",
        points: [
          t`Many of the places that depend most on tourism are islands in warm seas.`,
          t`Sun, beaches and water sports draw visitors, and other resources are few.`,
        ],
        figure: F.tourismMap,
      },
      {
        title: "What draws tourists",
        points: [
          t`Nature: a pleasant climate, hills, beaches and wildlife.`,
          t`People: good transport, hotels, a rich culture, safety and helpful government policy.`,
        ],
        figure: F.tourismFactors,
      },
      {
        title: "From smoke to satellites",
        points: [
          t`Long ago: coloured smoke, horse riders and messengers.`,
          t`Later: telegram, telephone, radio and television.`,
          t`Now: mobile phone, internet and satellite.`,
        ],
        figure: F.timeline,
      },
      {
        title: "What satellites do",
        points: [
          t`They carry telephone, television and internet signals day and night.`,
          t`They watch weather and cyclones, and help to find minerals.`,
          t`They give the latitude and longitude of any place: the **Global Positioning System (GPS)**.`,
        ],
        figure: F.satellite,
      },
    ],
    worked: {
      prompt: t`Matheran is a hill town full of visitors. A fishing fleet is warned of a storm seen from space. Which tertiary activity is at work in each?`,
      steps: [
        t`Cool air and views bring visitors who pay for rooms and food: tourism.`,
        t`A satellite sees the storm and passes on the warning: communication.`,
      ],
      answer: t`Tourism; communication by satellite.`,
      figure: F.messageWorked,
    },
    figure: F.messageIdea,
    visualSpec: t`Bars of tourism's share; a map of tourist islands; two cards of factors; a line of time; a satellite`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Thinks natural beauty alone brings tourists.",
      remediation: "Visitors also need transport, hotels, safety and good policy.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Thinks tourism matters equally to every country.",
      remediation: "It earns over a quarter of the income of some islands, and under 1% in some other lands.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Thinks satellites are only for television.",
      remediation: "They also watch weather, look for minerals and fix positions on the earth.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Thinks an old means of communication must still be widely used.",
      remediation: "Telegram and pager went out of use as faster and cheaper means came.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "authored" },
      stem: t`Which places depend most on tourism for their income?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q1" } },
      options: [
        { key: "A", text: t`Any place with forests, even without roads`, correct: false, misconceptionId: "C04-M1", value: "any_place_forests" },
        { key: "B", text: t`Countries that still use telegrams`, correct: false, misconceptionId: "C04-M4", value: "countries_still_use" },
        { key: "C", text: t`Small islands in warm seas`, correct: true, value: "small_islands_warm" },
        { key: "D", text: t`All countries, to the same degree`, correct: false, misconceptionId: "C04-M2", value: "all_countries_same" },
      ],
      solution: {
        steps: [
          t`The Maldives, Seychelles and Aruba lead the list.`,
          t`They have beaches, sun and few other resources.`,
          t`So tourism earns a large part of their income.`,
        ],
        figure: whole(F.tourismMap),
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "authored" },
      stem: t`A region has fine waterfalls but few tourists. Which cause is most likely?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q2" } },
      options: [
        { key: "A", text: t`None: beauty alone fills any place`, correct: false, misconceptionId: "C04-M1", value: "none_beauty_alone" },
        { key: "B", text: t`Every region has the same number of tourists`, correct: false, misconceptionId: "C04-M2", value: "every_region_has" },
        { key: "C", text: t`No satellite shows television there`, correct: false, misconceptionId: "C04-M3", value: "no_satellite_shows" },
        { key: "D", text: t`No good roads or hotels`, correct: true, value: "no_good_roads" },
      ],
      solution: {
        steps: [
          t`Natural beauty is one factor.`,
          t`Tourists must be able to reach the place, stay and feel safe.`,
          t`Without roads and hotels, few will come.`,
        ],
        figure: whole(F.tourismFactors),
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "authored" },
      stem: t`Which work is done with the help of satellites?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q3" } },
      options: [
        { key: "A", text: t`Sending telegrams to remote villages`, correct: false, misconceptionId: "C04-M4", value: "sending_telegrams_remote" },
        { key: "B", text: t`Making a dull place beautiful for tourists`, correct: false, misconceptionId: "C04-M1", value: "making_dull_place" },
        { key: "C", text: t`Finding a cyclone and fixing a ship's position`, correct: true, value: "finding_cyclone_fixing" },
        { key: "D", text: t`Showing television, and nothing else`, correct: false, misconceptionId: "C04-M3", value: "showing_television_nothing" },
      ],
      solution: {
        steps: [
          t`A satellite sees large storms from above.`,
          t`GPS uses satellites to give latitude and longitude.`,
          t`Television is only one of their many uses.`,
        ],
        figure: whole(F.satellite),
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`What does GPS give you?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q4" } },
      options: [
        { key: "A", text: t`Only the television programmes near you`, correct: false, misconceptionId: "C04-M3", value: "only_television_programmes" },
        { key: "B", text: t`A message carried by a horse rider`, correct: false, misconceptionId: "C04-M4", value: "message_carried_horse" },
        { key: "C", text: t`An equal share of tourists for each country`, correct: false, misconceptionId: "C04-M2", value: "equal_share_tourists" },
        { key: "D", text: t`The latitude and longitude of your place`, correct: true, value: "latitude_longitude_your" },
      ],
      solution: {
        steps: [
          t`GPS stands for Global Positioning System.`,
          t`A receiver picks up signals from several satellites.`,
          t`From these it works out where on the earth it is.`,
        ],
        figure: whole(F.satellite),
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Which order is right, from the oldest means of communication to the newest?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q5" } },
      options: [
        { key: "A", text: t`Internet, television, telegram, smoke signal`, correct: false, misconceptionId: "C04-M1", value: "internet_television_telegram" },
        { key: "B", text: t`Smoke signal, telegram, television, internet`, correct: true, value: "smoke_signal_telegram" },
        { key: "C", text: t`Telegram, smoke signal, internet, television`, correct: false, misconceptionId: "C04-M4", value: "telegram_smoke_signal" },
        { key: "D", text: t`Television, smoke signal, telegram, satellite`, correct: false, misconceptionId: "C04-M3", value: "television_smoke_signal" },
      ],
      solution: {
        steps: [
          t`Smoke signals are the oldest.`,
          t`The telegram came in the nineteenth century, and television in the twentieth.`,
          t`The internet came into wide use last.`,
        ],
        figure: whole(F.timeline),
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`Tourism gave 38.9% of income in the Maldives and 0.7% in DR Congo in 2018. What can we conclude?`,
      verify: { kind: "value", inputs: {  }, params: { q: "q6" } },
      options: [
        { key: "A", text: t`Its importance differs greatly between countries`, correct: true, value: "importance_differs_greatly" },
        { key: "B", text: t`It matters about equally in both countries`, correct: false, misconceptionId: "C04-M2", value: "matters_about_equally" },
        { key: "C", text: t`DR Congo has no natural beauty at all`, correct: false, misconceptionId: "C04-M1", value: "dr_congo_has" },
        { key: "D", text: t`The Maldives has no telephone or internet`, correct: false, misconceptionId: "C04-M4", value: "maldives_has_no" },
      ],
      solution: {
        steps: [
          t`38.9% is more than fifty times 0.7%.`,
          t`So tourism is vital to one country and minor in the other.`,
          t`The figures say nothing about beauty itself: transport and safety matter too.`,
        ],
        figure: whole(F.tourismBars),
      },
    },
  ],
};
