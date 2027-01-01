// The moving backgrounds of the docs as short loops without a seam: node loops.mjs [d-aurora | d-cover | m-aurora | m-study]
import { execFileSync } from "node:child_process"; import fs from "node:fs"; import { browser, open, D, P, S, sleep, film } from "./slow.mjs";
const want = process.argv.slice(2), bd = JSON.stringify, STUDY = 30;
const AURORA = { "ametone.surface": bd({ surface: "frosted", dark: 0 }), "ametone.backdrop": bd({ look: "aurora" }) };
const BARS = { "ametone.surface": bd({ surface: "solid", dark: 0 }), "ametone.backdrop": bd({ look: "bars", accent: "cover", barsHeight: 0.24, amount: { bars: 32 } }) };
for (const [n, size, ls, song] of [["d-aurora", D, AURORA, "Clair de Lune"], ["d-cover", D, BARS, "Time Flux"], ["m-aurora", P, AURORA, "Clair de Lune"], ["m-study", P, { "ametone.study": bd({ focus: 5 }) }, null]]) {
  if (want.length && !want.includes(n)) continue;
  const T = song ? 8 : STUDY, OVER = song ? 1 : 0.4, b = await browser(size === P ? 2 : 1.5), p = await open(b, size, song ? "/#/library/all" : "/#/study", ls), row = p.locator("main [role=list] [data-row-main]").filter({ hasText: song }).first();
  if (!song) { await p.getByRole("button", { name: "Choose Picture" }).tap(); await sleep(600); await p.getByRole("group", { name: "Picture" }).getByRole("button").nth(1).tap(); await sleep(400); await p.keyboard.press("Escape"); await sleep(400); await p.getByRole("button", { name: "Start Session" }).tap(); }
  else await (size === P ? row.tap() : row.click()); await p.mouse.move(-60, -60).catch(() => {}); await sleep(3500);
  await p.evaluate(() => document.querySelectorAll("div[style*='2147483647']").forEach((e) => e.remove())); await film(p, n, () => sleep((T + OVER) * 1000)); await b.close();
  // Its end fades into its start, so no seam shows. Study keeps the clock's own pace.
  const src = `${S}/${n}.mp4`, w = size === P ? 480 : 1280, cut = `[0:v]fps=30,scale=${w}:-2:flags=lanczos,split[a][b];[a]trim=${OVER}:${T + OVER},setpts=PTS-STARTPTS[m];[b]trim=0:${OVER},setpts=PTS-STARTPTS[s];[m][s]xfade=transition=fade:duration=${OVER}:offset=${T - OVER},format=yuv420p`;
  const tags = ["-an", "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "iec61966-2-1", "-movflags", "+faststart"];
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", `${S}/${n}.av1.mp4`, "-filter_complex", cut + "10le[v]", "-map", "[v]", "-c:v", "libsvtav1", "-crf", "34", "-preset", "4", ...tags, `${S}/out/${n}.av1.mp4`]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", src, "-filter_complex", cut + "[v]", "-map", "[v]", "-c:v", "libx264", "-crf", "24", "-preset", "slow", ...tags, `${S}/out/${n}.mp4`]);
  for (const x of [".av1.mp4", ".mp4"]) { fs.rmSync(`${S}/${n}${x}`); console.log(n + x, Math.round(fs.statSync(`${S}/out/${n}${x}`).size / 1024), "KB"); }
}
