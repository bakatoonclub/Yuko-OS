p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mod = r"""    // ===== v2.268 การ์ดพรีวิวลิงก์ในโพสต์ (YouTube/TikTok/Instagram/Facebook/X/Spotify ฯลฯ) ผ่าน Worker op:preview =====
    (function () {
      const WK = 'https://yuko-media-app.tetsuyatabasa.workers.dev';
      const SITES = { 'youtube.com': ['YouTube', '#ef4444', '▶'], 'youtu.be': ['YouTube', '#ef4444', '▶'], 'tiktok.com': ['TikTok', '#22d3ee', '♪'], 'instagram.com': ['Instagram', '#ec4899', '◎'], 'facebook.com': ['Facebook', '#3b82f6', 'f'], 'fb.watch': ['Facebook', '#3b82f6', 'f'], 'fb.com': ['Facebook', '#3b82f6', 'f'], 'x.com': ['X', '#e2e8f0', '𝕏'], 'twitter.com': ['X', '#e2e8f0', '𝕏'], 'spotify.com': ['Spotify', '#22c55e', '♫'], 'vimeo.com': ['Vimeo', '#38bdf8', '▶'], 'twitch.tv': ['Twitch', '#a855f7', '▶'], 'soundcloud.com': ['SoundCloud', '#f97316', '♫'], 'pinterest.com': ['Pinterest', '#ef4444', 'P'], 'reddit.com': ['Reddit', '#f97316', 'r'], 'line.me': ['LINE', '#22c55e', 'L'], 'discord.gg': ['Discord', '#6366f1', 'D'], 'github.com': ['GitHub', '#e2e8f0', '⌘'] };
      const RX = new RegExp('https:\\/\\/[^\\s<>"]+', 'g');
      const MEM = new Map(), INF = new Map(); const LK = 'rw_lpv_v1';
      let meta = {}; try { meta = JSON.parse(localStorage.getItem(LK) || '{}') || {}; } catch (e) { meta = {}; }
      const saveMeta = function () { try { const ks = Object.keys(meta); if (ks.length > 80) ks.sort(function (a, b) { return meta[a].t - meta[b].t; }).slice(0, ks.length - 80).forEach(function (k) { delete meta[k]; }); localStorage.setItem(LK, JSON.stringify(meta)); } catch (e) {} };
      function siteOf(u) { try { const h = new URL(u).hostname.toLowerCase(); for (const d in SITES) { if (h === d || h.slice(-(d.length + 1)) === '.' + d) return SITES[d]; } } catch (e) {} return null; }
      function ytId(u) { try { const x = new URL(u); if (x.hostname.indexOf('youtu.be') >= 0) return x.pathname.slice(1, 12); if (x.searchParams.get('v')) return x.searchParams.get('v').slice(0, 11); const m = x.pathname.split('/'); const i = m.indexOf('shorts'); if (i >= 0) return (m[i + 1] || '').slice(0, 11); } catch (e) {} return ''; }
      function css() {
        if (document.getElementById('rwLpvCss')) return; const c = document.createElement('style'); c.id = 'rwLpvCss';
        c.textContent = '.rwLpv{display:block;margin:8px 0 2px;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.12);background:linear-gradient(160deg,rgba(30,27,75,.75),rgba(15,23,42,.9));text-decoration:none;color:#fff;transition:scale .2s,box-shadow .2s;animation:rwpIn .35s both}.rwLpv:hover{box-shadow:0 0 0 1px var(--sc),0 8px 26px -10px var(--sc)}.rwLpv:active{scale:.985}'
          + '.rwLpv .th{position:relative;aspect-ratio:16/9;background:#0b1020 center/cover no-repeat;display:flex;align-items:center;justify-content:center}.rwLpv .th.sq{aspect-ratio:auto;height:90px}.rwLpv .pl{width:54px;height:54px;border-radius:50%;background:rgba(0,0,0,.55);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;font-size:22px;border:2px solid rgba(255,255,255,.7)}'
          + '.rwLpv .bd{padding:9px 12px 11px}.rwLpv .st{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:800;letter-spacing:.04em;color:var(--sc)}.rwLpv .st i{font-style:normal;width:16px;height:16px;border-radius:5px;background:var(--sc);color:#0b1020;display:inline-flex;align-items:center;justify-content:center;font-size:10px}'
          + '.rwLpv .tt{font-size:13.5px;font-weight:700;line-height:1.4;margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.rwLpv .au{font-size:11.5px;color:#94a3b8;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rwLpv .sk{height:12px;border-radius:6px;background:linear-gradient(90deg,rgba(255,255,255,.06),rgba(255,255,255,.14),rgba(255,255,255,.06));background-size:200% 100%;animation:rwLpS 1.2s linear infinite;margin-top:6px}@keyframes rwLpS{to{background-position:-200% 0}}';
        document.head.appendChild(c);
      }
      function paint(card, u, d) {
        const sc = siteOf(u); const yt = sc && sc[0] === 'YouTube' ? ytId(u) : ''; const thumb = (d && d.thumb) || (yt ? 'https://i.ytimg.com/vi/' + encodeURIComponent(yt) + '/hqdefault.jpg' : '');
        const video = /YouTube|TikTok|Vimeo|Twitch|Facebook|Instagram/.test(sc[0]);
        const host = (function () { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } })();
        card.innerHTML = (thumb ? '<div class="th" style="background-image:url(&quot;' + escapeHtml(thumb).replace(/\(/g, '%28').replace(/\)/g, '%29') + '&quot;)">' + (video ? '<span class="pl">' + sc[2] + '</span>' : '') + '</div>' : '')
          + '<div class="bd"><span class="st"><i>' + sc[2] + '</i>' + escapeHtml(sc[0]) + '</span>'
          + (d === null ? '<div class="sk" style="width:85%"></div><div class="sk" style="width:55%"></div>' : '<div class="tt">' + escapeHtml((d && d.title) || ('เปิดดูบน ' + sc[0])) + '</div><div class="au">' + escapeHtml((d && d.author) || host) + '</div>') + '</div>';
      }
      async function load(u) {
        if (MEM.has(u)) return MEM.get(u); if (INF.has(u)) return INF.get(u);
        const pr = (async function () {
          const m = meta[u]; const C = window.YukoCloud;
          if (!(C && C.ready && C.user && C.user.getIdToken)) return m || { title: '', author: '' };
          try {
            const tok = await C.user.getIdToken(); const r = await fetch(WK, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ op: 'preview', url: u }) });
            if (!r.ok) return m || { title: '', author: '' }; const j = await r.json(); if (!j || !j.ok) return m || { title: '', author: '' };
            const d = { title: String(j.title || '').slice(0, 160), author: String(j.author || '').slice(0, 80), thumb: String(j.thumb || '').indexOf('data:image/') === 0 ? j.thumb : '' };
            MEM.set(u, d); meta[u] = { title: d.title, author: d.author, t: Date.now() }; saveMeta(); return d;
          } catch (e) { return m || { title: '', author: '' }; }
        })();
        INF.set(u, pr); try { return await pr; } finally { INF.delete(u); }
      }
      const io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) { es.forEach(function (en) { if (!en.isIntersecting) return; io.unobserve(en.target); const c = en.target, u = c.getAttribute('href'); load(u).then(function (d) { if (c.isConnected) paint(c, u, d); }); }); }, { rootMargin: '300px 0px' }) : null;
      function scan() {
        try {
          if (document.hidden) return;
          document.querySelectorAll('#feedPostsList article[data-pid], #pfTimelinePosts article[data-pid], #mpPostsList article[data-pid]').forEach(function (a) {
            if (a.getAttribute('data-lpv')) return; a.setAttribute('data-lpv', '1'); const p = a.querySelector('p.whitespace-pre-wrap'); if (!p) return;
            const urls = (p.textContent || '').match(RX) || []; let u = ''; for (let i = 0; i < urls.length; i++) { const x = urls[i].replace(/[),.!?\]]+$/, ''); if (siteOf(x)) { u = x; break; } } if (!u) return;
            css(); const c = document.createElement('a'); c.className = 'rwLpv'; c.href = u; c.target = '_blank'; c.rel = 'noopener noreferrer'; c.style.setProperty('--sc', siteOf(u)[1]);
            c.addEventListener('click', function (e) { e.stopPropagation(); });
            const m = MEM.get(u) || meta[u]; paint(c, u, m || null); p.insertAdjacentElement('afterend', c);
            if (!MEM.has(u)) { if (io) io.observe(c); else load(u).then(function (d) { if (c.isConnected) paint(c, u, d); }); }
          });
        } catch (e) {}
      }
      setInterval(scan, 1500); setTimeout(scan, 800);
      window.rwLinkPreview = { scan: scan, site: siteOf };
    })();
"""
anchor="    // ===== v2.267"
if s.count(anchor)!=1:
    anchor="    // ===== v2.266 หน้าต่างไม่ล้นจอ"
rep(anchor, mod+anchor)
s=s.replace("const APP_VERSION = '2.267.1';","const APP_VERSION = '2.268.0';")
k="      { v: '2.267.1',"; assert s.count(k)==1
s=s.replace(k,"      { v: '2.268.0', date: '2026-12-20', how: ['โพสต์ที่มีลิงก์ YouTube TikTok Instagram Facebook X Spotify และอื่นๆ จะขึ้นเป็นการ์ดตัวอย่างสวยๆ มีภาพปก ชื่อคลิป และช่อง แตะเพื่อเปิดดูได้ทันที'], pub: ['ลิงก์ในโพสต์ขึ้นเป็นการ์ดตัวอย่าง'], items: ['ลิงก์ YouTube TikTok Instagram Facebook ในโพสต์ขึ้นเป็นการ์ดตัวอย่างพร้อมภาพปก'] },\n"+k)
open(p,'w',encoding='utf-8').write(s)
print('ok')
