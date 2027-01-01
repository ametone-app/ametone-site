import { useEffect, useRef, useState } from "react";
import { Button } from "my-you-eye";
import { Eye, EyeOff, Pause, Play } from "lucide-react";
import { calm } from "./audio";
import { Phone } from "./Phone";
import { WRAP, file } from "./base";

/** The order of the pictures `l-0` to `l-9` (scenes/less.mjs): each is without one part more. */
const PARTS = ["Numbers", "Genres", "Heart", "Download Signs", "List Buttons", "Pictures", "Surfaces", "Colour", "Background"], ALL = PARTS.length;

/** Minimal: the parts go off one after the other, and the app beside them gets emptier. A press takes over. */
export function Less() {
  const [n, setN] = useState(0), [run, setRun] = useState(false), [near, setNear] = useState(false), [seen, setSeen] = useState(false), box = useRef<HTMLDivElement>(null), begun = useRef(false);
  useEffect(() => {
    const load = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); load.disconnect(); } }, { rootMargin: "600px" }), see = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.5 });
    load.observe(box.current!); see.observe(box.current!); return () => { load.disconnect(); see.disconnect(); };
  }, []);
  useEffect(() => { if (seen && !begun.current && !calm()) { begun.current = true; setRun(true); } }, [seen]);
  useEffect(() => { if (!run || !seen) return; if (n === ALL) { setRun(false); return; } const t = setTimeout(() => setN(n + 1), 1300); return () => clearTimeout(t); }, [run, seen, n]);
  const layer = (k: string, alt: string) => PARTS.concat("").map((_, i) => (i === 0 || near) && <img key={i} data-on={i === n ? "" : undefined} src={file(`${k}-${i}.webp`)} alt={i === n ? alt : ""} aria-hidden={i !== n} loading={i ? "eager" : "lazy"} decoding="sync" className="block size-full object-cover object-top" />);
  const press = (i: number) => { begun.current = true; setRun(false); setN(i < n ? i : i + 1); };
  const again = () => { begun.current = true; if (!run && n === ALL) setN(0); setRun(!run); };
  return (
    <section id="less" className={`${WRAP} pt-28`}>
      <div className="mb-8 max-w-2xl"><h2 className="text-4xl font-semibold md:text-5xl">As Little as You Like</h2><p className="mt-3 text-lg text-muted">Leave out what you don't need, one part at a time, or all of it at once.</p></div>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <div ref={box} className="relative sm:pr-10 sm:pb-10">
          <div className="stack hidden aspect-[16/10] rounded-ui-lg border border-border sm:grid">{layer("l", "Ametone on a computer with fewer parts")}</div>
          <Phone stack className="mx-auto w-60 sm:absolute sm:right-0 sm:bottom-0 sm:w-[19%]">{layer("ml", "Ametone on a phone with fewer parts")}</Phone>
        </div>
        <div>
          <div role="group" aria-label="Parts of the app" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {PARTS.map((p, i) => (
              <button key={p} type="button" aria-pressed={i >= n} onClick={() => press(i)} className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-ui border border-dashed border-border-strong px-3.5 text-left text-sm font-medium text-muted transition-colors duration-300 hover:text-fg aria-pressed:border-solid aria-pressed:border-primary/60 aria-pressed:bg-surface aria-pressed:text-primary focus-ring lg:min-h-10 [&>svg]:size-4 [&>svg]:shrink-0">
                {i >= n ? <Eye aria-hidden /> : <EyeOff aria-hidden />}{p}
              </button>))}
          </div>
          <Button variant="ghost" size="md" className="mt-3 min-h-11 px-3.5" icon={run ? <Pause /> : <Play />} onClick={again}>{run ? "Pause" : n === ALL ? "Play Again" : "Play"}</Button>
        </div>
      </div>
    </section>
  );
}
