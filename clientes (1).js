const crypto = require('crypto');
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOK = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
// Senha enviada automaticamente pelo app. Se APP_KEY existir no Vercel, ela também é aceita.
const KEYS = ['150799', process.env.APP_KEY].filter(Boolean);
const HASH = 'dp:clientes';

async function redis(cmd) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 5000);
  let r;
  try {
    r = await fetch(URL_, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + TOK, 'content-type': 'application/json' },
      body: JSON.stringify(cmd),
      signal: ctl.signal
    });
  } finally { clearTimeout(t); }
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error || 'redis ' + r.status);
  return j.result;
}
function same(a, b) {
  const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || ''));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!URL_ || !TOK) return res.status(500).json({ error: 'configuracao' });
  const k = req.headers['x-app-key'];
  if (!KEYS.some(x => same(k, x))) {
    await new Promise(r => setTimeout(r, 400));
    return res.status(401).json({ error: 'senha' });
  }
  try {
    if (req.method === 'GET') {
      const r = (await redis(['HGETALL', HASH])) || [];
      const docs = [];
      for (let i = 0; i < r.length; i += 2) { try { docs.push(JSON.parse(r[i + 1])); } catch (e) {} }
      return res.status(200).json({ docs });
    }
    if (req.method === 'POST') {
      const b = req.body || {};
      if (typeof b.id !== 'string' || !b.id || typeof b.data !== 'object' || !b.data) return res.status(400).json({ error: 'dados' });
      await redis(['HSET', HASH, b.id, JSON.stringify(b.data)]);
      return res.status(200).json({ ok: true });
    }
    if (req.method === 'DELETE') {
      const id = req.query && req.query.id;
      if (!id) return res.status(400).json({ error: 'id' });
      await redis(['HDEL', HASH, String(id)]);
      return res.status(200).json({ ok: true });
    }
    return res.status(405).json({ error: 'metodo' });
  } catch (e) {
    return res.status(500).json({ error: 'erro' });
  }
};
