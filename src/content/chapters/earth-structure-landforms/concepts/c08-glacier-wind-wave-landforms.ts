import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/**
 * Three cirques cut into a mountain top, seen from above, with tarns, the arêtes between them and the horn where they
 * meet. Step n appears with point n of "Cirques, arêtes and horns".
 */
const cirquesHorn: Figure = {
  alt: "A mountain top seen from above. Three bowl-shaped hollows, cirques, are cut into it, one to the upper left, one to the upper right and one below, each open on its outer side, where an arrow shows a glacier flowing out of it. A small round lake, a tarn, lies in each cirque; one is labelled tarn. Three zig-zag ridges, arêtes, run between the cirques and meet at a point in the middle, labelled horn.",
  axes: "none",
  view: { x: [0, 10], y: [-0.2, 6.7] },
  elements: [
    { kind: "curve", points: [[6.732, 5.45], [6.555, 5.431], [6.386, 5.377], [6.232, 5.288], [6.1, 5.169], [5.996, 5.025], [5.924, 4.863], [5.887, 4.689], [5.887, 4.511], [5.924, 4.337], [5.996, 4.175], [6.1, 4.031], [6.232, 3.912], [6.386, 3.823], [6.555, 3.769], [6.732, 3.75], [6.909, 3.769], [7.078, 3.823], [7.232, 3.912], [7.364, 4.031], [7.468, 4.175]], step: 1 },
    { kind: "curve", points: [[2.532, 4.175], [2.636, 4.031], [2.768, 3.912], [2.922, 3.823], [3.091, 3.769], [3.268, 3.75], [3.445, 3.769], [3.614, 3.823], [3.768, 3.912], [3.9, 4.031], [4.004, 4.175], [4.076, 4.337], [4.113, 4.511], [4.113, 4.689], [4.076, 4.863], [4.004, 5.025], [3.9, 5.169], [3.768, 5.288], [3.614, 5.377], [3.445, 5.431], [3.268, 5.45]], step: 1 },
    { kind: "curve", points: [[5.736, 1.175], [5.808, 1.337], [5.845, 1.511], [5.845, 1.689], [5.808, 1.863], [5.736, 2.025], [5.632, 2.169], [5.5, 2.288], [5.346, 2.377], [5.177, 2.431], [5, 2.45], [4.823, 2.431], [4.654, 2.377], [4.5, 2.288], [4.368, 2.169], [4.264, 2.025], [4.192, 1.863], [4.155, 1.689], [4.155, 1.511], [4.192, 1.337], [4.264, 1.175]], step: 1 },
    { kind: "vector", from: [7.165, 4.85], to: [8.118, 5.4], step: 1, tone: "muted" },
    { kind: "vector", from: [2.835, 4.85], to: [1.882, 5.4], step: 1, tone: "muted" },
    { kind: "vector", from: [5, 1.1], to: [5, 0], step: 1, tone: "muted" },
    { kind: "label", at: [4.1, 1.35], label: "Cirque", labelAt: "w", step: 1 },
    { kind: "label", at: [5.15, 0.35], label: "Glacier", labelAt: "e", step: 1, tone: "muted" },
    { kind: "circle", centre: [6.732, 4.6], r: 0.3, step: 3, tone: "good" },
    { kind: "circle", centre: [3.268, 4.6], r: 0.3, step: 3, tone: "good" },
    { kind: "circle", centre: [5, 1.6], r: 0.3, step: 3, tone: "good" },
    { kind: "label", at: [2.9, 4.45], label: "Tarn", labelAt: "w", step: 3, tone: "good" },
    { kind: "curve", points: [[5, 3.6], [4.91, 3.89], [5.09, 4.18], [4.91, 4.47], [5.09, 4.76], [4.91, 5.05], [5.09, 5.34], [4.91, 5.63], [5.09, 5.92], [4.91, 6.21], [5, 6.5]], step: 4, tone: "bad" },
    { kind: "curve", points: [[5, 3.6], [4.794, 3.377], [4.453, 3.388], [4.292, 3.087], [3.95, 3.098], [3.789, 2.797], [3.448, 2.808], [3.287, 2.507], [2.946, 2.518], [2.785, 2.217], [2.489, 2.15]], step: 4, tone: "bad" },
    { kind: "curve", points: [[5, 3.6], [5.296, 3.533], [5.457, 3.232], [5.798, 3.243], [5.96, 2.942], [6.301, 2.953], [6.462, 2.652], [6.803, 2.663], [6.964, 2.362], [7.305, 2.373], [7.511, 2.15]], step: 4, tone: "bad" },
    { kind: "label", at: [2.4, 2.15], label: "Arête", labelAt: "w", step: 4, tone: "bad" },
    { kind: "point", at: [5, 3.6], step: 5, tone: "bad" },
    { kind: "label", at: [5.15, 3.85], label: "Horn", labelAt: "e", step: 5, tone: "bad" },
  ],
};

/**
 * A river's V-shaped valley beside a glacial trough, both in cross-section, with the old V dashed inside the U. Step n
 * appears with point n of "Glacial troughs and hanging valleys".
 */
const glacialTrough: Figure = {
  alt: "Two valleys in cross-section, side by side, each cut into a block of rock. Left, labelled river valley: a narrow V-shaped valley whose sloping sides meet in a narrow floor. Right, labelled glacial trough: a U-shaped valley with steep sides and a broad, rounded floor, deeper and wider than the V. A dashed V-shape inside the U, labelled old valley, shows the river valley the ice widened and deepened.",
  axes: "none",
  view: { x: [0, 10], y: [-0.1, 4.7] },
  elements: [
    { kind: "area", points: [[0.3, 0], [4.5, 0], [4.5, 4], [4.15, 4], [2.45, 1.2], [2.35, 1.2], [0.65, 4], [0.3, 4]], tone: "muted", step: 1 },
    { kind: "label", at: [2.4, 4], label: "River valley", labelAt: "n", step: 1 },
    { kind: "label", at: [2.4, 1.15], label: "V-shaped", labelAt: "s", step: 1, tone: "muted" },
    { kind: "area", points: [[5.5, 0], [9.7, 0], [9.7, 4], [9.5, 4], [9.471, 3.462], [9.385, 2.94], [9.245, 2.45], [9.055, 2.007], [8.821, 1.625], [8.55, 1.315], [8.25, 1.087], [7.93, 0.947], [7.6, 0.9], [7.27, 0.947], [6.95, 1.087], [6.65, 1.315], [6.379, 1.625], [6.145, 2.007], [5.955, 2.45], [5.815, 2.94], [5.729, 3.462], [5.7, 4], [5.5, 4]], tone: "muted", step: 2 },
    { kind: "label", at: [7.6, 4], label: "Glacial trough", labelAt: "n", step: 2 },
    { kind: "label", at: [7.6, 0.85], label: "U-shaped", labelAt: "s", step: 2, tone: "muted" },
    { kind: "segment", from: [5.85, 4], to: [7.55, 1.2], dashed: true, step: 3, tone: "bad" },
    { kind: "segment", from: [7.55, 1.2], to: [7.65, 1.2], dashed: true, step: 3, tone: "bad" },
    { kind: "segment", from: [7.65, 1.2], to: [9.35, 4], dashed: true, step: 3, tone: "bad" },
    { kind: "label", at: [6.4, 3.6], label: "Old valley", labelAt: "e", step: 3, tone: "bad" },
  ],
};

/**
 * Glacial deposits seen from above after the ice has melted: lateral and terminal moraines in a horseshoe, drumlins
 * and an esker. Step n appears with point n of "What melting ice leaves".
 */
const glacialDeposits: Figure = {
  alt: "Ground once covered by a valley glacier, seen from above after the ice has melted; the ice had moved from top to bottom, as an arrow labelled ice moved shows. A horseshoe-shaped ridge runs down both sides, labelled lateral moraine, and curves round across the bottom, labelled terminal moraine. Inside it, on the right, a long winding ridge runs down the valley, labelled esker. On the left, several small oval hills, labelled drumlins, each have their long axis along the direction the ice moved.",
  axes: "none",
  view: { x: [0, 10], y: [-0.55, 7.3] },
  elements: [
    { kind: "area", points: [[2.45, 6.6], [2.45, 2.6], [2.523, 2.044], [2.738, 1.525], [3.08, 1.08], [3.525, 0.738], [4.044, 0.523], [4.6, 0.45], [5.156, 0.523], [5.675, 0.738], [6.12, 1.08], [6.462, 1.525], [6.677, 2.044], [6.75, 2.6], [6.75, 6.6], [6.45, 6.6], [6.45, 2.6], [6.387, 2.121], [6.202, 1.675], [5.908, 1.292], [5.525, 0.998], [5.079, 0.813], [4.6, 0.75], [4.121, 0.813], [3.675, 0.998], [3.292, 1.292], [2.998, 1.675], [2.813, 2.121], [2.75, 2.6], [2.75, 6.6]], tone: "muted", step: 3 },
    { kind: "label", at: [2.6, 6.6], label: "Lateral moraine", labelAt: "n", step: 3 },
    { kind: "label", at: [4.6, 0.4], label: "Terminal moraine", labelAt: "s", step: 3 },
    { kind: "curve", points: [[5.45, 5.9], [5.669, 5.7], [5.723, 5.5], [5.57, 5.3], [5.326, 5.1], [5.176, 4.9], [5.234, 4.7], [5.455, 4.5], [5.672, 4.3], [5.722, 4.1], [5.565, 3.9], [5.322, 3.7], [5.175, 3.5], [5.237, 3.3], [5.459, 3.1], [5.675, 2.9], [5.72, 2.7], [5.561, 2.5], [5.318, 2.3], [5.174, 2.1], [5.24, 1.9]], step: 4, tone: "accent" },
    { kind: "label", at: [5.45, 5.95], label: "Esker", labelAt: "n", step: 4, tone: "accent" },
    { kind: "ellipse", centre: [3.4, 4.6], rx: 0.17, ry: 0.4, step: 5, tone: "good" },
    { kind: "ellipse", centre: [4.15, 4.1], rx: 0.17, ry: 0.4, step: 5, tone: "good" },
    { kind: "ellipse", centre: [3.35, 3.4], rx: 0.17, ry: 0.4, step: 5, tone: "good" },
    { kind: "ellipse", centre: [4.1, 2.9], rx: 0.17, ry: 0.4, step: 5, tone: "good" },
    { kind: "ellipse", centre: [3.55, 2.2], rx: 0.17, ry: 0.4, step: 5, tone: "good" },
    { kind: "label", at: [3.9, 5.25], label: "Drumlins", labelAt: "n", step: 5, tone: "good" },
    { kind: "vector", from: [8.3, 5.8], to: [8.3, 3.8], step: 6, tone: "muted" },
    { kind: "label", at: [8.3, 5.85], label: "Ice moved", labelAt: "n", step: 6, tone: "muted" },
  ],
};

/**
 * A desert profile: a mountain front, its earlier position dashed, the pediment at its foot, a playa and an
 * inselberg. Step n appears with point n of "Pediments, inselbergs and playas".
 */
const pedimentPlaya: Figure = {
  alt: "A desert landscape in side view. On the left, a mountain with a steep front. At its foot a gently sloping rocky floor, labelled pediment, runs down to the right. A dashed outline further right, labelled earlier front, shows where the mountain front stood before it retreated, with the same steep slope. In the lowest part of the basin lies a shallow lake, labelled playa. On the right, a lone steep-sided hill, labelled inselberg, rises from the plain.",
  axes: "none",
  view: { x: [0, 10], y: [0, 4.3] },
  elements: [
    { kind: "area", points: [[0.3, 0.3], [0.3, 3.5], [3, 3.5], [3.6, 1.4], [6.6, 0.88], [6.8, 0.65], [7.5, 0.65], [7.7, 0.88], [7.8, 0.9], [8.1, 1.6], [8.35, 2.3], [8.55, 2.5], [8.75, 2.3], [9, 1.6], [9.3, 0.95], [9.7, 1], [9.7, 0.3]], tone: "muted", step: 1 },
    { kind: "label", at: [1.65, 3.5], label: "Mountain", labelAt: "n", step: 1, tone: "muted" },
    { kind: "label", at: [4.6, 1.17], label: "Pediment", labelAt: "s", step: 1 },
    { kind: "segment", from: [3, 3.5], to: [4.711, 3.5], dashed: true, step: 3, tone: "bad" },
    { kind: "segment", from: [4.711, 3.5], to: [5.4, 1.09], dashed: true, step: 3, tone: "bad" },
    { kind: "label", at: [4.9, 3.5], label: "Earlier front", labelAt: "n", step: 3, tone: "bad" },
    { kind: "label", at: [8.55, 2.5], label: "Inselberg", labelAt: "n", step: 4 },
    { kind: "area", points: [[6.6, 0.88], [6.8, 0.65], [7.5, 0.65], [7.7, 0.88]], tone: "accent", step: 6 },
    { kind: "label", at: [7.15, 0.88], label: "Playa", labelAt: "n", step: 6, tone: "accent" },
  ],
};

/**
 * A barchan from above, with the wind and its horns, and in side view with its gentle windward slope and steep slip
 * face. Step n appears with point n of "Sand dunes and loess".
 */
const barchan: Figure = {
  alt: "A barchan dune in two views, the wind blowing from left to right, shown by an arrow labelled wind in each. Top, seen from above: a crescent of sand whose rounded back faces the wind and whose two tips, labelled horns, point away from it, downwind. Bottom, in side view: the dune rises in a long gentle slope on the side facing the wind, labelled gentle slope, and drops down a short steep slope on the far side, labelled slip face.",
  axes: "none",
  view: { x: [0, 10], y: [0, 6.6] },
  elements: [
    { kind: "label", at: [5, 6.15], label: "From above", labelAt: "n", step: 2, tone: "muted" },
    { kind: "vector", from: [0.6, 4.7], to: [2.6, 4.7], step: 2, tone: "accent" },
    { kind: "label", at: [1.6, 4.7], label: "Wind", labelAt: "n", step: 2, tone: "accent" },
    { kind: "area", points: [[5.011, 5.828], [4.826, 5.879], [4.635, 5.899], [4.443, 5.89], [4.256, 5.85], [4.077, 5.78], [3.912, 5.683], [3.764, 5.561], [3.637, 5.417], [3.536, 5.254], [3.461, 5.077], [3.415, 4.891], [3.4, 4.7], [3.415, 4.509], [3.461, 4.323], [3.536, 4.146], [3.637, 3.983], [3.764, 3.839], [3.912, 3.717], [4.077, 3.62], [4.256, 3.55], [4.443, 3.51], [4.635, 3.501], [4.826, 3.521], [5.011, 3.572], [4.907, 3.628], [4.81, 3.693], [4.719, 3.766], [4.635, 3.848], [4.559, 3.938], [4.492, 4.034], [4.435, 4.135], [4.387, 4.242], [4.349, 4.353], [4.322, 4.467], [4.305, 4.583], [4.3, 4.7], [4.305, 4.817], [4.322, 4.933], [4.349, 5.047], [4.387, 5.158], [4.435, 5.265], [4.492, 5.366], [4.559, 5.462], [4.635, 5.552], [4.719, 5.634], [4.81, 5.707], [4.907, 5.772]], tone: "good", step: 2 },
    { kind: "label", at: [5.1, 5.83], label: "Horn", labelAt: "e", step: 2, tone: "good" },
    { kind: "label", at: [5.1, 3.57], label: "Horn", labelAt: "e", step: 2, tone: "good" },
    { kind: "label", at: [5, 2.2], label: "Side view", labelAt: "n", step: 3, tone: "muted" },
    { kind: "vector", from: [0.6, 1.3], to: [2.6, 1.3], step: 3, tone: "accent" },
    { kind: "label", at: [1.6, 1.3], label: "Wind", labelAt: "n", step: 3, tone: "accent" },
    { kind: "area", points: [[2.9, 0.5], [6.2, 1.7], [6.4, 1.7], [8.2, 0.5]], tone: "good", step: 3 },
    { kind: "label", at: [4.3, 0.5], label: "Gentle slope", labelAt: "s", step: 3, tone: "good" },
    { kind: "label", at: [7.4, 1.2], label: "Slip face", labelAt: "e", step: 3, tone: "good" },
  ],
};

/**
 * A rocky headland in side view: a sea cliff with a cave at its base, an arch farther out and a stack standing in the
 * sea. Step n appears with point n of "Cliffs, caves, arches and stacks".
 */
const headland: Figure = {
  alt: "A rocky headland running out into the sea, in side view, the land on the left and the open sea on the right. The high land ends in steep sides, labelled sea cliff. At the foot of the cliff, just above the water, a hollow is labelled sea cave. Farther out, the headland is pierced right through above the water, leaving a bridge of rock, labelled arch. Beyond it, a pillar of rock, labelled stack, stands alone in the sea.",
  axes: "none",
  view: { x: [0, 10], y: [0, 4] },
  elements: [
    { kind: "area", points: [[5.5, 0.3], [6.5, 0.3], [6.5, 1], [5.5, 1]], tone: "accent", step: 1 },
    { kind: "area", points: [[7, 0.3], [8.2, 0.3], [8.2, 1], [7, 1]], tone: "accent", step: 1 },
    { kind: "area", points: [[8.8, 0.3], [9.9, 0.3], [9.9, 1], [8.8, 1]], tone: "accent", step: 1 },
    { kind: "label", at: [8.95, 0.65], label: "Sea", labelAt: "e", step: 1, tone: "accent" },
    { kind: "area", points: [[0.3, 0.3], [0.3, 3.4], [4.6, 3.4], [5, 2.9], [6.9, 2.9], [7, 2.7], [7, 0.3], [6.5, 0.3], [6.5, 1.6], [6.4, 1.85], [6, 2], [5.6, 1.85], [5.5, 1.6], [5.5, 0.3]], tone: "muted", step: 1 },
    { kind: "area", points: [[8.2, 0.3], [8.8, 0.3], [8.75, 2.5], [8.25, 2.5]], tone: "muted", step: 1 },
    { kind: "area", points: [[0.3, 0.3], [5.5, 0.3], [5.5, 1], [0.3, 1]], tone: "accent", step: 1 },
    { kind: "label", at: [1.8, 2.3], label: "Sea cliff", labelAt: "n", step: 1 },
    { kind: "area", points: [[3.2, 1], [3.25, 1.4], [3.45, 1.65], [3.7, 1.75], [3.95, 1.65], [4.15, 1.4], [4.2, 1]], tone: "accent", step: 2 },
    { kind: "label", at: [3.7, 1.75], label: "Sea cave", labelAt: "n", step: 2, tone: "accent" },
    { kind: "label", at: [6, 2.9], label: "Arch", labelAt: "n", step: 4 },
    { kind: "label", at: [8.5, 2.5], label: "Stack", labelAt: "n", step: 5 },
  ],
};

/**
 * A bay seen from above, with a beach, a spit growing from one headland across its mouth and the lagoon behind it.
 * Step n appears with point n of "Beaches, bars, spits and lagoons".
 */
const spitLagoon: Figure = {
  alt: "A coast seen from above, the land below and the sea above. The coast curves inland in a bay between two headlands. Along the sea side of the right headland runs a thin strip of sand, labelled beach. From the left headland, a long narrow ridge of sand, labelled spit, grows out across the mouth of the bay, leaving only a small opening at its tip. The water it has enclosed behind it, inside the bay, is labelled lagoon.",
  axes: "none",
  view: { x: [0, 10], y: [0, 5.4] },
  elements: [
    { kind: "area", points: [[0.3, 0.3], [9.7, 0.3], [9.7, 2.5], [8.4, 2.75], [8, 2.6], [7.4, 2.1], [6.4, 1.6], [5, 1.4], [3.8, 1.55], [2.9, 2], [2.3, 2.7], [2, 3.3], [1.4, 3.7], [0.3, 3.6]], tone: "muted", step: 1 },
    { kind: "label", at: [5, 0.8], label: "Land", labelAt: "e", step: 1, tone: "muted" },
    { kind: "area", points: [[0.3, 3.6], [1.4, 3.7], [1.85, 3.4], [3.5, 3.35], [5, 3.25], [6.4, 3.1], [7.4, 2.95], [7.6, 2.85], [7.85, 2.475], [8, 2.6], [8.4, 2.75], [8.45, 2.92], [9.7, 2.68], [9.7, 5.2], [0.3, 5.2]], tone: "accent", step: 1 },
    { kind: "label", at: [4.6, 4.5], label: "Sea", labelAt: "e", step: 1, tone: "accent" },
    { kind: "area", points: [[8.4, 2.75], [9.7, 2.5], [9.7, 2.68], [8.45, 2.92]], tone: "good", step: 1 },
    { kind: "label", at: [9.05, 2.8], label: "Beach", labelAt: "n", step: 1, tone: "good" },
    { kind: "area", points: [[1.85, 3.4], [3.5, 3.35], [5, 3.25], [6.4, 3.1], [7.4, 2.95], [7.6, 2.85], [7.4, 2.8], [6.4, 2.92], [5, 3.05], [3.5, 3.12], [2.2, 3.15], [2.12, 3.06], [2, 3.3]], tone: "good", step: 4 },
    { kind: "label", at: [4, 3.35], label: "Spit", labelAt: "n", step: 4, tone: "good" },
    { kind: "label", at: [0.3, 2.3], label: "Headland", labelAt: "e", step: 4, tone: "muted" },
    { kind: "area", points: [[2.2, 3.15], [3.5, 3.12], [5, 3.05], [6.4, 2.92], [7.4, 2.8], [7.6, 2.85], [7.85, 2.475], [7.4, 2.1], [6.4, 1.6], [5, 1.4], [3.8, 1.55], [2.9, 2], [2.3, 2.7], [2.12, 3.06]], tone: "accent", step: 5 },
    { kind: "label", at: [4.3, 2.3], label: "Lagoon", labelAt: "e", step: 5, tone: "accent" },
  ],
};

export const c08: Concept = {
  id: "C08",
  status: "approved",
  hook: {
    prompt: t`Most glaciers creep only a few centimetres to a few metres a day. Yet a valley that a river cut into a narrow V can come out of an ice age as a broad, steep-sided U. How can ice so slow reshape a whole valley?`,
    reveal: t`A glacier fills its valley, and the sheer weight of the ice makes its erosion tremendous. Plucking blocks loose and scraping with the debris it carries, it wears the floor and the sides alike, deepening and widening the V into a U-shaped trough.`,
  },
  explanation: {
    intuition: [
      t`Glaciers, wind and waves each carve some landforms by **erosion** and build others by **deposition**.`,
      t`Moving ice plucks and scrapes rock, carving hollows, sharp peaks and broad U-shaped valleys in high mountains.`,
      t`Melting ice drops its load as ridges and mounds: moraines, eskers and drumlins.`,
      t`In hot deserts, wind lifts fine grains, sand-blasts rock and heaps sand into dunes.`,
      t`Waves pound rocky coasts into cliffs, caves, arches and stacks.`,
      t`On gentle coasts, waves and currents lay down beaches, bars and spits.`,
    ],
    formal: [
      {
        title: "Glaciers at work",
        points: [
          t`A **glacier** is a mass of ice moving over land, as a sheet over plains or as a long flow down a mountain valley.`,
          t`A vast sheet over the land is a **continental glacier**; one spread over the plains at a mountain's foot is a **piedmont glacier**.`,
          t`Glaciers move slowly, usually a few centimetres to a few metres a day, mainly under the force of gravity.`,
          t`They erode by **plucking**, tearing blocks out of their beds, and by **abrasion**, scraping rock with the debris they carry.`,
          t`The sheer weight of the ice makes glacial erosion tremendous, even on unweathered rock.`,
          t`Many glaciers move down Himalayan valleys; the Bhagirathi flows from Gaumukh, the snout of the Gangotri glacier.`,
        ],
      },
      {
        title: "Cirques, arêtes and horns",
        points: [
          t`A **cirque** is a deep, armchair-shaped basin with very steep walls, cut by ice at the head of a glacial valley.`,
          t`Cirques are the most common landforms of glaciated mountains; two or more may lie in steps, one below another.`,
          t`When the glacier has gone, a lake often fills the cirque: a **cirque lake**, or **tarn**.`,
          t`As cirques cut back, the divides between them narrow into sharp, saw-toothed ridges called **arêtes**.`,
          t`Where three or more glaciers cut back until their cirques meet, a high, sharp, steep-sided peak, a **horn**, is left.`,
          t`NCERT names the Matterhorn in the Alps and Everest in the Himalayas as horns.`,
        ],
        figure: cirquesHorn,
      },
      {
        title: "Glacial troughs and hanging valleys",
        points: [
          t`A river cuts a narrow, **V-shaped** valley; a glacier that later fills the valley reshapes it.`,
          t`Glaciated valleys are troughs: **U-shaped**, with broad floors and steep, fairly smooth sides.`,
          t`The ice wears the valley's floor and its sides alike, so it both deepens and widens the old valley.`,
          t`A tributary glacier deepens its valley less than the main glacier, so its valley is left high above: a **hanging valley**.`,
          t`After the ice melts, streams from hanging valleys often fall as waterfalls into the main valley.`,
          t`**Fjords** are very deep glacial troughs filled by the sea, making up shorelines in high latitudes.`,
        ],
        figure: glacialTrough,
      },
      {
        title: "What melting ice leaves",
        points: [
          t`**Till** is the unsorted mix of coarse and fine debris that melting glaciers drop; its pieces are mostly angular to sub-angular.`,
          t`Meltwater streams lay down **outwash**: roughly layered and sorted, its pieces somewhat rounded. Outwash spreads in broad **outwash plains**.`,
          t`**Moraines** are long ridges of till: **terminal** moraines at a glacier's end, **lateral** moraines along its sides; they may join in a horseshoe.`,
          t`An **esker** is a winding ridge of coarse debris laid down by a meltwater stream that flowed beneath the ice.`,
          t`**Drumlins** are smooth, oval hills, mainly of till; a field of many looks like a **basket of eggs**.`,
          t`A drumlin's long axis lies parallel to the ice's movement, so drumlins show which way the glacier moved.`,
        ],
        figure: glacialDeposits,
      },
      {
        title: "Wind in hot deserts",
        points: [
          t`**Wind** is one of the two dominant agents in hot deserts; the other is running water.`,
          t`Bare desert floors heat up fast, so the air above them rises in turbulent eddies, whirlwinds and updrafts.`,
          t`**Deflation** is wind lifting and removing dust and fine particles from the ground and from rock surfaces.`,
          t`In **abrasion**, wind-blown sand and silt act as tools that wear rock down, like sand-blasting.`,
          t`Desert rain is scarce but torrential; its **sheet floods** do most of the general erosion, while wind moves the fine material.`,
          t`Wind is a good sorting agent: as it slows, grains settle by size, so its deposits are well sorted.`,
        ],
      },
      {
        title: "Pediments, inselbergs and playas",
        points: [
          t`**Pediments** are gently sloping rocky floors at the foot of mountains, with or without a thin cover of debris.`,
          t`They form as streams erode sideways and sheet floods wash against the mountain front.`,
          t`The steep mountain front then retreats backwards, keeping its slope: **parallel retreat**.`,
          t`So the pediments extend back, and the mountain is worn down to a remnant hill, an **inselberg**, standing on a low plain, a **pediplain**.`,
          t`In a basin ringed by hills, drainage runs to the centre, and sediment from the margins builds a nearly level plain.`,
          t`After rain, a shallow lake on it soon dries up: a **playa**. A playa plain covered by salts is an **alkali flat**.`,
        ],
        figure: pedimentPlaya,
      },
      {
        title: "Rocks carved by wind",
        points: [
          t`Persistent winds blow loose material away, leaving shallow **deflation hollows**.`,
          t`Wind-blown sand pits rock faces into shallow **blowouts**; some grow deep and wide enough to be called caves.`,
          t`**Mushroom rocks** are resistant remnants polished by wind into a slender stalk under a broad, rounded cap.`,
          t`Other remnants have a broad, flat top like a table, or stand out like pedestals.`,
          t`A **yardang** is a streamlined ridge left where wind wears soft rock faster than hard rock; yardangs run along the wind.`,
          t`**Zeugen** are flat-topped ridges where a hard layer caps softer rock lying flat; yardangs form where the layers stand upright.`,
        ],
      },
      {
        title: "Sand dunes and loess",
        points: [
          t`Dry, hot deserts with a good supply of sand, steady winds and obstacles to start them are ideal for **sand dunes**.`,
          t`**Barchans** are crescent-shaped dunes whose horns point downwind; they form where the wind is constant and moderate.`,
          t`A barchan's slope facing the wind is gentle; the far side, the **slip face**, is steep. Many stand in the Thar Desert.`,
          t`A **seif** is a long, sharp-crested ridge of sand; NCERT calls it a barchan with one wing, and many books call seifs longitudinal dunes.`,
          t`**Longitudinal dunes** run parallel to the wind where sand is poor; **transverse dunes** lie at right angles to it.`,
          t`Fine silt carried far in suspension settles as **loess**; northern China's fertile loess plains came from the Gobi Desert.`,
        ],
        figure: barchan,
      },
      {
        title: "Two kinds of coast",
        points: [
          t`Breaking waves do most of the work on coasts; storm and tsunami waves change them far faster than normal waves.`,
          t`Coastal landforms also depend on the shape of the land and sea floor, and on whether the coast is emerging or submerging.`,
          t`On **high, rocky coasts** (submerged coasts), the coastline is highly indented and the hillsides drop sharply into the sea.`,
          t`There, erosional landforms dominate; in high latitudes, fjords cut deep into such coasts.`,
          t`On **low, sedimentary coasts** (emerged coasts), the land slopes gently into the water and depositional landforms dominate.`,
          t`India's west coast is a high, rocky, retreating coast; its east coast is a low, sedimentary one.`,
        ],
      },
      {
        title: "Cliffs, caves, arches and stacks",
        points: [
          t`On high, rocky coasts, waves break with great force and shape the hillsides into steep **sea cliffs**.`,
          t`Waves and the debris they hurl hollow out the cliff's base into **sea caves**, wearing softer rock first.`,
          t`As the cliff retreats, a gently sloping **wave-cut platform** is left at its foot.`,
          t`Caves cut into both sides of a headland can meet in a **sea arch**, a bridge of rock over the water.`,
          t`When the arch's roof collapses, the outer part is left standing alone in the sea as a **stack**.`,
          t`Like every coastal landform, stacks are temporary: in time the waves wear them away too.`,
        ],
        figure: headland,
      },
      {
        title: "Beaches, bars, spits and lagoons",
        points: [
          t`**Beaches** are deposits of sand, or of pebbles on shingle beaches, brought mostly by rivers and by wave erosion.`,
          t`Beaches are temporary: a sandy beach may shrink to a narrow strip of pebbles in another season.`,
          t`A **bar** is a ridge of sand and shingle offshore, roughly parallel to the coast; exposed above water, it is a **barrier bar**.`,
          t`A barrier bar keyed up to one end of a bay, or attached to a headland, is a **spit**.`,
          t`Where bars and spits close off a bay's mouth, the water behind becomes a **lagoon**, such as Chilika in Odisha.`,
          t`In time, sediment fills the lagoon, and a broad coastal plain takes its place.`,
        ],
        figure: spitLagoon,
      },
    ],
    worked: {
      prompt: t`A student notes four sights. (a) A small lake in an armchair-shaped hollow high on a Himalayan peak. (b) A crescent-shaped dune in the Thar Desert whose two tips point away from the wind. (c) A pillar of rock standing alone in the sea off a headland. (d) A long, winding ridge of coarse debris on a plain an ice sheet once covered. Name each landform, the agent and whether it is erosional or depositional.`,
      steps: [
        t`(a) An armchair-shaped hollow cut by ice is a cirque, and the lake in it a tarn: glacial erosion.`,
        t`(b) A crescent of sand with its horns pointing downwind is a barchan: wind deposition.`,
        t`(c) A lone pillar of rock off a headland is a stack, left when the roof of an arch collapsed: wave erosion.`,
        t`(d) A winding ridge laid down by a meltwater stream beneath the ice is an esker: glacial deposition.`,
      ],
      answer: t`(a) A tarn in a cirque, erosional, by a glacier; (b) a barchan, depositional, by wind; (c) a stack, erosional, by waves; (d) an esker, depositional, by a glacier's meltwater.`,
    },
    visualSpec: t`A landform sorter: drag each landform, from cirque and drumlin to barchan and stack, onto its agent (ice, wind or waves) and onto erosion or deposition; a slider ages a headland from cave to arch to stack.`,
  },
  misconceptions: [
    {
      id: "C08-M1",
      mistake: "Credits a landform to the wrong agent: takes a cirque for a hollow scooped by wind, drumlins for hills of wind-blown sand, a barchan for a ridge built by waves, or loess for gravel left by glacial meltwater.",
      remediation: "Ice carves cirques and leaves drumlins; wind heaps sand into barchans and spreads fine silt as loess; waves build bars and spits. Ask first what moved the material.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M2",
      mistake: "Mixes up erosional and depositional glacial landforms: takes cirques and arêtes for heaps of till, a U-shaped valley for one built up by moraines, or drumlins for hills carved out of bedrock.",
      remediation: "Cirques, arêtes, horns and U-shaped valleys are carved by ice. Moraines, eskers, drumlins and outwash plains are built from the debris it drops.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M3",
      mistake: "Thinks a glacier cuts down only into its valley floor, as a young river does, and so deepens a valley into a narrow V.",
      remediation: "A glacier fills its valley and wears the floor and the sides alike, so it deepens and widens a V-shaped river valley into a broad, U-shaped trough.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M4",
      mistake: "Swaps the names of two landforms made by the same agent: calls a cirque an arête, a fjord a tarn, an esker a drumlin, a longitudinal dune a barchan, or a mushroom rock a yardang.",
      remediation: "Tie each name to its shape: a cirque is a hollow and an arête a ridge; a tarn is a cirque lake and a fjord a drowned trough; an esker winds and a drumlin is oval; a barchan is a crescent; a yardang is a ridge along the wind.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M5",
      mistake: "Reverses a barchan: thinks its steep slip face is on the windward side and its horns point into the wind.",
      remediation: "Wind drives sand up a barchan's gentle windward slope and drops it down the steep slip face on the far side, so its horns point downwind.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M6",
      mistake: "Thinks wind alone shapes deserts, so credits pediments and inselbergs to wind erosion.",
      remediation: "Wind is one of two dominant agents in hot deserts. Pediments and inselbergs form mainly by running water: streams eroding sideways and sheet floods after torrential rain.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M7",
      mistake: "Mixes up coastal erosional and depositional landforms: takes arches and stacks for piles of sand and shingle built by waves.",
      remediation: "Cliffs, sea caves, arches and stacks are carved by wave erosion. Beaches, bars, spits and lagoons come from deposition.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M8",
      mistake: "Reverses the headland sequence: thinks a stack wears into an arch, and an arch into a sea cave.",
      remediation: "Waves first hollow out caves in a headland; caves that meet through it make an arch; when the arch's roof collapses, a stack is left standing.",
      fallback: { kind: "none" },
    },
    {
      id: "C08-M9",
      mistake: "Swaps India's two coasts: thinks erosional forms such as cliffs and stacks dominate the low, sedimentary east coast.",
      remediation: "India's west coast is a high, rocky, retreating coast where erosional forms dominate. The east coast is low and sedimentary, and depositional forms dominate there.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C08-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice b0419705" },
      stem: t`Which one of the following statements about landforms carved by glaciers is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cirques" } },
      options: [
        { key: "A", text: t`A cirque is a shallow hollow that wind scoops out of a desert floor by deflation.`, correct: false, misconceptionId: "C08-M1", value: "g_cirque_wind" },
        { key: "B", text: t`Cirques and arêtes are built up from the till that a melting glacier drops at its head.`, correct: false, misconceptionId: "C08-M2", value: "g_arete_till" },
        { key: "C", text: t`Where three or more cirques cut back until they meet, a sharp peak called a horn is left.`, correct: true, value: "g_horn" },
        { key: "D", text: t`An arête is the deep, armchair-shaped hollow cut by ice at the head of a glacial valley.`, correct: false, misconceptionId: "C08-M4", value: "g_arete_hollow" },
      ],
      solution: {
        steps: [
          t`Where three or more glaciers cut back until their cirques meet, a high, sharp, steep-sided peak is left: a horn, such as the Matterhorn.`,
          t`A cirque is the armchair-shaped hollow, cut by ice; an arête is the sharp ridge between two cirques; neither is built of till.`,
        ],
      },
    },
    {
      id: "C08-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice fe152f14" },
      stem: t`Which one of the following statements about glacial valleys is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "troughs" } },
      options: [
        { key: "A", text: t`A tributary glacier deepens its valley less than the main one, leaving its valley hanging.`, correct: true, value: "t_hanging" },
        { key: "B", text: t`A glacier cuts down only into its valley floor, deepening a river valley into a narrow V.`, correct: false, misconceptionId: "C08-M3", value: "t_floor_only" },
        { key: "C", text: t`A tarn is a deep glacial trough drowned by the sea along a high-latitude coast.`, correct: false, misconceptionId: "C08-M4", value: "t_tarn_drowned" },
        { key: "D", text: t`A U-shaped valley is built up as moraines pile along the sides of a river valley.`, correct: false, misconceptionId: "C08-M2", value: "t_u_moraines" },
      ],
      solution: {
        steps: [
          t`The main glacier deepens its valley more than a tributary glacier does, so the tributary's valley is left high above it: a hanging valley.`,
          t`Ice wears the floor and sides alike, carving the U-shaped trough; a drowned trough is a fjord, while a tarn is a cirque lake.`,
        ],
      },
    },
    {
      id: "C08-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2021 Apr 5916ef58" },
      stem: t`"Basket of eggs" topography is a landscape of drumlins. Which one of the following statements about drumlins is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "drumlins" } },
      options: [
        { key: "A", text: t`Drumlins are long, winding ridges laid down by meltwater streams flowing beneath the ice.`, correct: false, misconceptionId: "C08-M4", value: "d_winding" },
        { key: "B", text: t`Drumlins are oval hills carved out of solid bedrock by glacial plucking and abrasion.`, correct: false, misconceptionId: "C08-M2", value: "d_bedrock" },
        { key: "C", text: t`Drumlins are oval hills of sand that desert winds heap up across their path.`, correct: false, misconceptionId: "C08-M1", value: "d_wind" },
        { key: "D", text: t`Drumlins are oval hills, mainly of till, with long axes parallel to the way the glacier moved.`, correct: true, value: "d_till_axes" },
      ],
      solution: {
        steps: [
          t`Drumlins are smooth, oval hills made mainly of glacial till; their long axes lie parallel to the direction the ice moved.`,
          t`They are glacial deposits, not carved bedrock or wind-blown sand; a long, winding ridge laid down by meltwater is an esker.`,
        ],
      },
    },
    {
      id: "C08-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2024 Apr 9953097f" },
      stem: t`Which one of the following statements about a barchan is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "barchan" } },
      options: [
        { key: "A", text: t`Its steep slip face lies on its windward side, the side the wind blows from.`, correct: false, misconceptionId: "C08-M5", value: "b_slip_windward" },
        { key: "B", text: t`It is a crescent-shaped dune whose two horns point downwind.`, correct: true, value: "b_horns_downwind" },
        { key: "C", text: t`It is a long, low ridge of sand that runs parallel to the wind direction.`, correct: false, misconceptionId: "C08-M4", value: "b_parallel" },
        { key: "D", text: t`It is a ridge of sand and shingle that waves build parallel to a coast.`, correct: false, misconceptionId: "C08-M1", value: "b_waves" },
      ],
      solution: {
        steps: [
          t`A barchan is a crescent-shaped dune; its horns point downwind, its gentle slope faces the wind and its steep slip face is on the far side.`,
          t`A long ridge parallel to the wind is a longitudinal dune, and a ridge that waves build along a coast is a bar.`,
        ],
      },
    },
    {
      id: "C08-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2021 Sep 6d429719" },
      stem: t`Which one of the following statements about desert landforms is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "desert" } },
      options: [
        { key: "A", text: t`Pediments and inselbergs are carved by wind alone; running water plays no part in them.`, correct: false, misconceptionId: "C08-M6", value: "s_wind_alone" },
        { key: "B", text: t`A yardang is a rock with a slender stalk and a broad cap, shaped like a mushroom.`, correct: false, misconceptionId: "C08-M4", value: "s_yardang_stalk" },
        { key: "C", text: t`Loess is coarse gravel that meltwater streams spread out at the foot of a glacier.`, correct: false, misconceptionId: "C08-M1", value: "s_loess_gravel" },
        { key: "D", text: t`A playa is a short-lived desert lake; when salts cover its plain, it is an alkali flat.`, correct: true, value: "s_playa" },
      ],
      solution: {
        steps: [
          t`A playa is a shallow lake in a desert basin that soon dries up by evaporation; a playa plain covered by salts is an alkali flat.`,
          t`Pediments and inselbergs form mainly by running water; the mushroom shape is a mushroom rock, not a yardang; and loess is fine silt laid down by wind.`,
        ],
      },
    },
    {
      id: "C08-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2018 Apr bbf5fa92" },
      stem: t`Which one of the following statements about coastal landforms is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "coast" } },
      options: [
        { key: "A", text: t`A stack is worn through by waves into an arch, which later hollows into a sea cave.`, correct: false, misconceptionId: "C08-M8", value: "w_reversed" },
        { key: "B", text: t`When the roof of a sea arch collapses, the rock left standing in the sea is a stack.`, correct: true, value: "w_stack" },
        { key: "C", text: t`Arches and stacks are depositional forms, built of sand and shingle piled by waves.`, correct: false, misconceptionId: "C08-M7", value: "w_deposits" },
        { key: "D", text: t`Cliffs and stacks dominate India's east coast, which is low and sedimentary.`, correct: false, misconceptionId: "C08-M9", value: "w_east_coast" },
      ],
      solution: {
        steps: [
          t`Waves hollow caves into a headland, caves that meet make an arch, and when the arch's roof collapses, the stack is left standing.`,
          t`Arches and stacks are erosional; erosional forms dominate the high, rocky west coast, and depositional forms the low east coast.`,
        ],
      },
    },
  ],
};
