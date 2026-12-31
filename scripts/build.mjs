// Builds the site into dist/: one finished HTML file per page, the search, the sitemap. Run scripts/guide.mjs first.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { readGuide } from "./read-guide.mjs";

const base = process.env.SITE_BASE ?? "/", home = process.env.SITE_URL ?? "https://ametone.com", { nav, docs } = readGuide(base);
await build({ logLevel: "warn", build: { outDir: "dist", emptyOutDir: true } });
await build({ logLevel: "warn", build: { ssr: "src/server.tsx", outDir: ".build", emptyOutDir: true, copyPublicDir: false } });
const { render } = await import(pathToFileURL(path.resolve(".build/server.js")).href), shell = fs.readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"), json = (v) => JSON.stringify(v).replace(/</g, "\\u003c");
const say = (l) => l.map((x) => (typeof x === "string" ? x : x.c ?? say(x.b ?? x.i ?? x.a))).join("");

function put(at, title, about, data) {
  const url = `${home}${base}${at}`, head = `<title>${esc(title)}</title>
<meta name="description" content="${esc(about)}">
${data.page === "missing" ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(about)}"><meta property="og:type" content="website"><meta property="og:url" content="${url}">
<meta property="og:image" content="${home}${base}i/card.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${base}i/tile.svg"><link rel="apple-touch-icon" href="${base}i/icon-192.png">`;
  const html = shell.replace("<!--head-->", () => head).replace("<!--page-->", () => render(data)).replace("<!--data-->", () => `<script type="application/json" id="data">${json(data)}</script>`);
  const f = data.page === "missing" ? "dist/404.html" : `dist/${at}index.html`;
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}
put("", "Ametone: Your Music, Your Rules", "An open source music player for the music you own: on your phone, your computer or your own server.", { page: "home", nav: [] });
put("credits/", "Credits · Ametone", "Everyone whose music, paintings and photos this site shows.", { page: "credits", nav: [] });
put("404", "Nothing Here · Ametone", "This page does not exist.", { page: "missing", nav: [] });
for (const { words, ...doc } of docs) put(`docs/${doc.id}/`, `${doc.title} · Ametone`, say(doc.lead).slice(0, 200), { page: "doc", doc, nav });

fs.writeFileSync("dist/docs/index.html", `<!doctype html><title>Ametone Docs</title><meta http-equiv="refresh" content="0; url=${base}docs/install/"><link rel="canonical" href="${home}${base}docs/install/">`);
fs.writeFileSync("dist/search.json", JSON.stringify(docs.flatMap((d) => [{ id: d.id, label: d.title, keywords: [d.group, ...d.words.toLowerCase().match(/[\p{L}\p{N}_-]{4,}/gu).filter((w, i, a) => a.indexOf(w) === i)], to: `${base}docs/${d.id}/`, page: true }, ...d.on.map(([id, t]) => ({ id: `${d.id}#${id}`, label: t, keywords: [d.title], to: `${base}docs/${d.id}/#${id}`, page: false }))])));
const pages = ["", "credits/", ...docs.map((d) => `docs/${d.id}/`)];
fs.writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${home}${base}${p}</loc></url>`).join("")}</urlset>\n`);
fs.writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${home}${base}sitemap.xml\n`);
fs.writeFileSync("dist/.nojekyll", "");
console.log(`built ${pages.length} pages for ${home}${base}`);
