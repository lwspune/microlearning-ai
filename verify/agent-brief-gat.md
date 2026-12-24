# Addendum: NDA General Ability concepts (PLAN.md "NDA General Ability and Computer Science")

Read [agent-brief-concept.md](agent-brief-concept.md) first and follow it; this file changes only what differs for
NDA's General Ability Test subjects (Polity and Economics in wave 1; History, Geography and English later). Where the two
disagree, this file wins. Sections 2–4 of [agent-brief-biology.md](agent-brief-biology.md) ("Turning biology questions
into one-answer MCQs", the lessons) apply too: these are fact concepts, built the same way.

## Who you write for
A student preparing for UPSC NDA & NA (Class 11–12 age), English medium. Plain words; define every term the first time
("a **writ** is a court order that…"). Use the Constitution's own names: "Article 32", "Part IV", "the Seventh
Schedule", "Lok Sabha", "Rajya Sabha", "Directive Principles of State Policy".

## Sources: the chapter's pack
`<scratch>/gat/packs/<pyqvault-chapter-slug>.md` holds every PYQ Vault NDA question of that chapter, by subtopic: year
(or `practice`), the id's first 8 characters, the stem, the options with PYQ Vault's key starred, and its solution.
- Cite a row as `source='{ kind: "pyqvault-practice", ref: "nda/<pyqvault-chapter-slug>/<year month | practice> <id8>" }'`,
  copying the year/month and id from the row's `###` line (e.g. `nda/indian-economy/2019 Sep 1a2b3c4d`). Your own items
  use `source='{ kind: "authored" }'`.
- **Re-derive every key.** PYQ Vault's keys and solutions are sometimes wrong. Where you disagree, use the right answer and
  list the row (ref, its key, the right key, one line why) under "Errata" in your reply.
- The NCERT books (Class 11 Indian Constitution at Work and Political Theory, Class 12 Contemporary World Politics,
  Class 11 Indian Economic Development) and the Constitution's text are the authority. Teach what they say.

## Facts that date: leave them out
NDA papers ask some facts that change: office holders, "the longest-serving", "recently", current schemes, rankings, the
number of states or seats today, FDI caps. **Never make one the key of an item, a hook or a slide fact.** Teach the rule
behind it instead (who appoints the Governor, how seats are shared by population), or a fact fixed in history (the 1954
Panchsheel agreement, the Planning Commission in 1950). If a figure is fixed by the Constitution (12 nominated Rajya Sabha
members, a tenth as quorum, 50 members to admit a no-confidence motion), it may be taught. Article numbers only where you
are certain; one wrong article number teaches a falsehood to every student.

## Turning polity and economics questions into one-answer MCQs
- **Who / which body / which article:** the key is the right one; the wrong options are its classic confusions (Article 32
  vs 226, Lok Sabha vs Rajya Sabha, President vs Prime Minister, 42nd vs 44th Amendment, constitutional vs statutory
  body, Second vs Third Plan). Each wrong option is a stated misconception, never a random wrong fact.
- **"Consider the following statements… which is/are correct":** keep the PYQ format. Options are combinations
  (`1_only`, `2_only`, `both`, `neither`); each wrong combination comes from a misconception about one statement. Write
  the statements inline in the stem, `(1) …; (2) ….`, as other concepts do; at most 3 statements.
- **Match lists:** at most 4 pairs. Spread the keys so a student can't pick the answer from which values repeat across the
  options (C11 of Control and Coordination was caught by this; agent-brief-biology.md has the rule).
- **Order / chronology:** the key is the right order; the wrong options are the orders a stated mix-up gives.
- Named answers are plain identifiers (`article_32`, `rajya_sabha`, `both_houses_separately`). Give every option `text=`.

## Notation and figures
No maths. Polity, economics and history have no figures (`visual` still gets its one sentence); geography has them, see "Geography (wave 3)". Years as plain numbers; article
numbers as "Article 352"; amendments as "the 42nd Amendment (1976)". A short timeline or comparison may be a
`$$\begin{array}{l|l} ... \end{array}$$` table: at most 2 columns of short text, at most 6 rows.

## Lessons carried over
- Models: `verify/models/<pkg>/cNN.py` with `mixed_models("CNN", TABLE, n)` from the package's `_mix.py` (already in
  place). See `verify/models/human_health_diseases/c10.py` for the shape.
- Hooks are facts too, and every draft gets an independent fact-check before it is approved. Keep `status: "draft"`.
- "Only" and "all" are usually false: check every absolute word in a slide or an option.
- The key must not give itself away: not the longest option, not the one that contains the others, not the value that
  repeats most across the options.

## Lessons from the first fact-checks (2026-12-24)
- **Absolutes with constitutional exceptions:** "officials and citizens answer to the same courts" (Article 361 shields
  the President and Governors), "the President never sits in either House" (the President addresses them, Articles
  86–87; the fact is that the President is not a member, Article 59). Say what the Constitution says, with its exception.
- **"In all", "finished", "every":** the Assembly "finished its work" on 26 November 1949 but met again on 24 January
  1950 and sat as the provisional Parliament until 1952. Scope every such claim ("finished framing the Constitution").
- **A list under one heading is not one rule:** "Articles 25 to 28: every person may freely profess…" is Article 25
  alone. Name the article each line belongs to.
- **Near-duplicate pairs and the one hedged option:** when two options differ in one phrase and the rest are absolutes
  ("every", "all", "can"), the key stands out. Give every option the same shape and hedge a wrong one too.

## History (wave 2)
- **Authority:** NCERT Class 12 "Themes in Indian History" Parts I–III and Class 11 "Themes in World History", then
  Class 6–8 "Our Pasts" and Class 9–10 "India and the Contemporary World". Spell names as NCERT does (Rammohun Roy,
  Faxian, Xuanzang, Brihadeshvara, Ibn Battuta). BCE/CE, as NCERT writes them.
- **Dates:** teach a date only where the books agree (1526, 1757, 1857, 1885, 1905, 1919, 1942). Where historians
  differ (the Buddha's life, early dynasties), write "c." or teach the century, and never make a disputed date the key.
- **Chronology items:** at most 4 events; the key is the right order, and each wrong order swaps the pair a stated
  mix-up confuses (Non-Cooperation before Civil Disobedience, Simon Commission before Lahore 1929). Put the years in
  the solution, not the stem.
- **Who founded / wrote / led:** wrong options are contemporaries from the same movement or age (Gokhale for Tilak,
  Abul Fazl for Badauni), never names from another era a student can rule out by period alone.
- **Leave out:** "the first" and "the youngest" claims the books don't make, quotation-identification unless the quote
  and its speaker are in NCERT or beyond dispute, and trivia such as a jail's or a newspaper's founding year unless the
  pack asks it in several papers.
- **"Founded" vs "led" vs "revived":** say which (Rammohun Roy founded the Brahmo Sabha; Debendranath Tagore led the
  Brahmo Samaj later; Dayananda founded the Arya Samaj). Mixing these is the most common slip in history keys.
- **Chronology counting cue (first history fact-check, 2026-12-24):** take the most common number in each position
  across the four options; if those spell the key, a student can find it without knowing a date. Change one wrong
  order so the positional majority spells a distractor (or nothing). Check this before finishing every order item.
- **Hedge what the books hedge:** a "standard ratio", not "one ratio"; "had once been slaves", not "began life as
  slaves" (Iltutmish and Balban were born free and enslaved later). A key that is the one hedged, longest option among
  absolutes gives itself away: trim it to the others' length.
- **Statement items, balanced (caught in four history drafts):** in "which statements are correct", every statement must
  appear in the same number of options (with three statements: "1 and 2", "2 and 3", "1 and 3", "1, 2 and 3", each
  statement three times). If one statement shows up less often, counting gives the key.
- **The odd one out:** if every wrong option shares a word or frame ("…alone", "from the very start", "only under…")
  and the key doesn't, the key stands out. Vary the wrong options' wording, or give the key the shared frame too.
- **Not the all-inclusive key (later history fact-checks, 2026-12-24):** "1, 2 and 3" or "both" as the key is the option
  that contains the others. Make one statement false (a real misconception) so the key is a two-statement option, and
  keep each statement in three options.
- **No opposite pair:** two options that say opposite things ("women fought in his group" / "his group kept women out";
  "cut from one rock" / "built of blocks") leave only two candidates. Change one of them to another misconception.
- **No word shared only by the key and one distractor:** a name or word in just those two ("Mathura", "Nizamuddin",
  "Luther", "Chauri Chaura") narrows the choice to two. Put it in a third option or take it out of the key. The same
  goes for a format only the key has (the only full date, the only month).
- **Spread the keys:** across a concept's six items the correct letter should not sit on one or two letters (C, D, C,
  C, C, D). Reorder options; texts, tags and values stay the same.
- **The tag's text must cover the option:** if a wrong option's mistake isn't in its misconception's `mistake` text,
  widen the text or change the option.

## Geography (wave 3)
- **Authority:** NCERT Class 11 "Fundamentals of Physical Geography" and "India: Physical Environment", Class 12
  "Fundamentals of Human Geography" and "India: People and Economy", then Class 6–10 geography; Balbharati Std XI and
  XII Geography where they agree. Spell places as NCERT does (Kaveri, Mahanadi, Chilika, Kanchenjunga).
- **Numbers:** the books round differently (the troposphere's height, peak heights, river lengths, rainfall). Teach the
  book's round value with "about", or a range; never make a number the key where standard sources differ. Prefer
  comparisons nobody disputes (the Ganga basin is India's largest; the Nile is the longest river).
- **Facts that date, leave them out:** production rankings by year ("the largest producer of X" changes), the busiest
  port, counts of national parks or Ramsar sites, schemes and corridors still being built, population figures without a
  census year. A census figure with its year (Census 2011) is fixed and may be taught.
- **Directions and positions:** every "flows west", "lies north of", "crosses" in a slide, key or distractor is checked
  against a map or the coordinates, never from memory.
- **Distractors:** places of the same kind and region (another east-flowing river, another Himalayan pass, another
  strait), each tied to a stated misconception (Narmada flows west in a rift valley, not east to a delta).
- **Figures: geography is taught with pictures.** Give most formal sections a figure where a picture teaches, and the
  idea slide one if it helps. Put each figure as a `const` in your concept file. Use the book's labels and terms.
  - **Draw it yourself** (AUTHORING.md rule 30) when it is a map, a timeline, a flowchart, a layered or banded schematic
    (the Earth's layers, the atmosphere's layers, pressure belts, a soil profile), a simple geometry (Sun, Moon and
    Earth for tides; the tilted Earth in four orbit positions) or a data chart. India maps:
    `indiaFigure(alt, elements, around?)` and `geo(longitude, latitude)` from
    `../../../../figures/maps/india.ts`; **look up every place's real coordinates, never estimate them**. Rivers:
    `...river("Godavari")` from the same file draws a river's real course (30 rivers under NCERT names: `RIVERS`
    lists them); never draw a river by hand. Timelines:
    `timeline()` from `../../../../figures/timeline.ts`. Shapes: `box`, `area`, `vector`, `segment`, `circle`,
    `ellipse`, `label`. Examples: `src/content/chapters/medieval-india/figures.ts` (maps, timelines) and
    `src/content/chapters/photosynthesis/zScheme.ts` (a labelled schematic). Keep labels short and at most about 12 to a
    figure: it must read on a 390 px phone. An element's `step` n makes it appear with the slide's point n.
  - **Ask for the book's figure** for complex pictures: landforms of rivers, groundwater, glaciers, wind and waves,
    volcanic intrusions, cross sections, cloud types. Don't draw these. Leave that section without a figure and add to
    your reply: `FIGURE REQUEST: <concept> "<slide title>": <book> Fig. <n> (page <p>): what it shows, the labels the
    slide's points name`. The lead crops it from the book (Balbharati Std XI/XII Geography PDFs are on disk) and adds it.
  - You can't see your figures rendered: the lead renders every figure and checks it label by label against the book's
    figure before approval. Run `check-concept`: it refuses a box label wider than its box.
- **Lessons from the first geography fact-check (2026-12-24):**
  - A state or country label must sit inside the place it names. Three state labels on the Tropic map had been put
    in the sea or in Bangladesh or Myanmar to clear space. Where a state is too small for its name (Tripura, Mizoram,
    Sikkim, Goa), use `place()`: a point inside the state, with its label beside it.
  - Labels on a line (the Tropic, a meridian) go clear of it. A name label sits about 10 px above its point, and its
    text is about 8.5 px per character wide: work out each label's box and keep the boxes apart.
  - Read a book's number for what it measures. NCERT's "about 5 g/cm³ at the mantle–core boundary" is the mantle's
    side; the core's top is about 10 g/cm³.
  - A figure that comes out crude at its zoom (a strait drawn from a coarse coastline, a neighbour's coast missing)
    teaches the wrong shape. Leave that slide without a figure.
  - A label set to `"e"` or `"w"` is centred on its point's latitude; `"n"` puts the text about 15 px above the point
    and `"s"` about 13 px below. In a narrow strip (the Assam Himalaya between the Tsangpo and the Brahmaputra), anchor
    the label at one end and set it beside, so the text stays inside the strip.
  - A note that has no room inside its place (a width across Kashmir, the name of a strip narrower than its text)
    comes off the map: the slide's text carries it. A note floated into a neighbouring country is a slip.
  - A river label goes on that river's stretch that the slide talks about (the Satluj at Rampur, not in Tibet).
  - Anchor a river label ON the river, at a point you have looked up (a town on its bank), then set it `"n"` or `"s"`:
    an anchor a degree off puts the text on the next river (a "Krishna" over the Tungabhadra, a "Yamuna" over the
    Ganga). Every river you draw and the slide names gets a label.
- **A figure's alt says only what it draws:** read the alt against the render, element by element. Two fact-checks
  found an alt naming clouds that were never drawn and a slump top "tilting back" that still sloped downhill.
- **A definition must fit the lesson's own examples:** "a warm current flows polewards" is broken by the westward
  equatorial currents the same lesson names. Define by the essential property and say "usually" for the rest.
- **Match questions:** list the descriptions out of step with the items, so that the key is not (i) a, (ii) b,
  (iii) c, (iv) d. Keep each letter's count balanced in each position across the options.
- **A typical figure must hold at the lesson's own extremes:** "the rainy season lasts 100 to 120 days at a place"
  failed at Jaisalmer, which the same slide set reaches last; "no cyclones form within 5° of the equator" failed at
  Typhoon Vamei (1.5° N). Give the range for the whole, then the exception, or say "almost never".
- **Rectangles in a chart (`axes` set):** a `box` there scales its height on the x scale and draws as a thin pill;
  draw chart rectangles as `area` elements with four corner points.

## English (wave 4)
- **Authority:** standard written British English as Indian exams teach it: Wren and Martin's "High School English
  Grammar and Composition", the Oxford and Cambridge learner's grammars and dictionaries. The institute's class notes
  (`C:\Vilas\LWS_Pune\NDA_Subjects_Content\Subjects\English\Akash\`: "100 English Rules", articles, confusing words,
  idioms, tenses) show what NDA students are taught; use them for coverage, and check every rule in them against the
  grammars before teaching it. British spelling (colour, realise, programme).
- **Teach a rule, then the exceptions the papers ask.** A grammar point is a rule with its common exceptions ("each takes
  a singular verb; but in *they each have*, *each* follows a plural subject"). No rule is "always" unless the grammars
  say so.
- **Usage that varies is never the key.** Where British and American English differ, or careful writers disagree (*different
  from / to / than*, a collective noun with a plural verb, *in / on the weekend*, split infinitives, *who* for *whom* in
  speech, the serial comma), don't build an item on it. Teach the form every grammar accepts and mention the variation in
  one point if the papers ask it. Where a PYQ row's key rests on such a variant, list it under "Errata" as doubtful.
- **One defensible answer.** English items fail when two options can both be argued. For each wrong option, name the rule
  it breaks or the sense it misses; if you can't, the option is not wrong enough: replace it. "No error" / "No
  improvement" is the key only when the sentence is fully correct; check it word by word.
- **Distractors come from Indian-English habits and stated mix-ups**, each a misconception: *discuss about*, *return back*,
  *cope up with*, *one of my friend*, *since two years*, *I am knowing*, *each of the boys have*, *he is senior than me*,
  *the Ganges* vs *Ganges*, a synonym that only looks like the word (*eminent* for *imminent*), the antonym offered as a
  synonym, a word with the right topic but the wrong sense (*frugal* for *greedy*).
- **Sentences and passages:** write your own items; a PYQ row's sentence may be used as is and cited. Use Indian names
  and settings, never a real living person. A reading or cloze item carries its own short passage in the stem (60 to 120
  words, written by you; it may serve two or three items, each stem repeating it), and the question after it.
- **Showing the tested part:** bold the word or phrase being tested (`**amiable**`). For spotting errors, write the
  sentence in the stem with its parts marked `(a) … (b) … (c) …`, and make the options the parts plus "No error"
  (`part_a`, `part_b`, `part_c`, `no_error`, each with `text=`). For PQRS, give the parts as `P: …`, `Q: …` lines and options as orders
  (`qprs` with `text="Q P R S"`).
- **Methods are lessons too.** Vocabulary, idioms, reading, cloze and rearrangement concepts teach a method (break the
  word into parts, test each option in the sentence, find the pronoun's noun). The hook shows the method winning on a
  real PYQ; the formal slides give its steps, each with a short example; the items make the student use it on new
  words or sentences, not recall the lesson's own examples.
- **Lists to learn:** a concept may teach a short list (roots, idioms, collocations, confusable pairs) of at most about
  30 entries over its slides, the ones the papers ask most (count them in the pack). No dictionary dumps.
- **Figures:** few, and only where a picture teaches more than a sentence: a tense timeline (the past, the present and
  the future as a line, with the action drawn as a point, a span or a span up to now), the chain of a paragraph's
  links, a word split into its parts. Draw them yourself with `segment`, `vector`, `box`, `area` and `label`; keep them
  short and readable at 390 px. Shift tables (active to passive, direct to indirect, degrees of comparison) are
  `$$\begin{array}{l|l} ... \end{array}$$` tables (at most 2 columns, at most 6 rows) in a worked step or a
  solution step: the validator refuses display maths in a slide point, so a slide gives the shifts one per point. No FIGURE REQUESTs:
  English has no book figures to crop.
- **Spelling of options:** the options of a vocabulary or spelling item must be real words or the misspellings the
  papers give; never invent a word.
- **Lessons from the first English drafts and fact-checks (2026-12-24):**
  - **Shifted keys in PYQ Vault:** in NDA's 2019 Sep grammar rows (and at least one 2019 Apr spotting row) the options were stored with "No error" moved to the front but the key letter was left where it was, so the starred option is the one *before* the right one. The row's own solution names the right option. Before citing a row, check that its solution names the starred option; where they disagree, re-derive and list it under Errata.
  - **Four versions of one sentence:** when the options are four versions of the same sentence (any "choose the correct indirect speech / passive / improved sentence" item counts), taking the most common wording at each point across the options must not spell out the key. Let each point split 2-2 (or make two distractors share a change) so no majority reading leads to the key.
  - **"Which is correct" needs one reading:** a blank whose clue fits two options ("so we must save every drop" fits *a little* as well as *little*) has two answers. Give the clue a direction only one option fits.
  - **Direction words:** *because, since, due to* come before the cause; *so, as a result, therefore* before the effect. Never list them together as "reason words".
  - **A hook or slide example counts as a key:** a PYQ whose key rests on a variant (cut a *sad* figure, singular *their*, *different to*) is not used to teach the rule, even in the hook; pick a clean row, or report the variant as a variant. Check idioms with an open slot (cut a ___ figure) in Merriam-Webster or Oxford before calling one word the only form.
  - **Hedge a rule everywhere it appears:** when a slide says *usually*, its solution steps, remediation and feedback say it too; fact-checks keep finding the hedge on the slide and the absolute in the solution.
  - **The worked example gets the item checks too:** one defensible answer, and no majority-letter or majority-wording cue. In ordering tasks, test every option as a full paragraph; a time word (*within days*) can count from a sentence two places back.

## Computer Science (wave 5)
MH Board Std XII Computer Science (Papers I and II), not NDA: write for a Maharashtra HSC science student. Same
pipeline as the GAT waves (draft, independent fact-check, review); this section overrides the NDA-specific lines above.
- **Authority:** the MSBSHSE Std XII Computer Science syllabus for what to teach, and the standard references for what is
  true: Galvin, Gagne and Silberschatz (operating systems), Lipschutz's Schaum's Outline (data structures), Balagurusamy
  (object-oriented programming with C++), the W3C HTML 4.01 specification (HTML), Gaonkar (8085), Mazidi (8051), Intel's
  manuals (80286, 80486, Pentium), Tanenbaum (networks). There is no MH textbook on disk; where the references word a
  definition differently, teach the plain common core and never key an item on one book's wording.
- **Sources:** `<scratch>/gat/packs-cs/<pyqvault-chapter-slug>.md`, PYQ Vault's Maharashtra HSC papers (2023 to 2026,
  March and July). Cite a row as `{ kind: "pyqvault-practice", ref: "mh-hsc-12/<slug>/<year month> <id8>" }` from its
  `###` line. Most rows are subjective (define, list, explain, write a program); PYQ Vault's solutions are drafts:
  re-derive every fact and list a wrong one under "Errata".
- **Turning HSC questions into one-answer MCQs:** "Define X" becomes "which term is…" or "which statement describes X";
  "List the features" becomes "which is NOT a feature" (the three true ones from the syllabus, the false one a stated
  mix-up); "Explain the difference" becomes a comparison item; "Write a program" becomes the worked example, and the items
  ask what a line does, what a register, flag or memory byte holds after it, or which line is wrong. Distractors are the
  classic confusions (paging vs segmentation, preorder vs postorder, hub vs switch, RLC vs RAL, CMP vs SUB, MVI vs LXI,
  private vs protected, overloading vs overriding, `<ol>` vs `<ul>`, colspan vs rowspan), each a stated misconception.
- **Computed answers are computed.** A register, flag or memory value after an 8085 program comes from `verify/i8085.py`
  (`run(program, mem=...)`, `hx(n)` for "3CH" style values): call it in the model, never write the value by hand. An
  instruction's byte count comes from `size()`. C++ output, an array element's address (Base + w(K − LB)), a traversal
  order, a search's comparisons or a sort's pass are re-computed in the model in Python. A named answer is an identifier
  (`paging`, `star_topology`, `x3ch`); a hex value shown in an option has id `x3ch`,
  `text="3CH"`, and its model returns `ans(value)` from `i8085`.
- **Facts that date:** teach what the syllabus and references teach (HTML 4 tags such as `font` and `center`, Turbo
  C++'s 16-bit `int`, the 8085), and say once, where it matters, what changed since (HTML5 leaves presentation to CSS; a
  32- or 64-bit compiler makes `int` 4 bytes). Never key an item on a value that depends on the compiler or version
  unless the stem fixes it ("on a 16-bit compiler such as Turbo C++").
- **Where code formatting applies:** the C++, HTML and 8085 instruction-set chapters use it. The hardware and theory
  chapters (8085 microprocessor, 8051, Intel processors, operating systems, data structures, networking) write
  mnemonics and commands as plain text and keep `const t = String.raw;`, so each chapter reads one way throughout.
- **Hex constants in assembly code:** inside code (inline or a block), a hex constant that starts with a letter gets a
  leading 0 (`ANI 0F0H`, `LDA 0C040H`), as an assembler and `verify/i8085.py` require; a value in plain prose may stay as
  the paper prints it (FFH).
- **Code in text:** write the concept file's text with `import { t } from "../../../rawText.ts";` instead of
  `const t = String.raw;` (it keeps TeX backslashes and turns an escaped backtick into a backtick).
  - **Inline code:** a backtick span, written `\`MVI A, 05H\`` in the file, shows in a fixed-width font: use it for
    an instruction, a register pair, a tag (`\`<td>\``), a keyword or a short expression (`\`a * b\``) in any field,
    options and points included. Nothing inside is parsed, so asterisks and dollar signs are safe there.
  - **Code blocks:** three backticks and a language (`cpp`, `html` or `asm`) on a line of their own, the code, then
    three backticks on a line of their own. Only where text has paragraphs: the hook, its reveal, the worked
    example's prompt, an item's stem and a misconception's remediation (a new concept's formal sections must be points,
    so a whole program goes in the hook, the worked prompt or a stem, never on a formal slide). Never in
    a point, a worked step, an option or a solution step (those show on one line; the validator refuses it).
  - Keep a block short: about 12 lines, and **at most 34 characters a line**, indent included (a 35-character line
    already scrolls sideways at 390 px; measured 2026-12-24). Wrap a long line at a natural break, continuing it indented. Turbo C++ style as the papers print it (`#include <iostream.h>`, `void main()`) only where an item
    rests on it; otherwise standard C++ (`#include <iostream>`, `int main()`, `using namespace std;`), and say once
    that older compilers wrote the other form.
  - A worked example that writes a program builds it a few lines a step, each step quoting its new line inline, and
    shows the whole program in the prompt or the next item's stem only when it is short.
- **Tables:** a comparison may be a 3-column `array` (feature, X, Y) of short cells when it fits 390 px (check its
  render); otherwise 2 columns, as above.
- **Figures:** computer science is taught with pictures where a picture teaches: the 8085 block diagram and pin groups,
  the flag register's bits, a machine cycle's T-states, memory partitions and pages, a disk's tracks and sectors, a
  linked list's nodes and pointers, a binary tree, the network topologies, a cable's cross-section, an HTML table as it
  shows on screen. Draw them yourself with `box`, `segment`, `vector`, `area` and `label`, readable at 390 px. No
  textbook crops.
  Use only the properties the figure types declare (a `vector` has no `dashed`): the renderer ignores an unknown one,
  so the render looks fine, but `npm run typecheck` rejects it. Run `npx tsc --noEmit` on your file's chapter if unsure.
- **Lessons from the first CS drafts (2026-12-24):**
  - **Option ids that are sympy names break the verifier:** `field`, `beta`, `gamma`, `pi`, `E`, `I`, `S`, `N`, `O`, `Q`,
    `lambda` and the like parse as sympy objects, not symbols. Add a word (`field_unit`, `beta_ray`).
