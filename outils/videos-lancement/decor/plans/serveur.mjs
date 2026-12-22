import http from "http"; import fs from "fs"; import path from "path";
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".woff2": "font/woff2", ".jpg": "image/jpeg" };
/** un petit serveur local, le temps d'un rendu */
export const serveur = d => new Promise(r => { const s = http.createServer((q, a) => { const f = path.join(d, decodeURIComponent(q.url.split("?")[0])); if (!f.startsWith(d) || !fs.existsSync(f)) { a.writeHead(404); return a.end(); } a.writeHead(200, { "content-type": T[path.extname(f)] ?? "application/octet-stream" }); fs.createReadStream(f).pipe(a); }).listen(0, "127.0.0.1", () => r({ url: "http://127.0.0.1:" + s.address().port, fin: () => s.close() })); });
