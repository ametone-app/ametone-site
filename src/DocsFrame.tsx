import { useEffect, useState, type ReactNode } from "react";
import { Breadcrumbs, Button, CommandPalette, Kbd, NavList, NavListItem } from "my-you-eye";
import { ArrowLeft, ArrowRight, BookOpen, Link2, List, Music, Rocket, Search, Server, type LucideIcon } from "lucide-react";
import { BASE, doc } from "./base";
import type { Doc, Nav } from "./types";

const ICONS: Record<string, LucideIcon> = { Start: Rocket, "Use Ametone": Music, Connect: Link2, "Special Servers": Server };
type Found = { id: string; label: string; keywords: string[]; to: string; page: boolean };

/** The heading of a group of links: larger and brighter than they are, with its icon in front of their line. */
const Part = ({ icon, children }: { icon: ReactNode; children: string }) => <p className="mb-2 flex items-center gap-2.5 font-semibold [&_svg]:size-4 [&_svg]:text-primary">{icon}{children}</p>;

/** The pages and their sections, fetched when the search opens for the first time. */
function DocsSearch({ open, onOpen }: { open: boolean; onOpen: (v: boolean) => void }) {
  const [all, setAll] = useState<Found[]>([]);
  useEffect(() => { if (open && !all.length) void fetch(`${BASE}search.json`).then((r) => r.json()).then(setAll); }, [open, all.length]);
  const group = (page: boolean) => all.filter((f) => f.page === page).map((f) => f.id);
  return <CommandPalette open={open} onOpenChange={onOpen} actions={all} groups={[{ label: "Pages", actionIds: group(true) }, { label: "Sections", actionIds: group(false) }]} onSelect={({ id }) => { onOpen(false); location.href = all.find((f) => f.id === id)!.to; }} placeholder="Search the docs" />;
}

export function DocsFrame({ of, nav, lead, children }: { of: Doc; nav: Nav; lead: ReactNode; children: ReactNode }) {
  const { title, group, on } = of, [find, setFind] = useState(false), [seen, setSeen] = useState<string | undefined>(on[0]?.[0]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "/" && !(e.target as HTMLElement).closest("input, textarea")) { e.preventDefault(); setFind(true); } };
    const s = () => setSeen(innerHeight + scrollY >= document.body.scrollHeight - 4 ? on.at(-1)?.[0] : (on.findLast(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? 999) < 160)?.[0] ?? on[0]?.[0]));
    s(); addEventListener("keydown", k); addEventListener("scroll", s, { passive: true });
    return () => { removeEventListener("keydown", k); removeEventListener("scroll", s); };
  }, [on]);
  useEffect(() => { // the open page is in view in the left pane
    const pane = document.querySelector<HTMLElement>("[data-docs-pane]"), now = pane?.querySelector<HTMLElement>("[aria-current]"); if (!pane || !now) return;
    const y = now.getBoundingClientRect().top - pane.getBoundingClientRect().top; if (y > pane.clientHeight - 60) pane.scrollTop = y - pane.clientHeight / 2;
  }, []);
  const search = <Button variant="secondary" size="md" icon={<Search />} className="min-h-11 w-full justify-start" onClick={() => setFind(true)}>Search Docs<Kbd className="ml-auto max-lg:hidden">/</Kbd></Button>;
  const links = nav.map(({ name, pages }) => { const Icon = ICONS[name] ?? BookOpen; return <section key={name} className="mt-8"><Part icon={<Icon />}>{name}</Part>
    <NavList aria-label={name} className="docs-links ml-2 border-l border-border">{pages.map(([t, id]) => <NavListItem key={id} href={doc(id)} current={id === of.id} className="max-lg:min-h-11">{t}</NavListItem>)}</NavList></section>; });
  const flat = nav.flatMap((g) => g.pages), at = flat.findIndex(([, id]) => id === of.id), before = flat[at - 1], after = flat[at + 1];
  return <div className="-mb-28 grid lg:grid-cols-[auto_minmax(0,1fr)]">
    <aside className="docs-pane border-r border-border bg-surface/60 max-lg:hidden"><div className="sticky top-16 max-h-[calc(100dvh-4rem)] w-[15.5rem] overflow-y-auto py-8 pr-6" data-docs-pane>
      {search}<nav aria-label="Docs">{links}</nav>
    </div></aside>
    <div className="mx-auto grid w-full max-w-[62rem] gap-x-12 px-5 pt-8 pb-28 md:px-8 lg:mx-0 lg:px-12 xl:grid-cols-[minmax(0,1fr)_12rem]">
    <article className="min-w-0 text-base leading-7">
      <div className="mb-6 grid gap-2 lg:hidden">{search}
        <details className="docs-pages rounded-ui border border-border bg-surface/60"><summary className="flex min-h-11 cursor-pointer items-center gap-2.5 px-4 font-medium focus-ring"><List aria-hidden className="size-4 text-primary" />All Pages</summary><nav aria-label="All pages" className="px-4 pb-6">{links}</nav></details></div>
      <Breadcrumbs items={[{ label: "Docs", href: doc("install") }, { label: group }]} />
      <h1 className="mt-3 text-4xl font-semibold md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-[42rem] text-lg text-muted">{lead}</p>
      {children}
      <nav aria-label="Next page" className="mt-20 flex flex-wrap justify-between gap-3 border-t border-border-subtle pt-6">
        {before ? <a href={doc(before[1])} className="flex min-h-11 items-center gap-2 rounded-ui text-muted hover:text-fg focus-ring"><ArrowLeft aria-hidden className="size-4" />{before[0]}</a> : <span />}
        {after && <a href={doc(after[1])} className="flex min-h-11 items-center gap-2 rounded-ui font-medium text-primary focus-ring">{after[0]}<ArrowRight aria-hidden className="size-4" /></a>}
      </nav>
    </article>
    {on.length > 1 && <aside className="max-xl:hidden"><nav aria-label="On this page" className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto"><Part icon={<List />}>On This Page</Part><NavList aria-label="Sections" className="docs-links ml-2 border-l border-border">{on.map(([id, t]) => <NavListItem key={id} href={`#${id}`} current={seen === id} currentType="true">{t}</NavListItem>)}</NavList></nav></aside>}
    </div>
    <DocsSearch open={find} onOpen={setFind} />
  </div>;
}
