import { Badge, Button } from "my-you-eye";
import { ArrowDown, ArrowRight, Blend, CloudRain, Download, History, Keyboard, Laptop, ListMusic, MoonStar, Server, Smartphone, Trash2, Users } from "lucide-react";
import { WRAP, doc, file, go } from "./base";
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
  ["Is it a streaming service?", "No. Ametone is a music player for the files you own."],
  ["Does it come with music?", "No. You add your own, or find openly licensed music on the Internet Archive."],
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
const DEVICES: [string, string, string, string][] = [["player", "Without Internet", "Download albums and playlists. They play with no connection.", "offline"], ["aurora", "On Every Device", "Pause on one, go on with another, or play on several at once.", "several-devices"], ["share", "With Friends", "Send a playlist as a link. It opens in any browser.", "sharing"]];
const WAYS: [React.ReactNode, string, string, string, string][] = [
  [<Smartphone />, "On Your Phone", "Android. Pick a folder and press play.", "Coming to Google Play", "on-your-phone"],
  [<Laptop />, "On Your Computer", "Linux. One file to download and open.", "AppImage, Flatpak or Nix", "on-your-computer"],
  [<Server />, "On Your Server", "Docker. One library for all your devices.", "Opens in any browser", "on-your-server"],
];

export function Landing() {
  return <>
    <section aria-labelledby="top" className="bg-cover bg-center" style={{ backgroundImage: `linear-gradient(transparent 70%, var(--color-bg)), url(${file("bg.webp")})` }}>
      <div className={`${WRAP} grid items-center gap-x-16 gap-y-12 pt-12 pb-16 lg:min-h-[min(44rem,calc(100dvh-4rem))] lg:grid-cols-[1.1fr_1fr] lg:py-14`}>
        <div>
          <h1 id="top" className="text-[clamp(2.9rem,7vw,5.75rem)] leading-[1.02] font-semibold">Your music.<br /><span className="text-primary">Your rules.</span></h1>
          <p className="mt-5 max-w-[30rem] text-lg text-fg/90 sm:text-xl">Ametone is an open source player for the music you own: on your phone, your computer or your own server.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button variant="primary" size="lg" className="min-h-11" icon={<Download />} onClick={go(doc("install"))}>Download</Button><Button variant="secondary" size="lg" className="min-h-11" icon={<ArrowDown />} onClick={show("tour")}>See It in Use</Button></div>
        </div>
        <Record />
      </div>
    </section>
    <Tour />
    <section className={`${WRAP} grid items-start gap-10 pt-28 lg:grid-cols-[1fr_1.1fr]`}>
      <div className="min-w-0"><Title sub="Pick a look and listen. Every change can be undone.">Shape the Sound</Title><HearIt /></div>
      <img src={file("fx.webp")} alt="Audio effects in Ametone: ready-made looks on top, sliders for each band below" className="block w-full rounded-ui-lg border border-border-subtle" loading="lazy" />
    </section>
    <Looks />
    <Less />
    <section className={`${WRAP} pt-28`}>
      <Title sub="With your own server, every device plays the same library.">Take It With You</Title>
      <div className="grid gap-12 sm:grid-cols-3 sm:gap-8">
        {DEVICES.map(([src, t, d, to]) => (
          <figure key={src} className="mx-auto my-0 w-full max-w-[16.5rem] text-center text-balance">
            <Phone><img src={file(`m-${src}.webp`)} alt={`Ametone on a phone: ${t}`} className="object-cover object-top" loading="lazy" /></Phone>
            <figcaption className="mt-4"><h3 className="text-xl font-semibold"><a href={doc(to)} className="group inline-flex min-h-11 items-center gap-2 rounded-ui hover:text-primary focus-ring">{t}<ArrowRight aria-hidden className="size-5 text-primary transition-transform group-hover:translate-x-0.5" /></a></h3><p className="text-muted">{d}</p></figcaption>
          </figure>))}
      </div>
    </section>
    <section className={`${WRAP} grid gap-x-16 pt-28 lg:grid-cols-[1fr_2fr]`}>
      <Title>There Is More</Title>
      <ul className="m-0 grid list-none gap-x-12 p-0 sm:grid-cols-2">{MORE.map(([icon, t, d]) => <li key={t} className="flex gap-4 border-t border-border-subtle py-5 first:border-t-0 first:pt-1 sm:nth-2:border-t-0 sm:nth-2:pt-1 [&>svg]:mt-0.5 [&>svg]:size-5 [&>svg]:shrink-0 [&>svg]:text-primary">{icon}<div><h3 className="font-semibold">{t}</h3><p className="mt-1 text-muted">{d}</p></div></li>)}</ul>
    </section>
    <section id="get" className={`${WRAP} pt-28`}>
      <Title sub="You can change this later. Your files stay where they are.">Where Is Your Music?</Title>
      <div className="grid gap-4 md:grid-cols-3">{WAYS.map(([icon, t, d, note, at]) => (
        <a key={at} href={doc("install", at)} className="group flex flex-col items-start rounded-ui-lg border border-border bg-surface p-6 transition-colors hover:border-primary focus-ring">
          <h3 className="flex items-center gap-3 text-xl font-semibold [&>svg]:size-6 [&>svg]:shrink-0 [&>svg]:text-primary">{icon}{t}</h3><p className="mt-2 mb-5 text-muted">{d}</p>
          <span className="mt-auto flex w-full items-center justify-between gap-3"><Badge size="md">{note}</Badge><ArrowRight className="size-5 text-muted transition-colors group-hover:text-primary" aria-hidden /></span>
        </a>))}</div>
    </section>
    <section className={`${WRAP} pt-28`}><Title>Good to Know</Title><Answers of={ASK} wide /></section>
  </>;
}
