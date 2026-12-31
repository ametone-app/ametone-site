// Every link of the site leads somewhere, every file it names is there, and every setting the docs name is in the app.
import fs from "node:fs";
import path from "node:path";
import { readGuide } from "./read-guide.mjs";

const base = process.env.SITE_BASE ?? "/", bad = [], walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const pages = new Map(walk("dist").filter((f) => f.endsWith(".html")).map((f) => [f, fs.readFileSync(f, "utf8").replace(/<script type="application\/json".*?<\/script>/s, "")]));
const ids = (f) => new Set([...pages.get(f).matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
for (const [f, html] of pages) {
  for (const [, to] of html.matchAll(/ (?:href|src|poster)="([^"]+)"/g)) {
    if (/^(https?:|data:|mailto:)/.test(to)) { if (/\/wiki(\/|$)|docs\/guide/.test(to) && /Ametone/i.test(to)) bad.push(`${f}: ${to} leaves the site's docs`); continue; }
    const [p, hash] = to.split("#");
    if (p && !p.startsWith(base)) { bad.push(`${f}: ${to} is not under ${base}`); continue; }
    let t = p ? path.join("dist", p.slice(base.length)) : f;
    if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, "index.html");
    if (!fs.existsSync(t)) bad.push(`${f}: ${to} leads nowhere`);
    else if (hash && !ids(t).has(hash)) bad.push(`${f}: ${to} has no such section`);
  }
  if (/lorem|TODO|localhost:\d{4}(?!<|\/| |`|&)/.test(html.replace(/http:\/\/localhost:8000/g, ""))) bad.push(`${f}: leftover text`);
}
// "Settings › Library › Public Address": each part has to be a name in the app.
const source = walk(".app").filter((f) => /\.(tsx?|js)$/.test(f)).map((f) => fs.readFileSync(f, "utf8")).join("\n"), known = (n) => { const w = n.split(" "); return w.some((_, i) => i < w.length && source.includes(`${w.slice(0, w.length - i).join(" ")}`) && (i === 0 || /^[a-z]+$/.test(w[w.length - i]))); }, names = new Set();
for (const d of readGuide(base).docs) {
  // How a page is written (the guide's README): no long code lines, no lone links, no stacks of paragraphs.
  const look = (l, top) => { let run = 0; for (const b of l) {
    if (b.k === "code") for (const line of b.t.split("\n")) if (line.length > 72) bad.push(`${d.id}.md: a code line of ${line.length} characters: ${line.slice(0, 50)}`);
    if (b.k === "p" && b.t.length === 1 && b.t[0].a && top) bad.push(`${d.id}.md: a link stands alone: ${b.t[0].to}`);
    if (b.k === "hint" && !b.of[0]?.t?.[0]?.b) bad.push(`${d.id}.md: a hint starts in bold`);
    run = b.k === "p" ? run + 1 : 0; if (top && run > 3) bad.push(`${d.id}.md: more than three paragraphs in a row: ${JSON.stringify(b.t).slice(0, 60)}`);
    if (Array.isArray(b.of)) for (const i of b.of) look(Array.isArray(i) ? i : i.body ?? [i], false); if (b.with) look([b.with], false);
  } };
  look(d.blocks, true);
  for (const m of fs.readFileSync(`.app/docs/guide/${d.id}.md`, "utf8").replace(/\s*\n\s*/g, " ").matchAll(/Settings › ((?:\**[A-Z][\w&-]*(?: (?:[A-Z&][\w&-]*|for|a|in|to|the))*\**)(?: › \**[A-Z][\w&-]*(?: (?:[A-Z&][\w&-]*|for|a|in|to|the))*\**)*)/g)) for (const n of m[1].replace(/\*/g, "").split(" › ")) names.add(n.trim()), known(n.trim()) || bad.push(`${d.id}.md: the app has no "${n.trim()}"`);
}
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
console.log(`${pages.size} pages: every link and file is there; ${names.size} names of settings found in the app`);
