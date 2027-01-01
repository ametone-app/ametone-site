import { useState } from "react";
import { Button, Badge } from "my-you-eye";
import { ArrowRight } from "lucide-react";
import { Phone } from "./Phone";
import { WRAP, doc, file, go } from "./base";

const LOOKS: { id: string; name: string; uses: string[] }[] = [
  { id: "aurora", name: "Night Sky", uses: ["Aurora", "Frosted", "Blue"] },
  { id: "forest", name: "Misty Forest", uses: ["Your Picture", "Clear", "Adaptive Text"] },
  { id: "harbour", name: "Harbour Lights", uses: ["Your Picture", "Tinted", "Custom Colour"] },
  { id: "coast", name: "Oil Painting", uses: ["Your Picture", "Clear", "Soften Behind Text"] },
  { id: "cover", name: "Album Colours", uses: ["Bars", "Solid", "Colour From the Cover"] },
  { id: "minimal", name: "Minimal", uses: ["Minimal"] },
];

/** Six set-ups of the same app: press one and the computer and the phone change together. */
export function Looks() {
  const [id, setId] = useState("aurora"), now = LOOKS.find((l) => l.id === id)!;
  const layer = (k: string, alt: string) => LOOKS.map((l) => <img key={l.id} data-on={l.id === id ? "" : undefined} src={file(`${k}-${l.id}.webp`)} alt={l.id === id ? `${alt}: ${l.name}` : ""} aria-hidden={l.id !== id} loading="lazy" className="block size-full object-cover" />);
  return (
    <section className={`${WRAP} pt-28`}>
      <div className="mb-8 max-w-2xl"><h2 className="text-4xl font-semibold md:text-5xl">Make It Yours</h2><p className="mt-3 text-lg text-muted">Six ways to set up the same app. Press one.</p></div>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div className="relative sm:pr-10 sm:pb-10">
          <div className="stack hidden aspect-[16/10] rounded-ui-lg border border-border sm:grid">{layer("d", "Ametone on a computer")}</div>
          <Phone stack className="mx-auto w-60 sm:absolute sm:right-0 sm:bottom-0 sm:w-[19%]">{layer("m", "Ametone on a phone")}</Phone>
        </div>
        <div>
          <div role="group" aria-label="Look" className="grid grid-cols-3 gap-3 lg:grid-cols-2">
            {LOOKS.map((l) => (
              <button key={l.id} type="button" aria-pressed={l.id === id} onClick={() => setId(l.id)} className="group min-w-0 cursor-pointer rounded-ui-lg text-left focus-ring">
                <img src={file(`d-${l.id}.webp`)} alt="" loading="lazy" className="block aspect-[16/10] w-full rounded-ui-lg border-2 border-border-subtle object-cover group-aria-pressed:border-primary" />
                <span className="block py-2 text-sm font-medium text-muted group-hover:text-fg group-aria-pressed:text-fg">{l.name}</span>
              </button>))}
          </div>
          <div className="mt-4 min-h-24" aria-live="polite"><p className="mb-2 text-sm text-muted">Made with</p><p className="flex flex-wrap gap-2">{now.uses.map((u) => <Badge key={u} size="md">{u}</Badge>)}</p></div>
          <Button variant="secondary" size="md" className="min-h-11" onClick={go(doc("look"))}>Set Up a Look <ArrowRight /></Button>
        </div>
      </div>
    </section>
  );
}
