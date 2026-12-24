import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/**
 * How soil forms, as a top-to-bottom flowchart. Step n appears with point n of "How soil forms".
 */
const soilFormation: Figure = {
  alt: "A flowchart of how soil forms, from top to bottom: weathered rock; bacteria, mosses and lichens settle on it; humus builds up from their remains; grasses and ferns grow, then trees; roots and burrowing animals make the mass porous; a mature soil results.",
  axes: "none",
  view: { x: [0, 10], y: [0.4, 6.9] },
  elements: [
    { kind: "box", at: [5, 6.4], w: 7.6, h: 0.7, label: "Weathered rock", step: 1, tone: "muted" },
    { kind: "vector", from: [5, 6.03], to: [5, 5.67], step: 2 },
    { kind: "box", at: [5, 5.3], w: 7.6, h: 0.7, label: "Bacteria, mosses, lichens", step: 2, tone: "good" },
    { kind: "vector", from: [5, 4.93], to: [5, 4.57], step: 3 },
    { kind: "box", at: [5, 4.2], w: 7.6, h: 0.7, label: "Humus builds up", step: 3, tone: "accent" },
    { kind: "vector", from: [5, 3.83], to: [5, 3.47], step: 4 },
    { kind: "box", at: [5, 3.1], w: 7.6, h: 0.7, label: "Grasses, ferns, then trees", step: 4, tone: "good" },
    { kind: "vector", from: [5, 2.73], to: [5, 2.37], step: 5 },
    { kind: "box", at: [5, 2], w: 7.6, h: 0.7, label: "Roots, burrowers: porous", step: 5, tone: "good" },
    { kind: "vector", from: [5, 1.63], to: [5, 1.27], step: 6 },
    { kind: "box", at: [5, 0.9], w: 7.6, h: 0.7, label: "Mature soil", step: 6, tone: "accent" },
  ],
};

/**
 * The five soil-forming factors, passive and active, each pointing to Soil. Steps match "Five soil-forming factors".
 */
const soilFactors: Figure = {
  alt: "A diagram of the five soil-forming factors. Three passive factors, parent material, topography and time, are grouped at the top left; two active factors, climate and living things, below them. An arrow runs from each of the five to a box marked Soil on the right.",
  axes: "none",
  view: { x: [0, 10], y: [1.8, 8.1] },
  elements: [
    { kind: "box", at: [3, 6.8], w: 4.4, h: 0.7, label: "Parent material", step: 1, tone: "muted" },
    { kind: "box", at: [3, 5.9], w: 4.4, h: 0.7, label: "Topography", step: 1, tone: "muted" },
    { kind: "box", at: [3, 5], w: 4.4, h: 0.7, label: "Time", step: 1, tone: "muted" },
    { kind: "box", at: [3, 3.3], w: 4.4, h: 0.7, label: "Climate", step: 1, tone: "good" },
    { kind: "box", at: [3, 2.4], w: 4.4, h: 0.7, label: "Living things", step: 1, tone: "good" },
    { kind: "vector", from: [5.3, 6.8], to: [6.6, 5.12], step: 1 },
    { kind: "vector", from: [5.3, 5.9], to: [6.6, 4.85], step: 1 },
    { kind: "vector", from: [5.3, 5], to: [6.6, 4.58], step: 1 },
    { kind: "vector", from: [5.3, 3.3], to: [6.6, 4.07], step: 1 },
    { kind: "vector", from: [5.3, 2.4], to: [6.6, 3.8], step: 1 },
    { kind: "box", at: [8.1, 4.4], w: 2.6, h: 1, label: "Soil", step: 1, tone: "accent" },
    { kind: "label", at: [3, 7.25], label: "Passive", labelAt: "n", step: 3, tone: "muted" },
    { kind: "label", at: [3, 3.75], label: "Active", labelAt: "n", step: 4, tone: "good" },
  ],
};

/**
 * Soil thickness over a cross-section: flat upland, steep slope, gentle slope, flat lowland. Steps match "Topography".
 */
const slopeSoil: Figure = {
  alt: "A cross-section of land: a flat upland on the left, a steep slope down from it, a gentle slope, then flat lowland on the right. A layer of soil covers bedrock everywhere. The soil is thick on the flat upland, a thin skin on the steep slope, thicker again on the gentle slope, and thick on the flat lowland, marked dark clay.",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.6] },
  elements: [
    { kind: "area", points: [[0, 0], [10, 0], [10, 0.45], [7.4, 0.55], [5.2, 1.25], [4.6, 1.75], [3, 4.35], [2.5, 3.95], [1.8, 3.7], [0, 3.7]], tone: "muted", step: 1 },
    { kind: "area", points: [[0, 4.6], [3, 4.6], [4.6, 2], [7.4, 1.3], [10, 1.3], [10, 0.45], [7.4, 0.55], [5.2, 1.25], [4.6, 1.75], [3, 4.35], [2.5, 3.95], [1.8, 3.7], [0, 3.7]], tone: "good", step: 1 },
    { kind: "label", at: [1.5, 2], label: "Bedrock", labelAt: "n", step: 1, tone: "muted" },
    { kind: "label", at: [1.5, 4.62], label: "Thick soil", labelAt: "n", step: 3, tone: "good" },
    { kind: "label", at: [3.95, 3.55], label: "Thin soil", labelAt: "e", step: 3, tone: "good" },
    { kind: "label", at: [6.5, 1.72], label: "Gentle slope", labelAt: "n", step: 4 },
    { kind: "label", at: [8.7, 1.4], label: "Dark clay", labelAt: "n", step: 5 },
  ],
};

/**
 * A soil profile column: O, A, B, C and R horizons. Step n appears with point n of "The soil profile".
 */
const soilProfile: Figure = {
  alt: "A soil profile drawn as a column, top to bottom. A thin O horizon of plant litter and humus, with grass on top; the A horizon, the topsoil, with roots growing down into it; the B horizon, the subsoil, with arrows showing clay and minerals washed down into it from the A horizon; the C horizon of broken, weathered rock; and R, solid bedrock, at the base.",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 6.7] },
  elements: [
    { kind: "area", points: [[0.6, 5.6], [3.4, 5.6], [3.4, 6.1], [0.6, 6.1]], tone: "good", step: 1 },
    { kind: "area", points: [[0.6, 4.3], [3.4, 4.3], [3.4, 5.6], [0.6, 5.6]], tone: "accent", step: 1 },
    { kind: "area", points: [[0.6, 2.8], [3.4, 2.8], [3.4, 4.3], [0.6, 4.3]], tone: "bad", step: 1 },
    { kind: "area", points: [[0.6, 1.5], [3.4, 1.5], [3.4, 2.8], [0.6, 2.8]], tone: "muted", step: 1 },
    { kind: "area", points: [[0.6, 0.4], [3.4, 0.4], [3.4, 1.5], [0.6, 1.5]], tone: "muted", step: 1 },
    { kind: "segment", from: [0.6, 1.5], to: [3.4, 1.5], step: 1, tone: "muted" },
    { kind: "segment", from: [1.4, 2.8], to: [1.2, 1.5], step: 1, tone: "muted" },
    { kind: "segment", from: [2.5, 2.8], to: [2.65, 1.5], step: 1, tone: "muted" },
    { kind: "segment", from: [0.6, 2.1], to: [1.3, 2.15], step: 1, tone: "muted" },
    { kind: "segment", from: [1.25, 2], to: [2.55, 2.25], step: 1, tone: "muted" },
    { kind: "segment", from: [2.6, 1.95], to: [3.4, 2.05], step: 1, tone: "muted" },
    { kind: "segment", from: [0.9, 6.1], to: [0.98, 6.42], step: 2, tone: "good" },
    { kind: "segment", from: [1.5, 6.1], to: [1.58, 6.42], step: 2, tone: "good" },
    { kind: "segment", from: [2.1, 6.1], to: [2.18, 6.42], step: 2, tone: "good" },
    { kind: "segment", from: [2.7, 6.1], to: [2.78, 6.42], step: 2, tone: "good" },
    { kind: "segment", from: [3.15, 6.1], to: [3.23, 6.42], step: 2, tone: "good" },
    { kind: "label", at: [3.7, 5.85], label: "O: litter, humus", labelAt: "e", step: 2 },
    { kind: "curve", points: [[1.2, 5.6], [1.3, 5.25], [1.15, 4.9], [1.25, 4.6]], step: 3, tone: "good" },
    { kind: "curve", points: [[2.2, 5.6], [2.3, 5.25], [2.15, 4.9], [2.25, 4.6]], step: 3, tone: "good" },
    { kind: "curve", points: [[3, 5.6], [3.1, 5.25], [2.95, 4.9], [3.05, 4.6]], step: 3, tone: "good" },
    { kind: "label", at: [3.7, 4.95], label: "A: topsoil, humus", labelAt: "e", step: 3 },
    { kind: "vector", from: [1.7, 4.85], to: [1.7, 3.75], step: 4 },
    { kind: "vector", from: [2.6, 4.85], to: [2.6, 3.75], step: 4 },
    { kind: "label", at: [3.7, 3.55], label: "B: subsoil, clay", labelAt: "e", step: 4 },
    { kind: "label", at: [3.7, 2.15], label: "C: weathered rock", labelAt: "e", step: 5 },
    { kind: "label", at: [3.7, 0.95], label: "R: bedrock", labelAt: "e", step: 6 },
  ],
};

export const c09: Concept = {
  id: "C09",
  status: "approved",
  hook: {
    prompt: t`A new road cut through a hillside shows a fresh wall of earth: a dark band at the top, a browner band below, then broken rock, and solid rock at the base. Why is the ground layered like this?`,
    reveal: t`The wall is a **soil profile**. Weathering breaks the rock from the top down, plants add humus at the surface, and water carries clay down into the lower soil, so each depth becomes its own layer, or horizon.`,
  },
  explanation: {
    intuition: [
      t`**Soil** is the loose layer on the land in which plants grow: rock grains, humus, water, air and living things.`,
      t`It starts as weathered rock (see Weathering and Mass Movements), but broken rock alone is not yet soil.`,
      t`Living things settle in it, die and decay, adding **humus**, the dark organic matter of soil.`,
      t`The rock beneath, the slope, the climate, living things and time decide what soil results.`,
      t`Over time a soil sorts itself into layers, called **horizons**, from dark topsoil down to the rock.`,
      t`Soil forms very slowly but can be washed or blown away quickly, so it must be conserved.`,
    ],
    formal: [
      {
        title: "What soil is",
        points: [
          t`**Pedology** is the science of soils; a **pedologist** is a soil scientist.`,
          t`NCERT calls soil a dynamic medium, where chemical, physical and biological activities go on all the time.`,
          t`Soil is a result of decay, and also the medium in which plants grow.`,
          t`It changes with the seasons; when it turns too cold or too dry, its biological activity slows or stops.`,
          t`Its mineral grains come in three sizes: **sand** is the coarsest, **silt** is finer and **clay** is the finest.`,
          t`Clay grains are less than about 0.002 mm across; a soil's mix of the three sizes is its **texture**.`,
        ],
      },
      {
        title: "How soil forms",
        points: [
          t`Soil formation, or **pedogenesis**, depends first on weathering: the weathered layer, or **mantle**, is its raw material.`,
          t`Bacteria, and simple plants such as mosses and lichens, are the first to settle on weathered rock or fresh deposits.`,
          t`Their dead remains, and those of other small organisms, begin to build up humus.`,
          t`Grasses and ferns follow; later, bushes and trees grow from seeds brought by birds and wind.`,
          t`Roots push down and burrowing animals bring particles up, so the mass turns porous and sponge-like.`,
          t`It now holds water and lets air through: a **mature soil**, a mix of mineral and organic matter.`,
        ],
        figure: soilFormation,
      },
      {
        title: "Five soil-forming factors",
        points: [
          t`Five basic factors control soil formation: parent material, topography, climate, biological activity and time.`,
          t`They act together, and each affects how the others work.`,
          t`Parent material and topography are **passive** factors: they set the conditions, but drive no change themselves.`,
          t`Climate and biological activity are **active** factors: water, heat and living things do the work of change.`,
          t`NCERT counts time as passive too: it sets only how long the processes act.`,
          t`Humans change soils by farming and clearing land, but they are not one of the five basic factors.`,
        ],
        figure: soilFactors,
      },
      {
        title: "Parent material",
        points: [
          t`**Parent material** is the weathered rock debris or the deposit that a soil forms from.`,
          t`Rock weathered where it lies gives **residual soils**; deposits carried in from elsewhere give **transported soils**.`,
          t`Its texture (the sizes of its debris), its structure (how its grains are arranged) and its minerals shape the soil.`,
          t`Soils over similar bedrock may differ, and different bedrocks may carry similar soils.`,
          t`But a very young soil, not yet mature, shows strong links with its parent rock.`,
          t`In some limestone areas, where weathering works in its own way, soils also show a clear link with the rock.`,
        ],
      },
      {
        title: "Topography",
        points: [
          t`**Topography**, the shape and slope of the land, is, like parent material, a passive factor.`,
          t`It works through how much sunlight a surface gets, and how water drains over and through it.`,
          t`Soils are thin on steep slopes and thick over flat uplands.`,
          t`On gentle slopes, where erosion is slow and water soaks in well, conditions for soil formation are very favourable.`,
          t`Flat areas may develop a thick layer of clay, dark with organic matter.`,
        ],
        figure: slopeSoil,
      },
      {
        title: "Climate",
        points: [
          t`Climate is an **active** factor, through moisture (rain, evaporation and humidity) and temperature.`,
          t`Moisture makes the soil's chemical and biological activity possible.`,
          t`In wet equatorial lands, heavy rain removes calcium, sodium, magnesium and potassium, and much of the silica too; the loss of silica is **desilication**.`,
          t`In dry lands, evaporation exceeds rainfall: groundwater rises through tiny pores and evaporates, leaving salts as a crust, a **hardpan**.`,
          t`In tropical climates and where rainfall is moderate, nodules of calcium carbonate, called **kankar**, form.`,
          t`Heat speeds chemical activity, so tropical soils have deeper profiles; frozen tundra soils are mostly mechanically broken rock.`,
        ],
      },
      {
        title: "Living things",
        points: [
          t`Plants and organisms add organic matter, moisture and nitrogen; dead plants give **humus**, the soil's finely divided organic matter.`,
          t`Organic acids formed as humus forms help break down the minerals of the parent material.`,
          t`Bacteria work slowly in the cold, so humus builds up in cold climates; in sub-arctic and tundra lands, layers of **peat** form.`,
          t`In hot, humid lands bacteria work fast and dead plants are quickly oxidised, so humus is very low.`,
          t`Bacteria such as *Rhizobium* fix nitrogen from the air; ants, termites, earthworms and rodents rework the soil up and down.`,
          t`Soils made mostly of undecayed organic matter, such as peat, are organic soils; the US soil system calls them **Histosols**.`,
        ],
      },
      {
        title: "Time",
        points: [
          t`**Time** is how long the soil-forming processes act; it decides how far a soil matures.`,
          t`A soil is **mature** when all the processes have acted long enough to develop a profile.`,
          t`Soils on freshly laid river alluvium or glacial till are **young**, with no horizons or only weak ones.`,
          t`Young soils still show strong links with their parent rock.`,
          t`No fixed number of years can be given for a soil to mature.`,
          t`Soil forms very slowly: NCERT (Class 8) says a single centimetre can take hundreds of years.`,
        ],
      },
      {
        title: "The soil profile",
        points: [
          t`A **soil profile** is a vertical section of soil, from the surface down to solid rock; its layers are **horizons**.`,
          t`**O horizon**: fallen leaves and other plant litter, decaying into humus.`,
          t`**A horizon**, the **topsoil**: minerals mixed with humus, full of roots and living things.`,
          t`**B horizon**, the **subsoil**: sand, silt and clay, with clay and minerals washed down from above.`,
          t`**C horizon**: weathered parent rock, broken up but not yet turned into soil.`,
          t`**R**: the unweathered bedrock at the base of the profile.`,
        ],
        figure: soilProfile,
      },
      {
        title: "Eluviation, illuviation and leaching",
        points: [
          t`Rainwater seeping down carries fine particles and dissolved minerals with it.`,
          t`**Eluviation** is washing out: material is carried down out of an upper horizon, mainly the A horizon.`,
          t`**Illuviation** is washing in: the material collects in a lower horizon, mainly the B horizon.`,
          t`Together, these moves within the soil are called **translocation**.`,
          t`**Leaching** carries dissolved minerals, such as calcium and potassium, right down and out of the soil.`,
          t`Soil scientists group soil-forming processes as additions, removals (losses), translocations and transformations.`,
        ],
      },
      {
        title: "Climate and soil processes",
        points: [
          t`Each climate favours its own main soil-forming process.`,
          t`**Laterization**, in hot, wet lands: silica is leached away, leaving oxides of iron and aluminium.`,
          t`**Podzolization**, in cool, moist conifer (taiga) forests: acids leach the upper soil, leaving an ash-grey layer.`,
          t`**Calcification**, in dry grasslands where evaporation exceeds rainfall: calcium carbonate collects in the soil.`,
          t`**Salinization**, in deserts: salts drawn up by evaporation build up near the surface.`,
          t`**Gleization**, in waterlogged ground: short of air, the soil turns grey or bluish grey.`,
        ],
      },
      {
        title: "Soil acidity",
        points: [
          t`A soil's **pH** shows how acidic it is: below 7 is acidic, 7 is neutral and above 7 is alkaline.`,
          t`Calcium, magnesium and potassium are **bases**: they keep a soil from turning acidic.`,
          t`In humid climates heavy rain leaches the bases out, so soils there tend to be acidic.`,
          t`In dry climates there is little leaching, so soils there tend to be alkaline.`,
          t`As acidity rises, fertility usually falls.`,
          t`Farmers spread **lime**, such as ground limestone, on acidic soil to make it less acidic.`,
        ],
      },
      {
        title: "Soil erosion",
        points: [
          t`**Soil erosion** is the stripping of the soil cover and its washing down.`,
          t`Soil formation and erosion go on together, and there is generally a balance between the two.`,
          t`Deforestation, overgrazing, construction and mining can upset it; wind, glaciers and running water erode soil too.`,
          t`Running water cuts deep channels, **gullies**, in clayey soil; the land, unfit for farming, is called **bad land**.`,
          t`In **sheet erosion**, water flows as a sheet over a large area down a slope and washes the topsoil away.`,
          t`Wind blows loose soil off flat or sloping land; ploughing up and down a slope makes channels for runoff.`,
        ],
      },
      {
        title: "Soil conservation",
        points: [
          t`**Contour ploughing**: ploughing along the contours (lines of equal height) slows water flowing down a slope.`,
          t`**Terracing**: steps cut into steep slopes give flat fields and restrict erosion.`,
          t`**Strip cropping**: strips of grass left to grow between the crops break the force of the wind.`,
          t`**Shelter belts**: rows of trees planted in dry and coastal regions check the wind and protect the soil.`,
          t`**Mulching**: bare ground between plants is covered with straw or other organic matter, keeping moisture in.`,
          t`Rock dams slow running water and prevent gullies; India's own soil types come in Soils of India.`,
        ],
      },
    ],
    worked: {
      prompt: t`A pit dug in a forest shows, from the top down: (a) half-decayed fallen leaves; (b) a dark layer full of roots; (c) a browner layer where clay has collected; (d) broken pieces of rock; (e) solid granite. Name each horizon, and say how the clay reached layer (c).`,
      steps: [
        t`(a) Fallen leaves decaying into humus make the O horizon.`,
        t`(b) The dark, root-filled topsoil, humus mixed with minerals, is the A horizon.`,
        t`(c) The subsoil is the B horizon: water washed the clay out of the A horizon (eluviation), and it collected here (illuviation).`,
        t`(d) Broken, weathered parent rock is the C horizon; (e) the solid granite is the bedrock, R.`,
      ],
      answer: t`From the top: O, A, B, C and R. The clay was washed out of the A horizon by eluviation and collected in the B horizon by illuviation.`,
    },
    visualSpec: t`A soil pit you dig yourself: choose the rock, the climate, the slope and the years, and watch horizons form, humus build up or vanish, and clay move down from the A horizon to the B.`,
  },
  misconceptions: [
    {
      id: "C09-M1",
      mistake: "Gets the soil-forming factors wrong: counts human habitation among the five basic factors, or leaves out time, thinking soil forms within a few years.",
      remediation: "The five basic factors are parent material, topography, climate, biological activity and time. Humans alter soils but are not one of them, and soil forms very slowly, over hundreds of years.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M2",
      mistake: "Reverses the link between a soil's age and its parent rock: thinks old, mature soils mirror the rock beneath most closely, or that soils on fresh alluvium or glacial till already have deep, distinct horizons.",
      remediation: "A young soil, not yet mature, shows strong links with its parent rock and has weak or no horizons. As it matures under climate and living things, it develops a full profile.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M3",
      mistake: "Thinks humus builds up most where plants are most plentiful, in hot, humid equatorial lands, and little in cold climates.",
      remediation: "In hot, humid lands bacteria oxidise dead plants quickly, so humus is very low. In cold climates bacteria work slowly, so humus builds up, and peat forms in sub-arctic and tundra lands.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M4",
      mistake: "Misplaces deep and shallow soils: thinks soils are thickest on steep slopes, or deepest in hot deserts or frozen tundra, rather than in the hot, humid tropics.",
      remediation: "Soils are thin on steep slopes and thick on flat uplands. Heat together with plenty of water speeds weathering, so hot, humid tropical soils have deep profiles; deserts, short of water, and frozen tundra, mostly frost-broken rock, do not.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M5",
      mistake: "Swaps eluviation and illuviation, taking illuviation for the washing out of material and eluviation for its build-up lower down.",
      remediation: "Eluviation is washing out: water carries clay and minerals down out of an upper horizon. Illuviation is washing in: they collect in a lower horizon, mainly the B horizon.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M6",
      mistake: "Mixes up the order of the horizons: puts the humus-rich layer at the bottom of the profile, near the bedrock.",
      remediation: "From the top: O (litter and humus), A (topsoil, humus with minerals), B (subsoil), C (weathered parent rock) and R (bedrock). Humus is richest at the top, where plant litter falls and decays.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M7",
      mistake: "Places the climatic soil-forming processes in the wrong climates: podzolization in hot equatorial forests, or laterization in cold lands.",
      remediation: "Laterization needs heat and heavy rain, as in the humid tropics. Podzolization belongs to cool, moist conifer (taiga) forests, and calcification to dry grasslands.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M8",
      mistake: "Reverses soil acidity: thinks lime makes soil more acidic, or that dry-land soils are acidic and rainy-land soils alkaline.",
      remediation: "Lime makes soil less acidic. Heavy rain leaches bases out, so humid-climate soils tend to be acidic; dry-land soils tend to be alkaline.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M9",
      mistake: "Thinks ploughing up and down a slope saves soil, because it lets rain drain away quickly.",
      remediation: "Ploughing up and down a slope makes channels for runoff, which carries the soil away. Ploughing along the contours slows the water and holds the soil.",
      fallback: { kind: "none" },
    },
    {
      id: "C09-M10",
      mistake: "Mixes up the kinds of soil erosion: takes sheet erosion for the cutting of gullies.",
      remediation: "In sheet erosion, water flows as a sheet over a slope and washes the topsoil off. Gullies are deep channels that running water cuts in clayey soil.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C09-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2021 Sep d8918082" },
      stem: t`Which one of the following statements about the factors that form soil is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "factors" } },
      options: [
        { key: "A", text: t`Soils are thickest on steep slopes, where loose debris gathers, and thin on flat uplands.`, correct: false, misconceptionId: "C09-M4", value: "f_thick_steep" },
        { key: "B", text: t`Time decides how far a soil matures: the longer the processes act, the fuller its profile.`, correct: true, value: "f_time_matures" },
        { key: "C", text: t`Human habitation is one of the five basic soil-forming factors, alongside climate and relief.`, correct: false, misconceptionId: "C09-M1", value: "f_human_habitation" },
        { key: "D", text: t`The older a soil grows, the more closely its make-up matches the rock beneath it.`, correct: false, misconceptionId: "C09-M2", value: "f_old_match_rock" },
      ],
      solution: {
        steps: [
          t`Time sets how long the soil-forming processes act, so it decides how far a soil matures and develops its profile.`,
          t`Human habitation is not one of the five factors; young soils, not old ones, match their parent rock; and soils are thin on steep slopes, thick on flat uplands.`,
        ],
      },
    },
    {
      id: "C09-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice c45f6ef0" },
      stem: t`Which one of the following statements about climate and soils is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "climate" } },
      options: [
        { key: "A", text: t`Equatorial soils hold the most humus, since dead leaves fall there all year round.`, correct: false, misconceptionId: "C09-M3", value: "c_humus_equatorial" },
        { key: "B", text: t`Frozen tundra soils have the deepest profiles, since frost shatters the rock there.`, correct: false, misconceptionId: "C09-M4", value: "c_tropics_shallow" },
        { key: "C", text: t`Podzolization is typical of hot, wet equatorial forests, where leaching is heaviest.`, correct: false, misconceptionId: "C09-M7", value: "c_podzol_equatorial" },
        { key: "D", text: t`Humus builds up in cold climates, because bacteria break dead plants down slowly there.`, correct: true, value: "c_humus_cold" },
      ],
      solution: {
        steps: [
          t`Bacteria work slowly in the cold, so dead plants decay only partly and humus builds up; peat forms in sub-arctic and tundra lands.`,
          t`In hot, humid lands bacteria oxidise dead plants fast, so humus is low; tundra soils are mostly frost-broken rock, while deep profiles belong to the tropics; and podzolization belongs to cool, moist conifer forests.`,
        ],
      },
    },
    {
      id: "C09-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2025 Sep b4013f74" },
      stem: t`Which one of the following statements about the horizons of a soil profile is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "horizons" } },
      options: [
        { key: "A", text: t`Clay and minerals washed down out of the A horizon collect below it, in the B horizon.`, correct: true, value: "h_b_gains" },
        { key: "B", text: t`Illuviation washes clay out of the topsoil; eluviation is the clay's build-up lower down.`, correct: false, misconceptionId: "C09-M5", value: "h_swap_eluviation" },
        { key: "C", text: t`The humus-rich layer lies at the bottom of the profile, just above the bedrock.`, correct: false, misconceptionId: "C09-M6", value: "h_humus_bottom" },
        { key: "D", text: t`Soil on freshly laid alluvium or glacial till already shows deep, distinct horizons.`, correct: false, misconceptionId: "C09-M2", value: "h_young_deep" },
      ],
      solution: {
        steps: [
          t`Water washes clay and minerals out of the A horizon (eluviation), and they collect in the B horizon below (illuviation).`,
          t`The humus-rich layers are at the top of the profile, and soils on fresh alluvium or till are young, with weak or no horizons.`,
        ],
      },
    },
    {
      id: "C09-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2023 Apr 8eb68086" },
      stem: t`Which one of the following statements about soil-forming processes and climate is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "regimes" } },
      options: [
        { key: "A", text: t`In dry lands, soils tend to be acidic, while the soils of rainy lands tend to be alkaline.`, correct: false, misconceptionId: "C09-M8", value: "r_dry_acidic" },
        { key: "B", text: t`In hot deserts, soils have the deepest profiles of all, since heat speeds weathering most.`, correct: false, misconceptionId: "C09-M4", value: "r_desert_deep" },
        { key: "C", text: t`In dry grasslands, where evaporation exceeds rainfall, calcium carbonate collects in the soil.`, correct: true, value: "r_calcification_dry" },
        { key: "D", text: t`In cold tundra lands, silica is leached out of the soil, leaving iron oxides: laterization.`, correct: false, misconceptionId: "C09-M7", value: "r_laterite_cold" },
      ],
      solution: {
        steps: [
          t`Where evaporation exceeds rainfall, little is leached away, and calcium carbonate collects in the soil: calcification.`,
          t`Laterization needs heat and heavy rain, not cold; dry-land soils tend to be alkaline; and heat without water does not deepen a soil: deep profiles belong to the hot, humid tropics.`,
        ],
      },
    },
    {
      id: "C09-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice eccfe831" },
      stem: t`Which one of the following statements about soils is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "acidity" } },
      options: [
        { key: "A", text: t`Humid-climate soils tend to be acidic, as heavy rain leaches out bases such as calcium.`, correct: true, value: "a_humid_acidic" },
        { key: "B", text: t`Spreading lime on a field tends to make its soil more acidic, not less.`, correct: false, misconceptionId: "C09-M8", value: "a_lime_acid" },
        { key: "C", text: t`Soils of hot, wet equatorial lands tend to be the richest of all in humus.`, correct: false, misconceptionId: "C09-M3", value: "a_equatorial_humus" },
        { key: "D", text: t`An old soil keeps its parent rock's make-up, so it shows best what rock lies beneath.`, correct: false, misconceptionId: "C09-M2", value: "a_old_keep_rock" },
      ],
      solution: {
        steps: [
          t`Heavy rain leaches calcium, magnesium and potassium out of humid-climate soils, so they tend to be acidic.`,
          t`Lime makes soil less acidic; equatorial soils are low in humus, as bacteria destroy it fast; and it is young soils that reflect their parent rock.`,
        ],
      },
    },
    {
      id: "C09-Q6",
      source: { kind: "authored" },
      stem: t`Which one of the following statements about soil erosion and its control is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "erosion" } },
      options: [
        { key: "A", text: t`Ploughing up and down a slope lets rain drain off fast and so saves the soil.`, correct: false, misconceptionId: "C09-M9", value: "e_plough_downslope" },
        { key: "B", text: t`In sheet erosion, running water cuts deep channels, called gullies, into clayey soil.`, correct: false, misconceptionId: "C09-M10", value: "e_sheet_gully" },
        { key: "C", text: t`Lost topsoil is soon replaced, since a new layer of soil forms within a few years.`, correct: false, misconceptionId: "C09-M1", value: "e_soil_regrows" },
        { key: "D", text: t`Terraces cut as steps into a steep slope slow the runoff and so restrict erosion.`, correct: true, value: "e_terraces" },
      ],
      solution: {
        steps: [
          t`Terraces turn a steep slope into steps of flat land, slowing the runoff and restricting erosion.`,
          t`Ploughing up and down a slope makes channels for runoff; gullies are deep channels, while sheet erosion washes topsoil off as a sheet; and soil forms very slowly.`,
        ],
      },
    },
  ],
};
