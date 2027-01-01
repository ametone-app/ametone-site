import type { ReactNode } from "react";
import { Link, NavList, NavListItem, Separator } from "my-you-eye";
import { BASE, REPO, WRAP, doc, file } from "./base";

const GitHub = () => <svg viewBox="0 0 16 16" className="size-5 fill-current" aria-hidden><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>;

export function Header({ docs }: { docs: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-bg">
      <div className={`${WRAP} flex h-16 items-center gap-1 sm:gap-3`}>
        <a href={BASE} className="mr-auto flex h-11 items-center gap-2.5 rounded-ui text-lg font-semibold focus-ring" style={{ fontFamily: "Outfit, sans-serif" }}><img src={file("logo.svg")} alt="" className="size-8" /><span className="max-[22.4rem]:sr-only">Ametone</span></a>
        <NavList orientation="horizontal" aria-label="Main">
          <NavListItem href={doc("install")} current={docs} className="min-h-11 max-sm:px-2.5">Docs</NavListItem>
          <NavListItem href={doc("install")} className="min-h-11 max-sm:px-2.5">Download</NavListItem>
          <NavListItem href={REPO} aria-label="GitHub" className="min-h-11 max-sm:-mr-2.5 max-sm:px-2.5"><span className="max-sm:hidden">GitHub</span><span className="sm:hidden"><GitHub /></span></NavListItem>
        </NavList>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-28"><Separator /><div className={`${WRAP} grid grid-cols-2 items-center gap-x-6 py-8 text-sm text-muted sm:flex`}>
      <span className="whitespace-nowrap max-sm:order-last max-sm:mt-4 sm:mr-auto">Open source under Apache 2.0</span>
      {[["Docs", doc("install")], ["Privacy", doc("privacy")], ["Credits", `${BASE}credits/`], ["Releases", `${REPO}/releases`]].map(([t, h]) => <Link key={t} href={h} variant="muted" underline={false} size="target" className="min-h-11">{t}</Link>)}
      <a href={REPO} aria-label="Ametone on GitHub" className="-mr-3 grid size-11 max-sm:order-last max-sm:mt-4 max-sm:justify-self-end place-items-center rounded-ui text-muted transition-colors hover:text-fg focus-ring"><GitHub /></a>
    </div></footer>
  );
}

/** Questions with their answers in view: beside them on a computer, under them on a phone, on the same edge. */
export function Answers({ of, wide }: { of: [string, ReactNode][]; wide?: boolean }) {
  return <dl className="m-0 divide-y divide-border-subtle border-y border-border-subtle">{of.map(([q, a]) => (
    <div key={q} className={`grid gap-x-10 gap-y-1.5 py-6 ${wide ? "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : ""}`}><dt className="text-lg leading-7 font-semibold">{q}</dt><dd className="m-0 max-w-[38rem] leading-7 text-muted">{a}</dd></div>))}</dl>;
}
