import { useState, type ComponentType, type ReactNode } from "react";
import { Badge, Comparison, SegmentedControl } from "my-you-eye";
import { Smartphone } from "lucide-react";
import { file } from "./base";
import { Loop } from "./Loop";
import { Phone } from "./Phone";
import type { Block } from "./types";

/** What the guide says beside a picture: name, text, and the text's blocks. */
type Props = { terms: [string, ReactNode, Block[]][]; children?: ReactNode };

/** Steps with a phone beside them. */
const beside = (name: string, alt: string, moves = false) => function Beside({ children }: Props) {
  return <div className="beside grid gap-x-12 gap-y-8 md:grid-cols-[minmax(0,1fr)_13rem]"><div className="min-w-0">{children}</div><Phone className="mx-auto w-52 self-start md:mt-6">{moves ? <Loop name={name} label={alt} /> : <img src={file(`${name}.webp`)} alt={alt} loading="lazy" />}</Phone></div>;
};

/** The app at work, without sound: a computer's window, on a phone the phone's own film. */
const film = (name: string, small: string, label: string) => function Film() {
  return <><div className="mt-8 aspect-[16/10] overflow-hidden rounded-ui-lg border border-border max-sm:hidden"><Loop name={name} label={label} /></div><Phone className="mx-auto mt-8 w-60 sm:hidden"><Loop name={small} label={label} /></Phone></>;
};

/** The place for Google Play's button: said, not pressed, until the app is there. */
const Store = () => <p className="flex min-h-11 w-fit items-center gap-3 rounded-ui border border-border bg-surface px-4 py-2 text-fg"><Smartphone aria-hidden className="size-5 text-muted" />Google Play<Badge size="md">Coming Soon</Badge></p>;

const SURFACES: Record<string, string> = { Solid: "solid", Frosted: "frosted", Tinted: "tint", Clear: "clear" };
function Surfaces({ terms }: Props) {
  return <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2">{terms.map(([t, d]) => <figure key={t} className="m-0"><img src={file(`s-${SURFACES[t]}.webp`)} alt={`A menu, the player and its slider with ${t}`} loading="lazy" className="block aspect-[1000/815] w-full rounded-ui-lg border border-border-subtle" /><figcaption className="mt-3"><h3 className="text-lg font-semibold">{t}</h3><div className="text-muted">{d}</div></figcaption></figure>)}</div>;
}

const BACK: Record<string, string> = { Aurora: "aurora", Bars: "cover", "Your Picture": "forest" };
function Background({ terms }: Props) {
  const [v, set] = useState(terms[0][0]);
  return <figure className="m-0 mt-6"><SegmentedControl aria-label="Background" options={terms.map(([t]) => ({ value: t, label: t }))} value={v} onValueChange={set} size="lg" fullWidth className="tabs mb-4 w-full" />
    <div className="stack grid aspect-[16/10] rounded-ui-lg border border-border-subtle">{terms.map(([t]) => <div key={t} data-on={t === v ? "" : undefined} className="size-full">{t === "Your Picture" ? <img src={file(`d-${BACK[t]}.webp`)} alt={t === v ? `Ametone with ${t}` : ""} className="block size-full object-cover" /> : <Loop name={`d-${BACK[t]}-loop`} label={`Ametone with ${t}`} on={t === v} />}</div>)}</div>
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

/** The app's own row for Minimal; the picture under it answers. */
function Minimal() {
  const [v, set] = useState("Off");
  return <div className="mt-6 overflow-hidden rounded-ui-lg border border-border bg-surface">
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4"><span><span className="block font-semibold">Minimal</span><span className="block text-sm text-muted">{v === "Off" ? "Less on the screen, faster on slow devices" : "Only what you need to play"}</span></span><SegmentedControl aria-label="Minimal" options={["Off", "Full"].map((o) => ({ value: o, label: o }))} value={v} onValueChange={set} size="lg" fullWidth className="tabs w-full sm:w-60" /></div>
    <div className="stack grid aspect-[16/8] border-t border-border">{["aurora", "minimal"].map((n) => <img key={n} data-on={(n === "minimal") === (v === "Full") ? "" : undefined} src={file(`d-${n}.webp`)} alt="" className="block size-full object-cover object-top" />)}</div>
  </div>;
}

/** Import's search with its two small controls, and what they do. */
const SearchBox = ({ children }: Props) => <div className="mt-6"><picture><source media="(max-width: 639px)" srcSet={file("p-search.webp")} /><img src={file("search.webp")} alt="The search in Import, with the switch Music Only above it and a globe at its end" loading="lazy" className="block w-full rounded-ui-lg" /></picture>{children}</div>;

/** What `<!-- show: name -->` in the guide draws. */
export const SHOWS: Record<string, ComponentType<Props>> = {
  "google-play": Store, "film-import": film("import", "p-import", "A song gets its details and effects in Import"), "film-details": film("details", "p-import", "Search Details fills in a song"), "film-library": film("library", "p-library", "A song plays in the library and in the full player"), "phone-library": beside("m-aurora-loop", "A library on a phone", true), "phone-share": beside("m-share", "A shared playlist as a guest sees it on a phone"), "phone-study": beside("m-study-loop", "A Study session on a phone", true),
  search: SearchBox, surfaces: Surfaces, background: Background, readable: Readable, minimal: Minimal,
};
