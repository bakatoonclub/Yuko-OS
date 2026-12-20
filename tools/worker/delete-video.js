// Cloudflare Worker: ลบวิดีโอที่ Cloudinary เมื่อผู้ใช้ลบโพสต์ (ฟรี ไม่ต้องผูกบัตร)
// ตัวแปรลับตั้งใน Cloudflare → Workers → Settings → Variables and Secrets:
//   CLD_KEY (Secret)   = API Key ของ Cloudinary
//   CLD_SECRET (Secret)= API Secret ของ Cloudinary
//   OWNER_EMAIL (Text) = อีเมลเจ้าของระบบ
const CLOUD = 'v2kacv7m', PROJECT = 'yuko-os-601b1', WEB_API_KEY = ''; // คีย์เว็บ Firebase (สาธารณะ อยู่ในแอปอยู่แล้ว)
const ORIGIN = 'https://bakatoonclub.github.io';
const RX = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[^/]+\/(.+?)\.mp4$/;
const cors = { 'Access-Control-Allow-Origin': ORIGIN, 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'POST, OPTIONS' };
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });
const sha1 = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
const fsGet = (path, tok) => fetch(`https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/${path}`, { headers: { Authorization: 'Bearer ' + tok } });
export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return J({ error: 'method' }, 405);
    if (req.headers.get('Origin') !== ORIGIN) return J({ error: 'origin' }, 403);
    const tok = (req.headers.get('Authorization') || '').replace(/^Bearer /, '');
    let body; try { body = await req.json(); } catch (e) { return J({ error: 'json' }, 400); }
    const docId = String(body.docId || '');
    if (!tok || !/^[A-Za-z0-9_-]{6,200}$/.test(docId)) return J({ error: 'bad' }, 400);
    // 1) ยืนยันตัวตนผู้เรียก
    const lk = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${WEB_API_KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Referer: ORIGIN + '/' }, body: JSON.stringify({ idToken: tok }) }); // ต้องส่ง Referer เพราะคีย์ถูกจำกัดโดเมนไว้
    if (!lk.ok) return J({ error: 'auth' }, 401);
    const u = ((await lk.json()).users || [])[0]; if (!u) return J({ error: 'auth' }, 401);
    const uid = u.localId;
    // 2) อ่านโพสต์ด้วยสิทธิ์ของผู้เรียก (Rules คุมให้อีกชั้น)
    const pr = await fsGet('posts/' + encodeURIComponent(docId), tok);
    if (pr.status === 404) return J({ ok: true, skipped: 'nodoc' });
    if (!pr.ok) return J({ error: 'read' }, 403);
    const doc = await pr.json(); const f = doc.fields || {};
    const authorUid = f.authorUid && f.authorUid.stringValue; const vurl = f.vurl && f.vurl.stringValue || '';
    const m = RX.exec(vurl); if (!m) return J({ ok: true, skipped: 'novideo' });
    // 3) ต้องเป็นเจ้าของโพสต์ หรือทีมงาน
    let allowed = authorUid === uid;
    if (!allowed) {
      if (u.emailVerified && env.OWNER_EMAIL && String(u.email || '').toLowerCase() === String(env.OWNER_EMAIL).toLowerCase()) allowed = true;
      else {
        const rr = await fsGet('roles/' + uid, tok);
        if (rr.ok) {
          const rf = ((await rr.json()).fields) || {}; const role = rf.role && rf.role.stringValue;
          const perm = rf.perms && rf.perms.mapValue && rf.perms.mapValue.fields && rf.perms.mapValue.fields.deleteOthersPosts && rf.perms.mapValue.fields.deleteOthersPosts.booleanValue;
          if (role === 'admin' || (role === 'moderator' && perm === true)) allowed = true;
        }
      }
    }
    if (!allowed) return J({ error: 'forbidden' }, 403);
    // 4) สั่งลบที่ Cloudinary (เซ็นด้วย secret)
    const ts = Math.floor(Date.now() / 1000), pid = m[1];
    const sig = await sha1(`invalidate=true&public_id=${pid}&timestamp=${ts}${env.CLD_SECRET}`);
    const fd = new FormData(); fd.append('public_id', pid); fd.append('timestamp', String(ts)); fd.append('api_key', env.CLD_KEY); fd.append('signature', sig); fd.append('invalidate', 'true');
    const r = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/video/destroy`, { method: 'POST', body: fd });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return J({ error: 'cloudinary', detail: j.error && j.error.message }, 502);
    return J({ ok: true, result: j.result });
  }
};
