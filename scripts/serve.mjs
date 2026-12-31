// Shows dist/ like GitHub Pages does: npm run preview [port]. Films need answers in parts (Range).
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { pathToFileURL } from "node:url";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".mp4": "video/mp4", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
export function serve(port = 0, base = process.env.SITE_BASE ?? "/") {
  const root = path.resolve("dist"), s = http.createServer((q, r) => {
    let p = decodeURIComponent(q.url.split("?")[0]), code = 200;
    let f = path.join(root, path.normalize(p.startsWith(base) ? `/${p.slice(base.length)}` : "/none"));
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
    if (!f.startsWith(root) || !fs.existsSync(f)) { f = path.join(root, "404.html"); code = 404; }
    const n = fs.statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range ?? ""), a = m ? +m[1] : 0, z = m?.[2] ? Math.min(+m[2], n - 1) : n - 1;
    r.writeHead(m && code === 200 ? 206 : code, { "content-type": TYPES[path.extname(f)] ?? "application/octet-stream", "content-length": z - a + 1, "accept-ranges": "bytes", ...(m && { "content-range": `bytes ${a}-${z}/${n}` }) });
    fs.createReadStream(f, { start: a, end: z }).pipe(r);
  });
  return new Promise((ok) => s.listen(port, "127.0.0.1", () => ok({ url: `http://127.0.0.1:${s.address().port}${base}`, stop: () => s.close() })));
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) console.log("Open", (await serve(Number(process.argv[2] ?? 4173))).url);
