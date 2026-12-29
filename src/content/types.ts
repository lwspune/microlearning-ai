/**
 * Content model. TypeScript is the single source of truth for chapter content:
 * it is validated (validate.ts), verified (verify/ via `npm run content:verify`)
 * and seeded into the database from here.
 *
 * Text fields are KaTeX-aware: `$…$` inline math, `$$…$$` display math,
 * `**…**` bold.
 */

export type ConceptId = string; // "C06"
export type MisconceptionId = string; // "C06-M1"

export type Tier = "core" | "adv";

/** A node in the chapter's prerequisite graph. Edges are hard prerequisites only. */
export type GraphNode = {
  id: ConceptId;
  slug: string;
  title: string;
  oneLiner: string;
  group: string;
  tier: Tier;
  /** Taught with pictures: needs a figure on the idea slide and the worked example (AUTHORING.md). */
  visual?: true;
  /** Concepts that must be mastered before this one unlocks (transitively reduced). */
  prereqs: ConceptId[];
  /** Prerequisites from other chapters, assumed (and possibly diagnosed). */
  ext: string[];
  /** PYQ Vault concept slugs this node imports from. */
  sources: string[];
};

/** Where a repeated misconception routes the student. */
export type Fallback =
  | { kind: "concept"; id: ConceptId }
  | { kind: "ext"; topic: string }
  | { kind: "none" };

export type Misconception = {
  id: MisconceptionId;
  /** The mistake, as the author sees it. */
  mistake: string;
  /** What the student is shown after picking an option with this misconception. */
  remediation: string;
  fallback: Fallback;
};

export type OptionKey = "A" | "B" | "C" | "D";

export type Option = {
  key: OptionKey;
  text: string;
  correct: boolean;
  /** Required on every wrong option. */
  misconceptionId?: MisconceptionId;
  /** sympy expression of what `text` shows; checked by the verifier. */
  value: string;
};

/**
 * How the verifier re-derives the options. `inputs` are sympy expressions fed
 * to the concept's models in verify/models/<chapter>.py.
 *   value: options are values (optionally projected with `ask`, an expression in z)
 *   locus: options are loci, given as polynomials in x, y (poly = 0)
 *   point: options are points; each must lie on exactly its own model's locus
 */
export type ItemVerify = {
  kind: "value" | "locus" | "point";
  inputs: Record<string, string>;
  params?: Record<string, string | string[]>;
  ask?: string;
};

export type ItemSource =
  | { kind: "authored" }
  | { kind: "pyqvault-practice"; ref: string }
  | { kind: "exam-style"; exam: "NDA" | "MHT-CET" | "JEE" | "CBSE"; ref?: string };

/** A point in the complex plane as [real part, imaginary part]. */
export type Pt = [number, number];

/** A convex or co-convex piece of the plane; a region is the overlap of its shapes. */
export type Shape =
  | { kind: "disc"; centre: Pt; r: number }
  | { kind: "outsideDisc"; centre: Pt; r: number }
  /** Keeps the side on the left when walking from the first point to the second. */
  | { kind: "halfPlane"; through: [Pt, Pt] }
  /** Angles in degrees, anticlockwise from `from` to `to`. */
  | { kind: "sector"; centre: Pt; from: number; to: number };

export type FigureElement = {
  /**
   * When the element appears. In a worked example or solution, the step
   * (1-based) that introduces it; on the idea slide, the order it animates in.
   * Omitted: shown from the start.
   */
  step?: number;
  /** Plain text, no LaTeX: "z", "1 + 2i", "|z| = 3". */
  label?: string;
  /** Where the label sits relative to its anchor (default "ne"). */
  labelAt?: "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
  /** Colour role (default: accent for the main object). */
  tone?: "accent" | "muted" | "good" | "bad";
} & (
  /** `hollow` marks an excluded point (e.g. the start of a ray); `small` draws an electron's dot. */
  | { kind: "point"; at: Pt; hollow?: boolean; small?: boolean }
  /**
   * An atom or ion: a disc of radius `r` with its symbol (the label) in the middle, hiding the bonds behind it.
   * List the bonds before the atoms (figures/molecule.ts has helpers).
   */
  | { kind: "atom"; at: Pt; r: number }
  /** An arrow; `from` defaults to the origin. */
  | { kind: "vector"; from?: Pt; to: Pt }
  /** `ticks` marks equal sides: 1 to 3 short strokes across its middle, the same count on each equal side. */
  | { kind: "segment"; from: Pt; to: Pt; dashed?: boolean; ticks?: 1 | 2 | 3 }
  /** The whole line through two points, clipped to the view. */
  | { kind: "line"; through: [Pt, Pt]; dashed?: boolean }
  /** Starts at `from` (excluded) in the direction `angle`, in degrees. */
  | { kind: "ray"; from: Pt; angle: number }
  | { kind: "circle"; centre: Pt; r: number; dashed?: boolean }
  /** Axis-aligned: `rx` along the real axis, `ry` along the imaginary axis. */
  | { kind: "ellipse"; centre: Pt; rx: number; ry: number; dashed?: boolean }
  /**
   * One branch of a hyperbola, clipped to the view. `axis` is the direction
   * it opens along; `branch` picks the side (+1: right or up). Vertices at
   * centre ± a along that axis; `b` is the other semi-axis.
   */
  | { kind: "hyperbola"; centre: Pt; a: number; b: number; axis: "x" | "y"; branch: 1 | -1; dashed?: boolean }
  /**
   * A polyline through `points`, clipped to the view: a function's graph, a
   * parabola. The author's helper computes the points (enough to look smooth).
   * Mark open or closed ends with `point` elements.
   */
  | { kind: "curve"; points: Pt[]; dashed?: boolean }
  /** Angles in degrees, anticlockwise from `from` to `to`. */
  | { kind: "arc"; centre: Pt; r: number; from: number; to: number }
  /**
   * An arm of length `r` turning about `centre` (default the origin) from `from` (default 0)
   * to `to` degrees, tracing the angle it sweeps. Positive is anticlockwise; past a full turn
   * the trace winds outward. It rotates at a steady pace when it animates; still, it shows the
   * terminal arm. Its label sits at the arm's tip.
   */
  | { kind: "turn"; centre?: Pt; r: number; from?: number; to: number }
  /** A small arc marking an angle at `at`, anticlockwise from `from` to `to` degrees. */
  | { kind: "angle"; at: Pt; from: number; to: number }
  /** A right angle's square mark at `at`, between the arms at `from` and `from` + 90 degrees. */
  | { kind: "rightAngle"; at: Pt; from: number }
  /** Text alone, anchored at a point. */
  | { kind: "label"; at: Pt }
  /** Shaded overlap of the shapes. */
  | { kind: "region"; within: Shape[] }
  /**
   * A rectangle centred at `at`, `w` by `h` plane units, with its label written inside on one line:
   * a flowchart step, a timeline band, a pyramid tier.
   */
  | { kind: "box"; at: Pt; w: number; h: number }
  /** A filled shape through `points`, closed back to the first: a map region, an outline. Its label sits at its middle. `solid` fills it fully (a wedge bond). */
  | { kind: "area"; points: Pt[]; solid?: boolean }
  /**
   * A picture (a textbook figure) filling the rectangle whose top-left corner is `at`, `w` wide and `h` tall.
   * `src` is a file under public/figures/. Drawn under every other element; the figure's `credit` names its source.
   */
  | { kind: "image"; src: string; at: Pt; w: number; h: number }
);

/** Where a figure's picture comes from, printed under it. `from` lets every picture of one kind be found (or switched off) at once. */
export type FigureCredit = { text: string; from: "textbook" | "library" };

/** A figure on the Argand plane or the xy-plane, drawn with axes. Equal scale on both axes, except in a chart. */
export type Figure = {
  /** Read by screen readers in place of the picture: what it shows, in words. */
  alt: string;
  /**
   * "argand" (default): Re and Im, imaginary ticks. "xy": x and y, plain numbers.
   * "none": no axes or grid (Venn diagrams).
   */
  axes?: "argand" | "xy" | "none";
  /** The visible window: real parts from x[0] to x[1], imaginary parts from y[0] to y[1]. */
  view: { x: [number, number]; y: [number, number] };
  /**
   * A data chart (histogram, frequency polygon): x and y scale separately to a 400 × 240
   * plot, and both axes run along its bottom and left edges, numbered every `x` and `y`
   * units from the view's start. Round shapes don't belong in a chart (they would stretch).
   */
  chart?: { x: number; y: number; xTitle?: string; yTitle?: string };
  /** Required when an element is a picture: "Balbharati Std XII Biology, Fig. 8.18". */
  credit?: FigureCredit;
  elements: FigureElement[];
};

/** Shown after the learner answers. Steps are inline text, like worked-example steps. */
export type Solution = {
  steps: string[];
  /** Elements may carry `step` to appear alongside that step. */
  figure?: Figure;
};

export type Item = {
  id: string; // "C06-Q1"
  source: ItemSource;
  stem: string;
  /** Shown with the stem, whole (no steps): "the shaded region is ...". */
  figure?: Figure;
  options: Option[];
  verify: ItemVerify;
  /** AUTHORING.md item 9. */
  solution: Solution;
};

/**
 * A formal slide: text whose bold lead-in titles it, with a figure that plays through like the
 * idea slide's; or a title and points revealed one per click, figure step n with point n
 * (AUTHORING.md 20).
 */
export type FormalSection = { body: string; figure?: Figure } | { title: string; points: string[]; figure?: Figure };

export type WorkedExample = {
  prompt: string;
  steps: string[];
  answer: string;
  /** Element `step`s match the worked steps (1-based). */
  figure?: Figure;
};

export type Concept = {
  id: ConceptId;
  status: "draft" | "approved";
  hook: { prompt: string; reveal: string };
  explanation: {
    /** The idea slide: text, or points revealed one per click (AUTHORING.md 20). */
    intuition: string | string[];
    /**
     * One slide per section. Text is split at blank lines (older concepts); sections are
     * one slide each and may carry a figure (AUTHORING.md 17). A section's bold lead-in
     * ("**Directed angle.** ...") titles its slide.
     */
    formal: string | FormalSection[];
    worked: WorkedExample;
    /** Shown on the idea slide; required for `visual` concepts. */
    figure?: Figure;
    /** Spec for an interactive (draggable) visual; not built yet. */
    visualSpec: string;
  };
  misconceptions: Misconception[];
  items: Item[];
  /** Notes for the learning engine (e.g. undetectable misconceptions). */
  engineNotes?: string[];
};

/** A lesson language besides English (PLAN.md "Hindi and Marathi lessons"). */
export type Lang = "hi" | "mr";

/**
 * A concept's text in Hindi or Marathi: the English concept's text fields in the same shape,
 * with the same maths (AUTHORING.md, Translations). Figures, stems and options stay English.
 */
export type ConceptTranslation = {
  id: ConceptId;
  lang: Lang;
  status: "draft" | "approved";
  /** `textFingerprint` of the English concept it translates; the check prints the current one. */
  source: string;
  hook: { prompt: string; reveal: string };
  intuition: string | string[];
  /** The English formal text section by section; figures stay with the English. */
  formal: string | ({ body: string } | { title: string; points: string[] })[];
  worked: { prompt: string; steps: string[]; answer: string };
  /** One per misconception, by id. */
  remediation: Record<MisconceptionId, string>;
  /** Each item's solution steps, by item id. */
  solutions: Record<string, string[]>;
};

/** The two audiences. Each has its own concept pool; a student stays in one. */
export type GroupId = "school" | "graduate";

export type SubjectId = "maths" | "physics" | "chemistry" | "biology" | "polity" | "economics" | "history" | "geography" | "english" | "computer-science";

export type Standard = 9 | 10 | 11 | 12;

export type Chapter = {
  slug: string;
  title: string;
  /** The pool this chapter's concepts belong to; courses of other groups can't use it. */
  group: GroupId;
  subject: SubjectId;
  /** The school year it's taught in (9th to 12th); course pages group chapters by it. */
  standard?: Standard;
  graph: GraphNode[];
  /** Fully authored concepts; every graph node gets one eventually. */
  concepts: Concept[];
  /** Terms a translation keeps in English (Latin script) wherever the English text uses them. */
  glossary?: string[];
  translations?: ConceptTranslation[];
};
