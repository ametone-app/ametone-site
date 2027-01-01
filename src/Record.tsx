import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Button, SegmentedControl, Slider } from "my-you-eye";
import { AudioLines, Pause, Play } from "lucide-react";
import { onOtherSound, soundStarts } from "./audio";
import { file } from "./base";

const SOUNDS = { lofi: { title: "Night Owl", by: "Broke For Free", src: file("night-owl.mp3") }, track: { title: "Stillwater", by: "Original instrumental", src: file("Stillwater.mp3") }, rain: { title: "Rain", by: "Ambience", src: file("window.mp3") } };
type Sound = keyof typeof SOUNDS;
const OPTIONS = [{ value: "track" as Sound, label: "Track" }, { value: "lofi" as Sound, label: "Lo-Fi" }, { value: "rain" as Sound, label: "Ambience" }];
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** The record beside the opening words, and the player under it that turns it. */
export function Record() {
  const el = useRef<HTMLAudioElement>(null), [which, setWhich] = useState<Sound>("track"), [on, setOn] = useState(false), [at, setAt] = useState({ t: 0, of: 0 });
  const stop = useRef(() => el.current?.pause()).current, now = SOUNDS[which];
  useEffect(() => onOtherSound(stop), [stop]);
  const play = () => { soundStarts(stop); void el.current!.play(); };
  const choose = (v: Sound) => { const was = on; setWhich(v); setAt({ t: 0, of: 0 }); requestAnimationFrame(() => { el.current!.load(); if (was) play(); }); };
  return (
    <div className="mx-auto w-full max-w-[31rem]">
      <div className={`record ${on ? "playing" : ""}`} aria-hidden>
        <div className="vinyl"><div className="disc"><span>AMETONE</span><i /><small>STEREO</small></div></div>
        <div className="jacket" style={{ "--art": `url(${file("hills.webp")})` } as CSSProperties}><div className="spine" /><div className="print"><div><AudioLines className="size-[4cqw]" /><span>AMETONE</span></div><b>{now.title}</b><div><span>{which === "rain" ? "FIELD RECORDING" : "STUDIO SESSION"}</span></div></div></div>
      </div>
      <div className="mt-6 rounded-ui-lg border border-border bg-bg/80 p-3">
        <SegmentedControl aria-label="Sound" options={OPTIONS} value={which} onValueChange={choose} size="lg" fullWidth className="tabs w-full" />
        <div className="mt-3 flex items-center gap-3">
          <Button variant="secondary" size="lg" className="size-11 shrink-0 rounded-full! p-0" aria-label={on ? "Pause" : `Play ${now.title}`} onClick={() => (on ? el.current!.pause() : play())}>{on ? <Pause className="fill-current" /> : <Play className="fill-current" />}</Button>
          <div className="w-32 shrink-0"><p className="text-sm font-semibold">{now.title}</p><p className="truncate text-xs text-muted">{now.by}</p></div>
          <Slider aria-label="Position" className="min-w-0 flex-1" min={0} max={at.of || 1} step={0.1} value={at.t} onValueChange={(v) => { el.current!.currentTime = v; }} />
          <span className="w-9 shrink-0 text-right text-xs tabular-nums text-muted">{clock(at.t)}</span>
        </div>
      </div>
      <audio ref={el} src={now.src} loop preload="metadata" onPlay={() => setOn(true)} onPause={() => setOn(false)} onTimeUpdate={(e) => setAt({ t: e.currentTarget.currentTime, of: e.currentTarget.duration || 0 })} onLoadedMetadata={(e) => setAt({ t: 0, of: e.currentTarget.duration || 0 })} />
    </div>
  );
}
