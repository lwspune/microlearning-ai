# Figure backfill: drafter and checker notes

Branch `figures-backfill`. Each chapter below was committed as a draft, before the check against the book. Before merging, every chapter still needs: (1) a render of every slug, light and dark (`node scripts/figure-sheet.mjs <out> <chapter> <slugs...>` against a dev server on :3000), (2) a check agent against the book, (3) my sheet review, (4) typecheck, tests and content:verify.

**Brief fix needed:** the Std XI book's PDF page = book page + **10**, not + 9 (animal-tissue drafter: the chapter is on PDF pages 126 to 136). Check one page before relying on either offset, then fix `verify/agent-brief-figures.md`.

## Render status

| Chapter | Concepts | Rendered (light) | Unrendered or fixed after the last render |
|---|---|---|---|
| biodiversity-conservation | 6 | all | none; checker done (below) |
| organisms-populations | 6 | all, before fixes | organism-environment, responses-adaptations, population-growth, negative-interactions |
| plant-tissues | 7 | all, before fixes | C02–C07 small label fixes (all 7 need a re-render) |
| plant-growth-mineral-nutrition | 9 | none | all 9 |
| animal-tissue | 8 | 6 | muscular-tissue, frog; cell-junctions moved nuclei |
| enhancement-food-production | 10 | none | all 10 |
| reproduction-in-animals | 12 | none (crops checked at 390 px) | all 12 |
| cell-structure | 8 | none | all 8 |
| inheritance-and-variation | 11 | none | all 11 |
| molecular-basis-of-inheritance | 10 | none | all 10 |
| origin-and-evolution-of-life | 8 | all | hardy-weinberg, natural-selection, theories-of-evolution, human-evolution (fixes) |
| plant-water-relation | 8 | all (2 dark) | diffusion-osmosis, dpd-water-potential, root-absorption, transpiration, stomata (fixes) |
| human-health-diseases | 10 | none | all 10 |
| biotechnology | 10 | none | all 10 |
| ecosystems-energy-flow | 7 | none | all 7 |
| morphology-flowering-plants | 8 | all light | stem, inflorescence, dicot-seed, floral-formula-families (fixes) |
| respiration-circulation | 10 | none | all 10 |
| control-coordination | 11 | none | all 11 |
| reproduction-in-plants | 12 | asexual-reproduction only | the other 11 |
| cockroach | 7 | 6 | female-reproduction; open-circulation and tracheal-respiration (late fixes) |

## Readability risks to judge on the render (drop the crop if unreadable at 390 px)

- enhancement-food-production C04: Fig. 11.9 lac cycle, labels about 7 px.
- molecular-basis-of-inheritance C06: Fig. 4.13 codon dictionary, about 9 px. C04: replication-fork crop marks shifted by hand by 0.164; confirm they sit on Leading strand, Lagging strand, Okazaki fragments.
- inheritance-and-variation C01: Pea Plant Traits table, about 9 px.
- human-health-diseases: Fig. 10.12 and the whole Fig. 10.5, 8–9 px; C09 bacterial table has about 20 boxes.
- respiration-circulation: heart crops Figs. 8.19, 8.20, 8.21, about 9 px.
- control-coordination: Figs. 9.9 and 9.32, about 9 px; tight boxes on C11 idea, C05, C03 tree.
- cell-structure: centriole/axoneme rings (C07 worked), wall growth (C03), microscope schematics (C08).
- reproduction-in-plants C10: Fig. 1.16(H) tall crop (ratio 0.70). C04: generative-cell mark position estimated.
- morphology-flowering-plants C01: Fig. 9.5 may swap its Fusiform and Conical labels; only Napiform marked.

## Checker: biodiversity-conservation (done; MUST-FIX none)

SHOULD-FIX, all in its `figures.ts`:
1. `ozoneShield` (C06 idea, step 3): "heat trapped" sits under the ozone box and reads as "ozone traps heat". Change the text to "trapped by CO₂, CH₄" and the alt to "...trapped back down by CO₂ and CH₄".
2. Fig. 15.10 crop (C06 Greenhouse effect): add a step-2 mark on "Natural Greenhouse Effect" (point 2 has none); optionally step 3 on "Human Enhanced Greenhouse Effect".
3. Optional: C03 "People and traditions" India map of sacred groves (Khasi and Jaintia hills, Western Ghats, Aravalli, Bastar and Chanda, Sarguja; book p. 329); C03 worked 3-box chain (seeds in cold store, outside habitat, ex situ).

## Book vs lesson text (lesson text unchanged; candidates for review, not errata yet)

- plant-tissues: the book numbers two figures "Fig. 8.17" (monocot stem p. 93, dicot leaf p. 94). Fig. 8.2 draws no root cap.
- animal-tissue: the book has no frog section, so C08's figures are all own drawings from the lesson text; "from lungs" on the left atrium is not in the lesson text.
- enhancement-food-production: C10 IARI vegetables beyond carrot, spinach, bitter gourd, tomato are not in Balbharati; C08 Rhodospirillum not in the book; C02 the book files Candida utilis under yeast.
- reproduction-in-animals: C01 worked example says the planarian is cut in three; the book's picture shows two.
- cell-structure: the book says Robert Brown found the nucleus in 1881 (lesson 1831, historically right); the book says compound microscopes magnify "1000 times or more" (lesson about 1500×).
- molecular-basis-of-inheritance: C09 "<2% codes for proteins" and SNPs, and C10 PCR, are outside the book (not against it).
- origin-and-evolution-of-life: C02 lesson's analogous example is butterfly and bat; the book uses butterfly and bird.
- plant-water-relation: C05 factors of transpiration are not in the book's text.
- human-health-diseases: C06 the book says B cells differentiate in gut-associated bursal lymphoid tissue; the lesson says they mature in the bone marrow. C08 the book lists caffeine only as a carcinogen.
- biotechnology: the book never gives Hind III's site (lesson's AAGCTT is NCERT's); the book uses PstI where the lesson uses Pvu I; the book calls Phaseolus vulgaris "adzuki bean" (wrong).
- ecosystems-energy-flow: C04 point 3 "Decomposers outnumber every level" while the book says decomposers have no place in pyramids. Carbon and phosphorus cycles leave out some book labels (Sunlight, Organic carbon, Human uses, Rain).
- reproduction-in-plants: C05 the book's functional megaspore wording ("lowest one towards centre of nucellus") vs the lesson's "chalazal one survives".
- cockroach: Fig. 11.11 says "Anterior aorta" where the lesson says dorsal aorta (the book's text uses both).
- morphology-flowering-plants: the book's seed text does not mention the micropyle (C07).

## Lesson-text questions for the owner (raised by the check agents)

**Settled 2026-12-25 (owner: "book wins for that exam"; MH Board book for MH Board + CET, NCERT for NEET, CBSE, NDA;
AUTHORING.md rule 31).** Changed to the book: fungi 4 classes (Deuteromycetes), Euglena two flagella, protist headings,
Monera budding/conjugation, light microscope 1000x or more, analogous butterfly and bird (or bat), planarian two
pieces, osteoporosis causes (sex hormones, thyrocalcitonin). Both versions labelled: Brown's nucleus (1831/1881),
where B cells mature (bone marrow / bursal lymphoid tissue), China-rose and cobra beside NCERT's examples, Primata /
Primates. No change where the book's text agrees with the lesson (13% vs 1.3%, 75 vs 55 mm Hg, atlas, T tubule,
respiration slips, banyan) or the point is only a figure caption (Linder, two Fig. 14.3s, Cnidaria grade).
**2026-12-27:** the four "both versions" facts now show per course (`byBook`, AUTHORING rule 31): MH Board and CET
students see the MH Board book's version, NEET, CBSE, NDA and JEE students NCERT's, students from no course both,
labelled. The cell-structure timeline figure keeps its "MH book: 1881" label (figure labels show text as it is).


- reproduction-in-animals C01 worked example says the planarian is cut into three pieces; the book's picture (now
  also the Methods drawing) shows two.
- origin-and-evolution-of-life C02: analogous example butterfly and bat (lesson) vs butterfly and bird (book).
- human-health-diseases C06: B cells "mature in the bone marrow" (lesson) vs bursal lymphoid tissue (book).
- inheritance-and-variation: the book's own text says "13 percent" for yellow-white where its figure says 1.3% (book
  error; lesson right).
- cell-structure C08: Brown found the nucleus in 1831 (lesson, historically right) vs 1881 (book p. 46: book error).
- cell-structure C08: light microscope "up to about 1500x" (lesson) vs "1000 times or more" (book p. 44).
- cell-structure C06: Fig. 5.18 labels "A-C Linder", a misprint for linker (inside the crop; alt says linkers).
- systematics C05: 3 classes of fungi (lesson) vs 4 in the book (adds Deuteromycetes, e.g. Alternaria).
- systematics C04: Euglenoids under "plant-like" with Chrysophytes (lesson); the book gives Dinoflagellates and Euglenoids their own headings.
- living-world C05: examples man/housefly/mango/wheat (lesson, NCERT) vs China-rose/cobra (book Table 2.2); book spells Primates, lesson Primata.
- systematics C04: Euglenoids "a flagellum" (lesson) vs two flagella, one short one long (book); book also has fungus-like protists (Myxomycetes).
- systematics C03: Monera reproduce by binary fission (lesson) vs binary fission or budding, rarely conjugation (book).
- kingdom-animalia C02: the book never states Cnidaria's grade; the drawing says "tissue level" (standard, lesson implies it).
- living-world C03: banyan board in Fig. 1.2 says 'more than 250 years'; caption and lesson say 255.
- respiration-energy-transfer: book chart says fructose-1,6-diphosphate (text and lesson: bisphosphate); book text calls citric acid "(5c)" (it is 6C, as Fig. 13.1); alcoholic-fermentation equation p.153 shows one CO2 for two. Book slips, lesson right.
- skeleton-movement C04: atlas "spinal cord behind" (lesson, right) vs book p. 203 "spinal cord passes through anterior compartment" (book contradicts its own Fig. 16.39).
- skeleton-movement C06: "excess parathormone draws calcium out of bone" (lesson) is not in the book's osteoporosis causes (estrogen, vitamin D, calcium, sex hormones, thyrocalcitonin).
- excretion-osmoregulation C03: book Fig. 15.6 labels blood pressure 75 mm Hg; book text p.182 and lesson give GHP 55 (figure slip). Fig. 15.8 captioned 17.8.
- human-nutrition: the book prints two figures as Fig. 14.3 (histology of alimentary canal p.164; liver and pancreas p.165).
- skeleton-movement C02: book Chart 16.5 says 'T tubule releases Ca++'; lesson says sarcoplasmic reticulum (book text agrees with lesson).
