// Servidor local de desenvolvimento: arquivos estáticos + a função /api/youtube (mesmo código usado na Vercel).
// Uso: node dev/serve.mjs   (porta 8765). Para testar o YouTube, defina YOUTUBE_API_KEY no ambiente.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const porta = +(process.env.PORT || 8765);
const tipos = {".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".jpg":"image/jpeg",".png":"image/png",".svg":"image/svg+xml",".webp":"image/webp",".ico":"image/x-icon",".txt":"text/plain; charset=utf-8",".md":"text/markdown; charset=utf-8"};
const api = (await import("../api/youtube.js")).default;
http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/youtube") {
    req.query = Object.fromEntries(url.searchParams);
    const r = { statusCode: 200, setHeader: (k, v) => res.setHeader(k, v), status(c){ this.statusCode = c; return this; }, json(o){ res.writeHead(this.statusCode, {"content-type":"application/json; charset=utf-8"}); res.end(JSON.stringify(o)); }, end(t){ res.writeHead(this.statusCode); res.end(t); } };
    try { await api(req, r); } catch (e) { res.writeHead(500, {"content-type":"application/json"}); res.end(JSON.stringify({error:"internal", message:String(e)})); }
    return;
  }
  let p = decodeURIComponent(url.pathname); if (p === "/") p = "/index.html";
  const f = path.normalize(path.join(root, p));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end("404"); return; }
  res.writeHead(200, {"content-type": tipos[path.extname(f).toLowerCase()] || "application/octet-stream", "cache-control":"no-cache"});
  fs.createReadStream(f).pipe(res);
}).listen(porta, () => console.log("Nós Também Existimos em http://localhost:" + porta));
