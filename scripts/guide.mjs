// Fetches the app's guide and its source (for the names of settings) into .app/.
// AMETONE_APP=<checkout> takes them from a folder, else GitHub's main branch (AMETONE_REF for another).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const WANT = ["docs/guide", "frontend/src", "desktop/main.js", "desktop/tray.js"], from = process.env.AMETONE_APP, ref = process.env.AMETONE_REF ?? "main";
fs.rmSync(".app", { recursive: true, force: true });
fs.mkdirSync(".app", { recursive: true });
if (from) for (const f of WANT) fs.cpSync(path.join(from, f), path.join(".app", f), { recursive: true });
else {
  const r = await fetch(`https://codeload.github.com/ametone-app/Ametone/tar.gz/${ref}`);
  if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
  fs.writeFileSync(".app/a.tar.gz", Buffer.from(await r.arrayBuffer()));
  execFileSync("tar", ["-xzf", "a.tar.gz", "--strip-components=1", "--wildcards", ...WANT.map((w) => `*/${w}*`)], { cwd: ".app" });
  fs.rmSync(".app/a.tar.gz");
}
console.log(`guide: ${fs.readdirSync(".app/docs/guide").length} files from ${from ?? ref}`);
