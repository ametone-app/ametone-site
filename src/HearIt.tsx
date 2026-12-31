import { useEffect, useRef, useState } from "react"; import { Button, SegmentedControl } from "my-you-eye"; import { Pause, Play } from "lucide-react"; import { onOtherSound, soundStarts } from "./audio"; import { file } from "./base";
const LOOKS = [{ value: "plain", label: "Original" }, { value: "slow", label: "Slowed + Reverb" }, { value: "night", label: "Nightcore" }, { value: "around", label: "8D Audio" }], RATE: Record<string, number> = { slow: 0.85, night: 1.25 };
type Graph = { ctx: AudioContext; el: HTMLAudioElement; wet: GainNode; pan: StereoPannerNode; lfo: GainNode };
/** Stillwater through the browser's own effects: near what the app renders, not the same. */
function build(): Graph {
  const ctx = new AudioContext(), el = new Audio(file("Stillwater.mp3")); el.loop = true; el.preservesPitch = false;
  const src = ctx.createMediaElementSource(el), pan = ctx.createStereoPanner(), wet = ctx.createGain(), room = ctx.createConvolver(), osc = ctx.createOscillator(), lfo = ctx.createGain();
  const n = ctx.sampleRate * 2.6, ir = ctx.createBuffer(2, n, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 3; }
  room.buffer = ir; wet.gain.value = 0; lfo.gain.value = 0; osc.frequency.value = 0.12; osc.connect(lfo).connect(pan.pan); osc.start();
  src.connect(pan).connect(ctx.destination); pan.connect(room).connect(wet).connect(ctx.destination); return { ctx, el, wet, pan, lfo };
}
export function HearIt() {
  const g = useRef<Graph | null>(null), [on, setOn] = useState(false), [look, setLook] = useState("plain");
  const wear = (v: string) => { setLook(v); const a = g.current; if (!a) return; const t = a.ctx.currentTime; a.el.playbackRate = RATE[v] ?? 1; a.wet.gain.setTargetAtTime(v === "slow" ? 0.45 : 0, t, 0.1); a.lfo.gain.setTargetAtTime(v === "around" ? 0.9 : 0, t, 0.1); };
  const stop = useRef(() => { g.current?.el.pause(); setOn(false); }).current; useEffect(() => { const off = onOtherSound(stop); return () => { off(); stop(); }; }, [stop]);
  const press = () => { const a = (g.current ??= build()); void a.ctx.resume(); if (on) a.el.pause(); else { soundStarts(stop); wear(look); void a.el.play(); } setOn(!on); };
  return <div className="flex flex-col items-start gap-4"><Button variant="secondary" size="lg" icon={on ? <Pause /> : <Play />} onClick={press} reserveLabels={["Play Stillwater", "Pause"]}>{on ? "Pause" : "Play Stillwater"}</Button><SegmentedControl aria-label="Look of the sound" options={LOOKS} value={look} onValueChange={wear} size="lg" scrollable className="tabs max-w-full" /></div>;
}
