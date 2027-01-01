// Turns docs/guide/*.md into blocks for src/Doc.tsx. The guide's README says how a page is written; its list is the
// order of the pages. Links to other pages of the guide become links of the site.
import fs from "node:fs";
import path from "node:path";
import { Lexer } from "marked";

const DIR = ".app/docs/guide";
/** Sections with a new name: links to the old one still arrive. */
const WAS = { "on-your-phone": "on-my-phone", "on-your-computer": "on-my-computer", "on-your-server": "on-my-server" };
export const slug = (t) => t.replace(/[*`]/g, "").toLowerCase().trim().replace(/[^\p{L}\p{N}_\- ]/gu, "").replace(/ /g, "-");
const plain = (l) => l.map((x) => (typeof x === "string" ? x : x.c ?? plain(x.b ?? x.i ?? x.a))).join("");
const text = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s*\n\s*/g, " ");

function link(href, base) {
  const m = /^(?:([\w-]+)\.md)?(#[\w-]+)?$/.exec(href);
  if (!m || !href) return href;
  return `${m[1] ? `${base}docs/${m[1] === "README" ? "install" : m[1]}/` : ""}${m[2] ?? ""}`;
}
const inline = (tokens, base) => (tokens ?? []).flatMap((t) => {
  if (t.type === "strong") return [{ b: inline(t.tokens, base) }];
  if (t.type === "em") return [{ i: inline(t.tokens, base) }];
  if (t.type === "codespan") return [{ c: text(t.text) }];
  if (t.type === "link") return [{ a: inline(t.tokens, base), to: link(t.href, base) }];
  if (t.type === "text" && t.tokens) return inline(t.tokens, base);
  if (t.type === "text" || t.type === "escape") return [text(t.text)];
  throw new Error(`The site cannot show "${t.type}": ${t.raw.slice(0, 60)}`);
});
const trimStart = (l) => (typeof l[0] === "string" ? [l[0].trimStart(), ...l.slice(1)].filter((x) => x !== "") : l);

function list(token, base) {
  const items = token.items.map((i) => blocks(i.tokens, base));
  if (token.ordered) return { k: "steps", of: items.map(([first, ...rest]) => {
    const b = first?.t?.[0]?.b, name = b && plain(b);
    if (!name?.endsWith(".")) return { body: [first, ...rest] };
    const left = trimStart(first.t.slice(1));
    return { t: name.slice(0, -1), body: [...(left.length ? [{ k: "p", t: left }] : []), ...rest] };
  }) };
  const named = items.map(([f]) => f?.t?.[0]?.b).map((b) => b && /[:?]$/.test(plain(b)));
  if (!named.every(Boolean)) return { k: "list", of: items };
  const first = items.findIndex(([f]) => f.t[0].b[0]?.a); // names that are links are the way on: a part of its own
  if (first > 0) return [terms(items.slice(0, first)), next(items.slice(first))];
  return first === 0 ? next(items) : terms(items);
}
const capital = (l) => (typeof l[0] === "string" ? [l[0][0].toUpperCase() + l[0].slice(1), ...l.slice(1)] : l);
const next = (items) => ({ k: "next", of: items.map(([f]) => {
  const l = f.t[0].b[0]; if (!l?.a) throw new Error(`A list of links has a name without one: ${plain(f.t).slice(0, 60)}`);
  return { t: plain(l.a), to: l.to, say: capital(trimStart(f.t.slice(1))) };
}) });
function terms(items) {
  return { k: "terms", ask: items.every(([f]) => plain(f.t[0].b).endsWith("?")), of: items.map(([f, ...rest]) => {
    const t = [...f.t[0].b], end = t.at(-1), left = trimStart(f.t.slice(1));
    if (typeof end === "string" && end.endsWith(":")) t[t.length - 1] = end.slice(0, -1);
    return { t: t.filter((x) => x !== ""), body: [{ k: "p", t: capital(left) }, ...rest] };
  }) };
}

function blocks(tokens, base) {
  const out = [];
  for (const t of tokens) {
    if (t.type === "space") continue;
    let b;
    if (t.type === "paragraph" || t.type === "text") b = { k: "p", t: inline(t.tokens, base) };
    else if (t.type === "heading") b = { k: "h", level: t.depth, id: slug(t.text), t: plain(inline(t.tokens, base)), ...(WAS[slug(t.text)] && { was: WAS[slug(t.text)] }) };
    else if (t.type === "hr") b = { k: "rule" };
    else if (t.type === "blockquote") b = { k: "hint", of: blocks(t.tokens, base) };
    else if (t.type === "list") b = list(t, base);
    else if (t.type === "table") b = { k: "table", head: t.header.map((c) => inline(c.tokens, base)), rows: t.rows.map((r) => r.map((c) => inline(c.tokens, base))) };
    else if (t.type === "code") {
      const [, lang = "", file, marks] = /^(\S*)\s*([^\s{]+)?\s*(?:\{([\d,]+)\})?$/.exec(t.lang ?? "") ?? [];
      b = { k: "code", lang, t: t.text, ...(file && { file }), ...(marks && { marks: marks.split(",").map(Number) }) };
    } else if (t.type === "html") {
      const m = /^<!-- show: ([\w-]+) -->\s*$/.exec(t.raw);
      if (!m) throw new Error(`HTML in the guide: ${t.raw.slice(0, 80)}`);
      b = { k: "show", name: m[1] };
    } else throw new Error(`The site cannot show "${t.type}": ${t.raw.slice(0, 60)}`);
    if (Array.isArray(b)) { out.push(...b); continue; }
    const last = out.at(-1); // a picture belongs to the list right after it
    if (last?.k === "show" && !last.with && !/^(film-|google-play)/.test(last.name) && ["steps", "terms"].includes(b.k)) last.with = b; else out.push(b);
  }
  return out;
}

const words = (l) => l.map((b) => [b.t && typeof b.t !== "string" ? plain(b.t) : b.k === "h" ? b.t : "", ...(b.of ?? []).map((i) => (Array.isArray(i) ? words(i) : i.say ? `${i.t} ${plain(i.say)}` : i.k ? words([i]) : `${typeof i.t === "string" ? i.t : i.t ? plain(i.t) : ""} ${words(i.body)}`)), b.rows?.map((r) => r.map(plain).join(" ")).join(" ") ?? "", b.with ? words([b.with]) : ""].join(" ")).join(" ");

/** Every page in the order of the guide's README, with the groups of the left pane. */
export function readGuide(base = "/") {
  const nav = [], docs = [];
  for (const t of Lexer.lex(fs.readFileSync(path.join(DIR, "README.md"), "utf8"))) {
    if (t.type === "heading" && t.depth === 2) nav.push({ name: t.text, pages: [] });
    if (t.type === "list") for (const m of t.raw.matchAll(/^- \[([^\]]+)\]\(([\w-]+)\.md\)/gm)) nav.at(-1).pages.push([m[1], m[2]]);
  }
  const groups = nav.filter((g) => g.pages.length);
  for (const g of groups) for (const [title, id] of g.pages) {
    const all = blocks(Lexer.lex(fs.readFileSync(path.join(DIR, `${id}.md`), "utf8")), base), [h, lead, ...rest] = all;
    if (h.k !== "h" || h.level !== 1 || h.t !== title) throw new Error(`${id}.md starts with "${h.t}", the list says "${title}"`);
    if (lead.k !== "p") throw new Error(`${id}.md needs a lead under its title`);
    docs.push({ id, title, group: g.name, lead: lead.t, on: rest.filter((b) => b.k === "h" && b.level === 2).map((b) => [b.id, b.t]), blocks: rest, words: words([lead, ...rest]) });
  }
  const left = fs.readdirSync(DIR).filter((f) => f.endsWith(".md") && f !== "README.md" && !docs.some((d) => `${d.id}.md` === f));
  if (left.length) throw new Error(`Not in the guide's list: ${left.join(", ")}`);
  return { nav: groups, docs };
}
