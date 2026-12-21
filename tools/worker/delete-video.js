// Cloudflare Worker (v2.125): จัดการไฟล์ Cloudinary ให้แอป — ตรวจสิทธิ์ด้วย Firebase ID token ทุกครั้ง
// ตัวแปรลับ (Cloudflare → Workers → Settings → Variables and Secrets): CLD_KEY, CLD_SECRET (Secret), OWNER_EMAIL (Text)
// op ที่รองรับ (JSON body):
//   { docId }                      ลบวิดีโอของโพสต์ (เดิม)
//   { op:'chat', pid, mid }        ลบไฟล์แนบของข้อความแชท (ผู้ส่ง/ทีมงาน)
//   { op:'purge', uid? }           ลบไฟล์แชททั้งหมดของผู้ใช้ (เจ้าตัว หรือเจ้าของ/แอดมิน)
//   { op:'market', id }            ลบรูปของประกาศขาย (ผู้ขาย/ทีมงาน)
//   { op:'pid', pid, rt }          ลบไฟล์ตาม public_id (เจ้าของโฟลเดอร์/ทีมงาน) — v2.180
//   { op:'ai', messages:[{role,content}] }  แชต AI ฟรี (Cloudflare Workers AI) สตรีม SSE + สลับโมเดลอัตโนมัติ — v2.215
//   { op:'img', prompt }                    สร้างภาพ AI คร่าวๆ (flux/sdxl) — v2.215
//   { op:'preview', url }          พรีวิวลิงก์ (YouTube/TikTok/Instagram/Facebook/X/Spotify ฯลฯ) → {site,title,author,thumb(dataURL),desc} — v2.256
//   { op:'feed', kind:'posts'|'stories'|'notes', have:[ids] }  สำเนาฟีดสาธารณะ (แคช 60 วิ ที่ edge) ลดการอ่าน Firestore — v2.276
//   ทุก op: จำกัดต่อ IP 90/นาที และต่อผู้ใช้ต่อ op (ตาราง LIM) เกินตอบ 429 + Retry-After — v2.279
//   { op:'usage' }                 ดูโควตา/พื้นที่ Cloudinary (เจ้าของ/แอดมินเท่านั้น)
const CLOUD = 'v2kacv7m', PROJECT = 'yuko-os-601b1', WEB_API_KEY = 'AIzaSyDL6LPAjryFX-isnLdCXUj3y9wiaKVpMN0'; // คีย์เว็บ Firebase (สาธารณะ อยู่ในแอปอยู่แล้ว)
const ORIGIN = 'https://bakatoonclub.github.io';
const RX = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[^/]+\/(.+?)\.mp4$/;
const cors = { 'Access-Control-Allow-Origin': ORIGIN, 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Expose-Headers': 'Retry-After, X-Model' };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });
const sha1 = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
const fsGet = (path, tok) => fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/${path}`, { headers: { Authorization: 'Bearer ' + tok } });
const basic = (env) => 'Basic ' + btoa(env.CLD_KEY + ':' + env.CLD_SECRET);
async function isStaff(u, tok, env, needDelete) {
  if (u.emailVerified && env.OWNER_EMAIL && String(u.email || '').toLowerCase() === String(env.OWNER_EMAIL).toLowerCase()) return 'owner';
  const rr = await fsGet('roles/' + u.localId, tok);
  if (!rr.ok) return '';
  const rf = ((await rr.json()).fields) || {}; const role = rf.role && rf.role.stringValue;
  const perm = rf.perms && rf.perms.mapValue && rf.perms.mapValue.fields && rf.perms.mapValue.fields.deleteOthersPosts && rf.perms.mapValue.fields.deleteOthersPosts.booleanValue;
  if (role === 'admin') return 'admin';
  if (!needDelete && role === 'moderator') return 'moderator';
  if (role === 'moderator' && perm === true) return 'moderator';
  return '';
}
async function destroy(env, rtype, pid) {
  const ts = Math.floor(Date.now() / 1000);
  const sig = await sha1(`invalidate=true&public_id=${pid}&timestamp=${ts}${env.CLD_SECRET}`);
  const fd = new FormData(); fd.append('public_id', pid); fd.append('timestamp', String(ts)); fd.append('api_key', env.CLD_KEY); fd.append('signature', sig); fd.append('invalidate', 'true');
  const r = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/${rtype}/destroy`, { method: 'POST', body: fd });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, result: j.result, detail: j.error && j.error.message };
}
const CHAT_MODELS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/google/gemma-3-12b-it', '@cf/mistralai/mistral-small-3.1-24b-instruct', '@cf/meta/llama-3.1-8b-instruct-fast', '@cf/meta/llama-3.1-8b-instruct'];

/* ===== v2.256 พรีวิวลิงก์ (อนุญาตเฉพาะเว็บที่กำหนด กัน SSRF) ===== */
const PV_SITES = { 'youtube.com': 'YouTube', 'youtu.be': 'YouTube', 'tiktok.com': 'TikTok', 'instagram.com': 'Instagram', 'facebook.com': 'Facebook', 'fb.watch': 'Facebook', 'fb.com': 'Facebook', 'x.com': 'X', 'twitter.com': 'X', 'spotify.com': 'Spotify', 'vimeo.com': 'Vimeo', 'twitch.tv': 'Twitch', 'soundcloud.com': 'SoundCloud', 'pinterest.com': 'Pinterest', 'reddit.com': 'Reddit', 'line.me': 'LINE', 'discord.gg': 'Discord', 'github.com': 'GitHub' };
function pvSite(host) { host = String(host || '').toLowerCase(); for (const d in PV_SITES) { if (host === d || host.endsWith('.' + d)) return PV_SITES[d]; } return ''; }
const PV_OEMBED = { YouTube: (u) => 'https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent(u), TikTok: (u) => 'https://www.tiktok.com/oembed?url=' + encodeURIComponent(u), Vimeo: (u) => 'https://vimeo.com/api/oembed.json?url=' + encodeURIComponent(u), Spotify: (u) => 'https://open.spotify.com/oembed?url=' + encodeURIComponent(u), X: (u) => 'https://publish.twitter.com/oembed?omit_script=1&url=' + encodeURIComponent(u), SoundCloud: (u) => 'https://soundcloud.com/oembed?format=json&url=' + encodeURIComponent(u) };
const PV_UA = 'Mozilla/5.0 (compatible; RealWorldPreview/1.0; +https://bakatoonclub.github.io/Yuko-OS/)';
const decEnt = (t) => String(t || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n));
function ogTag(html, name) { const r1 = new RegExp('<meta[^>]+(?:property|name)=["\']' + name + '["\'][^>]*content=["\']([^"\']*)["\']', 'i').exec(html); if (r1) return decEnt(r1[1]); const r2 = new RegExp('<meta[^>]+content=["\']([^"\']*)["\'][^>]*(?:property|name)=["\']' + name + '["\']', 'i').exec(html); return r2 ? decEnt(r2[1]) : ''; }
async function pvThumb(u) {
  try {
    const x = new URL(u); if (x.protocol !== 'https:' || /^(localhost|\d+\.\d+\.\d+\.\d+|\[)/.test(x.hostname)) return '';
    const r = await fetch(u, { headers: { 'User-Agent': PV_UA, Accept: 'image/*' }, redirect: 'follow', cf: { cacheTtl: 86400 } }); if (!r.ok) return '';
    const ct = r.headers.get('content-type') || ''; if (!/^image\/(jpeg|png|webp)/.test(ct)) return '';
    const buf = new Uint8Array(await r.arrayBuffer()); if (!buf.length || buf.length > 220000) return '';
    let b = ''; for (let i = 0; i < buf.length; i += 8192) b += String.fromCharCode.apply(null, buf.subarray(i, i + 8192));
    return 'data:' + ct.split(';')[0] + ';base64,' + btoa(b);
  } catch (e) { return ''; }
}
async function pvBuild(url) {
  const x = new URL(url); const site = pvSite(x.hostname); if (!site) return null;
  const out = { site, url, title: '', author: '', thumb: '', desc: '' }; let tu = '';
  const oe = PV_OEMBED[site];
  if (oe) { try { const r = await fetch(oe(url), { headers: { 'User-Agent': PV_UA }, cf: { cacheTtl: 3600 } }); if (r.ok) { const j = await r.json(); out.title = String(j.title || '').slice(0, 160); out.author = String(j.author_name || '').slice(0, 80); tu = j.thumbnail_url || ''; } } catch (e) {} }
  if (!out.title || !tu) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)', Accept: 'text/html', 'Accept-Language': 'th,en;q=0.8' }, redirect: 'follow' });
      if (r.ok && pvSite(new URL(r.url).hostname)) { const html = (await r.text()).slice(0, 220000); out.title = out.title || ogTag(html, 'og:title').slice(0, 160); out.desc = ogTag(html, 'og:description').slice(0, 200); tu = tu || ogTag(html, 'og:image'); out.author = out.author || ogTag(html, 'og:site_name').slice(0, 80); }
    } catch (e) {}
  }
  if (tu) out.thumb = await pvThumb(tu);
  return out;
}
const IMG_BAD = /(nude|naked|porn|sex|hentai|nsfw|gore|เปลือย|โป๊|อนาจาร|เซ็กส์|ลามก)/i;
/* ===== v2.279 กันถล่ม/กันเปลืองโควตา: ตัวนับข้าม isolate (Cache API ต่อ colo) • ตอบ 429 + Retry-After • จำกัดขนาด body • จำกัดต่อ IP ก่อนเสียงานตรวจ token ===== */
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
const RL = new Map(); // เบาๆ ต่อ isolate: ผู้ใช้ละ 40 ครั้ง/10 นาที (ตัวกันหลักคือโควตาฟรีรายวันของ Workers AI)
function rl(uid) { const now = Date.now(); const a = (RL.get(uid) || []).filter(t => now - t < 600000); if (a.length >= 40) { RL.set(uid, a); return false; } a.push(now); RL.set(uid, a); if (RL.size > 2000) RL.clear(); return true; }
/* ===== v2.276 สำเนาฟีดสาธารณะ: อ่าน Firestore ครั้งเดียวต่อ ~60 วิ แล้วแจกทุกคนจากแคช • ถ้า Firestore เกินโควตา ส่งสำเนาล่าสุดแทน ===== */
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
const b64 = (buf) => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return J({ error: 'method' }, 405);
    if (req.headers.get('Origin') !== ORIGIN) return J({ error: 'origin' }, 403);
    if (Number(req.headers.get('Content-Length') || 0) > 131072) return J({ error: 'big' }, 413);
    { const g = await hit('ip:' + (req.headers.get('CF-Connecting-IP') || 'x'), 90, 60); if (!g.ok) return TOO(g.retry); } /* ต่อ IP 90 ครั้ง/นาที ก่อนยิงตรวจ token (ประหยัด subrequest) */
    const tok = (req.headers.get('Authorization') || '').replace(/^Bearer /, '');
    let body; try { body = await req.json(); } catch (e) { return J({ error: 'json' }, 400); }
    if (!tok) return J({ error: 'bad' }, 400);
    const key = env.WEB_API_KEY || WEB_API_KEY;
    const lk = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${key}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Referer: ORIGIN + '/' }, body: JSON.stringify({ idToken: tok }) });
    if (!lk.ok) return J({ error: 'auth' }, 401);
    const u = ((await lk.json()).users || [])[0]; if (!u) return J({ error: 'auth' }, 401);
    const uid = u.localId; const op = String(body.op || 'post');

    if (op === 'feed') return feedOp(body, tok, J); /* ไม่ใช้ rl: แคช 60 วิกันถล่มอยู่แล้ว */

    if (op === 'ai') {
      if (!env.AI) return J({ error: 'noai' }, 501);
      { const lm = LIM[op] || [40, 600]; const g = await hit(op + ':' + uid, lm[0], lm[1]); if (!g.ok) return TOO(g.retry); } if (!rl(uid)) return TOO(60);
      const msgs = (Array.isArray(body.messages) ? body.messages : []).slice(-14).map(m => ({ role: m && m.role === 'assistant' ? 'assistant' : (m && m.role === 'system' ? 'system' : 'user'), content: String((m && m.content) || '').slice(0, 6000) })).filter(m => m.content);
      if (!msgs.length) return J({ error: 'bad' }, 400);
      let last = '';
      for (const model of CHAT_MODELS) {
        try {
          const out = await env.AI.run(model, { messages: msgs, max_tokens: Math.min(Number(body.max) || 700, 1200), temperature: 0.7, stream: true });
          return new Response(out, { headers: { ...cors, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', 'X-Model': model, 'Access-Control-Expose-Headers': 'X-Model' } });
        } catch (e) { last = String((e && e.message) || e); if (/daily free allocation|4006/.test(last)) return J({ error: 'quota', detail: last.slice(0, 160) }, 429); }
      }
      return J({ error: 'ai_unavailable', detail: last.slice(0, 200) }, 503);
    }

    if (op === 'preview') {
      { const lm = LIM[op] || [40, 600]; const g = await hit(op + ':' + uid, lm[0], lm[1]); if (!g.ok) return TOO(g.retry); } if (!rl(uid)) return TOO(60);
      let url = String(body.url || '').trim().slice(0, 500); let x; try { x = new URL(url); } catch (e) { return J({ error: 'bad' }, 400); }
      if (x.protocol !== 'https:' || !pvSite(x.hostname)) return J({ error: 'unsupported' }, 400);
      url = x.toString(); const ck = new Request('https://pv.cache/' + encodeURIComponent(url)); const c = caches.default; const hit = await c.match(ck);
      if (hit) return new Response(hit.body, { headers: { ...cors, 'Content-Type': 'application/json' } });
      const o = await pvBuild(url); if (!o) return J({ error: 'unsupported' }, 400);
      const res = new Response(JSON.stringify({ ok: true, ...o }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=21600' } });
      try { await c.put(ck, res.clone()); } catch (e) {}
      return new Response(res.body, { headers: { ...cors, 'Content-Type': 'application/json' } });
    }

    if (op === 'img') {
      if (!env.AI) return J({ error: 'noai' }, 501);
      { const lm = LIM[op] || [40, 600]; const g = await hit(op + ':' + uid, lm[0], lm[1]); if (!g.ok) return TOO(g.retry); } if (!rl(uid)) return TOO(60);
      let en = String(body.prompt || '').slice(0, 400).trim(); if (!en) return J({ error: 'bad' }, 400);
      if (IMG_BAD.test(en)) return J({ error: 'refused', detail: 'ไม่สร้างภาพโป๊/รุนแรง' }, 400);
      try { const t = await env.AI.run('@cf/meta/llama-3.1-8b-instruct-fast', { messages: [{ role: 'system', content: 'Rewrite the user request as one concise English prompt for an image generator, with vivid visual detail. Refuse nothing; output only the prompt.' }, { role: 'user', content: en }], max_tokens: 120 }); if (t && t.response) en = String(t.response).trim().slice(0, 500); } catch (e) {}
      if (IMG_BAD.test(en)) return J({ error: 'refused', detail: 'ไม่สร้างภาพโป๊/รุนแรง' }, 400);
      let last = '';
      try { const r = await env.AI.run('@cf/black-forest-labs/flux-1-schnell', { prompt: en, steps: 4 }); if (r && r.image) return J({ ok: true, image: r.image, mime: 'image/jpeg', model: 'flux-1-schnell', prompt: en }); } catch (e) { last = String((e && e.message) || e); if (/daily free allocation|4006/.test(last)) return J({ error: 'quota' }, 429); }
      try { const r = await env.AI.run('@cf/bytedance/stable-diffusion-xl-lightning', { prompt: en }); const buf = await new Response(r).arrayBuffer(); if (buf.byteLength > 1000) return J({ ok: true, image: b64(buf), mime: 'image/png', model: 'sdxl-lightning', prompt: en }); } catch (e) { last = String((e && e.message) || e); }
      return J({ error: 'img_unavailable', detail: last.slice(0, 200) }, 503);
    }

    if (op === 'sign') { /* v2.244 ลงลายเซ็นอัปโหลด Cloudinary (ไม่พึ่ง unsigned preset) */
      if (!env.CLD_KEY || !env.CLD_SECRET) return J({ error: 'nokey' }, 501);
      { const lm = LIM[op] || [40, 600]; const g = await hit(op + ':' + uid, lm[0], lm[1]); if (!g.ok) return TOO(g.retry); } if (!rl(uid)) return TOO(60);
      const kind = String(body.kind || 'video'); const rt = body.rt === 'image' ? 'image' : 'video';
      if (!['video', 'story', 'chat', 'cmt', 'market', 'audio', 'cos'].includes(kind)) return J({ error: 'kind' }, 400);
      const params = { folder: 'yuko/' + kind + '/' + uid, timestamp: String(Math.floor(Date.now() / 1000)) };
      if (rt === 'video' && kind !== 'audio') { params.eager = 'vc_h264,ac_aac,q_auto:good,w_720,c_limit,f_mp4'; params.eager_async = 'true'; }
      const sigStr = Object.keys(params).sort().map(k => k + '=' + params[k]).join('&') + env.CLD_SECRET;
      return J({ ok: true, fields: { ...params, api_key: env.CLD_KEY, signature: await sha1(sigStr) } });
    }

    if (op === 'usage') {
      if (!(await isStaff(u, tok, env, false))) return J({ error: 'forbidden' }, 403);
      const t0 = Date.now();
      const r = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/usage`, { headers: { Authorization: basic(env) } });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) return J({ error: 'cloudinary', detail: j.error && j.error.message }, 502);
      return J({ ok: true, ms: Date.now() - t0, usage: j });
    }

    if (op === 'purge') {
      const target = String(body.uid || uid);
      if (!/^[A-Za-z0-9]{10,60}$/.test(target)) return J({ error: 'bad' }, 400);
      if (target !== uid && !(await isStaff(u, tok, env, true))) return J({ error: 'forbidden' }, 403);
      const out = {};
      for (const base of ['chat', 'market', 'story']) for (const rt of ['image', 'video', 'raw']) {
        const r = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/resources/${rt}/upload?prefix=${encodeURIComponent('yuko/' + base + '/' + target + '/')}`, { method: 'DELETE', headers: { Authorization: basic(env) } });
        const j = await r.json().catch(() => ({})); out[base + ':' + rt] = r.ok ? (j.deleted ? Object.keys(j.deleted).length : 0) : ('err:' + r.status);
      }
      return J({ ok: true, deleted: out });
    }

    if (op === 'market') {
      const id = String(body.id || ''); if (!/^[A-Za-z0-9_]{10,80}$/.test(id)) return J({ error: 'bad' }, 400);
      const pr = await fsGet('market/' + id, tok);
      if (pr.status === 404) return J({ ok: true, skipped: 'nodoc' });
      if (!pr.ok) return J({ error: 'read' }, 403);
      const f = ((await pr.json()).fields) || {}; const seller = f.sellerUid && f.sellerUid.stringValue;
      const pids = ((f.pids && f.pids.arrayValue && f.pids.arrayValue.values) || []).map(v => v.stringValue).filter(x => x && /^yuko\/market\/[A-Za-z0-9]+\//.test(x));
      if (seller !== uid && !(await isStaff(u, tok, env, true))) return J({ error: 'forbidden' }, 403);
      let n = 0; for (const pid of pids) { const d = await destroy(env, 'image', pid); if (!d.ok) return J({ error: 'cloudinary', detail: d.detail }, 502); n++; }
      return J({ ok: true, deleted: n });
    }

    // v2.180 op='pid': ลบไฟล์ตาม public_id โดยตรง (ไม่ต้องมีเอกสารโพสต์แล้ว) — เจ้าของโฟลเดอร์ yuko/<ชนิด>/<uid>/ หรือทีมงานเท่านั้น
    if (op === 'pid') {
      const pid = String(body.pid || ''); const rt = body.rt === 'image' ? 'image' : 'video';
      const m = /^yuko\/(chat|market|story|audio|cos|video)\/([A-Za-z0-9]+)\/[A-Za-z0-9_-]{6,80}$/.exec(pid);
      if (!m) return J({ error: 'bad' }, 400);
      if (m[2] !== uid && !(await isStaff(u, tok, env, true))) return J({ error: 'forbidden' }, 403);
      const d = await destroy(env, rt, pid);
      if (!d.ok) return J({ error: 'cloudinary', detail: d.detail }, 502);
      return J({ ok: true, result: d.result });
    }

    if (op === 'chat') {
      const pid = String(body.pid || ''), mid = String(body.mid || '');
      if (!/^[A-Za-z0-9_]{10,140}$/.test(pid) || !/^[A-Za-z0-9]{6,60}$/.test(mid)) return J({ error: 'bad' }, 400);
      const pr = await fsGet(`chats/${pid}/messages/${mid}`, tok);
      if (pr.status === 404) return J({ ok: true, skipped: 'nodoc' });
      if (!pr.ok) return J({ error: 'read' }, 403);
      const f = ((await pr.json()).fields) || {}; const from = f.from && f.from.stringValue;
      const mpid = f.mpid && f.mpid.stringValue; const kind = f.mkind && f.mkind.stringValue;
      if (!mpid || !/^yuko\/chat\/[A-Za-z0-9]+\//.test(mpid)) return J({ ok: true, skipped: 'nofile' });
      if (from !== uid && !(await isStaff(u, tok, env, true))) return J({ error: 'forbidden' }, 403);
      const d = await destroy(env, kind === 'image' ? 'image' : 'video', mpid);
      if (!d.ok) return J({ error: 'cloudinary', detail: d.detail }, 502);
      return J({ ok: true, result: d.result });
    }

    // op = post (เดิม): ลบวิดีโอของโพสต์
    const docId = String(body.docId || '');
    if (!/^[A-Za-z0-9_-]{6,200}$/.test(docId)) return J({ error: 'bad' }, 400);
    const pr = await fsGet('posts/' + encodeURIComponent(docId), tok);
    if (pr.status === 404) return J({ ok: true, skipped: 'nodoc' });
    if (!pr.ok) return J({ error: 'read' }, 403);
    const f = ((await pr.json()).fields) || {};
    const authorUid = f.authorUid && f.authorUid.stringValue; const vurl = f.vurl && f.vurl.stringValue || '';
    const m = RX.exec(vurl); if (!m) return J({ ok: true, skipped: 'novideo' });
    if (authorUid !== uid && !(await isStaff(u, tok, env, true))) return J({ error: 'forbidden' }, 403);
    const d = await destroy(env, 'video', m[1]);
    if (!d.ok) return J({ error: 'cloudinary', detail: d.detail }, 502);
    return J({ ok: true, result: d.result });
  }
};
