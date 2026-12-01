/* The pins on the map in the footer ("Where are you visiting from?",
 * js/pins.js).
 *
 * A Vercel function with no dependencies. It keeps them in an Upstash Redis
 * list over its REST API: add Upstash for Redis from the Vercel Marketplace
 * (Storage tab) and connect it to this project, which sets KV_REST_API_URL
 * and KV_REST_API_TOKEN (UPSTASH_REDIS_REST_URL / _TOKEN work too). Without
 * them this answers 503 and the map shows each visitor only their own pins.
 *
 *   GET  /api/pin  → { pins: [{ id, name, lat, lon, at }] }  oldest first, the latest 1000
 *   POST /api/pin  { name, lat, lon } → { pin }
 *
 * Places are kept to one decimal (about ten kilometres): roughly where,
 * never exactly. Names are cleaned, cut to 24 characters and checked against
 * a short list of rude words; the list keeps the latest 5000; one address
 * can drop a pin once a minute.
 */
const BLOCK = ["fuck", "shit", "bitch", "cunt", "dick", "pussy", "nigg", "fagg", "slut", "whore", "rape", "porn", "asshole", "bastard", "chutiya", "madarchod", "bhenchod", "behenchod", "randi", "gaand", "bsdk", "lund"];
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const LIST = "pins:list";

const redis = async (...cmd) => {
  const r = await fetch(URL_, {
    method: "POST",
    headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify(cmd),
  });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).result;
};

const clean = (v) => String(v || "").replace(/[\u0000-\u001F\u007F<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 24);
const rude = (v) => { const s = v.toLowerCase().replace(/[^a-z]/g, ""); return BLOCK.some((w) => s.includes(w)); };
const coord = (v, max) => { const n = Number(v); return Number.isFinite(n) && Math.abs(n) <= max ? Math.round(n * 10) / 10 : null; };

const readBody = (req) =>
  new Promise((resolve) => {
    if (req.body && typeof req.body === "object") return resolve(req.body);
    let raw = "";
    req.on("data", (c) => { raw += c; if (raw.length > 2048) req.destroy(); });
    req.on("end", () => { try { resolve(JSON.parse(raw || "{}")); } catch { resolve({}); } });
    req.on("error", () => resolve({}));
  });

module.exports = async (req, res) => {
  res.setHeader("content-type", "application/json");
  res.setHeader("cache-control", "no-store");
  if (!URL_ || !TOKEN) return res.status(503).end(JSON.stringify({ error: "no store" }));

  try {
    if (req.method === "GET") {
      const rows = (await redis("LRANGE", LIST, 0, 999)) || [];
      const pins = rows.map((s) => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean).reverse();
      return res.status(200).end(JSON.stringify({ pins }));
    }

    if (req.method === "POST") {
      const body = await readBody(req);
      const name = clean(body.name);
      const lat = coord(body.lat, 85), lon = coord(body.lon, 180);
      if (!name || rude(name) || lat === null || lon === null) return res.status(400).end(JSON.stringify({ error: "a name and a place, please" }));

      const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "anon";
      const fresh = await redis("SET", `pins:ip:${ip}`, "1", "NX", "EX", 60);
      if (fresh !== "OK") return res.status(429).end(JSON.stringify({ error: "slow down" }));

      const pin = { id: `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`, name, lat, lon, at: Date.now() };
      await redis("LPUSH", LIST, JSON.stringify(pin));
      await redis("LTRIM", LIST, 0, 4999);
      return res.status(201).end(JSON.stringify({ pin }));
    }

    res.setHeader("allow", "GET, POST");
    return res.status(405).end(JSON.stringify({ error: "method" }));
  } catch {
    return res.status(502).end(JSON.stringify({ error: "store unavailable" }));
  }
};
