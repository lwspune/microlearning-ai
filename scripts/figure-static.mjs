// Contact sheets of a chapter's figures without the dev server: each lesson's idea, formal, worked and question
// figures drawn whole by FigureView and photographed in Edge. Fast and light on memory; figure-sheet.mjs still shows
// them on the real pages.
// Usage: node scripts/figure-static.mjs <outDir> <chapter> [C01 C02 ...] [--dark]
import { mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium } from "playwright-core";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const args = process.argv.slice(2);
const dark = args.includes("--dark");
const [outDir, slug, ...ids] = args.filter((a) => a !== "--dark");
if (!slug) throw new Error("usage: node scripts/figure-static.mjs <outDir> <chapter> [C01 ...] [--dark]");
mkdirSync(outDir, { recursive: true });

const vite = await createServer({ server: { middlewareMode: true, watch: null, hmr: false, ws: false }, appType: "custom", resolve: { tsconfigPaths: true }, optimizeDeps: { noDiscovery: true }, logLevel: "error" });
const { FigureView } = await vite.ssrLoadModule("/src/figures/FigureView.tsx");
const chapter = Object.values(await vite.ssrLoadModule(`/src/content/chapters/${slug}/index.ts`))[0];
const css = readFileSync("src/app/globals.css", "utf8");
/** The colour variables of one scheme: the first `:root` block, then the dark one on top of it. */
const vars = [...css.matchAll(/:root\s*{([^}]*)}/g)].map((m) => m[1]);
const picture = (src) => `data:image/webp;base64,${readFileSync(join("public", src)).toString("base64")}`;

const browser = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
try {
  const page = await browser.newPage({ viewport: { width: 1680, height: 900 } });
  for (const c of chapter.concepts.filter((x) => !ids.length || ids.includes(x.id))) {
    const seen = new Set();
    const shots = [["idea", c.explanation.figure], ...c.explanation.formal.map((f) => [f.title, f.figure]), ["worked", c.explanation.worked.figure], ...c.items.flatMap((i) => [[`${i.id} stem`, i.figure], [i.id, i.solution.figure]])].filter(([, f]) => f && !seen.has(f.alt) && seen.add(f.alt));
    const cells = shots.map(([name, figure]) => `<div><div>${renderToStaticMarkup(createElement(FigureView, { figure })).replace(/href="(\/figures\/[^"]+)"/g, (_, s) => `href="${picture(s)}"`)}</div><b>${name}</b></div>`);
    await page.setContent(`<style>:root{${vars[0]}}${dark ? `:root{${vars[1] ?? ""}}` : ""}body{margin:8px;background:var(--background);color:var(--foreground);font:14px system-ui}svg{width:100%;height:auto}</style><h3>${slug} ${c.id}</h3><div style="display:grid;grid-template-columns:repeat(4,400px);gap:14px">${cells.join("")}</div>`);
    const path = resolve(outDir, `${slug}-${c.id}${dark ? "-dark" : ""}.png`);
    await page.screenshot({ path, fullPage: true });
    console.log(path, shots.length);
  }
} finally {
  await browser.close();
  await vite.close();
}
