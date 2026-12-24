import type { Concept, Figure, FigureElement, Pt } from "../../../types.ts";

const t = String.raw;

type Tone = FigureElement["tone"];
const box = (at: Pt, w: number, h: number, label: string, step?: number, tone?: Tone): FigureElement => ({
  kind: "box", at, w, h, label, ...(tone && { tone }), ...(step && { step }),
});
const text = (at: Pt, label: string, labelAt: FigureElement["labelAt"], step?: number, tone: Tone = "muted"): FigureElement => ({
  kind: "label", at, label, labelAt, tone, ...(step && { step }),
});
const line = (from: Pt, to: Pt, step?: number): FigureElement => ({ kind: "segment", from, to, tone: "muted", ...(step && { step }) });
const arrow = (from: Pt, to: Pt, step?: number, tone?: Tone): FigureElement => ({
  kind: "vector", from, to, ...(tone && { tone }), ...(step && { step }),
});

/**
 * NCERT Class 12 Fundamentals of Human Geography, chs 4 to 6: the sectors as a ladder, top to bottom, each with its
 * examples. Collar names only where NCERT gives them: red collar for primary workers (ch. 4), blue collar for
 * production workers (ch. 5, high-tech industry), gold collar for quinary professions (ch. 6).
 */
const ROWS: [number, string, string, string | undefined][] = [
  [9.4, "Primary", "farming, mining", "red collar"],
  [7.4, "Secondary", "making goods", "blue collar"],
  [5.4, "Tertiary", "trade, transport", undefined],
  [3.4, "Quaternary", "information, R&D", undefined],
  [1.4, "Quinary", "ideas, decisions", "gold collar"],
];
const sectorsFigure: Figure = {
  alt: "A ladder of five boxes, top to bottom, joined by arrows: primary (farming, mining; red collar), secondary (making goods; blue collar), tertiary (trade, transport), quaternary (information, R&D) and quinary (ideas, decisions; gold collar)",
  axes: "none",
  view: { x: [0, 10], y: [0.5, 10.3] },
  elements: ROWS.flatMap(([y, name, example, collar], i): FigureElement[] => [
    box([2.3, y], 4.0, 1.1, name, i + 2, i === 0 ? "good" : "accent"),
    text([4.7, y + 0.25], example, "e", i + 2, "accent"),
    ...(collar ? [text([4.7, y - 0.4], collar, "e", i + 2)] : []),
    ...(i > 0 ? [arrow([2.3, y + 1.4], [2.3, y + 0.6], i + 2, "muted")] : []),
  ]),
};

/** NCERT ch. 4: transhumance, drawn as a side view of plains rising to mountain pastures. */
const GROUND: Pt[] = [[0, 1], [3.8, 1], [5.0, 1.4], [6.4, 2.8], [7.2, 4.3], [8.2, 5.0], [9.0, 4.8], [10, 4.2]];
const transhumanceFigure: Figure = {
  alt: "A side view of a plain rising to mountains: an arrow labelled summer climbs from the plains up to the mountain pastures, and an arrow labelled winter comes back down to the plains",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 6.6] },
  elements: [
    { kind: "curve", points: GROUND, tone: "muted", step: 1 },
    text([1.2, 1.0], "plains", "n", 1),
    text([8.2, 5.0], "mountain pastures", "n", 1),
    arrow([2.6, 1.7], [7.0, 4.6], 2, "good"),
    text([4.6, 3.02], "summer", "se", 2, "good"),
    arrow([6.2, 5.6], [1.0, 2.5], 2, "bad"),
    text([3.35, 3.9], "winter", "nw", 2, "bad"),
  ],
};

/** NCERT ch. 4's agricultural systems: subsistence on one side, the systems that grow for sale on the other. */
const LEFT_X = 2.4;
const RIGHT_X = 7.6;
const SALE = ["Plantation", "Extensive grain", "Mixed", "Dairy", "Mediterranean", "Market gardening"];
const farmingFigure: Figure = {
  alt: "A tree: farming splits into subsistence (primitive, intensive) and farming for sale (plantation, extensive grain, mixed, dairy, Mediterranean, market gardening)",
  axes: "none",
  view: { x: [0, 10], y: [-0.5, 9.0] },
  elements: [
    box([5, 8.4], 3.0, 0.8, "Farming", 1),
    line([4.3, 8.0], [LEFT_X, 7.4], 2),
    box([LEFT_X, 7.0], 4.0, 0.8, "Subsistence", 2, "good"),
    line([0.7, 6.6], [0.7, 4.5], 3),
    line([0.7, 5.6], [1.0, 5.6], 3),
    box([2.7, 5.6], 3.4, 0.7, "Primitive", 3, "good"),
    line([0.7, 4.5], [1.0, 4.5], 3),
    box([2.7, 4.5], 3.4, 0.7, "Intensive", 3, "good"),
    line([5.7, 8.0], [RIGHT_X, 7.4], 4),
    box([RIGHT_X, 7.0], 4.0, 0.8, "For sale", 4, "bad"),
    line([5.3, 6.6], [5.3, 0.1], 4),
    ...SALE.flatMap((name, i): FigureElement[] => {
      const y = 5.6 - 1.1 * i;
      return [line([5.3, y], [5.6, y], 4), box([RIGHT_X, y], 4.0, 0.7, name, 4, "bad")];
    }),
  ],
};

/** NCERT ch. 5, Fig. 5.1: the four ways of classifying manufacturing industries, each with its classes. */
const INDUSTRY_ROWS: [number, string, string, number][] = [
  [4.1, "Size", "cottage, small, large", 4],
  [3.0, "Raw material", "agro, mineral, forest", 5],
  [1.9, "Product", "basic, consumer goods", 6],
  [0.8, "Ownership", "public, private, joint", 6],
];
const industriesFigure: Figure = {
  alt: "Industries grouped four ways, as rows: by size (cottage, small, large), by raw material (agro, mineral, forest), by product (basic, consumer goods) and by ownership (public, private, joint)",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 5.4] },
  elements: [
    text([0.2, 5.0], "Industries, grouped by:", "e", undefined, "accent"),
    ...INDUSTRY_ROWS.flatMap(([y, name, classes, step]): FigureElement[] => [
      box([1.9, y], 3.4, 0.8, name, step),
      text([3.8, y], classes, "e", step, "accent"),
    ]),
  ],
};

export const c04: Concept = {
  id: "C04",
  status: "approved",
  hook: {
    prompt: t`A cotton farmer, a worker in a spinning mill, a trader who sells the cloth and a researcher who tracks world cotton prices all earn their living from cotton. Do they all do the same kind of economic activity?`,
    reveal: t`No. The farmer takes a product from nature (primary); the mill worker turns it into yarn of higher value (secondary); the trader provides a service (tertiary); the researcher works with information (quaternary).`,
  },
  explanation: {
    intuition: [
      t`Human activities that earn an income are **economic activities**; NCERT groups them as primary, secondary, tertiary and quaternary.`,
      t`**Primary** activities take products straight from nature: gathering, herding, fishing, forestry, farming and mining.`,
      t`**Secondary** activities turn raw materials into goods of higher value: manufacturing, processing and construction.`,
      t`**Tertiary** activities provide services rather than goods: trade, transport, communication, and the work of doctors and teachers.`,
      t`**Quaternary** activities are knowledge work: collecting, producing and spreading information, and research.`,
      t`**Quinary** activities, a further step, belong to the top decision-makers, who create and interpret ideas.`,
    ],
    formal: [
      {
        title: "Primary activities",
        points: [
          t`**Primary activities** use the Earth's resources directly: land, water, vegetation, building materials and minerals.`,
          t`They include hunting and gathering, herding, fishing, forestry, farming, and mining and quarrying.`,
          t`They depend directly on the environment, so climate, soil and relief shape what can be done where.`,
          t`NCERT calls people in primary activities **red-collar workers**, because their work is outdoors.`,
          t`**Gathering**, with hunting the oldest economic activity, survives where the climate is harsh: the Amazon Basin, tropical Africa, northern Canada.`,
          t`Some gathering is now for sale: tree bark gives quinine and cork, and the zapota tree's milky juice gives chicle for chewing gum.`,
        ],
      },
      {
        title: "Nomadic herding and ranching",
        points: [
          t`In **nomadic herding**, herders live off their animals for food, clothing, shelter, tools and transport, moving with them to find pasture and water.`,
          t`Its core region runs from North Africa's Atlantic shores across Arabia into Mongolia and Central China; another is the tundra of Eurasia.`,
          t`The animals suit the land: sheep, goats and camels in deserts, yak and llamas in Tibet and the Andes, reindeer in the Arctic.`,
          t`**Commercial livestock rearing** is more organised and capital intensive, on permanent **ranches**: large areas fenced into parcels grazed in turn.`,
          t`A ranch usually specialises in one type of animal, such as sheep, cattle, goats or horses, and its meat, wool, hides and skins are exported.`,
          t`It is important in New Zealand, Australia, Argentina, Uruguay and the United States.`,
        ],
      },
      {
        title: "Transhumance",
        points: [
          t`Herders move either over long distances across the land, or up and down between heights in the mountains.`,
          t`**Transhumance** is the move from the plains up to mountain pastures in summer, and back down to the plains in winter.`,
          t`In the Himalayas, the Gujjars, Bakarwals, Gaddis and Bhotiyas practise it.`,
          t`In the tundra, nomadic herders move from south to north in summer, and from north to south in winter.`,
          t`The number of pastoral nomads is falling, because of political boundaries and governments' new settlement plans.`,
        ],
        figure: transhumanceFigure,
      },
      {
        title: "Kinds of farming",
        points: [
          t`Farming differs with physical and social conditions, which gives rise to different **agricultural systems**.`,
          t`In **subsistence agriculture**, the farming area consumes all, or nearly all, of what it grows.`,
          t`It is either primitive (shifting cultivation) or intensive.`,
          t`Other systems grow mainly for sale: plantations, extensive grain, mixed, dairy, Mediterranean farming and market gardening.`,
          t`Farms can also be grouped by how they are owned and run: **co-operative** and **collective** farming.`,
        ],
        figure: farmingFigure,
      },
      {
        title: "Subsistence farming",
        points: [
          t`**Shifting cultivation**, or primitive subsistence agriculture, is practised by many tribes in the tropics of Africa, the Americas and South-east Asia.`,
          t`The forest is cleared by fire (**slash and burn**); after about 3 to 5 years the soil wears out and the farmer moves on.`,
          t`Its names: **jhuming** in north-eastern India, **milpa** in Central America and Mexico, **ladang** in Indonesia and Malaysia.`,
          t`**Intensive subsistence agriculture** is found in densely populated monsoon Asia; one kind is dominated by wet paddy (rice).`,
          t`Its holdings are small and worked by family labour: the yield per unit area is high, but the output per worker is low.`,
          t`Where paddy will not grow, as in northern China, Manchuria, North Korea and North Japan, farmers grow wheat, soyabean, barley and sorghum.`,
        ],
      },
      {
        title: "Plantations and grain farms",
        points: [
          t`**Plantation agriculture** was introduced by Europeans in their colonies in the tropics.`,
          t`Its crops include tea, coffee, cocoa, rubber, cotton, oil palm, sugarcane, bananas and pineapples.`,
          t`Its marks: large estates, large capital, scientific methods, **single-crop specialisation**, cheap labour, and transport to factories and markets.`,
          t`The British set up tea gardens in India and Sri Lanka and rubber plantations in Malaysia; the French grew cocoa and coffee in West Africa.`,
          t`**Extensive commercial grain cultivation** grows mainly wheat on very large, mechanised farms in the semi-arid interiors of the mid-latitudes.`,
          t`Low yield per acre, high per person: it is best developed in the Eurasian steppes, the Prairies, the Pampas, the Velds and the Australian Downs.`,
        ],
      },
      {
        title: "Mixed, dairy and Mediterranean",
        points: [
          t`**Mixed farming**, in north-western Europe, eastern North America and other temperate lands, gives equal weight to crops and animals.`,
          t`Its farms are moderate in size; fodder crops, crop rotation and intercropping keep the soil fertile.`,
          t`**Dairy farming**, the rearing of milch animals, is capital intensive and labour intensive, with no off season.`,
          t`It lies near cities and industrial centres, its market for fresh milk; north-western Europe is its largest region.`,
          t`**Mediterranean agriculture**, around the Mediterranean Sea and in central Chile and southern California, is an important supplier of citrus fruits.`,
          t`Its speciality is **viticulture**, grape growing for wine; it also grows olives and figs, and winter fruit and vegetables for Europe and North America.`,
        ],
      },
      {
        title: "Market gardens and farm ownership",
        points: [
          t`**Market gardening** grows high-value vegetables, fruits and flowers on small farms, solely for city markets, with good transport links.`,
          t`It is both labour and capital intensive; the Netherlands specialises in flowers, especially tulips.`,
          t`**Truck farming** grows vegetables only, on farms no farther from the market than a truck can travel overnight.`,
          t`In **factory farming**, poultry and cattle are reared in stalls and pens on manufactured feed, in western Europe and North America.`,
          t`In **co-operative farming**, farmers pool their resources voluntarily but keep their own farms; Denmark is its great success.`,
          t`In **collective farming**, the **kolkhoz** of the former Soviet Union, farmers pooled land, livestock and labour, keeping only small plots.`,
        ],
      },
      {
        title: "Secondary activities",
        points: [
          t`**Secondary activities** add value to natural resources by turning raw materials into goods: cotton into yarn, iron ore into steel.`,
          t`They cover manufacturing, processing and construction.`,
          t`**Manufacturing** once meant "making by hand"; it now includes goods made by machines, from handicrafts to space vehicles.`,
          t`By **size**: household (cottage) industries at home with family labour, small-scale workshops, and large-scale factories.`,
          t`By **raw material**: agro-based (sugar, cotton textiles), mineral-based, chemical-based, forest-based and animal-based industries.`,
          t`By **product**, basic industries (iron and steel, used to make other goods) or consumer goods; by **ownership**, public, private or joint sector.`,
        ],
        figure: industriesFigure,
      },
      {
        title: "Where industries locate",
        points: [
          t`Industries locate where costs are lowest; access to a **market** is the most important factor.`,
          t`Industries using cheap, bulky, **weight-losing** raw materials, such as steel, sugar and cement, lie close to their raw material.`,
          t`Industries that use much power, such as aluminium, lie near their energy source; **agglomeration economies** are savings from nearness to linked industries.`,
          t`**Footloose industries** depend on no specific raw material but on parts obtainable anywhere, so they can be located in many places.`,
          t`**High-tech industry** applies intensive research and development; professional (white-collar) workers greatly outnumber production (blue-collar) workers.`,
          t`Concentrated, highly specialised high-tech regions are **technopolies**, such as Silicon Valley near San Francisco.`,
        ],
      },
      {
        title: "Tertiary activities",
        points: [
          t`**Tertiary activities** provide services rather than goods; they are not directly involved in processing raw materials.`,
          t`They rely on workers' skills, experience and knowledge more than on machinery and factory processes.`,
          t`NCERT groups them as trade, transport, communication and services.`,
          t`**Trade** is buying and selling goods produced elsewhere: retail (selling to consumers) and wholesale (in bulk).`,
          t`Services range from low-order ones, such as grocery shops, to high-order ones, such as accountants; Mumbai's dabbawalas offer a personal service.`,
          t`Early in development a larger share of people work in primary activities; in a developed economy most work in tertiary ones.`,
        ],
      },
      {
        title: "Quaternary, quinary, outsourcing",
        points: [
          t`The knowledge-oriented part of the service sector divides into **quaternary** and **quinary** activities.`,
          t`**Quaternary** activities collect, produce and spread information, and centre on research: from tax consultants to software developers.`,
          t`They are not tied to resources or the environment, and like some tertiary work they can be **outsourced**, given to an outside agency.`,
          t`**Quinary** activities, of top decision-makers, create, rearrange and interpret ideas; NCERT calls them **gold-collar** professions.`,
          t`Outsourcing has opened many call centres (**BPO**, business process outsourcing) in India, China, Eastern Europe, Israel, the Philippines and Costa Rica.`,
          t`**KPO** (knowledge processing outsourcing), such as research and legal work, needs highly skilled workers; NCERT lists it among new quinary trends.`,
        ],
      },
    ],
    worked: {
      prompt: t`Tea reaches your cup through many hands. Place each in its sector: a picker on an Assam tea estate, a worker in the estate's tea factory, a shopkeeper who sells the packets, and an analyst who collects and publishes tea-auction prices.`,
      steps: [
        t`The picker takes leaves straight from the plant, on a plantation: a primary activity.`,
        t`The factory worker processes the leaf into packed tea, adding value: a secondary, agro-based activity.`,
        t`The shopkeeper sells goods produced elsewhere, a service: tertiary (retail trade).`,
        t`The analyst collects and spreads information: a quaternary activity.`,
      ],
      answer: t`Primary, secondary, tertiary and quaternary, in that order.`,
    },
    figure: sectorsFigure,
    visualSpec: t`A ladder of the five sectors on which the student drags workers (a jhum farmer, a sugar-mill hand, a dabbawala, a software developer, a chief executive) onto their rungs, and taps a farming type to light up where in the world it is practised.`,
  },
  misconceptions: [
    {
      id: "C04-M1",
      mistake: "Sorts an activity by its material rather than by the work done: thinks turning a natural product into goods (iron ore into steel, sugarcane into sugar) is still primary, because the material came from nature.",
      remediation: "Primary activities take products from nature. Turning them into goods of higher value, as a steel plant or a sugar mill does, is a secondary activity: steel is mineral-based, sugar agro-based.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M2",
      mistake: "Swaps quaternary and quinary activities: gives the creation and interpretation of ideas, and the gold-collar title of the top decision-makers, to the quaternary sector.",
      remediation: "Quaternary activities collect, produce and spread information, and centre on research. Quinary activities, of the top decision-makers, create, rearrange and interpret ideas: NCERT's gold-collar professions.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M3",
      mistake: "Treats knowledge work as an ordinary tertiary service like a shop: does not set apart the quaternary and quinary activities, and thinks such work must be done where its customers are, so it cannot be outsourced.",
      remediation: "NCERT sets the knowledge-oriented services apart as quaternary and quinary activities. They are not tied to resources or a local market, and like some tertiary work they can be outsourced.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M4",
      mistake: "Mixes up the collar names: calls outdoor primary workers blue-collar, or thinks blue-collar production workers outnumber white-collar professionals in high-tech industry.",
      remediation: "NCERT calls primary workers red-collar, for their outdoor work. In high-tech industry, professional (white-collar) workers greatly outnumber production (blue-collar) workers.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M5",
      mistake: "Reverses the seasonal moves of herders: thinks they go to the mountains, or north in the tundra, for winter, and come down or south in summer.",
      remediation: "In transhumance, herders go up to mountain pastures in summer and down to the plains in winter. In the tundra, nomadic herders move north in summer and south in winter.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M6",
      mistake: "Swaps nomadic herding and commercial livestock rearing: gives the nomads one kind of animal on fenced, permanent ranches, or takes ranching for a subsistence activity of herders on the move.",
      remediation: "Nomadic herding is subsistence: herders live off their animals and move with them. Commercial livestock rearing is organised and capital intensive: one type of animal on permanent, fenced ranches.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M7",
      mistake: "Swaps intensive subsistence and extensive commercial grain farming: gives the small, crowded paddy farms of monsoon Asia the big mechanised farms' high output per worker, or the reverse.",
      remediation: "Intensive subsistence farms are small and worked by family labour: high yield per unit area, low output per worker. Extensive grain farms are very large and mechanised: low yield per acre, high per person.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M8",
      mistake: "Confuses mixed farming with extensive grain farming, since both grow wheat, barley, oats and rye in temperate lands: thinks mixed farms are the huge mechanised grain farms of the semi-arid interiors.",
      remediation: "Mixed farms are moderate in size and give equal weight to crops and animals, in north-western Europe and eastern North America. The very large, mechanised wheat farms of the semi-arid interiors are extensive grain farms.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M9",
      mistake: "Blurs high-tech manufacturing and knowledge services: puts idea or software work in the secondary sector because high-tech industry rests on research, or puts a high-tech factory in the quaternary sector.",
      remediation: "High-tech industry, with robots and computer-aided design, is still manufacturing: secondary. Information, research and software services are quaternary; creating and interpreting ideas is quinary.",
      fallback: { kind: "none" },
    },
    {
      id: "C04-M10",
      mistake: "Takes plantation agriculture for any large single-crop farm, including the wheat farms of the mid-latitude grasslands.",
      remediation: "Plantations are estates in the tropics, introduced by Europeans in their colonies, growing crops such as tea, coffee, rubber and sugarcane. The wheat farms of the mid-latitude interiors are extensive grain farms.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C04-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2022 Sep ab81e7f9" },
      stem: t`The activities or services that focus on the creation, rearrangement and interpretation of new and existing ideas are called`,
      verify: { kind: "value", inputs: {  }, params: { q: "quinary" } },
      options: [
        { key: "A", text: t`quaternary activities`, correct: false, misconceptionId: "C04-M2", value: "quaternary" },
        { key: "B", text: t`quinary activities`, correct: true, value: "quinary" },
        { key: "C", text: t`tertiary activities`, correct: false, misconceptionId: "C04-M3", value: "tertiary" },
        { key: "D", text: t`secondary activities`, correct: false, misconceptionId: "C04-M9", value: "secondary" },
      ],
      solution: {
        steps: [
          t`NCERT: quinary activities focus on the creation, rearrangement and interpretation of new and existing ideas, the gold-collar work of top decision-makers.`,
          t`Quaternary activities collect, produce and spread information; both are knowledge-oriented services, set apart from ordinary tertiary work.`,
          t`Neither is manufacturing, so neither is secondary.`,
          t`NCERT does call quinary activities a subdivision of the tertiary sector, but tertiary is the broad sector: the activities this definition names are quinary.`,
        ],
      },
    },
    {
      id: "C04-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/practice ba681664" },
      stem: t`Which one of the following statements about primary activities is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "primary" } },
      options: [
        { key: "A", text: t`Primary activities depend directly on the environment: its land, water, plants and minerals.`, correct: true, value: "env_direct" },
        { key: "B", text: t`Turning iron ore into steel is a primary activity, since the ore comes from a mine.`, correct: false, misconceptionId: "C04-M1", value: "ore_steel_primary" },
        { key: "C", text: t`People in primary activities are called blue-collar workers, as they work outdoors.`, correct: false, misconceptionId: "C04-M4", value: "primary_blue_collar" },
        { key: "D", text: t`Commercial livestock ranching is a subsistence activity of herders who move with their herds.`, correct: false, misconceptionId: "C04-M6", value: "ranching_subsistence" },
      ],
      solution: {
        steps: [
          t`Primary activities use the Earth's resources directly, so they depend directly on the environment.`,
          t`Turning ore into steel adds value to a raw material: a secondary activity. Primary workers are called red-collar, for their outdoor work.`,
          t`Ranching is organised and capital intensive, on permanent ranches; it is nomadic herding that moves with the herds.`,
        ],
      },
    },
    {
      id: "C04-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/indian-geography-economy-resources-and-transport/2021 Apr 2ba87f72" },
      stem: t`Which type of farming uses very large, mechanised farms in the semi-arid interiors of the mid-latitudes, such as the Canadian Prairies, with a low yield per acre but a high yield per person?`,
      verify: { kind: "value", inputs: {  }, params: { q: "grain" } },
      options: [
        { key: "A", text: t`Mixed farming`, correct: false, misconceptionId: "C04-M8", value: "mixed_farming" },
        { key: "B", text: t`Plantation agriculture`, correct: false, misconceptionId: "C04-M10", value: "plantation" },
        { key: "C", text: t`Extensive commercial grain farming`, correct: true, value: "extensive_grain" },
        { key: "D", text: t`Intensive subsistence agriculture`, correct: false, misconceptionId: "C04-M7", value: "intensive_subsistence" },
      ],
      solution: {
        steps: [
          t`Extensive commercial grain cultivation grows mainly wheat on very large, mechanised farms: a low yield per acre but a high yield per person.`,
          t`Intensive subsistence farms of monsoon Asia are small, with a high yield per unit area; mixed farms are moderate in size.`,
          t`Plantations are estates in the tropics, not on the mid-latitude grasslands.`,
        ],
      },
    },
    {
      id: "C04-Q4",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about herding and farming is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "herding" } },
      options: [
        { key: "A", text: t`In the tundra, nomadic herders move south in summer and north in winter.`, correct: false, misconceptionId: "C04-M5", value: "tundra_south_summer" },
        { key: "B", text: t`Nomadic herders keep one kind of animal on fenced ranches, summer and winter.`, correct: false, misconceptionId: "C04-M6", value: "nomads_ranches" },
        { key: "C", text: t`Intensive subsistence farming gives a high output per worker but a low yield per acre.`, correct: false, misconceptionId: "C04-M7", value: "paddy_high_per_worker" },
        { key: "D", text: t`Himalayan herders such as the Gaddis go up to mountain pastures in summer.`, correct: true, value: "gaddis_summer_up" },
      ],
      solution: {
        steps: [
          t`In transhumance, Himalayan herders such as the Gaddis go up to mountain pastures in summer and down to the plains in winter.`,
          t`Tundra herders move north in summer and south in winter; one kind of animal on fenced ranches is commercial livestock rearing.`,
          t`Intensive subsistence farming gives a high yield per unit area but a low output per worker.`,
        ],
      },
    },
    {
      id: "C04-Q5",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about manufacturing industries is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "industry" } },
      options: [
        { key: "A", text: t`A sugar mill is a primary activity, since sugarcane is a farm product.`, correct: false, misconceptionId: "C04-M1", value: "sugar_mill_primary" },
        { key: "B", text: t`In high-tech industry, blue-collar production workers far outnumber white-collar professionals.`, correct: false, misconceptionId: "C04-M4", value: "high_tech_blue_majority" },
        { key: "C", text: t`Footloose industries use parts obtainable anywhere, so they can be set up in many places.`, correct: true, value: "footloose_anywhere" },
        { key: "D", text: t`A car plant using robots and computer-aided design is a quaternary activity.`, correct: false, misconceptionId: "C04-M9", value: "robot_plant_quaternary" },
      ],
      solution: {
        steps: [
          t`Footloose industries depend on no specific raw material but on parts obtainable anywhere, so they can be located in many places.`,
          t`A sugar mill is an agro-based industry: secondary. In high-tech industry, white-collar professionals greatly outnumber blue-collar workers.`,
          t`A car plant with robots and computer-aided design is high-tech manufacturing: still secondary.`,
        ],
      },
    },
    {
      id: "C04-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about the knowledge sector is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "knowledge" } },
      options: [
        { key: "A", text: t`KPO differs from BPO in that it employs highly skilled workers, for research and legal work.`, correct: true, value: "kpo_skilled" },
        { key: "B", text: t`Quaternary activities are those of top decision-makers, called gold-collar professions.`, correct: false, misconceptionId: "C04-M2", value: "quaternary_gold_collar" },
        { key: "C", text: t`Like a shop, a quaternary service must be done near its customers, so it cannot be outsourced.`, correct: false, misconceptionId: "C04-M3", value: "quaternary_not_outsourced" },
        { key: "D", text: t`Software development done for foreign firms is a secondary activity, like high-tech manufacturing.`, correct: false, misconceptionId: "C04-M9", value: "software_secondary" },
      ],
      solution: {
        steps: [
          t`NCERT: KPO is distinct from BPO because it involves highly skilled workers, in work such as research and development, legal and banking work.`,
          t`Gold collar is NCERT's name for quinary professions, the top decision-makers; quaternary work is information and research.`,
          t`Quaternary work, software included, is not tied to a local market: it can be outsourced, and it is a service, not manufacturing.`,
        ],
      },
    },
  ],
};
