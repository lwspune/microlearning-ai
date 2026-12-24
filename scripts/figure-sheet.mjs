// Contact sheets of every figure on the review pages of the given concepts, light and dark.
// Usage: node scripts/figure-sheet.mjs <outDir> <chapter> <slug>...   (needs `npm run dev` on :3000)
// RUNBOOK 3 step 7: one sheet per concept and scheme; figures are too small to judge in a full-page shot.
// At most SLOTS runs render at once (parallel agents each opening Edge ran the machine out of memory on 2026-12-25):
// a run waits for a free slot directory in TEMP; a slot older than 15 minutes is taken as abandoned.
import { mkdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";

const SLOTS = 3;
const [outDir, chapter, ...slugs] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });

async function takeSlot() {
  for (;;) {
    for (let i = 0; i < SLOTS; i++) {
      const dir = join(tmpdir(), `figure-sheet-slot-${i}`);
      try {
        mkdirSync(dir);
        return dir;
      } catch {
        try {
          if (Date.now() - statSync(dir).mtimeMs > 15 * 60 * 1000)
            rmSync(dir, { recursive: true, force: true });
        } catch {}
      }
    }
    await new Promise((r) => setTimeout(r, 5000));
  }
}

const slot = await takeSlot();
const release = () => rmSync(slot, { recursive: true, force: true });
process.on("exit", release);
process.on("SIGINT", () => process.exit(130));
const failed = [];
const browser = await chromium.launch({
  executablePath:
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
});
try {
  for (const scheme of ["light", "dark"]) {
    const ctx = await browser.newContext({
      viewport: { width: 420, height: 900 },
      deviceScaleFactor: 2,
      colorScheme: scheme,
    });
    const page = await ctx.newPage();
    for (const slug of slugs) {
      try {
        // "load", not "networkidle": while other edits hot-reload the dev server the network never goes quiet.
        await page.goto(`http://localhost:3000/review/${chapter}/${slug}`, {
          waitUntil: "load",
          timeout: 120000,
        });
        await page.evaluate(() => document.fonts.ready);
        const figs = page.locator("figure");
        const n = await figs.count();
        const shots = [];
        for (let i = 0; i < n; i++) {
          const f = figs.nth(i);
          await f.scrollIntoViewIfNeeded();
          const cap = (await f.locator("figcaption").innerText())
            .split("Alt text:")[0]
            .trim();
          const heading = await f.evaluate((el) => {
            let s = el.closest("section");
            const h = s?.querySelector("h2")?.textContent ?? "";
            const item =
              el.closest("article,li,div[id]")?.querySelector("h3")
                ?.textContent ?? "";
            return `${h} ${item}`.trim();
          });
          const png = await f
            .locator("svg")
            .first()
            .screenshot({ animations: "disabled" });
          shots.push({
            png: png.toString("base64"),
            cap: `${heading} · ${cap}`,
          });
        }
        const sheet = await ctx.newPage();
        await sheet.setViewportSize({ width: 1600, height: 900 });
        const bg = scheme === "dark" ? "#111" : "#fff";
        const fg = scheme === "dark" ? "#ddd" : "#222";
        await sheet.setContent(`<body style="margin:12px;background:${bg};color:${fg};font:13px system-ui">
      <h1 style="font-size:18px">${slug} · ${scheme} · ${n} figures</h1>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
      ${shots.map((s) => `<div><img style="width:100%;border:1px solid #888" src="data:image/png;base64,${s.png}"><div>${s.cap}</div></div>`).join("")}
      </div></body>`);
        await sheet.screenshot({
          path: join(outDir, `${slug}-${scheme}.png`),
          fullPage: true,
        });
        await sheet.close();
        console.log(slug, scheme, n);
      } catch (e) {
        failed.push(`${slug}-${scheme}`);
        console.log(
          "FAILED",
          slug,
          scheme,
          String(e.message ?? e).split("\n")[0],
        );
      }
    }
    await ctx.close();
  }
} finally {
  await browser.close();
}
if (failed.length) {
  console.log("not rendered:", failed.join(" "));
  process.exitCode = 1;
}
