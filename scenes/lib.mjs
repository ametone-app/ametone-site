import { pathToFileURL } from "node:url"; import fs from "node:fs"; import { execFileSync } from "node:child_process"; export const { chromium } = await import("playwright"); export const APP = process.env.AMETONE_APP, { givePicture, pictureShown } = await import(pathToFileURL(APP + "/frontend/tests/picture-lib.mjs").href);
export const S = process.env.SAMPLE, B = "http://127.0.0.1:18760", sleep = (n) => new Promise((r) => setTimeout(r, n));
export const D = { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.25 }, P = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true };
export const browser = () => chromium.launch({ channel: "chromium", args: ["--mute-audio", "--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=gl", "--autoplay-policy=no-user-gesture-required"] });
const SWM = fs.readFileSync(S + "/swm.json", "utf8");
export async function open(b, size, at, ls = {}) {
  const c = await b.newContext({ serviceWorkers: "block", locale: "en-GB", ...size }); await c.addInitScript(([ls, swm]) => { const l = { "ametone.shared": "off", "ametone.stories.daily": "off", "ametone.rain": "off", "ametone.shared-with-me": swm, ...ls }; for (const k in l) localStorage[k] ??= l[k]; }, [ls, SWM]);
  if (!size.hasTouch) await c.addInitScript(() => addEventListener("DOMContentLoaded", () => { const d = document.createElement("div"); d.style.cssText = "position:fixed;z-index:2147483647;left:0;top:0;pointer-events:none;width:22px;height:22px;transform:translate(-60px,-60px);filter:drop-shadow(0 1px 2px #000a)"; d.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 2l15 11-7 1.2L8.3 21z" fill="#fff" stroke="#111" stroke-width="1.3" stroke-linejoin="round"/></svg>'; document.documentElement.append(d); addEventListener("mousemove", (e) => { d.style.transform = `translate(${e.clientX - 3}px,${e.clientY - 2}px)`; }, true); }));
  await c.route("**/config", async (r) => { const a = await r.fetch(), j = await a.json(); j.sources = (j.sources ?? []).filter((s) => ["archive", "livemusic"].includes(s.id)); await r.fulfill({ response: a, json: j }); }); const p = await c.newPage(); if (size.hasTouch && size.viewport) await (await c.newCDPSession(p)).send("Emulation.setSafeAreaInsetsOverride", { insets: { top: 38, bottom: 18 } }); p.setDefaultTimeout(9000); p.at = [640, 760]; await p.goto(B + at); await sleep(2200); return p;
}
/** Goes to a place like a hand does, then presses. */
export async function to(p, loc, press = true, ms = 550) {
  await loc.scrollIntoViewIfNeeded(); const r = await loc.boundingBox(), x = r.x + r.width / 2, y = r.y + r.height / 2;
  if (p.touch) { if (press) await loc.tap(); return; }
  const [a, b] = p.at, n = Math.round(ms / 16); for (let i = 1; i <= n; i++) { const t = i / n, e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2; await p.mouse.move(a + (x - a) * e, b + (y - b) * e); await sleep(11); } p.at = [x, y]; await sleep(120); if (press) await p.mouse.click(x, y);
}
export async function drag(p, x1, y1, x2, y2, ms = 900) { await p.mouse.move(x1, y1); await p.mouse.down(); const n = Math.round(ms / 16); for (let i = 1; i <= n; i++) { const t = i / n, e = t * t * (3 - 2 * t); await p.mouse.move(x1 + (x2 - x1) * e, y1 + (y2 - y1) * e); await sleep(11); } await p.mouse.up(); p.at = [x2, y2]; }
/** Records what `act` does as a film without sound. */
export async function film(p, name, act) {
  const dir = `${S}/f-${name}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir); const cdp = await p.context().newCDPSession(p), fr = [];
  cdp.on("Page.screencastFrame", (e) => { const f = `${dir}/${String(fr.length).padStart(5, "0")}.jpg`; fs.writeFileSync(f, Buffer.from(e.data, "base64")); fr.push([e.metadata.timestamp, f]); cdp.send("Page.screencastFrameAck", { sessionId: e.sessionId }).catch(() => {}); });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, everyNthFrame: 1 }); try { await act(); } finally { await cdp.send("Page.stopScreencast"); await sleep(200); }
  const end = fr.at(-1)[0], list = fr.map(([t, f], i) => `file '${f}'\nduration ${Math.max(0.001, (fr[i + 1]?.[0] ?? end + 0.05) - t).toFixed(4)}`).join("\n"); fs.writeFileSync(dir + "/l.txt", list + `\nfile '${fr.at(-1)[1]}'\n`);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", dir + "/l.txt", "-vf", "fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2:in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-crf", "23", "-preset", "slow", "-movflags", "+faststart", `${S}/${name}.mp4`]);
  console.log(name, fr.length, "frames", (end - fr[0][0]).toFixed(1), "s", (fr.length / (end - fr[0][0])).toFixed(0), "fps", Math.round(fs.statSync(`${S}/${name}.mp4`).size / 1024), "KB"); fs.rmSync(dir, { recursive: true, force: true });
}
