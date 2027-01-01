import type { ReactNode } from "react";
import { CodeBlock, Link } from "my-you-eye";
import { ArrowRight, Lightbulb } from "lucide-react";
import { DocsFrame } from "./DocsFrame";
import { Answers } from "./Shell";
import { SHOWS } from "./shows";
import type { Block, Doc, Inline, Nav } from "./types";

type Steps = Extract<Block, { k: "steps" }>;

export const plain = (l: Inline[]): string => l.map((x) => (typeof x === "string" ? x : "c" in x ? x.c : plain("b" in x ? x.b : "i" in x ? x.i : x.a))).join("");

export function Text({ of }: { of: Inline[] }): ReactNode {
  return of.map((x, i) => {
    if (typeof x === "string") return x;
    if ("c" in x) return <code key={i} className={x.c.length < 24 ? "docs-code whitespace-nowrap" : "docs-code"}>{x.c}</code>;
    if ("b" in x) return <strong key={i} className="font-semibold text-fg"><Text of={x.b} /></strong>;
    if ("i" in x) return <em key={i}><Text of={x.i} /></em>;
    return <Link key={i} href={x.to}><Text of={x.a} /></Link>;
  });
}

/** Numbered steps: the number stands in its own column, so every line of a step starts at the same place. */
function StepList({ of }: Pick<Steps, "of">) {
  return <ol className="steps m-0 mt-6 list-none p-0">{of.map(({ t, body }, i) => (
    <li key={i} className="relative grid content-start grid-cols-[2rem_minmax(0,1fr)] gap-x-4 pb-9 last:pb-0 [&:not(:last-child)]:before:absolute [&:not(:last-child)]:before:top-9 [&:not(:last-child)]:before:bottom-1 [&:not(:last-child)]:before:left-4 [&:not(:last-child)]:before:w-px [&:not(:last-child)]:before:bg-border">
      <span aria-hidden className="grid size-8 place-items-center rounded-full border border-border-strong text-sm font-semibold">{i + 1}</span>
      <div className="min-w-0">{t && <h3 className="text-lg leading-8 font-semibold">{t}</h3>}<div className={`space-y-4 text-muted ${t ? "mt-1" : "pt-0.5"}`}><Blocks of={body} bare /></div></div>
    </li>))}</ol>;
}

/** Names with what they mean: beside each other on a computer, on the same edge on a phone. */
function Terms({ of }: Pick<Extract<Block, { k: "terms" }>, "of">) {
  return <dl className="m-0 mt-5 divide-y divide-border-subtle border-y border-border-subtle">{of.map(({ t, body }, i) => (
    <div key={i} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[11rem_minmax(0,1fr)]"><dt className="min-w-0 font-semibold [overflow-wrap:anywhere]"><Text of={t} /></dt><dd className="m-0 min-w-0 space-y-3 text-muted"><Blocks of={body} bare /></dd></div>))}</dl>;
}

function Table({ head, rows }: Pick<Extract<Block, { k: "table" }>, "head" | "rows">) {
  return <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label={`Table: ${plain(head[0])}`}><table className={`docs-table docs-table-${head.length}`}>
    <thead><tr>{head.map((h, i) => <th key={i} scope="col"><Text of={h} /></th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, n) => <td key={n} data-of={plain(head[n])}><Text of={c} /></td>)}</tr>)}</tbody></table></div>;
}

/** Pages to choose from: every row is one link, with what the reader finds there. */
function Next({ of }: Pick<Extract<Block, { k: "next" }>, "of">) {
  return <ul aria-label="Pages" className="m-0 mt-8 list-none divide-y divide-border-subtle overflow-hidden rounded-ui-lg border border-border bg-surface/60 p-0">{of.map(({ t, to, say }) => (
    <li key={to}><a href={to} className="group flex min-h-11 items-center gap-4 px-5 py-3.5 transition-colors hover:bg-secondary focus-ring"><span className="min-w-0 flex-1"><span className="block font-semibold text-fg">{t}</span><span className="block text-sm text-muted"><Text of={say} /></span></span><ArrowRight aria-hidden className="size-5 shrink-0 text-muted group-hover:text-primary" /></a></li>))}</ul>;
}

function One({ b, bare }: { b: Block; bare?: boolean }): ReactNode {
  switch (b.k) {
    case "p": return <p className={bare ? "" : "mt-4 max-w-[42rem] text-fg/90"}><Text of={b.t} /></p>;
    case "h": return b.level === 2 ? <h2 id={b.id} className="mt-16 mb-3 text-3xl font-semibold">{b.was && <span id={b.was} />}{b.t}</h2> : <h3 id={b.id} className="mt-10 mb-2 text-xl font-semibold">{b.t}</h3>;
    case "rule": return <hr className="docs-rule mt-14 mb-0 border-0 border-t border-border-subtle" />;
    case "steps": return <StepList of={b.of} />;
    case "terms": return b.ask ? <div className="mt-6"><Answers of={b.of.map(({ t, body }) => [plain(t), <Blocks key="a" of={body} bare />])} /></div> : <Terms of={b.of} />;
    case "next": return <Next of={b.of} />;
    case "hint": return <aside className="mt-7 flex items-center gap-4 rounded-ui-lg border border-border bg-surface px-5 py-4 text-muted"><Lightbulb aria-hidden className="size-5 shrink-0 text-primary" /><div className="min-w-0"><Blocks of={b.of} bare /></div></aside>;
    case "list": return <ul className="mt-4 max-w-[42rem] list-disc space-y-2 pl-5 marker:text-primary">{b.of.map((i, n) => <li key={n}><Blocks of={i} bare /></li>)}</ul>;
    case "code": return <div className={`${bare ? "" : "mt-5"} ${b.lang}`}><CodeBlock highlight wrap={false} language={b.lang || "txt"} header={b.file} code={b.t} highlightLines={b.marks} /></div>;
    case "table": return <Table head={b.head} rows={b.rows} />;
    case "show": { const Show = SHOWS[b.name]; return <Show terms={b.with?.k === "terms" ? b.with.of.map(({ t, body }) => [plain(t), <Blocks key="t" of={body} bare />, body]) : []}>{b.with && <One b={b.with} />}</Show>; }
  }
}
export function Blocks({ of, bare }: { of: Block[]; bare?: boolean }): ReactNode { return of.map((b, i) => <One key={i} b={b} bare={bare} />); }

export function DocPage({ of, nav }: { of: Doc; nav: Nav }) {
  return <DocsFrame of={of} nav={nav} lead={<Text of={of.lead} />}><Blocks of={of.blocks} /></DocsFrame>;
}
