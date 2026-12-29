# Suggestions

Ideas worth doing later, parked with enough detail to pick up without
re-deriving them. Approved work lives in [PLAN.md](PLAN.md); when an item
here is taken up, its plan moves there.

## Classes and the teacher dashboard (parked 2026-10-14; was Phase 2 R3)

Planned after roles R1–R2; the owner chose to keep things simple for now.

**Database** (one migration, DB tests first)
- `classes` (academy, name, course slug) and `class_members` (class,
  student); a trigger refuses a member who isn't a student of the class's
  own academy (CrackSSB's `batch_members` pattern).
- Writes only through checked functions, called as the signed-in user:
  `create_class(name, course)`, `add_class_members(class, students)`,
  `remove_class_member(class, student)`. Staff act only in their own
  academy; the superadmin in any.
- **Staff read their academy's students' learner data** (taken up
  2026-10-14 by "Student performance" in PLAN.md; classes can build on it). Today
  `learner_concept_state` and `attempts` are readable only by their owner.
  A new read policy (via `private.can_view_person`) lets staff read their
  own academy's students, and no one else's. It widens who sees student
  data, so it needs the full DB-test treatment (another academy's teacher
  sees nothing; students still see only their own).

**Screens**
- `/teach/classes`: the academy's classes, "New class" (name + course).
- A class page:
  - members: add students from the academy, remove one;
  - students × concepts grid for the class's course (mastered / learning /
    not started / review due, shown by symbol as well as colour; scrolls
    sideways on phones);
  - "mistakes the class keeps making": top 5 misconceptions in the last 14
    days, with how many students made each;
  - reviews due per student; summary (average mastered, active in 7 days).
- `/teach` gets a "Classes" card in place of "Coming soon".

**Tests:** DB tests (membership rule, who may create/add/remove, the new
read policy), unit tests for the dashboard numbers (grid, misconception
ranking, averages), and an e2e test (teacher makes a class, students answer
some questions wrongly, the dashboard shows their states and the top
mistake).

**Open decisions (recommended first):**
1. Who sees which classes: every teacher sees all of the academy's classes,
   or each teacher only their assigned ones (needs class–teacher links).
2. Who creates classes: academy admins and teachers, or admins only.
3. A student in several classes (a Board class and a JEE class): allowed;
   progress is shared because concepts are shared within the group.
4. The superadmin sees an academy's classes read-only from `/admin`, or
   nothing for now.

## Server functions next to the database (parked 2026-10-15)

Measured on the live site: 2.4–3.4 s from tapping an answer to its feedback,
2.0–2.9 s of it the `submitAnswer` server action. Vercel runs the functions
in `iad1` (Washington; response id `bom1::iad1::…`) while Supabase is in
`ap-south-1` (Mumbai), and one answer makes ~8 database round trips in a
row, each crossing the world (~250 ms). The same action run from Pune takes
~0.3 s.
- **Fix:** `vercel.json` with `"regions": ["bom1"]` (Next.js's
  `preferredRegion` is deprecated; region is platform config). Every
  server-rendered page that reads the database gets faster, not just answers.
- **Check after:** time answers again with the timing script approach
  (Playwright, server action response time, `x-vercel-id` shows `::bom1::`),
  and delete the guest it creates.
- **Further, if still slow:** verify the session from the JWT locally instead
  of a call to the auth server, and fold "next question + solution" into the
  `record_attempt` call.

## "Show all" on point-by-point slides (parked 2026-10-15)

Slides reveal one point per click (PLAN.md "Slides as points"). A small
"Show all" link below the points would help quick readers and revision. The
owner chose not to add it for now.

## Content slips found while translating (logged 2026-10-28)

A translation copies the English maths exactly, so slips in the English stay
until the English is fixed (then re-translate that concept: its source
fingerprint changes).

- Measures of Dispersion C03, worked example: the die table writes its row
  breaks as `\ ` instead of `\\`, so KaTeX draws all six rows on one line.
  The other tables in that file use `\\`.

## Backfill ledger: Std XII biology fact-check (logged 2026-11-27)

An independent fact-check of the shipped Std XII biology chapters (pushed
e61aaf3). Every marked answer is right; these are an ambiguous item and
loose lines. APPLIED 2026-11-27 on the owner's OK ("Fix all 3 groups"): commits 3e96f99
(options), 3d6a87d (lesson facts), 36ae652 (feedback lines); the judgement call below was left as is.

- reproduction-in-plants C06-Q2: "haploid nuclei in the mature female
  gametophyte" = 8 clashes with C06-Q1 (secondary nucleus is diploid). Reword
  to "nuclei formed by the three mitotic divisions"; lesson line to "7 cells,
  8 nuclei, all haploid until the polar nuclei fuse".
- reproduction-in-plants C05-M3: right-angled ovule is hemianatropous, not
  "campylotropous-like".
- reproduction-in-animals C07-Q5, formal point, hook: the book's term is
  "cortical reaction", not "zona reaction".
- inheritance-and-variation C09-Q2: wrong option "a worker's egg" is arguably
  right (laying workers' eggs become drones); replace with "an egg fertilized
  by two sperms".
- inheritance-and-variation C06 formal: say which is which, "1 normal : 2
  carriers".
- molecular-basis-of-inheritance C06-Q2 solution: "AUG starts every mRNA" is
  false; "translation begins at AUG".
- origin-and-evolution-of-life C04 worked example and formal: Weismann used
  rats for 21 generations (draft says mice, 22).
- origin-and-evolution-of-life C05 formal title "Sources of variation" lists
  genetic drift; retitle "Factors that change the gene pool".
- plant-growth-mineral-nutrition C04-Q4 (apical dominance): wrong option
  "Ethylene" is right by the book ("ethylene ... causes apical dominance");
  replace with "Abscisic acid".
- plant-growth-mineral-nutrition C02-Q5 (total growth per unit time): wrong
  option "efficiency index" is the book's synonym for growth rate; replace
  with "lag phase".
- plant-growth-mineral-nutrition C07 lesson: the book lists Fe as a
  macroelement and micro as Zn, Cu, Al, Si, Mn, B, Mo, Cl (no Ni).
- plant-water-relation C08 lesson and C08-Q5: mineral uptake is not only
  active (book: some solutes enter passively); soften to "independent of
  water uptake, often active".
- plant-water-relation C07-M8: Priestley line mixes up Joseph and J. H.
  Priestley; say "Dixon and Joly, not Priestley, proposed cohesion–tension".
- enhancement-food-production C08-Q3 (rice biofertilizer): wrong options
  *Azotobacter* (book: "especially rice") and *Azospirillum* (cereals) are
  right by the book; replace with *Rhizobium* and *Trichoderma*.
- enhancement-food-production C09-Q5 (*Nosema*): wrong option "caterpillars"
  is in the book's table; replace with "mealy bugs and white flies" and widen
  the lesson line.
- enhancement-food-production C01 lesson and C01-Q1: the book calls Ratna a
  semi-dwarf variety, not a hybrid (hybrids: Ganga-3, CO-12, Niphad).
- ecosystems-energy-flow C01-M2: "1–5% is the share captured" is false (book:
  2–10% of PAR).
- biodiversity-conservation C05 lesson: BOD is "biochemical", not
  "biological", oxygen demand.
- reproduction-in-animals C11-Q3 (barrier contraceptive): wrong option
  "a Copper-T" is a barrier by the book (IUDs listed under mechanical
  barriers); replace with "vasectomy".
- reproduction-in-animals C12 worked example: the book's IVF transfers the
  embryo to the fallopian tube, not the uterus.
- reproduction-in-animals C01 lesson and worked example: the book calls
  Planaria's method fragmentation; regeneration "differs distinctly from
  reproduction".
- reproduction-in-animals C05 worked example ("up to three" polar bodies):
  the book says the first polar body normally does not divide; C12-M15:
  artificial insemination is into the cervix.
- molecular-basis-of-inheritance C03-Q1 (bp round one octamer, key 146):
  wrong option 200 is also in the book ("200 bps wraps ... 1¾ turns");
  replace with 1000.
- origin-and-evolution-of-life C07, C01, C02-M4 lessons: post-mating barriers
  are gamete mortality, zygote mortality, hybrid sterility; Miller ran sparks
  "for several days" giving urea, amino acids, lactic acid; the fish–amphibian
  link is *Ichthyostega* (or lung fishes).
- Judgement call: reproduction-in-plants C08-Q3 says the stigma decides
  pollen compatibility (book Ex Q2(1)); in gametophytic self-incompatibility
  rejection is often in the style.

## Backfill ledger: two Std XII biology sections for MH Board (logged 2026-12-23)

Built for MHT-CET (PLAN.md "MHT-CET Biology"): Enhancement of Food Production C10 (biofortification) and Ecosystems
and Energy Flow C07 (ecosystem services). Both are sections of the Balbharati Std XII book (PYQ Vault's `mh-sb-12`
taxonomy lists them), but the HSC build had no rows for them, so MH Board is pinned to its concepts with `book()`.
Candidate: let MH Board cover them too (drop the two `book()` pins, move each node's source to `S("…")`, update the
MH Board test). APPLIED 2026-12-23 on the owner's "Mh board yes": pins dropped, nodes sourced from the book
and CET; NEET and CBSE leave both out (the rationalised NCERT books dropped them).

## NEET biology in the PYQ Vault export (logged 2026-12-23)

NEET biology is in the course but not in `PYQVAULT_TARGETS`: PYQ Vault files NEET biology under Botany and Zoology, and
its `learn:links` refuses to write while any chapter doesn't resolve. Needs, on PYQ Vault's side, a way to resolve a
Concept Ladder "Biology" chapter to a Botany or Zoology chapter (for example by chapter name across both subjects),
then add `{ course: "neet", exam: "neet", subject: "biology" }`. PLAN.md "Biology for NEET and CBSE Class 12".

**Done 2026-12-23:** PYQ Vault's link step now looks for a biology chapter in Biology, Botany and Zoology (NEET's
names are unique across the two), and the target is in `PYQVAULT_TARGETS`.

## PYQ Vault errata from NDA Polity and Economics, filed 2026-12-24

Found while drafting and fact-checking wave 1 (PLAN.md "NDA General Ability and Computer Science"). Filed on the
owner's word ("Yes", 2026-12-24) as 25 PYQ Vault `question_reports`, all open; the five wrong keys are 2361d7e9,
7c89fb1a, ad28154c, ef733826 and 5d48a9d4. The constituent-assembly symbol row was checked (Laxmikanth: elephant). Five wrong keys (marked); the rest are solutions,
stems or options. Refs are `<exam>/<chapter>/<year month | practice> <question id prefix>`.
- nda/indian-constitution-making-foundation-and-amendments/practice 0e06b12f: solution says the Constituent Assembly's symbol was the Ashoka Chakra; standard answer (Laxmikanth) is the elephant.
- nda/indian-constitution-making-foundation-and-amendments/practice 2134518b: statement 3 says the Preamble was "considered the basic structure" in Kesavananda (the case held it is part of the Constitution); statement 4 credits the three kinds of justice to the Russian Revolution. Key rests on loose statements.
- nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 433a792a: solution says only Delhi and Puducherry among UTs have Rajya Sabha seats; Jammu and Kashmir has had seats since 2019. Key still right.
- nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 8b12fe38: key "relinquish his seat as soon as he is elected"; Article 59(1) vacates the seat on the date he enters office. Best of the four options, but loose.
- nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 36f6ff0f: key right (no time limit), solution wrong: cites Article 56 and the six-month rule; the authority is Article 68(2) ("as soon as possible"); six months is Article 62, for the President.
- nda/fundamental-rights-dpsp-and-local-governance/practice 44324a99: stem "Article 14 guarantees Indian citizens"; Article 14 says "any person".
- nda/fundamental-rights-dpsp-and-local-governance/practice c6707465: key right (Directive Principles), solution says the Preamble stresses international peace; it does not, only Article 51.
- **Wrong key** nda/indian-constitution-making-foundation-and-amendments/practice 5ba8a6a7: key "five years" for a Lieutenant Governor's tenure; under Article 239 the administrator serves at the President's pleasure (Article 156's five years is for Governors). None of its options is right.
- **Wrong key** nda/indian-constitution-making-foundation-and-amendments/practice 37bd2ce7: key "Both (a) and (b)" (Lieutenant Governors and Chief Commissioners); right is Lieutenant Governors and Administrators, (a) and (c). "Chief Commissioner" is a former title.
- nda/indian-constitution-making-foundation-and-amendments/practice d525b25c: key right (Rajasthan), solution lists Jammu and Kashmir as a state with two Houses; it no longer is a state.
- nda/indian-constitution-making-foundation-and-amendments/practice c84e74c8: solution off-topic (STV elections); key "Six" is a count that changes.
- **Wrong key (ambiguous stem)** nda/indian-constitution-making-foundation-and-amendments/practice 1c018464: key "a maximum period of six months" for a national emergency; once approved it runs six months at a time with no upper limit (its own solution says so). Reword stem or key "an indefinite period".
- nda/indian-constitution-making-foundation-and-amendments/practice 8bc0a283: key right; solution lists "internal disturbance" as a current ground of Article 352 (replaced by "armed rebellion", 44th Amendment 1978).
- nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 0d9b7e7a: key right; option A uses the pre-1978 "internal disturbances" wording.
- nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice f3fec6fe: key right (a law of Parliament); solution says raising the number of Supreme Court judges needs ratification by half the states. An ordinary law does it (Supreme Court (Number of Judges) Act 1956).
- nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice b0a9cc79: key right; solution says "Regulation act of 1772". It was the Regulating Act 1773; the Supreme Court at Calcutta came in 1774.
- nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 7e6e9bc3: solution says a state legislature cannot widen or narrow a High Court's jurisdiction; List II Entry 65 lets the state legislate on courts' jurisdiction (except the Supreme Court) on State List matters.
- **Wrong key** nda/indian-constitution-making-foundation-and-amendments/practice 33320aab: "right to property removed during the rule of": key A (Indira Gandhi Government); right is B (Morarji Desai Government): the 44th Amendment (1978) was the Janata government's, as the row's own solution says.
- nda/.../2017 Apr 05a3b2f0: stem misprints "86th Amendment Act, 2006"; it is 2002. Key B unaffected.
- nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice ff328ff5: key right (individual ministers responsible to the President, Article 75(2)); solution text says the Prime Minister.
- nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 76603ffe: stem asks who appoints the Governor of Jammu and Kashmir; it has been a Union Territory under a Lieutenant Governor since 2019. Key (President) still right; reword the stem.
- nda/government-structure-parliament-judiciary-and-constitutional-bodies/practice 3ea5a076: option B garbled ("bhutan exception is recognished…"); solution leans on a changing count of states.
- **Wrong key as printed** nda/world-polity-democracy-and-international-relations/2025 Apr e265edf1: key C (1, 2 and 3), but statement 3 reads "accountability of the ruled to the ruler", so as printed the key is A (1 and 2 only). Fix statement 3's misprint (the rulers' accountability to the people).
- nda/world-polity-democracy-and-international-relations/practice 175dc3ea: key D (all three monarchy features) holds only for an absolute monarchy; the stem should say "absolute monarchy".
- nda/world-polity-democracy-and-international-relations/practice 4cd00266: key right; solution says the 1954 India–China agreement was "signed by Nehru and Zhou Enlai"; it was signed by their envoys (N. Raghavan and Chang Han-fu).

## PYQ Vault errata from NDA History, FILED 2026-12-24

Found while drafting and fact-checking wave 2 (PLAN.md "NDA General Ability and Computer Science"). **Filed
2026-12-24** (owner: "Proceed"): 26 `question_reports` rows, all open, reported_by null; rows marked "verify before
filing" went in as doubtful keys asking PYQ Vault to check.
Refs are `<exam>/<chapter>/<year month | practice> <question id prefix>`.
- nda/medieval-india/practice 310ccf50: stem names the Sultan "Nasiruddin Muhammad Tughlaq"; he is Nasiruddin Mahmud (its own solution says so). Key (Timur) right.
- nda/medieval-india/practice 89b1b04b: keys "first Delhi Sultan to fix land revenue in cash" (Alauddin) as true; doubtful (Alauddin took much of the doab's revenue in kind). Verify before filing.
- nda/modern-india/practice 7f845ce8: key (Fort St George) right; solution dates its founding to 1644 (the fort was finished then; the settlement and building began in 1639). Minor.
- nda/modern-india/practice 7c641b8b: keyed "1 only" with "the first to start a joint-stock company to trade with India were the Dutch" as true; disputed (the English company of 1600 was already joint-stock; the VOC had the first permanent joint stock). Verify before filing.
- **Wrong key** nda/modern-india/practice 1b76405e: key "Both (1) and (2)"; right is "(2) only". Statement 1 calls the subsidiary alliance a "non-intervention policy"; it was the opposite (a Resident at court, control of foreign dealings; Wellesley replaced Shore's non-intervention). Solution repeats it.
- nda/modern-india/practice c889ca87: key "both" can stand but statement 1 is only partly true (the Nizam joined Haidar Ali in 1767). Minor; verify before filing.
- nda/medieval-india/practice c743c4d9: key (Shah Alam II) stands, but "at the time of Abdali's invasion" is ambiguous (he invaded several times from 1748, under four emperors), and options A (Bahadur Shah I) and C (Shah Alam I) are the same person. Tie the stem to the third battle of Panipat (1761) and replace one option.
- nda/ancient-india/practice d90b4b49: key Bimbisara is arguable (NCERT names Ajatashatru too, an option); solution says Bimbisara fortified the village that became Pataliputra (tradition: Ajatashatru) and calls him "the first emperor of India".
- nda/ancient-india/2023 Apr 49a326c1: "established Pataliputra as the capital", key Ajatashatru; its own solution says Udayin moved it (tradition). Contested; reword or rekey.
- nda/modern-india/2020 Apr 9ce620b2: key A stands, but option D ("land earmarked for locating settled agriculturists") is arguably also true (Themes III: the Santhals were settled in the Damin-i-Koh as settled plough farmers). Minor.
- nda/modern-india/practice b3677684 (AITUC): keyed "1 only", but statement 1 says Tilak led its founding; he died in August 1920, before AITUC's founding in October 1920; statement 2 (ILO 1915) is false (1919). Likely "neither". Verify before filing.
- nda/modern-india/practice 6d621084: statement 1 dates the "Religious Disabilities Act" to 1856; usually the Caste Disabilities Removal Act, 1850. Verify before filing.
- nda/modern-india/practice c321cd57: names Agra as a centre led by Begum Hazrat Mahal (she led at Lucknow). Doubtful; verify before filing.
- nda/medieval-india/practice ffdfa2d0: keys "Sachiv : Home Minister" as correct; the Sachiv (Shurunavis) handled royal correspondence. Doubtful; verify before filing.
- **No key** nda/ancient-india/2025 Sep f1c9602b (Senguttuvan): no option is starred, and the right answer ("a Chera king") is not among the four options.
- **Wrong key** nda/ancient-india/practice 04512b20: key "(1) only"; right is "Neither (1) nor (2)". Sri Gupta founded the dynasty (Chandragupta I was its first great king), and the Allahabad prashasti records Samudragupta's conquests. Confirmed by fact-check.
- **Doubtful key** nda/medieval-india/practice ac1439d7: key D ("broad-based social partition"), but B ("gave equal respect to other religions") is plainly not correct: NCERT 12 says the Alvar and Nayanar hymns were hostile to Buddhists and Jainas. Two options are "not correct"; B is the better key. Confirmed by fact-check.
- **Low priority, solution text** nda/world-history/2023 Apr 7afcfd74: key Copernicus is right, but the solution says he proved the model "mathematically". Suggested: "Copernicus proposed the heliocentric model (1543); later work by Kepler, Galileo and Newton supported it." File only alongside the others.
- **Wrong key, no right option** nda/medieval-india/practice 323e42b1: keys B "Chalukyas, Pallavas and Pandyas" for the tripartite struggle; it was the Gurjara-Pratiharas, Palas and Rashtrakutas over Kanauj, which is not among the four options. Needs new options. Confirmed by fact-check.
- **Doubtful key** nda/modern-india/practice 54841679: keys the Lucknow session 1916 as where Tilak said "Swaraj is my birthright"; the slogan is tied to his 1916 Home Rule speeches (Belgaum, Ahmednagar) or earlier Kesari writing, not clearly to a Congress session. Verify before filing.
- **Wrong key** nda/modern-india/practice 57bcbaac (Alipore): key "Both 1 and 2"; right is "Only 1". Khudiram and Chaki were not Alipore accused (Chaki was dead; Khudiram was tried separately at Muzaffarpur). Confirmed by fact-check.
- **Wrong premise** nda/modern-india/practice a18f7ce7: pairs Kalpana Datt with "During life imprisonment"; she was released in 1939 and died in 1995. The key letter (B) is still the only consistent code. Confirmed by fact-check.
- **Wording** nda/medieval-india/practice 21fdc62d (vetti): statement B merges vetti (forced labour) and kadamai (land revenue) into one tax. Key stands. Low priority.
- **Wrong key** nda/modern-india/practice 233a45a3: key A; right is D. Statement I is false (the Nehru Committee was set up by the All Parties Conference to draft a constitution, not to create linguistic provinces); statement II is true (the report recommended linguistic provinces). Confirmed by fact-check.
- **Doubtful key** nda/modern-india/2024 Sep 48316262: key "Neither"; statement 1 ("Gandhiji, in 1948, had argued for linguistic reorganisation") is defensible as true (Harijan, 1 February 1948; his remarks of 25 January 1948), so "1 only" is likely right. Check the official UPSC key before filing.
- **Ambiguous** nda/modern-india/2017 Sep 461714d7: key "Union of States" for the Cabinet Mission plan follows the plan's own wording, but "Confederation" (NCERT: "a loose three-tier confederation") is among the options and defensible. Flag as ambiguous.

## PYQ Vault errata from NDA Geography, FILED 2026-12-24

Found while drafting and fact-checking wave 3 (PLAN.md "NDA General Ability and Computer Science"). **Filed
2026-12-24** (owner: "Yes, file the errata"): 41 `question_reports` rows for these 38 entries (two cover several
questions), all open. Same row shape as waves 1 and 2 (`question_reports`, open, reported_by null).
Rows marked "?" or "verify before filing" go in as doubtful keys asking PYQ Vault to check.
Refs are `<exam>/<chapter>/<year month | practice> <question id prefix>`.
- nda/climatology-atmosphere-and-weather/practice b122a3e3 (incorrect-solution): keys "decrease in pressure" as the main reason temperature falls with height; NCERT Class 11 Ch. 8: the air is heated from below by the ground (terrestrial radiation), so it is warmest near its heat source.
- nda/climatology-atmosphere-and-weather/practice 84afdb0b (incorrect-solution): gives the normal lapse rate as "1 °C per 166 m"; NCERT's 6.5 °C per 1,000 m is 1 °C per about 154 m (1 °C per 165 m is NCERT's older wording in some editions: check the row's source before filing).
- **Wrong key** nda/oceanography/practice c8d0caa8 (wrong-answer): key C ("abrupt falls towards the continental slopes") is true per NCERT (the shelf ends at the shelf break), and the row's own solution picks A; A itself is muddled ("shelves are absent to plate boundaries"; NCERT: almost absent or very narrow off Chile and Sumatra). The question needs rewording.
- nda/oceanography/practice 0e3293cf (incorrect-solution): key B (Peru–Chile, the longest trench) is right, but the solution says the Mariana is the longest, contradicting the key.
- nda/indian-geography-physical-features/2023 Sep acdddf0c (wrong-answer?): statement 1 (the Nilgiris form the plateau's southern point) looks doubtful against its key "1 only": re-derive before filing.
- **Wrong key** nda/climatology-atmosphere-and-weather/practice 1d94f548 (wrong-answer): key "Equatorial Low to Subtropical High": the trades blow from the subtropical highs to the equatorial low; no option is right as worded.
- **Wrong key** nda/climatology-atmosphere-and-weather/practice 0a975782 (wrong-answer): key "Temperate Low is absent in the SH": the southern subpolar low is the more continuous one (the northern breaks into the Icelandic and Aleutian lows); no option is right.
- **Wrong key** nda/climatology-atmosphere-and-weather/practice 4dde61cd (wrong-answer): "thermally induced" belt keyed Equatorial Low, but D, Polar High, is thermal too: two right answers.
- nda/climatology-atmosphere-and-weather/practice b08388f2 (incorrect-solution): says Leh has the highest winter pressure "due to its high altitude"; pressure falls with height.
- nda/climatology-atmosphere-and-weather/practice e2fea558 (typo-or-formatting): calls a wind deflected by the Earth's rotation "geostrophic"; the geostrophic wind is the balance of pressure gradient and Coriolis forces aloft.
- nda/climatology-atmosphere-and-weather/practice 3b13aa96 (other): "calm conditions most frequent at 30°" is ambiguous: the doldrums at 0° are calm too.
- **Wrong key** nda/earth-s-structure-landforms-and-geological-time/practice 3724e176 (wrong-answer): key B "Only (2)"; right is A "Only (1)": coal is sedimentary and basalt igneous, as its own solution says.
- nda/earth-s-structure-landforms-and-geological-time/practice bfc0e8b7 (wrong-answer?): key A (1 correct); statement (1), mechanical weathering pronounced in the Western Ghats, may be NCERT's own sentence, making the key B (2): re-derive against the NCERT text before filing.
- nda/oceanography/2021 Apr 825acba3 (wrong-answer?): key A credits Keppel Island's bleaching to expanding starfish; crown-of-thorns starfish eat coral (not bleaching) and Keppel's bleaching events were heat-driven: re-derive before filing.
- nda/climatology-atmosphere-and-weather/practice e032eadf (wrong-premise): stem calls tornadoes "very strong tropical cyclones" of the Caribbean (key A); tornadoes are not tropical cyclones, the stem means hurricanes. Fix the stem.
- nda/climatology-atmosphere-and-weather/practice a982ef3f (debatable-key): gives "the ITCZ seldom occurs there" as the only reason the South Atlantic has (almost) no tropical cyclones; cool sea surface and strong wind shear are the usual main reasons. Re-derive / reword options.
- nda/earth-in-space-maps-and-coordinates/practice fccec318 (doubtful-statement): "the poles have no time zones" (keyed true?): every meridian meets at the poles and stations there keep a chosen zone's time; re-derive before filing.
- nda/earth-in-space-maps-and-coordinates/practice cbd856b6 (wording): says GPS works by "triangulation"; it is trilateration (distances, not angles). Key unaffected.
- nda/earth-s-structure-landforms-and-geological-time/practice 8bee3402 (wrong-answer?): keys incised (entrenched) meanders as a mature-stage feature; NCERT ties them to uplifted youthful uplands cut into hard rock: re-derive before filing.
- nda/indian-geography-physical-features/practice d3936cb8 (wrong-solution): key "1 and 4" right, but the solution says laterite is poor in potash; NCERT XI says potash is in excess (as 2024 Sep 840f174f and 2025 Sep 5465221c key it). Fix the solution text.
- nda/indian-geography-physical-features/2024 Apr 18eb2b43 (doubtful-key): keys "black soil developed under hot and humid conditions" as correct; regur formed from Deccan basalt in a semi-arid climate: re-derive before filing.
- **Wrong key** nda/climatology-atmosphere-and-weather/practice 189be072 (wrong-answer): key D (neither); right is B (2 only): NCERT (Cfa "rainfall throughout the year") and Balbharati say the China type gets rain all year; statement 1 is false (doldrums rain is convectional, not orographic).
- nda/climatology-atmosphere-and-weather/2024 Apr 5566f098 vs practice d54b987d (contradictory-keys): the same statement ("Tropical Monsoonal Climate ... heavy rainfall as a consequence of the nearness of the ITCZ for much of the year") is keyed false in one and true in the other; one key is wrong: re-derive before filing.
- nda/world-and-human-geography/practice 6806f3d4 (doubtful-key): keys "frozen as ice 4%" of the world's water; the usual figure is about 2% (≈1.7–2.1%): re-derive before filing.
- nda/earth-s-structure-landforms-and-geological-time/practice 8c22028c (malformed): stem asks "How many of the statements are correct?" but the options are combinations ("1 and 3"); reword the stem to "Which of the statements…".
- nda/indian-geography-economy-resources-and-transport/2017 Apr b05c6955 (dated/doubtful): makes Karnataka the leading limestone state and Odisha the leading manganese state (2023 Apr a4b6dd8a says Madhya Pradesh); rankings change by year: date or drop.
- nda/indian-geography-physical-features/practice ac8fa047 (wrong-answer?): key C (Eastern Ghats montane, Shiwalik dry deciduous, Andaman and Nicobar moist deciduous); NCERT puts the A&N Islands under tropical evergreen and the Himalayan foothills under moist deciduous with sal: no option matches.
- nda/indian-geography-physical-features/practice 29df446b (doubtful-statement): statement 2 ("mainly two tropical types in the Himalayas: rainforest and deciduous") is not NCERT's; key "both" doubtful.
- nda/indian-geography-economy-resources-and-transport/practice 7f2cecf9 (broken): names of shifting cultivation: its own solution says no printed option is right; NCERT gives penda to Andhra Pradesh, not Orissa.
- nda/indian-geography-physical-features/practice 12f9e910 (out-of-date): counts Jammu and Kashmir as a state on the Pakistan border; since 31 Oct 2019 J&K and Ladakh are UTs: say "states and UTs" or drop J&K.
- nda/indian-geography-physical-features/practice 55364d61 (wrong-solution): key D (Himachal Pradesh) right, but the solution places its China border "near the Shyok River"; the Shyok is in Ladakh. HP borders Tibet (Kinnaur, Lahaul and Spiti).
- nda/indian-geography-physical-features/practice 271645f7 (wrong-statement): calls New Moore Island a "coral island"; it was a low sandbar (South Talpatti) in the Hariabhanga estuary, now submerged.
- nda/indian-geography-physical-features/practice 351c3a81 (wrong-solution): key C (Uttar Pradesh) right, but the solution says "nine states and one UT"; UP borders eight states (Uttarakhand, HP, Haryana, Rajasthan, MP, Chhattisgarh, Jharkhand, Bihar) and Delhi.
- nda/indian-geography-physical-features/practice c64c4c8d, 439bdb89, 736cdf27 (out-of-date): list Dadra and Nagar Haveli and Daman and Diu as separate UTs; merged into one UT on 26 Jan 2020 (8 UTs now).
- **Wrong key** nda/indian-geography-economy-resources-and-transport/practice 494fbe94 (wrong-answer): key D (1, 2 and 4) but statement 4 ("Mundra is India's major port in the private sector") is false: Mundra is a non-major port under the Gujarat Maritime Board; right key A (1 and 2 only). (confirmed by the fact-check)
- nda/indian-geography-economy-resources-and-transport/practice c5785825 (doubtful-statement): key A rests on "most of the big ports are on the west coast"; the major ports split 6 and 6.
- nda/indian-geography-economy-resources-and-transport/2023 Sep 71b784cf (second-wrong-statement): option C "Salem steel plant is on the bank of the Kaveri": Salem lies on the Thirumanimutharu, not the Kaveri; key B still stands.
- nda/indian-geography-economy-resources-and-transport/practice 85372aae (wrong-solution): key C (Kolkata) right, but the solution puts the South Eastern Railway headquarters at Bilaspur; Bilaspur is the South East Central Railway's, South Eastern is at Kolkata (Garden Reach).

## PYQ Vault errata from NDA English, FILED 2026-12-24

Found while drafting and fact-checking wave 4 (PLAN.md "NDA General Ability and Computer Science"). Waiting for the owner's word to file as `question_reports` (org 5d528776…, status open; "doubtful" rows go in as "Doubtful key, please verify:"). 10 certain shifted keys plus 94 other rows: wrong keys, doubtful keys (mostly usages the grammars disagree on), solution and formatting slips, misfiled rows. Grouped by the concept that found them. **Filed 2026-12-24** (owner: "Yes, file the errata"): 96 `question_reports` rows, one per question (duplicates merged; ea03c380, which keys its sentence correctly, left out).

**Certain wrong keys: "No error" moved to option A, key letter not moved (10 rows; each row's own solution names the right option).**
- nda/grammar/2019 Sep 2108bb2c: starred C, right D.
- nda/grammar/2019 Sep 210c5921: starred B, right C.
- nda/grammar/2019 Sep 30de5447: starred B, right C.
- nda/grammar/2019 Sep 3ce60577: starred C, right D.
- nda/grammar/2019 Sep 71447313: starred C, right D.
- nda/grammar/2019 Sep 807d7d11: starred D, right A.
- nda/grammar/2019 Sep bf5a12ea: starred D, right A.
- nda/grammar/2019 Sep d914074d: starred B, right C.
- nda/grammar/2019 Sep e1043ef6: starred A, right B.
- nda/spotting-errors/2019 Apr 5d30e588: starred B, right C.

**grammar C07 (connectors)**
- nda/grammar/2026 Apr 682d5acf: keyed A "Although it was raining, we had the picnic"; though ... yet (option C) also accepted by Wren and Martin. Doubtful key.
- nda/grammar/2026 Apr 613bd0e0: keyed unless; "until he sends me the bill again" also correct. Two defensible answers.
- nda/grammar/practice b4c3bc66: starred "predominantly" but its own solution says "of course". Key contradicts solution.
- nda/grammar/practice 85f49352, practice cfd13e4f: "since" + noun keyed Adverb; it is a preposition (85f49352 offers no preposition option).
**idioms C01**
- nda/idioms-and-phrases/practice a31f931c: no right option, two identical options (PYQ Vault's solution already notes it).
**grammar C01 (nouns, pronouns): all doubtful (variant usage)**
- nda/spotting-errors/practice 8d266b10: "One should keep his word" keyed (c) error; one ... his accepted in American usage.
- nda/spotting-errors/2022 Apr b3011922, practice ae59ac1e: singular "their" keyed as error; Oxford/Cambridge accept singular they.
- nda/spotting-errors/practice f6638650: "It was him who came" keyed error; standard in British usage.
- nda/grammar/practice 61aa3b7f vs practice c91d9d68: "their" keyed possessive pronoun in one, possessive adjective in other.
**grammar C12 (clauses)**
- nda/grammar/2026 Apr 682d5acf: (also raised by C07) although ... yet defensible. Two answers.
- nda/grammar/2025 Apr ba8b82f5: key "He is considered as the brightest intellectual"; "considered as" is marked wrong by grammars, own solution says "considered the". No option fully correct.
- nda/grammar/2026 Apr eddb22e6: key A, but B ("till you see the green light") also grammatical; own solution admits it. Two answers.
- nda/grammar/2025 Apr 2625699f, practice 053eabe0: "No other mountain is taller than the Himalayas" treats a range as a mountain. Minor.
**vocabulary C01**
- nda/vocabulary/2021 Sep 38848c3f: maleficent keyed "cunning"; maleficent = causing harm; no option (generous, cunning, criminal, friendly) is a clean synonym.
**vocabulary C02**
- nda/vocabulary/2023 Sep 723d5eb2: plane/plain keyed B; option C ("plane: something that flies; plain: flat surface") also defensible.
**grammar C05 (articles)**
- nda/grammar/practice dfc1a227: "doesn't have ___ patience" keyed much; "the" also idiomatic. Two answers.
- nda/grammar/practice cf56fe22: "the desire of ___ tourist" keyed every; each equally correct. Two answers.
- nda/grammar/practice c42a50e4: stem has an article error: "Taj Mahal is one of..." should be "The Taj Mahal". Typo.
- nda/spotting-errors/2022 Sep 948299ed: key (b) "a honest" right, but (c) "viewed as basic right" also lacks "a": two errors.
- nda/grammar/2025 Apr edc9d328: "organise ___" key "a picnic" best, "picnics" also grammatical. Minor.
**grammar C06 (prepositions)**
- nda/spotting-errors/practice 18b1b7d3: keyed (c) "among the two countries"; (b) "close relationship" also lacks "a": two errors.
- nda/spotting-errors/practice 63b7529d: keyed (a) "angry at me"; angry at/with a person both accepted (Oxford, Cambridge). Variant usage.
- nda/grammar/practice 3de0bb5f: "favourite" keyed Verb; it is an adjective and no option offers Adjective. Broken row.
**grammar C04 (adjectives)**
- nda/grammar/2025 Sep 2f50cd83: own note says "any further" and "further" both fit. Two answers.
- nda/grammar/2025 Apr ba8b82f5: (also C12) "considered as".
**grammar C02 (tenses)**
- nda/spotting-errors/practice 388afb37: "I have played basketball for the past three hours" keyed error; present perfect simple with for is grammatical. Doubtful.
- nda/spotting-errors/2022 Sep 47871fa7: key (a) right; solution says only 'should be had met', but 'met' (simple past) is equally correct after 'before'. Incomplete solution.
**grammar C09 (voice)**
- nda/grammar/2026 Apr c00e2d3e: key "I only"; pair II "You are advised to not insult the weak" is Wren and Martin's pattern bar the split infinitive (variant). Doubtful.
- nda/grammar/2026 Sep 09635470: key "I only" accepts "My name was asked by them"; Wren and Martin gives "I was asked my name". Doubtful.
- nda/grammar/practice b1df1418: key "I should be listened to" for "Listen to me"; Wren and Martin gives "Let me be listened to". Doubtful.
**SYSTEMATIC: key letter shifted one option (options reordered with 'No error' moved to A, key letter not moved); the row's own solution names the right option. Wrong answer, certain.**
- nda/grammar/2019 Sep 2108bb2c: starred C, right D (solution names it).
- nda/grammar/2019 Sep 210c5921: starred B, right C (solution names it).
- nda/grammar/2019 Sep 30de5447: starred B, right C (solution names it).
- nda/grammar/2019 Sep 3ce60577: starred C, right D (solution names it).
- nda/grammar/2019 Sep 71447313: starred C, right D (solution names it).
- nda/grammar/2019 Sep 807d7d11: starred D, right A (solution names it).
- nda/grammar/2019 Sep bf5a12ea: starred D, right A (solution names it).
- nda/grammar/2019 Sep d914074d: starred B, right C (solution names it).
- nda/grammar/2019 Sep e1043ef6: starred A, right B (solution names it).
**grammar C08 (agreement)**
- nda/spotting-errors/2021 Sep 99ecdfee: key A, right D (No error): with "or" the verb agrees with nearer "forces", "are" correct.
- Doubtful (variant): 2022 Apr e511cfcd (company ... have ... their), grammar practice a46dec9a (committee were divided, keyed plural), 2022 Apr e0862ca9 (The Olympic Games reflects keyed error), 2026 Apr 831abf6d (keyed "on the weekend"; British "at the weekend").
**grammar C03 (conditionals)**
- nda/grammar/2024 Sep 5b4141d1 and practice eda45fa3: keyed B "I wouldn't buy that dress"; A "I shouldn't buy that dress" also correct British English. Two answers.
- nda/fill-in-the-blanks/2017 Sep 46a288a2: "He looks as if he ___ weary" keyed were; "is" also standard when it seems true. Two answers.
- nda/fill-in-the-blanks/2021 Apr ebe34b3e: "I wish I ___ her before we met" has no right option (needs had known); own solution says so.
**grammar C11 (modals)**
- nda/grammar/practice ad66a6e5: "tend to be" keyed "bare infinitive"; it is a to-infinitive, and no option (noun, verb, preposition) is right. Wrong key / broken options.
**grammar C10 (reported speech)**
- nda/grammar/practice 39aaf7b2: keys "she was going to see his son"; should be "her" (ea03c380 keys it right). Wrong key.
- nda/grammar/practice 704c367c: keys "why he didn't attend"; exam rule gives "why he had not attended". Doubtful.
- nda/grammar/practice 243cfa6e: keys "how long the journey would take" for "does the journey take"; shift rule gives "took". Wrong key.
- nda/grammar/practice 9b3ede98, ff9a8129: keep "this medicine"; papers' rule gives "that medicine". Doubtful.
- nda/grammar/2025 Apr 1e55154c: keys "Nitin wondered before his brother that it was a beautiful painting": odd English; no standard "exclaimed that" option. Doubtful.
- nda/grammar/2026 Sep e9238fc7: keys pair II ("the sun rose in the East") as wrong; Swan allows the shift. Variant.
- nda/grammar/practice 7fb57644, f3333ae6: key "his parents took a walk every day"; still-true habit may keep its tense. Variant.
**spotting-errors C01**
- nda/spotting-errors/2019 Apr 182609ae: key B, right D (No error): Caxton brought printing to England under Edward IV (1476); sentence grammatical. Wrong key.
- nda/spotting-errors/2018 Apr 34b3e452: key B; error more likely (c) "he made" → "he had made". Doubtful.
**fill-in-the-blanks C01**
- nda/fill-in-the-blanks/practice 20801fd2: "helped to ____ the tense situation" keyed "diffuse"; right word "defuse", not among options; own solution admits it. Broken row.
- nda/fill-in-the-blanks/2018 Apr 55e4b34a: "ghastly accident" row; "nasty" also arguable. Doubtful.
- nda/grammar/2025 Sep 33d5be13: option C "where she was the week before" arguable (a past simple often stays in speech, Swan). Doubtful.
- nda/spotting 2026 Apr 3425024c: keys "yesterday" in reported speech; ambiguous, nothing says when the speaker saw Arnab. Doubtful key.
- nda/spotting 2022 Sep 47871fa7: solution says "should be had met"; key right but plain past "met" equally correct. Solution fix.
**spotting C02 agreement**
- nda/spotting-errors 2018 Sep f2c2d631: starred B, right C (who has written -> who have written). Not a shift (No error still D): key marked the subject's part; solution's own fix is in (c).
- nda/spotting-errors 2018 Sep fe916524: starred A, right B (owns -> wins). Shifted key.
- nda/spotting-errors 2021 Sep 51db6291: starred A, right C (starts on April -> start in April); solution says (a) but describes (c).
- nda/spotting-errors 2021 Sep 99ecdfee: starred A; doubtful: with "or" verb follows nearer "forces", "are" correct, looks No error.
- nda/spotting-errors 2026 Apr 831abf6d: doubtful: key rests on at/on the weekend (British vs American).
- nda/spotting-errors 2022 Apr e511cfcd: doubtful: "A company of soldiers ... have" keyed wrong; British English allows plural with collective noun.
- nda/spotting-errors 2022 Apr b3011922: keys singular 'their' (Every person ... for their convictions) as the error; Swan/Oxford/Cambridge accept it. Doubtful key.
**spotting C06 sentence improvement**
- nda/spotting-errors 2017 Apr 2babf6b2: "bought spectacles" defensible as is vs key "a pair of spectacles". Doubtful.
- nda/spotting-errors 2017 Apr 369e174d: "in their home" defensible vs key "at home". Doubtful.
- nda/spotting-errors practice e3f569c8: "If you will come with me" keyed No improvement. Doubtful.
**spotting C05 word choice**
- nda/spotting-errors practice e136e304: keys "different to" as error; British English accepts it. Doubtful.
- nda/spotting-errors practice 63b7529d: keys "angry at me" as error; dictionaries accept it. Doubtful.
- nda/spotting-errors practice 99b120e1: keys "by foot"; dictionaries record it. Doubtful.
- nda/spotting-errors practice cc595ad5: part right but correction "is fewer" wrong; should be small/smaller. Solution fix.
- nda/spotting-errors practice ee81c182: keys No error on "not only on ... but on" without also; Wren & Martin want but also. Doubtful.
**spotting C04 articles/pronouns**
- nda/spotting-errors practice ae59ac1e: keys singular their (every one of my boys ... their). Doubtful.
- nda/spotting-errors practice 8d266b10: keys "One should keep his word" as error; one ... his is an accepted variant. Doubtful.
- nda/spotting-errors practice f6638650: keys "It was him who"; "him" accepted usage. Doubtful.
- nda/spotting-errors 2022 Sep 948299ed: key (b) "a honest" right, but (c) "viewed as basic right" also lacks "a": two errors.
- nda/spotting-errors practice 744a01dc: "I and Gopal" is courtesy, not grammar. Doubtful.
- nda/spotting-errors practice fc13ba88: "the same dog which" rests on an old same...that rule. Doubtful.
- nda/spotting-errors 2017 Apr 79fc855f: keys "cut a sad figure" -> sorry; "cut a sad figure" is an attested variant (MW: cut a fine/dashing figure). Doubtful.
- nda/spotting-errors practice 613540ca: key right (A) but directions pasted from a parts-of-speech question; should be sentence-improvement directions. Typo/formatting.
- nda/spotting-errors practice 9bf63108: keys "comprised of" as wrong; passive "be comprised of" accepted by Oxford. Doubtful.
- nda/cloze-test baf07fe6: "Some of ____ changes" keyed these; "those" also arguable. Doubtful.
- nda/fill-in-the-blanks 2018 Sep 02efa4e6: key "called off" but "put off" fits as well (match postponed for weather); solution only says "fits better". Doubtful.
**rearrangement C02 PQRS**
- nda/sentence-rearrangement 2026 Sep 51f7d286: key right, but solution's reason ("R is the only bare noun phrase") false: S is one too; sense picks R. Solution fix.
- nda/sentence-rearrangement ce79630f: key R Q P S, but R S Q P also grammatical (agent phrase moves). Doubtful (second order not offered).
- nda/sentence-rearrangement 07e85585: key Q R P S, but Q R S P also works. Doubtful (second order not offered).
**rearrangement C03 paragraph**
- nda/sentence-rearrangement 2018 Sep bfe74abe: key C (QSPR), right B (RSPQ); its own solution derives RSPQ. Wrong key. Also a sentence-part item misfiled under Paragraph Sequencing (wrong-taxonomy).
- nda/sentence-rearrangement 2019 Apr 0b7f66d0: key D (SRPQ), likely A (SPRQ): "For example, we are unable to manage our machines" illustrates S. Doubtful.
- nda/sentence-rearrangement 2018 Apr 8706b7c5: key A (PQRS); natural order Q P S R not offered. Defective row.
- nda/sentence-rearrangement 2025 Apr c28d59c1: key PRSQ, but PRQS reads as well. Doubtful.
- nda/sentence-rearrangement 2025 Apr 1735953a: key PQSR, but PQRS (option C) reads as well. Doubtful (two answers offered).
- nda/sentence-rearrangement 2018 Sep 3993742d, 8b311f0d, 8ff5dd3d, 9893b5c2: sentence-part items misfiled under Paragraph Sequencing. Wrong taxonomy.

## PYQ Vault errata from MH HSC Computer Science, FILED 2026-12-24

Found while drafting and fact-checking wave 5 (PLAN.md "NDA General Ability and Computer Science"). **Filed 2026-12-24**
(owner: "Yes, file the CS errata too"): 4 `question_reports`, category incorrect-solution, status open.
- mh-hsc-12/8051-microcontroller/2024 March d0de807d: advantage "data moves inside the chip, so it is faster" reads as
  if a microcontroller outruns a microprocessor; scope it to fewer chips and external transfers.
- mh-hsc-12/networking/2023 March 1dae5a46: WAN "owned by many organisations" should be "often owned by many".
- mh-hsc-12/8085-microprocessor/2026 March ad2f104d: maskable interrupts "masked by SIM"; SIM masks only RST 7.5, 6.5
  and 5.5, not INTR.
- mh-hsc-12/8085-instruction-set-and-programming/2026 March 572e8387: DAA taught as a general hex-to-BCD converter; it
  only adjusts a BCD sum (1AH alone gives 20H, not 26H; checked with `verify/i8085.py`).

Not filed: the solutions of ecb540a9, 765781ed and e132ffd6 write hex constants that start with a letter without a
leading 0 (`LXI H, C20FH`); an assembler reads those as labels, but the textbooks print them that way.

## Two stale tests, failing on main before NDA GAT (logged 2026-12-24)

- `supabase/tests/seed.db.test.ts` "stores a concept's translation with its remediation and solutions": its subqueries
  read `misconception_translations` (and `item_translations`) with `lang = 'hi'` across the whole database, not the test
  chapter, so once real Hindi lessons were seeded they return many rows ("more than one row returned by a subquery").
  Fix: join through `concepts` to the test chapter `${T}`, as the `TR` query beside it does.
- `e2e/golden-path.ts` expects MHT-CET to have Maths, Physics and Chemistry only; MHT-CET biology shipped 2026-12-23
  (9acbe72). Fix: add Biology (Std XI, Std XII) to the expected subjects.

**Fixed 2026-12-27** (75e4bb6, 8bc3dfa): the seed test passes (21/21). The golden-path check matches the MHT-CET page's
headings (read from the page); a full golden-path run was blocked that day by a slow network to Supabase (2-9 s a
request, course pages 20-55 s), so rerun `npm run e2e` once the network is back to normal.

## NDA Polity and Economics in the PYQ Vault export (logged 2026-12-24)

NDA's Polity and Economics chapters are in the course but not in `PYQVAULT_TARGETS`: PYQ Vault's bundle reader refuses
a course whose subject is not a Learn subject (`src/lib/learn/bundle.ts`, `isLearnSubject`), which would block the whole
import. Needs, on PYQ Vault's side, `polity` and `economics` in `LearnSubject` and `BANK_SUBJECTS` ("Polity",
"Economics"); then add `{ course: "nda", exam: "nda", subject: "polity" }` and the economics one here. Course chapter
titles are already PYQ Vault's names. The same applies to History, Geography, English and Computer Science as they come.
PLAN.md "NDA General Ability and Computer Science".

## Backfill ledger: biology gap concepts for MH Board and MHT-CET (logged 2026-12-23)

Built for NDA, CBSE Class 11 and NEET (PLAN.md "Biology gaps: NDA and CBSE Class 11"); MH Board and MHT-CET are pinned
to their book concepts with `book()` in the five chapters that gained them. Candidates, each needs a check of the
Balbharati book's sections (PYQ Vault's `mh-sb-11`/`mh-sb-12` subtopics) before covering it:
- Cell Structure C08, cell theory and the microscope: the Std XI book's Ch.5 likely opens with the cell's discovery and
  the cell theory. The likeliest to apply.
- Control and Coordination C11, hormones of the heart, kidney and gut: check the Std XII book's endocrine section.
- Human Nutrition C07 (vitamin names, minerals, diet), Human Health C09–C10 (more diseases, vectors), Plant Growth C09
  (tropisms): NDA general science; probably not the book's, decline unless a section names them.

## Backfill ledger: figures in the text subjects (logged 2026-12-24)
Owner: "visualization should have been the major component" of the lessons. Count on main: biology 0 figures
in 245 concepts, history 0 in 39, polity 0 in 26, economics 0 in 3 (maths 6.1 a concept, physics 3.7,
chemistry 0.6). Cause: the briefs ruled figures out (agent-brief-gat.md "No maths and no figures";
agent-brief-biology.md "No anatomical drawings", and even its allowed graphs, pyramids, pedigrees and cycles
were never drawn), and the figure engine draws only coordinate geometry: no boxes, filled shapes, maps or
pictures. Every concept already has a `visualSpec` sentence saying what it should show (history: 28 of 39
are maps). Status: review given to the owner 2026-12-24; nothing changed yet.
Owner, 2026-12-24: use free library images for the complicated biology figures. Checked: PYQ Vault has no image
library; Digital_Marketing_AI takes Wikimedia Commons photos by hand, Public domain or GODL-India only, each with
credit and source in code (remotion/src/lib/poem001.ts). A Commons probe found public-domain diagrams for some topics
(chloroplast 8 of 12, female reproductive system 10 of 12) but mostly CC BY-SA elsewhere (heart 11 of 12, nephron 7 of
12); Commons answered 429 after about 20 quick queries, so searches must be paced.
Owner, 2026-12-24: also consider textbook images and PYQ Vault's notes images. PYQ Vault notes hold 577 hand-built
React SVG diagrams (`Question_Bank/src/app/notes/_components/visualizations/`), our own work: about 91 biology
(HpHeartChambers, HpNephronSchematic, NeetNeuronStructure, ReproFlowerStructure, ImatSarcomere, NeetZScheme,
NeetCalvinCycle, NeetEmbryoSac, ...), 29 geography (Clim*, Esl*, Ocn*, Igp*), 3 economics, none for history. Some are
thin for Std XII (the nephron labels only "Tubule"), so each is a starting point checked against the book. NCERT and
Balbharati figures are copyrighted ("no part ... reproduced without prior permission"): use the book for which parts
and labels to show, never copy or crop its picture.
Owner decision, 2026-12-24 (after that note): "We can use textbook pictures. These are the pictures students actually
have to draw in exam. Also this is for education." The Balbharati Biology chapter PDFs are local
(Std XII: `C:\Vilas\LWS_Pune\NDA_Subjects_Content\Subjects\State-Board\04. 12th\Biology\NN_*.pdf`; Std XI: `BIO11` in
`Question_Bank/scripts/mh-sb-11/config.ts`); their labels are PDF text over the art, so a crop of the page rendered at
2-3x is sharp (checked on Fig. 8.18/8.19, heart). PYQ Vault's BIOLOGY_FIGURE_BRIEF.md crops by page-fraction boxes,
about 43 book figures so far (the rendered pages are no longer on disk). Each figure carries its credit ("Balbharati Std
XII Biology, Fig. 8.18") and a source field, so every textbook figure can be switched off at once if ever needed.
Owner, 2026-12-24, after the pilot sheet: "draw our own, if they are not good then free publicly available and lastly
textbook. This will help minimise copyright issues." The Photosynthesis pilot was redrawn on that basis.

Owner, 2026-12-24, after seeing the redrawn Photosynthesis figures next to the book's: "we may have to use books one
until a better AI model comes which can handle such complex images." The 12 textbook crops are back; our own drawings
stay for timelines, maps, simple flowcharts and charts (Medieval India, the Z-scheme). Redrawn set kept at `e3cc7ac`.
**Revisit** when a newer model can draw anatomy and many-label pathways at book quality: retry from `e3cc7ac`.

**Backfill candidate: check shipped drawings against the book (logged 2026-12-24).** The Photosynthesis pilot's
first drawings were correct but much thinner than the book's figures (9 of 12 short of labels, 2 wrong facts) until
they were compared side by side; AUTHORING rule 30 now requires that check before a drawing ships. Not yet applied to
figures already live: physics and chemistry diagrams (ray diagrams, circuits, apparatus, structures) that stand for a
book figure. Maths coordinate figures are drawn from the question, not from a book figure, so they are out of scope.
Needs a 360 and the owner's OK before any shipped chapter is touched.

**Future: 3D figures you can turn (owner, 2026-12-24: "We need to think about 3d rotatable images as well in
future").** Not started; plan and confirm before building. Nothing 3D exists yet in Concept Ladder or PYQ Vault notes
(no three.js, WebGL or CSS 3D). Where it would help most: maths XII 3D geometry (lines, planes, direction cosines,
vectors), chemistry shapes (VSEPR, hybrid orbitals, stereo-isomers, crystal lattices), physics (fields, the right-hand
rule, rotating bodies), biology (DNA helix, the chloroplast, organs). Two routes to weigh: (a) our own figure kind with
3D points drawn as SVG through a projection you drag to turn, no new package, good for lines, ball-and-stick molecules
and lattices, with the current labels and steps; (b) WebGL through three.js for shaded solid shapes (a new dependency,
loaded only on slides that use it). A start view that teaches on its own (phone, print, reduced motion); turn by
keyboard as well as by drag; alt text as now.

## Backfill ledger: figures in physics, chemistry and maths (logged 2026-12-29)
Concepts with no lesson figure on main: chemistry 258 of 276, physics 152 of 291, maths 224 of 621 (many of maths'
need none). Owner, 2026-12-29: do all of PCM, wave by wave, without a stop per wave. Done: the pilot (Chemical
Bonding, 8 concepts); waves 1 to 4 (all of chemistry), 5 (electricity and magnetism), 6 (waves, optics, modern physics) and 7 (mechanics
and heat: all of physics now) and 8 (39 maths chapters, where a picture teaches), drawn from the lesson text, not checked
against textbook pages. **Complete 2026-12-30.** 137 maths concepts still have no figure, on purpose: they are algebra on
the page and a picture would add nothing (all of Matrices and Binary Numbers, most of Indefinite Integration, the Binomial
Theorem, Logarithms, factorising, rationalising, the shortcut methods for a mean, parts of Financial Planning).

**A formula too wide for a phone (found 2026-12-30, needs the owner's OK).** Thermodynamics C05's worked example,
step 1, is one unbreakable formula (`W = nRΔT = 1 × 8.314 × 20 ≈ 166.3 J`), so the whole page scrolls sideways at 390 px
(444 px wide). Fix: split it into two `$...$` pieces so it can wrap. Same words, no change of meaning.

**Lesson text to check (found 2026-12-30, needs the owner's OK).** Transition Elements C09 says nobelium is "the only
actinoid with a +2 state"; Md²⁺ and Am²⁺ are known too. Likely fix: "the only actinoid whose usual state is +2".

**Worked examples on phones do not follow the newest step (found 2026-12-30, needs the owner's OK).** `LessonStage.tsx`
scrolls the newest point and its figure into view on points slides only (`ul[aria-live]`). A worked example's steps are
an `ol`, so on a phone a long one leaves the newest step or the figure below the fold until the learner scrolls (up to
about 300 px, every subject with worked figures). Fix: let the same effect follow the last step of a worked slide.

**A single star is eaten as italics (found 2026-12-29).** Chemical Bonding C08's five bare `π*` are fixed (`$\pi^*$`)
and `validate.ts` now refuses a star with no partner. Left for the owner's OK, listed in `LONE_STAR_KNOWN`: HTML C02's
worked example, "Yuvraj 183*" (prompt and step 2, students see it), and two teacher-only misconception labels (C++ C02
"Thinks * has higher precedence", Groups 16-18 C04 "the two pi* electrons of O2").

## Backfill: 53 chapters have a figure that opens empty (logged 2026-12-30)
On a points or worked slide these figures draw nothing at step 1, so the learner first sees an empty frame. New content
can't do it: `validate.ts` rejects it (`EMPTY_OPEN`). The chapters live before the rule are listed in
`EMPTY_OPEN_KNOWN` there. Fix: give each such figure something at step 1, then take its chapter off the list. Figures
only, no lesson text. Needs the owner's OK.

## Figure toolkit: `box` height in charts (logged 2026-12-24)
`FigureView.tsx` draws a `box` with one scale for both sides (`[el.w * f.scale, el.h * f.scale]`). With `axes` set and
a y range unlike the x range (a chart with years across and per cent up), the box comes out a thin pill. Found in NDA
geography (wave 3); the lessons drew chart rectangles as four-corner `area`s instead (agent-brief-gat.md). Fix: scale
`h` by the y scale when the figure has axes, with a test, then check every live figure that uses `box` with `axes`
(none known; the free-layout diagrams use equal scales and are unaffected).

## Also parked (details in PLAN.md)

- Staff reset a student's password (PLAN.md Phase 2, "Later"). Self
  sign-up with Google shipped 2026-10-20 (RUNBOOK 2b.9).
- Merge a guest's progress into an existing Google login. Today a guest who
  continues with a Google account that already has a login switches to that
  login and leaves the guest's progress behind (parked 2026-10-20).
- Teacher present mode; "ask the class" live polls (PLAN.md "Teachers").
- CAPTCHA on guest sign-in and cleanup of inactive guests before a public
  launch (PLAN.md "Follow-ups").
