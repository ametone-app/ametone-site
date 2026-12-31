import { Badge, Button, Link } from "my-you-eye";
import { ArrowDown, ArrowRight, Blend, CloudRain, Download, History, Keyboard, Laptop, ListMusic, MoonStar, Play, Server, Smartphone, Trash2, Users } from "lucide-react";
import { WRAP, doc, file } from "./base";
import { Answers } from "./Shell";
import { HearIt } from "./HearIt";
import { Record } from "./Record";
import { Phone } from "./Phone";
import { Tour } from "./Tour";
import { Less } from "./Less";
import { Looks } from "./Looks";

const show = (id: string) => () => { history.replaceState(null, "", `#${id}`); document.getElementById(id)!.scrollIntoView(); };
const Title = ({ children, sub }: { children: string; sub?: string }) => <div className="mb-8 max-w-2xl"><h2 className="text-4xl font-semibold md:text-5xl">{children}</h2>{sub && <p className="mt-3 text-lg text-muted">{sub}</p>}</div>;

const ASK: [string, string][] = [
  ["Does it come with music?", "No. Ametone plays the music files you already have. It is not a store or a streaming service."],
  ["Can it get music from the internet?", "From the Internet Archive, which has openly licensed and public domain music. Any other source is a separate plugin that you would have to add yourself. Please use only music you have the right to."],
  ["Do I need a server or an account?", "No. On Android and Linux it works with a folder on the device. Playing on several devices, accounts and share links need your own server."],
  ["Who can hear what I share?", "Whoever has the link, until you end it. The music comes from your own server, and you see and end your links in the library."],
  ["What data do you collect?", "None. There is no tracking and there are no ads. Your songs, playlists and stats stay on your device and your own server."],
  ["How do I delete my account?", "In Settings › Account › Remove Account. Accounts exist only on your own server, so nothing of it stays with us."],
  ["What happens to my files?", "They stay in your folder, in the format they have. Details you change are written into the files, so other players see them too."],
  ["Which devices does it run on?", "Android and Linux have an app. An iPhone, a Mac or a Windows computer opens your server in the browser."],
];
const MORE: [React.ReactNode, string, string][] = [
  [<Blend />, "Crossfade", "One song fades into the next."], [<ListMusic />, "Playlists That Fill Themselves", "By genre, mood, year or how often you play."],
  [<CloudRain />, "Background Sound", "Real recordings of rain, a cabin or the shore."], [<MoonStar />, "Sleep Timer", "The music stops when you are asleep."],
  [<Users />, "Accounts", "One server, and everyone has their own playlists."], [<Keyboard />, "Keys and Remotes", "Works with a keyboard alone, and on a TV."],
  [<History />, "History", "Take back a change to a song's details, or the whole edit."], [<Trash2 />, "Trash", "Deleted songs wait 30 days."],
];
const DEVICES: [string, string, string][] = [["player", "Without Internet", "Download albums and playlists. They play with no connection."], ["library", "On Every Device", "Pause on one, go on with another, or play on several at once."], ["share", "With Friends", "Your server gives a playlist its own link. It opens in any browser and ends when you say."]];
const WAYS: [React.ReactNode, string, string, string, string][] = [
  [<Smartphone />, "On My Phone", "Android. Pick a folder and press play.", "Coming to Google Play", "on-my-phone"],
  [<Laptop />, "On My Computer", "Linux. One file to download and open.", "AppImage, Flatpak or Nix", "on-my-computer"],
  [<Server />, "On My Server", "Docker. One library for all your devices.", "Opens in any browser", "on-my-server"],
];

export function Landing() {
  return <>
    <section aria-labelledby="top" className="bg-cover bg-center" style={{ backgroundImage: `linear-gradient(transparent 70%, var(--color-bg)), url(${file("bg.webp")})` }}>
      <div className={`${WRAP} grid items-center gap-x-16 gap-y-12 pt-12 pb-16 lg:min-h-[min(44rem,calc(100dvh-4rem))] lg:grid-cols-[1.1fr_1fr] lg:py-14`}>
        <div>
          <h1 id="top" className="text-[clamp(2.9rem,7vw,5.75rem)] leading-[1.02] font-semibold">Your music.<br /><span className="text-primary">Your rules.</span></h1>
          <p className="mt-5 max-w-[30rem] text-lg text-fg/90 sm:text-xl">Ametone is an open source player for the music you own: on your phone, your computer or your own server.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button variant="primary" size="lg" className="min-h-11" icon={<Download />} onClick={show("get")}>Download</Button><Button variant="secondary" size="lg" className="min-h-11" icon={<Play />} onClick={show("tour")}>See It in Use</Button></div>
        </div>
        <Record />
      </div>
    </section>
    <Tour />
    <section className={`${WRAP} pt-28`}>
      <Title sub="Search looks a song up in open music databases. You choose what to take.">From a File to a Song</Title>
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,2fr)]">
        <p className="rounded-ui-lg border border-dashed border-border-strong px-5 py-8 text-center font-mono text-muted">track03_final(2).mp3</p>
        <ArrowRight className="mx-auto size-6 text-primary max-lg:hidden" aria-hidden /><ArrowDown className="mx-auto size-6 text-primary lg:hidden" aria-hidden />
        <div className="flex flex-col gap-5 rounded-ui-lg border border-border bg-surface p-5 sm:flex-row sm:items-center">
          <img src={file("moon.webp")} alt="The cover it found: a painting of two men looking at the moon" className="block size-32 shrink-0 rounded-ui object-cover sm:size-40" loading="lazy" />
          <div className="min-w-0"><h3 className="text-2xl font-semibold">I. Adagio sostenuto</h3><p className="text-muted">Moonlight Sonata, Op. 27 No. 2</p>
            <dl className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-1 text-sm">{[["Artist", "Ludwig van Beethoven"], ["Year", "1801"], ["Genre", "Classical, Sonata"], ["Key", "C-sharp minor"], ["Instrument", "Piano"]].map(([k, v]) => <div key={k} className="contents"><dt className="text-muted">{k}</dt><dd className="m-0">{v}</dd></div>)}</dl></div>
        </div>
      </div>
    </section>
    <section className={`${WRAP} grid items-center gap-10 pt-28 lg:grid-cols-[1fr_1.1fr]`}>
      <div className="min-w-0"><Title sub="Pick a look and listen. Every change can be undone.">Shape the Sound</Title><HearIt /></div>
      <img src={file("fx.webp")} alt="Audio effects in Ametone: ready-made looks on top, sliders for each band below" className="block w-full rounded-ui-lg border border-border-subtle" loading="lazy" />
    </section>
    <Looks />
    <Less />
    <section className={`${WRAP} pt-28`}>
      <Title sub="With your own server, every device plays the same library.">Take It With You</Title>
      <div className="grid gap-12 sm:grid-cols-3 sm:gap-8">
        {DEVICES.map(([src, t, d]) => (
          <figure key={src} className="mx-auto my-0 w-full max-w-[16.5rem] text-center text-balance">
            <Phone><img src={file(`m-${src === "library" ? "aurora" : src}.webp`)} alt={`Ametone on a phone: ${t}`} className="object-cover object-top" loading="lazy" /></Phone>
            <figcaption className="mt-6"><h3 className="text-xl font-semibold">{t}</h3><p className="mt-1.5 text-muted">{d}</p>{src === "share" && <Link href={doc("sharing")} size="target" className="mt-1 min-h-11">How Sharing Works</Link>}</figcaption>
          </figure>))}
      </div>
    </section>
    <section className={`${WRAP} pt-28`}>
      <Title>There Is More</Title>
      <ul className="m-0 grid list-none grid-cols-2 gap-x-6 gap-y-8 p-0 sm:gap-x-8 lg:grid-cols-4">{MORE.map(([icon, t, d]) => <li key={t} className="[&_svg]:size-5 [&_svg]:text-primary">{icon}<h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-muted">{d}</p></li>)}</ul>
    </section>
    <section id="get" className={`${WRAP} pt-28`}>
      <Title sub="You can change this later. Your files stay where they are.">Where Is Your Music?</Title>
      <div className="grid gap-4 md:grid-cols-3">{WAYS.map(([icon, t, d, note, at]) => (
        <a key={at} href={doc("install", at)} className="group flex flex-col items-start rounded-ui-lg border border-border bg-surface p-6 transition-colors hover:border-primary focus-ring [&>svg]:size-6 [&>svg]:text-primary">
          {icon}<h3 className="mt-4 text-xl font-semibold">{t}</h3><p className="mt-1 mb-5 text-muted">{d}</p>
          <span className="mt-auto flex w-full items-center justify-between gap-3"><Badge size="md">{note}</Badge><ArrowRight className="size-5 text-muted transition-colors group-hover:text-primary" aria-hidden /></span>
        </a>))}</div>
    </section>
    <section className={`${WRAP} pt-28`}><Title>Good to Know</Title><Answers of={ASK} wide /></section>
  </>;
}
