// Opens every page in a browser: errors, sideways scrolling, one title, names of controls, touch sizes, pictures, contrast,
// the films, and that nothing moves by itself with reduced motion. CHROME=<file> uses a browser that is there.
import { chromium } from "playwright";
import { readGuide } from "./read-guide.mjs";
import { serve } from "./serve.mjs";

const { url, stop } = await serve(), bad = [], note = (w, t) => bad.push(`${w}: ${t}`);
const b = await chromium.launch({ ...(process.env.CHROME && { executablePath: process.env.CHROME }), args: ["--mute-audio", "--autoplay-policy=no-user-gesture-required"] });
const PAGES = ["", "credits/", "none/", ...readGuide().docs.map((d) => `docs/${d.id}/`)], SIZES = { computer: { width: 1440, height: 900 }, phone: { width: 390, height: 844 }, small: { width: 320, height: 640 } };

/** In the page: what is wrong with it. */
const look = (touch) => {
  const out = [], vis = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }), on = (s) => [...document.querySelectorAll(s)].filter(vis), short = (e) => (e.ariaLabel || e.textContent.trim() || e.outerHTML).slice(0, 40);
  const wide = document.documentElement.scrollWidth - innerWidth; if (wide > 0) out.push(`${wide}px too wide`);
  // A phone beside steps starts and ends with them.
  if (innerWidth >= 768) for (const e of document.querySelectorAll(".beside")) {
    const s = e.querySelector(".steps").getBoundingClientRect(), f = e.lastElementChild.getBoundingClientRect();
    if (Math.abs(s.top - f.top) > 2 || Math.abs(s.bottom - f.bottom) > 6) out.push(`a phone is not as tall as its steps: ${Math.round(f.top - s.top)}, ${Math.round(f.bottom - s.bottom)}`);
  }
  if (on("h1").length !== 1) out.push(`${on("h1").length} titles`);
  for (const e of on("a,button,input")) if (!(e.ariaLabel || e.textContent.trim() || e.labels?.length || e.getAttribute("aria-labelledby"))) out.push(`no name: ${e.outerHTML.slice(0, 80)}`);
  if (touch) for (const e of on("a,button,summary,label:has(input)")) if (!(e.tagName === "BUTTON" && e.closest("label")) && e.getBoundingClientRect().height < 43.5 && !e.closest("p,dt,dd,li,td,h3,.sr-only,[data-codeblock]") && !/^(Copy|Copied|Docs|Skip)/.test(short(e)) && e.getBoundingClientRect().height > 1) out.push(`small: ${short(e)} ${Math.round(e.getBoundingClientRect().height)}px`);
  for (const i of on("img")) { if (!i.naturalWidth) out.push(`no picture: ${i.src}`); if (!i.hasAttribute("alt")) out.push(`no alt: ${i.src}`); }
  const lum = ([r, g, l]) => { const f = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(l); };
  const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true }), rgba = (v) => { c.clearRect(0, 0, 1, 1); c.fillStyle = v; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data]; }, over = (t, u) => t.slice(0, 3).map((v, i) => (v * t[3]) / 255 + u[i] * (1 - t[3] / 255));
  const w = document.createTreeWalker(document.querySelector("#root"), 4);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const e = n.parentElement; if (!n.data.trim() || !vis(e) || e.closest(".record,video,.sr-only,[aria-hidden=true],[data-codeblock],pre,[role=slider]")) continue;
    const layers = []; let pic = false;
    for (let p = e; p; p = p.parentElement) { const s = getComputedStyle(p); if (s.backgroundImage !== "none") { pic = true; break; } const v = rgba(s.backgroundColor); if (v[3]) { layers.push(v); if (v[3] === 255) break; } }
    if (pic) continue;
    let g = [0, 0, 0]; for (const l of layers.reverse()) g = over(l, g);
    const a = lum(over(rgba(getComputedStyle(e).color), g)), z = lum(g), k = (Math.max(a, z) + 0.05) / (Math.min(a, z) + 0.05), s = getComputedStyle(e);
    if (k < (parseFloat(s.fontSize) >= 24 ? 3 : 4.5)) out.push(`contrast ${k.toFixed(1)}: ${n.data.trim().slice(0, 30)}`);
  }
  return [...new Set(out)].slice(0, 8);
};

await Promise.all(Object.entries(SIZES).map(async ([name, viewport]) => {
  const ctx = await b.newContext({ viewport, isMobile: name !== "computer", hasTouch: name !== "computer" }), p = await ctx.newPage(); let at = "";
  p.on("pageerror", (e) => note(at, `error: ${e.message.slice(0, 160)}`)); p.on("console", (m) => m.type() === "error" && !/404/.test(m.text()) && note(at, `console: ${m.text().slice(0, 200)}`)); p.on("response", (r) => r.status() > 399 && !r.url().endsWith("/none/") && note(at, `${r.status()} ${r.url()}`));
  for (const page of PAGES) {
    at = `${name} /${page}`; await p.goto(url + page); await p.waitForFunction(() => Object.keys(document.querySelector("header") ?? {}).some((k) => k.startsWith("__react")));
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 40)); } });
    await p.waitForFunction(() => [...document.images].every((i) => i.complete || !i.checkVisibility()), null, { timeout: 6000 }).catch(async () => note(at, `still loading: ${await p.evaluate(() => [...document.images].filter((i) => !i.complete && i.checkVisibility()).map((i) => `${i.src} ${i.getBoundingClientRect().top}`).join())}`));
    if (await p.evaluate(() => document.querySelector("header").getBoundingClientRect().top)) note(at, "the header does not stay");
    await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" })); await p.waitForTimeout(60);
    for (const t of await p.evaluate(look, name !== "computer")) note(at, t);
  }
  await ctx.close();
}));

for (const calm of [false, true]) {
  const p = await (await b.newContext({ viewport: SIZES.computer, reducedMotion: calm ? "reduce" : "no-preference" })).newPage(), at = calm ? "reduced motion" : "films", playing = () => p.evaluate(() => [...document.querySelectorAll("video")].filter((v) => !v.paused).map((v) => v.currentSrc.split("/").pop()));
  await p.goto(url); await p.locator("#tour").scrollIntoViewIfNeeded(); await p.evaluate(() => document.getElementById("tour").scrollIntoView({ behavior: "instant" })); await p.waitForTimeout(1500);
  if ((await playing()).length !== (calm ? 0 : 1)) note(at, `${await playing()} play in the tour`);
  if (!calm) { await p.locator("#tour button[aria-pressed]").first().click(); await p.waitForTimeout(1200); if (!/^import/.test((await playing()).join())) note(at, `after a press: ${await playing()}`); }
  await p.getByRole("button", { name: "Play Stillwater" }).first().click(); await p.waitForTimeout(500);
  if (await p.evaluate(() => document.querySelector("audio").paused)) note(at, "the record does not play");
  await p.goto(`${url}docs/look/`); await p.waitForFunction(() => Object.keys(document.querySelector("header")).some((k) => k.startsWith("__react"))); await p.waitForTimeout(100); await p.keyboard.press("/"); await p.getByPlaceholder("Search the docs").fill("caddy"); await p.waitForTimeout(300); await p.keyboard.press("Enter"); await p.waitForURL(/docs\/https/, { timeout: 4000 }).catch(() => note(at, "the search does not find Caddy"));
  await p.context().close();
}
await b.close(); stop();
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`${PAGES.length} pages in ${Object.keys(SIZES).length} sizes, films, sound and search: fine`);
