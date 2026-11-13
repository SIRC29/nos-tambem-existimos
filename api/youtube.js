// Função serverless (Vercel) que consulta a YouTube Data API v3.
// A chave fica em process.env.YOUTUBE_API_KEY e nunca chega ao navegador.
// GET /api/youtube?qb=<termo em base64url>&pageToken=<token opcional>   (ou q=<termo>, só ASCII seguro)
//  -> 200 { items:[{id,title,channel,publishedAt,description,thumb,duration,embeddable}], nextPageToken, total }
//  -> 400 { error:"bad_request" } | 503 { error:"not_configured" } | 502 { error:"upstream" }

const CACHE = new Map();          // cache em memória por instância (reduz consumo de quota)
const TTL = 6 * 60 * 60 * 1000;   // 6 horas
const MAX = 12;

function duracao(iso) {
  const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso || "");
  if (!m) return "";
  const h = +m[1] || 0, mi = +m[2] || 0, s = +m[3] || 0;
  return (h ? h + ":" + String(mi).padStart(2, "0") : String(mi)) + ":" + String(s).padStart(2, "0");
}
function limpa(s, n) { return String(s || "").replace(/\s+/g, " ").trim().slice(0, n); }

function deBase64(s) {
  if (!s) return "";
  try { return Buffer.from(String(s).replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8"); } catch (e) { return ""; }
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const key = process.env.YOUTUBE_API_KEY;
  // Lê os parâmetros da URL bruta: o req.query da Vercel corrompe acentos (UTF-8 lido como Latin-1).
  let params; try { params = new URL(req.url || "", "http://localhost").searchParams; } catch (e) { params = new URLSearchParams(); }
  // A camada de roteamento da Vercel também corrompe caracteres não ASCII no req.url (vira U+FFFD),
  // por isso o site envia a busca em base64url no parâmetro qb; q continua aceito para uso direto.
  const q = limpa(deBase64(params.get("qb")) || params.get("q") || (req.query && req.query.q), 120);
  const pageToken = limpa(params.get("pageToken") || (req.query && req.query.pageToken), 64);
  const debug = params.get("debug") === "1";
  if (!q) return res.status(400).json({ error: "bad_request", message: "Informe o parâmetro q." });
  if (!key) return res.status(503).json({ error: "not_configured", message: "Defina a variável de ambiente YOUTUBE_API_KEY." });

  const k = q.toLowerCase() + "|" + pageToken;
  const c = CACHE.get(k);
  if (c && Date.now() - c.t < TTL) { res.setHeader("Cache-Control", "s-maxage=21600, stale-while-revalidate=86400"); res.setHeader("X-Cache", "HIT"); return res.status(200).json(c.v); }

  try {
    const sp = new URLSearchParams({ part: "snippet", type: "video", maxResults: String(MAX), q, relevanceLanguage: "pt", regionCode: "BR", safeSearch: "moderate", videoEmbeddable: "true", videoSyndicated: "true", order: "relevance", key });
    if (pageToken) sp.set("pageToken", pageToken);
    const r1 = await fetch("https://www.googleapis.com/youtube/v3/search?" + sp);
    const j1 = await r1.json();
    if (!r1.ok) {
      const msg = (j1.error && j1.error.message) || "Erro na YouTube Data API";
      const quota = /quota/i.test(msg);
      return res.status(502).json({ error: "upstream", message: quota ? "A cota diária da API do YouTube foi atingida. Tente novamente amanhã." : msg });
    }
    const ids = (j1.items || []).map(i => i.id && i.id.videoId).filter(Boolean);
    const detalhes = {}; let erroDetalhes = null;
    if (ids.length) {
      const sp2 = new URLSearchParams({ part: "contentDetails,status", id: ids.join(","), key });
      const r2 = await fetch("https://www.googleapis.com/youtube/v3/videos?" + sp2);
      const j2 = await r2.json();
      if (r2.ok) for (const v of j2.items || []) detalhes[v.id] = v; else erroDetalhes = (j2.error && j2.error.message) || r2.status;
    }
    const items = (j1.items || []).filter(i => i.id && i.id.videoId).map(i => {
      const s = i.snippet || {}, d = detalhes[i.id.videoId] || {};
      const th = s.thumbnails || {}; const t = th.high || th.medium || th.default || {};
      return {
        id: i.id.videoId, title: limpa(s.title, 160), channel: limpa(s.channelTitle, 80), publishedAt: s.publishedAt || null,
        description: limpa(s.description, 200), thumb: t.url || "", duration: d.contentDetails ? duracao(d.contentDetails.duration) : "",
        embeddable: d.status ? d.status.embeddable !== false : true
      };
    }).filter(v => v.embeddable);
    const out = { items, nextPageToken: j1.nextPageToken || null, total: (j1.pageInfo && j1.pageInfo.totalResults) || items.length };
    if (debug) return res.status(200).json({ q, url: req.url, buscados: ids.length, detalhes: Object.keys(detalhes).length, embeddable: ids.map(id => (detalhes[id] && detalhes[id].status) ? detalhes[id].status.embeddable : null), titulos: (j1.items || []).map(i => i.snippet && i.snippet.title), erroDetalhes: erroDetalhes || null });
    CACHE.set(k, { t: Date.now(), v: out });
    if (CACHE.size > 300) CACHE.delete(CACHE.keys().next().value);
    res.setHeader("Cache-Control", "s-maxage=21600, stale-while-revalidate=86400");
    return res.status(200).json(out);
  } catch (e) {
    return res.status(502).json({ error: "upstream", message: "Não foi possível falar com o YouTube: " + (e && e.message ? e.message : e) });
  }
}
