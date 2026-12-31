import { useEffect, useRef, useState } from "react";
import { Button, SegmentedControl } from "my-you-eye";
import { Pause, Play } from "lucide-react";
import { calm } from "./audio";
import { Phone } from "./Phone";
import { WRAP, file } from "./base";

const TABS = [
  { value: "import", label: "Bring Your Music", line: "A nameless file gets its cover and details. Then cut it and shape the sound." },
  { value: "library", label: "Library", line: "Albums, playlists and shared lists, over a background that follows the music." },
  { value: "study", label: "Study", line: "A focus timer with rounds, breaks and a picture, and rain, radio or a playlist." },
  { value: "stats", label: "Your Listening", line: "What you played, when you studied, and who opened your shared lists." },
  { value: "settings", label: "Customize", line: "Another background, another colour or your own picture, changed at once." },
];

/** One film. It loads when first chosen, starts over each time, and plays only while it is on screen. */
function Film({ name, label, on, near, run }: { name: string; label: string; on: boolean; near: boolean; run: boolean }) {
  const el = useRef<HTMLVideoElement>(null), [asked, setAsked] = useState(false);
  useEffect(() => { if (on && near) { setAsked(true); if (el.current) el.current.currentTime = 0; } }, [on, near]);
  useEffect(() => { if (asked) el.current?.load(); }, [asked]);
  useEffect(() => { const v = el.current; if (!v) return; if (on && run) void v.play().catch(() => {}); else if (on) v.pause(); else { const t = setTimeout(() => v.pause(), 450); return () => clearTimeout(t); } }, [on, run, asked]);
  return <video ref={el} data-on={on ? "" : undefined} aria-hidden={!on} aria-label={`${label} in Ametone, without sound`} poster={file(`${name}.webp`)} muted loop playsInline preload="auto" className="block size-full">{asked && <><source src={file(`${name}.av1.mp4`)} type='video/mp4; codecs="av01.0.12M.10"' /><source src={file(`${name}.mp4`)} type="video/mp4" /></>}</video>;
}

export function Tour() {
  const [tab, setTab] = useState("library"), [play, setPlay] = useState(true), [seen, setSeen] = useState(false), box = useRef<HTMLDivElement>(null), now = TABS.find((t) => t.value === tab)!;
  useEffect(() => { const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 }); o.observe(box.current!); return () => o.disconnect(); }, []);
  const [small, setSmall] = useState(false);
  useEffect(() => { if (calm()) setPlay(false); const q = matchMedia("(max-width: 639px)"), f = () => setSmall(q.matches); f(); q.addEventListener("change", f); return () => q.removeEventListener("change", f); }, []);
  const films = TABS.map((t) => <Film key={`${small}${t.value}`} name={`${small ? "p-" : ""}${t.value}`} label={t.label} on={t.value === tab} near={seen} run={play && seen} />);
  const choose = (v: string) => { setTab(v); if (!calm()) setPlay(true); };
  return (
    <section id="tour" className={`${WRAP} pt-20`}>
      <div className="mb-6 flex items-center justify-between gap-6">
        <h2 className="text-4xl font-semibold md:text-5xl">See It in Use</h2>
        <Button variant="ghost" size="md" className="min-h-11 shrink-0" icon={play ? <Pause /> : <Play />} reserveLabels={["Pause", "Play"]} onClick={() => setPlay(!play)}>{play ? "Pause" : "Play"}</Button>
      </div>
      <div className="lg:hidden"><SegmentedControl aria-label="Part of the app" options={TABS} value={tab} onValueChange={choose} size="lg" scrollable className="tabs max-w-full" /><p className="my-4 min-h-12 text-muted" aria-live="polite">{now.line}</p></div>
      <div className="grid items-start gap-x-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div ref={box}>{small ? <Phone stack className="mx-auto w-[min(17rem,100%)]">{films}</Phone> : <div className="stack grid aspect-[16/10] rounded-ui-lg border border-border bg-bg">{films}</div>}</div>
        <div role="group" aria-label="Part of the app" className="flex flex-col max-lg:hidden">
          {TABS.map((t) => (
            <button key={t.value} type="button" aria-pressed={t.value === tab} onClick={() => choose(t.value)} className="group cursor-pointer rounded-ui-lg border border-transparent px-4 py-3 text-left transition-colors hover:bg-secondary aria-pressed:border-border aria-pressed:bg-surface focus-ring">
              <span className="block text-lg font-semibold text-muted group-hover:text-fg group-aria-pressed:text-primary">{t.label}</span><span className="mt-0.5 block text-sm leading-5 text-muted">{t.line}</span>
            </button>))}
        </div>
      </div>
    </section>
  );
}
