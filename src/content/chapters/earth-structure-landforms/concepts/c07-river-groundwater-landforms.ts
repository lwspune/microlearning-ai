import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/**
 * A river's long profile from source to mouth, split into youth, maturity and old age with their landforms. Step n
 * appears with point n of "A river's three stages".
 */
const longProfile: Figure = {
  alt: "A river's long profile: a side view of the land from the source on the left to the sea on the right, height against distance. The bed is steep near the source, drops at a step where a waterfall is marked, and flattens towards the sea. Dashed lines split it into youth (labelled V-shaped valley and waterfall), maturity (labelled meanders) and old age (labelled oxbow lakes). A wedge labelled delta lies at the mouth, in the sea.",
  axes: "none",
  view: { x: [0, 10], y: [-0.6, 6.9] },
  elements: [
    { kind: "area", points: [[0.3, 0.3], [0.3, 6.1], [0.4, 5.864], [0.5, 5.64], [0.6, 5.428], [0.7, 5.227], [0.8, 5.036], [0.9, 4.854], [1, 4.682], [1.1, 4.519], [1.2, 4.364], [1.3, 4.218], [1.4, 4.078], [1.5, 3.946], [1.6, 3.821], [1.7, 3.702], [1.8, 3.589], [1.9, 3.482], [2, 3.39], [2, 2.78], [2.2, 2.592], [2.4, 2.423], [2.6, 2.271], [2.8, 2.134], [3, 2.011], [3.2, 1.9], [3.4, 1.8], [3.6, 1.71], [3.8, 1.629], [4, 1.556], [4.2, 1.491], [4.4, 1.432], [4.6, 1.378], [4.8, 1.331], [5, 1.288], [5.2, 1.249], [5.4, 1.214], [5.6, 1.183], [5.8, 1.154], [6, 1.129], [6.2, 1.106], [6.4, 1.086], [6.6, 1.067], [6.8, 1.05], [7, 1.035], [7.2, 1.022], [7.4, 1.01], [7.6, 0.999], [7.8, 0.989], [8, 0.98], [8.2, 0.972], [8.4, 0.965], [8.6, 0.958], [8.8, 0.952], [8.9, 0.9], [8.9, 0.3]], tone: "muted", step: 1 },
    { kind: "area", points: [[8.9, 0.3], [10, 0.3], [10, 0.9], [8.9, 0.9]], tone: "accent", step: 1 },
    { kind: "label", at: [0.5, 6.2], label: "Source", labelAt: "n", step: 1 },
    { kind: "label", at: [9.45, 0.3], label: "Sea", labelAt: "s", step: 1, tone: "accent" },
    { kind: "segment", from: [3.4, -0.5], to: [3.4, 2.7], dashed: true, step: 2 },
    { kind: "label", at: [1.8, 0.3], label: "Youth", labelAt: "s", step: 2 },
    { kind: "label", at: [1.15, 4.691], label: "V-shaped valley", labelAt: "e", step: 2, tone: "bad" },
    { kind: "label", at: [2.1, 3.15], label: "Waterfall", labelAt: "e", step: 2, tone: "bad" },
    { kind: "segment", from: [6.6, -0.5], to: [6.6, 1.967], dashed: true, step: 3 },
    { kind: "label", at: [5, 0.3], label: "Maturity", labelAt: "s", step: 3 },
    { kind: "label", at: [5, 1.488], label: "Meanders", labelAt: "n", step: 3, tone: "good" },
    { kind: "label", at: [8, 0.3], label: "Old age", labelAt: "s", step: 4 },
    { kind: "label", at: [8.05, 1.6], label: "Oxbow lakes", labelAt: "n", step: 4, tone: "good" },
    { kind: "area", points: [[8.9, 0.9], [9.75, 0.9], [9.95, 0.55], [8.9, 0.55]], tone: "good", step: 5 },
    { kind: "label", at: [9.35, 0.92], label: "Delta", labelAt: "n", step: 5, tone: "good" },
  ],
};

/**
 * A V-shaped valley, a gorge and a canyon in cross-section. Step n appears with point n of "Valleys, gorges and canyons".
 */
const valleyShapes: Figure = {
  alt: "Three valleys in cross-section, side by side, each a block of rock with a river at the bottom. Left, a V-shaped valley: sloping sides meeting in a narrow floor. Middle, a gorge: a deep, narrow cut with straight, vertical sides, as wide at the top as at the bottom, in hard rock. Right, a canyon: as deep, but its sides step back outwards in ledges, so it is wider at the top; dashed lines mark the flat-lying rock beds it cuts through.",
  axes: "none",
  view: { x: [0, 10], y: [-0.5, 4.8] },
  elements: [
    { kind: "area", points: [[0.3, 0.3], [3.1, 0.3], [3.1, 4], [2.95, 4], [1.78, 1.3], [1.62, 1.3], [0.45, 4], [0.3, 4]], tone: "muted", step: 1 },
    { kind: "area", points: [[1.62, 1.3], [1.78, 1.3], [1.78, 1.5], [1.62, 1.5]], tone: "accent", step: 1 },
    { kind: "label", at: [1.7, 4], label: "V-shaped", labelAt: "n", step: 1 },
    { kind: "area", points: [[3.6, 0.3], [6.4, 0.3], [6.4, 4], [5.25, 4], [5.25, 1.3], [4.75, 1.3], [4.75, 4], [3.6, 4]], tone: "muted", step: 2 },
    { kind: "area", points: [[4.75, 1.3], [5.25, 1.3], [5.25, 1.5], [4.75, 1.5]], tone: "accent", step: 2 },
    { kind: "label", at: [5, 4], label: "Gorge", labelAt: "n", step: 2 },
    { kind: "label", at: [5, 0.3], label: "hard rock", labelAt: "s", step: 3, tone: "muted" },
    { kind: "area", points: [[6.9, 0.3], [9.7, 0.3], [9.7, 4], [9.5, 4], [9.5, 3.85], [9.05, 3.2], [8.85, 3.2], [8.85, 3.05], [8.55, 2.3], [8.45, 2.3], [8.45, 2.15], [8.45, 1.3], [8.15, 1.3], [8.15, 2.15], [8.15, 2.3], [8.05, 2.3], [7.75, 3.05], [7.75, 3.2], [7.55, 3.2], [7.1, 3.85], [7.1, 4], [6.9, 4]], tone: "muted", step: 4 },
    { kind: "area", points: [[8.15, 1.3], [8.45, 1.3], [8.45, 1.5], [8.15, 1.5]], tone: "accent", step: 4 },
    { kind: "label", at: [8.3, 4], label: "Canyon", labelAt: "n", step: 4 },
    { kind: "segment", from: [6.9, 3.2], to: [7.55, 3.2], dashed: true, step: 5 },
    { kind: "segment", from: [9.05, 3.2], to: [9.7, 3.2], dashed: true, step: 5 },
    { kind: "segment", from: [6.9, 2.3], to: [8.05, 2.3], dashed: true, step: 5 },
    { kind: "segment", from: [8.55, 2.3], to: [9.7, 2.3], dashed: true, step: 5 },
    { kind: "label", at: [8.3, 0.3], label: "flat rock beds", labelAt: "s", step: 5, tone: "muted" },
  ],
};

/**
 * A meander growing into a loop and cut off as an oxbow lake, in three plan-view panels. Step n appears with point n
 * of "Meanders and oxbow lakes".
 */
const meanderCutoff: Figure = {
  alt: "A meander turning into an oxbow lake, seen from above in three panels, the river flowing left to right. Panel 1, bend grows: the river swings up in one bend; an arrow at the outer bank of the bend is labelled erosion, and a strip of sediment along the inner bank is labelled deposition. Panel 2, neck narrows: the bend has grown into a deep, almost round loop whose two ends nearly touch. Panel 3, cut-off: the river now flows straight across where the neck was, and the abandoned loop, cut off from it, is labelled oxbow lake.",
  axes: "none",
  view: { x: [0, 10], y: [0.3, 4.75] },
  elements: [
    { kind: "area", points: [[0.25, 1.31], [0.353, 1.31], [0.457, 1.31], [0.552, 1.31], [0.618, 1.326], [0.696, 1.378], [0.786, 1.47], [0.883, 1.598], [0.984, 1.75], [1.086, 1.916], [1.191, 2.084], [1.297, 2.244], [1.407, 2.385], [1.524, 2.5], [1.654, 2.58], [1.8, 2.61], [1.946, 2.58], [2.076, 2.5], [2.193, 2.385], [2.303, 2.244], [2.409, 2.084], [2.514, 1.916], [2.616, 1.75], [2.717, 1.598], [2.814, 1.47], [2.904, 1.378], [2.982, 1.326], [3.048, 1.31], [3.143, 1.31], [3.247, 1.31], [3.35, 1.31], [3.298, 1.09], [3.195, 1.09], [3.091, 1.09], [2.962, 1.101], [2.825, 1.163], [2.703, 1.265], [2.591, 1.397], [2.483, 1.55], [2.378, 1.716], [2.275, 1.884], [2.173, 2.043], [2.075, 2.182], [1.981, 2.289], [1.897, 2.358], [1.829, 2.387], [1.771, 2.387], [1.703, 2.358], [1.619, 2.289], [1.525, 2.182], [1.427, 2.043], [1.325, 1.884], [1.222, 1.716], [1.117, 1.55], [1.009, 1.397], [0.897, 1.265], [0.775, 1.163], [0.638, 1.101], [0.509, 1.09], [0.405, 1.09], [0.302, 1.09], [0.25, 1.09]], tone: "accent", step: 1 },
    { kind: "label", at: [1.8, 4.2], label: "1. Bend grows", labelAt: "n", step: 1 },
    { kind: "vector", from: [1.8, 2.64], to: [1.8, 3.05], step: 2, tone: "bad" },
    { kind: "label", at: [1.8, 3.08], label: "erosion", labelAt: "n", step: 2, tone: "bad" },
    { kind: "area", points: [[1.427, 2.043], [1.476, 2.116], [1.525, 2.182], [1.573, 2.24], [1.619, 2.289], [1.662, 2.329], [1.703, 2.358], [1.739, 2.377], [1.771, 2.387], [1.8, 2.39], [1.829, 2.387], [1.861, 2.377], [1.897, 2.358], [1.938, 2.329], [1.981, 2.289], [2.027, 2.24], [2.075, 2.182], [2.124, 2.116], [2.173, 2.043], [2.152, 2.029], [2.071, 2.078], [1.995, 2.12], [1.926, 2.151], [1.865, 2.172], [1.817, 2.18], [1.783, 2.18], [1.735, 2.172], [1.674, 2.151], [1.605, 2.12], [1.529, 2.078], [1.448, 2.029]], tone: "good", step: 2 },
    { kind: "vector", from: [1.8, 1.25], to: [1.8, 2.08], step: 2, tone: "good" },
    { kind: "label", at: [1.8, 1.15], label: "deposition", labelAt: "s", step: 2, tone: "good" },
    { kind: "area", points: [[3.55, 1.31], [3.57, 1.31], [3.62, 1.31], [3.699, 1.31], [3.809, 1.31], [3.948, 1.31], [4.1, 1.312], [4.236, 1.319], [4.357, 1.33], [4.462, 1.347], [4.552, 1.367], [4.626, 1.392], [4.685, 1.42], [4.731, 1.449], [4.763, 1.479], [4.784, 1.509], [4.798, 1.541], [4.804, 1.575], [4.803, 1.612], [4.793, 1.653], [4.774, 1.7], [4.742, 1.752], [4.695, 1.82], [4.646, 1.896], [4.597, 1.977], [4.549, 2.063], [4.501, 2.153], [4.452, 2.254], [4.414, 2.364], [4.392, 2.477], [4.387, 2.591], [4.398, 2.707], [4.424, 2.824], [4.469, 2.936], [4.531, 3.037], [4.612, 3.122], [4.708, 3.192], [4.818, 3.246], [4.934, 3.283], [5.052, 3.305], [5.17, 3.31], [5.288, 3.299], [5.405, 3.273], [5.52, 3.23], [5.626, 3.171], [5.717, 3.096], [5.791, 3.005], [5.848, 2.9], [5.886, 2.785], [5.908, 2.669], [5.913, 2.553], [5.902, 2.439], [5.875, 2.327], [5.832, 2.219], [5.783, 2.123], [5.735, 2.033], [5.687, 1.949], [5.638, 1.87], [5.589, 1.796], [5.546, 1.734], [5.519, 1.683], [5.502, 1.638], [5.496, 1.599], [5.497, 1.563], [5.506, 1.529], [5.522, 1.499], [5.547, 1.469], [5.583, 1.439], [5.633, 1.41], [5.697, 1.383], [5.776, 1.36], [5.871, 1.341], [5.982, 1.326], [6.108, 1.316], [6.249, 1.311], [6.401, 1.31], [6.531, 1.31], [6.63, 1.31], [6.7, 1.31], [6.74, 1.31], [6.75, 1.09], [6.73, 1.09], [6.68, 1.09], [6.601, 1.09], [6.491, 1.09], [6.352, 1.09], [6.194, 1.092], [6.048, 1.099], [5.916, 1.112], [5.796, 1.131], [5.689, 1.156], [5.594, 1.187], [5.509, 1.227], [5.435, 1.275], [5.373, 1.333], [5.324, 1.401], [5.291, 1.478], [5.277, 1.559], [5.279, 1.64], [5.298, 1.721], [5.331, 1.8], [5.376, 1.876], [5.423, 1.943], [5.468, 2.012], [5.513, 2.087], [5.558, 2.168], [5.604, 2.254], [5.645, 2.34], [5.673, 2.421], [5.689, 2.503], [5.693, 2.586], [5.685, 2.672], [5.665, 2.76], [5.634, 2.838], [5.594, 2.903], [5.543, 2.958], [5.479, 3.004], [5.402, 3.041], [5.312, 3.07], [5.224, 3.086], [5.135, 3.09], [5.047, 3.082], [4.958, 3.062], [4.87, 3.03], [4.798, 2.989], [4.739, 2.94], [4.691, 2.882], [4.654, 2.813], [4.627, 2.731], [4.611, 2.643], [4.607, 2.558], [4.615, 2.475], [4.635, 2.394], [4.667, 2.313], [4.711, 2.225], [4.757, 2.14], [4.802, 2.062], [4.847, 1.988], [4.892, 1.921], [4.94, 1.851], [4.982, 1.774], [5.01, 1.694], [5.024, 1.613], [5.02, 1.531], [5, 1.452], [4.962, 1.377], [4.908, 1.312], [4.841, 1.258], [4.764, 1.213], [4.676, 1.176], [4.576, 1.147], [4.465, 1.124], [4.341, 1.107], [4.205, 1.096], [4.055, 1.091], [3.899, 1.09], [3.769, 1.09], [3.67, 1.09], [3.6, 1.09], [3.56, 1.09], [3.55, 1.09]], tone: "accent", step: 3 },
    { kind: "label", at: [5.15, 4.2], label: "2. Neck narrows", labelAt: "n", step: 3 },
    { kind: "area", points: [[6.85, 1.31], [10.05, 1.31], [10.05, 1.09], [6.85, 1.09]], tone: "accent", step: 4 },
    { kind: "area", points: [[8.222, 1.622], [8.221, 1.623], [8.219, 1.626], [8.215, 1.629], [8.21, 1.634], [8.205, 1.64], [8.198, 1.647], [8.189, 1.655], [8.18, 1.664], [8.169, 1.675], [8.158, 1.687], [8.145, 1.7], [8.131, 1.714], [8.116, 1.729], [8.099, 1.745], [8.082, 1.763], [8.062, 1.783], [8.041, 1.804], [8.021, 1.826], [8.001, 1.85], [7.982, 1.873], [7.963, 1.898], [7.944, 1.923], [7.925, 1.949], [7.906, 1.976], [7.888, 2.004], [7.87, 2.032], [7.853, 2.061], [7.835, 2.091], [7.818, 2.121], [7.801, 2.152], [7.785, 2.184], [7.768, 2.219], [7.752, 2.254], [7.737, 2.291], [7.725, 2.327], [7.714, 2.364], [7.705, 2.401], [7.698, 2.439], [7.692, 2.477], [7.689, 2.515], [7.687, 2.553], [7.687, 2.591], [7.689, 2.63], [7.692, 2.669], [7.698, 2.707], [7.705, 2.746], [7.714, 2.785], [7.724, 2.824], [7.737, 2.863], [7.752, 2.9], [7.769, 2.936], [7.788, 2.971], [7.809, 3.005], [7.831, 3.037], [7.856, 3.067], [7.883, 3.096], [7.912, 3.122], [7.942, 3.148], [7.974, 3.171], [8.008, 3.192], [8.043, 3.212], [8.08, 3.23], [8.118, 3.246], [8.157, 3.26], [8.195, 3.273], [8.234, 3.283], [8.273, 3.292], [8.312, 3.299], [8.352, 3.305], [8.391, 3.308], [8.43, 3.31], [8.47, 3.31], [8.509, 3.308], [8.548, 3.305], [8.588, 3.299], [8.627, 3.292], [8.666, 3.283], [8.705, 3.273], [8.743, 3.26], [8.782, 3.246], [8.82, 3.23], [8.857, 3.212], [8.892, 3.192], [8.926, 3.171], [8.958, 3.148], [8.988, 3.122], [9.017, 3.096], [9.044, 3.067], [9.069, 3.037], [9.091, 3.005], [9.112, 2.971], [9.131, 2.936], [9.148, 2.9], [9.163, 2.863], [9.176, 2.824], [9.186, 2.785], [9.195, 2.746], [9.202, 2.707], [9.208, 2.669], [9.211, 2.63], [9.213, 2.591], [9.213, 2.553], [9.211, 2.515], [9.208, 2.477], [9.202, 2.439], [9.195, 2.401], [9.186, 2.364], [9.175, 2.327], [9.163, 2.291], [9.148, 2.254], [9.132, 2.219], [9.115, 2.184], [9.099, 2.152], [9.082, 2.121], [9.065, 2.091], [9.047, 2.061], [9.03, 2.032], [9.012, 2.004], [8.994, 1.976], [8.975, 1.949], [8.956, 1.923], [8.937, 1.898], [8.918, 1.873], [8.899, 1.85], [8.879, 1.826], [8.859, 1.804], [8.838, 1.783], [8.818, 1.763], [8.801, 1.745], [8.784, 1.729], [8.769, 1.714], [8.755, 1.7], [8.742, 1.687], [8.731, 1.675], [8.72, 1.664], [8.711, 1.655], [8.702, 1.647], [8.695, 1.64], [8.69, 1.634], [8.685, 1.629], [8.681, 1.626], [8.679, 1.623], [8.678, 1.622], [8.522, 1.778], [8.523, 1.779], [8.526, 1.781], [8.529, 1.785], [8.534, 1.79], [8.54, 1.795], [8.547, 1.802], [8.555, 1.811], [8.564, 1.82], [8.575, 1.831], [8.587, 1.842], [8.6, 1.855], [8.614, 1.869], [8.629, 1.884], [8.645, 1.901], [8.663, 1.918], [8.681, 1.936], [8.697, 1.954], [8.714, 1.972], [8.73, 1.991], [8.747, 2.011], [8.763, 2.032], [8.779, 2.053], [8.795, 2.076], [8.811, 2.099], [8.827, 2.123], [8.843, 2.148], [8.858, 2.173], [8.874, 2.2], [8.889, 2.227], [8.904, 2.255], [8.919, 2.284], [8.933, 2.313], [8.945, 2.34], [8.956, 2.367], [8.965, 2.394], [8.973, 2.421], [8.98, 2.448], [8.985, 2.475], [8.989, 2.503], [8.992, 2.53], [8.993, 2.558], [8.993, 2.586], [8.992, 2.615], [8.989, 2.643], [8.985, 2.672], [8.98, 2.701], [8.973, 2.731], [8.965, 2.76], [8.956, 2.788], [8.946, 2.813], [8.934, 2.838], [8.922, 2.861], [8.909, 2.882], [8.894, 2.903], [8.878, 2.922], [8.861, 2.94], [8.843, 2.958], [8.823, 2.974], [8.802, 2.989], [8.779, 3.004], [8.755, 3.017], [8.73, 3.03], [8.702, 3.041], [8.672, 3.052], [8.642, 3.062], [8.612, 3.07], [8.583, 3.077], [8.553, 3.082], [8.524, 3.086], [8.494, 3.089], [8.465, 3.09], [8.435, 3.09], [8.406, 3.089], [8.376, 3.086], [8.347, 3.082], [8.317, 3.077], [8.288, 3.07], [8.258, 3.062], [8.228, 3.052], [8.198, 3.041], [8.17, 3.03], [8.145, 3.017], [8.121, 3.004], [8.098, 2.989], [8.077, 2.974], [8.057, 2.958], [8.039, 2.94], [8.022, 2.922], [8.006, 2.903], [7.991, 2.882], [7.978, 2.861], [7.966, 2.838], [7.954, 2.813], [7.944, 2.788], [7.935, 2.76], [7.927, 2.731], [7.92, 2.701], [7.915, 2.672], [7.911, 2.643], [7.908, 2.615], [7.907, 2.586], [7.907, 2.558], [7.908, 2.53], [7.911, 2.503], [7.915, 2.475], [7.92, 2.448], [7.927, 2.421], [7.935, 2.394], [7.944, 2.367], [7.955, 2.34], [7.967, 2.313], [7.981, 2.284], [7.996, 2.255], [8.011, 2.227], [8.026, 2.2], [8.042, 2.173], [8.057, 2.148], [8.073, 2.123], [8.089, 2.099], [8.105, 2.076], [8.121, 2.053], [8.137, 2.032], [8.153, 2.011], [8.17, 1.991], [8.186, 1.972], [8.203, 1.954], [8.219, 1.936], [8.237, 1.918], [8.255, 1.901], [8.271, 1.884], [8.286, 1.869], [8.3, 1.855], [8.313, 1.842], [8.325, 1.831], [8.336, 1.82], [8.345, 1.811], [8.353, 1.802], [8.36, 1.795], [8.366, 1.79], [8.371, 1.785], [8.374, 1.781], [8.377, 1.779], [8.378, 1.778]], tone: "accent", step: 4 },
    { kind: "label", at: [8.45, 4.2], label: "3. Cut-off", labelAt: "n", step: 4 },
    { kind: "label", at: [8.45, 3.4], label: "Oxbow lake", labelAt: "n", step: 4, tone: "accent" },
  ],
};

/**
 * An alluvial fan at the foot of hills and a delta at a river's mouth, in plan view. Step n appears with point n of
 * "Alluvial fans and deltas".
 */
const fanDelta: Figure = {
  alt: "Two maps seen from above. Left: a stream comes out of a band of hills and spreads a fan-shaped deposit, labelled alluvial fan, onto the plain below, splitting into several channels across it. Right: a river crosses the land to the coast and builds a triangle of deposits, labelled delta, out into the sea, splitting into several distributaries that reach the sea.",
  axes: "none",
  view: { x: [0, 10], y: [0.2, 6.5] },
  elements: [
    { kind: "area", points: [[0.2, 4.4], [4.8, 4.4], [4.8, 5.3], [4.1, 5.9], [3.4, 5.3], [2.5, 5.9], [1.6, 5.3], [0.9, 5.9], [0.2, 5.3]], tone: "muted", step: 1 },
    { kind: "label", at: [0.9, 5.9], label: "Hills", labelAt: "n", step: 1, tone: "muted" },
    { kind: "curve", points: [[2.5, 5.75], [2.45, 5.1], [2.5, 4.4]], step: 1, tone: "accent" },
    { kind: "area", points: [[2.5, 4.4], [0.275, 3.501], [0.343, 3.348], [0.422, 3.2], [0.51, 3.058], [0.609, 2.922], [0.716, 2.794], [0.833, 2.674], [0.957, 2.561], [1.089, 2.458], [1.228, 2.365], [1.373, 2.281], [1.524, 2.207], [1.679, 2.145], [1.838, 2.093], [2.001, 2.052], [2.166, 2.023], [2.333, 2.006], [2.5, 2], [2.667, 2.006], [2.834, 2.023], [2.999, 2.052], [3.162, 2.093], [3.321, 2.145], [3.476, 2.207], [3.627, 2.281], [3.772, 2.365], [3.911, 2.458], [4.043, 2.561], [4.167, 2.674], [4.284, 2.794], [4.391, 2.922], [4.49, 3.058], [4.578, 3.2], [4.657, 3.348], [4.725, 3.501]], tone: "good", step: 1 },
    { kind: "label", at: [2.5, 2], label: "Alluvial fan", labelAt: "s", step: 1, tone: "good" },
    { kind: "curve", points: [[2.5, 4.4], [0.895, 2.955]], step: 2, tone: "accent" },
    { kind: "curve", points: [[2.5, 4.4], [1.691, 2.397]], step: 2, tone: "accent" },
    { kind: "curve", points: [[2.5, 4.4], [2.651, 2.245]], step: 2, tone: "accent" },
    { kind: "curve", points: [[2.5, 4.4], [3.58, 2.529]], step: 2, tone: "accent" },
    { kind: "curve", points: [[2.5, 4.4], [4.291, 3.192]], step: 2, tone: "accent" },
    { kind: "area", points: [[5.3, 6], [9.9, 6], [9.9, 2.5], [8.15, 2.5], [7.6, 3.5], [7.05, 2.5], [5.3, 2.5]], tone: "muted", step: 4 },
    { kind: "curve", points: [[7.3, 6], [7.55, 4.8], [7.6, 3.5]], step: 4, tone: "accent" },
    { kind: "area", points: [[7.6, 3.5], [6.1, 1.3], [9.1, 1.3]], tone: "good", step: 4 },
    { kind: "area", points: [[5.3, 2.5], [7.05, 2.5], [6.1, 1.3], [9.1, 1.3], [8.15, 2.5], [9.9, 2.5], [9.9, 0.3], [5.3, 0.3]], tone: "accent", step: 4 },
    { kind: "curve", points: [[7.6, 3.5], [6.6, 1.3]], step: 4, tone: "accent" },
    { kind: "curve", points: [[7.6, 3.5], [7.3, 1.3]], step: 4, tone: "accent" },
    { kind: "curve", points: [[7.6, 3.5], [8, 1.3]], step: 4, tone: "accent" },
    { kind: "curve", points: [[7.6, 3.5], [8.7, 1.3]], step: 4, tone: "accent" },
    { kind: "label", at: [7.6, 1.3], label: "Delta", labelAt: "s", step: 4, tone: "good" },
    { kind: "label", at: [9.4, 0.35], label: "Sea", labelAt: "n", step: 4, tone: "accent" },
  ],
};

/**
 * A limestone cave in section: a sinkhole above, stalactites, a stalagmite and a pillar inside. Step n appears with
 * point n of "Caves, stalactites and stalagmites".
 */
const limestoneCave: Figure = {
  alt: "A block of limestone in section. At the surface, a funnel-shaped hollow is labelled sinkhole; a dashed joint runs from its floor down to a wide cave inside the rock, labelled cave, with an arrow for water seeping down. From the cave's roof hang two cone-shaped stalactites, one labelled stalactite. From the floor below the second rises a stalagmite, labelled stalagmite, with dashes for the drips falling between them. Between the two stalactites, a column labelled pillar joins the roof to the floor.",
  axes: "none",
  view: { x: [0, 10], y: [0.9, 6.5] },
  elements: [
    { kind: "area", points: [[0.3, 5.6], [7.2, 5.6], [7.75, 4.85], [8.05, 4.85], [8.6, 5.6], [9.7, 5.6], [9.7, 2.4], [9.4, 2.4], [9.4, 2.4], [9.2, 2.79], [9, 2.99], [8.8, 3.15], [8.6, 3.288], [8.4, 3.411], [8.2, 3.522], [8, 3.622], [7.8, 3.714], [7.6, 3.797], [7.4, 3.874], [7.2, 3.943], [7, 4.006], [6.8, 4.063], [6.6, 4.113], [6.4, 4.157], [6.2, 4.195], [6, 4.227], [5.8, 4.253], [5.6, 4.274], [5.4, 4.288], [5.2, 4.297], [5, 4.3], [4.8, 4.297], [4.6, 4.288], [4.4, 4.274], [4.2, 4.253], [4, 4.227], [3.8, 4.195], [3.6, 4.157], [3.4, 4.113], [3.2, 4.063], [3, 4.006], [2.8, 3.943], [2.6, 3.874], [2.4, 3.797], [2.2, 3.714], [2, 3.622], [1.8, 3.522], [1.6, 3.411], [1.4, 3.288], [1.2, 3.15], [1, 2.99], [0.8, 2.79], [0.6, 2.4], [0.3, 2.4]], tone: "muted", step: 1 },
    { kind: "area", points: [[0.3, 2.4], [0.6, 2.4], [0.8, 2.236], [1, 2.152], [1.2, 2.084], [1.4, 2.026], [1.6, 1.974], [1.8, 1.928], [2, 1.885], [2.2, 1.847], [2.4, 1.812], [2.6, 1.779], [2.8, 1.75], [3, 1.724], [3.2, 1.7], [3.4, 1.679], [3.6, 1.66], [3.8, 1.644], [4, 1.631], [4.2, 1.62], [4.4, 1.611], [4.6, 1.605], [4.8, 1.601], [5, 1.6], [5.2, 1.601], [5.4, 1.605], [5.6, 1.611], [5.8, 1.62], [6, 1.631], [6.2, 1.644], [6.4, 1.66], [6.6, 1.679], [6.8, 1.7], [7, 1.724], [7.2, 1.75], [7.4, 1.779], [7.6, 1.812], [7.8, 1.847], [8, 1.885], [8.2, 1.928], [8.4, 1.974], [8.6, 2.026], [8.8, 2.084], [9, 2.152], [9.2, 2.236], [9.4, 2.4], [9.7, 2.4], [9.7, 1.1], [0.3, 1.1]], tone: "muted", step: 1 },
    { kind: "label", at: [2.4, 4.85], label: "Limestone", labelAt: "n", step: 1, tone: "muted" },
    { kind: "label", at: [7.9, 5.6], label: "Sinkhole", labelAt: "n", step: 1 },
    { kind: "segment", from: [7.9, 4.85], to: [7.9, 3.669], dashed: true, step: 1, tone: "accent" },
    { kind: "vector", from: [8.15, 4.6], to: [8.15, 4], step: 1, tone: "accent" },
    { kind: "label", at: [8.1, 2.4], label: "Cave", labelAt: "n", step: 1 },
    { kind: "area", points: [[2.13, 3.703], [2.47, 3.845], [2.3, 2.707]], tone: "good", step: 4 },
    { kind: "label", at: [2.3, 2.657], label: "Stalactite", labelAt: "s", step: 4, tone: "good" },
    { kind: "area", points: [[6.43, 4.171], [6.77, 4.091], [6.6, 3.563]], tone: "good", step: 4 },
    { kind: "area", points: [[6.4, 1.64], [6.8, 1.68], [6.66, 2.429], [6.54, 2.429]], tone: "good", step: 5 },
    { kind: "segment", from: [6.6, 3.493], to: [6.6, 2.499], dashed: true, step: 5, tone: "accent" },
    { kind: "label", at: [6.32, 2.2], label: "Stalagmite", labelAt: "w", step: 5, tone: "good" },
    { kind: "area", points: [[3.35, 1.664], [3.85, 1.621], [3.72, 2.4], [3.85, 4.224], [3.35, 4.121], [3.48, 2.4]], tone: "good", step: 6 },
    { kind: "label", at: [3.9, 3.3], label: "Pillar", labelAt: "e", step: 6, tone: "good" },
  ],
};

export const c07: Concept = {
  id: "C07",
  status: "approved",
  hook: {
    prompt: t`Near its source, a river races down a narrow, steep valley and over waterfalls. Near the sea, the same river winds in wide loops across a flat plain and splits into many channels. Why does one river behave so differently along its course?`,
    reveal: t`Its slope changes. On steep slopes near the source, fast water cuts down into its bed. On the gentle plains near the sea, the water slows, works sideways on its banks and drops its load, building floodplains and, at the mouth, a delta.`,
  },
  explanation: {
    intuition: [
      t`In humid regions, **running water** shapes the land more than any other agent: it erodes, carries and deposits.`,
      t`Where the slope is steep, a river cuts down into its bed; where it is gentle, it works sideways and drops its load.`,
      t`So the upper course has V-shaped valleys and waterfalls; the lower course has meanders, floodplains and deltas.`,
      t`**Erosional** landforms are carved out; **depositional** landforms are built up from what the water drops.`,
      t`Underground, water works mainly by dissolving rock: in limestone it makes sinkholes and caves.`,
      t`In caves, the dissolved rock is laid down again as stalactites and stalagmites.`,
    ],
    formal: [
      {
        title: "Running water at work",
        points: [
          t`In humid regions with heavy rainfall, **running water** is the most important agent wearing down the land.`,
          t`It works in two ways: **overland flow**, a sheet of water over the ground, and linear flow in streams and rivers.`,
          t`Overland flow causes **sheet erosion**; it gathers into narrow channels called **rills**, which grow into long, wide **gullies**.`,
          t`Gullies deepen, widen, lengthen and join, giving rise to a network of valleys.`,
          t`Most erosional landforms of running water belong to vigorous, youthful rivers flowing over steep gradients.`,
          t`The gentler a channel's slope, the slower its water and the greater the deposition.`,
        ],
      },
      {
        title: "A river's three stages",
        points: [
          t`A river's **long profile**, from its source to its mouth, is steep near the source and almost flat near the sea.`,
          t`**Youth**: on steep slopes the river cuts down, making shallow V-shaped valleys; waterfalls and rapids form where hard rock is exposed.`,
          t`**Maturity**: valleys are still V-shaped but deep, floodplains widen, the river meanders within its valley, and waterfalls disappear.`,
          t`**Old age**: on very gentle slopes the river meanders freely over vast floodplains, with natural levees and oxbow lakes.`,
          t`At the mouth the river drops its load into the sea; if waves and currents do not carry it off, a **delta** builds.`,
          t`Over long ages, erosion can wear a whole landscape down to a **peneplain**, an almost-plain with a few low remnants called monadnocks.`,
        ],
        figure: longProfile,
      },
      {
        title: "Valleys, gorges and canyons",
        points: [
          t`A **V-shaped valley** has sloping sides that meet in a narrow floor; it forms as a river cuts down.`,
          t`A **gorge** is a deep valley with very steep to straight sides, almost as wide at its top as at its bottom.`,
          t`Gorges form in hard rocks; the Kaveri flows through one near Hogenekal in Tamil Nadu.`,
          t`A **canyon** has steep, step-like side slopes and is wider at its top than at its bottom; it may be as deep as a gorge.`,
          t`Canyons commonly form in horizontally bedded sedimentary rocks; a canyon is in fact a variant of a gorge.`,
          t`So the type and structure of the rocks decide which kind of valley a river cuts.`,
        ],
        figure: valleyShapes,
      },
      {
        title: "Waterfalls, potholes and terraces",
        points: [
          t`Where a river flows over bands of hard and soft rock, it forms **rapids** and **waterfalls**.`,
          t`Jog Falls on the Sharavati and Chuliya Falls on the Chambal are well-known examples in India.`,
          t`**Potholes** are roughly round hollows in rocky stream beds, drilled as swirling water spins pebbles and boulders in them.`,
          t`A **plunge pool** is a large, deep pothole at the foot of a waterfall, made by the falling water and rotating boulders.`,
          t`**Incised** (entrenched) **meanders** are very deep, wide meanders cut down into hard rock.`,
          t`**River terraces** mark old valley floor or floodplain levels, left as the river cut down into its own floodplain.`,
        ],
      },
      {
        title: "Floodplains, levees and point bars",
        points: [
          t`When a river reaches gentle slopes it drops its load: large pieces first, then fine sand, silt and clay.`,
          t`A **floodplain**, the flat land beside a river, is a major landform of river deposition; floods spread silt and clay over it.`,
          t`On plains, rivers shift their channels from time to time, leaving cut-off courses that slowly fill up.`,
          t`The floodplains in a delta are called **delta plains**.`,
          t`**Natural levees** are low, long ridges of coarse deposits running along the banks of large rivers.`,
          t`**Point bars** (meander bars) are sediments laid down along the inner side of a river's bends.`,
        ],
      },
      {
        title: "Meanders and oxbow lakes",
        points: [
          t`On very gentle slopes a river works sideways on its banks and swings into loops called **meanders**.`,
          t`Water erodes the outer bank of each bend into a steep scarp and deposits on the inner bank, which slopes gently.`,
          t`So each bend grows into a deeper loop, and the neck of land between its ends narrows.`,
          t`In time the river cuts through the neck; the loop left behind becomes an **oxbow lake**.`,
          t`NCERT notes that a meander is not a landform but a **channel pattern**: the shape of the river's course.`,
          t`Meanders form readily in loose alluvium, which the water can easily cut into.`,
        ],
        figure: meanderCutoff,
      },
      {
        title: "Alluvial fans and deltas",
        points: [
          t`An **alluvial fan** forms where a hill stream breaks onto a gently sloping plain at the foot of the hills.`,
          t`The stream dumps its very coarse load in a broad cone and splits across it into shifting channels called **distributaries**.`,
          t`Fans are low cones with gentle slopes in humid areas, but high, steep cones in arid and semi-arid climates.`,
          t`A **delta** is like a fan but forms at a river's mouth, where the river drops its load into the sea.`,
          t`Unlike a fan's, delta deposits are very well sorted and layered: the coarsest settle first, fine silt and clay farther out.`,
          t`Rivers with little load, or whose load is swept away, end in an **estuary**, a tidal mouth; the Narmada and the Tapi do.`,
        ],
        figure: fanDelta,
      },
      {
        title: "Karst: groundwater in limestone",
        points: [
          t`Rain soaks into permeable, jointed rock, moves down, then flows sideways along bedding planes and joints.`,
          t`Moving groundwater does little physical scouring; it wears rock away mainly by dissolving it.`,
          t`So its work shows mainly in rocks rich in calcium carbonate, such as limestone and dolomite.`,
          t`There, water dissolves rock (**solution**) and lays it down again (**precipitation**), making **karst topography**.`,
          t`It is named after the Karst region of the Balkans, beside the Adriatic Sea; in India, parts of Meghalaya have karst.`,
          t`Karst areas have little surface drainage: streams vanish down holes, flow underground and re-emerge through caves downstream.`,
        ],
      },
      {
        title: "Sinkholes, uvalas and lapies",
        points: [
          t`**Swallow holes** are small to medium, roughly round, shallow hollows that solution makes on limestone surfaces.`,
          t`A **sinkhole** is an opening roughly circular at the top and funnel-shaped below, from a few square metres to a hectare across.`,
          t`Most are **solution sinks**; **collapse sinks** form when a cave's roof falls in, and are sometimes called **dolines**.`,
          t`Sinkholes and dolines that join, as their edges slump or cave roofs collapse, form long trenches called **uvalas** (valley sinks).`,
          t`Solution along joints leaves the surface a maze of sharp points, grooves and ridges called **lapies**.`,
          t`In time a lapies field may wear into fairly smooth **limestone pavements**.`,
        ],
      },
      {
        title: "Caves, stalactites and stalagmites",
        points: [
          t`Water sinking through sinkholes and joints moves along bedding planes, dissolving the limestone into long gaps called **caves**.`,
          t`Caves form best in thick, massive limestone, or limestone between other beds; a cave open at both ends is a **tunnel**.`,
          t`Calcium carbonate dissolves in carbonated water; it is laid down again when the water evaporates or loses carbon dioxide.`,
          t`**Stalactites** hang from the roof like icicles, broad at the base and tapering to the tip.`,
          t`**Stalagmites** rise from the floor, built up by drips from the roof or from the stalactite above.`,
          t`A stalactite and a stalagmite may grow until they fuse into a **column** or **pillar**.`,
        ],
        figure: limestoneCave,
      },
    ],
    worked: {
      prompt: t`A student notes four sights. (a) Deep, round hollows in the rocky bed of the Kukadi at Nighoj, Maharashtra. (b) A curved, horseshoe-shaped lake beside the winding Burhi Gandak near Muzaffarpur, Bihar. (c) A spread of gravel where a hill stream reaches a plain on the way to Amarnath. (d) A column of rock joining the roof and floor of a limestone cave. Name each landform, the agent and whether it is erosional or depositional.`,
      steps: [
        t`(a) Round hollows drilled in a rocky bed by swirling pebbles are potholes: erosion by running water.`,
        t`(b) A horseshoe-shaped lake beside a meandering river is an oxbow lake: the loop grew by erosion and deposition, then the river cut it off.`,
        t`(c) Coarse load dumped where a hill stream meets a plain is an alluvial fan: deposition by running water.`,
        t`(d) A column joining roof and floor is a pillar, where a stalactite and a stalagmite fused: deposition by groundwater.`,
      ],
      answer: t`(a) Potholes, erosional, by running water; (b) an oxbow lake, by erosion and deposition of running water; (c) an alluvial fan, depositional, by running water; (d) a pillar, depositional, by groundwater.`,
    },
    visualSpec: t`A river builder: tilt the land steeper or gentler and watch the river cut a V-shaped valley or swing into meanders that pinch off into oxbow lakes; a second panel drips water into a limestone cave and grows stalactites and stalagmites.`,
  },
  misconceptions: [
    {
      id: "C07-M1",
      mistake: "Mixes up erosional and depositional river landforms: takes potholes and plunge pools for deposits, a delta for a landform cut by erosion, or a meander for one built by deposition alone.",
      remediation: "Potholes, plunge pools, gorges and valleys are carved by erosion; floodplains, levees, fans and deltas are built by deposition. A meander grows by both: erosion on the outer bank, deposition on the inner.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M2",
      mistake: "Puts a river's lowland features in its youth, or its upland features in old age: places oxbow lakes and levees in youth, or V-shaped valleys and waterfalls near the mouth.",
      remediation: "In youth, on steep slopes, a river cuts down: V-shaped valleys, waterfalls and rapids. In old age it meanders freely over vast floodplains, with natural levees and oxbow lakes.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M3",
      mistake: "Reverses how slope controls a river's work: thinks rivers cut down hardest on gentle plains, or that they deposit and meander most where they flow fast down steep slopes.",
      remediation: "Fast water on steep slopes cuts down and carries a heavy load. Where the slope eases, the water slows and drops its load, the coarsest first, and on very gentle gradients it meanders.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M4",
      mistake: "Swaps gorges and canyons: thinks gorges form in flat-lying sedimentary beds and canyons in hard rock.",
      remediation: "A gorge has very steep, almost straight sides, about as wide at the top as at the bottom, and forms in hard rock. A canyon has step-like sides, is wider at the top, and commonly forms in horizontally bedded sedimentary rock.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M5",
      mistake: "Swaps where alluvial fans and deltas form: puts the fan at the river's mouth in the sea, and the delta at the foot of the hills where a river first meets the plain.",
      remediation: "An alluvial fan forms where a hill stream breaks onto a gentle plain at the foot of the slope. A delta forms at a river's mouth, where it drops its load into the sea.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M6",
      mistake: "Reverses the banks of a meander: thinks the river erodes the inner bank of each bend and deposits against the outer bank.",
      remediation: "Water swings to the outside of a bend and undercuts that bank into a steep scarp. On the inside it slows and lays down a point bar with a gentle slope.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M7",
      mistake: "Mixes up erosional and depositional groundwater landforms: takes stalactites and stalagmites for forms carved by solution, or lapies and sinkholes for deposits.",
      remediation: "Sinkholes, uvalas, lapies and caves are carved as groundwater dissolves limestone. Stalactites, stalagmites and pillars are built from the calcium carbonate it lays down again.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M8",
      mistake: "Swaps stalactites and stalagmites: thinks stalactites rise from the cave floor and stalagmites hang from the roof.",
      remediation: "Stalactites hang from the roof like icicles; stalagmites rise from the floor beneath them. Stalactite has a c, for ceiling; stalagmite has a g, for ground.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M9",
      mistake: "Thinks groundwater shapes landforms by physically scouring rock, in any rock, so expects karst landforms on granite or basalt.",
      remediation: "Physical removal by groundwater does little to shape landforms. Karst landforms form by solution and deposition in rocks rich in calcium carbonate, such as limestone and dolomite.",
      fallback: { kind: "none" },
    },
    {
      id: "C07-M10",
      mistake: "Reverses the chemistry of limestone: thinks water dissolves it best once the water has lost its carbon dioxide, and lays down calcium carbonate when it takes carbon dioxide up.",
      remediation: "Calcium carbonate dissolves easily in carbonated water, rainwater that has absorbed carbon dioxide. It is laid down again when the water evaporates or loses its carbon dioxide.",
      fallback: { kind: "concept", id: "C06" },
    },
  ],
  items: [
    {
      id: "C07-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 3a618e43" },
      stem: t`Which one of the following statements about a river's stages is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "stages" } },
      options: [
        { key: "A", text: t`In old age, down-cutting is at its strongest, so a river's valleys are deepest near its mouth.`, correct: false, misconceptionId: "C07-M3", value: "st_old_downcut" },
        { key: "B", text: t`In youth, the river cuts down, and waterfalls and rapids form where hard rock is exposed.`, correct: true, value: "st_youth_downcut" },
        { key: "C", text: t`Oxbow lakes and natural levees mark youth, when the river is young and flows fastest.`, correct: false, misconceptionId: "C07-M2", value: "st_oxbow_youth" },
        { key: "D", text: t`A delta builds in youth, where the river leaves the mountains and first meets the plain.`, correct: false, misconceptionId: "C07-M5", value: "st_delta_hills" },
      ],
      solution: {
        steps: [
          t`In youth, on steep slopes, a river cuts down into its bed; waterfalls and rapids form where hard rock is exposed.`,
          t`Oxbow lakes and levees belong to old age, a delta forms at the mouth, and down-cutting weakens as the slope eases.`,
        ],
      },
    },
    {
      id: "C07-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2019 Sep 4af9246a" },
      stem: t`Which one of the following statements about river valleys and their landforms is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "valleys" } },
      options: [
        { key: "A", text: t`Gorges commonly form in flat-lying sedimentary beds, and canyons in hard crystalline rock.`, correct: false, misconceptionId: "C07-M4", value: "v_gorge_beds" },
        { key: "B", text: t`Potholes and plunge pools are depositional, built where boulders pile up on a river bed.`, correct: false, misconceptionId: "C07-M1", value: "v_pothole_deposit" },
        { key: "C", text: t`V-shaped valleys and waterfalls are typical of a river's old stage, close to its mouth.`, correct: false, misconceptionId: "C07-M2", value: "v_falls_old" },
        { key: "D", text: t`A canyon has steep, step-like side slopes and is wider at its top than at its bottom.`, correct: true, value: "v_canyon_steps" },
      ],
      solution: {
        steps: [
          t`A canyon has steep, step-like side slopes and is wider at its top than at its bottom.`,
          t`Gorges form in hard rock and canyons in bedded sedimentary rock; potholes and plunge pools are erosional; and waterfalls belong to youth.`,
        ],
      },
    },
    {
      id: "C07-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice 28fc2b38" },
      stem: t`Which one of the following statements about alluvial fans and deltas is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "fans" } },
      options: [
        { key: "A", text: t`Delta deposits are well sorted and layered; an alluvial fan's are coarse and poorly sorted.`, correct: true, value: "f_delta_sorted" },
        { key: "B", text: t`An alluvial fan builds where a river enters the sea, and a delta at the foot of the hills.`, correct: false, misconceptionId: "C07-M5", value: "f_fan_sea" },
        { key: "C", text: t`A fan forms where a stream speeds up on leaving the hills, dropping only light, fine silt.`, correct: false, misconceptionId: "C07-M3", value: "f_fan_speeds_up" },
        { key: "D", text: t`A delta is an erosional landform, cut where sea waves wear back the mouth of a river.`, correct: false, misconceptionId: "C07-M1", value: "f_delta_erosional" },
      ],
      solution: {
        steps: [
          t`Delta deposits are very well sorted and clearly layered; an alluvial fan's very coarse load is poorly sorted.`,
          t`A fan forms at the foot of the hills and a delta at the mouth; the stream slows, dropping its coarse load; and a delta is built by deposition.`,
        ],
      },
    },
    {
      id: "C07-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2021 Sep cdfd89a0" },
      stem: t`Which one of the following statements about meanders and oxbow lakes is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "meanders" } },
      options: [
        { key: "A", text: t`Rivers meander most on steep slopes, where fast water swings from one bank to the other.`, correct: false, misconceptionId: "C07-M3", value: "m_steep_slopes" },
        { key: "B", text: t`A meander is built by deposition alone; the river wears away neither of its banks.`, correct: false, misconceptionId: "C07-M1", value: "m_deposition_alone" },
        { key: "C", text: t`A meander loop that grows deep can be cut off at its neck, leaving an oxbow lake behind.`, correct: true, value: "m_neck_cutoff" },
        { key: "D", text: t`At each bend, the river wears away the inner bank and builds a bar against the outer bank.`, correct: false, misconceptionId: "C07-M6", value: "m_inner_eroded" },
      ],
      solution: {
        steps: [
          t`As a meander loop deepens, its neck narrows; when the river cuts through the neck, the loop is left as an oxbow lake.`,
          t`The outer bank is eroded and the inner bank receives deposits; meanders form on very gentle slopes; and a meander grows by both erosion and deposition.`,
        ],
      },
    },
    {
      id: "C07-Q5",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/2019 Sep 5b6e8f65" },
      stem: t`Which one of the following statements about the features inside a limestone cave is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cave" } },
      options: [
        { key: "A", text: t`A stalactite and a stalagmite can grow until they join, forming a pillar.`, correct: true, value: "c_pillar" },
        { key: "B", text: t`Stalactites rise up from the cave floor, and stalagmites hang down from its roof.`, correct: false, misconceptionId: "C07-M8", value: "c_swapped" },
        { key: "C", text: t`Stalactites and stalagmites are carved out as groundwater dissolves the rock.`, correct: false, misconceptionId: "C07-M7", value: "c_carved" },
        { key: "D", text: t`Calcium carbonate is laid down when dripping water takes up more carbon dioxide.`, correct: false, misconceptionId: "C07-M10", value: "c_gains_co2" },
      ],
      solution: {
        steps: [
          t`Stalactites hang from the roof and stalagmites rise from the floor; when they meet, they form a pillar.`,
          t`Both are deposits of calcium carbonate, laid down as dripping water evaporates or loses carbon dioxide.`,
        ],
      },
    },
    {
      id: "C07-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/earth-s-structure-landforms-and-geological-time/practice ab4c6253" },
      stem: t`Which one of the following statements about karst landforms is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "karst" } },
      options: [
        { key: "A", text: t`Lapies and swallow holes are depositional, built up from calcium carbonate that groundwater lays down.`, correct: false, misconceptionId: "C07-M7", value: "k_lapies_deposit" },
        { key: "B", text: t`Groundwater carves karst landforms in any rock, granite and basalt too, by scouring it away.`, correct: false, misconceptionId: "C07-M9", value: "k_any_rock" },
        { key: "C", text: t`Limestone dissolves most readily in water that has lost all of its carbon dioxide.`, correct: false, misconceptionId: "C07-M10", value: "k_no_co2" },
        { key: "D", text: t`Sinkholes and dolines that join together form long trenches called uvalas, or valley sinks.`, correct: true, value: "k_uvala" },
      ],
      solution: {
        steps: [
          t`When sinkholes and dolines join together, they form long, narrow to wide trenches called uvalas, or valley sinks.`,
          t`Lapies and swallow holes are carved by solution; karst needs limestone or dolomite; and carbonated water dissolves limestone best.`,
        ],
      },
    },
  ],
};
