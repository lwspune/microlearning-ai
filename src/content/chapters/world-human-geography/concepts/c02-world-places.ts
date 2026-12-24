import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** The lands the equator crosses, west to east, one continent per step. */
const equatorFigure: Figure = {
  alt: "A column of boxes listing, west to east, the lands the equator crosses: Ecuador, Colombia and Brazil; São Tomé and Príncipe, Gabon and the Congo; DR Congo, Uganda, Kenya and Somalia; the Maldives' waters; Indonesia's Sumatra, Borneo and Sulawesi; and Kiribati's waters",
  axes: "none",
  view: { x: [0, 10], y: [-0.9, 6.3] },
  elements: [
    { kind: "label", at: [5, 5.95], label: "West → east along the equator", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [5, 5.2], w: 9, h: 0.6, step: 2, label: "Ecuador → Colombia → Brazil" },
    { kind: "box", at: [5, 4.1], w: 9, h: 0.6, step: 3, label: "São Tomé & Príncipe → Gabon → Congo" },
    { kind: "vector", from: [5, 4.9], to: [5, 4.4], step: 3 },
    { kind: "box", at: [5, 3], w: 9, h: 0.6, step: 3, label: "DR Congo → Uganda → Kenya → Somalia" },
    { kind: "vector", from: [5, 3.8], to: [5, 3.3], step: 3 },
    { kind: "box", at: [5, 1.9], w: 9, h: 0.6, tone: "muted", step: 4, label: "Maldives (its waters only)" },
    { kind: "vector", from: [5, 2.7], to: [5, 2.2], step: 4 },
    { kind: "box", at: [5, 0.8], w: 9, h: 0.6, step: 5, label: "Indonesia: Sumatra, Borneo, Sulawesi" },
    { kind: "vector", from: [5, 1.6], to: [5, 1.1], step: 5 },
    { kind: "box", at: [5, -0.3], w: 9, h: 0.6, tone: "muted", step: 5, label: "Kiribati (its waters only)" },
    { kind: "vector", from: [5, 0.5], to: [5, 0], step: 5 },
  ],
};

/** The countries the Tropic of Cancer crosses, west to east, one region per step. */
const cancerFigure: Figure = {
  alt: "A column of boxes listing, west to east, countries the Tropic of Cancer crosses: Mexico and the Bahamas; Western Sahara, Mauritania, Mali and Algeria; Niger, Libya and Egypt; Saudi Arabia, the UAE and Oman; India, Bangladesh and Myanmar; China and Taiwan",
  axes: "none",
  view: { x: [0, 10], y: [0.1, 7.3] },
  elements: [
    { kind: "label", at: [5, 6.95], label: "West → east along the Tropic of Cancer", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [5, 6.2], w: 9, h: 0.6, step: 2, label: "Mexico → the Bahamas" },
    { kind: "box", at: [5, 5.1], w: 9, h: 0.6, step: 3, label: "W. Sahara → Mauritania → Mali → Algeria" },
    { kind: "vector", from: [5, 5.9], to: [5, 5.4], step: 3 },
    { kind: "box", at: [5, 4], w: 9, h: 0.6, step: 3, label: "Niger → Libya → Egypt" },
    { kind: "vector", from: [5, 4.8], to: [5, 4.3], step: 3 },
    { kind: "box", at: [5, 2.9], w: 9, h: 0.6, step: 4, label: "Saudi Arabia → UAE → Oman" },
    { kind: "vector", from: [5, 3.7], to: [5, 3.2], step: 4 },
    { kind: "box", at: [5, 1.8], w: 9, h: 0.6, step: 5, label: "India → Bangladesh → Myanmar" },
    { kind: "vector", from: [5, 2.6], to: [5, 2.1], step: 5 },
    { kind: "box", at: [5, 0.7], w: 9, h: 0.6, step: 5, label: "China → Taiwan" },
    { kind: "vector", from: [5, 1.5], to: [5, 1], step: 5 },
  ],
};

/** Five countries' north-south spans as bars (y = latitude / 10) against the tropics and the equator. */
const spanFigure: Figure = {
  alt: "Five countries drawn as bars from their southern to their northern ends, against the Tropic of Cancer, the equator and the Tropic of Capricorn: Brazil alone runs from north of the equator to south of the Tropic of Capricorn; Colombia crosses the equator but reaches neither tropic; Mexico and India cross the Tropic of Cancer only; Australia crosses the Tropic of Capricorn only",
  axes: "none",
  view: { x: [0, 11.2], y: [-4.7, 4.5] },
  elements: [
    { kind: "segment", from: [0, 2.344], to: [11.2, 2.344], tone: "muted", step: 1, dashed: true },
    { kind: "label", at: [0.1, 2.694], label: "Tropic of Cancer", labelAt: "e", tone: "muted", step: 1 },
    { kind: "segment", from: [0, 0], to: [11.2, 0], tone: "accent", step: 1 },
    { kind: "label", at: [0.1, 0.35], label: "Equator", labelAt: "e", tone: "accent", step: 1 },
    { kind: "segment", from: [0, -2.344], to: [11.2, -2.344], tone: "muted", step: 1, dashed: true },
    { kind: "label", at: [0.1, -1.994], label: "Tropic of Capricorn", labelAt: "e", tone: "muted", step: 1 },
    { kind: "box", at: [4.8, 2.362], w: 0.5, h: 1.819, tone: "muted", step: 6 },
    { kind: "label", at: [4.8, 1.453], label: "Mexico", labelAt: "s", step: 6 },
    { kind: "box", at: [6.1, 2.259], w: 0.5, h: 2.903, tone: "muted", step: 6 },
    { kind: "label", at: [6.1, 3.71], label: "India", labelAt: "n", step: 6 },
    { kind: "box", at: [7.4, 0.411], w: 0.5, h: 1.669, tone: "muted", step: 5 },
    { kind: "label", at: [7.4, 1.246], label: "Colombia", labelAt: "n", step: 5 },
    { kind: "box", at: [8.7, -1.424], w: 0.5, h: 3.902, tone: "good", step: 4 },
    { kind: "label", at: [8.7, -3.375], label: "Brazil", labelAt: "s", step: 4 },
    { kind: "box", at: [10, -2.492], w: 0.5, h: 2.845, tone: "muted", step: 6 },
    { kind: "label", at: [10, -3.914], label: "Australia", labelAt: "s", step: 6 },
  ],
};

/** What the prime meridian crosses, north to south, ending where it meets the equator at sea. */
const primeMeridianFigure: Figure = {
  alt: "A column of boxes listing, north to south, what the prime meridian crosses: England at Greenwich; France and Spain; the Mediterranean Sea; Algeria, Mali and Burkina Faso; Togo and Ghana; and the Gulf of Guinea, where it meets the equator at sea",
  axes: "none",
  view: { x: [0, 10], y: [0.1, 7.3] },
  elements: [
    { kind: "label", at: [5, 6.95], label: "North → south along 0°", labelAt: "n", tone: "muted", step: 1 },
    { kind: "box", at: [5, 6.2], w: 8, h: 0.6, step: 1, label: "England (Greenwich)" },
    { kind: "box", at: [5, 5.1], w: 8, h: 0.6, step: 2, label: "France → Spain" },
    { kind: "vector", from: [5, 5.9], to: [5, 5.4], step: 2 },
    { kind: "box", at: [5, 4], w: 8, h: 0.6, tone: "muted", step: 3, label: "Mediterranean Sea" },
    { kind: "vector", from: [5, 4.8], to: [5, 4.3], step: 3 },
    { kind: "box", at: [5, 2.9], w: 8, h: 0.6, step: 3, label: "Algeria → Mali → Burkina Faso" },
    { kind: "vector", from: [5, 3.7], to: [5, 3.2], step: 3 },
    { kind: "box", at: [5, 1.8], w: 8, h: 0.6, step: 3, label: "Togo → Ghana" },
    { kind: "vector", from: [5, 2.6], to: [5, 2.1], step: 3 },
    { kind: "box", at: [5, 0.7], w: 8, h: 0.6, tone: "muted", step: 5, label: "Gulf of Guinea: meets the equator" },
    { kind: "vector", from: [5, 1.5], to: [5, 1], step: 5 },
  ],
};

/** Four capitals at their real coordinates (x = longitude, y = latitude), with New Delhi's parallel. */
const capitalsFigure: Figure = {
  alt: "Four capitals plotted at their real latitudes and longitudes: New Delhi, with a dashed line along its latitude, 28.6° N, running east; Kathmandu and Thimphu just south of that line; and Dhaka farther east and farther south",
  axes: "none",
  view: { x: [72, 94], y: [22.9, 30] },
  elements: [
    { kind: "point", at: [77.21, 28.61], label: "New Delhi", labelAt: "w", step: 2 },
    { kind: "segment", from: [77.21, 28.61], to: [94, 28.61], tone: "muted", step: 2, dashed: true },
    { kind: "label", at: [93.9, 29.25], label: "28.6° N", labelAt: "w", tone: "muted", step: 2 },
    { kind: "point", at: [85.32, 27.72], label: "Kathmandu", labelAt: "w", step: 3 },
    { kind: "point", at: [89.64, 27.47], label: "Thimphu", labelAt: "s", step: 3 },
    { kind: "point", at: [90.41, 23.81], label: "Dhaka", labelAt: "n", step: 5 },
  ],
};

/** The seven continents' areas as bars, roughly to one scale. */
const continentsFigure: Figure = {
  alt: "Bars comparing the areas of the seven continents, largest first, drawn roughly to one scale: Asia, Africa, North America, South America, Antarctica, Europe and Australia",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.8] },
  elements: [
    { kind: "label", at: [3, 6.3], label: "Asia", labelAt: "w", step: 1 },
    { kind: "box", at: [6.4, 6.3], w: 6.4, h: 0.55, tone: "good", step: 1 },
    { kind: "label", at: [3, 5.35], label: "Africa", labelAt: "w", step: 1 },
    { kind: "box", at: [5.381, 5.35], w: 4.362, h: 0.55, step: 1 },
    { kind: "label", at: [3, 4.4], label: "North America", labelAt: "w", step: 1 },
    { kind: "box", at: [4.972, 4.4], w: 3.544, h: 0.55, step: 1 },
    { kind: "label", at: [3, 3.45], label: "South America", labelAt: "w", step: 1 },
    { kind: "box", at: [4.477, 3.45], w: 2.554, h: 0.55, step: 1 },
    { kind: "label", at: [3, 2.5], label: "Antarctica", labelAt: "w", step: 1 },
    { kind: "box", at: [4.219, 2.5], w: 2.038, h: 0.55, step: 1 },
    { kind: "label", at: [3, 1.55], label: "Europe", labelAt: "w", step: 1 },
    { kind: "box", at: [3.932, 1.55], w: 1.464, h: 0.55, step: 1 },
    { kind: "label", at: [3, 0.6], label: "Australia", labelAt: "w", step: 1 },
    { kind: "box", at: [3.817, 0.6], w: 1.234, h: 0.55, step: 1 },
  ],
};

/** Grasslands by continent: temperate and tropical columns. */
const grasslandsFigure: Figure = {
  alt: "A table of grasslands by continent in two columns. Temperate: the Prairies of North America, the Pampas of South America, the Veld of Africa, the Steppes of Eurasia and the Downs of Australia. Tropical: the Llanos and Campos of South America and the Savanna of Africa",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 6] },
  elements: [
    { kind: "box", at: [4.3, 5.5], w: 3, h: 0.6, tone: "accent", step: 1, label: "Temperate" },
    { kind: "box", at: [7.95, 5.5], w: 3.9, h: 0.6, tone: "good", step: 4, label: "Tropical" },
    { kind: "label", at: [0.1, 4.5], label: "N. America", labelAt: "e", tone: "muted", step: 2 },
    { kind: "box", at: [4.3, 4.5], w: 3, h: 0.6, step: 2, label: "Prairies" },
    { kind: "label", at: [0.1, 3.6], label: "S. America", labelAt: "e", tone: "muted", step: 2 },
    { kind: "box", at: [4.3, 3.6], w: 3, h: 0.6, step: 2, label: "Pampas" },
    { kind: "box", at: [7.95, 3.6], w: 3.9, h: 0.6, step: 5, label: "Llanos, Campos" },
    { kind: "label", at: [0.1, 2.7], label: "Africa", labelAt: "e", tone: "muted", step: 3 },
    { kind: "box", at: [4.3, 2.7], w: 3, h: 0.6, step: 3, label: "Veld" },
    { kind: "box", at: [7.95, 2.7], w: 3.9, h: 0.6, step: 5, label: "Savanna" },
    { kind: "label", at: [0.1, 1.8], label: "Eurasia", labelAt: "e", tone: "muted", step: 3 },
    { kind: "box", at: [4.3, 1.8], w: 3, h: 0.6, step: 3, label: "Steppes" },
    { kind: "label", at: [0.1, 0.9], label: "Australia", labelAt: "e", tone: "muted", step: 3 },
    { kind: "box", at: [4.3, 0.9], w: 3, h: 0.6, step: 3, label: "Downs" },
  ],
};

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`One country is named after a line on the globe. Which country is it, and does that line pass through its capital?`,
    reveal: t`Ecuador: its name is the Spanish word for the equator. The line passes a little north of Quito, the capital, which lies at about 0°13′ S.`,
  },
  explanation: {
    intuition: [
      t`The grid of latitude and longitude names any place on Earth by two numbers.`,
      t`A few lines are worth knowing by heart: the equator, the two tropics and the prime meridian.`,
      t`Each crosses a fixed set of countries, and exam questions often ask which.`,
      t`Latitude, not height and not longitude, tells how far north or south a place lies.`,
      t`Deserts and grasslands follow belts of latitude too, with their own names on each continent.`,
      t`Ranges, plateaus, regions and landlocked countries complete the world map.`,
    ],
    formal: [
      {
        title: "Countries on the equator",
        points: [
          t`The **equator**, 0°, crosses South America, Africa and Asia, with long stretches of ocean between.`,
          t`In South America it crosses Ecuador, Colombia and Brazil, where it passes the mouth of the Amazon.`,
          t`In Africa it crosses São Tomé and Príncipe (its islet Rolas), Gabon, the Republic of the Congo, DR Congo, Uganda, Kenya and Somalia.`,
          t`In the Indian Ocean it passes through the Maldives' waters, between two of its atolls.`,
          t`In Indonesia it crosses Sumatra, Borneo and Sulawesi, then Kiribati's waters in the Pacific; Java lies wholly south of it.`,
          t`Ghana, Togo, Nigeria and Sri Lanka are hot and close to the equator, but all lie north of it.`,
        ],
        figure: equatorFigure,
      },
      {
        title: "The Tropic of Cancer",
        points: [
          t`The **Tropic of Cancer**, about 23½° N, crosses North America, Africa and Asia.`,
          t`In North America it crosses Mexico and the Bahamas.`,
          t`In Africa it crosses the Sahara, through Western Sahara (disputed), Mauritania, Mali, Algeria, Niger, Libya and Egypt.`,
          t`In Arabia it crosses Saudi Arabia, the UAE and Oman.`,
          t`It then crosses India, through eight of its states, and Bangladesh, Myanmar, China and Taiwan.`,
          t`Nepal and Bhutan lie wholly north of it; the hot Sahara and Arabian deserts lie along it.`,
        ],
        figure: cancerFigure,
      },
      {
        title: "Capricorn, and Brazil's two lines",
        points: [
          t`The **Tropic of Capricorn**, about 23½° S, crosses Chile, Argentina, Paraguay and Brazil in South America.`,
          t`In Africa it crosses Namibia, Botswana, South Africa, Mozambique and the island of Madagascar.`,
          t`Across the Indian Ocean, it crosses the middle of Australia.`,
          t`Brazil runs from about 5° N to 34° S, so the equator crosses its north and the Tropic its south.`,
          t`No other country has land on both the equator and a tropic: Colombia and Kenya stop far short of them.`,
          t`Mexico and India reach the Tropic of Cancer but not the equator; Australia lies wholly south of the equator.`,
        ],
        figure: spanFigure,
      },
      {
        title: "The prime meridian and 180°",
        points: [
          t`The **prime meridian**, 0°, runs from pole to pole through Greenwich, in London.`,
          t`South of England it crosses France and Spain, leaving Spain on its east coast.`,
          t`It crosses the Mediterranean Sea into Algeria, then Mali, Burkina Faso, Togo and Ghana.`,
          t`Portugal, Morocco and Senegal lie wholly west of it.`,
          t`It meets the equator at sea, in the Gulf of Guinea: the point 0°, 0° is not on land.`,
          t`On the far side of the globe, the 180° meridian crosses land only in Russia's far east, Fiji and Antarctica.`,
        ],
        figure: primeMeridianFigure,
      },
      {
        title: "Finding places by latitude",
        points: [
          t`Latitude alone tells how far north a place lies; its height and its longitude do not.`,
          t`New Delhi lies at about 28.6° N.`,
          t`Kathmandu, about 27.7° N, and Thimphu, about 27.5° N, lie south of it, though both stand in the Himalaya.`,
          t`Thimphu stands over 2,000 m high; that is its **altitude**, its height above sea level, not its latitude.`,
          t`Dhaka, about 23.8° N, lies just north of the Tropic of Cancer.`,
          t`Dhaka lies farthest east of the four, at about 90° E, yet farthest south: longitude tells only east and west.`,
        ],
        figure: capitalsFigure,
      },
      {
        title: "The continents",
        points: [
          t`By area the continents rank: Asia, Africa, North America, South America, Antarctica, Europe, Australia.`,
          t`Asia, the largest, has nearly a third of the Earth's land; Australia is the smallest.`,
          t`Africa is the only continent that both the equator and the prime meridian cross.`,
          t`The highest peaks include Everest in Asia, Aconcagua in South America, Denali in North America and Kilimanjaro in Africa.`,
          t`Antarctica's highest is the Vinson Massif; Europe's is usually given as Elbrus, in Russia's Caucasus.`,
          t`Mount Kosciuszko is the highest peak of mainland Australia.`,
        ],
        figure: continentsFigure,
      },
      {
        title: "Landlocked countries",
        points: [
          t`A **landlocked** country has no coast on the sea; a shore on a landlocked lake does not count.`,
          t`Laos is the only landlocked country of Southeast Asia; Nepal, Bhutan and Afghanistan are landlocked in South Asia.`,
          t`Kazakhstan, the largest landlocked country, borders the Caspian Sea, itself a landlocked lake.`,
          t`Bolivia and Paraguay are South America's two landlocked countries; Bolivia lost its Pacific coast to Chile in the War of the Pacific (1879–1884).`,
          t`Ethiopia has been landlocked since Eritrea, with its Red Sea coast, became independent in 1993.`,
          t`Mongolia, Switzerland, Austria, Mali and Niger are landlocked too; the DR Congo reaches the Atlantic by a short coast.`,
        ],
      },
      {
        title: "Deserts by continent",
        points: [
          t`A **desert** is a region of very little rain, usually less than about 25 cm a year.`,
          t`Most of the great hot deserts lie near the tropics, about 15° to 30° from the equator, not on it.`,
          t`Africa has the **Sahara**, the largest hot desert, in the north, and the **Kalahari** and **Namib** in the south.`,
          t`The Namib runs along Namibia's Atlantic coast; the **Atacama**, one of the driest places on Earth, lies in northern Chile.`,
          t`Asia has the Arabian and Thar deserts and the cold Gobi; North America has the Mojave and the Sonoran.`,
          t`Australia has the Great Victoria and the Great Sandy deserts.`,
        ],
      },
      {
        title: "Grasslands by continent",
        points: [
          t`**Temperate grasslands** lie in the mid-latitudes, mostly in the interiors of the continents.`,
          t`They include the **Prairies** of North America and the **Pampas** of Argentina.`,
          t`They include, too, the **Steppes** of Eurasia, the **Veld** of South Africa and the **Downs** of Australia.`,
          t`**Tropical grasslands** lie within the tropics, between the equatorial rainforests and the hot deserts.`,
          t`They include the **Savanna** of Africa, the **Llanos** of Venezuela and Colombia, and the **Campos** of Brazil.`,
          t`The Pampas, though in South America, are temperate: they lie about 35° S, outside the tropics.`,
        ],
        figure: grasslandsFigure,
      },
      {
        title: "Ranges, plateaus and regions",
        points: [
          t`The **Plateau of Tibet**, the highest and largest plateau, lies between the Kunlun Mountains to the north and the Himalaya to the south.`,
          t`The **Andes**, along South America's west, are the longest range on land; the **Rockies** run through western North America.`,
          t`The **Atlas** Mountains rise in north-west Africa; the **Pyrenees** part France from Spain.`,
          t`The **Alps** cross Switzerland and Austria, the **Apennines** run down Italy, and the **Black Forest** is in south-west Germany.`,
          t`The **Horn of Africa**, jutting into the Arabian Sea, is Somalia, Ethiopia, Eritrea and Djibouti.`,
          t`**Scandinavia** is Norway, Sweden and Denmark; Greenland, the largest island, belongs to the Kingdom of Denmark.`,
        ],
      },
    ],
    worked: {
      prompt: t`Arrange these capitals from north to south: Colombo (Sri Lanka's commercial capital, 6.9° N, 79.9° E), Kabul (34.5° N, 69.2° E), Malé (4.2° N, 73.5° E) and Islamabad (33.7° N, 73.1° E).`,
      steps: [
        t`How far north a place lies depends on its latitude alone, so compare the first numbers.`,
        t`Kabul, at 34.5° N, has the largest latitude; Islamabad, at 33.7° N, comes next.`,
        t`Colombo, at 6.9° N, lies far south of both; Malé, at 4.2° N, lies nearest the equator.`,
        t`The longitudes, from 69° E to 80° E, play no part: they tell how far east each city lies.`,
      ],
      answer: t`Kabul, Islamabad, Colombo, Malé.`,
    },
    visualSpec: t`A blank globe on which the student drags country labels onto the equator, the tropics and the prime meridian, then slides a marker to read any place's latitude and longitude.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Misjudges how far north or south a place lies by a few degrees: puts the equator through Java or Sri Lanka, the Tropic of Cancer north of India through Nepal and Bhutan, the Atacama in southern Chile, or Kathmandu north of New Delhi because Nepal lies north of India on the map.",
      remediation: "Read each place's latitude. Java lies south of the equator and Sri Lanka north of it; Nepal and Bhutan lie north of the Tropic of Cancer; the Atacama is in northern Chile; Kathmandu, about 27.7° N, lies south of New Delhi, about 28.6° N.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Mixes up two lines of the same kind: swaps the Tropics of Cancer and Capricorn (giving Cancer Chile or South Africa), or swaps the prime meridian and the 180° meridian (giving 0° Russia's far east or Fiji).",
      remediation: "The Tropic of Cancer, about 23½° N, crosses Mexico, the Sahara, Arabia and India; the Tropic of Capricorn, about 23½° S, crosses Chile, Brazil, southern Africa and Australia. The prime meridian crosses western Europe and West Africa; the 180° meridian crosses Russia's far east and Fiji.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Thinks a country on the equator, such as Colombia, Kenya or Indonesia, stretches to a tropic too.",
      remediation: "Brazil alone has land from the equator to a tropic: it runs from about 5° N to 34° S. Colombia, Kenya and Indonesia lie, on land, within about 13° of the equator, far from either tropic.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Runs the prime meridian down Africa's Atlantic side, through Morocco and Senegal, instead of through Algeria and Ghana.",
      remediation: "From Spain's east coast the prime meridian crosses the Mediterranean into Algeria, then Mali, Burkina Faso, Togo and Ghana. Portugal, Morocco and Senegal lie wholly west of it.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Mixes up the equator and the prime meridian in Africa: sends the equator through Ghana and Togo, where the prime meridian runs, or the prime meridian through Kenya and Somalia, where the equator runs.",
      remediation: "The prime meridian crosses Togo and Ghana and meets the equator at sea, in the Gulf of Guinea. The equator crosses Africa farther south and east, through Gabon, the Congos, Uganda, Kenya and Somalia.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Puts the tropical belts on the equator itself: thinks the hottest deserts, such as the Sahara or Arabia, lie on it, or that the savanna grows there.",
      remediation: "The equator gets rain all year and carries rainforest, as in the Congo Basin. The savanna lies on either side of the rainforest, and the great hot deserts lie farther out, near the tropics.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Mixes up latitude and longitude: takes the place farthest east, with the largest longitude, to lie farthest north.",
      remediation: "Latitude tells how far north a place lies; longitude tells how far east. Dhaka, at about 90° E, lies farther east than New Delhi, Kathmandu or Thimphu, but at about 23.8° N it lies farthest south of the four.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Puts a desert or a grassland on the wrong continent: the Namib in South America, or the Veld in Australia.",
      remediation: "The Namib runs along the Atlantic coast of Namibia, in Africa; South America's coastal desert is the Atacama. The Veld is the grassland of South Africa; Australia's are the Downs.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Mixes up tropical and temperate grasslands: calls the Pampas or the Veld tropical, or the Llanos or the Campos temperate.",
      remediation: "Temperate grasslands lie in the mid-latitudes: the Prairies, the Pampas, the Steppes, the Veld and the Downs. Tropical grasslands lie within the tropics, between the rainforests and the deserts: the Savanna, the Llanos and the Campos.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Confuses altitude with latitude: takes the highest-standing place, such as Thimphu in the Himalaya, to lie farthest north.",
      remediation: "Altitude is height above sea level; latitude is distance north or south of the equator. Thimphu stands over 2,000 m high but lies at about 27.5° N, south of New Delhi.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-in-space-maps-and-coordinates/2019 Sep ccd8ce9f" },
      stem: t`Which one of the following statements about the equator is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "equator" } },
      options: [
        { key: "A", text: t`It crosses Saudi Arabia and Egypt.`, correct: false, misconceptionId: "C02-M6", value: "saudi_egypt" },
        { key: "B", text: t`It crosses Sumatra and Borneo.`, correct: true, value: "sumatra_borneo" },
        { key: "C", text: t`It crosses Java and Sri Lanka.`, correct: false, misconceptionId: "C02-M1", value: "java_sri_lanka" },
        { key: "D", text: t`It crosses Ghana and Togo.`, correct: false, misconceptionId: "C02-M5", value: "ghana_togo" },
      ],
      solution: {
        steps: [
          t`The equator crosses Indonesia's Sumatra and Borneo (and Sulawesi); Java lies wholly south of it, and Sri Lanka north.`,
          t`In Africa it crosses Gabon, the Congos, Uganda, Kenya and Somalia; Ghana and Togo lie north of it, on the prime meridian.`,
          t`Saudi Arabia and Egypt lie on the Tropic of Cancer, far north of the equator.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-in-space-maps-and-coordinates/practice 4f3f15ec" },
      stem: t`Which one of the following statements about the tropics is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "tropics" } },
      options: [
        { key: "A", text: t`The Tropic of Cancer crosses Chile and South Africa.`, correct: false, misconceptionId: "C02-M2", value: "cancer_chile_south_africa" },
        { key: "B", text: t`The Tropic of Capricorn crosses Colombia and Kenya.`, correct: false, misconceptionId: "C02-M3", value: "capricorn_colombia_kenya" },
        { key: "C", text: t`The Tropic of Cancer crosses Nepal and Bhutan.`, correct: false, misconceptionId: "C02-M1", value: "cancer_nepal_bhutan" },
        { key: "D", text: t`The Tropic of Capricorn crosses Brazil and Australia.`, correct: true, value: "capricorn_brazil_australia" },
      ],
      solution: {
        steps: [
          t`The Tropic of Capricorn crosses Brazil in South America and the middle of Australia.`,
          t`Chile and South Africa lie on the Tropic of Capricorn, not on the Tropic of Cancer.`,
          t`Colombia and Kenya lie close to the equator and reach neither tropic.`,
          t`Nepal and Bhutan lie wholly north of the Tropic of Cancer, which crosses India's middle.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/2022 Sep 35cd56be" },
      stem: t`The prime meridian (0°) passes through which one of the following pairs of countries?`,
      verify: { kind: "value", inputs: {  }, params: { q: "prime" } },
      options: [
        { key: "A", text: t`Algeria and Ghana`, correct: true, value: "algeria_ghana" },
        { key: "B", text: t`Morocco and Senegal`, correct: false, misconceptionId: "C02-M4", value: "morocco_senegal" },
        { key: "C", text: t`Russia and Fiji`, correct: false, misconceptionId: "C02-M2", value: "russia_fiji" },
        { key: "D", text: t`Kenya and Somalia`, correct: false, misconceptionId: "C02-M5", value: "kenya_somalia" },
      ],
      solution: {
        steps: [
          t`From Greenwich the prime meridian runs south through France and Spain, then Algeria, Mali, Burkina Faso, Togo and Ghana.`,
          t`Morocco and Senegal lie wholly west of it.`,
          t`Russia's far east and Fiji lie on the 180° meridian; Kenya and Somalia lie on the equator.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/2023 Apr 5c6783ed" },
      stem: t`Which one among the following capitals lies farthest north?`,
      verify: { kind: "value", inputs: {  }, params: { q: "north" } },
      options: [
        { key: "A", text: t`Thimphu`, correct: false, misconceptionId: "C02-M10", value: "thimphu" },
        { key: "B", text: t`Dhaka`, correct: false, misconceptionId: "C02-M7", value: "dhaka" },
        { key: "C", text: t`New Delhi`, correct: true, value: "new_delhi" },
        { key: "D", text: t`Kathmandu`, correct: false, misconceptionId: "C02-M1", value: "kathmandu" },
      ],
      solution: {
        steps: [
          t`Compare latitudes: New Delhi about 28.6° N, Kathmandu 27.7° N, Thimphu 27.5° N, Dhaka 23.8° N.`,
          t`New Delhi has the largest latitude, so it lies farthest north.`,
          t`Thimphu stands highest and Dhaka lies farthest east, but neither height nor longitude tells how far north a place lies.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/world-and-human-geography/practice 51806940" },
      stem: t`Which one of the following statements about deserts is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "deserts" } },
      options: [
        { key: "A", text: t`The Namib lies on the Pacific coast of South America.`, correct: false, misconceptionId: "C02-M8", value: "namib_south_america" },
        { key: "B", text: t`The Atacama lies in southern Chile.`, correct: false, misconceptionId: "C02-M1", value: "atacama_southern_chile" },
        { key: "C", text: t`The Sahara lies on the equator.`, correct: false, misconceptionId: "C02-M6", value: "sahara_equator" },
        { key: "D", text: t`The Kalahari lies in Botswana.`, correct: true, value: "kalahari_southern_africa" },
      ],
      solution: {
        steps: [
          t`The Kalahari lies in Botswana and reaches into Namibia and South Africa, in southern Africa.`,
          t`The Namib lies on Africa's Atlantic coast, in Namibia; the Atacama lies in northern Chile.`,
          t`The Sahara lies in northern Africa, along the Tropic of Cancer, far north of the equator.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/climatology-atmosphere-and-weather/2026 Sep fa514301" },
      stem: t`Which one of the following statements about grasslands is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "grass" } },
      options: [
        { key: "A", text: t`The Savanna grows on the equator, in the heart of the Congo rainforest.`, correct: false, misconceptionId: "C02-M6", value: "savanna_equatorial" },
        { key: "B", text: t`The Steppes of Eurasia are temperate grasslands.`, correct: true, value: "steppes_temperate" },
        { key: "C", text: t`The Pampas of Argentina are tropical grasslands.`, correct: false, misconceptionId: "C02-M9", value: "pampas_tropical" },
        { key: "D", text: t`The Veld of Australia is a temperate grassland.`, correct: false, misconceptionId: "C02-M8", value: "veld_australia" },
      ],
      solution: {
        steps: [
          t`The Steppes of Eurasia, like the Prairies, are temperate grasslands of the mid-latitudes.`,
          t`The Pampas of Argentina lie about 35° S, outside the tropics, so they are temperate too.`,
          t`The Veld is the grassland of South Africa; Australia's are the Downs.`,
          t`The Savanna is tropical, but the Congo Basin, on the equator, is rainforest; the Savanna lies north and south of it.`,
        ],
      },
    },
  ],
};
