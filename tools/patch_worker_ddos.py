p='tools/worker/delete-video.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep("'Access-Control-Allow-Methods': 'POST, OPTIONS' };","'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Expose-Headers': 'Retry-After, X-Model' };")
rep("const RL = new Map();","""/* ===== v2.279 กันถล่ม/กันเปลืองโควตา: ตัวนับข้าม isolate (Cache API ต่อ colo) • ตอบ 429 + Retry-After • จำกัดขนาด body • จำกัดต่อ IP ก่อนเสียงานตรวจ token ===== */
async function hit(key, limit, win) {
  const slot = Math.floor(Date.now() / (win * 1000)); const ck = new Request('https://rl.cache/' + encodeURIComponent(key) + '/' + slot); const c = caches.default; let n = 0;
  try { const h = await c.match(ck); if (h) n = Number(await h.text()) || 0; } catch (e) {}
  const retry = win - (Math.floor(Date.now() / 1000) % win);
  if (n >= limit) return { ok: false, retry };
  try { await c.put(ck, new Response(String(n + 1), { headers: { 'Cache-Control': 'max-age=' + win } })); } catch (e) {}
  return { ok: true, retry: 0 };
}
const TOO = (retry) => new Response(JSON.stringify({ error: 'rate', retry }), { status: 429, headers: { ...cors, 'Content-Type': 'application/json', 'Retry-After': String(retry || 60), 'Cache-Control': 'no-store' } });
const LIM = { ai: [30, 600], img: [6, 600], preview: [30, 600], sign: [40, 600], chat: [60, 600], market: [30, 600], pid: [60, 600], purge: [6, 600], post: [60, 600] }; /* [ครั้ง, วินาที] ต่อผู้ใช้ต่อ op */
const RL = new Map();""")
rep("    if (req.headers.get('Origin') !== ORIGIN) return J({ error: 'origin' }, 403);\n","""    if (req.headers.get('Origin') !== ORIGIN) return J({ error: 'origin' }, 403);
    if (Number(req.headers.get('Content-Length') || 0) > 131072) return J({ error: 'big' }, 413);
    { const g = await hit('ip:' + (req.headers.get('CF-Connecting-IP') || 'x'), 90, 60); if (!g.ok) return TOO(g.retry); } /* ต่อ IP 90 ครั้ง/นาที ก่อนยิงตรวจ token (ประหยัด subrequest) */
""")
rep("if (!rl(uid)) return J({ error: 'rate' }, 429);","{ const lm = LIM[op] || [40, 600]; const g = await hit(op + ':' + uid, lm[0], lm[1]); if (!g.ok) return TOO(g.retry); } if (!rl(uid)) return TOO(60);",4)
rep("//   { op:'usage' }","//   ทุก op: จำกัดต่อ IP 90/นาที และต่อผู้ใช้ต่อ op (ตาราง LIM) เกินตอบ 429 + Retry-After — v2.279\n//   { op:'usage' }")
open(p,'w',encoding='utf-8').write(s); print('worker ok')
