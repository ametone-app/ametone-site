import { Button, TooltipProvider } from "my-you-eye";
import { BASE, WRAP, go } from "./base";
import { Header, Footer } from "./Shell";
import { Landing } from "./Landing";
import { Credits } from "./Credits";
import { DocPage } from "./Doc";
import type { Data } from "./types";

const Missing = () => <div className={`${WRAP} pt-24`}><h1 className="text-4xl font-semibold md:text-5xl">Nothing Here</h1><p className="mt-3 mb-8 text-lg text-muted">This page does not exist, or it has moved.</p><Button variant="secondary" size="lg" className="min-h-11" onClick={go(BASE)}>To the Front Page</Button></div>;

export function App({ page, doc, nav }: Data) {
  return <TooltipProvider><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-bg focus:p-3">Skip to content</a><Header docs={page === "doc"} />
    <main id="main">{page === "doc" ? <DocPage of={doc!} nav={nav} /> : page === "credits" ? <Credits /> : page === "missing" ? <Missing /> : <Landing />}</main><Footer /></TooltipProvider>;
}
