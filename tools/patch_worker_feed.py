p='tools/worker/delete-video.js'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("//   { op:'usage' }","//   { op:'feed', kind:'posts'|'stories'|'notes', have:[ids] }  สำเนาฟีดสาธารณะ (แคช 60 วิ ที่ edge) ลดการอ่าน Firestore — v2.276\n//   { op:'usage' }")
rep("const b64 = (buf) =>","""/* ===== v2.276 สำเนาฟีดสาธารณะ: อ่าน Firestore ครั้งเดียวต่อ ~60 วิ แล้วแจกทุกคนจากแคช • ถ้า Firestore เกินโควตา ส่งสำเนาล่าสุดแทน ===== */
const dayStr = (ms) => new Date(ms).toISOString().slice(0, 10);
const lastDaysW = (n) => Array.from({ length: n }, (_, i) => dayStr(Date.now() - i * 86400000));
function fsVal(v) {
  if (!v || typeof v !== 'object') return null;
  if ('stringValue' in v) return v.stringValue; if ('integerValue' in v) return Number(v.integerValue); if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue; if ('nullValue' in v) return null; if ('timestampValue' in v) return Date.parse(v.timestampValue) || 0;
  if ('arrayValue' in v) return ((v.arrayValue && v.arrayValue.values) || []).map(fsVal);
  if ('mapValue' in v) { const o = {}; const f = (v.mapValue && v.mapValue.fields) || {}; for (const k in f) o[k] = fsVal(f[k]); return o; }
  return null;
}
const FEEDQ = {
  posts: () => ({ coll: 'posts', limit: 150, where: [['privacy', 'EQUAL', { stringValue: 'public' }], ['day', 'IN', { arrayValue: { values: lastDaysW(3).map(d => ({ stringValue: d })) } }]] }),
  stories: () => ({ coll: 'stories', limit: 150, where: [['public', 'EQUAL', { booleanValue: true }], ['day', 'IN', { arrayValue: { values: lastDaysW(8).map(d => ({ stringValue: d })) } }]] }),
  notes: () => ({ coll: 'notes', limit: 80, where: [['public', 'EQUAL', { booleanValue: true }]] })
};
async function feedOp(body, tok, J) {
  const mk = FEEDQ[String(body.kind || '')]; if (!mk) return J({ error: 'kind' }, 400);
  const q = mk(); const ck = new Request('https://feed.cache/' + body.kind + '/' + (q.where[1] ? lastDaysW(1)[0] : 'x')); const c = caches.default;
  let cur = null; try { const h = await c.match(ck); if (h) cur = await h.json(); } catch (e) {}
  let stale = false;
  if (!cur || Date.now() - cur.at > 60000) {
    const filters = q.where.map(w => ({ fieldFilter: { field: { fieldPath: w[0] }, op: w[1], value: w[2] } }));
    const sq = { structuredQuery: { from: [{ collectionId: q.coll }], where: filters.length > 1 ? { compositeFilter: { op: 'AND', filters } } : filters[0], limit: q.limit } };
    let ok = false;
    try {
      const r = await fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents:runQuery`, { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify(sq) });
      if (r.ok) {
        const arr = await r.json(); const docs = [];
        for (const x of arr) { if (!x.document) continue; const n = x.document.name.split('/').pop(); const d = {}; const f = x.document.fields || {}; for (const k in f) d[k] = fsVal(f[k]); docs.push({ id: n, d }); }
        cur = { at: Date.now(), docs }; ok = true;
        await c.put(ck, new Response(JSON.stringify(cur), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=86400' } }));
      }
    } catch (e) {}
    if (!ok) { if (!cur) return J({ error: 'upstream' }, 502); stale = true; }
  }
  const have = new Set(Array.isArray(body.have) ? body.have.slice(0, 3000).map(String) : []);
  return J({ ok: true, stale, at: cur.at, ids: cur.docs.map(x => x.id), docs: cur.docs.filter(x => !have.has(x.id)) });
}
const b64 = (buf) =>""")
rep("    if (op === 'ai') {","    if (op === 'feed') { if (!rl(uid)) return J({ error: 'rate' }, 429); return feedOp(body, tok, J); }\n\n    if (op === 'ai') {")
open(p,'w',encoding='utf-8').write(s)
