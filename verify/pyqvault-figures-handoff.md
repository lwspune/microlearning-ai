# Figures for PYQ Vault's Learn tab: what PYQ Vault needs (2026-12-25)

Concept Ladder is adding figures to every biology lesson (31 chapters, Std XI and XII) and to the NDA GAT history,
polity and economics chapters (branch `figures-backfill`, then main). PYQ Vault takes lessons through
`npm run export:pyqvault -- <outDir>` here and `npm run learn:import -- --from=<outDir>` there.

1. **Renderer.** PYQ Vault's `src/components/learn/FigureView.tsx` draws none of the three element kinds these figures
   use: `box`, `area`, `image`. It also lacks the figure-level `credit: { text, from: "textbook" }`. Port them from
   Concept Ladder main:
   - commit a715c68 (box, area and image elements) and 3312137 (textbook figure helper, label marks, tap to enlarge);
   - files `src/figures/FigureView.tsx`, `src/content/types.ts` (`FigureElement`, `Figure.credit`) and
     `src/content/validate.ts`.
   Until then the biology figures cannot render there.
2. **Images.** Textbook crops are `image` elements with `src: "/figures/<chapter>/<name>.webp"`. Since 9893b7a the
   export copies every referenced file to `<outDir>/figures/...` (same paths) and lists them in `manifest.json`
   `images`. `learn:import` must copy them where PYQ Vault serves them, and rewrite `src` if that is not `/figures/...`.
3. **Credits.** A textbook figure's credit reads e.g. "Balbharati Std XII Biology, Fig. 8.18" (`from: "textbook"`); show
   it under the figure, as Concept Ladder does.
4. **Known gaps in the export.** `PYQVAULT_TARGETS` (`src/content/pyqvaultBundle.ts`) takes NDA maths, physics,
   chemistry and biology only, so the GAT subjects (history, polity, economics, geography, english,
   computer-science) are not exported. Concept Ladder adds targets once PYQ Vault names the exam and subject slugs they
   map to. NEET biology waits on PYQ Vault's Botany/Zoology split (SUGGESTIONS.md).
