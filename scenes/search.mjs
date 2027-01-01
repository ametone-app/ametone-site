// Import's search with Music Only and the globe, for Add Music.
import { browser, open, S, sleep } from "./lib.mjs";
const b = await browser();
for (const [name, width] of [["search", 820], ["p-search", 400]]) {
  const p = await open(b, { viewport: { width, height: 900 }, deviceScaleFactor: 2 }, "/#/import", { "ametone.surface": JSON.stringify({ surface: "solid", dark: 0 }) });
  const globe = p.locator("main button:has(.lucide-globe), main a:has(.lucide-globe)").first(); await globe.waitFor(); await sleep(1200);
  const clip = await globe.evaluate((e) => { const q = e.closest(".bg-surface").getBoundingClientRect(); return { x: q.x, y: q.y, width: q.width, height: q.height }; });
  await p.screenshot({ path: `${S}/out/${name}.png`, clip }); await p.close();
}
await b.close();
