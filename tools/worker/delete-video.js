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
//   { op:'usage' }                 ดูโควตา/พื้นที่ Cloudinary (เจ้าของ/แอดมินเท่านั้น)
const CLOUD = 'v2kacv7m', PROJECT = 'yuko-os-601b1', WEB_API_KEY = 'AIzaSyDL6LPAjryFX-isnLdCXUj3y9wiaKVpMN0'; // คีย์เว็บ Firebase (สาธารณะ อยู่ในแอปอยู่แล้ว)
const ORIGIN = 'https://bakatoonclub.github.io';
const RX = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[^/]+\/(.+?)\.mp4$/;
const cors = { 'Access-Control-Allow-Origin': ORIGIN, 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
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
const IMG_BAD = /(nude|naked|porn|sex|hentai|nsfw|gore|เปลือย|โป๊|อนาจาร|เซ็กส์|ลามก)/i;
const RL = new Map(); // เบาๆ ต่อ isolate: ผู้ใช้ละ 40 ครั้ง/10 นาที (ตัวกันหลักคือโควตาฟรีรายวันของ Workers AI)
function rl(uid) { const now = Date.now(); const a = (RL.get(uid) || []).filter(t => now - t < 600000); if (a.length >= 40) { RL.set(uid, a); return false; } a.push(now); RL.set(uid, a); if (RL.size > 2000) RL.clear(); return true; }
const b64 = (buf) => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return J({ error: 'method' }, 405);
    if (req.headers.get('Origin') !== ORIGIN) return J({ error: 'origin' }, 403);
    const tok = (req.headers.get('Authorization') || '').replace(/^Bearer /, '');
    let body; try { body = await req.json(); } catch (e) { return J({ error: 'json' }, 400); }
    if (!tok) return J({ error: 'bad' }, 400);
    const key = env.WEB_API_KEY || WEB_API_KEY;
    const lk = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${key}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Referer: ORIGIN + '/' }, body: JSON.stringify({ idToken: tok }) });
    if (!lk.ok) return J({ error: 'auth' }, 401);
    const u = ((await lk.json()).users || [])[0]; if (!u) return J({ error: 'auth' }, 401);
    const uid = u.localId; const op = String(body.op || 'post');

    if (op === 'ai') {
      if (!env.AI) return J({ error: 'noai' }, 501);
      if (!rl(uid)) return J({ error: 'rate' }, 429);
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

    if (op === 'img') {
      if (!env.AI) return J({ error: 'noai' }, 501);
      if (!rl(uid)) return J({ error: 'rate' }, 429);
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
      if (!rl(uid)) return J({ error: 'rate' }, 429);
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
