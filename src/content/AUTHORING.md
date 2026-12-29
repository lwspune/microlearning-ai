# Concept authoring rules

Content lives in `src/content/chapters/<chapter>/`: `graph.ts` (the
prerequisite graph) and one file per concept in `concepts/`, typed by
[types.ts](types.ts). TypeScript is the single source of truth.

| Check | Command | What it enforces |
|---|---|---|
| Structure | `npm test` ([validate.ts](validate.ts)) | Graph, IDs, fallbacks, tagging, item counts (rules marked **[S]**) |
| Answers | `npm run content:verify` ([verify/](../../verify/)) | Re-derives keys and distractors with sympy (rules marked **[V]**) |
| Review | `/review` in the app | Wording, tone, rendering (rules marked **[R]**) |

To add a concept: write its file, add its misconception models to
`verify/models/<chapter>.py`, register it in the chapter's `index.ts`, and
run both commands. Students only ever see concepts with `status: "approved"`.

To publish: `npm run content:seed`. It re-runs both checks and writes nothing
if either fails; then it seeds each chapter in one transaction. The database
enforces the structural rules again and refuses to delete any item or concept
a student has used: retire it instead of removing it.

## Graph

- **[S]** Edges are hard prerequisites only. No unknown prerequisites, no cycles.
- **[S]** Edges are transitively reduced. If A needs B and B needs C, A does
  not list C (the chapter test pins this).

## Misconceptions

- **[S]** IDs are `<concept>-M<n>`. Once an ID is in use (by an item, attempt
  data or a live build), it is never renumbered or reused. Close gaps only
  while a draft is still unreviewed.
- **[V]** Each misconception must be a model you can simulate: a function in
  `verify/models/` that turns the item's inputs into the wrong answer. If you
  can't write it as a function, it's a slip, not a misconception, and it
  doesn't get an ID.
- **[S]** A fallback is a concept, an external topic, or none (for a
  convention-only mistake). A concept fallback must be a **prerequisite
  ancestor**; otherwise routing would send the student forward.
- **[S]** Every misconception is tagged on at least one option, so some item
  can detect it.

## Check items

1. **[V]** The key is re-derived independently from the definition, never
   copied from a source key. AI-written and textbook keys are both wrong some
   of the time.
2. **[V]** Every wrong option comes from exactly one tagged misconception. The
   verifier re-runs that misconception's model and must land on the option.
3. **[V]** Each option is produced by exactly one model among the item's
   listed ones: the key, or one tagged misconception. In particular, the key
   must not *also* satisfy a listed misconception's model.
   *Learned 2026-10-13 (C25-Q5):* the original key $-1 - i$ was on the
   correct bisector **and** on the "it's a circle" distractor's circle. A
   student holding the misconception would see two valid options and could be
   credited as correct.
4. **[R]** Note when a misconception can't be detected by an item. If its
   model gives the key for some inputs (e.g. C14-M1 in quadrants I and IV),
   record it in `engineNotes`. The engine must then draw a diagnosing item
   from inputs where the model and the key differ.
5. **[R]** The worked example and the hook must not reuse any check item. The
   student has already seen their answers.
6. **[R]** An option's `text` must show exactly its `value`. The verifier
   checks `value`, not the rendered text.
7. **[S]** At least 5 items per concept, so mastery (3 different questions
   right, misses retried until right) and the review queue never repeat an
   item too soon.
8. **[S]** Exactly one correct option, which carries no misconception, and
   **exactly 4 options** (owner's rule, 2026-10-15). The 3 wrong ones each
   come from a modelled mistake; where no conceptual one fits, a modelled
   slip (fallback `none`) is fine, an unmodelled number is not.

## Solutions and figures

Asked for 2026-10-14: every question teaches through an animated
step-by-step solution, and anything that can be pictured on the Argand plane
is. Figures are data ([types.ts](types.ts) `Figure`), drawn by
[FigureView](../figures/FigureView.tsx).

9. **[S]** Every item has a `solution` of at least 2 non-empty steps. It is
   shown only after the learner answers, so it may state the answer. Steps
   are inline text, one move each, ending at the answer. Never refer to an
   option by its letter: the order is shuffled per learner.
10. **[S]** A concept that can be pictured is marked `visual: true` in the
    graph (points, distances, angles, rotations, loci, regions). A visual
    concept has a figure on the idea slide (`explanation.figure`) and on the
    worked example (`worked.figure`).
11. **[S]** In a visual concept, every `point` and `locus` item has a figure
    in its solution. Value items get one too wherever a picture helps (C10
    adds one to every item).
12. **[S]** Figures are well formed: alt text that says what the picture
    shows in words; a view running low to high on both axes; finite
    coordinates; positive radii; distinct points for lines, segments and
    vectors; regions with at least one shape. Element `step`s stay within the
    worked example's or solution's steps.
13. **[S]** Labels are plain text, not LaTeX. Use Unicode: `−` for minus,
    `²`, `√5`, `|z − (1 + 2i)| = 3`.
14. **[R]** Each step adds what its text talks about (worked: `step` = the
    worked step; idea slide: the order it plays in). Check the "After step n"
    frames on `/review`.
15. **[R]** Keep labels off the axis numbers: label a segment lying on the
    real axis above it (`labelAt: "n"`), and a centre on an axis to the side
    (`"nw"`). Labels are kept inside the frame automatically, but check
    collisions on `/review` in light and dark mode.
16. **[S]** A question may show a figure with its stem (`item.figure`, e.g.
    "the shaded region is ..."). It is shown whole, so its elements carry no
    `step`, and it must not give the answer away (a solution figure may).
21. **[R]** Mark geometry the way the book does, with the built-in marks:
    `rightAngle` (at the vertex, `from` = one arm's direction; the other arm
    is 90° anticlockwise) for every right angle, and `ticks: 1 | 2 | 3` on
    segments the figure shows equal (the same count on each equal side).
    Never draw a right angle by hand with a `curve`: its size would change
    with the view. (Added 2026-10-21 for Std IX and X geometry.)
22. **[S]** Draw a histogram, frequency polygon or other data graph as a
    **chart**: `chart: { x, y, xTitle, yTitle }` with `axes: "xy"`. Its x and y
    scales differ (frequencies stay tall), its axes run along the bottom and
    left edges numbered every `x` and `y` units from the view's start, so a
    view may start at the first class (30, not 0). Never draw your own axes
    with `axes: "none"`, and keep round shapes out of a chart (the validator
    refuses them). A pie diagram is not a chart: `axes: "none"` and sectors.
30. **[S]** Text subjects are taught with pictures too (owner, 2026-12-24:
    "visualization should have been the major component"). **Where a figure
    comes from** depends on the figure (owner, 2026-12-24):
    - **Draw it ourselves** when the engine draws it well: timelines, maps,
      flowcharts of a few boxes, comparison tables, data charts, and simple
      schematics like the Z-scheme. This keeps copyright risk low.
    - **Use the textbook's figure** (a free public image, public domain or CC
      BY with credit, if one is as good) for complex figures: anatomy, cell
      and organelle structure, leaf and tissue sections, and pathways with
      many labelled compounds (the Calvin cycle, photorespiration, the C4
      pathway). Owner, after a redrawn Photosynthesis pilot came out thinner
      than the book: "use books one until a better AI model comes which can
      handle such complex images." The redrawn version is kept in git
      (`e3cc7ac`) for when that day comes.

    Three elements, all with `axes: "none"`:
    - **Textbook pictures.** `{ kind: "image", src, at, w, h }` draws a
      figure cropped off the book (`python scripts/crop-figure.py <pdf>
      <page> <x0> <y0> <x1> <y1> public/figures/<chapter>/<name>.webp`,
      the box in page fractions). Give the view the picture's aspect ratio
      (the script prints w/h): `view: { x: [0, 10], y: [0, 10 / ratio] }`,
      `at: [0, 10 / ratio]`, `w: 10`. A figure with a picture needs
      `credit: { text: "Balbharati Std XII Biology, Fig. 8.18", from:
      "textbook" }` (or `from: "library"` for a public image), printed under
      it. Use it whole, with its own labels; add `box` or `point` elements on
      top, with steps, to point at the part a slide talks about. Draw with the
      book's labels and terms even when the drawing is ours.
    - **Check a drawing against the book's figure before it ships** (owner,
      2026-12-24, after the Photosynthesis pilot shipped drawings thinner than
      the book's). Students draw and label these figures in the exam, so a
      drawing carries every label the book's figure carries, and each fact
      (which organelle a step happens in, the molecule counts, the enzyme
      names) matches it. Render the book's figure (`crop-figure.py`, into the
      scratchpad), screenshot ours, put them side by side, and go label by
      label: missing labels and wrong facts get fixed before the concept is
      approved. Show the side-by-side sheet to the owner with the chapter.
    - **Boxes.** `{ kind: "box", at, w, h, label }` is a rectangle centred at
      `at` with its label inside on one line: flowchart steps (joined by
      `vector`s), timeline bands, pyramid tiers, comparison columns. The
      validator refuses a label wider than its box (8.5 px a character, the
      frame is 400 px wide).
    - **Areas and maps.** `{ kind: "area", points }` fills a closed shape.
      For a map, `indiaFigure(alt, elements, around?)`
      ([figures/maps/india.ts](../figures/maps/india.ts)) gives India's
      official outline (Natural Earth, India viewpoint) under your elements;
      place each site with `geo(longitude, latitude)` from its real
      coordinates, never by eye. `around: { lon: [a, b], lat: [c, d] }`
      zooms in.
    - **Helpers.** `bookFigure({ src, ratio, book, fig, alt, marks })` and
      `mark(at, w, h, step)` ([figures/book.ts](../figures/book.ts)) write a
      textbook figure and box its labels: crop-figure.py prints each book
      label's centre and size, so a mark sits exactly on it (a `blank=` box
      paints over a line of body text that pokes into the crop).
      `timeline(alt, reigns, { ticks })`
      ([figures/timeline.ts](../figures/timeline.ts)) draws reigns or
      dynasties as bars to scale, one row per name; keep tick years at least
      40 px apart. A textbook figure too small to read on a screen is
      redrawn with boxes and arrows after the book's figure (Photosynthesis
      `zScheme.ts`). Give every mark, place and bar the step of the point
      that names it, and check the slides on `/review/<chapter>/<concept>/slides`.
    - **Chemistry drawings** ([figures/molecule.ts](../figures/molecule.ts),
      2026-12-29): `atom`, `bond` (order 1 to 3), `lonePair`, `electron`,
      `wedge`, `hash`, `lobe`, `pOrbital`, `sphere` and `dipole`, on a view 10
      wide; list bonds and lobes before atoms. Example:
      `chapters/chemical-bonding/figures.ts`. On a phone the worked example
      shows its answer above the figure: keep that figure about 5 units tall
      (6 at most, under a short question) so it is not cut off.
    - **Everyday pieces** ([figures/draw.ts](../figures/draw.ts)): `fig`, boxes in a `flow`, `bars`, `table`, `plot`.
      Organic molecules and reactions ([figures/organic.ts](../figures/organic.ts)): `mol("CH₃-CO-OH")`, `rxn`, `benzene`,
      `tetra`. Every carbon drawn with its bonds shows four; resonance takes one two-headed arrow, equilibrium two arrows;
      a hydrogen bond ends on the atom with the lone pair.
    (Added 2026-10-21: equal scales had flattened Std X charts and hidden their
    numbers.)

31. **[R]** **Which book is right depends on the exam** (owner, 2026-12-25:
    "book wins for that exam"; "mh board book is for mh board and cet only.
    ncert is for neet and cbse and nda"). Pool chapters are shared, so one
    lesson serves every course. Where the MH Board (Balbharati) book and the
    lesson differ: follow the book when NCERT agrees or is silent; when the
    book and NCERT disagree, write both with `byBook(mh, ncert)` (from
    `rawText.ts`), even when one of them is a misprint (Brown's nucleus:
    `${byBook("1881", "1831")}`). Each course names its book (`book` in
    `courses.ts`): MH Board and MHT-CET students see the MH Board book's
    version, CBSE, JEE Main, NEET and NDA students NCERT's, and a student who
    came from no course sees both, labelled. A point only one book makes is
    `byBook(point, "")`: the other book's students don't see it. Write the
    marker so the no-course text reads well: "nucleus, in 1831 (NCERT; MH
    Board book: 1881)." Never inside brackets (the validator refuses it).
    Markers go in
    lesson text, solutions and remediation only, never in a stem, an option or
    a figure label (the validator refuses them): a question must have one
    answer for every course, so don't ask about a fact the books dispute.
    Where the book contradicts itself (text against its own figure), keep the
    version its text gives.

## Lesson slides

Asked for 2026-10-15 after the owner's review of Angle C01: terms used before
they were defined, text-only "Precisely" slides, no plane where quadrants were
discussed, arms that jumped instead of turning.

17. **[S]** A new visual concept (`status: "draft"`) writes `formal` as
    sections, one slide each, every one with a figure that shows what its
    text says. Every section, in any concept, starts with a bold lead-in of
    up to six words ending in a full stop or colon (`**Directed angle.**`):
    it becomes the slide's title. (Older concepts keep `formal` as text,
    split at blank lines; see the PLAN.md backfill ledger.)
18. **[R]** Define every term the first time a learner meets it, in plain
    words, before using it: "a **ray** is a half-line ...", "**clockwise**,
    the way a clock's hands go". The idea slide defines the everyday words;
    each formal slide defines its own term in its first sentence. Don't
    repeat the idea slide on the formal slides.
19. **[R]** Anything that turns, turns: use a `turn` element (it rotates at
    90° a second and traces the angle) for angles on the idea, formal and
    worked slides. Mark the initial arm (a `good` segment, labelled) and
    label the terminal arm. Keep solution figures quick (arcs, no `turn`):
    learners open them to check an answer, not to watch.
20. **[S]** Write the idea slide and formal slides as **points**, not
    paragraphs (owner, 2026-10-15: a bulky paragraph overloads). `intuition`
    is a list of points; a formal section is `{ title, points, figure }`.
    Each point is one short sentence (at most 25 words outside its maths,
    aim for under 20), inline only (no `$$`, no line breaks); at most 6
    points a slide; a title of up to 6 words. Points appear one per click,
    and figure step n appears with point n: give each point the figure
    elements it talks about, and a point that needs no new picture no step.
    **[R]** One idea per point; define a term in the point that first uses it.
    The validator requires points in every draft concept; published concepts
    keep their text until reworked (PLAN.md backfill ledger 5). The concept
    briefs (`verify/agent-brief*.md`) and `build_concepts.py` produce points.

## Translations (Hindi and Marathi)

PLAN.md "Hindi and Marathi lessons". A concept may have a Hindi (`hi`) and a
Marathi (`mr`) translation in `translations/<lang>/cNN.ts`, registered in
the chapter's `translations/index.ts`. It carries only the English concept's
text: hook, intuition, formal, worked example, each misconception's
remediation and each item's solution steps. Figures, stems and options stay
English. Start from `node scripts/translation-skeleton.ts <chapter> <id>`:
it prints the English text in the translation's shape, with its `source`.

23. **[S]** The same shape as the English: the same points, sections, worked
    steps, misconceptions and solution steps, and a bold lead-in wherever the
    English has one (it titles the slide).
24. **[S]** The same maths: every `$…$` of an English string appears in its
    translation, unchanged; word order may move it, nothing may add to it.
    Copy maths, never retype it, and edit with the Edit tool, not a shell
    (a shell turns `\f` of `\frac` into a control character).
25. **[S]** Written in Devanagari, in both languages: any string with English
    words gets Devanagari words (a danda alone doesn't count). A string that
    is only maths stays as it is. Hindi ends sentences with `।`, Marathi
    with `.`.
26. **[S]** The chapter's `glossary` (its `index.ts`) lists the book's terms.
    Wherever the English string uses one, the translation keeps it in
    English letters. Gloss it in brackets where the English defines it:
    `**terminal arm** (अंतिम भुजा)`. A term-only title gets a gloss too.
    Leave words that are also everyday words ("minute", "second") out of the
    glossary.
27. **[S]** `source` is the English text's fingerprint. When the English
    changes, an approved translation fails the check (the message prints the
    new `source`) until it is updated; set it back to `draft` to let the
    concept fall back to English meanwhile.
28. **[R]** Write as a teacher talks in class: plain Hindi or Marathi for the
    sentence, the book's maths words in English (angle, radius, arc,
    quadrant). Hindi uses the polite imperative (`जोड़िए`), Marathi the
    plain one (`जोडा`). Digits stay 0–9.
29. **[R]** Check every translated concept on
    `/review/<chapter>/<concept>/slides?lang=hi` (and `mr`), and run
    `node scripts/overflow-probe.mjs <chapter> --lang=hi <slug>...`.
