// Vercel serverless function: stores one anonymous page view in Supabase.
// No IP address is stored. The country comes from Vercel's own header.
const URL_ = 'https://oiztdngwarwhjbxtgsdx.supabase.co/rest/v1/page_views';
const KEY = 'sb_publishable_gpIruorbcC0-VxG3bko_2Q_eU2FRWbN'; // publishable key, safe to be public

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  const ua = String(req.headers['user-agent'] || '');
  if (/bot|crawl|spider|slurp|headless|preview|lighthouse|facebookexternalhit|curl|wget|python-requests/i.test(ua)) {
    return res.status(204).end();
  }
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  const path = String(b.path || '/').slice(0, 200);
  if (path.charAt(0) !== '/') return res.status(204).end();
  const row = {
    path,
    referrer: String(b.ref || '').slice(0, 120) || null,
    device: Number(b.w) < 821 ? 'mobile' : 'desktop',
    country: String(req.headers['x-vercel-ip-country'] || '').slice(0, 2) || null,
    sid: String(b.sid || '').slice(0, 64) || null,
  };
  try {
    const r = await fetch(URL_, {
      method: 'POST',
      headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify([row]),
    });
    if (!r.ok) console.error('page view insert failed', r.status, await r.text());
  } catch (e) { console.error('page view error', e && e.message); }
  return res.status(204).end();
};