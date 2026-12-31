import { useEffect, useRef, useState } from "react";
import { calm } from "./audio";
import { file } from "./base";

/** A picture that moves: a short silent loop, only while it is on screen. With reduced motion its first picture stands. */
export function Loop({ name, label, on = true }: { name: string; label: string; on?: boolean }) {
  const el = useRef<HTMLVideoElement>(null), [seen, setSeen] = useState(false), [asked, setAsked] = useState(false), run = on && seen;
  useEffect(() => { const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting && !calm())); o.observe(el.current!); return () => o.disconnect(); }, []);
  useEffect(() => { if (run) setAsked(true); }, [run]);
  useEffect(() => { if (asked) el.current?.load(); }, [asked]);
  useEffect(() => { if (run) void el.current?.play().catch(() => {}); else el.current?.pause(); }, [run, asked]);
  return <video ref={el} aria-hidden={!on} aria-label={label} poster={file(`${name}.webp`)} muted loop playsInline preload="none" className="block size-full object-cover">{asked && <><source src={file(`${name}.av1.mp4`)} type='video/mp4; codecs="av01.0.08M.10"' /><source src={file(`${name}.mp4`)} type="video/mp4" /></>}</video>;
}
