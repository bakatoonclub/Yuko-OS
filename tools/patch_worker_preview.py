p='tools/worker/delete-video.js'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("//   { op:'usage' }","//   { op:'preview', url }          พรีวิวลิงก์ (YouTube/TikTok/Instagram/Facebook/X/Spotify ฯลฯ) → {site,title,author,thumb(dataURL),desc} — v2.256\n//   { op:'usage' }")
helpers = r"""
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
"""
rep("const IMG_BAD =", helpers+"const IMG_BAD =")
op = r"""    if (op === 'preview') {
      if (!rl(uid)) return J({ error: 'rate' }, 429);
      let url = String(body.url || '').trim().slice(0, 500); let x; try { x = new URL(url); } catch (e) { return J({ error: 'bad' }, 400); }
      if (x.protocol !== 'https:' || !pvSite(x.hostname)) return J({ error: 'unsupported' }, 400);
      url = x.toString(); const ck = new Request('https://pv.cache/' + encodeURIComponent(url)); const c = caches.default; const hit = await c.match(ck);
      if (hit) return new Response(hit.body, { headers: { ...cors, 'Content-Type': 'application/json' } });
      const o = await pvBuild(url); if (!o) return J({ error: 'unsupported' }, 400);
      const res = new Response(JSON.stringify({ ok: true, ...o }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=21600' } });
      try { await c.put(ck, res.clone()); } catch (e) {}
      return new Response(res.body, { headers: { ...cors, 'Content-Type': 'application/json' } });
    }

"""
rep("    if (op === 'img') {", op+"    if (op === 'img') {")
open(p,'w',encoding='utf-8').write(s)
