import { Link } from "my-you-eye";
import { BASE, WRAP } from "./base";
const W = "https://commons.wikimedia.org/wiki/File:", CMA = "https://www.clevelandart.org/art/collection/search?search=";
const by = (l: [string, string, string][]) => l;
const GROUPS: [string, string, [string, string, string][]][] = [
  ["Albums", "Covers and music shown in the pictures, shared by the artists under Creative Commons.", by([
    ["Broke For Free", "Layers, Slam Funk, Directionless EP · CC BY", "https://archive.org/details/BrokeForFreeLayers"], ["Chris Zabriskie", "Direct to Video, Reappear, Thoughtless · CC BY", "https://archive.org/details/ChrisZabriskieReappear"],
    ["Josh Woodward", "Ashes, Sandcastles, Crawford Street, The Shade From Our Trees · CC BY", "https://archive.org/details/JoshWoodward-Ashes"], ["Revolution Void", "The Politics of Desire · CC BY", "https://archive.org/details/RevolutionVoid-ThePoliticsOfDesire"],
    ["Tours", "Enthusiast · CC BY", "https://archive.org/details/Enthusiast-12325"], ["Brad Sucks", "Out of It · CC BY-SA", "https://archive.org/details/Out_Of_It-3406"], ["Jahzzar", "Bunk, Dune, Kuddelmuddel, Message · CC BY-SA", "https://archive.org/details/Jahzzar-Bunk"]])],
  ["Paintings", "On the classical albums and as a background.", by([
    ["The Cleveland Museum of Art", "Church, Cole, Monet, Van Gogh, Turner, Renoir, Redon, Whistler, de Hooch, Bosschaert, Maufra · CC0", CMA], ["Caspar David Friedrich", "Two Men Contemplating the Moon, about 1825–30, The Met · public domain", "https://www.metmuseum.org/art/collection/search/438417"], ["David Revoy", "Rain City and Komona, on two playlists · CC BY", "https://www.peppercarrot.com"],
    ["Bach", "Portrait by Elias Gottlob Haussmann, 1746 · public domain", W + "Johann_Sebastian_Bach_1746.jpg"], ["Mozart", "Portrait · public domain", W + "Mozartportrait.jpg"], ["Beethoven", "Portrait by Joseph Karl Stieler, 1820 · public domain", W + "Beethoven_1820.jpg"]])],
  ["Photos", "In Study, on the record and as backgrounds. All CC0.", by([
    ["Tobias Tullius", "Foggy Hills", W + "Foggy_Hills_(Unsplash).jpg"], ["Joel Desrochers", "Nighttime Coastline", W + "Nighttime_Coastline_(Unsplash).jpg"], ["Gabriele Diwald", "It's Raining", W + "It%27s_raining_(Unsplash).jpg"], ["Pavan Trikutam", "Cozy Den", W + "Cozy_Den_(Unsplash).jpg"], ["Jez Timms", "Vintage Lamp and Books", W + "Vintage_lamp_and_books_(Unsplash).jpg"]])],
  ["Sound", "What you can play on this site.", by([["Stillwater", "Instrumental made for this site", BASE], ["Night Owl", "Broke For Free, from Directionless EP · CC BY 3.0", "https://archive.org/details/Directionless_EP-8295"], ["Rain", "Rain on Window Loop from OpenGameArt · CC0", "https://opengameart.org/content/rain-on-window-loop"]])],
];
export function Credits() {
  return <div className={`${WRAP} pt-14`}><div className="max-w-2xl"><h1 className="text-4xl font-semibold md:text-5xl">Credits</h1><p className="mt-3 text-lg text-muted">The library you see on this site is a sample. Classical titles in it are played by other recordings. Thank you to everyone whose work it shows.</p></div>
    {GROUPS.map(([t, d, l]) => <section key={t} className="grid gap-x-10 gap-y-4 pt-14 md:grid-cols-[14rem_minmax(0,1fr)]"><div><h2 className="text-2xl font-semibold">{t}</h2><p className="mt-1 text-sm text-muted">{d}</p></div>
      <dl className="m-0 divide-y divide-border-subtle border-y border-border-subtle">{l.map(([who, what, href]) => <div key={who} className="grid gap-x-6 py-3 sm:grid-cols-[14rem_minmax(0,1fr)]"><dt><Link href={href}>{who}</Link></dt><dd className="m-0 text-muted">{what}</dd></div>)}</dl></section>)}
  </div>;
}
