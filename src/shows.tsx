import { useState, type ComponentType, type ReactNode } from "react";
import { Comparison, SegmentedControl, Switch } from "my-you-eye";
import { file } from "./base";
import { Phone } from "./Phone";
import type { Block } from "./types";

/** What the guide says beside a picture: name, text, and the text's blocks. */
type Props = { terms: [string, ReactNode, Block[]][]; children?: ReactNode };

/** Steps with a phone beside them. */
const beside = (src: string, alt: string) => function Beside({ children }: Props) {
  return <div className="grid items-start gap-x-12 gap-y-8 md:grid-cols-[minmax(0,1fr)_13rem]"><div className="min-w-0">{children}</div><Phone className="mx-auto mt-6 w-52"><img src={file(src)} alt={alt} loading="lazy" /></Phone></div>;
};

const SURFACES: Record<string, string> = { Solid: "solid", Frosted: "frosted", Tinted: "tint", Clear: "clear" };
function Surfaces({ terms }: Props) {
  return <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2">{terms.map(([t, d]) => <figure key={t} className="m-0"><img src={file(`s-${SURFACES[t]}.webp`)} alt={`A menu, the player and its slider with ${t}`} loading="lazy" className="block aspect-[1000/815] w-full rounded-ui-lg border border-border-subtle" /><figcaption className="mt-3"><h3 className="text-lg font-semibold">{t}</h3><div className="text-muted">{d}</div></figcaption></figure>)}</div>;
}

const BACK: Record<string, string> = { Aurora: "aurora", Bars: "cover", "Your Picture": "forest" };
function Background({ terms }: Props) {
  const [v, set] = useState(terms[0][0]);
  return <figure className="m-0 mt-6"><SegmentedControl aria-label="Background" options={terms.map(([t]) => ({ value: t, label: t }))} value={v} onValueChange={set} size="lg" fullWidth className="tabs mb-4 w-full" />
    <div className="stack grid aspect-[16/10] rounded-ui-lg border border-border-subtle">{terms.map(([t]) => <img key={t} data-on={t === v ? "" : undefined} src={file(`d-${BACK[t]}.webp`)} alt={t === v ? `Ametone with ${t}` : ""} className="block size-full object-cover" />)}</div>
    <figcaption className="mt-3 min-h-14 text-muted" aria-live="polite">{terms.find(([t]) => t === v)![1]}</figcaption></figure>;
}

const PAIRS: Record<string, [string, string]> = { "Adaptive Text": ["zt-off", "zt-adaptive"], "Soften Behind Text": ["zs-adaptive", "zs-both"] };
/** Close-ups, so the difference shows: the setting off on the left, on on the right. */
function Readable({ terms }: Props) {
  return <div className="mt-6 grid gap-12">{terms.map(([t, d]) => <figure key={t} className="m-0">
    <figcaption className="mb-4"><h3 className="text-xl font-semibold">{t}</h3><div className="text-muted">{d}</div></figcaption>
    <Comparison mode="wipe" defaultValue={50} before={<img src={file(`${PAIRS[t][1]}.webp`)} alt={`${t} on`} className="block aspect-[500/312] w-full" />} after={<img src={file(`${PAIRS[t][0]}.webp`)} alt={`${t} off`} className="block aspect-[500/312] w-full" />} />
    <p aria-hidden className="mt-2 flex justify-between text-sm text-muted"><span>Off</span><span>Drag the line</span><span>On</span></p></figure>)}</div>;
}

/** The app's own row for Minimal; the picture under it answers the switch. */
function Minimal() {
  const [on, set] = useState(false);
  return <div className="mt-6 overflow-hidden rounded-ui-lg border border-border bg-surface">
    <label className="flex cursor-pointer items-center justify-between gap-6 px-5 py-4"><span><span className="block font-semibold">Minimal</span><span className="block text-sm text-muted">Better on slow devices</span></span><Switch checked={on} onCheckedChange={set} aria-label="Minimal" /></label>
    <div className="stack grid aspect-[16/8] border-t border-border">{["aurora", "minimal"].map((n) => <img key={n} data-on={(n === "minimal") === on ? "" : undefined} src={file(`d-${n}.webp`)} alt="" className="block size-full object-cover object-top" />)}</div>
  </div>;
}

/** What `<!-- show: name -->` in the guide draws. */
export const SHOWS: Record<string, ComponentType<Props>> = {
  "phone-library": beside("m-aurora.webp", "A library on a phone"), "phone-share": beside("m-share.webp", "A shared playlist as a guest sees it on a phone"), "phone-study": beside("m-study.webp", "A Study session on a phone"),
  surfaces: Surfaces, background: Background, readable: Readable, minimal: Minimal,
};
