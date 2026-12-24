import type { Concept, Figure } from "../../../types.ts";

const t = String.raw;

/** The two tidal bulges: the Moon's pull wins on the near side, the centrifugal force on the far side (after NCERT Class 11 "Fundamentals of Physical Geography", Fig. 13.2 Relation between gravitational forces and tides). */
const bulgesFigure: Figure = {
  alt: "The Earth, with the Moon far off to its right; not to scale. An arrow on the side facing the Moon, labelled Moon's pull, points towards the Moon; an arrow on the far side, labelled centrifugal, points away from it. The ocean heaps into two bulges, one facing the Moon and one on the far side: both have high tide. Midway between them, above and below the Earth, the water is lower: low tide.",
  axes: "none",
  view: { x: [-1, 24], y: [1.9, 10.1] },
  elements: [
    { kind: "area", points: [[9, 8], [9.444, 7.983], [9.88, 7.932], [10.301, 7.848], [10.7, 7.732], [11.07, 7.587], [11.404, 7.414], [11.697, 7.218], [11.944, 7], [12.141, 6.765], [12.284, 6.518], [12.371, 6.261], [12.4, 6], [12.371, 5.739], [12.284, 5.482], [12.141, 5.235], [11.944, 5], [11.697, 4.782], [11.404, 4.586], [11.07, 4.413], [10.7, 4.268], [10.301, 4.152], [9.88, 4.068], [9.444, 4.017], [9, 4], [9, 4.3], [9.222, 4.315], [9.44, 4.358], [9.651, 4.429], [9.85, 4.528], [10.035, 4.651], [10.202, 4.798], [10.349, 4.965], [10.472, 5.15], [10.571, 5.349], [10.642, 5.56], [10.685, 5.778], [10.7, 6], [10.685, 6.222], [10.642, 6.44], [10.571, 6.651], [10.472, 6.85], [10.349, 7.035], [10.202, 7.202], [10.035, 7.349], [9.85, 7.472], [9.651, 7.571], [9.44, 7.642], [9.222, 7.685], [9, 7.7]], tone: "accent", step: 3 },
    { kind: "area", points: [[9, 8], [8.556, 7.983], [8.12, 7.932], [7.699, 7.848], [7.3, 7.732], [6.93, 7.587], [6.596, 7.414], [6.303, 7.218], [6.056, 7], [5.859, 6.765], [5.716, 6.518], [5.629, 6.261], [5.6, 6], [5.629, 5.739], [5.716, 5.482], [5.859, 5.235], [6.056, 5], [6.303, 4.782], [6.596, 4.586], [6.93, 4.413], [7.3, 4.268], [7.699, 4.152], [8.12, 4.068], [8.556, 4.017], [9, 4], [9, 4.3], [8.778, 4.315], [8.56, 4.358], [8.349, 4.429], [8.15, 4.528], [7.965, 4.651], [7.798, 4.798], [7.651, 4.965], [7.528, 5.15], [7.429, 5.349], [7.358, 5.56], [7.315, 5.778], [7.3, 6], [7.315, 6.222], [7.358, 6.44], [7.429, 6.651], [7.528, 6.85], [7.651, 7.035], [7.798, 7.202], [7.965, 7.349], [8.15, 7.472], [8.349, 7.571], [8.56, 7.642], [8.778, 7.685], [9, 7.7]], tone: "accent", step: 4 },
    { kind: "area", points: [[10.7, 6], [10.674, 6.295], [10.597, 6.581], [10.472, 6.85], [10.302, 7.093], [10.093, 7.302], [9.85, 7.472], [9.581, 7.597], [9.295, 7.674], [9, 7.7], [8.705, 7.674], [8.419, 7.597], [8.15, 7.472], [7.907, 7.302], [7.698, 7.093], [7.528, 6.85], [7.403, 6.581], [7.326, 6.295], [7.3, 6], [7.326, 5.705], [7.403, 5.419], [7.528, 5.15], [7.698, 4.907], [7.907, 4.698], [8.15, 4.528], [8.419, 4.403], [8.705, 4.326], [9, 4.3], [9.295, 4.326], [9.581, 4.403], [9.85, 4.528], [10.093, 4.698], [10.302, 4.907], [10.472, 5.15], [10.597, 5.419], [10.674, 5.705]], tone: "muted" },
    { kind: "label", at: [9, 5.2], label: "Earth", labelAt: "n" },
    { kind: "area", points: [[22.2, 6], [22.189, 6.122], [22.158, 6.239], [22.106, 6.35], [22.036, 6.45], [21.95, 6.536], [21.85, 6.606], [21.739, 6.658], [21.622, 6.689], [21.5, 6.7], [21.378, 6.689], [21.261, 6.658], [21.15, 6.606], [21.05, 6.536], [20.964, 6.45], [20.894, 6.35], [20.842, 6.239], [20.811, 6.122], [20.8, 6], [20.811, 5.878], [20.842, 5.761], [20.894, 5.65], [20.964, 5.55], [21.05, 5.464], [21.15, 5.394], [21.261, 5.342], [21.378, 5.311], [21.5, 5.3], [21.622, 5.311], [21.739, 5.342], [21.85, 5.394], [21.95, 5.464], [22.036, 5.55], [22.106, 5.65], [22.158, 5.761], [22.189, 5.878]], tone: "muted", step: 1 },
    { kind: "label", at: [21.5, 5.3], label: "Moon", labelAt: "s", step: 1 },
    { kind: "vector", from: [12.6, 6], to: [16.2, 6], step: 1, label: "Moon's pull", labelAt: "n" },
    { kind: "vector", from: [5.4, 6], to: [1.4, 6], step: 2, label: "Centrifugal", labelAt: "n" },
    { kind: "label", at: [14.5, 5.4], label: "High tide", labelAt: "s", step: 3 },
    { kind: "label", at: [3.5, 5.4], label: "High tide", labelAt: "s", step: 4 },
    { kind: "label", at: [9, 8], label: "Low tide", labelAt: "n", step: 6 },
    { kind: "label", at: [9, 4], label: "Low tide", labelAt: "s", step: 6 },
  ],
};

/** Sea level through one day for a semi-diurnal, a diurnal and a mixed tide (a schematic, not a tide record). */
const tideKindsFigure: Figure = {
  alt: "Three curves of sea level over one day, from 0 to 24 hours. Semi-diurnal: two high tides and two low tides of about the same height. Diurnal: one high tide and one low tide. Mixed: two high tides of quite different heights, and two unequal low tides.",
  axes: "none",
  view: { x: [-9, 24.5], y: [-1.8, 13.2] },
  elements: [
    { kind: "segment", from: [0, 0.3], to: [24, 0.3], tone: "muted" },
    { kind: "segment", from: [0, 0.3], to: [0, 0], tone: "muted" },
    { kind: "segment", from: [6, 0.3], to: [6, 0], tone: "muted" },
    { kind: "segment", from: [12, 0.3], to: [12, 0], tone: "muted" },
    { kind: "segment", from: [18, 0.3], to: [18, 0], tone: "muted" },
    { kind: "segment", from: [24, 0.3], to: [24, 0], tone: "muted" },
    { kind: "label", at: [0, 0.1], label: "0 h", labelAt: "s", tone: "muted" },
    { kind: "label", at: [6, 0.1], label: "6 h", labelAt: "s", tone: "muted" },
    { kind: "label", at: [12, 0.1], label: "12 h", labelAt: "s", tone: "muted" },
    { kind: "label", at: [18, 0.1], label: "18 h", labelAt: "s", tone: "muted" },
    { kind: "label", at: [24, 0.1], label: "24 h", labelAt: "s", tone: "muted" },
    { kind: "curve", points: [[0, 11.069], [0.25, 11.232], [0.5, 11.392], [0.75, 11.545], [1, 11.689], [1.25, 11.823], [1.5, 11.943], [1.75, 12.049], [2, 12.137], [2.25, 12.208], [2.5, 12.259], [2.75, 12.29], [3, 12.3], [3.25, 12.29], [3.5, 12.259], [3.75, 12.208], [4, 12.137], [4.25, 12.049], [4.5, 11.943], [4.75, 11.823], [5, 11.689], [5.25, 11.545], [5.5, 11.392], [5.75, 11.232], [6, 11.069], [6.25, 10.905], [6.5, 10.742], [6.75, 10.583], [7, 10.431], [7.25, 10.288], [7.5, 10.157], [7.75, 10.039], [8, 9.936], [8.25, 9.85], [8.5, 9.783], [8.75, 9.735], [9, 9.707], [9.25, 9.7], [9.5, 9.714], [9.75, 9.748], [10, 9.802], [10.25, 9.876], [10.5, 9.967], [10.75, 10.075], [11, 10.198], [11.25, 10.333], [11.5, 10.479], [11.75, 10.633], [12, 10.794], [12.25, 10.957], [12.5, 11.121], [12.75, 11.284], [13, 11.442], [13.25, 11.592], [13.5, 11.733], [13.75, 11.863], [14, 11.979], [14.25, 12.079], [14.5, 12.162], [14.75, 12.226], [15, 12.271], [15.25, 12.295], [15.5, 12.299], [15.75, 12.282], [16, 12.244], [16.25, 12.187], [16.5, 12.111], [16.75, 12.017], [17, 11.906], [17.25, 11.782], [17.5, 11.644], [17.75, 11.497], [18, 11.341], [18.25, 11.18], [18.5, 11.016], [18.75, 10.852], [19, 10.691], [19.25, 10.534], [19.5, 10.384], [19.75, 10.245], [20, 10.117], [20.25, 10.004], [20.5, 9.907], [20.75, 9.827], [21, 9.765], [21.25, 9.724], [21.5, 9.703], [21.75, 9.702], [22, 9.723], [22.25, 9.763], [22.5, 9.824], [22.75, 9.903], [23, 10], [23.25, 10.113], [23.5, 10.24], [23.75, 10.379], [24, 10.528]], step: 1 },
    { kind: "label", at: [-8.8, 11], label: "Semi-diurnal", labelAt: "e", step: 1 },
    { kind: "curve", points: [[0, 5.307], [0.25, 5.319], [0.5, 5.335], [0.75, 5.357], [1, 5.383], [1.25, 5.414], [1.5, 5.45], [1.75, 5.491], [2, 5.536], [2.25, 5.585], [2.5, 5.639], [2.75, 5.696], [3, 5.757], [3.25, 5.821], [3.5, 5.888], [3.75, 5.959], [4, 6.031], [4.25, 6.106], [4.5, 6.183], [4.75, 6.262], [5, 6.342], [5.25, 6.423], [5.5, 6.505], [5.75, 6.587], [6, 6.669], [6.25, 6.751], [6.5, 6.832], [6.75, 6.913], [7, 6.992], [7.25, 7.069], [7.5, 7.145], [7.75, 7.218], [8, 7.289], [8.25, 7.358], [8.5, 7.423], [8.75, 7.485], [9, 7.543], [9.25, 7.598], [9.5, 7.649], [9.75, 7.695], [10, 7.737], [10.25, 7.775], [10.5, 7.808], [10.75, 7.836], [11, 7.859], [11.25, 7.877], [11.5, 7.89], [11.75, 7.897], [12, 7.9], [12.25, 7.897], [12.5, 7.89], [12.75, 7.877], [13, 7.859], [13.25, 7.836], [13.5, 7.808], [13.75, 7.775], [14, 7.737], [14.25, 7.695], [14.5, 7.649], [14.75, 7.598], [15, 7.543], [15.25, 7.485], [15.5, 7.423], [15.75, 7.358], [16, 7.289], [16.25, 7.218], [16.5, 7.145], [16.75, 7.069], [17, 6.992], [17.25, 6.913], [17.5, 6.832], [17.75, 6.751], [18, 6.669], [18.25, 6.587], [18.5, 6.505], [18.75, 6.423], [19, 6.342], [19.25, 6.262], [19.5, 6.183], [19.75, 6.106], [20, 6.031], [20.25, 5.959], [20.5, 5.888], [20.75, 5.821], [21, 5.757], [21.25, 5.696], [21.5, 5.639], [21.75, 5.585], [22, 5.536], [22.25, 5.491], [22.5, 5.45], [22.75, 5.414], [23, 5.383], [23.25, 5.357], [23.5, 5.335], [23.75, 5.319], [24, 5.307]], step: 2 },
    { kind: "label", at: [-8.8, 6.6], label: "Diurnal", labelAt: "e", step: 2 },
    { kind: "curve", points: [[0, 2.199], [0.25, 2.332], [0.5, 2.462], [0.75, 2.588], [1, 2.709], [1.25, 2.822], [1.5, 2.927], [1.75, 3.022], [2, 3.106], [2.25, 3.177], [2.5, 3.236], [2.75, 3.282], [3, 3.313], [3.25, 3.33], [3.5, 3.334], [3.75, 3.323], [4, 3.299], [4.25, 3.262], [4.5, 3.213], [4.75, 3.153], [5, 3.084], [5.25, 3.005], [5.5, 2.919], [5.75, 2.828], [6, 2.732], [6.25, 2.633], [6.5, 2.534], [6.75, 2.435], [7, 2.338], [7.25, 2.245], [7.5, 2.157], [7.75, 2.076], [8, 2.002], [8.25, 1.937], [8.5, 1.881], [8.75, 1.836], [9, 1.801], [9.25, 1.778], [9.5, 1.766], [9.75, 1.765], [10, 1.776], [10.25, 1.797], [10.5, 1.828], [10.75, 1.868], [11, 1.916], [11.25, 1.972], [11.5, 2.033], [11.75, 2.099], [12, 2.167], [12.25, 2.238], [12.5, 2.309], [12.75, 2.378], [13, 2.445], [13.25, 2.507], [13.5, 2.564], [13.75, 2.614], [14, 2.655], [14.25, 2.688], [14.5, 2.711], [14.75, 2.723], [15, 2.724], [15.25, 2.713], [15.5, 2.69], [15.75, 2.657], [16, 2.611], [16.25, 2.555], [16.5, 2.489], [16.75, 2.413], [17, 2.329], [17.25, 2.237], [17.5, 2.14], [17.75, 2.038], [18, 1.933], [18.25, 1.826], [18.5, 1.72], [18.75, 1.615], [19, 1.514], [19.25, 1.418], [19.5, 1.329], [19.75, 1.247], [20, 1.175], [20.25, 1.114], [20.5, 1.064], [20.75, 1.027], [21, 1.004], [21.25, 0.994], [21.5, 0.999], [21.75, 1.018], [22, 1.052], [22.25, 1.099], [22.5, 1.16], [22.75, 1.234], [23, 1.32], [23.25, 1.417], [23.5, 1.524], [23.75, 1.639], [24, 1.761]], step: 3 },
    { kind: "label", at: [-8.8, 2.2], label: "Mixed", labelAt: "e", step: 3 },
  ],
};

/** Spring tides: the Sun, the Moon and the Earth in a line at new moon and at full moon. */
const springFigure: Figure = {
  alt: "Two rows, not to scale, with the Sun on the left of each. Top row, new moon: the Moon lies between the Sun and the Earth, all three in a line. Bottom row, full moon: the Earth lies between the Sun and the Moon, again in a line. In both rows the Earth's ocean is drawn out into two large bulges along the line: a spring tide.",
  axes: "none",
  view: { x: [0, 24], y: [0, 12.5] },
  elements: [
    { kind: "area", points: [[19.5, 9.2], [19.479, 9.396], [19.415, 9.588], [19.31, 9.774], [19.165, 9.95], [18.983, 10.113], [18.768, 10.261], [18.522, 10.39], [18.25, 10.499], [17.957, 10.586], [17.647, 10.649], [17.326, 10.687], [17, 10.7], [16.674, 10.687], [16.353, 10.649], [16.043, 10.586], [15.75, 10.499], [15.478, 10.39], [15.232, 10.261], [15.017, 10.113], [14.835, 9.95], [14.69, 9.774], [14.585, 9.588], [14.521, 9.396], [14.5, 9.2], [14.521, 9.004], [14.585, 8.812], [14.69, 8.626], [14.835, 8.45], [15.017, 8.287], [15.232, 8.139], [15.478, 8.01], [15.75, 7.901], [16.043, 7.814], [16.353, 7.751], [16.674, 7.713], [17, 7.7], [17.326, 7.713], [17.647, 7.751], [17.957, 7.814], [18.25, 7.901], [18.522, 8.01], [18.768, 8.139], [18.983, 8.287], [19.165, 8.45], [19.31, 8.626], [19.415, 8.812], [19.479, 9.004]], tone: "accent", step: 3 },
    { kind: "area", points: [[13.5, 3], [13.479, 3.196], [13.415, 3.388], [13.31, 3.574], [13.165, 3.75], [12.983, 3.913], [12.768, 4.061], [12.522, 4.19], [12.25, 4.299], [11.957, 4.386], [11.647, 4.449], [11.326, 4.487], [11, 4.5], [10.674, 4.487], [10.353, 4.449], [10.043, 4.386], [9.75, 4.299], [9.478, 4.19], [9.232, 4.061], [9.017, 3.913], [8.835, 3.75], [8.69, 3.574], [8.585, 3.388], [8.521, 3.196], [8.5, 3], [8.521, 2.804], [8.585, 2.612], [8.69, 2.426], [8.835, 2.25], [9.017, 2.087], [9.232, 1.939], [9.478, 1.81], [9.75, 1.701], [10.043, 1.614], [10.353, 1.551], [10.674, 1.513], [11, 1.5], [11.326, 1.513], [11.647, 1.551], [11.957, 1.614], [12.25, 1.701], [12.522, 1.81], [12.768, 1.939], [12.983, 2.087], [13.165, 2.25], [13.31, 2.426], [13.415, 2.612], [13.479, 2.804]], tone: "accent", step: 3 },
    { kind: "area", points: [[3.2, 9.2], [3.179, 9.443], [3.116, 9.679], [3.012, 9.9], [2.872, 10.1], [2.7, 10.272], [2.5, 10.412], [2.279, 10.516], [2.043, 10.579], [1.8, 10.6], [1.557, 10.579], [1.321, 10.516], [1.1, 10.412], [0.9, 10.272], [0.728, 10.1], [0.588, 9.9], [0.484, 9.679], [0.421, 9.443], [0.4, 9.2], [0.421, 8.957], [0.484, 8.721], [0.588, 8.5], [0.728, 8.3], [0.9, 8.128], [1.1, 7.988], [1.321, 7.884], [1.557, 7.821], [1.8, 7.8], [2.043, 7.821], [2.279, 7.884], [2.5, 7.988], [2.7, 8.128], [2.872, 8.3], [3.012, 8.5], [3.116, 8.721], [3.179, 8.957]], tone: "muted" },
    { kind: "area", points: [[3.2, 3], [3.179, 3.243], [3.116, 3.479], [3.012, 3.7], [2.872, 3.9], [2.7, 4.072], [2.5, 4.212], [2.279, 4.316], [2.043, 4.379], [1.8, 4.4], [1.557, 4.379], [1.321, 4.316], [1.1, 4.212], [0.9, 4.072], [0.728, 3.9], [0.588, 3.7], [0.484, 3.479], [0.421, 3.243], [0.4, 3], [0.421, 2.757], [0.484, 2.521], [0.588, 2.3], [0.728, 2.1], [0.9, 1.928], [1.1, 1.788], [1.321, 1.684], [1.557, 1.621], [1.8, 1.6], [2.043, 1.621], [2.279, 1.684], [2.5, 1.788], [2.7, 1.928], [2.872, 2.1], [3.012, 2.3], [3.116, 2.521], [3.179, 2.757]], tone: "muted" },
    { kind: "label", at: [1.8, 7.699999999999999], label: "Sun", labelAt: "s" },
    { kind: "label", at: [1.8, 1.5], label: "Sun", labelAt: "s" },
    { kind: "area", points: [[18.3, 9.2], [18.28, 9.426], [18.222, 9.645], [18.126, 9.85], [17.996, 10.036], [17.836, 10.196], [17.65, 10.326], [17.445, 10.422], [17.226, 10.48], [17, 10.5], [16.774, 10.48], [16.555, 10.422], [16.35, 10.326], [16.164, 10.196], [16.004, 10.036], [15.874, 9.85], [15.778, 9.645], [15.72, 9.426], [15.7, 9.2], [15.72, 8.974], [15.778, 8.755], [15.874, 8.55], [16.004, 8.364], [16.164, 8.204], [16.35, 8.074], [16.555, 7.978], [16.774, 7.92], [17, 7.9], [17.226, 7.92], [17.445, 7.978], [17.65, 8.074], [17.836, 8.204], [17.996, 8.364], [18.126, 8.55], [18.222, 8.755], [18.28, 8.974]], tone: "muted" },
    { kind: "area", points: [[12.3, 3], [12.28, 3.226], [12.222, 3.445], [12.126, 3.65], [11.996, 3.836], [11.836, 3.996], [11.65, 4.126], [11.445, 4.222], [11.226, 4.28], [11, 4.3], [10.774, 4.28], [10.555, 4.222], [10.35, 4.126], [10.164, 3.996], [10.004, 3.836], [9.874, 3.65], [9.778, 3.445], [9.72, 3.226], [9.7, 3], [9.72, 2.774], [9.778, 2.555], [9.874, 2.35], [10.004, 2.164], [10.164, 2.004], [10.35, 1.874], [10.555, 1.778], [10.774, 1.72], [11, 1.7], [11.226, 1.72], [11.445, 1.778], [11.65, 1.874], [11.836, 2.004], [11.996, 2.164], [12.126, 2.35], [12.222, 2.555], [12.28, 2.774]], tone: "muted" },
    { kind: "label", at: [17, 7.549999999999999], label: "Earth", labelAt: "s" },
    { kind: "label", at: [11, 1.35], label: "Earth", labelAt: "s" },
    { kind: "area", points: [[10.6, 9.2], [10.591, 9.304], [10.564, 9.405], [10.52, 9.5], [10.46, 9.586], [10.386, 9.66], [10.3, 9.72], [10.205, 9.764], [10.104, 9.791], [10, 9.8], [9.896, 9.791], [9.795, 9.764], [9.7, 9.72], [9.614, 9.66], [9.54, 9.586], [9.48, 9.5], [9.436, 9.405], [9.409, 9.304], [9.4, 9.2], [9.409, 9.096], [9.436, 8.995], [9.48, 8.9], [9.54, 8.814], [9.614, 8.74], [9.7, 8.68], [9.795, 8.636], [9.896, 8.609], [10, 8.6], [10.104, 8.609], [10.205, 8.636], [10.3, 8.68], [10.386, 8.74], [10.46, 8.814], [10.52, 8.9], [10.564, 8.995], [10.591, 9.096]], tone: "muted", step: 1 },
    { kind: "segment", from: [3.3, 9.2], to: [9.3, 9.2], tone: "muted", step: 1, dashed: true },
    { kind: "segment", from: [10.7, 9.2], to: [14.4, 9.2], tone: "muted", step: 1, dashed: true },
    { kind: "label", at: [10, 9.899999999999999], label: "New moon", labelAt: "n", step: 1 },
    { kind: "area", points: [[21.1, 3], [21.091, 3.104], [21.064, 3.205], [21.02, 3.3], [20.96, 3.386], [20.886, 3.46], [20.8, 3.52], [20.705, 3.564], [20.604, 3.591], [20.5, 3.6], [20.396, 3.591], [20.295, 3.564], [20.2, 3.52], [20.114, 3.46], [20.04, 3.386], [19.98, 3.3], [19.936, 3.205], [19.909, 3.104], [19.9, 3], [19.909, 2.896], [19.936, 2.795], [19.98, 2.7], [20.04, 2.614], [20.114, 2.54], [20.2, 2.48], [20.295, 2.436], [20.396, 2.409], [20.5, 2.4], [20.604, 2.409], [20.705, 2.436], [20.8, 2.48], [20.886, 2.54], [20.96, 2.614], [21.02, 2.7], [21.064, 2.795], [21.091, 2.896]], tone: "muted", step: 2 },
    { kind: "segment", from: [3.3, 3], to: [8.4, 3], tone: "muted", step: 2, dashed: true },
    { kind: "segment", from: [13.6, 3], to: [19.8, 3], tone: "muted", step: 2, dashed: true },
    { kind: "label", at: [20.5, 3.7], label: "Full moon", labelAt: "n", step: 2 },
    { kind: "label", at: [17, 10.85], label: "Spring tide", labelAt: "n", step: 3 },
    { kind: "label", at: [11, 4.65], label: "Spring tide", labelAt: "n", step: 3 },
  ],
};

/** Neap tides: the Moon at its first and third quarters, at right angles to the Sun as seen from the Earth. */
const neapFigure: Figure = {
  alt: "Not to scale. The Sun on the left and the Earth on the right. The Moon at its first quarter lies straight above the Earth, and at its third quarter straight below it, so the lines from the Earth to the Sun and to the Moon make a right angle. The Earth's ocean bulges towards the Moon and away from it, but less than at a spring tide: a neap tide.",
  axes: "none",
  view: { x: [0, 24], y: [0, 12.5] },
  elements: [
    { kind: "area", points: [[15.55, 6.25], [15.537, 6.498], [15.497, 6.742], [15.432, 6.977], [15.342, 7.2], [15.23, 7.407], [15.096, 7.594], [14.944, 7.757], [14.775, 7.895], [14.593, 8.005], [14.401, 8.085], [14.202, 8.134], [14, 8.15], [13.798, 8.134], [13.599, 8.085], [13.407, 8.005], [13.225, 7.895], [13.056, 7.757], [12.904, 7.594], [12.77, 7.407], [12.658, 7.2], [12.568, 6.977], [12.503, 6.742], [12.463, 6.498], [12.45, 6.25], [12.463, 6.002], [12.503, 5.758], [12.568, 5.523], [12.658, 5.3], [12.77, 5.093], [12.904, 4.906], [13.056, 4.743], [13.225, 4.605], [13.407, 4.495], [13.599, 4.415], [13.798, 4.366], [14, 4.35], [14.202, 4.366], [14.401, 4.415], [14.593, 4.495], [14.775, 4.605], [14.944, 4.743], [15.096, 4.906], [15.23, 5.093], [15.342, 5.3], [15.432, 5.523], [15.497, 5.758], [15.537, 6.002]], tone: "accent", step: 4 },
    { kind: "area", points: [[3.7, 6.25], [3.677, 6.51], [3.61, 6.763], [3.499, 7], [3.349, 7.214], [3.164, 7.399], [2.95, 7.549], [2.713, 7.66], [2.46, 7.727], [2.2, 7.75], [1.94, 7.727], [1.687, 7.66], [1.45, 7.549], [1.236, 7.399], [1.051, 7.214], [0.901, 7], [0.79, 6.763], [0.723, 6.51], [0.7, 6.25], [0.723, 5.99], [0.79, 5.737], [0.901, 5.5], [1.051, 5.286], [1.236, 5.101], [1.45, 4.951], [1.687, 4.84], [1.94, 4.773], [2.2, 4.75], [2.46, 4.773], [2.713, 4.84], [2.95, 4.951], [3.164, 5.101], [3.349, 5.286], [3.499, 5.5], [3.61, 5.737], [3.677, 5.99]], tone: "muted" },
    { kind: "label", at: [2.2, 4.65], label: "Sun", labelAt: "s" },
    { kind: "area", points: [[15.3, 6.25], [15.28, 6.476], [15.222, 6.695], [15.126, 6.9], [14.996, 7.086], [14.836, 7.246], [14.65, 7.376], [14.445, 7.472], [14.226, 7.53], [14, 7.55], [13.774, 7.53], [13.555, 7.472], [13.35, 7.376], [13.164, 7.246], [13.004, 7.086], [12.874, 6.9], [12.778, 6.695], [12.72, 6.476], [12.7, 6.25], [12.72, 6.024], [12.778, 5.805], [12.874, 5.6], [13.004, 5.414], [13.164, 5.254], [13.35, 5.124], [13.555, 5.028], [13.774, 4.97], [14, 4.95], [14.226, 4.97], [14.445, 5.028], [14.65, 5.124], [14.836, 5.254], [14.996, 5.414], [15.126, 5.6], [15.222, 5.805], [15.28, 6.024]], tone: "muted" },
    { kind: "label", at: [15.75, 6.25], label: "Earth", labelAt: "e" },
    { kind: "area", points: [[14.6, 11.2], [14.591, 11.304], [14.564, 11.405], [14.52, 11.5], [14.46, 11.586], [14.386, 11.66], [14.3, 11.72], [14.205, 11.764], [14.104, 11.791], [14, 11.8], [13.896, 11.791], [13.795, 11.764], [13.7, 11.72], [13.614, 11.66], [13.54, 11.586], [13.48, 11.5], [13.436, 11.405], [13.409, 11.304], [13.4, 11.2], [13.409, 11.096], [13.436, 10.995], [13.48, 10.9], [13.54, 10.814], [13.614, 10.74], [13.7, 10.68], [13.795, 10.636], [13.896, 10.609], [14, 10.6], [14.104, 10.609], [14.205, 10.636], [14.3, 10.68], [14.386, 10.74], [14.46, 10.814], [14.52, 10.9], [14.564, 10.995], [14.591, 11.096]], tone: "muted", step: 1 },
    { kind: "label", at: [14.8, 11.2], label: "First quarter", labelAt: "e", step: 1 },
    { kind: "area", points: [[14.6, 1.3], [14.591, 1.404], [14.564, 1.505], [14.52, 1.6], [14.46, 1.686], [14.386, 1.76], [14.3, 1.82], [14.205, 1.864], [14.104, 1.891], [14, 1.9], [13.896, 1.891], [13.795, 1.864], [13.7, 1.82], [13.614, 1.76], [13.54, 1.686], [13.48, 1.6], [13.436, 1.505], [13.409, 1.404], [13.4, 1.3], [13.409, 1.196], [13.436, 1.095], [13.48, 1], [13.54, 0.914], [13.614, 0.84], [13.7, 0.78], [13.795, 0.736], [13.896, 0.709], [14, 0.7], [14.104, 0.709], [14.205, 0.736], [14.3, 0.78], [14.386, 0.84], [14.46, 0.914], [14.52, 1], [14.564, 1.095], [14.591, 1.196]], tone: "muted", step: 1 },
    { kind: "label", at: [14.8, 1.3], label: "Third quarter", labelAt: "e", step: 1 },
    { kind: "segment", from: [3.7, 6.25], to: [14, 6.25], tone: "muted", step: 2, dashed: true },
    { kind: "segment", from: [14, 6.25], to: [14, 10.6], tone: "muted", step: 2, dashed: true },
    { kind: "segment", from: [14, 6.25], to: [14, 1.9], tone: "muted", step: 2, dashed: true },
    { kind: "rightAngle", at: [14, 6.25], from: 90, step: 2 },
    { kind: "label", at: [15.6, 8.3], label: "Neap tide", labelAt: "e", step: 4 },
  ],
};

/** The Moon's orbit round the Earth, stretched to show perigee and apogee. */
const orbitFigure: Figure = {
  alt: "The Moon's path round the Earth, an ellipse drawn far more stretched than it really is. The Earth lies off the centre, towards the right. The Moon at perigee, on the right, is nearest the Earth; at apogee, on the left, it is farthest.",
  axes: "none",
  view: { x: [-1.5, 25.5], y: [0.6, 9.6] },
  elements: [
    { kind: "ellipse", centre: [12, 5], rx: 8, ry: 3.6, tone: "muted", step: 1 },
    { kind: "area", points: [[16.5, 5], [16.485, 5.174], [16.44, 5.342], [16.366, 5.5], [16.266, 5.643], [16.143, 5.766], [16, 5.866], [15.842, 5.94], [15.674, 5.985], [15.5, 6], [15.326, 5.985], [15.158, 5.94], [15, 5.866], [14.857, 5.766], [14.734, 5.643], [14.634, 5.5], [14.56, 5.342], [14.515, 5.174], [14.5, 5], [14.515, 4.826], [14.56, 4.658], [14.634, 4.5], [14.734, 4.357], [14.857, 4.234], [15, 4.134], [15.158, 4.06], [15.326, 4.015], [15.5, 4], [15.674, 4.015], [15.842, 4.06], [16, 4.134], [16.143, 4.234], [16.266, 4.357], [16.366, 4.5], [16.44, 4.658], [16.485, 4.826]], tone: "accent" },
    { kind: "label", at: [15.5, 3.9], label: "Earth", labelAt: "s" },
    { kind: "label", at: [25.3, 9.4], label: "Not to scale", labelAt: "sw", tone: "muted" },
    { kind: "area", points: [[20.5, 5], [20.492, 5.087], [20.47, 5.171], [20.433, 5.25], [20.383, 5.321], [20.321, 5.383], [20.25, 5.433], [20.171, 5.47], [20.087, 5.492], [20, 5.5], [19.913, 5.492], [19.829, 5.47], [19.75, 5.433], [19.679, 5.383], [19.617, 5.321], [19.567, 5.25], [19.53, 5.171], [19.508, 5.087], [19.5, 5], [19.508, 4.913], [19.53, 4.829], [19.567, 4.75], [19.617, 4.679], [19.679, 4.617], [19.75, 4.567], [19.829, 4.53], [19.913, 4.508], [20, 4.5], [20.087, 4.508], [20.171, 4.53], [20.25, 4.567], [20.321, 4.617], [20.383, 4.679], [20.433, 4.75], [20.47, 4.829], [20.492, 4.913]], tone: "muted", step: 2 },
    { kind: "segment", from: [16.6, 5], to: [19.4, 5], tone: "muted", step: 2, dashed: true },
    { kind: "label", at: [20.6, 5], label: "Perigee", labelAt: "e", step: 2 },
    { kind: "area", points: [[4.5, 5], [4.492, 5.087], [4.47, 5.171], [4.433, 5.25], [4.383, 5.321], [4.321, 5.383], [4.25, 5.433], [4.171, 5.47], [4.087, 5.492], [4, 5.5], [3.913, 5.492], [3.829, 5.47], [3.75, 5.433], [3.679, 5.383], [3.617, 5.321], [3.567, 5.25], [3.53, 5.171], [3.508, 5.087], [3.5, 5], [3.508, 4.913], [3.53, 4.829], [3.567, 4.75], [3.617, 4.679], [3.679, 4.617], [3.75, 4.567], [3.829, 4.53], [3.913, 4.508], [4, 4.5], [4.087, 4.508], [4.171, 4.53], [4.25, 4.567], [4.321, 4.617], [4.383, 4.679], [4.433, 4.75], [4.47, 4.829], [4.492, 4.913]], tone: "muted", step: 3 },
    { kind: "segment", from: [14.4, 5], to: [4.6, 5], tone: "muted", step: 3, dashed: true },
    { kind: "label", at: [3.4, 5], label: "Apogee", labelAt: "w", step: 3 },
  ],
};

export const c02: Concept = {
  id: "C02",
  status: "approved",
  hook: {
    prompt: t`The Sun is about 27 million times as massive as the Moon. So why does the Moon, not the Sun, raise most of the tide?`,
    reveal: t`Because the Moon is about 400 times nearer. Nearness matters far more than mass in raising tides, so the Moon's tide-raising pull is more than twice the Sun's.`,
  },
  explanation: {
    intuition: [
      t`Along a coast the sea rises and falls once or twice a day; this rise and fall is the **tide**.`,
      t`The Moon raises most of the tide; the Sun's weaker tide-raising pull helps.`,
      t`The water heaps into two bulges: one facing the Moon, and one on the far side.`,
      t`As the Earth turns, most coasts pass through both bulges, so they get two high tides a day.`,
      t`When the Sun and the Moon are in line with the Earth, tides are highest: **spring tides**.`,
      t`When the Sun and the Moon are at right angles, seen from the Earth, tides are weakest: **neap tides**.`,
    ],
    formal: [
      {
        title: "What a tide is",
        points: [
          t`A **tide** is the regular rise and fall of the sea level, once or twice a day, mainly due to the Moon and the Sun.`,
          t`**High tide** is the highest level the water reaches; **low tide** is its lowest.`,
          t`The **flood**, or flow, is the rising tide; the **ebb** is the falling tide, from high to low water.`,
          t`A **surge** is a rise of water driven by winds and changes in air pressure; unlike tides, surges are not regular.`,
          t`Where a tide is channelled between islands or into bays and estuaries, its flow is a **tidal current**.`,
        ],
      },
      {
        title: "Why there are two bulges",
        points: [
          t`The Moon's gravity pulls on the Earth and its water, hardest on the side nearest the Moon.`,
          t`A **centrifugal force** acts the other way, balancing the Moon's pull on the Earth as a whole.`,
          t`On the side facing the Moon, its pull is greater, so the water heaps into a bulge towards the Moon.`,
          t`On the far side the Moon's pull is weaker, so the centrifugal force wins: a second bulge, away from the Moon.`,
          t`The **tide-generating force** is the difference between these two forces.`,
          t`Midway between the two bulges the water is lower: places there have low tide.`,
        ],
        figure: bulgesFigure,
      },
      {
        title: "The Moon's daily lag",
        points: [
          t`As the Earth turns, a coast passes through both bulges, so it gets two high tides and two low tides.`,
          t`Meanwhile the Moon moves on along its orbit, so it comes round to the same place in the sky about 50 minutes later each day.`,
          t`So the two bulges come round about every 24 hours 50 minutes, not every 24 hours.`,
          t`High tides come about 12 hours 25 minutes apart, not exactly 12 hours.`,
          t`So each day's tides come about 50 minutes later than the day before's.`,
          t`On such coasts the water takes a little over 6 hours to fall from high tide to low tide.`,
        ],
      },
      {
        title: "Tides by frequency",
        points: [
          t`A **semi-diurnal tide**, the most common, has two high and two low tides a day, of about the same height.`,
          t`A **diurnal tide** has only one high tide and one low tide a day.`,
          t`A **mixed tide** has two high tides a day of quite different heights, and two unequal low tides.`,
          t`Mixed tides occur along the west coast of North America and on many islands of the Pacific Ocean.`,
        ],
        figure: tideKindsFigure,
      },
      {
        title: "Spring tides",
        points: [
          t`At **new moon** the Moon lies between the Sun and the Earth, all three in a straight line.`,
          t`At **full moon** the Earth lies between the Sun and the Moon, again in a straight line.`,
          t`Both times the Sun's pull adds to the Moon's, so high tides are higher and low tides lower.`,
          t`These are **spring tides**; they come twice a month, at new moon and at full moon.`,
          t`Their name has nothing to do with the spring season: they come all through the year.`,
        ],
        figure: springFigure,
      },
      {
        title: "Neap tides",
        points: [
          t`About seven days after a spring tide, the Moon reaches its first or third quarter.`,
          t`The Sun and the Moon are then at right angles to each other, as seen from the Earth.`,
          t`Their pulls work against each other, so the Sun's pull lessens the Moon's.`,
          t`The Moon's tide-raising pull is more than twice the Sun's, so its bulges still form, but they are lower.`,
          t`These are **neap tides**, twice a month: high tides are lower and low tides higher than usual.`,
        ],
        figure: neapFigure,
      },
      {
        title: "Nearer means bigger tides",
        points: [
          t`The Moon's path round the Earth is an ellipse, so its distance from the Earth changes through the month.`,
          t`At **perigee**, once a month, the Moon is nearest the Earth: high tides are unusually high, low tides unusually low.`,
          t`At **apogee**, about two weeks later, it is farthest: tidal ranges are less than average.`,
          t`At **perihelion**, around 3 January, the Earth is nearest the Sun, and tidal ranges are greater.`,
          t`At **aphelion**, around 4 July, the Earth is farthest from the Sun, and tidal ranges are less.`,
        ],
        figure: orbitFigure,
      },
      {
        title: "Tidal range and bores",
        points: [
          t`**Tidal range** is the difference in height between high tide and low tide.`,
          t`Tides rise higher over wide continental shelves, and stay low around mid-ocean islands.`,
          t`Funnel-shaped bays and estuaries, narrowing inland, greatly magnify the tides.`,
          t`The world's highest tides are in the **Bay of Fundy**, in eastern Canada between Nova Scotia and New Brunswick: about 15 to 16 m.`,
          t`In India the tidal range is highest in the **Gulf of Khambhat**, and high in the **Gulf of Kachchh**, both in Gujarat.`,
          t`A **tidal bore** is a wall of water that the rising tide drives up a river's estuary, as on the **Hooghly**.`,
        ],
      },
      {
        title: "Why tides matter",
        points: [
          t`Tides follow the Earth's, Moon's and Sun's positions, which are known accurately, so they can be predicted well in advance.`,
          t`So navigators and fishermen plan their work by the tides.`,
          t`A **bar** is a ridge of sand across a harbour's mouth; ships cross shallow bars at high tide.`,
          t`Tides help clear silt and polluted water out of river estuaries.`,
          t`Tides drive power plants in France, South Korea, China and Russia; tidal power needs a large tidal range.`,
          t`India's best tidal-power sites are the Gulfs of Khambhat and Kachchh and the Sundarbans; none has a large working plant yet.`,
        ],
      },
    ],
    worked: {
      prompt: t`At a port, high tide comes at 4:10 am on a full-moon day. About when will the next two high tides come, and what kind of tides will the port have that day and a week later?`,
      steps: [
        t`High tides come about 12 hours 25 minutes apart: 4:10 am plus 12 h 25 min is about 4:35 pm.`,
        t`The next morning's high tide comes about 50 minutes later than today's: about 5:00 am.`,
        t`At full moon the Sun, the Earth and the Moon are in a line, so these are spring tides.`,
        t`A week later the Moon is at its third quarter, at right angles to the Sun: neap tides.`,
      ],
      answer: t`About 4:35 pm and about 5:00 am the next day; spring tides that day, neap tides a week later.`,
    },
    visualSpec: t`Drag the Moon round the Earth and watch the two bulges follow it, growing at new and full moon and shrinking at the quarters, while a tide gauge on one coast draws the day's curve.`,
  },
  misconceptions: [
    {
      id: "C02-M1",
      mistake: "Thinks the Sun's pull raises most of the tide, because the Sun is far more massive than the Moon.",
      remediation: "The Moon raises most of the tide. It is so much nearer than the Sun that its tide-raising pull is more than twice the Sun's.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M2",
      mistake: "Thinks the Moon alone raises the tides and the Sun plays no part, so the tides stay the same all month.",
      remediation: "The Sun's pull helps too. In line with the Moon it gives spring tides; at right angles it gives neap tides, so tidal range changes through the month.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M3",
      mistake: "Swaps spring and neap tides: thinks the quarter moons, with the Sun and Moon at right angles, give the highest tides and the greatest range.",
      remediation: "Spring tides, with the greatest range, come at new and full moon, when Sun, Moon and Earth are in a line. At the quarter moons the pulls work against each other: neap tides.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M4",
      mistake: "Thinks only the side of the Earth facing the Moon bulges, so a coast gets one high tide a day, about 24 hours 50 minutes apart.",
      remediation: "There are two bulges: one facing the Moon, and one on the far side, where the centrifugal force wins. So most coasts get two high tides a day.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M5",
      mistake: "Thinks the tides keep to the clock: high tides exactly 12 hours apart, at the same time every day.",
      remediation: "The Moon moves on along its orbit and comes round about 50 minutes later each day. So high tides come about 12 hours 25 minutes apart, later each day.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M6",
      mistake: "Confuses tides with movements of the sea caused by weather: thinks winds, air pressure or the season raise the tides, so spring tides belong to the spring season.",
      remediation: "Winds and air pressure raise **surges**, which are not regular. Tides are raised by the Moon and the Sun; spring tides come twice a month, all year round.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M7",
      mistake: "Mixes up perigee and apogee (and perihelion and aphelion): takes apogee for the Moon's nearest point, so expects bigger tides at apogee.",
      remediation: "Perigee is the Moon's nearest point to the Earth, apogee its farthest. Perihelion is the Earth's nearest point to the Sun, around 3 January. Nearer means greater tidal ranges.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M8",
      mistake: "Thinks tides come at irregular times that cannot be foretold, so they are of little use and even a danger to ships.",
      remediation: "Tides follow the known positions of the Earth, the Moon and the Sun, so they are predicted well in advance. Ships and fishermen plan by them.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M9",
      mistake: "Thinks the tides are highest out in the open ocean and around mid-ocean islands, rather than in narrowing bays and gulfs.",
      remediation: "Tides stay low around mid-ocean islands. They rise highest over wide shelves and in funnel-shaped bays and gulfs, such as the Bay of Fundy and the Gulf of Khambhat.",
      fallback: { kind: "none" },
    },
    {
      id: "C02-M10",
      mistake: "Thinks the Sun's and the Moon's pulls cancel at full moon, since they lie on opposite sides of the Earth, so spring tides come only at new moon, once a month.",
      remediation: "At full moon the Sun's pull still adds to the Moon's along the same line, as at new moon. So spring tides come twice a month.",
      fallback: { kind: "none" },
    },
  ],
  items: [
    {
      id: "C02-Q1",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice 890b34d6" },
      stem: t`What is the main cause of the tides in the oceans?`,
      verify: { kind: "value", inputs: {  }, params: { q: "cause" } },
      options: [
        { key: "A", text: t`The Sun's pull, as the Sun is far more massive than the Moon`, correct: false, misconceptionId: "C02-M1", value: "sun_more_massive" },
        { key: "B", text: t`The Moon's pull, as the Moon is far nearer than the Sun`, correct: true, value: "moon_mostly_nearer" },
        { key: "C", text: t`Winds and air pressure, as they pile the water against the coast`, correct: false, misconceptionId: "C02-M6", value: "winds_air_pressure" },
        { key: "D", text: t`The Moon's pull alone, as the Sun is too far away to matter`, correct: false, misconceptionId: "C02-M2", value: "moon_alone_sun_too_far" },
      ],
      solution: {
        steps: [
          t`The Moon raises most of the tide, and the Sun's weaker tide-raising pull helps.`,
          t`The Sun is far more massive, but the Moon is about 400 times nearer, and nearness matters more.`,
          t`Winds and air pressure raise surges, which are not regular; they do not cause the tides.`,
        ],
      },
    },
    {
      id: "C02-Q2",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/2019 Apr c85b71e2" },
      stem: t`At most coasts, how long after one high tide does the next high tide come?`,
      verify: { kind: "value", inputs: {  }, params: { q: "gap" } },
      options: [
        { key: "A", text: t`Exactly 12 hours`, correct: false, misconceptionId: "C02-M5", value: "exactly_12h" },
        { key: "B", text: t`About 24 hours 50 minutes`, correct: false, misconceptionId: "C02-M4", value: "about_24h50m" },
        { key: "C", text: t`No set time: tides come at irregular times`, correct: false, misconceptionId: "C02-M8", value: "no_fixed_gap" },
        { key: "D", text: t`About 12 hours 25 minutes`, correct: true, value: "about_12h25m" },
      ],
      solution: {
        steps: [
          t`A coast passes through two bulges as the Earth turns, so most coasts get two high tides a day.`,
          t`The Moon moves on and comes round about 50 minutes later each day, every 24 hours 50 minutes.`,
          t`So high tides come about 12 hours 25 minutes apart, at times that are predicted well in advance.`,
        ],
      },
    },
    {
      id: "C02-Q3",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/2023 Apr be7c2065" },
      stem: t`When do spring tides come?`,
      verify: { kind: "value", inputs: {  }, params: { q: "spring" } },
      options: [
        { key: "A", text: t`At new moon and at full moon, twice a month`, correct: true, value: "new_and_full_moon" },
        { key: "B", text: t`Only when the Moon is between the Sun and the Earth, once a month`, correct: false, misconceptionId: "C02-M10", value: "moon_between_only" },
        { key: "C", text: t`At the first and third quarters, twice a month`, correct: false, misconceptionId: "C02-M3", value: "quarter_moons" },
        { key: "D", text: t`In the spring season, once a year`, correct: false, misconceptionId: "C02-M6", value: "spring_season" },
      ],
      solution: {
        steps: [
          t`Spring tides come when the Sun, the Moon and the Earth are in a straight line.`,
          t`That happens at new moon, with the Moon between, and at full moon, with the Earth between: twice a month.`,
          t`At the quarters they are at right angles and give neap tides; the name has nothing to do with the season.`,
        ],
      },
    },
    {
      id: "C02-Q4",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice 30a1e75f" },
      stem: t`Which one of the following makes tidal ranges greater than average?`,
      verify: { kind: "value", inputs: {  }, params: { q: "range_up" } },
      options: [
        { key: "A", text: t`The Moon at apogee, once each month`, correct: false, misconceptionId: "C02-M7", value: "moon_at_apogee" },
        { key: "B", text: t`The tidal bulge reaching a mid-ocean island`, correct: false, misconceptionId: "C02-M9", value: "bulge_at_mid_ocean_island" },
        { key: "C", text: t`The Earth at perihelion, early in January`, correct: true, value: "earth_at_perihelion" },
        { key: "D", text: t`The Moon at its first or third quarter`, correct: false, misconceptionId: "C02-M3", value: "moon_at_quarter" },
      ],
      solution: {
        steps: [
          t`Tidal ranges grow when the Earth is nearest the Sun or the Moon is nearest the Earth.`,
          t`Perihelion, around 3 January, is the Earth's nearest point to the Sun, so tidal ranges are greater.`,
          t`Apogee is the Moon's farthest point, the quarter moons give neap tides, and tides stay low at mid-ocean islands.`,
        ],
      },
    },
    {
      id: "C02-Q5",
      source: { kind: "authored" },
      stem: t`Tidal range is the difference in height between high tide and low tide. Which one of the following statements about it is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "range" } },
      options: [
        { key: "A", text: t`It is highest around mid-ocean islands such as Hawaii`, correct: false, misconceptionId: "C02-M9", value: "mid_ocean_islands_high" },
        { key: "B", text: t`It is highest where strong winds blow towards the coast`, correct: false, misconceptionId: "C02-M6", value: "onshore_winds_high" },
        { key: "C", text: t`It stays the same all month, as only the Moon raises tides`, correct: false, misconceptionId: "C02-M2", value: "same_all_month" },
        { key: "D", text: t`It is very high in funnel-shaped gulfs, like Khambhat`, correct: true, value: "funnel_gulfs_high" },
      ],
      solution: {
        steps: [
          t`Funnel-shaped bays and gulfs, narrowing inland, magnify the tides, as in the Gulf of Khambhat and the Bay of Fundy.`,
          t`Tides stay low around mid-ocean islands, and winds raise only irregular surges.`,
          t`Tidal range also changes through the month, greatest at spring tides and least at neap tides.`,
        ],
      },
    },
    {
      id: "C02-Q6",
      source: { kind: "pyqvault-practice", ref: "nda/oceanography/practice 6ab80554" },
      stem: t`Which one of the following statements about the uses of tides is correct?`,
      verify: { kind: "value", inputs: {  }, params: { q: "uses" } },
      options: [
        { key: "A", text: t`High tide lets ships cross the shallow bars at harbour mouths`, correct: true, value: "ships_cross_bars" },
        { key: "B", text: t`A harbour's high tide comes at the same clock time every day`, correct: false, misconceptionId: "C02-M5", value: "same_clock_time_daily" },
        { key: "C", text: t`Tidal power plants suit mid-ocean islands, where tides are highest`, correct: false, misconceptionId: "C02-M9", value: "power_at_mid_ocean_islands" },
        { key: "D", text: t`Tides are of little help to ships, as their times cannot be foretold`, correct: false, misconceptionId: "C02-M8", value: "no_help_unforeseen" },
      ],
      solution: {
        steps: [
          t`High tide deepens the water over a harbour's shallow bar, so ships cross it then.`,
          t`Tides are predicted well in advance, and come about 50 minutes later each day, not at one clock time.`,
          t`Tidal power needs a large tidal range, as in funnel-shaped gulfs, not the low tides of mid-ocean islands.`,
        ],
      },
    },
  ],
};
