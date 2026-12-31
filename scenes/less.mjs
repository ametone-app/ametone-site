// The app at its most decorated, then with one part of Minimal after the other left out: l-0.png to l-9.png and ml-*.
import fs from "node:fs"; import { B, D, P, S, browser, open, sleep } from "./lib.mjs";
const ORDER = [["numbers"], ["genres"], ["heart"], ["signs"], ["actions"], ["pictures"], ["glass"], ["colour"], ["background", "light"]];
const want = process.argv.slice(2), b = await browser(), O = S + "/out/"; fs.mkdirSync(O, { recursive: true });
for (const [k, size] of [["l", D], ["ml", P]]) if (!want.length || want.includes(k)) {
  const p = await open(b, size, "/#/library/all", { "ametone.surface": JSON.stringify({ surface: "frosted", dark: 0 }), "ametone.backdrop": JSON.stringify({ look: "aurora", accent: "custom", accentHue: 340 }) });
  const lists = await p.evaluate(async () => (await fetch("/playlists")).json()), id = (lists.items ?? lists.playlists ?? lists).find((x) => x.name === "Rainy Evening").id;
  for (let n = 0; n <= ORDER.length; n++) {
    await p.evaluate((hidden) => { localStorage["ametone.minimal"] = JSON.stringify({ mode: "custom", hidden }); }, ORDER.slice(0, n).flat());
    await p.goto(`${B}/#/library/playlist/${id}`); await p.reload(); await sleep(2300);
    const row = p.locator("main [role=list] [data-row-main]").filter({ hasText: "Clair de Lune" }).first(); await (k === "ml" ? row.tap() : row.click()); await p.mouse.move(-60, -60).catch(() => {}); await sleep(1200);
    await p.evaluate(async () => { const a = document.querySelector("[aria-label=Pause]"); a?.click();  document.querySelectorAll("div[style*='2147483647']").forEach((e) => e.remove()); document.activeElement?.blur(); }); await sleep(700); await p.evaluate(() => { for (const e of [document.documentElement, document.getElementById("app-main")]) e.scrollTo({ top: 0, behavior: "instant" }); }); await sleep(500);
    await p.screenshot({ path: `${O}${k}-${n}.png` });
  }
  await p.context().close();
}
await b.close();
