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
/* เว็บทั่วไป: https เท่านั้น ห้าม IP/localhost/พอร์ตแปลก */
function pvPublic(u) { try { const x = new URL(u); return x.protocol === 'https:' && !x.port && !x.username && /^([a-z0-9-]+\.)+[a-z]{2,}$/i.test(x.hostname) && !/(^|\.)(localhost|local|internal|home\.arpa)$/i.test(x.hostname); } catch (e) { return false; } }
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
  const x = new URL(url); const known = pvSite(x.hostname); if (!known && !pvPublic(url)) return null;
  const site = known || x.hostname.replace(/^www\./, '');
  /* v2.480 YouTube: ใช้ที่อยู่มาตรฐาน (ตัด ?si= ฯลฯ) */
  const yid = site === 'YouTube' ? ((/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/live\/)([A-Za-z0-9_-]{11})/.exec(url) || [])[1] || '') : '';
  const look = yid ? 'https://www.youtube.com/watch?v=' + yid : url; const why = [];
  const out = { site, url, title: '', author: '', thumb: '', desc: '' }; let tu = '';
  const oe = PV_OEMBED[site];
  if (oe) { try { const r = await fetch(oe(look), { headers: { 'User-Agent': PV_UA }, cf: { cacheTtl: 3600 } }); if (!r.ok) why.push('oembed ' + r.status); if (r.ok) { const j = await r.json(); out.title = String(j.title || '').slice(0, 160); out.author = String(j.author_name || '').slice(0, 80); tu = j.thumbnail_url || ''; } } catch (e) {} }
  /* YouTube มักไม่ตอบเซิร์ฟเวอร์ Cloudflare → ใช้บริการ oEmbed สำรอง (ส่งเฉพาะที่อยู่คลิปสาธารณะ) */
  if (yid && !out.title) { try { const r = await fetch('https://noembed.com/embed?url=' + encodeURIComponent(look), { headers: { 'User-Agent': PV_UA } }); const j = r.ok ? await r.json() : null; if (j && j.title) { out.title = String(j.title).slice(0, 160); out.author = String(j.author_name || '').slice(0, 80); } else why.push('noembed ' + r.status); } catch (e) { why.push('noembed error'); } }
  if (yid && !tu) tu = 'https://i.ytimg.com/vi/' + yid + '/mqdefault.jpg';
  if (!out.title || !tu) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)', Accept: 'text/html', 'Accept-Language': 'th,en;q=0.8' }, redirect: 'follow' });
      const okEnd = known ? !!pvSite(new URL(r.url).hostname) : pvPublic(r.url);
      if (r.ok && okEnd && /text\/html/.test(r.headers.get('content-type') || '') && Number(r.headers.get('content-length') || 0) < 3000000) { const html = (await r.text()).slice(0, 220000); if (!out.title) { const tm = /<title[^>]*>([^<]{1,200})<\/title>/i.exec(html); if (tm && !known) out.title = decEnt(tm[1]).trim().slice(0, 160); } out.desc = ogTag(html, 'description').slice(0, 200); out.title = out.title || ogTag(html, 'og:title').slice(0, 160); out.desc = ogTag(html, 'og:description').slice(0, 200) || out.desc; tu = tu || ogTag(html, 'og:image'); out.author = out.author || ogTag(html, 'og:site_name').slice(0, 80); }
    } catch (e) {}
  }
  if (tu) out.thumb = await pvThumb(tu);
  if (!out.title && why.length) out.why = why.join(', ');
  return out;
}
const IMG_BAD = /(nude|naked|porn|sex|hentai|nsfw|gore|เปลือย|โป๊|อนาจาร|เซ็กส์|ลามก)/i;
/* ===== v2.279 กันถล่ม/กันเปลืองโควตา: ตัวนับข้าม isolate (Cache API ต่อ colo) • ตอบ 429 + Retry-After • จำกัดขนาด body • จำกัดต่อ IP ก่อนเสียงานตรวจ token ===== */
/* v2.587 ตลาดผู้เล่น + การ์ดสัตว์เลี้ยง: ทุกอย่างอยู่ในห้องเก็บเดียว 'mkt' (ไม่อ่าน/เขียน Firestore เลย)
   ขาย = ของออกจากตัวผู้ขายมาพักที่นี่ • ซื้อ/ถอน/หมดอายุ = ของและเงินเข้ากล่องรับ (box) แล้วเครื่องของแต่ละคนมารับครั้งเดียว */
const CT = [{ p: 24, c: 8, k: 4, w: 80 }, { p: 30, c: 9, k: 6, w: 240 }, { p: 36, c: 10, k: 8, w: 700 }, { p: 42, c: 12, k: 10, w: 2000 }], CLS = ['sword', 'mage', 'elf', 'archer', 'tank', 'priest', 'rogue', 'summon', 'alchem', 'dragoon'], ELE = ['fire', 'water', 'wind', 'earth', 'volt', 'ice', 'light', 'dark'];
const mTxt = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, n), mInt = (v, a, b) => Math.max(a, Math.min(b, Math.floor(Number(v) || 0)));
let mIdx = null; const mCat = () => { if (!mIdx) { mIdx = {}; for (const g in CATALOG.MK) for (const x of CATALOG.MK[g]) mIdx[x.id] = { p: x.p, g, n: x.n, ic: x.ic, rar: x.rar || 0 }; } return mIdx; };
/* v2.628 ของหายากจากโลกผจญภัย (สร้างด้วย tools/dev/w3mkt.py) [ชื่อ, รูป, ราคากลาง RW] */
const W3M = {"w3_h5":["มงกุฎดอกไม้ป่า","💐",70],"w3_h7":["มงกุฎเจ้าหญิงหิมะ","👑",170],"w3_h8":["เขามังกรน้อย","🐲",70],"w3_h9":["วงแหวนเทวดา","😇",170],"w3_h12":["หมวกนักบินจานบิน","🛸",170],"w3_o6":["ชุดนักเวทจันทรา","👗",70],"w3_o8":["ชุดจักรพรรดิมังกร","👗",170],"w3_o9":["ชุดนางเงือกมรกต","👗",170],"w3_o10":["ชุดเกราะดาวเทียม","👗",170],"w3_b3":["ปีกเทวดาขาว","🪽",170],"w3_b4":["ปีกมังกรเพลิง","🪽",170],"w3_b5":["ปีกปีศาจรัตติกาล","🦇",170],"w3_b7":["ปีกคริสตัลเหมันต์","❄️",170],"w3_t3":["เครื่องหายใจไข่มุก","🫧",170],"w3_g3":["หน้ากากจิ้งจอก","🦊",70],"w3_g6":["แว่นดำน้ำคริสตัล","🥽",170],"w3_w5":["คทาไข่มุกดำ","🪄",170],"w3_w6":["คทาแสงเหนือ","🪄",170],"w3_w7":["คทาพลังจานบิน","🪄",170],"w3_a5":["เกราะเกล็ดเงือก","🛡️",170],"w3_a6":["เกราะหัวใจโกเลม","🛡️",170],"w3_r4":["คันเบ็ดพระจันทร์","🎣",170],"w3_d6":["อานราชวงศ์","🐎",170],"w3_x1":["ซุปทรัฟเฟิลหลวง","🍲",70],"w3_x2":["ข้าวปั้นปลาส้ม","🍲",30],"w3_x3":["พายเบอร์รี่กรอบ","🍲",30],"w3_x4":["สลัดกลีบดอกไม้","🍲",30],"w3_x5":["แพนเค้กน้ำผึ้ง","🍲",30],"w3_x7":["ต้มยำปูเงา","🍲",70],"w3_x8":["สาคูไข่มุกทะเล","🍲",70],"w3_x9":["ขนมไหว้พระจันทร์","🍲",70],"w3_x10":["เค้กมงกุฎสามชั้น","🎂",170],"w3_x11":["ราเมนเห็ดไฟ","🍲",70],"w3_x12":["ไอติมเกล็ดแก้ว","🍲",30],"w3_x13":["ช็อกโกแลตดาวตก","🍲",70],"w3_x14":["เยลลี่เอเลียน","🍮",170],"w3_x15":["ชาหมอกล่องหน","🍵",170],"w3_x16":["สมูทตี้สาหร่าย","🍲",30],"w3_u2":["ระเบิดเกล็ดหิมะ","🧿",70],"w3_u3":["ระเบิดหนามดอกไม้","🧿",70],"w3_u4":["พลุสายรุ้งยักษ์","🧿",30],"w3_u5":["กล่องดนตรีลูน่า","🎵",70],"w3_u6":["ยันต์โชคดี","🧿",30],"w3_u7":["ยันต์พลังเสือ","🧿",70],"w3_u8":["ยันต์เกราะเต่า","🧿",70],"w3_u9":["แม่เหล็กเก็บของ","🧿",70],"w3_u10":["เข็มทิศสมบัติ","🧿",30],"w3_u11":["เครื่องเรียกจานบิน","📡",170],"w3_u12":["ปุ๋ยแสงจันทร์","🧿",30],"w3_u14":["โคมลอยขอพร","🧿",30],"w3_m1":["รูปปั้นเงือกทองคำ","🧜",170],"w3_m2":["ถ้วยโจรสลัดจารึก","🏆",70],"w3_m3":["เหรียญอาณาจักรจม","🪙",30],"w3_m4":["ไข่มุกดำยักษ์","⚫",170],"w3_m5":["ฟอสซิลหอยโบราณ","🐚",70],"w3_m6":["แผนที่ดวงดาวเก่า","🗺️",70],"w3_m7":["แกนพลังจานบิน","⚛️",170],"w3_m8":["ตุ๊กตาเอเลียนนักบิน","👽",70],"w3_m9":["แผงวงจรต่างดาว","💾",70],"w3_m10":["โคมแสงเหนือ","🏮",170],"w3_m11":["ตะเกียงร้อยปี","🪔",70],"w3_m12":["ดาบหักของวีรบุรุษ","🗡️",70],"w3_m13":["ไข่มังกรหิน","🥚",170],"w3_m14":["ขนนกฟีนิกซ์","🪶",170],"w3_m15":["นาฬิกาทรายย้อนเวลา","⏳",170],"w3_m16":["กล่องเพลงต้นฉบับลูน่า","💿",70],"w3_m_pearl":["ไข่มุกน้ำจืด","🫧",7],"w3_m_coral":["ปะการังชมพู","🪸",5],"w3_m_seag":["แก้วทะเล","💎",4],"w3_m_scale":["เกล็ดเงือก","🧜",12],"w3_m_truf":["เห็ดทรัฟเฟิล","🟤",8],"w3_m_fmush":["เห็ดไฟ","🍄",5],"w3_m_mmush":["เห็ดจันทร์","🍄",6],"w3_m_moonp":["กลีบจันทร์","🌸",7],"w3_m_mith":["แร่มิธริล","🪨",10],"w3_m_amber":["อำพันป่า","🟠",7],"w3_m_silk":["ผ้าไหมเงา","🧵",6],"w3_m_feath":["ขนนกฟ้า","🪶",5],"w3_m_ufop":["แผ่นโลหะต่างดาว","🛸",13],"w3_m_ufoc":["ชิปต่างดาว","💽",20],"w3_m_ufog":["เจลเอเลียน","🟢",11]};
async function mItem(env, id) { const c = mCat()[id]; if (c) return c; if (/^w3_/.test(id)) { const w = Object.prototype.hasOwnProperty.call(W3M, id) ? W3M[id] : null; return w ? { p: w[2], g: 'w3', n: w[0], ic: w[1], rar: 0 } : null; } if (!/^x_/.test(id)) return null; try { const g = await room(env, 'copy', 'get', { k: 'p:catC' }), d = ((g.docs || []).find(x => x.id === id) || {}).d; return d ? { p: Number(d.p) || 0, g: d.g, n: d.n, ic: d.ic, rar: d.rar || 0 } : null; } catch (e) { return null; } }
/* ตรวจการ์ด: แต้มรวม/เพดาน/ระดับสกิลต้องไม่เกินขั้นของการ์ด */
function mCard(c) {
  if (!c || typeof c !== 'object' || !/^[a-z0-9]{8,24}$/.test(c.id || '')) return null; const t = mInt(c.t, 0, 3), T = CT[t], st = Array.isArray(c.st) && c.st.length === 7 ? c.st.map(x => Math.floor(Number(x))) : null; if (!st || st.some(x => !(x >= 1 && x <= T.c)) || st.reduce((a, b) => a + b, 0) > T.p) return null;
  if (!CLS.includes(c.cls) || !ELE.includes(c.el)) return null; const sk = Array.isArray(c.sk) ? c.sk.slice(0, 2).map(x => [mInt(x && x[0], 0, 3), mInt(x && x[1], 1, 5)]) : []; if (sk.length !== 2 || sk[0][0] === sk[1][0] || sk[0][1] + sk[1][1] > T.k) return null; const b = mCat()[c.chr]; if (!b || b.g !== 'chr') return null;
  return { id: c.id, n: mTxt(c.n, 24) || 'ไร้นาม', chr: c.chr, cls: c.cls, el: c.el, t, st, sk, lo: mTxt(c.lo, 220), by: mTxt(c.by, 40), w: T.w + Math.round(b.p / 2) };
}
async function mOwn(u, tok, env) { if (await isStaff(u, tok, env, false) === 'owner') return true; const r = await fsGet('roles/' + u.localId, tok); if (!r.ok) return false; const f = (await r.json()).fields || {}; return !!(f.role && f.role.stringValue === 'owner'); }
async function mktOp(body, u, tok, env) {
  const uid = u.localId, a = String(body.a || ''); if (!env.ROOM) return J({ error: 'off' }, 503); { const g = await hit('mkt:' + uid, 90, 600); if (!g.ok) return TOO(g.retry); } const R = (q) => room(env, 'mkt', 'mkt', Object.assign({ a, uid }, q)); const id = String(body.id || '');
  if (a === 'list') return J(await R({ q: mTxt(body.q, 30), k: String(body.k || ''), cls: CLS.includes(body.cls) ? body.cls : '', s: String(body.s || ''), o: mInt(body.o, 0, 400) }));
  if (a === 'mine') return J(await R({ chk: (Array.isArray(body.chk) ? body.chk : []).map(String).slice(0, 20) })); if (a === 'chr') return J(await R({}));
  if (a === 'ack') return J(await R({ ids: (Array.isArray(body.ids) ? body.ids : []).map(Number).filter(x => x > 0).slice(0, 60) }));
  if (a === 'price') { if (body.k === 'pet') return J(await R({ k: 'pet', it: 't' + mInt(body.t, 0, 3) })); const it = await mItem(env, id); return it ? J(Object.assign(await R({ k: 'item', it: id }), { base: it.p })) : J({ error: 'noitem' }, 404); }
  if (a === 'cancel' || a === 'del') { let staff = 0; if (a === 'del') { const r = await isStaff(u, tok, env, false); if (r !== 'admin' && !(await mOwn(u, tok, env))) return J({ error: 'forbidden' }, 403); staff = 1; } return J(await R({ a: 'cancel', id, staff })); }
  if (a === 'chrset') { if (!(await mOwn(u, tok, env))) return J({ error: 'forbidden' }, 403); const b = mCat()[id], c = mCard(Object.assign({}, body.card, { id: 'chrdefault', chr: id, t: 0 })); if (!b || b.g !== 'chr' || !c) return J({ error: 'bad' }, 400); return J(await R({ id, d: { cls: c.cls, el: c.el, st: c.st, sk: c.sk } })); }
  if (a === 'buy') return J(await R({ id, n: mInt(body.n, 1, 99), price: mInt(body.price, 1, 1e6), who: mTxt(body.who, 40) }));
  if (a === 'sell' || a === 'edit') {
    if (!/^[a-z0-9]{10,30}$/.test(id)) return J({ error: 'bad' }, 400); const price = mInt(body.price, 0, 1e6), pet = body.k === 'pet'; let d = null, base = 0, it = '', nm = '', qty = 1, exp = Date.now() + 7 * 864e5;
    if (pet) { d = mCard(body.card); if (!d) return J({ error: 'card' }, 400); base = d.w; it = 't' + d.t; nm = d.n; } else { it = String(body.it || ''); const b = await mItem(env, it); if (!b || !(b.p > 0) || b.g === 'box') return J({ error: 'noitem' }, 400); base = b.p; nm = b.n; const one = ['cos', 'deco', 'chr', 'hu'].includes(b.g); qty = one ? 1 : mInt(body.n, 1, 99); const x = Number(body.exp) || 0; if (x) { if (x < Date.now() + 36e5) return J({ error: 'expired' }, 400); exp = Math.min(exp, x); } d = { ic: b.ic, g: b.g, lt: Number(body.lt) || 0 }; }
    const lo = Math.max(1, Math.ceil(base * .25)), hi = base * 3; if (price < lo || price > hi) return J({ error: 'price', lo, hi }, 400); return J(await R({ id, k: pet ? 'pet' : 'item', it, nm, qty, price, base, exp, d, who: mTxt(body.who, 40) }));
  }
  return J({ error: 'op' }, 400);
}
/* ===== v2.603 คอยน์: สมุดบัญชีบนเซิร์ฟเวอร์ (Durable Object) 1 บาท = 1 คอยน์ • ที่มาเดียวคือเอกสาร donations ของเจ้าตัวที่สถานะ approved (กฎ Firestore ให้เจ้าของแพลตฟอร์มเปลี่ยนสถานะได้คนเดียว) • เลขรายการเดิมเข้าได้ครั้งเดียว ===== */
/* v2.606 ของพรีเมียมที่ซื้อด้วยคอยน์: ราคาอยู่ที่นี่ที่เดียว (เครื่องส่งมาแค่รหัส) • เป็นเอฟเฟกต์สวยงาม ไม่เพิ่มพลัง • ซื้อครั้งเดียวเป็นของเราตลอด */
const PREM = { fx_phoenix: 39, fx_tide: 39, fx_gale: 39, fx_crystal: 39, fx_snow: 29, fx_thunder: 49, fx_holo: 59, fx_galaxy: 79 };
async function coinOp(u, tok, env, body) {
  if (!env.ROOM) return J({ error: 'off' }, 503); { const g = await hit('coin:' + u.localId, 40, 600); if (!g.ok) return TOO(g.retry); }
  if (body && body.a === 'give') { /* เจ้าของกดอนุมัติแล้วเติมให้ทันที ไม่ต้องรออ่านเอกสาร (เลขเดียวกับทางปกติ จึงไม่เข้าซ้ำ) */
    if (await isStaff(u, tok, env, false) !== 'owner') return J({ error: 'forbidden' }, 403); const id = String(body.id || ''), to = id.split('_')[0], n = mInt(body.n, 0, 100000); if (!/^[A-Za-z0-9]{1,128}_\d{1,16}$/.test(id) || !n) return J({ error: 'bad' }, 400);
    return J(await room(env, 'coin', 'coin', { uid: to, L: [[id, n, Date.now()]], give: 1 }));
  }
  /* v2.629 เจ้าของให้ RW / คอยน์ / ไอเท็ม: คอยน์เข้าสมุดทันที RW กับไอเท็มเข้าทาง Firestore แล้วมาจดที่นี่ • ประวัติอยู่เซิร์ฟเวอร์ ดูได้ทุกเครื่อง • เลขรายการเดิมจดครั้งเดียว */
  if (body && (body.a === 'gift' || body.a === 'gifts')) {
    if (await isStaff(u, tok, env, false) !== 'owner') return J({ error: 'forbidden' }, 403); const to = String(body.to || ''); if (to && !/^[A-Za-z0-9]{1,128}$/.test(to)) return J({ error: 'bad' }, 400);
    if (body.a === 'gifts') return J(await room(env, 'coin', 'coin', { uid: u.localId, L: [], gifts: 1, to }));
    const id = String(body.id || ''), k = String(body.k || ''), n = Math.trunc(Number(body.n)), lim = k === 'coin' ? 100000 : k === 'item' ? 99 : 1e8; if (!to || !/^[a-z0-9]{10,30}$/.test(id) || !['rw', 'rwset', 'coin', 'item'].includes(k) || !Number.isFinite(n) || Math.abs(n) > lim || (k !== 'rwset' && !n) || (k === 'item' && n < 1) || (k === 'rwset' && n < 0)) return J({ error: 'bad' }, 400);
    const g = await room(env, 'coin', 'coin', { uid: to, L: [], gift: { id, k, n, it: mTxt(body.it, 40), note: mTxt(body.note, 120) } }); if (g.ok && !g.dup && k === 'coin') try { await room(env, 'live', 'to', { u: to, m: ['gf', 'coin'] }); } catch (e) {} return J(g);
  }
  if (body && body.a === 'buy') { const id = String(body.id || ''); if (!Object.prototype.hasOwnProperty.call(PREM, id)) return J({ error: 'bad' }, 400); return J(Object.assign(await room(env, 'coin', 'coin', { uid: u.localId, L: [], buy: [id, PREM[id]] }), { P: PREM })); }
  /* v2.608 อันดับผู้สนับสนุน: ส่งแค่ระดับ ไม่ส่งยอดเงินของใคร • ซ่อนชื่อตัวเองได้ */
  if (body && body.a === 'top') return J(await room(env, 'coin', 'coin', { uid: u.localId, L: [], top: 1 }));
  if (body && body.a === 'hide') return J(await room(env, 'coin', 'coin', { uid: u.localId, L: [], hide: body.v ? 1 : 0 }));
  /* อ่านรายการสนับสนุนไม่ได้ (โควตาเต็ม) ก็ยังต้องเห็นยอดเดิมจากสมุดบัญชี */
  let D = [], late = 0; try { D = await fsRun(tok, { from: [{ collectionId: 'donations' }], where: { fieldFilter: { field: { fieldPath: 'uid' }, op: 'EQUAL', value: { stringValue: u.localId } } }, limit: 200 }); } catch (e) { late = 1; }
  const L = D.filter(x => x.d.status === 'approved' && x.d.uid === u.localId && x.id.startsWith(u.localId + '_')).map(x => [x.id, Math.floor(Math.max(0, Math.min(100000, Number(x.d.amount) || 0))), Number(x.d.decidedAt) || Date.now()]).filter(x => x[1] > 0);
  return J(Object.assign(await room(env, 'coin', 'coin', { uid: u.localId, L }), { late, P: PREM }));
}
/* ===== v2.597 เนื้อเพลงร้องตาม: lyr อ่าน/บันทึกเวลารายคำ (เก็บใน Durable Object) • lyrai ให้ AI ฟังเพลงของเราเป็นช่วง ≤60 วิ คืนคำพร้อมเวลา • เขียน/AI เฉพาะเจ้าของ แอดมิน และคนที่ได้สิทธิ์ลงเพลง ===== */
const LYID = /^yuko\/[A-Za-z0-9_\/-]{4,136}$/;
async function lyrCan(u, tok, env) { if (await mOwn(u, tok, env)) return true; if (await isStaff(u, tok, env, false) === 'admin') return true; const r = await fsGet('musicEditors/' + u.localId, tok); return r.ok; }
function lyrOk(d) {
  if (!d || !Array.isArray(d.L) || d.L.length > 260) return null; const T = (x) => mInt(x, 0, 360000), L = [];
  for (const l of d.L) { if (!l || typeof l !== 'object') return null; if (l.b) { L.push({ b: 1 }); continue; } if (l.g) { L.push({ g: mTxt(l.g, 40) }); continue; } if (!Array.isArray(l.w) || !l.w.length || l.w.length > 90) return null; const w = l.w.map(x => [String((x && x[0]) || '').replace(/[\u0000-\u001f<>]/g, '').slice(0, 60), T(x && x[1]), T(x && x[2])]); L.push({ s: T(l.s), e: T(l.e), w }); }
  return { v: 1, m: d.m === 'l' ? 'l' : 'w', L };
}
async function lyrOp(op, body, u, tok, env) {
  const id = String(body.id || ''); if (!LYID.test(id)) return J({ error: 'bad' }, 400); if (!env.ROOM) return J({ error: 'off' }, 503); { const g = await hit(op + ':' + u.localId, op === 'lyr' ? 150 : 40, 600); if (!g.ok) return TOO(g.retry); }
  if (op === 'lyr' && !body.put) return J(await room(env, 'lyr', 'lyr', { id })); if (!(await lyrCan(u, tok, env))) return J({ error: 'forbidden' }, 403);
  if (op === 'lyr') { const d = lyrOk(body.put); if (!d) return J({ error: 'bad' }, 400); return J(await room(env, 'lyr', 'lyr', { id, uid: u.localId, put: d })); }
  if (!env.AI) return J({ error: 'noai' }, 501); const o = Math.max(0, Math.min(3600, Number(body.o) || 0)), n = Math.max(2, Math.min(60, Number(body.d) || 30)), lang = ['th', 'en', 'ja', 'ko', 'zh'].includes(body.lang) ? body.lang : undefined;
  const r = await fetch(`https://res.cloudinary.com/v2kacv7m/video/upload/so_${o},du_${n},br_48k/${id}.mp3`); if (!r.ok) return J({ error: 'audio', s: r.status }, 502);
  let a; try { a = await env.AI.run('@cf/openai/whisper-large-v3-turbo', Object.assign({ audio: b64(await r.arrayBuffer()), task: 'transcribe', vad_filter: false, condition_on_previous_text: false }, lang ? { language: lang } : {}, body.hint ? { initial_prompt: mTxt(body.hint, 220) } : {})); } catch (e) { return J({ error: /quota|limit|neuron/i.test(String(e && e.message)) ? 'quota' : 'ai' }, 502); }
  const W = []; for (const g of (a && a.segments) || []) { const ws = Array.isArray(g.words) ? g.words : []; if (ws.length) for (const w of ws) W.push([String(w.word || w.text || ''), +(o + (+w.start || 0)).toFixed(2), +(o + (+w.end || 0)).toFixed(2)]); else if (g.text) W.push([String(g.text), +(o + (+g.start || 0)).toFixed(2), +(o + (+g.end || 0)).toFixed(2), 1]); }
  if (!W.length && Array.isArray(a && a.words)) for (const w of a.words) W.push([String(w.word || ''), +(o + (+w.start || 0)).toFixed(2), +(o + (+w.end || 0)).toFixed(2)]); return J({ ok: true, w: W.slice(0, 600), text: mTxt(a && a.text, 3000) });
}
async function hit(key, limit, win) {
  const slot = Math.floor(Date.now() / (win * 1000)); const ck = new Request('https://rl.cache/' + encodeURIComponent(key) + '/' + slot); const c = caches.default; let n = 0;
  try { const h = await c.match(ck); if (h) n = Number(await h.text()) || 0; } catch (e) {}
  const retry = win - (Math.floor(Date.now() / 1000) % win);
  if (n >= limit) return { ok: false, retry };
  try { await c.put(ck, new Response(String(n + 1), { headers: { 'Cache-Control': 'max-age=' + win } })); } catch (e) {}
  return { ok: true, retry: 0 };
}
const TOO = (retry) => new Response(JSON.stringify({ error: 'rate', retry }), { status: 429, headers: { ...cors, 'Content-Type': 'application/json', 'Retry-After': String(retry || 60), 'Cache-Control': 'no-store' } });
/*CAT_BEGIN*/const CATALOG = {"v":"cdcb8092d86b","MK":{"food":[{"id":"f_noodle","ic":"🍜","n":"ก๋วยเตี๋ยวเรือล่ม","p":30,"d":"อิ่ม +28 • อารมณ์ +4","f":28,"m":4,"g":"food","p0":14},{"id":"f_pizza","ic":"🍕","n":"พิซซ่าชีสยืดยาวป่ะ","p":60,"d":"อิ่ม +40 • อารมณ์ +7","f":40,"m":7,"g":"food","p0":30},{"id":"f_curry","ic":"🍛","n":"เขียวหวานหวานจนเขิน","p":40,"d":"อิ่ม +35 • อารมณ์ +5","f":35,"m":5,"g":"food","p0":20},{"id":"f_soup","ic":"🍲","n":"ซุปปลอบใจคนอกหัก","p":30,"d":"อิ่ม +26 • อารมณ์ +6","f":26,"m":6,"g":"food","p0":16},{"id":"f_bread","ic":"🍞","n":"ขนมปังแห้งแต่รัก","p":10,"d":"อิ่ม +12","f":12,"m":0,"g":"food","p0":5},{"id":"f_rice","ic":"🍙","n":"ข้าวปั้นหมูอ้วนฟู","p":20,"d":"อิ่ม +25 • อารมณ์ +3","f":25,"m":3,"g":"food","p0":10},{"id":"f_steak","ic":"🥩","n":"สเต็กวัยรุ่นเลือดเดือด","p":50,"d":"อิ่ม +45 • อารมณ์ +8","f":45,"m":8,"g":"food","p0":25},{"id":"f_cake","ic":"🍰","n":"เค้กสตรอว์ ห้ามแบ่ง!","p":80,"d":"อิ่ม +20 • อารมณ์ +20","f":20,"m":20,"g":"food","p0":40},{"id":"f_fish","ic":"🐟","n":"ปลาย่างไหม้นิดหน่อย","p":35,"d":"อิ่ม +32 • อารมณ์ +4","f":32,"m":4,"g":"food","p0":18},{"id":"f_sushi","ic":"🍣","n":"ซูชิแซลมอนแพงแต่ต้องกิน","p":65,"d":"อิ่ม +38 • อารมณ์ +10","f":38,"m":10,"g":"food","p0":32},{"id":"f_fruit","ic":"🍎","n":"ผลไม้สายเฮลตี้(จำใจ)","p":15,"d":"อิ่ม +15 • สุขภาพ +3","f":15,"m":2,"h":3,"g":"food","p0":8},{"id":"f_ice","ic":"🍦","n":"ไอติมละลายใจ","p":45,"d":"อิ่ม +10 • อารมณ์ +18","f":10,"m":18,"g":"food","p0":22},{"id":"f_feast","ic":"🍱","n":"เบนโตะมื้อรวยๆ","p":110,"d":"อิ่ม +65 • อารมณ์ +10","f":65,"m":10,"g":"food","p0":55}],"treat":[{"id":"y_honey","ic":"🍯","n":"น้ำผึ้งหวานจนเลี่ยน","p":30,"d":"ปลอบน้องซน • อารมณ์ +14 • สนิท +1","f":2,"m":14,"b":1,"g":"treat","p0":16},{"id":"y_pudding","ic":"🍮","n":"พุดดิ้งสั่นเหมือนใจตอนสอบ","p":35,"d":"ปลอบน้องซน • อารมณ์ +16 • สนิท +2","f":3,"m":16,"b":2,"g":"treat","p0":18},{"id":"y_catlick","ic":"🐱","n":"ขนมแมวเลียหมดซอง","p":25,"d":"ปลอบน้องซน • อารมณ์ +10 • สนิท +1","f":3,"m":10,"b":1,"g":"treat","p0":12},{"id":"y_bone","ic":"🦴","n":"กระดูกแทะแก้เหงา","p":25,"d":"ปลอบน้องซน • อารมณ์ +10 • สนิท +1","f":3,"m":10,"b":1,"g":"treat","p0":12},{"id":"y_carrot","ic":"🥕","n":"แครอทกรุบ ตาใสปิ๊ง","p":20,"d":"ปลอบน้องซน • อารมณ์ +8 • สนิท +1","f":4,"m":8,"b":1,"g":"treat","p0":10},{"id":"y_cookie","ic":"🍪","n":"คุกกี้ช็อกฯ ห้ามขโมย","p":30,"d":"ปลอบน้องซน • อารมณ์ +12 • สนิท +1","f":3,"m":12,"b":1,"g":"treat","p0":14},{"id":"y_candy","ic":"🍬","n":"ลูกอมสุ่มรสสุดเสี่ยง","p":20,"d":"ปลอบน้องซน • อารมณ์ +7 • สนิท +1","f":1,"m":7,"b":1,"g":"treat","p0":9},{"id":"y_star","ic":"⭐","n":"ขนมดาวเรืองจนแสบตา","p":40,"d":"ปลอบน้องซน • อารมณ์ +18 • สนิท +2","f":2,"m":18,"b":2,"g":"treat","p0":20}],"med":[{"id":"m_bandage","ic":"🩹","n":"พลาสเตอร์ปิดแผลใจ","p":20,"d":"สุขภาพ +8 • อารมณ์ +4","h":8,"m":4,"g":"med","p0":10},{"id":"m_elixir","ic":"💎","n":"อมฤตเหลวสายเปย์","p":240,"d":"สุขภาพ +100 • อารมณ์ +20 • หายป่วย","h":100,"m":20,"g":"med","p0":120},{"id":"m_basic","ic":"💊","n":"ยาสามัญประจำตัว","p":40,"d":"สุขภาพ +30 • หายป่วย","h":30,"m":0,"g":"med","p0":20},{"id":"m_super","ic":"🧪","n":"ยาเทพ หายทันใจ","p":120,"d":"สุขภาพ +60 • อารมณ์ +10 • หายป่วย","h":60,"m":10,"g":"med","p0":60},{"id":"m_vit","ic":"🍊","n":"วิตามินกินแล้วฟิต(มั้ง)","p":30,"d":"สุขภาพ +12 • อารมณ์ +3","h":12,"m":3,"g":"med","p0":14},{"id":"m_tonic","ic":"🍵","n":"ชาสมุนไพรขมปี๋","p":70,"d":"สุขภาพ +40 • หายป่วย","h":40,"m":0,"g":"med","p0":35}],"toy":[{"id":"t_yarn","ic":"🧶","n":"ไหมพรมพันตัวเอง","p":30,"d":"อารมณ์ +13 • สนิท +1","m":13,"b":1,"g":"toy","p0":14},{"id":"t_drum","ic":"🥁","n":"กลองจิ๋วเสียงดังเกินตัว","p":50,"d":"อารมณ์ +20 • สนิท +1","m":20,"b":1,"g":"toy","p0":26},{"id":"t_feather","ic":"🪶","n":"ขนนกล่อเหยื่อ(ล่อใจด้วย)","p":20,"d":"อารมณ์ +10 • สนิท +1","m":10,"b":1,"g":"toy","p0":10},{"id":"t_ball","ic":"⚽","n":"บอลเด้งแล้วเด้งอีก","p":30,"d":"อารมณ์ +15 • สนิท +1","m":15,"b":1,"g":"toy","p0":15},{"id":"t_doll","ic":"🧸","n":"ตุ๊กตาหมีกอดแน่น","p":80,"d":"อารมณ์ +25 • สนิท +2","m":25,"b":2,"g":"toy","p0":40},{"id":"t_bell","ic":"🔔","n":"กระดิ่งดังจนข้างบ้านบ่น","p":15,"d":"อารมณ์ +8","m":8,"b":0,"g":"toy","p0":8},{"id":"t_rope","ic":"🪢","n":"เชือกดึงแรงๆ แพ้ไม่เป็น","p":25,"d":"อารมณ์ +12 • สนิท +1","m":12,"b":1,"g":"toy","p0":12},{"id":"t_mouse","ic":"🐭","n":"หนูกลไกวิ่งหนีงาน","p":45,"d":"อารมณ์ +18 • สนิท +1","m":18,"b":1,"g":"toy","p0":22},{"id":"t_bubble","ic":"🫧","n":"ฟองสบู่ล่องหนเดี๋ยวแตก","p":35,"d":"อารมณ์ +16 • สนิท +1","m":16,"b":1,"g":"toy","p0":18},{"id":"t_laser","ic":"🔦","n":"ไฟฉายไล่จุดแดง","p":55,"d":"อารมณ์ +22 • สนิท +2","m":22,"b":2,"g":"toy","p0":28},{"id":"t_kite","ic":"🪁","n":"ว่าวลอยฟ้าลอยใจ","p":70,"d":"อารมณ์ +26 • สนิท +2","m":26,"b":2,"g":"toy","p0":35},{"id":"t_puzzle","ic":"🧩","n":"ปริศนาปวดหัว","p":90,"d":"อารมณ์ +28 • สนิท +3","m":28,"b":3,"g":"toy","p0":45}],"cos":[{"id":"c_cap","ic":"🧢","n":"หมวกแก๊ปสายเท่","p":150,"s":"head","g":"cos","p0":60},{"id":"c_crown","ic":"👑","n":"มงกุฎทองคำแท้(ในเกม)","p":750,"s":"head","g":"cos","p0":300},{"id":"c_catears","ic":"🐱","n":"หูแมวเหมียวหลอก","p":300,"s":"head","big":1,"g":"cos","p0":120},{"id":"c_bunny","ic":"🐰","n":"หูกระต่ายตั้งฉาก","p":300,"s":"head","big":1,"g":"cos","p0":120},{"id":"c_ribbon","ic":"🎀","n":"ริบบิ้นผมโบว์ใหญ่","p":125,"s":"head","g":"cos","p0":50},{"id":"c_flower","ic":"🌸","n":"กิ๊บดอกไม้บานสะพรั่ง","p":175,"s":"head","g":"cos","p0":70},{"id":"c_unicorn","ic":"🦄","n":"ผมยูนิคอร์นจัดเต็ม","p":375,"s":"head","g":"cos","p0":150},{"id":"c_wiz","ic":"🎩","n":"หมวกจอมขลังจิ๋ว","p":350,"s":"head","g":"cos","p0":140},{"id":"c_glasses","ic":"🕶️","n":"แว่นกันแดดกันตาแฉะ","p":200,"s":"face","g":"cos","p0":80},{"id":"c_nerd","ic":"🤓","n":"แว่นเนิร์ดเกรด A","p":175,"s":"face","g":"cos","p0":70},{"id":"c_mask","ic":"🥸","n":"หนวดปลอมหน้าเก๋า","p":225,"s":"face","g":"cos","p0":90},{"id":"c_scarf","ic":"🧣","n":"ผ้าพันคอกันหนาวใจ","p":225,"s":"body","g":"cos","p0":90},{"id":"c_shirt","ic":"👕","n":"เสื้อยืดน่ารักเกินห้าม","p":275,"s":"body","g":"cos","p0":110},{"id":"c_dress","ic":"👗","n":"เดรสหวานจนมดขึ้น","p":400,"s":"body","g":"cos","p0":160},{"id":"c_tux","ic":"🤵","n":"ทักซิโด้ไปงานเลี้ยงรุ่น","p":500,"s":"body","g":"cos","p0":200},{"id":"c_wings","ic":"🪽","n":"ปีกนางฟ้า(บินไม่ได้นะ)","p":750,"s":"back","big":1,"g":"cos","p0":300},{"id":"c_cape","ic":"🦸","n":"ผ้าคลุมฮีโร่ไร้หน้าที่","p":450,"s":"back","big":1,"g":"cos","p0":180},{"id":"nh01","ic":"🧢","n":"หมวกกลับหลังสายตึง","p":175,"s":"head","g":"cos","p0":70},{"id":"nh02","ic":"🎓","n":"หมวกรับปริญญา(ยังไม่จบ)","p":400,"s":"head","g":"cos","p0":160},{"id":"nh03","ic":"👷","n":"หมวกเซฟตี้กันดราม่า","p":225,"s":"head","g":"cos","p0":90},{"id":"nh04","ic":"🪖","n":"หมวกทหารเกณฑ์ใจ","p":275,"s":"head","g":"cos","p0":110},{"id":"nh05","ic":"🤠","n":"หมวกคาวบอยหลงทาง","p":325,"s":"head","g":"cos","p0":130},{"id":"nh06","ic":"👒","n":"หมวกปีกกว้างกันแดดกันแฟนเก่า","p":250,"s":"head","g":"cos","p0":100},{"id":"nh07","ic":"🎃","n":"หัวฟักทองฮาโลวีนทั้งปี","p":375,"s":"head","big":1,"g":"cos","p0":150},{"id":"nh08","ic":"🍄","n":"หมวกเห็ดตัวแม่","p":300,"s":"head","g":"cos","p0":120},{"id":"nh09","ic":"🦖","n":"ฮู้ดไดโนงับหัว","p":425,"s":"head","big":1,"g":"cos","p0":170},{"id":"nh10","ic":"🐸","n":"หมวกกบเหงาๆ","p":225,"s":"head","g":"cos","p0":90},{"id":"nh11","ic":"🧠","n":"หมวกสมองไหลออกหู","p":350,"s":"head","g":"cos","p0":140},{"id":"nh12","ic":"🌈","n":"คาดผมสายรุ้งฟรุ้งฟริ้ง","p":200,"s":"head","g":"cos","p0":80},{"id":"nh13","ic":"💡","n":"หลอดไฟไอเดียบรรเจิด","p":275,"s":"head","g":"cos","p0":110},{"id":"nh14","ic":"🪩","n":"ดิสโก้บอลบนหัวพร้อมแดนซ์","p":550,"s":"head","g":"cos","p0":220},{"id":"nh15","ic":"🍓","n":"กิ๊บสตรอว์ฯ วัยหวานเจี๊ยบ","p":150,"s":"head","g":"cos","p0":60},{"id":"nh16","ic":"🐻","n":"หูหมีขี้อ้อนเกินต้าน","p":300,"s":"head","big":1,"g":"cos","p0":120},{"id":"nh17","ic":"🎧","n":"หูฟังไม่ฟังใคร","p":375,"s":"head","g":"cos","p0":150},{"id":"nh18","ic":"👾","n":"หมวกเอเลี่ยนจากดาวนอยด์","p":450,"s":"head","g":"cos","p0":180},{"id":"nh19","ic":"☁️","n":"เมฆฝนส่วนตัวสายดราม่า","p":325,"s":"head","g":"cos","p0":130},{"id":"nh20","ic":"🔥","n":"ผมไฟลุกตอนโดนเท","p":500,"s":"head","g":"cos","p0":200},{"id":"nf01","ic":"🥽","n":"แว่นดำน้ำทั้งที่อยู่บนบก","p":225,"s":"face","g":"cos","p0":90},{"id":"nf02","ic":"🧐","n":"แว่นข้างเดียวไฮโซจ๋า","p":350,"s":"face","g":"cos","p0":140},{"id":"nf03","ic":"👓","n":"แว่นสายตาสั้นแต่ใจยาว","p":175,"s":"face","g":"cos","p0":70},{"id":"nf04","ic":"😷","n":"แมสก์หน้ามึนกันคนทัก","p":150,"s":"face","g":"cos","p0":60},{"id":"nf05","ic":"🤡","n":"จมูกตัวตลกเรียกร้องความสนใจ","p":200,"s":"face","g":"cos","p0":80},{"id":"nf06","ic":"🥸","n":"หนวดปลอมปลอมตัวหนีงาน","p":250,"s":"face","g":"cos","p0":100},{"id":"nf07","ic":"💋","n":"ลิปจุ๊บไม่เลือกหน้า","p":275,"s":"face","g":"cos","p0":110},{"id":"nf08","ic":"✨","n":"กากเพชรแก้มปังทุกมุมกล้อง","p":325,"s":"face","g":"cos","p0":130},{"id":"nf09","ic":"👁️","n":"ตาที่สามมองทะลุข้ออ้าง","p":425,"s":"face","g":"cos","p0":170},{"id":"nf10","ic":"🌚","n":"หน้ามึนพระจันทร์มืด","p":225,"s":"face","g":"cos","p0":90},{"id":"nf11","ic":"😎","n":"แว่นเท่ๆ เดินชนเสา","p":300,"s":"face","g":"cos","p0":120},{"id":"nf12","ic":"🥹","n":"น้ำตาคลอเรียกคะแนนสงสาร","p":200,"s":"face","g":"cos","p0":80},{"id":"nf13","ic":"🫦","n":"ปากเม้มกลั้นขำ","p":175,"s":"face","g":"cos","p0":70},{"id":"nf14","ic":"🦷","n":"เหล็กดัดฟันยิ้มแหยๆ","p":150,"s":"face","g":"cos","p0":60},{"id":"nf15","ic":"🕶️","n":"แว่นดำสายลับลับสุดๆ","p":375,"s":"face","g":"cos","p0":150},{"id":"nb01","ic":"🥋","n":"ชุดคาราเต้สายขาวตลอดกาล","p":350,"s":"body","g":"cos","p0":140},{"id":"nb02","ic":"🦺","n":"เสื้อกั๊กสะท้อนแสงกันรถชน","p":225,"s":"body","g":"cos","p0":90},{"id":"nb03","ic":"🧥","n":"โค้ทสายโอปป้าเดินสโลว์","p":500,"s":"body","g":"cos","p0":200},{"id":"nb04","ic":"👘","n":"กิโมโนไปเทศกาลคนเดียว","p":450,"s":"body","g":"cos","p0":180},{"id":"nb05","ic":"🥻","n":"ส่าหรีหมุนติ้วจนเวียนหัว","p":425,"s":"body","g":"cos","p0":170},{"id":"nb06","ic":"🩱","n":"ชุดว่ายน้ำทั้งที่ว่ายไม่เป็น","p":275,"s":"body","g":"cos","p0":110},{"id":"nb07","ic":"👔","n":"เชิ้ตทำงานเงินเดือนไม่พอ","p":300,"s":"body","g":"cos","p0":120},{"id":"nb08","ic":"🧶","n":"เสื้อไหมพรมยายถักให้","p":250,"s":"body","g":"cos","p0":100},{"id":"nb09","ic":"🎽","n":"เสื้อวิ่งมาราธอนวิ่งไปร้านชาบู","p":225,"s":"body","g":"cos","p0":90},{"id":"nb10","ic":"🦸","n":"บอดี้สูทฮีโร่ภาคต่อ","p":650,"s":"body","g":"cos","p0":260},{"id":"nb11","ic":"🧙","n":"เสื้อคลุมพ่อมดสอบตก","p":525,"s":"body","g":"cos","p0":210},{"id":"nb12","ic":"🤖","n":"เกราะหุ่นยนต์ใจกระป๋อง","p":700,"s":"body","g":"cos","p0":280},{"id":"nb13","ic":"🍤","n":"ชุดกุ้งเทมปุระทอดกรอบ","p":375,"s":"body","g":"cos","p0":150},{"id":"nb14","ic":"🐧","n":"ชุดเพนกวินเดินเตาะแตะ","p":325,"s":"body","g":"cos","p0":130},{"id":"nb15","ic":"🎅","n":"ชุดซานต้าแจกงานไม่แจกของ","p":400,"s":"body","g":"cos","p0":160},{"id":"nb16","ic":"👚","n":"เสื้อครอปสายฝอ","p":250,"s":"body","g":"cos","p0":100},{"id":"nb17","ic":"🧸","n":"ชุดหมีปุกปุยกอดไม่ปล่อย","p":425,"s":"body","g":"cos","p0":170},{"id":"nb18","ic":"🏴‍☠️","n":"ชุดโจรสลัดปล้นใจ","p":475,"s":"body","g":"cos","p0":190},{"id":"nb19","ic":"💼","n":"สูทประชุมที่ควรเป็นอีเมล","p":575,"s":"body","g":"cos","p0":230},{"id":"nb20","ic":"🌮","n":"ชุดทาโก้สายกินไม่หยุด","p":300,"s":"body","g":"cos","p0":120},{"id":"nt01","ic":"👟","n":"ผ้าใบใส่ไปไหนก็ได้ยกเว้นยิม","p":200,"s":"feet","g":"cos","p0":80},{"id":"nt02","ic":"👠","n":"ส้นสูงเดินตึงกระทบพื้น","p":375,"s":"feet","g":"cos","p0":150},{"id":"nt03","ic":"🥾","n":"รองเท้าเดินป่าแต่อยู่แต่ห้าง","p":300,"s":"feet","g":"cos","p0":120},{"id":"nt04","ic":"🩴","n":"แตะคีบยืมพี่ชาย","p":100,"s":"feet","g":"cos","p0":40},{"id":"nt05","ic":"🛼","n":"โรลเลอร์ไถไปจีบ","p":425,"s":"feet","g":"cos","p0":170},{"id":"nt06","ic":"⛸️","n":"สเก็ตน้ำแข็งเย็นชาใส่ทุกคน","p":400,"s":"feet","g":"cos","p0":160},{"id":"nt07","ic":"🩰","n":"บัลเลต์หมุนจนเวียนหัว","p":325,"s":"feet","g":"cos","p0":130},{"id":"nt08","ic":"🧦","n":"ถุงเท้าคนละข้างแต่มั่นใจ","p":125,"s":"feet","g":"cos","p0":50},{"id":"nt09","ic":"👞","n":"คัทชูไปสัมภาษณ์งาน","p":275,"s":"feet","g":"cos","p0":110},{"id":"nt10","ic":"🥿","n":"แฟลตชูส์สายมินิมอล","p":225,"s":"feet","g":"cos","p0":90},{"id":"nt11","ic":"🦶","n":"เท้าเปล่าแต่ใจเปล่งประกาย","p":75,"s":"feet","g":"cos","p0":30},{"id":"nt12","ic":"🐾","n":"รองเท้าตีนแมวย่องเบา","p":250,"s":"feet","g":"cos","p0":100},{"id":"nt13","ic":"🚀","n":"รองเท้าจรวดหนีงาน","p":625,"s":"feet","g":"cos","p0":250},{"id":"nt14","ic":"🫧","n":"รองเท้าฟองสบู่เดินแล้วแตก","p":350,"s":"feet","g":"cos","p0":140},{"id":"nt15","ic":"⚡","n":"รองเท้าสายฟ้าวิ่งตามเดดไลน์","p":550,"s":"feet","g":"cos","p0":220},{"id":"nk01","ic":"🎒","n":"กระเป๋านักเรียนการบ้านไม่เสร็จ","p":225,"s":"back","big":1,"g":"cos","p0":90},{"id":"nk02","ic":"🪁","n":"ว่าวติดหลังลมพัดใจ","p":300,"s":"back","big":1,"g":"cos","p0":120},{"id":"nk03","ic":"🦋","n":"ปีกผีเสื้อบินไปหาคนใหม่","p":550,"s":"back","big":1,"g":"cos","p0":220},{"id":"nk04","ic":"🦇","n":"ปีกค้างคาวนอนดึกทุกคืน","p":500,"s":"back","big":1,"g":"cos","p0":200},{"id":"nk05","ic":"🐉","n":"หางมังกรสะบัดทีเดียวจบ","p":750,"s":"back","big":1,"g":"cos","p0":300},{"id":"nk06","ic":"🛡️","n":"โล่กันคำวิจารณ์","p":450,"s":"back","big":1,"g":"cos","p0":180},{"id":"nk07","ic":"🎸","n":"กีตาร์เล่นได้เพลงเดียว","p":400,"s":"back","big":1,"g":"cos","p0":160},{"id":"nk08","ic":"🌙","n":"จันทร์เสี้ยวพกหลังสายมูน","p":600,"s":"back","big":1,"g":"cos","p0":240},{"id":"nk09","ic":"👼","n":"ปีกทองรวยเกินต้าน","p":800,"s":"back","big":1,"g":"cos","p0":320},{"id":"nk10","ic":"🗡️","n":"ดาบไม้ไผ่ตัวเอกเรื่องนี้","p":375,"s":"back","big":1,"g":"cos","p0":150},{"id":"p_fire_crown","ic":"👑","n":"มงกุฎหัวโตร้อนฉ่า","p":2340,"s":"head","pr":1,"rar":2,"fx":"fire","col":"#fb923c","hue":0,"pt":"🔥","g":"cos","p0":1170},{"id":"p_fire_hat","ic":"🎩","n":"หมวกจอมขลังร้อนฉ่า","p":1560,"s":"head","pr":1,"rar":2,"fx":"fire","col":"#fb923c","hue":0,"pt":"🔥","g":"cos","p0":780},{"id":"p_fire_halo","ic":"💫","n":"รัศมีนางฟ้าร้อนฉ่า","p":6240,"s":"head","big":1,"pr":1,"rar":4,"fx":"fire","col":"#fb923c","hue":0,"pt":"🔥","g":"cos","p0":3120},{"id":"p_fire_spec","ic":"👓","n":"แว่นสายเท่ร้อนฉ่า","p":1300,"s":"face","pr":1,"rar":1,"fx":"fire","col":"#fb923c","hue":0,"pt":"🔥","g":"cos","p0":650},{"id":"p_fire_goggle","ic":"🥽","n":"แว่นนักบินเก๋าร้อนฉ่า","p":2080,"s":"face","pr":1,"rar":2,"fx":"fire","col":"#fb923c","hue":0,"pt":"🔥","g":"cos","p0":1040},{"id":"p_fire_mask","ic":"🎭","n":"หน้ากากลับๆร้อนฉ่า","p":3120,"s":"face","pr":1,"rar":3,"fx":"fire","col":"#fb923c","hue":0,"pt":"🔥","g":"cos","p0":1560},{"id":"p_fire_armor","ic":"🛡️","n":"เกราะสายโหดร้อนฉ่า","p":3900,"s":"body","pr":1,"rar":3,"fx":"fire","col":"#fb923c","hue":0,"pt":"🔥","g":"cos","p0":1950},{"id":"p_fire_gem","ic":"💎","n":"สร้อยหรูเว่อร์ร้อนฉ่า","p":1820,"s":"body","pr":1,"rar":2,"fx":"fire","col":"#fb923c","hue":0,"pt":"🔥","g":"cos","p0":910},{"id":"p_fire_wing","ic":"🪽","n":"ปีกตะกายฟ้าร้อนฉ่า","p":7800,"s":"back","big":1,"pr":1,"rar":4,"fx":"fire","col":"#fb923c","hue":0,"pt":"🔥","g":"cos","p0":3900},{"id":"p_fire_cloak","ic":"🌌","n":"ผ้าคลุมเท่เกินร้อนฉ่า","p":4680,"s":"back","big":1,"pr":1,"rar":3,"fx":"fire","col":"#fb923c","hue":0,"pt":"🔥","g":"cos","p0":2340},{"id":"p_ice_crown","ic":"👑","n":"มงกุฎหัวโตเย็นยะเยือก","p":2160,"s":"head","pr":1,"rar":2,"fx":"ice","col":"#67e8f9","hue":170,"pt":"❄️","g":"cos","p0":1080},{"id":"p_ice_hat","ic":"🎩","n":"หมวกจอมขลังเย็นยะเยือก","p":1440,"s":"head","pr":1,"rar":2,"fx":"ice","col":"#67e8f9","hue":170,"pt":"❄️","g":"cos","p0":720},{"id":"p_ice_halo","ic":"💫","n":"รัศมีนางฟ้าเย็นยะเยือก","p":5760,"s":"head","big":1,"pr":1,"rar":3,"fx":"ice","col":"#67e8f9","hue":170,"pt":"❄️","g":"cos","p0":2880},{"id":"p_ice_spec","ic":"👓","n":"แว่นสายเท่เย็นยะเยือก","p":1200,"s":"face","pr":1,"rar":1,"fx":"ice","col":"#67e8f9","hue":170,"pt":"❄️","g":"cos","p0":600},{"id":"p_ice_goggle","ic":"🥽","n":"แว่นนักบินเก๋าเย็นยะเยือก","p":1920,"s":"face","pr":1,"rar":2,"fx":"ice","col":"#67e8f9","hue":170,"pt":"❄️","g":"cos","p0":960},{"id":"p_ice_mask","ic":"🎭","n":"หน้ากากลับๆเย็นยะเยือก","p":2880,"s":"face","pr":1,"rar":2,"fx":"ice","col":"#67e8f9","hue":170,"pt":"❄️","g":"cos","p0":1440},{"id":"p_ice_armor","ic":"🛡️","n":"เกราะสายโหดเย็นยะเยือก","p":3600,"s":"body","pr":1,"rar":3,"fx":"ice","col":"#67e8f9","hue":170,"pt":"❄️","g":"cos","p0":1800},{"id":"p_ice_gem","ic":"💎","n":"สร้อยหรูเว่อร์เย็นยะเยือก","p":1680,"s":"body","pr":1,"rar":2,"fx":"ice","col":"#67e8f9","hue":170,"pt":"❄️","g":"cos","p0":840},{"id":"p_ice_wing","ic":"🪽","n":"ปีกตะกายฟ้าเย็นยะเยือก","p":7200,"s":"back","big":1,"pr":1,"rar":4,"fx":"ice","col":"#67e8f9","hue":170,"pt":"❄️","g":"cos","p0":3600},{"id":"p_ice_cloak","ic":"🌌","n":"ผ้าคลุมเท่เกินเย็นยะเยือก","p":4320,"s":"back","big":1,"pr":1,"rar":3,"fx":"ice","col":"#67e8f9","hue":170,"pt":"❄️","g":"cos","p0":2160},{"id":"p_star_crown","ic":"👑","n":"มงกุฎหัวโตดาวเด่น","p":2260,"s":"head","pr":1,"rar":2,"fx":"star","col":"#fde047","hue":40,"pt":"⭐","g":"cos","p0":1130},{"id":"p_star_hat","ic":"🎩","n":"หมวกจอมขลังดาวเด่น","p":1500,"s":"head","pr":1,"rar":2,"fx":"star","col":"#fde047","hue":40,"pt":"⭐","g":"cos","p0":750},{"id":"p_star_halo","ic":"💫","n":"รัศมีนางฟ้าดาวเด่น","p":6000,"s":"head","big":1,"pr":1,"rar":4,"fx":"star","col":"#fde047","hue":40,"pt":"⭐","g":"cos","p0":3000},{"id":"p_star_spec","ic":"👓","n":"แว่นสายเท่ดาวเด่น","p":1260,"s":"face","pr":1,"rar":1,"fx":"star","col":"#fde047","hue":40,"pt":"⭐","g":"cos","p0":630},{"id":"p_star_goggle","ic":"🥽","n":"แว่นนักบินเก๋าดาวเด่น","p":2000,"s":"face","pr":1,"rar":2,"fx":"star","col":"#fde047","hue":40,"pt":"⭐","g":"cos","p0":1000},{"id":"p_star_mask","ic":"🎭","n":"หน้ากากลับๆดาวเด่น","p":3000,"s":"face","pr":1,"rar":3,"fx":"star","col":"#fde047","hue":40,"pt":"⭐","g":"cos","p0":1500},{"id":"p_star_armor","ic":"🛡️","n":"เกราะสายโหดดาวเด่น","p":3760,"s":"body","pr":1,"rar":3,"fx":"star","col":"#fde047","hue":40,"pt":"⭐","g":"cos","p0":1880},{"id":"p_star_gem","ic":"💎","n":"สร้อยหรูเว่อร์ดาวเด่น","p":1760,"s":"body","pr":1,"rar":2,"fx":"star","col":"#fde047","hue":40,"pt":"⭐","g":"cos","p0":880},{"id":"p_star_wing","ic":"🪽","n":"ปีกตะกายฟ้าดาวเด่น","p":7500,"s":"back","big":1,"pr":1,"rar":4,"fx":"star","col":"#fde047","hue":40,"pt":"⭐","g":"cos","p0":3750},{"id":"p_star_cloak","ic":"🌌","n":"ผ้าคลุมเท่เกินดาวเด่น","p":4500,"s":"back","big":1,"pr":1,"rar":3,"fx":"star","col":"#fde047","hue":40,"pt":"⭐","g":"cos","p0":2250},{"id":"p_sakura_crown","ic":"👑","n":"มงกุฎหัวโตซากุระฟรุ้ง","p":1800,"s":"head","pr":1,"rar":2,"fx":"sakura","col":"#f9a8d4","hue":300,"pt":"🌸","g":"cos","p0":900},{"id":"p_sakura_hat","ic":"🎩","n":"หมวกจอมขลังซากุระฟรุ้ง","p":1200,"s":"head","pr":1,"rar":1,"fx":"sakura","col":"#f9a8d4","hue":300,"pt":"🌸","g":"cos","p0":600},{"id":"p_sakura_halo","ic":"💫","n":"รัศมีนางฟ้าซากุระฟรุ้ง","p":4800,"s":"head","big":1,"pr":1,"rar":3,"fx":"sakura","col":"#f9a8d4","hue":300,"pt":"🌸","g":"cos","p0":2400},{"id":"p_sakura_spec","ic":"👓","n":"แว่นสายเท่ซากุระฟรุ้ง","p":1000,"s":"face","pr":1,"rar":1,"fx":"sakura","col":"#f9a8d4","hue":300,"pt":"🌸","g":"cos","p0":500},{"id":"p_sakura_goggle","ic":"🥽","n":"แว่นนักบินเก๋าซากุระฟรุ้ง","p":1600,"s":"face","pr":1,"rar":2,"fx":"sakura","col":"#f9a8d4","hue":300,"pt":"🌸","g":"cos","p0":800},{"id":"p_sakura_mask","ic":"🎭","n":"หน้ากากลับๆซากุระฟรุ้ง","p":2400,"s":"face","pr":1,"rar":2,"fx":"sakura","col":"#f9a8d4","hue":300,"pt":"🌸","g":"cos","p0":1200},{"id":"p_sakura_armor","ic":"🛡️","n":"เกราะสายโหดซากุระฟรุ้ง","p":3000,"s":"body","pr":1,"rar":3,"fx":"sakura","col":"#f9a8d4","hue":300,"pt":"🌸","g":"cos","p0":1500},{"id":"p_sakura_gem","ic":"💎","n":"สร้อยหรูเว่อร์ซากุระฟรุ้ง","p":1400,"s":"body","pr":1,"rar":2,"fx":"sakura","col":"#f9a8d4","hue":300,"pt":"🌸","g":"cos","p0":700},{"id":"p_sakura_wing","ic":"🪽","n":"ปีกตะกายฟ้าซากุระฟรุ้ง","p":6000,"s":"back","big":1,"pr":1,"rar":4,"fx":"sakura","col":"#f9a8d4","hue":300,"pt":"🌸","g":"cos","p0":3000},{"id":"p_sakura_cloak","ic":"🌌","n":"ผ้าคลุมเท่เกินซากุระฟรุ้ง","p":3600,"s":"back","big":1,"pr":1,"rar":3,"fx":"sakura","col":"#f9a8d4","hue":300,"pt":"🌸","g":"cos","p0":1800},{"id":"p_thunder_crown","ic":"👑","n":"มงกุฎหัวโตฟ้าผ่าเปรี้ยง","p":2340,"s":"head","pr":1,"rar":2,"fx":"thunder","col":"#a78bfa","hue":230,"pt":"⚡","g":"cos","p0":1170},{"id":"p_thunder_hat","ic":"🎩","n":"หมวกจอมขลังฟ้าผ่าเปรี้ยง","p":1560,"s":"head","pr":1,"rar":2,"fx":"thunder","col":"#a78bfa","hue":230,"pt":"⚡","g":"cos","p0":780},{"id":"p_thunder_halo","ic":"💫","n":"รัศมีนางฟ้าฟ้าผ่าเปรี้ยง","p":6240,"s":"head","big":1,"pr":1,"rar":4,"fx":"thunder","col":"#a78bfa","hue":230,"pt":"⚡","g":"cos","p0":3120},{"id":"p_thunder_spec","ic":"👓","n":"แว่นสายเท่ฟ้าผ่าเปรี้ยง","p":1300,"s":"face","pr":1,"rar":1,"fx":"thunder","col":"#a78bfa","hue":230,"pt":"⚡","g":"cos","p0":650},{"id":"p_thunder_goggle","ic":"🥽","n":"แว่นนักบินเก๋าฟ้าผ่าเปรี้ยง","p":2080,"s":"face","pr":1,"rar":2,"fx":"thunder","col":"#a78bfa","hue":230,"pt":"⚡","g":"cos","p0":1040},{"id":"p_thunder_mask","ic":"🎭","n":"หน้ากากลับๆฟ้าผ่าเปรี้ยง","p":3120,"s":"face","pr":1,"rar":3,"fx":"thunder","col":"#a78bfa","hue":230,"pt":"⚡","g":"cos","p0":1560},{"id":"p_thunder_armor","ic":"🛡️","n":"เกราะสายโหดฟ้าผ่าเปรี้ยง","p":3900,"s":"body","pr":1,"rar":3,"fx":"thunder","col":"#a78bfa","hue":230,"pt":"⚡","g":"cos","p0":1950},{"id":"p_thunder_gem","ic":"💎","n":"สร้อยหรูเว่อร์ฟ้าผ่าเปรี้ยง","p":1820,"s":"body","pr":1,"rar":2,"fx":"thunder","col":"#a78bfa","hue":230,"pt":"⚡","g":"cos","p0":910},{"id":"p_thunder_wing","ic":"🪽","n":"ปีกตะกายฟ้าฟ้าผ่าเปรี้ยง","p":7800,"s":"back","big":1,"pr":1,"rar":4,"fx":"thunder","col":"#a78bfa","hue":230,"pt":"⚡","g":"cos","p0":3900},{"id":"p_thunder_cloak","ic":"🌌","n":"ผ้าคลุมเท่เกินฟ้าผ่าเปรี้ยง","p":4680,"s":"back","big":1,"pr":1,"rar":3,"fx":"thunder","col":"#a78bfa","hue":230,"pt":"⚡","g":"cos","p0":2340},{"id":"p_gold_crown","ic":"👑","n":"มงกุฎหัวโตทองเปย์หนัก","p":2700,"s":"head","pr":1,"rar":2,"fx":"gold","col":"#fbbf24","hue":20,"pt":"✨","g":"cos","p0":1350},{"id":"p_gold_hat","ic":"🎩","n":"หมวกจอมขลังทองเปย์หนัก","p":1800,"s":"head","pr":1,"rar":2,"fx":"gold","col":"#fbbf24","hue":20,"pt":"✨","g":"cos","p0":900},{"id":"p_gold_halo","ic":"💫","n":"รัศมีนางฟ้าทองเปย์หนัก","p":7200,"s":"head","big":1,"pr":1,"rar":4,"fx":"gold","col":"#fbbf24","hue":20,"pt":"✨","g":"cos","p0":3600},{"id":"p_gold_spec","ic":"👓","n":"แว่นสายเท่ทองเปย์หนัก","p":1500,"s":"face","pr":1,"rar":2,"fx":"gold","col":"#fbbf24","hue":20,"pt":"✨","g":"cos","p0":750},{"id":"p_gold_goggle","ic":"🥽","n":"แว่นนักบินเก๋าทองเปย์หนัก","p":2400,"s":"face","pr":1,"rar":2,"fx":"gold","col":"#fbbf24","hue":20,"pt":"✨","g":"cos","p0":1200},{"id":"p_gold_mask","ic":"🎭","n":"หน้ากากลับๆทองเปย์หนัก","p":3600,"s":"face","pr":1,"rar":3,"fx":"gold","col":"#fbbf24","hue":20,"pt":"✨","g":"cos","p0":1800},{"id":"p_gold_armor","ic":"🛡️","n":"เกราะสายโหดทองเปย์หนัก","p":4500,"s":"body","pr":1,"rar":3,"fx":"gold","col":"#fbbf24","hue":20,"pt":"✨","g":"cos","p0":2250},{"id":"p_gold_gem","ic":"💎","n":"สร้อยหรูเว่อร์ทองเปย์หนัก","p":2100,"s":"body","pr":1,"rar":2,"fx":"gold","col":"#fbbf24","hue":20,"pt":"✨","g":"cos","p0":1050},{"id":"p_gold_wing","ic":"🪽","n":"ปีกตะกายฟ้าทองเปย์หนัก","p":9000,"s":"back","big":1,"pr":1,"rar":4,"fx":"gold","col":"#fbbf24","hue":20,"pt":"✨","g":"cos","p0":4500},{"id":"p_gold_cloak","ic":"🌌","n":"ผ้าคลุมเท่เกินทองเปย์หนัก","p":5400,"s":"back","big":1,"pr":1,"rar":3,"fx":"gold","col":"#fbbf24","hue":20,"pt":"✨","g":"cos","p0":2700},{"id":"p_void_crown","ic":"👑","n":"มงกุฎหัวโตเงามืดดราม่า","p":2520,"s":"head","pr":1,"rar":2,"fx":"void","col":"#8b5cf6","hue":250,"pt":"🌑","g":"cos","p0":1260},{"id":"p_void_hat","ic":"🎩","n":"หมวกจอมขลังเงามืดดราม่า","p":1680,"s":"head","pr":1,"rar":2,"fx":"void","col":"#8b5cf6","hue":250,"pt":"🌑","g":"cos","p0":840},{"id":"p_void_halo","ic":"💫","n":"รัศมีนางฟ้าเงามืดดราม่า","p":6720,"s":"head","big":1,"pr":1,"rar":4,"fx":"void","col":"#8b5cf6","hue":250,"pt":"🌑","g":"cos","p0":3360},{"id":"p_void_spec","ic":"👓","n":"แว่นสายเท่เงามืดดราม่า","p":1400,"s":"face","pr":1,"rar":2,"fx":"void","col":"#8b5cf6","hue":250,"pt":"🌑","g":"cos","p0":700},{"id":"p_void_goggle","ic":"🥽","n":"แว่นนักบินเก๋าเงามืดดราม่า","p":2240,"s":"face","pr":1,"rar":2,"fx":"void","col":"#8b5cf6","hue":250,"pt":"🌑","g":"cos","p0":1120},{"id":"p_void_mask","ic":"🎭","n":"หน้ากากลับๆเงามืดดราม่า","p":3360,"s":"face","pr":1,"rar":3,"fx":"void","col":"#8b5cf6","hue":250,"pt":"🌑","g":"cos","p0":1680},{"id":"p_void_armor","ic":"🛡️","n":"เกราะสายโหดเงามืดดราม่า","p":4200,"s":"body","pr":1,"rar":3,"fx":"void","col":"#8b5cf6","hue":250,"pt":"🌑","g":"cos","p0":2100},{"id":"p_void_gem","ic":"💎","n":"สร้อยหรูเว่อร์เงามืดดราม่า","p":1960,"s":"body","pr":1,"rar":2,"fx":"void","col":"#8b5cf6","hue":250,"pt":"🌑","g":"cos","p0":980},{"id":"p_void_wing","ic":"🪽","n":"ปีกตะกายฟ้าเงามืดดราม่า","p":8400,"s":"back","big":1,"pr":1,"rar":4,"fx":"void","col":"#8b5cf6","hue":250,"pt":"🌑","g":"cos","p0":4200},{"id":"p_void_cloak","ic":"🌌","n":"ผ้าคลุมเท่เกินเงามืดดราม่า","p":5040,"s":"back","big":1,"pr":1,"rar":3,"fx":"void","col":"#8b5cf6","hue":250,"pt":"🌑","g":"cos","p0":2520},{"id":"p_rainbow_crown","ic":"👑","n":"มงกุฎหัวโตรุ้งเกินเบอร์","p":2880,"s":"head","pr":1,"rar":2,"fx":"rainbow","col":"#f472b6","hue":0,"pt":"🌈","g":"cos","p0":1440},{"id":"p_rainbow_hat","ic":"🎩","n":"หมวกจอมขลังรุ้งเกินเบอร์","p":1920,"s":"head","pr":1,"rar":2,"fx":"rainbow","col":"#f472b6","hue":0,"pt":"🌈","g":"cos","p0":960},{"id":"p_rainbow_halo","ic":"💫","n":"รัศมีนางฟ้ารุ้งเกินเบอร์","p":7680,"s":"head","big":1,"pr":1,"rar":4,"fx":"rainbow","col":"#f472b6","hue":0,"pt":"🌈","g":"cos","p0":3840},{"id":"p_rainbow_spec","ic":"👓","n":"แว่นสายเท่รุ้งเกินเบอร์","p":1600,"s":"face","pr":1,"rar":2,"fx":"rainbow","col":"#f472b6","hue":0,"pt":"🌈","g":"cos","p0":800},{"id":"p_rainbow_goggle","ic":"🥽","n":"แว่นนักบินเก๋ารุ้งเกินเบอร์","p":2560,"s":"face","pr":1,"rar":2,"fx":"rainbow","col":"#f472b6","hue":0,"pt":"🌈","g":"cos","p0":1280},{"id":"p_rainbow_mask","ic":"🎭","n":"หน้ากากลับๆรุ้งเกินเบอร์","p":3840,"s":"face","pr":1,"rar":3,"fx":"rainbow","col":"#f472b6","hue":0,"pt":"🌈","g":"cos","p0":1920},{"id":"p_rainbow_armor","ic":"🛡️","n":"เกราะสายโหดรุ้งเกินเบอร์","p":4800,"s":"body","pr":1,"rar":3,"fx":"rainbow","col":"#f472b6","hue":0,"pt":"🌈","g":"cos","p0":2400},{"id":"p_rainbow_gem","ic":"💎","n":"สร้อยหรูเว่อร์รุ้งเกินเบอร์","p":2240,"s":"body","pr":1,"rar":2,"fx":"rainbow","col":"#f472b6","hue":0,"pt":"🌈","g":"cos","p0":1120},{"id":"p_rainbow_wing","ic":"🪽","n":"ปีกตะกายฟ้ารุ้งเกินเบอร์","p":9600,"s":"back","big":1,"pr":1,"rar":4,"fx":"rainbow","col":"#f472b6","hue":0,"pt":"🌈","g":"cos","p0":4800},{"id":"p_rainbow_cloak","ic":"🌌","n":"ผ้าคลุมเท่เกินรุ้งเกินเบอร์","p":5760,"s":"back","big":1,"pr":1,"rar":3,"fx":"rainbow","col":"#f472b6","hue":0,"pt":"🌈","g":"cos","p0":2880},{"id":"p_forest_crown","ic":"👑","n":"มงกุฎหัวโตป่าเขียวจี๊ด","p":1800,"s":"head","pr":1,"rar":2,"fx":"forest","col":"#4ade80","hue":90,"pt":"🍃","g":"cos","p0":900},{"id":"p_forest_hat","ic":"🎩","n":"หมวกจอมขลังป่าเขียวจี๊ด","p":1200,"s":"head","pr":1,"rar":1,"fx":"forest","col":"#4ade80","hue":90,"pt":"🍃","g":"cos","p0":600},{"id":"p_forest_halo","ic":"💫","n":"รัศมีนางฟ้าป่าเขียวจี๊ด","p":4800,"s":"head","big":1,"pr":1,"rar":3,"fx":"forest","col":"#4ade80","hue":90,"pt":"🍃","g":"cos","p0":2400},{"id":"p_forest_spec","ic":"👓","n":"แว่นสายเท่ป่าเขียวจี๊ด","p":1000,"s":"face","pr":1,"rar":1,"fx":"forest","col":"#4ade80","hue":90,"pt":"🍃","g":"cos","p0":500},{"id":"p_forest_goggle","ic":"🥽","n":"แว่นนักบินเก๋าป่าเขียวจี๊ด","p":1600,"s":"face","pr":1,"rar":2,"fx":"forest","col":"#4ade80","hue":90,"pt":"🍃","g":"cos","p0":800},{"id":"p_forest_mask","ic":"🎭","n":"หน้ากากลับๆป่าเขียวจี๊ด","p":2400,"s":"face","pr":1,"rar":2,"fx":"forest","col":"#4ade80","hue":90,"pt":"🍃","g":"cos","p0":1200},{"id":"p_forest_armor","ic":"🛡️","n":"เกราะสายโหดป่าเขียวจี๊ด","p":3000,"s":"body","pr":1,"rar":3,"fx":"forest","col":"#4ade80","hue":90,"pt":"🍃","g":"cos","p0":1500},{"id":"p_forest_gem","ic":"💎","n":"สร้อยหรูเว่อร์ป่าเขียวจี๊ด","p":1400,"s":"body","pr":1,"rar":2,"fx":"forest","col":"#4ade80","hue":90,"pt":"🍃","g":"cos","p0":700},{"id":"p_forest_wing","ic":"🪽","n":"ปีกตะกายฟ้าป่าเขียวจี๊ด","p":6000,"s":"back","big":1,"pr":1,"rar":4,"fx":"forest","col":"#4ade80","hue":90,"pt":"🍃","g":"cos","p0":3000},{"id":"p_forest_cloak","ic":"🌌","n":"ผ้าคลุมเท่เกินป่าเขียวจี๊ด","p":3600,"s":"back","big":1,"pr":1,"rar":3,"fx":"forest","col":"#4ade80","hue":90,"pt":"🍃","g":"cos","p0":1800},{"id":"p_moon_crown","ic":"👑","n":"มงกุฎหัวโตจันทร์เคลิ้ม","p":2080,"s":"head","pr":1,"rar":2,"fx":"moon","col":"#c7d2fe","hue":200,"pt":"🌙","g":"cos","p0":1040},{"id":"p_moon_hat","ic":"🎩","n":"หมวกจอมขลังจันทร์เคลิ้ม","p":1380,"s":"head","pr":1,"rar":1,"fx":"moon","col":"#c7d2fe","hue":200,"pt":"🌙","g":"cos","p0":690},{"id":"p_moon_halo","ic":"💫","n":"รัศมีนางฟ้าจันทร์เคลิ้ม","p":5520,"s":"head","big":1,"pr":1,"rar":3,"fx":"moon","col":"#c7d2fe","hue":200,"pt":"🌙","g":"cos","p0":2760},{"id":"p_moon_spec","ic":"👓","n":"แว่นสายเท่จันทร์เคลิ้ม","p":1160,"s":"face","pr":1,"rar":1,"fx":"moon","col":"#c7d2fe","hue":200,"pt":"🌙","g":"cos","p0":580},{"id":"p_moon_goggle","ic":"🥽","n":"แว่นนักบินเก๋าจันทร์เคลิ้ม","p":1840,"s":"face","pr":1,"rar":2,"fx":"moon","col":"#c7d2fe","hue":200,"pt":"🌙","g":"cos","p0":920},{"id":"p_moon_mask","ic":"🎭","n":"หน้ากากลับๆจันทร์เคลิ้ม","p":2760,"s":"face","pr":1,"rar":2,"fx":"moon","col":"#c7d2fe","hue":200,"pt":"🌙","g":"cos","p0":1380},{"id":"p_moon_armor","ic":"🛡️","n":"เกราะสายโหดจันทร์เคลิ้ม","p":3440,"s":"body","pr":1,"rar":3,"fx":"moon","col":"#c7d2fe","hue":200,"pt":"🌙","g":"cos","p0":1720},{"id":"p_moon_gem","ic":"💎","n":"สร้อยหรูเว่อร์จันทร์เคลิ้ม","p":1600,"s":"body","pr":1,"rar":2,"fx":"moon","col":"#c7d2fe","hue":200,"pt":"🌙","g":"cos","p0":800},{"id":"p_moon_wing","ic":"🪽","n":"ปีกตะกายฟ้าจันทร์เคลิ้ม","p":6900,"s":"back","big":1,"pr":1,"rar":4,"fx":"moon","col":"#c7d2fe","hue":200,"pt":"🌙","g":"cos","p0":3450},{"id":"p_moon_cloak","ic":"🌌","n":"ผ้าคลุมเท่เกินจันทร์เคลิ้ม","p":4140,"s":"back","big":1,"pr":1,"rar":3,"fx":"moon","col":"#c7d2fe","hue":200,"pt":"🌙","g":"cos","p0":2070}],"deco":[{"id":"d_bench","ic":"🛋️","n":"โซฟานอนตัวจิ๋ว","p":225,"g":"deco","p0":90},{"id":"d_book","ic":"📚","n":"กองนิทานอ่านไม่จบ","p":140,"g":"deco","p0":55},{"id":"d_moon","ic":"🌙","n":"โคมจันทร์ไฟนุ่ม","p":350,"g":"deco","p0":140},{"id":"d_plant","ic":"🪴","n":"กระถางต้นไม้(ยังไม่ตาย)","p":75,"g":"deco","p0":30},{"id":"d_candle","ic":"🕯️","n":"เทียนหอมกลิ่นความหวัง","p":100,"g":"deco","p0":40},{"id":"d_balloon","ic":"🎈","n":"ลูกโป่งลอยเดี๋ยวแตก","p":115,"g":"deco","p0":45},{"id":"d_chair","ic":"🪑","n":"เก้าอี้ไม้ไว้นั่งดราม่า","p":150,"g":"deco","p0":60},{"id":"d_rainbow","ic":"🌈","n":"สายรุ้งสุดฟรุ้งฟริ้ง","p":300,"g":"deco","p0":120},{"id":"d_fountain","ic":"⛲","n":"น้ำพุขอพร","p":450,"g":"deco","p0":180},{"id":"d_tent","ic":"⛺","n":"เต็นท์ปิกนิกกินจนอืด","p":375,"g":"deco","p0":150},{"id":"d_lamp","ic":"🏮","n":"โคมไฟอ่านดึก","p":200,"g":"deco","p0":80},{"id":"d_star","ic":"🌟","n":"ดาวประดับเด่นเกิน","p":250,"g":"deco","p0":100},{"id":"nd01","ic":"📺","n":"ทีวีจอแก้วดูซีรีส์ไม่ยอมนอน","p":300,"g":"deco","p0":120},{"id":"nd02","ic":"🎮","n":"จอยเกมกดค้างไม่ยอมเลิก","p":375,"g":"deco","p0":150},{"id":"nd03","ic":"🛏️","n":"เตียงที่ไม่อยากลุก","p":350,"g":"deco","p0":140},{"id":"nd04","ic":"🧋","n":"ชาไข่มุกแก้วที่สามของวัน","p":100,"g":"deco","p0":40},{"id":"nd05","ic":"🍕","n":"กล่องพิซซ่าเปล่าน่าเศร้า","p":75,"g":"deco","p0":30},{"id":"nd06","ic":"🪞","n":"กระจกส่องแล้วปังทุกครั้ง","p":225,"g":"deco","p0":90},{"id":"nd07","ic":"🎄","n":"ต้นคริสต์มาสไม่ยอมเก็บ","p":400,"g":"deco","p0":160},{"id":"nd08","ic":"🗿","n":"หินโมอายหน้านิ่งตลอด","p":500,"g":"deco","p0":200},{"id":"nd09","ic":"🐻‍❄️","n":"ตุ๊กตาหมีขาวฟังทุกเรื่อง","p":200,"g":"deco","p0":80},{"id":"nd10","ic":"💰","n":"กองเหรียญ RW ไว้อวด","p":625,"g":"deco","p0":250},{"id":"nd11","ic":"📦","n":"กล่องพัสดุสั่งแล้วลืม","p":125,"g":"deco","p0":50},{"id":"nd12","ic":"💺","n":"เก้าอี้เกมมิ่งไฟวิบวับ","p":550,"g":"deco","p0":220},{"id":"nd13","ic":"🎤","n":"ไมค์คาราโอเกะเสียงหลง","p":275,"g":"deco","p0":110},{"id":"nd14","ic":"🖼️","n":"รูปตัวเองติดผนังหลงตัวเอง","p":250,"g":"deco","p0":100},{"id":"nd15","ic":"🌵","n":"กระบองเพชรรดน้ำทีเดียวพอ","p":115,"g":"deco","p0":45},{"id":"nd16","ic":"🐠","n":"ตู้ปลาทองความจำสั้น","p":325,"g":"deco","p0":130},{"id":"nd17","ic":"🧯","n":"ถังดับเพลิงไว้ดับดราม่า","p":175,"g":"deco","p0":70},{"id":"nd18","ic":"📕","n":"หนังสือฮาวทูรวยอ่านไม่จบ","p":150,"g":"deco","p0":60},{"id":"nd19","ic":"🛸","n":"ยูเอฟโอจอดหน้าบ้าน","p":700,"g":"deco","p0":280},{"id":"nd20","ic":"🎆","n":"พลุจุดกลางห้องนอน","p":475,"g":"deco","p0":190}],"box":[{"id":"b_1","ic":"📦","n":"กล่องเก็บของมือใหม่","pg":1,"disc":1,"p":120,"d":"ขยายช่องเก็บของ +1 หน้า","g":"box","p0":60},{"id":"b_3","ic":"🎁","n":"กล่องใหญ่จุใจ 3 หน้า","pg":3,"disc":0.85,"p":640,"d":"ขยายช่องเก็บของ +3 หน้า (ลด 15%)","g":"box","p0":320},{"id":"b_5","ic":"🧰","n":"หีบสมบัติ 5 หน้า รวยกระจาย","pg":5,"disc":0.75,"p":1720,"d":"ขยายช่องเก็บของ +5 หน้า (ลด 25%)","g":"box","p0":860}],"tool":[{"id":"i_rename","ic":"🏷️","n":"บัตรเปลี่ยนชื่อ(เชยแล้ว)","p":300,"d":"เปลี่ยนชื่อน้องได้ 1 ครั้ง (ใช้ตอนกด ✏️)","g":"tool","p0":150}],"chr":[{"id":"k_ghost","ic":"👻","n":"ผีน้อยเทียนไข","p":0,"hue":0,"g":"chr"},{"id":"k_pink","ic":"🌸","n":"ผีชมพูหวานแหวว","p":0,"hue":130,"g":"chr"},{"id":"k_mint","ic":"🍃","n":"ผีมิ้นต์ซ่า","p":0,"hue":-70,"g":"chr"},{"id":"k_sun","ic":"🌞","n":"ผีตะวันแสบตา","p":0,"hue":190,"g":"chr"},{"id":"k_night","ic":"🌙","n":"ผีกลางคืนไม่นอน","p":0,"hue":40,"br":0.85,"g":"chr"},{"id":"k_lava","ic":"🔥","n":"ผีลาวาร้อนใจ","p":300,"hue":160,"sat":1.4,"g":"chr","p0":150},{"id":"s_slime","ic":"🟢","n":"สไลม์เมือกเด้งดึ๋ง","hue":-75,"sat":1.1,"br":1,"col":"#86efac","p":0,"sp":1,"rar":0,"diff":1,"st":{"atk":0,"def":2,"cha":1,"luk":1},"story":"เกิดจากหยดน้ำฝนดาวตกที่ตกลงบนทุ่งหญ้าต่างโลก จึงตัวนิ่มและเรืองแสงเวลาดีใจ","skill":"ยืดตัวหลบการโจมตีได้ (ป้องกันสูง)","tip":"เลี้ยงง่ายมาก กินอะไรก็ได้ ไม่งอแงนาน","d":"🛡️+2 💖+1 🍀+1 • ★","g":"chr"},{"id":"s_moonbun","ic":"🐰","n":"กระต่ายตำข้าวไม่พัก","hue":70,"sat":0.9,"br":1.05,"col":"#e9d5ff","p":0,"sp":1,"rar":0,"diff":1,"st":{"atk":0,"def":1,"cha":2,"luk":1},"story":"กระต่ายที่ตำข้าวบนดวงจันทร์ ตกลงมาที่โลกในคืนจันทร์เต็มดวง ชอบแครอทเงินและคนใจดี","skill":"เสน่ห์สูง ทำให้ใครก็เอ็นดู","tip":"เลี้ยงง่าย แต่ขี้เหงา ต้องคุยบ่อยๆ","d":"🛡️+1 💖+2 🍀+1 • ★","g":"chr"},{"id":"s_hamster","ic":"🐹","n":"แฮมสเตอร์แก้มปริ","hue":-162,"sat":1,"br":1.1,"col":"#fcd9a8","p":0,"sp":1,"rar":0,"diff":1,"st":{"atk":1,"def":0,"cha":1,"luk":2},"story":"นักสะสมเมล็ดพืชจากหุบเขาถุงลม ยัดแก้มเก็บของล้ำค่าไว้ ไม่มีใครรู้ว่ามีกี่ชิ้น","skill":"โชคดีเจอของตกพื้นบ่อย","tip":"เลี้ยงง่าย ชอบของขบเคี้ยวและของเล่นเล็กๆ","d":"⚔️+1 💖+1 🍀+2 • ★","g":"chr"},{"id":"s_owl","ic":"🦉","n":"นกฮูกนอนดึกประจำ","hue":-172,"sat":0.8,"br":0.95,"col":"#a16207","p":800,"sp":1,"rar":1,"diff":2,"st":{"atk":1,"def":1,"cha":1,"luk":1},"story":"เฝ้าหอสมุดใต้ดวงดาวของโลกต่างมิติ เห็นทุกอย่างในความมืดและจำได้ทุกเรื่องที่เจ้าของเล่า","skill":"ความจำเยี่ยม จำของโปรดเร็ว","tip":"ตื่นกลางคืน ง่วงตอนเช้า ให้อาหารตรงเวลา","d":"⚔️+1 🛡️+1 💖+1 🍀+1 • ★★","g":"chr","p0":400},{"id":"s_wolf","ic":"🐺","n":"หมาป่าหอนใส่ดวงจันทร์","hue":15,"sat":0.35,"br":1,"col":"#94a3b8","p":1200,"sp":1,"rar":1,"diff":3,"st":{"atk":2,"def":1,"cha":0,"luk":1},"story":"หมาป่าผู้พิทักษ์ป่าหมอก หอนปลุกดวงจันทร์ และไม่ทิ้งฝูงไม่ว่าเกิดอะไรขึ้น","skill":"โจมตีรุนแรง ปกป้องเจ้าของ","tip":"ต้องเล่นด้วยบ่อย ไม่งั้นจะงอแงและหอน","d":"⚔️+2 🛡️+1 🍀+1 • ★★★","g":"chr","p0":600},{"id":"s_fox9","ic":"🦊","n":"จิ้งจอกเก้าหางตัวแสบ","hue":-175,"sat":1.3,"br":1.05,"col":"#fb923c","p":1800,"sp":1,"rar":2,"diff":4,"st":{"atk":1,"def":0,"cha":3,"luk":0},"story":"จิ้งจอกจากภูเขาแห่งวิญญาณ มีหางเก้าเส้นตามตำนาน ชอบหลอกเล่นแต่ไม่เคยทำร้ายใคร","skill":"เสน่ห์สุดยอด แซวเก่งมาก","tip":"ขี้เล่นและซนบ่อย ต้องมีขนมปลอบติดตัว","d":"⚔️+1 💖+3 • ★★★★","g":"chr","p0":900},{"id":"s_raccoon","ic":"🦝","n":"แร็กคูนมือไว","hue":-200,"sat":0.12,"br":0.9,"col":"#6b7280","p":700,"sp":1,"rar":1,"diff":3,"st":{"atk":1,"def":0,"cha":1,"luk":2},"story":"ขโมยของเงาในตลาดมืดต่างโลก แต่ขโมยเฉพาะของที่คนอื่นลืมไว้ แล้วเอามาคืนเป็นของขวัญ","skill":"โชคดีเรื่องไอเท็มและของตกพื้น","tip":"ซนมาก ชอบรื้อกระเป๋า ล้างมือให้สะอาด","d":"⚔️+1 💖+1 🍀+2 • ★★★","g":"chr","p0":350},{"id":"s_fennec","ic":"🐕","n":"เฟนเน็กหูใหญ่ฟังหมด","hue":-160,"sat":0.9,"br":1.1,"col":"#fcd34d","p":900,"sp":1,"rar":1,"diff":2,"st":{"atk":0,"def":0,"cha":2,"luk":2},"story":"จิ้งจอกหูใหญ่แห่งทะเลทรายดาว ฟังเสียงหัวใจของเจ้าของได้จากไกลหลายไมล์","skill":"ได้ยินอารมณ์เจ้าของ ปลอบเก่ง","tip":"กลัวร้อนมาก ให้กินของเย็นๆ บ่อยๆ","d":"💖+2 🍀+2 • ★★","g":"chr","p0":450},{"id":"s_husky","ic":"🐶","n":"ฮัสกี้ดื้อสุดแรง","hue":-5,"sat":0.45,"br":1.05,"col":"#cbd5e1","p":1000,"sp":1,"rar":1,"diff":3,"st":{"atk":2,"def":1,"cha":0,"luk":1},"story":"วิ่งลากเลื่อนข้ามพายุหิมะต่างโลกมาแล้วนับพันไมล์ มีพลังมหาศาลและเสียงหอนสุดเท่","skill":"พลังงานล้น วิ่งเล่นได้ไม่เหนื่อย","tip":"ต้องเล่นด้วยทุกวัน ไม่งั้นจะซนหนัก","d":"⚔️+2 🛡️+1 🍀+1 • ★★★","g":"chr","p0":500},{"id":"s_parrot","ic":"🦜","n":"นกแก้วปากพล่อย","hue":155,"sat":1.3,"br":1.05,"col":"#ef4444","p":900,"sp":1,"rar":1,"diff":2,"st":{"atk":0,"def":0,"cha":3,"luk":1},"story":"จำเสียงทุกอย่างที่ได้ยิน แล้วพูดซ้ำตอนที่ไม่มีใครคาดคิด ขวัญใจงานเลี้ยงสวรรค์","skill":"ปากแซ่บ พูดจาสนุกที่สุด","tip":"ช่างพูด ต้องคุยด้วยเยอะ เบื่อง่าย","d":"💖+3 🍀+1 • ★★","g":"chr","p0":450},{"id":"s_mole","ic":"🐭","n":"ตัวตุ่นจมูกดาว","hue":-185,"sat":0.55,"br":0.8,"col":"#78350f","p":600,"sp":1,"rar":1,"diff":2,"st":{"atk":1,"def":2,"cha":0,"luk":1},"story":"ขุดอุโมงค์ใต้ดินต่างโลกเชื่อมทุกเมือง จมูกรูปดาวสัมผัสได้ทุกสิ่งแม้ไม่เห็น","skill":"ขุดหาไอเท็มใต้ดินได้","tip":"ชอบที่มืดและเงียบ แต่ไม่ชอบถูกปล่อยนาน","d":"⚔️+1 🛡️+2 🍀+1 • ★★","g":"chr","p0":300},{"id":"s_trex","ic":"🦖","n":"ทีเร็กซ์แขนสั้นใจใหญ่","hue":-80,"sat":1.1,"br":0.95,"col":"#22c55e","p":2400,"sp":1,"rar":2,"diff":4,"st":{"atk":3,"def":0,"cha":0,"luk":1},"story":"ลูกของราชาไดโนเสาร์ที่หลุดข้ามมิติ แขนสั้นแต่คำรามเสียงดังสะเทือนปราสาท","skill":"โจมตีหนักที่สุดในสาย","tip":"กินจุมาก หิวง่าย ต้องมีอาหารสำรอง","d":"⚔️+3 🍀+1 • ★★★★","g":"chr","p0":1200},{"id":"s_tricera","ic":"🦕","n":"ไทรเซอร์ชนแล้วเจ็บ","hue":-165,"sat":0.8,"br":1,"col":"#d97706","p":1600,"sp":1,"rar":2,"diff":3,"st":{"atk":1,"def":3,"cha":0,"luk":0},"story":"สามเขาของมันเคยปกป้องฝูงจากพายุเถ้าถ่าน ใจเย็นและแข็งแกร่งดั่งกำแพง","skill":"ป้องกันสูง รับดาเมจได้เยอะ","tip":"ใจเย็น เลี้ยงง่ายปานกลาง","d":"⚔️+1 🛡️+3 • ★★★","g":"chr","p0":800},{"id":"s_anky","ic":"🐢","n":"แอนคี่เกราะหนามจิ้ม","hue":-125,"sat":0.9,"br":0.9,"col":"#65a30d","p":1400,"sp":1,"rar":2,"diff":3,"st":{"atk":1,"def":3,"cha":0,"luk":0},"story":"เกราะหนามเต็มหลัง ไม่มีใครกล้าแตะ แต่ถ้าถูกใจจะให้เจ้าของลูบได้คนเดียว","skill":"สะท้อนดาเมจกลับ","tip":"ขี้ระแวงช่วงแรก ต้องค่อยๆ สร้างความสนิท","d":"⚔️+1 🛡️+3 • ★★★","g":"chr","p0":700},{"id":"s_ptera","ic":"🦅","n":"เทอโรบินไปแล้วนะ","hue":130,"sat":1,"br":1.05,"col":"#f472b6","p":2000,"sp":1,"rar":2,"diff":4,"st":{"atk":2,"def":0,"cha":1,"luk":1},"story":"ร่อนข้ามเมฆสีม่วงของมิติที่สาม ส่งจดหมายให้เทพเจ้ามาแล้วนับไม่ถ้วน","skill":"เร็วมาก หลบการโจมตีได้","tip":"อยู่นิ่งไม่ได้ ต้องพาเล่นบ่อย","d":"⚔️+2 💖+1 🍀+1 • ★★★★","g":"chr","p0":1000},{"id":"s_stego","ic":"🦎","n":"สเตโกหลังแผ่นสะบัด","hue":-50,"sat":1,"br":0.95,"col":"#14b8a6","p":1400,"sp":1,"rar":2,"diff":2,"st":{"atk":1,"def":2,"cha":1,"luk":0},"story":"แผ่นบนหลังรับแสงดาวแล้วเรืองเป็นสีทอง ใช้เป็นเข็มทิศให้นักเดินทางหลงทาง","skill":"เรืองแสงปลอบใจยามค่ำ","tip":"เลี้ยงง่าย กินผักผลไม้ดี","d":"⚔️+1 🛡️+2 💖+1 • ★★","g":"chr","p0":700},{"id":"s_raptor","ic":"🐲","n":"ราปเตอร์ขี้หงุดหงิด","hue":-185,"sat":1.4,"br":1,"col":"#f97316","p":1800,"sp":1,"rar":2,"diff":4,"st":{"atk":3,"def":0,"cha":0,"luk":1},"story":"นักล่าความเร็วที่วิ่งเร็วกว่าฟ้าผ่า ฉลาดพอจะเปิดประตูกรงเองได้","skill":"โจมตีเร็ว หลายครั้ง","tip":"ฉลาดและซน ต้องมีของเล่นสมองให้เล่น","d":"⚔️+3 🍀+1 • ★★★★","g":"chr","p0":900},{"id":"s_icedrag","ic":"🐉","n":"มังกรน้อยหนาวใจ","hue":-10,"sat":1.2,"br":1.1,"col":"#7dd3fc","p":6000,"sp":1,"rar":4,"diff":5,"st":{"atk":2,"def":2,"cha":1,"luk":1},"story":"ฟักจากไข่น้ำแข็งที่ฝังใต้ธารน้ำแข็งนับพันปี หายใจออกเป็นหิมะแวววาว","skill":"พ่นหิมะเอฟเฟกต์สวย ทุกสถานะสูง","tip":"เลี้ยงยาก ไม่ชอบร้อน ต้องใส่ใจสม่ำเสมอ","d":"⚔️+2 🛡️+2 💖+1 🍀+1 • ★★★★★","g":"chr","p0":3000},{"id":"s_griffin","ic":"🦅","n":"กริฟฟินทองเท่เกิน","hue":-155,"sat":1.2,"br":1.1,"col":"#fbbf24","p":5000,"sp":1,"rar":3,"diff":4,"st":{"atk":2,"def":1,"cha":1,"luk":2},"story":"ครึ่งสิงโตครึ่งนกอินทรีย์ เฝ้าสมบัติของราชาต่างโลกบนยอดเขาลอยฟ้า","skill":"โชคและพลังโจมตีสมดุล","tip":"ภูมิใจในตัวเอง ชมบ่อยๆ จะรักมาก","d":"⚔️+2 🛡️+1 💖+1 🍀+2 • ★★★★","g":"chr","p0":2500},{"id":"s_unicorn","ic":"🦄","n":"ยูนิคอร์นหมอกเว่อร์","hue":115,"sat":0.7,"br":1.15,"col":"#f5d0fe","p":4000,"sp":1,"rar":3,"diff":4,"st":{"atk":0,"def":1,"cha":3,"luk":2},"story":"เกิดในสายหมอกยามรุ่งอรุณของป่าเวทมนตร์ เขาของมันเปลี่ยนความเศร้าเป็นประกายดาว","skill":"เสน่ห์และโชคสูง ปลอบใจเก่ง","tip":"ชอบความสะอาดและของหวาน ต้องปรนนิบัติดี","d":"🛡️+1 💖+3 🍀+2 • ★★★★","g":"chr","p0":2000},{"id":"s_shadowcat","ic":"🐱","n":"แมวเงาแอบดราม่า","hue":65,"sat":0.6,"br":0.8,"col":"#312e81","p":1000,"sp":1,"rar":1,"diff":3,"st":{"atk":2,"def":0,"cha":1,"luk":1},"story":"เดินผ่านเงาได้ทุกที่ ปรากฏตัวเฉพาะตอนที่เจ้าของเหงาที่สุด แล้วก็หายไปเงียบๆ","skill":"หลบหลีกเก่ง ปากแซ่บแบบเย็นชา","tip":"งอนง่ายและเอาแต่ใจ ต้องให้ขนมแมวเลีย","d":"⚔️+2 💖+1 🍀+1 • ★★★","g":"chr","p0":500},{"id":"s_bear","ic":"🐻","n":"หมีเห็ดง่วงง่าย","hue":-105,"sat":0.9,"br":0.95,"col":"#a16207","p":1300,"sp":1,"rar":1,"diff":2,"st":{"atk":1,"def":3,"cha":0,"luk":0},"story":"จำศีลในป่าเห็ดยักษ์ มีเห็ดงอกบนหัวทุกครั้งที่ฝันดี","skill":"ป้องกันสูง ฟื้นฟูสุขภาพเร็ว","tip":"ง่วงบ่อย ชอบนอนและกินน้ำผึ้ง","d":"⚔️+1 🛡️+3 • ★★","g":"chr","p0":650},{"id":"s_panda","ic":"🐼","n":"แพนด้าคริสตัลอ้วนแต่สวย","hue":-20,"sat":0.08,"br":1.15,"col":"#1f2937","p":1600,"sp":1,"rar":2,"diff":2,"st":{"atk":0,"def":2,"cha":3,"luk":0},"story":"กินไผ่คริสตัลที่เรืองแสงในภูเขาน้ำแข็ง ท่าทางเชื่องช้าแต่เสน่ห์ล้นเหลือ","skill":"เสน่ห์สูง ทำให้ศัตรูใจอ่อน","tip":"กินจุ เลี้ยงง่ายแต่ขี้เกียจ","d":"🛡️+2 💖+3 • ★★","g":"chr","p0":800},{"id":"s_sprout","ic":"🌱","n":"ต้นกล้าใจฟู","hue":-95,"sat":1.2,"br":1.1,"col":"#4ade80","p":600,"sp":1,"rar":1,"diff":1,"st":{"atk":0,"def":1,"cha":1,"luk":2},"story":"งอกจากเมล็ดของต้นไม้โลกแรก ยิ่งได้รับความรักยิ่งแตกใบใหม่ทุกวัน","skill":"ดีใจแล้วโชคดีขึ้น","tip":"เลี้ยงง่าย ชอบน้ำและแสงแดด (เล่นบ่อยๆ)","d":"🛡️+1 💖+1 🍀+2 • ★","g":"chr","p0":300},{"id":"s_phoenix","ic":"🔥","n":"ฟีนิกซ์เกิดใหม่รอบที่ 99","hue":-190,"sat":1.5,"br":1.15,"col":"#f97316","p":7000,"sp":1,"rar":4,"diff":5,"st":{"atk":3,"def":0,"cha":2,"luk":1},"story":"เกิดใหม่จากเถ้าถ่านดาวหางทุกพันปี ปีกร้อนแต่ไม่เคยทำร้ายเจ้าของ","skill":"พลังโจมตีและเสน่ห์ตำนาน","tip":"เลี้ยงยากที่สุด ไวต่ออารมณ์ ต้องดูแลใกล้ชิด","d":"⚔️+3 💖+2 🍀+1 • ★★★★★","g":"chr","p0":3500},{"id":"s_octo","ic":"🐙","n":"ปลาหมึกอวกาศชอบกอด","hue":85,"sat":1.2,"br":1,"col":"#818cf8","p":3000,"sp":1,"rar":3,"diff":3,"st":{"atk":1,"def":1,"cha":2,"luk":0},"story":"ลอยอยู่ในมหาสมุทรระหว่างดวงดาว หนวดแปดเส้นถือของขวัญจากทุกกาแล็กซี","skill":"หยิบของได้หลายชิ้น ไอเท็มเยอะ","tip":"ชอบน้ำและของแปลกๆ ขี้สงสัย","d":"⚔️+1 🛡️+1 💖+2 • ★★★","g":"chr","p0":1500},{"id":"s_golem","ic":"🪨","n":"โกเล็มหินแต่ใจนิ่ม","hue":-170,"sat":0.2,"br":0.8,"col":"#78716c","p":1800,"sp":1,"rar":2,"diff":2,"st":{"atk":1,"def":4,"cha":0,"luk":0},"story":"ก้อนหินที่ตื่นขึ้นมาเพราะมีคนคุยด้วยทุกวัน แข็งนอกแต่นุ่มข้างใน","skill":"ป้องกันสูงที่สุด","tip":"ช้าแต่ไม่เคยทิ้ง ต้องใช้เวลาสร้างความสนิท","d":"⚔️+1 🛡️+4 • ★★","g":"chr","p0":900},{"id":"s_moth","ic":"🦋","n":"ผีเสื้อราตรีฝุ่นเพ้อ","hue":55,"sat":1,"br":1,"col":"#c084fc","p":1200,"sp":1,"rar":1,"diff":3,"st":{"atk":0,"def":0,"cha":3,"luk":1},"story":"บินตามแสงจันทร์โรยฝุ่นดาวไว้ทุกที่ที่ผ่าน เกิดจากความฝันของดอกไม้ราตรี","skill":"ฝุ่นดาวเพิ่มโชคและเสน่ห์","tip":"ไวต่อแสง ชอบออกมาตอนกลางคืน","d":"💖+3 🍀+1 • ★★★","g":"chr","p0":600},{"id":"s_turtle","ic":"🐢","n":"เต่าคอสมิคช้าแต่ชัวร์","hue":-40,"sat":1.1,"br":0.95,"col":"#0d9488","p":2200,"sp":1,"rar":2,"diff":2,"st":{"atk":0,"def":3,"cha":0,"luk":1},"story":"แบกจักรวาลไว้บนกระดอง ช้ามากแต่รู้ทุกความลับของเวลา","skill":"อายุยืนที่สุด สถานะนิ่ง","tip":"เลี้ยงง่าย ช้า ใจเย็น ไม่ซน","d":"🛡️+3 🍀+1 • ★★","g":"chr","p0":1100},{"id":"s_alpaca","ic":"🦙","n":"อัลปาก้าปุยถุยน้ำลาย","hue":100,"sat":0.3,"br":1.2,"col":"#f8fafc","p":1400,"sp":1,"rar":2,"diff":2,"st":{"atk":0,"def":1,"cha":3,"luk":0},"story":"ขนปุยนุ่มเหมือนเมฆบนยอดเขาลอยฟ้า ชอบถ่มน้ำลายใส่คนไม่ดีเท่านั้น","skill":"ปากแซ่บเฉพาะคนที่ไม่ดี เสน่ห์สูง","tip":"ชอบความอบอุ่นและกอด ต้องเล่นด้วยบ่อย","d":"🛡️+1 💖+3 • ★★","g":"chr","p0":700}]},"SPR":["ฟรี","สามัญ","หายาก","มหากาพย์","ตำนาน"],"SPC":["#94a3b8","#86efac","#38bdf8","#a855f7","#f59e0b"],"PRAR":[null,["💠","หายาก","#38bdf8"],["💜","มหากาพย์","#a855f7"],["🌟","ตำนาน","#f59e0b"],["🔱","เทพนิยาย","#f43f5e"]]};/*CAT_END*/
const heatIn = (o) => { const k = String((o && o.k) || ''); if (!/^yuko\/[A-Za-z0-9_\/-]{4,136}$/.test(k)) return null; const b = Array.isArray(o.b) && o.b.length === 40 ? o.b.map(x => Math.max(0, Math.min(30, Math.round(Number(x) || 0)))) : null; return { k, b, f: b && o.f ? 1 : 0 }; };
const LIM = { heat: [90, 600], catalog: [20, 600], ai: [30, 600], img: [6, 600], preview: [30, 600], sign: [40, 600], chat: [60, 600], market: [30, 600], pid: [60, 600], purge: [6, 600], post: [60, 600] }; /* [ครั้ง, วินาที] ต่อผู้ใช้ต่อ op */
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
/* ===== v2.585 สำเนากลาง (Durable Object ห้อง 'copy' ใช้ร่วมกันทุกศูนย์ข้อมูล): เดิมอ่านฟีด/แชตโลกใหม่ทั้งชุดทุก 30–60 วิ ตลอดที่มีคนเปิดแอปแม้คนเดียว (~5,000 ครั้ง/ชม.)
   ตอนนี้ใครเขียนอะไร แอปแจ้ง op bump → อ่านเฉพาะเอกสารนั้น 1 ครั้งแล้วแก้ในสำเนา ทุกคนเห็นทันทีเท่าเดิม • อ่านทั้งชุดใหม่เฉพาะเมื่อครบ ttl กันพลาด ===== */
const FS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
const fsDoc = (x) => { const d = {}, f = x.fields || {}; for (const k in f) d[k] = fsVal(f[k]); return { id: x.name.split('/').pop(), d }; };
/* v2.633 รางวัลโลโก้ของเล่น: [น้ำหนัก, 'rw', จำนวน] หรือ [น้ำหนัก, 'item', [รหัสของ], ชื่อที่โชว์] • ฟรีวันละครั้ง เฉลี่ยราว 14 RW สูงสุด 300
   กิจกรรมในอนาคต: เติม TOY_EV = [{ from: 'YYYY-MM-DD', to: 'YYYY-MM-DD', n: 'ชื่อกิจกรรม', P: [...] }] (เวลาไทย) ช่วงนั้นใช้ตารางนี้แทนเอง */
const TOY = [[340, 'rw', 5], [230, 'rw', 10], [130, 'rw', 20], [50, 'rw', 40], [110, 'item', ['f_bread', 'f_fruit', 'f_rice', 'f_noodle', 'f_soup'], 'อาหารน้อง'], [90, 'item', ['y_candy', 'y_carrot', 'y_cookie', 'y_pudding', 'y_star'], 'ขนมน้อง'], [35, 'item', ['t_ball', 't_bell', 't_yarn', 't_bubble'], 'ของเล่นน้อง'], [12, 'rw', 100], [3, 'rw', 300]], TOY_EV = [];
const toyNow = (ms) => { const d = new Date(ms + 252e5).toISOString().slice(0, 10); return TOY_EV.find(e => d >= e.from && d <= e.to) || { P: TOY }; };
const room = (env, name, path, body) => env.ROOM.get(env.ROOM.idFromName(name)).fetch(new Request('https://room/' + path, { method: 'POST', headers: { 'x-op': path }, body: JSON.stringify(body) })).then(r => r.json());
async function fsRun(tok, sq) { const r = await fetch(FS + ':runQuery', { method: 'POST', headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ structuredQuery: sq }) }); if (!r.ok) throw new Error('fs ' + r.status); return (await r.json()).filter(x => x.document).map(x => fsDoc(x.document)); }
const wVal = (v) => 'arrayValue' in v ? ((v.arrayValue.values) || []).map(fsVal) : fsVal(v);
const passes = (d, W) => (W || []).every(w => { const x = d[w[0]], v = wVal(w[2]); return w[1] === 'IN' ? v.includes(x) : x === v; });
/* สตอรี่/โน้ตที่หมดเวลาแล้วไม่ต้องเก็บและไม่ต้องส่ง */
const alive = (x) => !(Number(x.d.expiresAt) > 0) || Number(x.d.expiresAt) > Date.now();
const whereOf = (W) => { const f = W.map(w => ({ fieldFilter: { field: { fieldPath: w[0] }, op: w[1], value: w[2] } })); return f.length > 1 ? { compositeFilter: { op: 'AND', filters: f } } : f[0]; };
/* spec: { c คอลเลกชัน, n จำนวน, w เงื่อนไข, desc, f ฟิลด์ที่ส่ง, ttl วิอ่านทั้งชุดใหม่, soft วิที่ใช้แคชใกล้ตัวได้ } */
async function shared(env, tok, k, q) {
  const ck = new Request('https://copy.cache/v3/' + k), c = caches.default, now = Date.now(); let cur = null, stale = false;
  try { const h = await c.match(ck); if (h) cur = await h.json(); } catch (e) {} if (cur && now - cur.got < q.soft * 1000) return { cur, stale: now - cur.full > q.ttl * 3000 };
  const near = async () => { cur.got = Date.now(); try { await c.put(ck, new Response(JSON.stringify(cur), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=604800' } })); } catch (e) {} };
  if (env.ROOM) { try { const g = await room(env, 'copy', 'get', { k }); if (g && g.docs && (!cur || g.full >= cur.full || g.at > cur.at)) cur = g; } catch (e) {} }
  if (cur && now - cur.full < q.ttl * 1000) { await near(); return { cur, stale: false }; }
  const g = await hit('full:' + k, 3, 30); let ok = false;
  if (g.ok || !cur) try {
    const sq = { from: [{ collectionId: q.c }], limit: q.n }; if (q.w) sq.where = whereOf(q.w); if (q.desc) sq.orderBy = [{ field: { fieldPath: 'ts' }, direction: 'DESCENDING' }]; if (q.f) sq.select = { fields: q.f.map(f => ({ fieldPath: f })) };
    const docs = (await fsRun(tok, sq)).filter(alive), same = cur && JSON.stringify(cur.docs) === JSON.stringify(docs); cur = { at: same ? cur.at : Date.now(), full: Date.now(), docs }; ok = true; await near(); await used(env, { ['~' + q.c]: Math.max(1, docs.length) });
    if (env.ROOM) try { await room(env, 'copy', 'put', { k, cur }); } catch (e) {}
  } catch (e) {}
  if (!ok) { if (!cur) return null; stale = now - cur.full > q.ttl * 3000; } return { cur, stale };
}
async function used(env, c) { if (env.ROOM) try { await room(env, 'meter', 'use', { c }); } catch (e) {} }
/* แจ้งว่าเอกสารเปลี่ยน: Worker อ่านเองด้วยสิทธิ์คนแจ้ง (เชื่อข้อมูลจากเครื่องไม่ได้) แล้วแก้เฉพาะชิ้นนั้นในสำเนา */
const BUMP = () => { const m = {}; for (const k in FEEDQ) { const q = FEEDQ[k](); (m[q.c] = m[q.c] || []).push(['f:' + k, q]); } for (const k in PACKQ) { const q = packSpec(k); if (k !== 'stats') (m[q.c] = m[q.c] || []).push(['p:' + k, q]); } return m; };
/* v2.625 กระจายสดให้ทุกเครื่องที่เปิดอยู่ (ห้อง 'live'): อ่าน Firestore ครั้งเดียวต่อข้อความ ไม่ว่าจะมีคนดูกี่คน */
const CAST = { worldChat: 'wc', wcRx: 'rx' };
async function bumpOp(body, tok, uid, env) {
  { const g = await hit('bump:' + uid, 120, 600); if (!g.ok) return TOO(g.retry); } if (!env.ROOM) return J({ ok: false });
  const M = BUMP(), L = (Array.isArray(body.L) ? body.L : []).filter(x => x && M[x.c] && /^[A-Za-z0-9_.~-]{1,180}$/.test(String(x.id || ''))).slice(0, 12), miss = []; let n = 0;
  for (const x of L) {
    let doc = null; try { const r = await fetch(FS + '/' + x.c + '/' + encodeURIComponent(x.id), { headers: { Authorization: 'Bearer ' + tok } }); if (r.status === 403) { if (!/^(posts|stories|notes)$/.test(x.c)) continue; } else if (r.status !== 404) { if (!r.ok) { miss.push(x.c + '/' + x.id); continue; } doc = fsDoc(await r.json()); } } catch (e) { miss.push(x.c + '/' + x.id); continue; } n++;
    if (CAST[x.c]) try { await room(env, 'live', 'cast', { m: [CAST[x.c], String(x.id), doc ? doc.d : null] }); } catch (e) {}
    for (const [k, q] of M[x.c]) { const inn = !!doc && passes(doc.d, q.w), d = inn ? (q.f ? Object.fromEntries(q.f.filter(f => f in doc.d).map(f => [f, doc.d[f]])) : doc.d) : null; try { const z = await room(env, 'copy', 'patch', { k, id: String(x.id), d, n: q.n, desc: q.desc ? 1 : 0 }); if (z.hit || !z.ok) await caches.default.delete(new Request('https://copy.cache/v3/' + k)); } catch (e) { try { await caches.default.delete(new Request('https://copy.cache/v3/' + k)); } catch (e2) {} } }
  }
  if (n) await used(env, { '~bump': n }); return J(miss.length ? { ok: true, n, miss } : { ok: true, n });
}
const FEEDQ = {
  posts: () => ({ c: 'posts', n: 150, ttl: 7200, soft: 40, w: [['privacy', 'EQUAL', { stringValue: 'public' }], ['day', 'IN', { arrayValue: { values: lastDaysW(3).map(d => ({ stringValue: d })) } }]] }),
  stories: () => ({ c: 'stories', n: 150, ttl: 9000, soft: 40, w: [['public', 'EQUAL', { booleanValue: true }], ['day', 'IN', { arrayValue: { values: lastDaysW(8).map(d => ({ stringValue: d })) } }]] }),
  notes: () => ({ c: 'notes', n: 80, ttl: 10800, soft: 40, w: [['public', 'EQUAL', { booleanValue: true }]] })
};
async function feedOp(body, tok, env) {
  const mk = FEEDQ[String(body.kind || '')]; if (!mk) return J({ error: 'kind' }, 400); const q = mk(), z = await shared(env, tok, 'f:' + body.kind, q); if (!z) return J({ error: 'upstream' }, 502);
  const have = new Set(Array.isArray(body.have) ? body.have.slice(0, 3000).map(String) : []), docs = z.cur.docs.filter(x => passes(x.d, q.w));
  return J({ ok: true, stale: z.stale, at: z.cur.at, ids: docs.map(x => x.id), docs: docs.filter(x => !have.has(x.id)) });
}
/* v2.585 หลายชนิดในคำขอเดียว: q = { posts: รุ่นที่มี, … } รุ่นเดิม = { same } ลดคำขอ Worker (ฟรี 100,000/วัน) และข้อมูลที่ส่ง */
async function feedsOp(body, tok, env) {
  const q = body.q && typeof body.q === 'object' ? body.q : {}, r = {}, day = lastDaysW(1)[0].replace(/-/g, '');
  await Promise.all(Object.keys(q).filter(k => FEEDQ[k]).map(async k => { const s = FEEDQ[k](), z = await shared(env, tok, 'f:' + k, s); if (!z) return; const v = z.cur.at + ':' + day; const H = k === 'stories' && body.h && Array.isArray(body.h.stories) ? new Set(body.h.stories.slice(0, 400).map(String)) : null; /* v2.631 รูปสตอรี่อันละ ~0.4 MB ส่งเฉพาะที่เครื่องนั้นยังไม่มี */ r[k] = q[k] === v ? { same: true, at: v } : { at: v, stale: z.stale, docs: z.cur.docs.filter(x => alive(x) && !(H && H.has(x.id)) && passes(x.d, s.w)) }; }));
  return J({ ok: true, r });
}
/* ===== v2.565 สำเนาข้อมูลสาธารณะชุดใหญ่: Firestore ฟรีอ่านได้ 50,000 เอกสาร/วันรวมทุกคน จึงอ่านครั้งเดียวต่อรอบแล้วแจกจากแคช • Firestore เต็ม/ล่ม = ส่งสำเนาล่าสุด (เก็บ 7 วัน)
   ใส่ได้เฉพาะคอลเลกชันที่กฎอนุญาตให้ทุกคนที่ล็อกอินอ่าน และคำถามตายตัวที่นี่ ผู้ใช้เลือกเงื่อนไขเองไม่ได้ • [คอลเลกชัน, อายุวินาที, จำนวน, [ฟิลด์,ตัวเทียบ,ค่า], เรียงล่าสุด, ฟิลด์ที่ส่ง] ===== */
const S = (v) => ({ stringValue: v });
const PACKQ = {
  staff: ['roles', 1800, 200, ['role', 'IN', { arrayValue: { values: ['owner', 'admin', 'moderator', 'manager', 'streamer', 'vtuber', 'creator', 'voice', 'helper'].map(S) } }], 0, ['role']],
  banned: ['roles', 3600, 300, ['role', 'EQUAL', S('banned')], 0, ['role']], verified: ['verified', 3600, 300], supporters: ['supporters', 21600, 500], perks: ['perks', 21600, 50, null, 1],
  stats: ['stats', 21600, 1500], memes: ['memes', 10800, 300, ['status', 'EQUAL', S('live')]], voice: ['petVoice', 10800, 500, ['status', 'EQUAL', S('live')]], vlines: ['voiceLines', 43200, 150, null, 1],
  /* เสียงจำกัดอายุ: ส่งสำเนาได้เฉพาะคนที่กฎ Firestore ยอมให้อ่าน (ลองอ่าน 1 ชิ้นด้วยสิทธิ์ของคนนั้น จำผล 6 ชม.) */
  voice13: ['petVoice', 10800, 500, ['status', 'EQUAL', S('live13')], 0, null, 1], voice18: ['petVoice', 10800, 500, ['status', 'EQUAL', S('live18')], 0, null, 1],
  catO: ['catalogOverrides', 7200, 500], catC: ['catalogCustom', 7200, 500], music: ['musicLib', 10800, 100, null, 1], wc: ['worldChat', 3600, 40, null, 1], wcr: ['wcRx', 7200, 60, null, 1]
};
const packSpec = (k) => { const Q = PACKQ[k]; return { c: Q[0], ttl: Q[1], n: Q[2], w: Q[3] ? [Q[3]] : null, desc: !!Q[4], f: Q[5] || null, soft: k === 'wc' || k === 'wcr' ? 20 : 90 }; };
async function gate(k, uid, tok, env) { const ck = new Request('https://gate.cache/' + k + '/' + uid), c = caches.default; try { const h = await c.match(ck); if (h) return (await h.text()) === '1'; } catch (e) {} let ok = false; try { const q = packSpec(k); await fsRun(tok, { from: [{ collectionId: q.c }], where: whereOf(q.w), limit: 1 }); ok = true; } catch (e) { if (!/fs 40[13]/.test(String(e))) return false; } await used(env, { '~gate': 1 }); try { await c.put(ck, new Response(ok ? '1' : '0', { headers: { 'Cache-Control': 'max-age=21600' } })); } catch (e) {} return ok; }
async function packOne(k, tok, have, uid, env) {
  if (!PACKQ[k]) return null; if (PACKQ[k][6] && !(await gate(k, uid, tok, env))) return null; const z = await shared(env, tok, 'p:' + k, packSpec(k)); if (!z) return null; const cur = z.cur;
  return Number(have) === cur.at ? { same: true, at: cur.at, stale: z.stale } : { at: cur.at, docs: cur.docs, stale: z.stale };
}
async function packOp(body, tok, uid, env) { const H = body.have && typeof body.have === 'object' ? body.have : {}, L = Object.keys(H).filter(k => PACKQ[k]).slice(0, 16), p = {}; await Promise.all(L.map(async k => { p[k] = await packOne(k, tok, H[k], uid, env); })); return J({ ok: true, p, m: await meter(body, env) }); }
/* มิเตอร์อ่าน Firestore ของวันนี้ (วันแปซิฟิก) รวมทุกเครื่อง+เซิร์ฟเวอร์ แยกตามชนิด • ใช้เตือน/เข้าโหมดประหยัด ไม่ใช่ตัวเลขคิดเงิน */
async function meter(body, env) {
  const c = {}; let left = 5000; if (body.rc && typeof body.rc === 'object') for (const k of Object.keys(body.rc).slice(0, 30)) { const n = Math.max(0, Math.min(left, Math.floor(Number(body.rc[k]) || 0))); if (n && /^[\w?]{1,24}$/.test(k)) { c[k] = n; left -= n; } } else if (Number(body.rd) > 0) c.old = Math.min(5000, Math.floor(Number(body.rd)));
  let m = { n: 0, c: {} }; if (env.ROOM) try { m = await room(env, 'meter', 'use', { c }); } catch (e) {} return { n: m.n, lim: 50000, save: m.n > 35000, c: m.c };
}
/* v2.585 ออนไลน์/เห็นล่าสุด: เดิมทุกเครื่องอ่านเอกสารเพื่อนทุกคนซ้ำทุก 2–3 นาที → เก็บในห้อง 'pres' ไม่ใช้โควตา Firestore เลย (ข้อมูลเดิมที่ทุกคนที่ล็อกอินเห็นได้อยู่แล้ว) */
async function presOp(body, uid, env) {
  if (!env.ROOM) return J({ error: 'off' }, 503); { const g = await hit('pres:' + uid, 90, 600); if (!g.ok) return TOO(g.retry); }
  const ask = (Array.isArray(body.ask) ? body.ask : []).map(String).filter(x => /^[A-Za-z0-9]{2,128}$/.test(x)).slice(0, 90), me = body.me === -1 ? -1 : body.me ? Date.now() : 0;
  return J(await room(env, 'pres', 'pres', { uid, me, ask }));
}
const b64 = (buf) => { let s = ''; const u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); };
/* v2.372 สะพานแชตโลก ↔ Discord: แอป→Discord ผ่าน Webhook (secret DC_WEBHOOK) • Discord→แอป อ่านห้องด้วยบอท (secret DC_TOKEN + ตัวแปร DC_CHANNEL) แคช 8 วิ ไม่ต้องใช้ Firebase Service Account */
/* v2.548 ตรวจลิงก์: ไล่ปลายทางลิงก์ย่อ (ไม่เกิน 5 ทอด) + ถาม DNS 1.1.1.2 ของ Cloudflare ซึ่งตอบ 0.0.0.0 ให้โดเมนมัลแวร์/ฟิชชิง • ไม่ดาวน์โหลดเนื้อหาเว็บ */
async function badHost(h) {
  try {
    const r = await fetch('https://security.cloudflare-dns.com/dns-query?type=A&name=' + encodeURIComponent(h), { headers: { Accept: 'application/dns-json' }, cf: { cacheTtl: 1800 } }); if (!r.ok) return null; const j = await r.json();
    return (j.Answer || []).some(a => a.type === 1 && a.data === '0.0.0.0') || /censored|filtered|blocked/i.test(JSON.stringify(j.Comment || ''));
  } catch (e) { return null; }
}
async function safeOp(body, J) {
  let u = String(body.url || '').trim().slice(0, 500); if (!pvPublic(u)) return J({ ok: true, level: 2, why: 'ที่อยู่เว็บผิดรูปแบบหรือไม่เข้ารหัส' });
  const ck = new Request('https://safe.cache/v1/' + encodeURIComponent(u)), c = caches.default, old = await c.match(ck); if (old) return J(await old.json());
  const from = new URL(u).hostname; let level = 0, why = '', known = false, hop = 0;
  for (; hop < 5; hop++) {
    const h = new URL(u).hostname, b = await badHost(h); if (b !== null) known = true; if (b) { level = 2; why = h + ' อยู่ในรายชื่อเว็บมัลแวร์/หลอกลวง'; break; }
    if (/\.(apk|exe|scr|bat|cmd|msi|jar|vbs|ps1)$/i.test(new URL(u).pathname)) { level = 2; why = 'ปลายทางเป็นไฟล์โปรแกรม'; break; }
    let loc = ''; try { const r = await fetch(u, { method: 'HEAD', redirect: 'manual', headers: { 'User-Agent': PV_UA }, signal: AbortSignal.timeout(2500) }); if (r.status >= 300 && r.status < 400) loc = r.headers.get('location') || ''; } catch (e) {}
    if (!loc) break; let n; try { n = new URL(loc, u).toString(); } catch (e) { break; } if (!pvPublic(n)) { level = 2; why = 'ลิงก์พาไปที่อยู่ที่ไม่ปลอดภัย'; break; } u = n;
  }
  const to = new URL(u).hostname; if (!level && hop >= 5) { level = 1; why = 'ลิงก์พาเด้งต่อหลายทอดผิดปกติ'; } else if (!level && to.replace(/^www\./, '') !== from.replace(/^www\./, '')) { level = 1; why = 'ลิงก์นี้พาไปที่ ' + to; }
  const o = { ok: known || level > 0, level, why, to }; if (o.ok) await c.put(ck, new Response(JSON.stringify(o), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'max-age=3600' } })); return J(o);
}
let wcMem = { at: 0, data: null };
async function wcOp(op, body, uid, env) {
  const DC = 'https://discord.com/api/v10';
  if (op === 'wcsend') {
    if (!env.DC_WEBHOOK) return J({ error: 'nobridge' }, 501);
    { const g = await hit('wcs:' + uid, 20, 60); if (!g.ok) return TOO(g.retry); }
    const text = String(body.text || '').trim().slice(0, 300); if (!text) return J({ error: 'bad' }, 400);
    const fn = (String(body.fn || 'ผู้เล่น').replace(/[@#:`*_~|>]/g, '').replace(/discord|clyde/ig, '').trim().slice(0, 30) || 'ผู้เล่น');
    /* แท็กกลับได้เฉพาะคนที่เพิ่งคุยในห้องนั้น สูงสุด 3 คน ไม่มี @everyone */
    let out = text.replace(/<@/g, '<\u200b@'); const users = [];
    if (/@/.test(text) && env.DC_TOKEN && env.DC_CHANNEL) { try { const M = await wcLoad(env); for (const n of Object.keys(M.ids || {}).sort((a, b) => b.length - a.length)) if (users.length < 3 && out.includes('@' + n)) { out = out.split('@' + n).join('<@' + M.ids[n] + '>'); users.push(M.ids[n]); } } catch (e) {} }
    const r = await fetch(env.DC_WEBHOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username: fn + ' • 🌍 RealWorld', content: out.slice(0, 1900), allowed_mentions: { parse: [], users: users } }) });
    return J({ ok: r.ok, status: r.ok ? 200 : r.status });
  }
  if (!env.DC_TOKEN || !env.DC_CHANNEL) return J({ error: 'nobridge' }, 501);
  { const g = await hit('wcp:' + uid, 40, 60); if (!g.ok) return TOO(g.retry); }
  const L = await wcLoad(env); return L.err ? J({ error: 'dc', status: L.err }, 502) : J(L.data);
}
/* v2.555 อ่านห้อง Discord (จำ 8 วิ) + รูปโปรไฟล์จริง • ids = ชื่อ→ไอดี ใช้ภายในเซิร์ฟเวอร์เพื่อแท็กกลับ ไม่ส่งออก */
/* v2.584 ไฟล์แนบจาก Discord: คลิป รูป เพลง ข้อความเสียง (มีรูปคลื่นมาให้ในตัว) */
function dcAtt(m) {
  return (m.attachments || []).slice(0, 4).map(a => {
    const u = String(a.url || ''), t = String(a.content_type || ''), n = String(a.filename || ''); if (!/^https:\/\/(cdn\.discordapp\.com|media\.discordapp\.net)\/attachments\/\d+\/\d+\/[^\s"'<>]+$/.test(u) || /^SPOILER_/.test(n)) return null;
    const k = /^video\/(mp4|webm|quicktime)/.test(t) || /\.(mp4|webm|mov)$/i.test(n) ? 'video' : /^audio\//.test(t) || /\.(mp3|m4a|wav|ogg|aac|flac|opus)$/i.test(n) ? 'audio' : /^image\/(png|jpe?g|gif|webp)/.test(t) ? 'image' : ''; if (!k) return null;
    const o = { k, u, n: n.replace(/\.[^.]+$/, '').replace(/_/g, ' ').slice(0, 60), d: Math.round(Number(a.duration_secs) || 0) };
    if (k === 'audio' && a.waveform) { try { const b = atob(a.waveform), N = 56, v = []; let mx = 1; for (let i = 0; i < N; i++) { const c = b.charCodeAt(Math.floor(i / N * b.length)) || 0; v.push(c); mx = Math.max(mx, c); } o.p = v.map(c => Math.min(9, Math.round(c / mx * 9))).join(''); } catch (e) {} }
    return o;
  }).filter(Boolean);
}
async function wcLoad(env) {
  const DC = 'https://discord.com/api/v10', now = Date.now(); if (wcMem.data && now - wcMem.at < 8000) return wcMem;
  const r = await fetch(DC + '/channels/' + encodeURIComponent(env.DC_CHANNEL) + '/messages?limit=30', { headers: { Authorization: 'Bot ' + env.DC_TOKEN } });
  if (!r.ok) return { err: r.status };
  const arr = await r.json(), ids = {};
  const who = (m) => String((m.member && m.member.nick) || (m.author && (m.author.global_name || m.author.username)) || 'Discord').slice(0, 40);
  const face = (a) => a && /^\d+$/.test(a.id || '') && /^\w+$/.test(a.avatar || '') ? 'https://cdn.discordapp.com/avatars/' + a.id + '/' + a.avatar + '.png?size=64' : '';
  const clean = (t, m) => String(t || '').replace(/<@!?(\d+)>/g, (z, id) => { const u = (m.mentions || []).find(x => x && x.id === id); return u ? '@' + String(u.global_name || u.username).slice(0, 40) : z; }).replace(/<a?:(\w+):\d+>/g, ':$1:').replace(/<@[!&]?\d+>/g, '@ผู้ใช้').replace(/<#\d+>/g, '#ห้อง').slice(0, 300);
  const msgs = (Array.isArray(arr) ? arr : []).filter(m => m && !m.webhook_id && !(m.author && m.author.bot) && (m.content || dcAtt(m).length)).map(m => ({ id: String(m.id), fn: (() => { const n = who(m); if (m.author && m.author.id) ids[n] = String(m.author.id); return n; })(), av: face(m.author), text: clean(m.content, m), ...(dcAtt(m).length ? { att: dcAtt(m) } : {}), ts: Date.parse(m.timestamp) || now })).reverse();
  wcMem = { at: now, data: { ok: true, msgs: msgs }, ids: ids };
  return wcMem;
}
/* ===== v2.572 ห้องสด (Durable Object แบบ WebSocket หลับได้ ใช้แผนฟรี): บอกว่าอีกฝ่ายกำลังพิมพ์ในแชตส่วนตัว ไม่ผ่าน Firestore จึงไม่กินโควตา
   ห้อง = uidเล็ก_uidใหญ่ เข้าได้เฉพาะสองคนนั้น (ตรวจ token กับ Firebase ก่อน) • ส่งได้แค่ '1' (มีข้อความในช่อง) / '0' (ว่าง) ไม่ส่งและไม่เก็บเนื้อหาข้อความ */
export class Room {
  constructor(ctx, env) { this.ctx = ctx; this.env = env; try { ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('p', 'q')); } catch (e) {} }
  /* v2.584 กราฟช่วงที่คนดูมากสุด: หนึ่งคลิป = หนึ่งห้องเก็บ เก็บแค่ยอดรวม 40 ช่องกับจำนวนครั้ง ไม่เก็บว่าใครดู */
  async heat(req) {
    const q = await req.json(), st = this.ctx.storage; let h = (await st.get('heat')) || { n: 0, b: new Array(40).fill(0) };
    if (q.b) { h = { n: h.n + (q.f ? 1 : 0), b: h.b.map((x, i) => x + q.b[i]) }; if (h.n > 4000) h = { n: Math.round(h.n / 2), b: h.b.map(x => Math.round(x / 2)) }; await st.put('heat', h); }
    return new Response(JSON.stringify(h));
  }
  /* v2.585 ห้องข้อมูลกลาง: copy = สำเนาเอกสารสาธารณะ • meter = ยอดอ่านต่อวัน • pres = ออนไลน์ล่าสุด (เรียกจากใน Worker เท่านั้น) */
  async data(op, q) {
    const st = this.ctx.storage, day = new Date(Date.now() - 8 * 36e5).toISOString().slice(0, 10);
    /* v2.631 ช่องเก็บหนึ่งช่องรับได้ไม่เกิน 2 MB: สตอรี่รูป 5-6 อันก็เกิน บันทึกพังแบบเงียบ อันใหม่จึงไม่ถึงคนอื่น → หั่นเป็นท่อนละ 1.5 MB */
    const load = async (k) => { const h = await st.get('c:' + k); if (!h) return null; if (!h.parts) return k === 'f:stories' ? null : h; /* สำเนาสตอรี่แบบเก่าอาจค้าง อ่านใหม่ครั้งเดียว */ const m = await st.get(Array.from({ length: h.parts }, (_, i) => 'c:' + k + '#' + i)), B = []; for (let i = 0; i < h.parts; i++) { const x = m.get('c:' + k + '#' + i); if (!x) return null; B.push(x); } return JSON.parse(await new Blob(B).text()); };
    const save = async (k, cur) => { const b = new TextEncoder().encode(JSON.stringify(cur)), n = Math.ceil(b.length / 1.5e6), old = ((await st.get('c:' + k)) || {}).parts || 0; if (n > 60) throw new Error('big'); const E = {}; for (let i = 0; i < n; i++) E['c:' + k + '#' + i] = b.slice(i * 1.5e6, (i + 1) * 1.5e6); E['c:' + k] = { parts: n }; await st.put(E); if (old > n) await st.delete(Array.from({ length: old - n }, (_, i) => 'c:' + k + '#' + (n + i))); };
    if (op === 'get') return (await load(q.k)) || {};
    if (op === 'put') { await save(q.k, q.cur); return { ok: 1 }; }
    if (op === 'patch') {
      const cur = await load(q.k); if (!cur) return { ok: 0 }; const i = cur.docs.findIndex(x => x.id === q.id); if (i < 0 && !q.d) return { ok: 1 };
      if (q.d) { if (i >= 0) { if (JSON.stringify(cur.docs[i].d) === JSON.stringify(q.d)) return { ok: 1 }; cur.docs[i] = { id: q.id, d: q.d }; } else cur.docs.unshift({ id: q.id, d: q.d }); if (q.desc) cur.docs.sort((a, b) => (b.d.ts || 0) - (a.d.ts || 0)); cur.docs = cur.docs.slice(0, q.n); } else cur.docs.splice(i, 1);
      cur.docs = cur.docs.filter(alive); cur.at = Math.max(Date.now(), cur.at + 1); await save(q.k, cur); return { ok: 1, hit: 1 };
    }
    if (op === 'w3say') { this.wide = Date.now(); const s = JSON.stringify([6, -1, q.x, q.n, q.u]); for (const w of this.ctx.getWebSockets()) { const a = w.deserializeAttachment(); if (a && a.on) try { w.send(s); } catch (e) {} } return { ok: 1 }; }
    if (op === 'to') { let n = 0; for (const w of this.ctx.getWebSockets(String(q.u))) try { w.send(JSON.stringify(q.m)); n++; } catch (e) {} return { ok: 1, n }; }
    if (op === 'cast') { const s = JSON.stringify(q.m); let n = 0; for (const w of this.ctx.getWebSockets()) try { w.send(s); n++; } catch (e) {} return { ok: 1, n }; }
    if (op === 'toy') return this.toy(q);
    if (op === 'vp') return this.vp(q);
    if (op === 'nm') return this.nm(q);
    if (op === 'dg') return this.dg(q);
    if (op === 'qdays') { const D = this.qtb(), m0 = await st.get('m0'), m = await st.get('m'); for (const x of [m0, m]) if (x && x.day !== day) this.qday(x); const L = [...D.exec('SELECT d, n, j FROM qd ORDER BY d DESC LIMIT 60')].map(x => ({ d: x.d, n: x.n, ...JSON.parse(x.j) })); if (m && m.day === day) L.unshift({ d: day, n: m.n, c: m.c, h: m.h || [] }); return { ok: true, day, lim: 50000, L }; }
    if (op === 'use') {
      let m = await st.get('m'); if (!m || m.day !== day) { if (m) { await st.put('m0', m); this.qday(m); } m = { day, n: 0, c: {}, h: [] }; } let ch = 0; for (const k in q.c) { m.c[k] = (m.c[k] || 0) + q.c[k]; m.n += q.c[k]; ch = 1; const hi = Math.floor((Date.now() - 8 * 36e5) % 864e5 / 36e5); m.h = m.h || []; while (m.h.length <= hi) m.h.push(0); m.h[hi] += q.c[k]; } if (ch) await st.put('m', m); return m;
    }
    if (op === 'pres') {
      const D = st.sql; D.exec('CREATE TABLE IF NOT EXISTS p(u TEXT PRIMARY KEY, t INTEGER) WITHOUT ROWID'); if (q.me) D.exec('INSERT INTO p(u,t) VALUES(?,?) ON CONFLICT(u) DO UPDATE SET t=excluded.t', q.uid, q.me);
      const s = {}; for (let i = 0; i < q.ask.length; i += 50) { const a = q.ask.slice(i, i + 50); for (const x of D.exec('SELECT u,t FROM p WHERE u IN (' + a.map(() => '?').join(',') + ')', ...a)) s[x.u] = x.t; }
      return { ok: true, s, on: D.exec('SELECT COUNT(*) AS n FROM p WHERE t>?', Date.now() - 240000).one().n };
    }
    /* v2.596 ความดังของไฟล์เสียง (LUFS, ยอดคลื่น): วัดครั้งเดียวใช้ทุกเครื่อง ค่าแรกชนะ */
    if (op === 'lyr') { if (q.put) { const o = { d: q.put, at: Date.now(), by: q.uid }; await st.put('l:' + q.id, o); return { ok: true, at: o.at }; } const o = await st.get('l:' + q.id); return { ok: true, d: o ? o.d : null, at: o ? o.at : 0 }; }
    if (op === 'coin') {
      const D = st.sql; D.exec('CREATE TABLE IF NOT EXISTS cl(id TEXT PRIMARY KEY, u TEXT, n INTEGER, k TEXT, t TEXT, at INTEGER) WITHOUT ROWID'); D.exec('CREATE INDEX IF NOT EXISTS clu ON cl(u, at)'); D.exec('CREATE TABLE IF NOT EXISTS cw(id TEXT PRIMARY KEY, u TEXT, n INTEGER, at INTEGER) WITHOUT ROWID'); const news = [];
      for (const x of q.L) { const c = D.exec('INSERT INTO cl(id,u,n,k,t,at) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING RETURNING n', 'don:' + x[0], q.uid, x[1], 'don', '', x[2]).toArray(); if (c.length) { if (q.give) D.exec('INSERT OR IGNORE INTO cw(id,u,n,at) VALUES(?,?,?,?)', x[0], q.uid, x[1], x[2]); else news.push({ n: x[1], at: x[2] }); } }
      const bal = () => Number(D.exec('SELECT COALESCE(SUM(n),0) AS s FROM cl WHERE u=?', q.uid).one().s); if (q.give) return { ok: true, b: bal() };
      if (q.gift || q.gifts) {
        D.exec('CREATE TABLE IF NOT EXISTS gf(id TEXT PRIMARY KEY, u TEXT, k TEXT, n INTEGER, t TEXT, m TEXT, at INTEGER) WITHOUT ROWID'); D.exec('CREATE INDEX IF NOT EXISTS gfu ON gf(u, at)'); const g = q.gift, now = Date.now();
        if (g) {
          if (D.exec('SELECT id FROM gf WHERE id=?', g.id).toArray().length) return { ok: true, dup: 1, b: bal() }; if (g.k === 'coin' && g.n < 0 && bal() + g.n < 0) return { ok: false, error: 'low', b: bal() };
          D.exec('INSERT INTO gf(id,u,k,n,t,m,at) VALUES(?,?,?,?,?,?,?)', g.id, q.uid, g.k, g.n, g.it, g.note, now); if (g.k === 'coin') { D.exec('INSERT INTO cl(id,u,n,k,t,at) VALUES(?,?,?,?,?,?)', 'gift:' + g.id, q.uid, g.n, 'gift', g.note, now); if (g.n > 0) D.exec('INSERT OR IGNORE INTO cw(id,u,n,at) VALUES(?,?,?,?)', 'gift:' + g.id, q.uid, g.n, now); } return { ok: true, b: bal() };
        }
        if (q.to) return { ok: true, L: D.exec('SELECT id,k,n,t,m,at FROM gf WHERE u=? ORDER BY at DESC LIMIT 200', q.to).toArray(), b: Number(D.exec('SELECT COALESCE(SUM(n),0) AS s FROM cl WHERE u=?', q.to).one().s) };
        return { ok: true, P: D.exec("SELECT u, COUNT(*) AS c, SUM(CASE WHEN k='rw' THEN n ELSE 0 END) AS rw, SUM(CASE WHEN k='coin' THEN n ELSE 0 END) AS co, SUM(CASE WHEN k='item' THEN n ELSE 0 END) AS it, MAX(at) AS at FROM gf GROUP BY u ORDER BY at DESC LIMIT 500").toArray() };
      }
      if (q.top || q.hide !== undefined) {
        D.exec('CREATE TABLE IF NOT EXISTS chd(u TEXT PRIMARY KEY) WITHOUT ROWID'); if (q.hide === 1) D.exec('INSERT OR IGNORE INTO chd(u) VALUES(?)', q.uid); else if (q.hide === 0) D.exec('DELETE FROM chd WHERE u=?', q.uid);
        const A = D.exec("SELECT u, SUM(n) AS s, MIN(at) AS a, COUNT(*) AS c FROM cl WHERE k='don' GROUP BY u ORDER BY s DESC, a ASC LIMIT 300").toArray(), hid = new Set(D.exec('SELECT u FROM chd').toArray().map(x => x.u)), T = [0, 100, 300, 1000, 3000], tier = n => T.filter(x => n >= x).length - 1, i = A.findIndex(x => x.u === q.uid), me = i < 0 ? null : { r: i + 1, n: A[i].s, t: tier(A[i].s), next: T[tier(A[i].s) + 1] || 0, hide: hid.has(q.uid) ? 1 : 0 };
        return { ok: true, L: A.slice(0, 100).map((x, j) => hid.has(x.u) ? { r: j + 1, t: tier(x.s) } : { r: j + 1, u: x.u, t: tier(x.s), at: x.a, c: x.c }), all: A.length, me };
      }
      if (q.buy) { const id = 'buy:' + q.uid + ':' + q.buy[0]; if (D.exec('SELECT id FROM cl WHERE id=?', id).toArray().length) return { ok: false, error: 'own', b: bal() }; if (bal() < q.buy[1]) return { ok: false, error: 'coin', b: bal(), need: q.buy[1] }; D.exec('INSERT INTO cl(id,u,n,k,t,at) VALUES(?,?,?,?,?,?)', id, q.uid, -q.buy[1], 'buy', q.buy[0], Date.now()); }
      for (const x of D.exec('SELECT id,n,at FROM cw WHERE u=?', q.uid).toArray()) news.push(x.id.startsWith('gift:') ? { n: x.n, at: x.at, g: 1, m: (D.exec('SELECT t FROM cl WHERE id=?', x.id).toArray()[0] || {}).t || '' } : { n: x.n, at: x.at }); if (news.length) D.exec('DELETE FROM cw WHERE u=?', q.uid); /* เจ้าของเติมให้ตอนเราไม่อยู่ → แจ้งครั้งเดียว */
      return { ok: true, b: bal(), news, own: D.exec("SELECT t FROM cl WHERE u=? AND k='buy'", q.uid).toArray().map(x => x.t), sum: D.exec('SELECT COALESCE(SUM(CASE WHEN n>0 THEN n END),0) AS i, COALESCE(-SUM(CASE WHEN n<0 THEN n END),0) AS o FROM cl WHERE u=?', q.uid).one(), log: D.exec('SELECT id,n,k,t,at FROM cl WHERE u=? ORDER BY at DESC LIMIT 100', q.uid).toArray() };
    }
    if (op === 'lufs') { const D = st.sql; D.exec('CREATE TABLE IF NOT EXISTS lu(k TEXT PRIMARY KEY, l REAL, p REAL) WITHOUT ROWID'); if (q.put) { D.exec('INSERT INTO lu(k,l,p) VALUES(?,?,?) ON CONFLICT(k) DO NOTHING', ...q.put); return { ok: true }; } const v = {}; for (let i = 0; i < q.get.length; i += 50) { const a = q.get.slice(i, i + 50); for (const x of D.exec('SELECT * FROM lu WHERE k IN (' + a.map(() => '?').join(',') + ')', ...a)) v[x.k] = [x.l, x.p]; } return { ok: true, v }; }
    if (op === 'mkt') return this.mkt(q);
    return { error: 'op' };
  }
  /* ตลาด: L ประกาศขาย • B กล่องรับ • C เจ้าของการ์ดปัจจุบัน (กันขายใบเดิมซ้ำ) • H ประวัติขาย 30 วัน • D โควตาต่อวัน • X สายอาชีพเริ่มต้นของสัตว์ในร้าน
     ทุกฟังก์ชันทำงานจบในรอบเดียวไม่มีรอ (ห้องนี้ทำทีละคำขอ) จึงไม่มีทางขายของชิ้นเดียวให้สองคน */
  mkt(q) {
    const D = this.ctx.storage.sql, now = Date.now(), day = new Date(now + 252e5).toISOString().slice(0, 10), R = (s, ...v) => [...D.exec(s, ...v)], X = (s, ...v) => { D.exec(s, ...v); };
    if (!this.mk) { X('CREATE TABLE IF NOT EXISTS L(id TEXT PRIMARY KEY, u TEXT, who TEXT, k TEXT, it TEXT, nm TEXT, qty INTEGER, price INTEGER, base INTEGER, ts INTEGER, exp INTEGER, d TEXT, on1 INTEGER)'); X('CREATE INDEX IF NOT EXISTS Lo ON L(on1, exp)'); X('CREATE INDEX IF NOT EXISTS Lu ON L(u, ts)'); X('CREATE TABLE IF NOT EXISTS B(id INTEGER PRIMARY KEY AUTOINCREMENT, u TEXT, p TEXT, ts INTEGER)'); X('CREATE INDEX IF NOT EXISTS Bu ON B(u)'); X('CREATE TABLE IF NOT EXISTS C(id TEXT PRIMARY KEY, u TEXT) WITHOUT ROWID'); X('CREATE TABLE IF NOT EXISTS H(it TEXT, price INTEGER, qty INTEGER, ts INTEGER)'); X('CREATE INDEX IF NOT EXISTS Hi ON H(it, ts)'); X('CREATE TABLE IF NOT EXISTS D(k TEXT PRIMARY KEY, n INTEGER) WITHOUT ROWID'); X('CREATE TABLE IF NOT EXISTS X(id TEXT PRIMARY KEY, d TEXT) WITHOUT ROWID'); this.mk = 1; }
    const box = (u, p) => X('INSERT INTO B(u,p,ts) VALUES(?,?,?)', u, JSON.stringify(p), now), back = (l, why) => { if (l.k === 'pet') X('UPDATE C SET u=? WHERE id=?', l.u, JSON.parse(l.d).id); box(l.u, { t: 'back', k: l.k, it: l.it, nm: l.nm, n: l.qty, d: JSON.parse(l.d), why }); X('UPDATE L SET on1=0, qty=0 WHERE id=?', l.id); }, cnt = (k) => (R('SELECT n FROM D WHERE k=?', day + k)[0] || { n: 0 }).n, inc = (k) => X('INSERT INTO D(k,n) VALUES(?,1) ON CONFLICT(k) DO UPDATE SET n=n+1', day + k);
    if (!this.sw || now - this.sw > 6e5) { this.sw = now; for (const l of R('SELECT * FROM L WHERE on1=1 AND exp<? LIMIT 200', now)) back(l, 'exp'); X('DELETE FROM H WHERE ts<?', now - 30 * 864e5); X('DELETE FROM L WHERE on1=0 AND ts<?', now - 30 * 864e5); X('DELETE FROM D WHERE k<?', day); }
    const out = (l) => ({ id: l.id, k: l.k, it: l.it, nm: l.nm, n: l.qty, p: l.price, b: l.base, ts: l.ts, exp: l.exp, d: JSON.parse(l.d), who: l.who, me: l.u === q.uid ? 1 : 0, on: l.on1 }), bx = () => R('SELECT id,p,ts FROM B WHERE u=? ORDER BY id LIMIT 60', q.uid).map(x => Object.assign(JSON.parse(x.p), { id: x.id, ts: x.ts })), mine = () => R('SELECT * FROM L WHERE u=? ORDER BY on1 DESC, ts DESC LIMIT 40', q.uid).map(out);
    if (q.a === 'list') {
      let w = 'on1=1 AND exp>?'; const v = [now]; if (q.k === 'pet' || q.k === 'item') { w += ' AND k=?'; v.push(q.k); if (q.k === 'item') w += " AND it NOT LIKE 'w3!_%' ESCAPE '!'"; } else if (q.k === 'w3') w += " AND it LIKE 'w3!_%' ESCAPE '!'"; if (q.cls) { w += " AND json_extract(d,'$.cls')=?"; v.push(q.cls); } if (q.q) { w += " AND (nm LIKE ? ESCAPE '!' OR who LIKE ? ESCAPE '!')"; const z = '%' + q.q.replace(/[!%_]/g, '!$&') + '%'; v.push(z, z); }
      const L = R('SELECT * FROM L WHERE ' + w + ' ORDER BY ' + ({ low: 'price, ts DESC', high: 'price DESC, ts DESC', deal: '1.0*price/base, ts DESC' }[q.s] || 'ts DESC') + ' LIMIT 31 OFFSET ?', ...v, q.o); return { ok: 1, L: L.slice(0, 30).map(out), more: L.length > 30, box: R('SELECT COUNT(*) AS n FROM B WHERE u=?', q.uid)[0].n };
    }
    if (q.a === 'mine') return { ok: 1, L: mine(), box: bx(), has: q.chk.filter(i => R('SELECT id FROM L WHERE id=?', i).length), day: cnt('s' + q.uid) };
    if (q.a === 'ack') { for (const i of q.ids) X('DELETE FROM B WHERE id=? AND u=?', i, q.uid); return { ok: 1 }; }
    if (q.a === 'chr') return { ok: 1, X: Object.fromEntries(R('SELECT id,d FROM X').map(x => [x.id, JSON.parse(x.d)])) };
    if (q.a === 'chrset') { X('INSERT INTO X(id,d) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET d=excluded.d', q.id, JSON.stringify(q.d)); return { ok: 1 }; }
    if (q.a === 'price') { const H = R('SELECT price,qty FROM H WHERE it=? AND ts>? ORDER BY price', q.it, now - 30 * 864e5), o = R('SELECT MIN(price) AS lo, COALESCE(SUM(qty),0) AS n FROM L WHERE on1=1 AND exp>? AND it=? AND u<>?', now, q.it, q.uid)[0]; return { ok: 1, sold: H.reduce((s, x) => s + x.qty, 0), med: H.length ? H[H.length >> 1].price : 0, lo: o.lo || 0, open: o.n }; }
    const l = R('SELECT * FROM L WHERE id=?', q.id)[0];
    if (q.a === 'sell') {
      if (l) return l.u === q.uid ? { ok: 1, dup: 1 } : { error: 'bad' }; if (cnt('s' + q.uid) >= 10) return { error: 'day' }; if (R('SELECT COUNT(*) AS n FROM L WHERE u=? AND on1=1', q.uid)[0].n >= 12) return { error: 'full' };
      if (q.k === 'pet') { const c = R('SELECT u FROM C WHERE id=?', q.d.id)[0]; if (c && c.u !== q.uid) return { error: 'notyours' }; X('INSERT INTO C(id,u) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET u=excluded.u', q.d.id, '*'); }
      X('INSERT INTO L VALUES(?,?,?,?,?,?,?,?,?,?,?,?,1)', q.id, q.uid, q.who, q.k, q.it, q.nm, q.qty, q.price, q.base, now, q.exp, JSON.stringify(q.d)); inc('s' + q.uid); return { ok: 1 };
    }
    if (!l || !l.on1 || l.exp < now) return { error: 'gone' };
    if (q.a === 'edit') { if (l.u !== q.uid) return { error: 'forbidden' }; const o = JSON.parse(l.d); if (l.k !== q.k || l.it !== q.it || (l.k === 'pet' && (o.id !== q.d.id || o.chr !== q.d.chr))) return { error: 'bad' }; X('UPDATE L SET price=?, nm=?, d=? WHERE id=?', q.price, q.nm, JSON.stringify(l.k === 'pet' ? Object.assign(q.d, { by: o.by }) : o), q.id); return { ok: 1 }; }
    if (q.a === 'cancel') { if (l.u !== q.uid && !q.staff) return { error: 'forbidden' }; back(l, q.staff && l.u !== q.uid ? 'staff' : 'me'); return { ok: 1, box: bx() }; }
    if (q.a === 'buy') {
      if (l.u === q.uid) return { error: 'self' }; if (l.price !== q.price) return { error: 'changed', p: l.price }; if (cnt('b' + q.uid) >= 20) return { error: 'day' }; const n = Math.min(q.n, l.qty), tot = n * l.price, fee = Math.ceil(tot * .05), d = JSON.parse(l.d);
      if (l.k === 'pet') X('UPDATE C SET u=? WHERE id=?', q.uid, d.id); X('UPDATE L SET qty=qty-?, on1=CASE WHEN qty>? THEN 1 ELSE 0 END WHERE id=?', n, n, l.id); X('INSERT INTO H(it,price,qty,ts) VALUES(?,?,?,?)', l.it, l.price, n, now); inc('b' + q.uid);
      box(q.uid, { t: 'buy', k: l.k, it: l.it, nm: l.nm, n, rw: -tot, d, who: l.who }); box(l.u, { t: 'sold', k: l.k, it: l.it, nm: l.nm, n, rw: tot - fee, fee, who: q.who }); return { ok: 1, box: bx() };
    }
    return { error: 'op' };
  }
  /* v2.595 แดนพเนจรออนไลน์: หนึ่งห้อง = โลกหนึ่งใบ ไม่เกิน 24 คน • ส่งต่อตำแหน่ง/ท่าทาง/ข้อความสั้น ไม่เก็บลงที่ไหน • ราชาปุกปุยเลือดเดียวกันทั้งห้อง (เซิร์ฟเวอร์นับ)
     ข้อความ [ชนิด, …]: 1 ตำแหน่ง • 2 เข้าโลก • 3 คนใหม่ • 4 ออก • 5 ท่าทาง • 6 แชต • 7 ตีราชา • 8 ราชาแพ้ • 9 ตำแหน่งราชา • 0 สวัสดี */
  async w3in(req, uid) {
    const all = this.ctx.getWebSockets(), old = this.ctx.getWebSockets(uid); if (all.length - old.length >= 24) return new Response('full', { status: 409 });
    old.forEach(w => { const a = w.deserializeAttachment() || {}; if (a.on) { this.w3all([4, a.i], w); a.on = 0; w.serializeAttachment(a); } try { w.close(4001, 'other'); } catch (e) {} });
    const ids = new Set(all.map(w => (w.deserializeAttachment() || {}).i)); let i = 1; while (ids.has(i)) i++; const pr = new WebSocketPair(); this.ctx.acceptWebSocket(pr[1], [uid]); pr[1].serializeAttachment({ w3: 1, u: uid, i, on: 0, ix: +req.headers.get('x-ix') || 1, nm: decodeURIComponent(req.headers.get('x-nm') || ''), n: 0, w: 0, c: 0 });
    return new Response(null, { status: 101, webSocket: pr[0], headers: { 'Sec-WebSocket-Protocol': 'rw1' } });
  }
  w3all(o, skip) { const t = JSON.stringify(o); for (const w of this.ctx.getWebSockets()) { if (w === skip) continue; const a = w.deserializeAttachment(); if (a && a.on) try { w.send(t); } catch (e) {} } }
  w3king(n) { const now = Date.now(); let k = this.kg; if (!k) k = this.kg = { hp: 0, mx: 0, at: 0, by: {} }; if (k.at && now >= k.at) { k.at = 0; k.hp = k.mx = 0; k.by = {}; } if (!k.at && (!k.mx || k.hp === k.mx)) k.mx = k.hp = 420 + 240 * Math.max(1, n); return k; }
  /* โลกมีหลายใบเมื่อคนเกิน 24: ส่งข้อความต่อให้ใบข้างเคียง เฉพาะตอนที่น่าจะมีใบอื่นจริง (ใบแรกยังไม่เคยเต็ม = ไม่เรียก) */
  async w3far(a, x) { const n = a.ix || 1, L = this.ctx.getWebSockets().length; if (n > 1 || L >= 20) this.wide = Date.now(); if (!this.env || !(this.wide > Date.now() - 1200000)) return; await Promise.all(Array.from({ length: Math.min(12, n + 2) }, (_, i) => i + 1).filter(i => i !== n).map(i => this.env.ROOM.get(this.env.ROOM.idFromName('w3:' + i)).fetch('https://room/', { method: 'POST', headers: { 'x-op': 'w3say' }, body: JSON.stringify({ n: a.f.n, u: a.u, x }) }).catch(() => 0))); }
  /* ตั้ง TURN_ID กับ TURN_TOKEN ใน Cloudflare แล้วเสียงจะผ่านเซิร์ฟเวอร์กลาง: ต่อติดทุกเครือข่ายและไม่เห็น IP กัน • ไม่ตั้งก็ใช้ได้แบบต่อตรง */
  async w3ice() { const E = this.env || {}, now = Date.now(); if (this.ic && this.ic[1] > now) return this.ic[0]; let s = [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302'] }], ok = 0; if (E.TURN_ID && E.TURN_TOKEN) try { const r = await fetch('https://rtc.live.cloudflare.com/v1/turn/keys/' + encodeURIComponent(E.TURN_ID) + '/credentials/generate-ice-servers', { method: 'POST', headers: { Authorization: 'Bearer ' + E.TURN_TOKEN, 'Content-Type': 'application/json' }, body: '{"ttl":14400}' }), j = r.ok && await r.json(); if (j && Array.isArray(j.iceServers)) { s = j.iceServers; ok = 1; } } catch (e) {} this.ic = [s, now + (ok ? 7200000 : 300000)]; return s; }
  /* v2.643 เสียงทางสำรอง (มือถือต่อตรงไม่ติด): [1, จำนวน, รหัสผู้รับ…, ก้อนเสียง] → [1, รหัสคนพูด, ก้อนเสียง] • ส่งต่อเฉพาะคนที่เปิดเสียงและอยู่ใกล้จริงตามตำแหน่งที่เซิร์ฟเวอร์รู้ ไม่เก็บ ไม่แตะ storage */
  w3vox(ws, m, a) {
    const d = new Uint8Array(m), n = d[1] | 0; if (!a.on || !a.f || a.f.v !== 2 || d[0] !== 1 || n < 1 || n > 12 || d.length !== 2 + n + 804) return; const now = Date.now(), R = this.vr || (this.vr = new Map()), r = R.get(a.i) || [now, 0]; if (now - r[0] > 5000) { r[0] = now; r[1] = 0; } R.set(a.i, r); if (++r[1] > 65) return;
    const T = new Set(d.subarray(2, 2 + n)), pos = this.pos || (this.pos = new Map()), P = pos.get(a.i) || a.p, o = new Uint8Array(806); o[0] = 1; o[1] = a.i; o.set(d.subarray(2 + n), 2);
    for (const w of this.ctx.getWebSockets()) { if (w === ws) continue; const b = w.deserializeAttachment(); if (!b || !b.on || !b.f.v || !T.has(b.i)) continue; const q = pos.get(b.i) || b.p; if ((a.pt && a.pt === b.pt) || Math.hypot(q[0] - P[0], q[1] - P[1]) <= 450) try { w.send(o); } catch (e) {} }
  }
  /* v2.646 PVP เซิร์ฟเวอร์ตัดสินทั้งหมด: สถานะ ระยะ คูลดาวน์ เลือด (คิดเป็น % ไม่เชื่อดาเมจจากเครื่อง) ตีได้เฉพาะคู่ที่เปิด PVP ทั้งคู่
     กันเกรียน: เปิดแล้วนับ 10 วิ • ปิดได้เมื่อเปิดมาแล้ว 5 นาทีและไม่ตี/ไม่โดนตี 60 วิ • ออกแล้วเข้าใหม่สถานะกับเลือดเดิม 30 นาที • เมือง 26 ม. ตีไม่ได้ • ล้มแล้วคุ้มกัน 12 วิ คนเดิมตีซ้ำไม่ได้ 60 วิ • ปาร์ตี้เดียวกันไม่โดน • เลเวลห่างเกิน 15 เบาลงครึ่งหนึ่ง
     30 เปิดปิด [30, 1|0] • 31 ตี [31, รหัส, ท่า 0-5] • 35 กลิ้งหลบ • ส่งกลับ 32 สถานะ [32, รหัส, 0|1|2, วิ] • 33 โดน [33, คนโดน, คนตี, %, เลือดเหลือ, ท่า] • 34 ล้ม [34, คนล้ม, คนชนะ] • 36 แจ้งเตือน [36, รหัส, วิ] */
  pvR(u) { const M = this.pvS || (this.pvS = new Map()); if (M.size > 400) { const n = Date.now(); M.forEach((v, k) => { if (n - v.sn > 18e5) M.delete(k); }); } return M.get(u); }
  w3pvp(ws, a, o, now, pos) {
    const say = m => { try { ws.send(JSON.stringify(m)); } catch (e) {} }, act = q => { let s = q && this.pvR(q.u); if (!s && q && q.pv) { s = Object.assign({}, q.pv); this.pvS.set(q.u, s); } return s && s.on && now >= s.at ? s : null; };
    if (o[0] === 30) {
      let s = this.pvR(a.u); if (now - (a.pq || 0) < 800) return ws.serializeAttachment(a); a.pq = now;
      if (o[1]) { if (s && s.on) return ws.serializeAttachment(a); s = { on: 1, t0: now, at: now + 10000, lh: 0, pr: 0, hp: s && now - s.sn < 6e4 ? s.hp : 100, ht: now, sn: now }; this.pvS.set(a.u, s); a.f.pv = 1; a.pv = { on: 1, t0: s.t0, at: s.at, lh: 0, pr: 0, hp: s.hp, ht: now, sn: now }; /* กันห้องหลับแล้วลืม (ที่เก็บต่อสายจำกัด 2KB) */ ws.serializeAttachment(a); this.w3all([32, a.i, 1, 10]); return; }
      if (!s || !s.on) return ws.serializeAttachment(a); const w = Math.max(now < s.at ? 0 : 300000 - (now - s.t0), s.lh ? 60000 - (now - s.lh) : 0); if (w > 0) { ws.serializeAttachment(a); return say([36, s.lh && now - s.lh < 60000 ? 'fight' : 'min', Math.ceil(w / 1000)]); }
      s.on = 0; s.sn = now; a.f.pv = 0; a.pv = null; ws.serializeAttachment(a); this.w3all([32, a.i, 0, 0]); return;
    }
    const me = act(a); if (!me) return ws.serializeAttachment(a); me.sn = now;
    if (o[0] === 35) { if (now - (me.dg || 0) > 2500) me.dg = now; return ws.serializeAttachment(a); }
    const i = mInt(o[1], 0, 999), k = mInt(o[2], 0, 5), CD = [280, 900, 3000, 3000, 3000, 7000][k], C = me.c || (me.c = {}), P = pos.get(a.i) || a.p, w = this.ctx.getWebSockets().find(q => { const b = q.deserializeAttachment(); return b && b.on && b.i === i; }), b = w && w !== ws && w.deserializeAttachment(); ws.serializeAttachment(a); if (!b) return;
    /* ท่าวงกว้างโดนหลายคนได้ในครั้งเดียว: คูลดาวน์นับต่อท่า เผื่อเวลา 250 ms ของชุดเดียวกันแต่ห้ามโดนคนเดิมซ้ำ */
    const z = C[k] || (C[k] = { t: 0, l: [] }); if (now - z.t >= CD) { z.t = now; z.l = []; } else if (now - z.t > 250 || z.l.includes(i) || k < 1) return; z.l.push(i);
    const v = act(b), Q = pos.get(b.i) || b.p, far = k < 2 && /^(blade|guard|)$/.test(a.f.j) ? 75 : 185; if (!v) return; if (a.pt && a.pt === b.pt) return; if (Math.hypot(P[0], P[1]) < 260 || Math.hypot(Q[0], Q[1]) < 260) return say([36, 'town', 0]); if (Math.hypot(P[0] - Q[0], P[1] - Q[1]) > far || Math.abs(P[2] - Q[2]) > 60) return; if (now < v.pr || now < me.pr || (v.kb && v.kb[a.u] > now)) return say([36, 'safe', Math.ceil(Math.max(v.pr - now, (v.kb && v.kb[a.u] || 0) - now, me.pr - now) / 1000)]); if (now - (v.dg || 0) < 450) return this.w3all([33, b.i, a.i, 0, Math.round(v.hp), k]);
    const df = (a.f.l | 0) - (b.f.l | 0), idle = now - v.ht; if (idle > 8000) v.hp = Math.min(100, v.hp + (idle - 8000) / 500); let d = [4, 9, 11, 12, 16, 14][k] * Math.max(.7, Math.min(1.25, 1 + df * .015)); if (df > 15) d *= .5; v.hp -= d; v.ht = v.lh = me.lh = now; v.sn = now;
    if (v.hp > 0) return this.w3all([33, b.i, a.i, +d.toFixed(1), Math.max(1, Math.round(v.hp)), k]);
    v.hp = 100; v.pr = now + 12000; (v.kb || (v.kb = {}))[a.u] = now + 60000; this.w3all([33, b.i, a.i, +d.toFixed(1), 0, k]); this.w3all([34, b.i, a.i]);
  }
  async w3msg(ws, m, a) {
    if (typeof m !== 'string') return this.w3vox(ws, m, a);
    const now = Date.now(); if (typeof m !== 'string' || m.length > (m.startsWith('[21,') ? 9000 : 400)) return; if (now - a.w > 10000) { a.w = now; a.n = 0; a.d = 0; ws.serializeAttachment(a); } if (++a.n > 170) { try { ws.close(4008, 'rate'); } catch (e) {} return; }
    let o; try { o = JSON.parse(m); } catch (e) { return; } if (!Array.isArray(o)) return; const t = o[0], pos = this.pos || (this.pos = new Map()), num = (v, l) => Math.max(-l, Math.min(l, Math.round(Number(v) || 0)));
    if (t === 0) {
      const again = a.on, q = o[1] || {}, cat = mCat()[q.p], col = (v, d) => /^#[0-9a-f]{6}$/i.test(v || '') ? v : d, cn = mTxt(q.n, 14).trim(), ok0 = cn.length > 1 && !W3BAD.test(cn) && !/(admin|owner|แอดมิน|เจ้าของแอป|yuko)/i.test(cn); if (again && now - (a.hi || 0) < 1500) return; a.hi = now; a.on = 1; a.f = { i: a.i, u: a.u, n: ok0 ? cn : a.nm || 'นักเดินทาง', rn: a.nm || '', /* ชื่อโปรไฟล์จริง โชว์คู่กันในรายชื่อ กันแอบอ้าง */ g: q.g === 'm' ? 'm' : 'f', k: col(q.k, '#ffd9bf'), j: /^(blade|mage|archer|guard|priest)$/.test(q.j || '') ? q.j : '', l: mInt(q.l, 1, 9999), h: col(q.h, '#5b4a8a'), c: col(q.c, '#5f8bff'), p: cat && cat.g === 'chr' ? q.p : 'k_ghost', pc: col(q.pc, '#cdbcff'), pn: mTxt(q.pn, 20) || 'น้อง', w: /^[a-z0-9,]{0,40}$/.test(q.w || '') ? q.w || '' : '' }; { let s = this.pvR(a.u); if (!s && again && a.pv) { s = a.pv; this.pvS.set(a.u, s); } a.f.pv = s && s.on && now - s.sn < 18e5 ? (now >= s.at ? 2 : 1) : 0; if (s && s.on && !a.f.pv) s.on = 0; if (s) s.sn = now; } if (again) { ws.serializeAttachment(a); this.w3all([10, a.f], ws); return; } a.p = [num(q.x, 1300), num(q.z, 1300), 0, 0, 0]; ws.serializeAttachment(a);
      const P = []; for (const w of this.ctx.getWebSockets()) { const b = w.deserializeAttachment(); if (b && b.on && w !== ws) P.push([b.f, pos.get(b.i) || b.p]); } const k = this.w3king(P.length + 1); ws.send(JSON.stringify([2, a.i, P, [k.hp, k.mx, k.at ? k.at - now : 0]])); if (a.f.pv) ws.send(JSON.stringify([32, a.i, a.f.pv, a.f.pv === 1 ? Math.ceil((this.pvR(a.u).at - now) / 1000) : 0])); this.w3all([3, a.f, a.p], ws);
      { const lp = this.lp, q = lp && lp.get(a.u); if (q) { lp.delete(a.u); if (now - q[1] < 120000) { const M = this.ctx.getWebSockets().map(w => [w, w === ws ? a : w.deserializeAttachment()]).filter(x => x[1] && x[1].on && x[0] !== ws && (x[1].pt === q[0] || (!x[1].pt && lp.has(x[1].u) && lp.get(x[1].u)[0] === q[0]))); if (M.length && M.length < 5) { M.push([ws, a]); const I = M.map(x => x[1].i); M.forEach(x => { x[1].pt = q[0]; x[0].serializeAttachment(x[1]); try { x[0].send(JSON.stringify([12, I])); } catch (e) {} }); } } } } return;
    }
    if (!a.on) { ws.serializeAttachment(a); return; }
    if (t === 1) { const p = [num(o[1], 1300), num(o[2], 1300), num(o[3], 600), num(o[4], 700), mInt(o[5], 0, 255)]; pos.set(a.i, p); if (now - (a.s || 0) > 4000) { a.s = now; a.p = p; } ws.serializeAttachment(a); this.w3all([1, a.i, ...p], ws); return; }
    /* v2.628 คุยด้วยเสียง: 20 สถานะไมค์ (0 ปิด 1 ฟัง 2 พูด) • 21 ข้อความจับคู่ ส่งถึงคนเดียวที่อยู่ใกล้หรือปาร์ตี้เดียวกันและเปิดเสียงทั้งคู่ • 22 เซิร์ฟเวอร์ช่วยต่อสาย (เสียงไม่ผ่าน Worker) */
    if (t === 20) { const v = mInt(o[1], 0, 2), was = a.f.v || 0; a.f.v = v; ws.serializeAttachment(a); if (v !== was) this.w3all([20, a.i, v], ws); if (v && !was) { const s = await this.w3ice(); try { ws.send(JSON.stringify([22, s])); } catch (e) {} } return; }
    if (t === 21) {
      if (!a.f.v || typeof o[2] !== 'string') return ws.serializeAttachment(a); a.sg = (a.sg || []).filter(x => x > now - 60000); if (a.sg.length >= 40) return ws.serializeAttachment(a); a.sg.push(now); ws.serializeAttachment(a); const i = mInt(o[1], 0, 999), P = pos.get(a.i) || a.p;
      for (const w of this.ctx.getWebSockets()) { const b = w.deserializeAttachment(); if (!b || !b.on || b.i !== i || w === ws) continue; const q = pos.get(b.i) || b.p; if (b.f.v && ((a.pt && a.pt === b.pt) || Math.hypot(q[0] - P[0], q[1] - P[1]) <= 600)) try { w.send(JSON.stringify([21, a.i, o[2]])); } catch (e) {} return; } return;
    }
    if (t === 30 || t === 31 || t === 35) return this.w3pvp(ws, a, o, now, pos);
    if (t === 5) { this.w3all([5, a.i, mInt(o[1], 0, 9), mInt(o[2], 0, 99)], ws); ws.serializeAttachment(a); return; }
    /* v2.628 6 = คุยทั้งต่างโลก (ทุกโลกถึงกัน) • 16 = คุยใกล้ตัว: ในเมืองได้ยินไกล 45 ม. นอกเมือง 30 ม. */
    if (t === 6 || t === 16) {
      if (now - (a.c || 0) < 1100) { ws.serializeAttachment(a); try { ws.send(JSON.stringify([6, 0, 'fast'])); } catch (e) {} return; } const x = mTxt(o[1], 120).replace(/\s+/g, ' ').trim(); if (!x) return; if (W3BAD.test(x) || /https?:|www\./i.test(x)) { ws.send(JSON.stringify([6, 0, 'bad'])); return; } a.c = now; ws.serializeAttachment(a);
      if (t === 6) { this.w3all([6, a.i, x]); await this.w3far(a, x); return; }
      const P = pos.get(a.i) || a.p, far = Math.hypot(P[0], P[1]) < 260 ? 450 : 300; for (const w of this.ctx.getWebSockets()) { const b = w === ws ? a : w.deserializeAttachment(); if (!b || !b.on) continue; const q = pos.get(b.i) || b.p; if (w === ws || Math.hypot(q[0] - P[0], q[1] - P[1]) <= far) try { w.send(JSON.stringify([16, a.i, x])); } catch (e) {} } return;
    }
    /* v2.632 23 = กระซิบ [23, รหัสผู้รับ, ข้อความ] เห็นแค่สองคน ไม่เก็บ • 24 = ปิงกับเฟรมของเครื่อง [24, ms, fps] */
    if (t === 23) {
      const no = m => { try { ws.send(JSON.stringify([6, 0, m])); } catch (e) {} }; if (now - (a.c || 0) < 900) { ws.serializeAttachment(a); return no('fast'); } const x = mTxt(o[2], 120).replace(/\s+/g, ' ').trim(), i = mInt(o[1], 0, 999); if (!x) return; if (W3BAD.test(x) || /https?:|www\./i.test(x)) return no('bad'); a.c = now; ws.serializeAttachment(a);
      for (const w of this.ctx.getWebSockets()) { const b = w.deserializeAttachment(); if (!b || !b.on || b.i !== i || w === ws) continue; try { w.send(JSON.stringify([23, a.i, x, i])); ws.send(JSON.stringify([23, a.i, x, i])); } catch (e) {} return; } return no('gone');
    }
    if (t === 24) { if (now - (a.pf || 0) < 4000) return ws.serializeAttachment(a); a.pf = now; ws.serializeAttachment(a); this.w3all([24, a.i, mInt(o[1], 0, 9999), mInt(o[2], 0, 999)], ws); return; }
    if (t === 25) { /* กำลังพูดอยู่ไหม บอกคนในรัศมี 45 ม. ให้เห็นป้ายบนหัว */ if (now - (a.sp || 0) < 500 || a.f.v !== 2) return ws.serializeAttachment(a); a.sp = now; ws.serializeAttachment(a); const P = pos.get(a.i) || a.p, m = JSON.stringify([25, a.i, o[1] ? 1 : 0]); for (const w of this.ctx.getWebSockets()) { const b = w.deserializeAttachment(); if (!b || !b.on || w === ws) continue; const q = pos.get(b.i) || b.p; if (!o[1] || Math.hypot(q[0] - P[0], q[1] - P[1]) <= 450) try { w.send(m); } catch (e) {} } return; }
    /* v2.621 ปาร์ตี้ในโลก: 11 ชวน [11, รหัส] • 12 ตอบรับ [12, รหัสคนชวน] • 13 ออก • 14 คุยในปาร์ตี้ • 15 พลังชีวิต % (ส่งเฉพาะคนในปาร์ตี้) */
    if (t >= 11 && t <= 15) {
      const all = this.ctx.getWebSockets().map(w => [w, w === ws ? a : w.deserializeAttachment()]).filter(x => x[1] && x[1].on), by = i => all.find(x => x[1].i === i), mem = id => all.filter(x => x[1].pt === id), snd = (w, m) => { try { w.send(JSON.stringify(m)); } catch (e) {} }, list = id => { const M = mem(id); if (M.length === 1) { M[0][1].pt = 0; M[0][0].serializeAttachment(M[0][1]); snd(M[0][0], [12, []]); return; } M.forEach(x => snd(x[0], [12, M.map(y => y[1].i)])); };
      if (t === 11) { if (now - (a.iv || 0) < 1500) return; const x = by(mInt(o[1], 0, 999)); if (!x || x[0] === ws || x[1].pt) { snd(ws, [11, 0, x && x[1].pt ? 'party' : 'gone']); return; } if (a.pt && mem(a.pt).length >= 5) { snd(ws, [11, 0, 'full']); return; } a.iv = now; a.to = (a.to || []).filter(v => v[1] > now - 60000).slice(-6).concat([[x[1].i, now]]); ws.serializeAttachment(a); snd(x[0], [11, a.i]); return; }
      if (t === 12) { const x = by(mInt(o[1], 0, 999)); if (!x || !(x[1].to || []).some(v => v[0] === a.i && v[1] > now - 60000)) { snd(ws, [11, 0, 'gone']); return; } if (x[1].pt && mem(x[1].pt).length >= 5) { snd(ws, [11, 0, 'full']); return; } const old = a.pt; if (!x[1].pt) { x[1].pt = x[1].i * 1000 + (now % 1000); x[0].serializeAttachment(x[1]); } a.pt = x[1].pt; ws.serializeAttachment(a); if (old && old !== a.pt) list(old); list(a.pt); return; }
      if (t === 13) { const old = a.pt; if (this.lp) this.lp.delete(a.u); a.pt = 0; ws.serializeAttachment(a); snd(ws, [12, []]); if (old) list(old); return; }
      if (!a.pt) return; if (t === 14) { if (now - (a.c || 0) < 900) return ws.serializeAttachment(a); a.c = now; ws.serializeAttachment(a); const x = mTxt(o[1], 80).replace(/\s+/g, ' '); if (!x) return; if (W3BAD.test(x)) { snd(ws, [6, 0, 'bad']); return; } mem(a.pt).forEach(y => snd(y[0], [14, a.i, x])); return; }
      const h = [mInt(o[1], 0, 100), mInt(o[2], 0, 100), mInt(o[3], 1, 9999), mInt(o[4], 1, 999)]; mem(a.pt).forEach(y => { if (y[0] !== ws) snd(y[0], [15, a.i, ...h]); }); ws.serializeAttachment(a); return;
    }
    if (t === 9) { this.w3all([9, a.i, num(o[1], 1300), num(o[2], 1300), num(o[3], 700), mInt(o[4], 0, 5)], ws); ws.serializeAttachment(a); return; }
    if (t === 7) { const n = this.ctx.getWebSockets().length, k = this.w3king(n), p = pos.get(a.i) || a.p; let d = mInt(o[1], 1, 520); a.d = (a.d || 0) + d; ws.serializeAttachment(a); if (k.at || a.d > 2600 || Math.hypot(p[0] - 440, p[1] - 820) > 300) return; d = Math.min(d, k.hp); k.hp -= d; k.by[a.i] = (k.by[a.i] || 0) + d; if (k.hp > 0) return this.w3all([7, a.i, d, k.hp, k.mx]); k.at = now + 480000; const by = Object.entries(k.by).filter(x => x[1] >= k.mx * .03).sort((x, y) => y[1] - x[1]).map(x => +x[0]); this.w3all([8, by, k.at - now]); return; }
    ws.serializeAttachment(a);
  }
  async fetch(req) {
    if (req.headers.get('x-op')) return new Response(JSON.stringify(await this.data(req.headers.get('x-op'), await req.json())));
    if (req.headers.get('x-heat')) return this.heat(req);
    const uid = req.headers.get('x-uid') || ''; if (!uid) return new Response('auth', { status: 401 });
    if (req.headers.get('x-w3')) return this.w3in(req, uid);
    if (req.headers.get('x-live')) return this.livein(uid);
    const all = this.ctx.getWebSockets(), mine = this.ctx.getWebSockets(uid); if (all.length >= 12) { try { (mine[0] || all[0]).close(4000, 'busy'); } catch (e) {} }
    const pr = new WebSocketPair(); this.ctx.acceptWebSocket(pr[1], [uid]); pr[1].serializeAttachment({ u: uid, t: 0, n: 0, w: 0 });
    if (all.some(w => { const a = w.deserializeAttachment() || {}; return a.u !== uid && a.t; })) pr[1].send('1');
    return new Response(null, { status: 101, webSocket: pr[0], headers: { 'Sec-WebSocket-Protocol': 'rw1' } });
  }
  /* v2.625 ห้อง live: แชตโลก รีแอค และ "อ่านถึงไหน" ของทุกคน • คนละไม่เกิน 5 เครื่อง • รับจากเครื่องแค่ 's' + เวลาที่อ่านถึง */
  /* v2.633 รางวัลวันละครั้งต่อบัญชี เปิดซ้ำได้ของเดิม (กันเน็ตหลุดแล้วของหาย) */
  toy(q) {
    const D = this.ctx.storage.sql, now = Date.now(), day = new Date(now + 252e5).toISOString().slice(0, 10); if (!this.ty) { D.exec('CREATE TABLE IF NOT EXISTS toy(u TEXT PRIMARY KEY, d TEXT, p TEXT) WITHOUT ROWID'); this.ty = 1; }
    const T = toyNow(now), sum = T.P.reduce((a, x) => a + x[0], 0), h = [...D.exec('SELECT d, p FROM toy WHERE u=?', q.uid)][0], base = { ok: true, day, ev: T.n || '', odds: T.P.map(x => [x[1] === 'rw' ? x[2] + ' RW' : x[3], +(x[0] / sum * 100).toFixed(1)]) }; if (h && h.d === day) return Object.assign(base, { p: JSON.parse(h.p), dup: 1 }); if (!q.open) return base;
    let r = crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296 * sum, x = T.P[T.P.length - 1]; for (const z of T.P) { r -= z[0]; if (r < 0) { x = z; break; } } const p = x[1] === 'rw' ? { t: 'rw', n: Math.min(300, x[2]) } : { t: 'item', id: x[2][crypto.getRandomValues(new Uint32Array(1))[0] % x[2].length], n: 1 };
    D.exec('INSERT INTO toy(u,d,p) VALUES(?,?,?) ON CONFLICT(u) DO UPDATE SET d=excluded.d, p=excluded.p', q.uid, day, JSON.stringify(p)); return Object.assign(base, { p });
  }
  /* v2.635 แจ้งเตือนสมาชิกใหม่ + กล่องดำของเครื่อง: เก็บในห้อง 'live' จึงเด้งสดได้และไม่กินโควตาฐานข้อมูล
     ng = คนที่รับแจ้งเตือนได้ (o=1 เจ้าของ) • nv = สมาชิกใหม่ 30 วัน • dr = รายงานเครื่อง 1 แถวต่อคนต่อเครื่องต่อวัน เก็บ 60 วัน */
  ntb() { const D = this.ctx.storage.sql; if (!this.nt) { D.exec('CREATE TABLE IF NOT EXISTS ng(u TEXT PRIMARY KEY, o INTEGER, mu INTEGER, ack INTEGER, at INTEGER) WITHOUT ROWID'); D.exec('CREATE TABLE IF NOT EXISTS nv(u TEXT PRIMARY KEY, t INTEGER, j TEXT) WITHOUT ROWID'); D.exec('CREATE TABLE IF NOT EXISTS dr(id TEXT PRIMARY KEY, u TEXT, t INTEGER, n INTEGER, dn INTEGER, h TEXT, j TEXT) WITHOUT ROWID'); D.exec('CREATE TABLE IF NOT EXISTS dk(u TEXT PRIMARY KEY, t INTEGER) WITHOUT ROWID'); this.nt = 1; } return D; }
  psh(u, m) { const s = JSON.stringify(m); for (const w of this.ctx.getWebSockets(String(u))) try { w.send(s); } catch (e) {} }
  nmst(uid) { const D = this.ntb(), g = [...D.exec('SELECT o,mu,ack FROM ng WHERE u=?', uid)][0]; if (!g) return { can: 0 }; const L = g.mu ? [] : [...D.exec('SELECT u,t,j FROM nv WHERE t>? AND u<>? ORDER BY t DESC LIMIT 20', g.ack, uid)].map(x => ({ u: x.u, t: x.t, ...JSON.parse(x.j) })); return { can: 1, own: g.o ? 1 : 0, on: g.mu ? 0 : 1, L, dg: g.o ? [...D.exec('SELECT COUNT(*) AS c FROM dr WHERE dn=0 AND t>COALESCE((SELECT t FROM dk WHERE u=?),0)', uid)][0].c : 0 }; }
  nm(q) {
    const D = this.ntb(), now = Date.now();
    if (q.a === 'own') { D.exec('INSERT INTO ng(u,o,mu,ack,at) VALUES(?,1,0,?,?) ON CONFLICT(u) DO UPDATE SET o=1', q.uid, now - 864e5, now); return { ok: true, ...this.nmst(q.uid) }; }
    if (q.a === 'mine') return { ok: true, ...this.nmst(q.uid) };
    if (q.a === 'mute') { D.exec('UPDATE ng SET mu=?, ack=? WHERE u=?', q.v ? 1 : 0, now, q.uid); const r = this.nmst(q.uid); this.psh(q.uid, ['nms', r]); return { ok: true, ...r }; }
    if (q.a === 'ack') { D.exec('UPDATE ng SET ack=? WHERE u=? AND ack<?', Math.min(now, q.t), q.uid, Math.min(now, q.t)); return { ok: true }; }
    if (q.a === 'who') return { ok: true, L: [...D.exec('SELECT u,mu,at FROM ng WHERE o=0 ORDER BY at DESC LIMIT 200')].map(x => ({ u: x.u, on: x.mu ? 0 : 1, at: x.at })) };
    if (q.a === 'set') { const had = [...D.exec('SELECT o FROM ng WHERE u=?', q.to)][0]; if (had && had.o) return { ok: true, own: 1 }; if (q.v) { if (!had) { D.exec('INSERT INTO ng(u,o,mu,ack,at) VALUES(?,0,0,?,?)', q.to, now, now); this.psh(q.to, ['nmg', 1]); } } else if (had) { D.exec('DELETE FROM ng WHERE u=?', q.to); this.psh(q.to, ['nmg', 0]); } return { ok: true }; }
    if (q.a === 'hi') { if ([...D.exec('SELECT t FROM nv WHERE u=?', q.uid)][0]) return { ok: true, dup: 1 }; D.exec('INSERT INTO nv(u,t,j) VALUES(?,?,?)', q.uid, now, JSON.stringify(q.d)); D.exec('DELETE FROM nv WHERE t<?', now - 30 * 864e5); for (const g of [...D.exec('SELECT u FROM ng WHERE mu=0')]) if (g.u !== q.uid) this.psh(g.u, ['nm', { u: q.uid, t: now, ...q.d }]); return { ok: true }; }
    return { error: 'bad' };
  }
  dg(q) {
    const D = this.ntb(), now = Date.now();
    if (q.a === 'put') { const id = q.uid + ':' + q.k + ':' + new Date(now + 252e5).toISOString().slice(0, 10), o = [...D.exec('SELECT n,dn,h FROM dr WHERE id=?', id)][0], up = o && o.dn && (q.h.w || 0) > (JSON.parse(o.h).w || 0); /* ปิดงานแล้วเปิดใหม่เองเฉพาะเมื่ออาการหนักขึ้น */ D.exec('INSERT INTO dr(id,u,t,n,dn,h,j) VALUES(?,?,?,1,0,?,?) ON CONFLICT(id) DO UPDATE SET t=excluded.t, n=dr.n+1, dn=CASE WHEN ? THEN 0 ELSE dr.dn END, h=excluded.h, j=excluded.j', id, q.uid, now, JSON.stringify(q.h), q.j, up ? 1 : 0); D.exec('DELETE FROM dr WHERE t<?', now - 60 * 864e5); if ([...D.exec('SELECT COUNT(*) AS c FROM dr')][0].c > 600) D.exec('DELETE FROM dr WHERE id IN (SELECT id FROM dr ORDER BY dn DESC, t ASC LIMIT 60)'); if (!o || up) for (const g of [...D.exec('SELECT u FROM ng WHERE o=1')]) this.psh(g.u, ['dg', { id, u: q.uid, t: now, ...q.h }]); return { ok: true, n: (o ? o.n : 0) + 1 }; }
    if (q.a === 'list') return { ok: true, L: [...D.exec('SELECT id,u,t,n,dn,h FROM dr ORDER BY dn ASC, t DESC LIMIT 120')].map(x => ({ id: x.id, u: x.u, t: x.t, n: x.n, dn: x.dn, ...JSON.parse(x.h) })) };
    if (q.a === 'get') { const x = [...D.exec('SELECT id,u,t,n,dn,h,j FROM dr WHERE id=?', q.id)][0]; return x ? { ok: true, r: { id: x.id, u: x.u, t: x.t, n: x.n, dn: x.dn, ...JSON.parse(x.h), j: x.j } } : { error: 'gone' }; }
    if (q.a === 'ack') { D.exec('INSERT INTO dk(u,t) VALUES(?,?) ON CONFLICT(u) DO UPDATE SET t=excluded.t', q.uid, now); return { ok: true }; }
    if (q.a === 'done' && q.id === '*') { D.exec('UPDATE dr SET dn=1 WHERE dn=0'); return { ok: true }; }
    if (q.a === 'done') { D.exec('UPDATE dr SET dn=? WHERE id=?', q.v ? 1 : 0, q.id); return { ok: true }; }
    return { error: 'bad' };
  }
  /* v2.638 พรีเซ็ตเสียงของนักพากย์ที่แบ่งให้ทุกคน: vp = พรีเซ็ต • vu = ใครใช้วันไหน (นับ 1 ครั้งต่อคนต่อวัน เจ้าของใช้เองไม่นับ) ยอดนิยม = คะแนน 30 วัน */
  vp(q) {
    const D = this.ctx.storage.sql, now = Date.now(), day = Math.floor((now + 252e5) / 864e5); if (!this.vt) { D.exec('CREATE TABLE IF NOT EXISTS vp(id TEXT PRIMARY KEY, u TEXT, n TEXT, b TEXT, j TEXT, t INTEGER, c INTEGER) WITHOUT ROWID'); D.exec('CREATE TABLE IF NOT EXISTS vu(id TEXT, u TEXT, d INTEGER, PRIMARY KEY(id,u,d)) WITHOUT ROWID'); this.vt = 1; }
    if (q.a === 'list') { const H = new Map([...D.exec('SELECT id, COUNT(*) AS c, COUNT(DISTINCT u) AS k FROM vu WHERE d>? GROUP BY id', day - 30)].map(x => [x.id, x])); return { ok: true, L: [...D.exec('SELECT id,u,n,b,j,t,c FROM vp ORDER BY t DESC LIMIT 300')].map(x => ({ id: x.id, u: x.u, n: x.n, b: x.b, p: JSON.parse(x.j), t: x.t, c: x.c, h: (H.get(x.id) || {}).c || 0, k: (H.get(x.id) || {}).k || 0 })) }; }
    if (q.a === 'put') { const o = [...D.exec('SELECT u FROM vp WHERE id=?', q.id)][0]; if (o && o.u !== q.uid) return { error: 'forbidden' }; if (!o && [...D.exec('SELECT COUNT(*) AS c FROM vp WHERE u=?', q.uid)][0].c >= 12) return { error: 'full' }; D.exec('INSERT INTO vp(id,u,n,b,j,t,c) VALUES(?,?,?,?,?,?,0) ON CONFLICT(id) DO UPDATE SET n=excluded.n, b=excluded.b, j=excluded.j, t=excluded.t', q.id, q.uid, q.n, q.b, q.j, now); return { ok: true, id: q.id }; }
    const x = [...D.exec('SELECT u FROM vp WHERE id=?', q.id)][0]; if (!x) return { error: 'gone' };
    if (q.a === 'use') { if (x.u === q.uid || [...D.exec('SELECT d FROM vu WHERE id=? AND u=? AND d=?', q.id, q.uid, day)][0]) return { ok: true, dup: 1 }; D.exec('INSERT INTO vu(id,u,d) VALUES(?,?,?)', q.id, q.uid, day); D.exec('UPDATE vp SET c=c+1 WHERE id=?', q.id); D.exec('DELETE FROM vu WHERE d<?', day - 40); return { ok: true }; }
    if (q.a === 'del') { if (x.u !== q.uid && !q.mod) return { error: 'forbidden' }; D.exec('DELETE FROM vp WHERE id=?', q.id); D.exec('DELETE FROM vu WHERE id=?', q.id); return { ok: true }; }
    return { error: 'bad' };
  }
  /* v2.632 สถิติโควตารายวัน เก็บ 400 วัน */
  qtb() { const D = this.ctx.storage.sql; if (!this.qt) { D.exec('CREATE TABLE IF NOT EXISTS qd(d TEXT PRIMARY KEY, n INTEGER, j TEXT) WITHOUT ROWID'); this.qt = 1; } return D; }
  qday(m) { const D = this.qtb(); D.exec('INSERT INTO qd(d,n,j) VALUES(?,?,?) ON CONFLICT(d) DO UPDATE SET n=excluded.n, j=excluded.j WHERE excluded.n>=qd.n', m.day, m.n, JSON.stringify({ c: m.c, h: m.h || [] })); D.exec('DELETE FROM qd WHERE d<?', new Date(Date.parse(m.day) - 400 * 864e5).toISOString().slice(0, 10)); }
  seenTb() { const D = this.ctx.storage.sql; if (!this.sn) { D.exec('CREATE TABLE IF NOT EXISTS sn(u TEXT PRIMARY KEY, t INTEGER, at INTEGER) WITHOUT ROWID'); this.sn = 1; } return D; }
  livein(uid) {
    const mine = this.ctx.getWebSockets(uid); if (mine.length >= 5) try { mine[0].close(4000, 'busy'); } catch (e) {} if (this.ctx.getWebSockets().length >= 5000) return new Response('full', { status: 503 });
    const pr = new WebSocketPair(); this.ctx.acceptWebSocket(pr[1], [uid]); pr[1].serializeAttachment({ lv: 1, u: uid, t: 0, n: 0, w: 0 }); const D = this.seenTb(), L = [...D.exec('SELECT u,t,at FROM sn WHERE at>? ORDER BY at DESC LIMIT 40', Date.now() - 864e5)], me = [...D.exec('SELECT u,t,at FROM sn WHERE u=?', uid)]; if (me[0] && !L.some(x => x.u === uid)) L.push(me[0]);
    pr[1].send(JSON.stringify(['sl', L.map(x => [x.u, x.t, x.at])])); try { const g = this.nmst(uid); if (g.can) pr[1].send(JSON.stringify(['nms', g])); } catch (e) {} return new Response(null, { status: 101, webSocket: pr[0], headers: { 'Sec-WebSocket-Protocol': 'rw1' } });
  }
  livemsg(ws, m, a) {
    const now = Date.now(); if (now - a.w > 60000) { a.w = now; a.n = 0; } if (++a.n > 40) { try { ws.close(4008, 'rate'); } catch (e) {} return; } const x = /^s(\d{13})$/.exec(String(m)), t = x ? Math.min(+x[1], now + 60000) : 0; if (!t || t <= (a.t || 0)) return ws.serializeAttachment(a);
    a.t = t; ws.serializeAttachment(a); const D = this.seenTb(), o = [...D.exec('SELECT t FROM sn WHERE u=?', a.u)][0]; if (o && o.t >= t) return; D.exec('INSERT INTO sn(u,t,at) VALUES(?,?,?) ON CONFLICT(u) DO UPDATE SET t=excluded.t, at=excluded.at', a.u, t, now); const s = JSON.stringify(['sn', a.u, t, now]); for (const w of this.ctx.getWebSockets()) try { w.send(s); } catch (e) {}
  }
  tell(uid, skip) { const on = this.ctx.getWebSockets(uid).some(w => w !== skip && (w.deserializeAttachment() || {}).t) ? '1' : '0'; for (const w of this.ctx.getWebSockets()) { const a = w.deserializeAttachment() || {}; if (a.u !== uid) try { w.send(on); } catch (e) {} } }
  webSocketMessage(ws, m) {
    { const a = ws.deserializeAttachment(); if (a && a.w3) return this.w3msg(ws, m, a); if (a && a.lv) return this.livemsg(ws, m, a); }
    if (m !== '1' && m !== '0') return; const a = ws.deserializeAttachment() || {}, now = Date.now(); if (now - a.w > 10000) { a.w = now; a.n = 0; } if (++a.n > 60) { try { ws.close(4008, 'rate'); } catch (e) {} return; }
    const t = m === '1' ? 1 : 0, ch = a.t !== t; a.t = t; ws.serializeAttachment(a); if (ch) this.tell(a.u);
  }
  webSocketClose(ws) { const a = ws.deserializeAttachment() || {}; if (a.lv) { try { ws.close(); } catch (e) {} return; } if (a.w3) { if (a.on) this.w3all([4, a.i], ws); if (a.pt) { /* v2.645 หลุดหรืออัปเดตแอปแล้วกลับมาใน 2 นาที = กลับเข้าปาร์ตี้เดิม */ const lp = this.lp || (this.lp = new Map()), n9 = Date.now(); if (lp.size > 200) lp.clear(); lp.set(a.u, [a.pt, n9]); for (const w of this.ctx.getWebSockets()) { const b = w.deserializeAttachment() || {}; if (w !== ws && b.pt === a.pt) lp.set(b.u, [a.pt, n9]); } const M = this.ctx.getWebSockets().filter(w => w !== ws && (w.deserializeAttachment() || {}).pt === a.pt), I = M.map(w => w.deserializeAttachment().i); M.forEach(w => { try { if (M.length === 1) { const z = w.deserializeAttachment(); z.pt = 0; w.serializeAttachment(z); } w.send(JSON.stringify([12, M.length === 1 ? [] : I])); } catch (e) {} }); } if (this.pos) this.pos.delete(a.i); try { ws.close(); } catch (e) {} return; } if (a.t) this.tell(a.u, ws); try { ws.close(); } catch (e) {} }
  webSocketError(ws) { this.webSocketClose(ws); }
}
/* แชตในโลก: ไม่ให้แปะลิงก์ เบอร์ ไอดีติดต่อ และคำทางเพศ/เหยียด (มีเด็กเล่นด้วย) */
const W3BAD = /(https?:|www\.|\.(com|net|org|me|gg|io|co|th|link)\b|line\s*id|ไอดีไลน์|แอดไลน์|(\d[\s.-]?){8,}|porn|sex|hentai|nude|fuck|nigg|เปลือย|โป๊|เย็ด|ควย|หีสวย|เซ็กส์|ลามก|ขายตัว|นัดเยส)/i;
async function rtOpen(req, env) {
  if (req.headers.get('Origin') !== ORIGIN) return J({ error: 'origin' }, 403); if (!env.ROOM) return J({ error: 'off' }, 503);
  { const g = await hit('rt:' + (req.headers.get('CF-Connecting-IP') || 'x'), 40, 60); if (!g.ok) return TOO(g.retry); }
  const room = new URL(req.url).searchParams.get('room') || '', w3 = room === 'w3', lv = room === 'live', m = /^([A-Za-z0-9]{2,128})_([A-Za-z0-9]{2,128})$/.exec(room); if (!w3 && !lv && (!m || !(m[1] < m[2]))) return J({ error: 'room' }, 400);
  /* token อยู่ใน Sec-WebSocket-Protocol ไม่อยู่ใน URL จะได้ไม่ติดไปใน log */
  const tok = (req.headers.get('Sec-WebSocket-Protocol') || '').split(',').map(x => x.trim()).filter(x => x && x !== 'rw1')[0] || ''; if (!tok) return J({ error: 'auth' }, 401);
  const lk = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${env.WEB_API_KEY || WEB_API_KEY}`, { method: 'POST', headers: { 'Content-Type': 'application/json', Referer: ORIGIN + '/' }, body: JSON.stringify({ idToken: tok }) });
  const u = lk.ok && ((await lk.json()).users || [])[0]; if (!u) return J({ error: 'auth' }, 401);
  if (lv) return env.ROOM.get(env.ROOM.idFromName('live')).fetch(new Request('https://room/', { headers: { Upgrade: 'websocket', 'x-uid': u.localId, 'x-live': '1' } }));
  if (w3) {
    /* ชื่อเอาจากโปรไฟล์จริง กันแอบอ้าง • บัญชีที่ถูกระงับเข้าไม่ได้ */
    let nm = ''; try { const [p, b] = await Promise.all([fsGet('users/' + u.localId, tok), fsGet('roles/' + u.localId, tok)]); if (p.ok) { const d = fsDoc(await p.json()).d; nm = mTxt(d.displayName || d.username, 24); } if (b.ok && fsDoc(await b.json()).d.role === 'banned') return J({ error: 'banned' }, 403); } catch (e) {}
    for (let i = 1; i <= 12; i++) { const r = await env.ROOM.get(env.ROOM.idFromName('w3:' + i)).fetch(new Request('https://room/', { headers: { Upgrade: 'websocket', 'x-uid': u.localId, 'x-w3': '1', 'x-ix': String(i), 'x-nm': encodeURIComponent(nm) } })); if (r.status !== 409) return r; } return J({ error: 'full' }, 503);
  }
  if (u.localId !== m[1] && u.localId !== m[2]) return J({ error: 'room' }, 403);
  return env.ROOM.get(env.ROOM.idFromName(room)).fetch(new Request('https://room/', { headers: { Upgrade: 'websocket', 'x-uid': u.localId } }));
}
export default {
  async fetch(req, env) {
    if ((req.headers.get('Upgrade') || '').toLowerCase() === 'websocket') return rtOpen(req, env);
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

    if (op === 'catalog') { /* v2.290 แคตตาล็อกตลาดน้อง (ต้องล็อกอิน) */
      { const g = await hit('catalog:' + uid, 20, 600); if (!g.ok) return TOO(g.retry); }
      if (body.have === CATALOG.v) return J({ ok: true, same: true, v: CATALOG.v });
      return J(Object.assign({ ok: true }, CATALOG));
    }
    if (op === 'wcsend' || op === 'wcpull') return wcOp(op, body, uid, env); /* v2.372 สะพานแชตโลก ↔ Discord */
    if (op === 'safe') { const g = await hit('safe:' + uid, 60, 600); if (!g.ok) return TOO(g.retry); return safeOp(body, J); } /* v2.548 ตรวจลิงก์อันตราย */
    if (op === 'pack') return packOp(body, tok, uid, env); /* v2.565 */
    if (op === 'bump') return bumpOp(body, tok, uid, env); /* v2.585 */
    if (op === 'pres') return presOp(body, uid, env); /* v2.585 */
    if (op === 'lyr' || op === 'lyrai') return lyrOp(op, body, u, tok, env);
    if (op === 'coin') return coinOp(u, tok, env, body); /* v2.603 */
    if (op === 'lufs') { if (!env.ROOM) return J({ error: 'off' }, 503); { const g = await hit('lufs:' + uid, 90, 600); if (!g.ok) return TOO(g.retry); } const K = /^yuko\/[A-Za-z0-9_\/-]{4,136}$/, p = body.put; if (Array.isArray(p)) { const l = Number(p[1]), k = Number(p[2]); if (!K.test(p[0]) || !(l >= -60 && l <= 0) || !(k >= 0 && k <= 2)) return J({ error: 'bad' }, 400); return J(await room(env, 'meter', 'lufs', { put: [p[0], l, k] })); } return J(await room(env, 'meter', 'lufs', { get: (Array.isArray(body.get) ? body.get : []).map(String).filter(x => K.test(x)).slice(0, 100) })); }
    if (op === 'mkt') return mktOp(body, u, tok, env); /* v2.587 */
    if (op === 'feeds') return feedsOp(body, tok, env); /* v2.585 */
    if (op === 'feed') return feedOp(body, tok, env); /* ไม่ใช้ rl: แคช 60 วิกันถล่มอยู่แล้ว */

    if (op === 'heat') { /* v2.584 */
      if (!env.ROOM) return J({ error: 'off' }, 503); { const g = await hit('heat:' + uid, LIM.heat[0], LIM.heat[1]); if (!g.ok) return TOO(g.retry); }
      const q = heatIn(body); if (!q) return J({ error: 'bad' }, 400); if (q.b) { const g = await hit('hw:' + uid + ':' + q.k, 4, 3600); if (!g.ok) { q.b = null; q.f = 0; } } /* คนเดียวดันยอดคลิปเดียวไม่ได้ */
      const r = await env.ROOM.get(env.ROOM.idFromName('heat:' + q.k)).fetch(new Request('https://room/heat', { method: 'POST', headers: { 'x-heat': '1' }, body: JSON.stringify({ b: q.b, f: q.f }) })); return J(await r.json());
    }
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
      if (x.protocol !== 'https:' || !(pvSite(x.hostname) || pvPublic(url))) return J({ error: 'unsupported' }, 400);
      url = x.toString(); const ck = new Request('https://pv.cache/v2/' + encodeURIComponent(url)); const c = caches.default; const hit = await c.match(ck);
      if (hit) return new Response(hit.body, { headers: { ...cors, 'Content-Type': 'application/json' } });
      const o = await pvBuild(url); if (!o) return J({ error: 'unsupported' }, 400);
      const res = new Response(JSON.stringify({ ok: true, ...o }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=21600' } });
      if (o.title) { try { await c.put(ck, res.clone()); } catch (e) {} } /* ไม่จำผลว่าง จะได้ลองใหม่ได้ */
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

    if (op === 'toy') { if (!env.ROOM) return J({ error: 'off' }, 503); { const g = await hit('toy:' + uid, 40, 600); if (!g.ok) return TOO(g.retry); } return J(await room(env, 'meter', 'toy', { uid, open: body.a === 'open' ? 1 : 0 })); } /* v2.633 โลโก้ของเล่น */
    if (op === 'nm') { /* v2.635 สมาชิกใหม่: อายุบัญชียึดจากระบบล็อกอิน ปลอมจากเครื่องไม่ได้ • ให้/ถอนสิทธิ์ได้เฉพาะเจ้าของ */
      if (!env.ROOM) return J({ error: 'off' }, 503); { const g = await hit('nm:' + uid, 60, 600); if (!g.ok) return TOO(g.retry); } const a = String(body.a || ''), q = { a, uid };
      if (a === 'hi') { if (!(Date.now() - Number(u.createdAt || 0) < 1728e5)) return J({ ok: true, old: 1 }); const av = String(body.av || ''); q.d = { n: mTxt(body.n, 40) || 'สมาชิกใหม่', un: String(body.un || '').replace(/[^\w.]/g, '').slice(0, 30), av: /^https:\/\/[^\s"'<>]{4,290}$/.test(av) ? av : '' }; }
      else if (a === 'own' || a === 'who' || a === 'set') { if (!(await mOwn(u, tok, env))) return J({ error: 'forbidden' }, 403); if (a === 'set') { q.to = String(body.to || ''); q.v = body.v ? 1 : 0; if (!/^[A-Za-z0-9]{2,128}$/.test(q.to)) return J({ error: 'bad' }, 400); } }
      else if (a === 'mute') q.v = body.v ? 1 : 0; else if (a === 'ack') q.t = mInt(body.t, 0, 9e15); else if (a !== 'mine') return J({ error: 'bad' }, 400);
      return J(await room(env, 'live', 'nm', q));
    }
    if (op === 'vp') { /* v2.638 พรีเซ็ตเสียงสาธารณะ: แบ่งได้เฉพาะนักพากย์ที่ได้รับสิทธิ์ ใช้ได้ทุกคนที่เข้าสตูดิโอ */
      if (!env.ROOM) return J({ error: 'off' }, 503); { const g = await hit('vp:' + uid, 60, 600); if (!g.ok) return TOO(g.retry); } const a = String(body.a || ''), q = { a, uid, id: String(body.id || '') }; if (!['list', 'put', 'use', 'del'].includes(a) || (a !== 'list' && !/^[a-z0-9]{4,24}$/.test(q.id))) return J({ error: 'bad' }, 400);
      if (a === 'put') {
        q.n = mTxt(body.n, 24); q.b = mTxt(body.b, 40); if (q.n.length < 2 || W3BAD.test(q.n)) return J({ error: 'name' }, 400); const c = {}; for (const [k, v] of Object.entries(body.p && typeof body.p === 'object' ? body.p : {}).slice(0, 14)) if (/^[a-z]{2,4}$/.test(k) && v && typeof v === 'object') { c[k] = {}; for (const [x, y] of Object.entries(v).slice(0, 48)) if (/^[a-z]{1,2}$/.test(x) && ((typeof y === 'number' && Number.isFinite(y) && Math.abs(y) < 1e5) || (typeof y === 'string' && /^[a-z]{1,8}$/.test(y)))) c[k][x] = y; } { const B = body.p && body.p.eq && body.p.eq.B; if (Array.isArray(B)) { c.eq = c.eq || {}; c.eq.B = B.slice(0, 12).filter(x => x && typeof x === 'object').map(x => { const o = {}; for (const [k, v] of Object.entries(x).slice(0, 14)) if (/^[a-z]{1,2}$/.test(k) && ((typeof v === 'number' && Number.isFinite(v) && Math.abs(v) < 1e5) || (typeof v === 'string' && /^[a-z]{1,3}$/.test(v)))) o[k] = v; return o; }); } } if (!Object.keys(c).length) return J({ error: 'bad' }, 400); q.j = JSON.stringify(c);
        let ok = await mOwn(u, tok, env); if (!ok) { const r = await fsGet('roles/' + uid, tok), f = r.ok ? (await r.json()).fields || {} : {}; ok = ['creator', 'voice'].includes(f.role && f.role.stringValue) || (await fsGet('voiceActors/' + uid, tok)).ok; } if (!ok) return J({ error: 'forbidden' }, 403);
      }
      if (a === 'del' && body.mod) q.mod = ['owner', 'admin'].includes(await isStaff(u, tok, env, false)) || await mOwn(u, tok, env) ? 1 : 0; return J(await room(env, 'meter', 'vp', q));
    }
    if (op === 'diag') { /* v2.635 กล่องดำ: ใครก็ส่งของตัวเองได้ อ่านได้เฉพาะเจ้าของ */
      if (!env.ROOM) return J({ error: 'off' }, 503); const a = String(body.a || '');
      if (a === 'put') { const g = await hit('diag:' + uid, 8, 3600); if (!g.ok) return TOO(g.retry); const j = String(body.j || ''); if (!j || j.length > 48000) return J({ error: 'big' }, 400); try { JSON.parse(j); } catch (e) { return J({ error: 'bad' }, 400); } const h = body.h || {}; return J(await room(env, 'live', 'dg', { a, uid, k: String(body.k || 'x').replace(/[^\w]/g, '').slice(0, 12) || 'x', j, h: { m: mTxt(h.m, 60), s: mTxt(h.s, 120), v: mTxt(h.v, 12), w: mInt(h.w, 0, 3) } })); }
      if (!(await mOwn(u, tok, env))) return J({ error: 'forbidden' }, 403); if (!['list', 'get', 'done', 'ack'].includes(a)) return J({ error: 'bad' }, 400); return J(await room(env, 'live', 'dg', { a, uid, id: String(body.id || '').slice(0, 180), v: body.v ? 1 : 0 }));
    }
    if (op === 'quotalog') { if (!env.ROOM) return J({ error: 'off' }, 503); if (!(await mOwn(u, tok, env))) return J({ error: 'forbidden' }, 403); return J(await room(env, 'meter', 'qdays', {})); }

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
      if (!mpid || /\/_ref$/.test(mpid) || !/^yuko\/chat\/[A-Za-z0-9]+\//.test(mpid)) return J({ ok: true, skipped: 'nofile' });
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
