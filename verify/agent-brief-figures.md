<!-- Figure backfill (PLAN.md "Figures in the text subjects: backfill"). Agents get this file's path; scratch paths are
     the lead session's scratchpad (<scratch> below). Three parts: drafting, the text-subject addendum, checking. -->

# Figure backfill: brief for a chapter's figures

You add figures to every concept of ONE chapter of Concept Ladder (repo `C:\Users\vilas\Downloads\ConceptLadder`).
The lessons were written without pictures; the owner wants visualisation to be a major part of every lesson.
**Keep tool output small** (use `| tail`, `| head`, `grep -c`; never print a whole concept file twice).

## What you change, and what you never change
- Add `figure:` to the idea slide (`explanation.figure`), to each formal section (`{ title, points, figure }`) where a
  picture teaches, and to the worked example (`worked.figure`) where it helps. Aim: every concept gets an idea-slide
  figure and most formal slides get one. A slide whose point a picture cannot teach (a list of dates, a definition of a
  word) may stay without: say so in your report.
- **Never change** any text (hook, points, worked steps, answer), any item, option, misconception, id, `status`, the
  graph or `index.ts`. Only add figures (and the imports they need). Never touch git or the database.
- Files you may write: the chapter's concept files, `src/content/chapters/<chapter>/figures.ts` (shared drawings for
  this chapter only), `public/figures/<chapter>/*.webp`, and your scratch folder
  `C:\Users\vilas\AppData\Local\Temp\claude\s\738473601221\scratchpad\fig\<chapter>\`. Nothing else (not
  `src/figures/*`, not another chapter).

## Where a figure comes from (owner, 2026-12-24; `src/content/AUTHORING.md` rule 30: read it)
- **Draw it yourself** when the engine draws it well: flowcharts of a few boxes, cycles, comparison tables, pyramids,
  pedigrees and crosses (Punnett squares), data charts, timelines, maps, simple schematics.
- **Crop the textbook's figure** for complex pictures: anatomy, organ and cell structure, tissue and leaf sections,
  flowers and embryos, life cycles drawn as pictures, pathways with many labelled compounds. Owner: "use books one
  until a better AI model comes which can handle such complex images." Students draw and label these in the exam.

## The books
- **Std XII** (Balbharati Biology): one PDF per chapter in
  `C:\Vilas\LWS_Pune\NDA_Subjects_Content\Subjects\State-Board\04. 12th\Biology\NN_*.pdf`.
- **Std XI** (Balbharati Biology): `C:\Vilas\LWS_Pune\NDA_Subjects_Content\Subjects\State-Board\03. 11th\Bio\SB_11th_Bio.pdf`.
  **PDF page = book page + 10** (book page 1 is PDF page 11; checked 2026-12-25). Book pages: living-world 1-5,
  systematics 6-18, kingdom-plantae 19-28, kingdom-animalia 29-43, cell-structure 44-58, biomolecules-bio 59-75,
  cell-division 76-84, plant-tissues 85-96, morphology-flowering-plants 97-115, animal-tissue 116-126,
  cockroach 127-137, photosynthesis 138-150, respiration-energy-transfer 151-160, human-nutrition 161-173,
  excretion-osmoregulation 174-192, skeleton-movement 193-214. Check the chapter's first page before relying on it.

## Textbook pictures
1. Look at the book's pages: render a page to PNG in your scratch folder and Read it:
   `python -c "import fitz,sys; d=fitz.open(sys.argv[1]); d[int(sys.argv[2])-1].get_pixmap(matrix=fitz.Matrix(1.3,1.3)).save(sys.argv[3])" "<pdf>" <page> "<scratch>\p<page>.png"`
   (`<page>` counts from 1 as a PDF viewer does). Read only the pages you need.
2. Crop: `python scripts/crop-figure.py "<pdf>" <page> <x0> <y0> <x1> <y1> public/figures/<chapter>/<name>.webp [blank=x0,y0,x1,y1 ...]`
   with the box in page FRACTIONS (0 to 1, origin top left). Take the drawing with its own labels, without the
   caption line ("Fig. 8.3 ...") and without body text; a `blank=` box paints over text that pokes in. It prints the
   ratio (w/h) and each book label's centre and size in figure coordinates. Read the .webp to check the crop.
   Names: short kebab-case (`nephron.webp`). At most 900 px wide (the script does it).
3. Use it with the helper (example: `src/content/chapters/photosynthesis/concepts/c01-photosynthesis-chloroplast.ts`):
   ```ts
   import { BALBHARATI_XII_BIO, bookFigure, mark } from "../../../../figures/book.ts";
   figure: bookFigure({ src: "/figures/<chapter>/<name>.webp", ratio: 1.531, book: BALBHARATI_XII_BIO,
     fig: "Fig. 8.18", alt: "The textbook's ...", marks: [mark([1.49, 7.37], 1.53, 0.48, 1)] }),
   ```
   `fig` is the book's own figure number. `mark(centre, w, h, step)` boxes one of the book's labels (numbers from
   crop-figure.py's printout) and shows from point `step`: mark the part each point names, with that point's number.
   A figure too small to read at 390 px wide, or whose labels the crop cannot keep, is not used.
4. If the book has no figure for a slide that needs a complex picture, leave that slide without one and say so.

## Your own drawings
- Elements (all with `axes: "none"`, view x 0..10 and y as tall as needed): `box` (`{ kind: "box", at, w, h, label,
  tone?, step? }`: rectangle centred at `at`, its label inside on one line), `vector` (arrow `from`, `to`), `segment`,
  `area` (`points`, filled), `circle`, `ellipse`, `curve`, `arc`, `label` (`{ kind: "label", at, label, labelAt? }`),
  `point`. Use ONLY properties declared in `src/content/types.ts` (a `vector` has no `dashed`); tones: accent, muted,
  good, bad. Examples: `src/content/chapters/photosynthesis/zScheme.ts` (a labelled schematic),
  `src/content/chapters/medieval-india/figures.ts` (maps with `indiaFigure` and `geo()`, timelines with `timeline()`).
- Readable on a 390 px phone: about 12 labels at most; a box label must fit its box (about 8.5 px a character; the
  frame is 400 px wide, so 1 unit of a 10-wide view is 40 px); labels never touch a line or another label.
- Draw with the book's labels and terms, and check every fact against the book (which organ, which order, counts,
  enzyme names). A drawing that stands for a book figure carries every label the book's figure carries.
- `step` n makes an element appear with the slide's point n (idea slide: intuition point n). Give each element the
  step of the point that names it; elements without a step show from the start.
  **Never an empty frame:** something must show from point 1 (a title, the setup, the axes); if the whole figure
  belongs to a later point, leave it without steps rather than showing a blank frame on the earlier points.
- `alt` says only what the figure draws, element by element. Start a textbook picture's alt with "The textbook's".

## Check before you report
1. `node scripts/check-concept.ts <chapter> <concept file>` for every file you changed: 0 problems.
2. Render: `node scripts/figure-sheet.mjs "<scratch>\sheet" <chapter> <slug> [<slug> ...]` (the lead keeps a dev
   server on :3000; slugs are in `src/content/chapters/<chapter>/graph.ts`). It writes `<slug>-light.png` and
   `-dark.png`; Read the light one. Compare each figure with the book's figure label by label, and each own drawing
   for clashes, cut-off labels and empty space. Fix, then render again. Run it at most 3 times in all (each run opens
   a browser; the machine is short of memory and disk). At most 3 runs render at once across all agents: a run may
   wait for a free slot, so give the command a long timeout (10 minutes) and do not start a second one meanwhile.
   A slug that fails prints `FAILED <slug>` and the run goes on; re-render only the failed slugs. If the server on
   :3000 does not answer, never start one yourself: report the unrendered slugs. A light or dark pass that fails
   with "navigation interrupted" (another agent's edit reloaded the server) is not your bug: re-render that slug once;
   a dark sheet that rendered may stand in for a failed light one if you say so in the report.
3. Delete your page renders (`p*.png`) when done, and every `*-dark.png` sheet once you have looked at it (the disk is
   nearly full; owner's machine filled on 2026-12-25): keep only the final light sheets.

## Report (your final message; the lead reads it, so be brief)
- Per concept: each slide and its figure (book Fig. n.m crop, or own drawing: what it shows), and slides left without
  one, with the reason.
- Anything in the book that disagrees with the lesson text (do not change the text; report it).
- The paths of your final light sheets.

---

# Addendum for history, polity and economics chapters

Follow the drafting brief above with these changes:
- **No textbook crops**: there is no book on disk for these subjects. Every figure is your own drawing; facts come
  from the lesson's own text (never add a fact the lesson does not state; a date or number on a figure must be in the
  lesson's text) and from standard knowledge you are sure of.
- **History**: maps of the subcontinent with `indiaFigure(alt, elements, around?)` and `geo(longitude, latitude)` from
  real coordinates you are sure of (never by eye; `around: { lon: [a, b], lat: [c, d] }` zooms in), timelines with
  `timeline(alt, reigns, { ticks })` (tick years at least 40 px apart), flowcharts of causes and results, comparison
  tables of boxes. Copy the patterns in `src/content/chapters/medieval-india/figures.ts` and its concept files (the
  pilot chapter, already done). Read the brief's map lessons in `verify/agent-brief-gat.md` ("Lessons from the first
  geography fact-check"): labels inside the place they name, clear of lines, rivers labelled on their own stretch.
  There is no world map helper: world history uses timelines, flowcharts and tables.
- **Polity**: flowcharts (how a bill becomes law, the amendment procedure, the courts' hierarchy, Centre and State
  organs), comparison tables (Lok Sabha and Rajya Sabha, Fundamental Rights and Directive Principles), the three-tier
  Panchayati Raj. Article numbers only as the lesson gives them.
- **Economics**: flowcharts (planning and its goals, sectors), comparison tables; a data chart only with numbers the
  lesson itself gives.
- Report as in the drafting brief; there is no book comparison, so say for each figure which lesson point it shows.

---

# Figure backfill: check and fix one chapter's new figures

Another agent added figures to one chapter of Concept Ladder (`C:\Users\vilas\Downloads\ConceptLadder`), following
the drafting brief at the top of this file (read it). Its work is committed on branch `figures-backfill`; its notes
(what is unrendered, what it doubted) are in `verify/figure-backfill-notes.md`. You check it independently against the
book and **fix what is wrong in the figures**, then report. **Keep tool output small.**

## What you may change
- Figures only: `src/content/chapters/<chapter>/figures.ts`, the `figure:` entries and their imports in the chapter's
  concept files, and the chapter's crops in `public/figures/<chapter>/`. A new figure for a slide left without one is
  fine when the book has one or a drawing teaches the point.
- **Never** text, items, options, misconceptions, ids, `status`, graph or `index.ts`; never git (read-only
  `git diff` / `git log` only) or the database. Scratch: `C:\Users\vilas\AppData\Local\Temp\claude\s\738473601221\scratchpad\fig\<chapter>-check\`.

## Check
1. **Only figures were added:** `git diff --stat main -- src/content/chapters/<chapter>` shows only insertions; read
   `git diff main -- <file>` in parts if unsure. Text changes are a MUST-FIX you report (do not revert them yourself).
2. **Render first:** `node scripts/figure-sheet.mjs "<your folder>\sheet" <chapter> <slugs...>` (slugs in the
   chapter's `graph.ts`; long timeout, see the render rules above). Read every light sheet.
3. **Each textbook crop:** Read the .webp and the book page it came from. Right figure for the slide, whole, sharp, no
   caption line or body text, `fig` = the book's own number, each `mark` on the label its point names, labels readable
   at 390 px (if not, drop the crop or replace it with an own drawing).
4. **Each own drawing:** every fact against the book (organs, order of steps, counts, names, arrow directions); the
   labels the book's matching figure carries; label clashes, cut-off text, empty frames.
5. **Steps:** an element with step n belongs to point n of its slide (idea slide: intuition points from 1).
6. **Alt:** says only what is drawn.
7. **Fix** every wrong fact, wrong mark, clash, cut-off label and unreadable crop; then render the changed slugs again
   (at most 3 runs in all) and `node scripts/check-concept.ts <chapter> <file>` on EVERY concept file of the chapter, not only the ones
   you edited (a figures.ts change reaches every file that uses that drawing): 0 problems.
8. Delete your page renders; keep the final sheets.

## Report (final message, brief)
- FIXED: each change (slide, what was wrong, what you did).
- LEFT: anything you could not fix or are unsure of, with the exact fix you suggest.
- Slugs whose final state you did not see rendered.
- Anything in the book that disagrees with the lesson text (never change the text).
- The paths of your final light sheets.
