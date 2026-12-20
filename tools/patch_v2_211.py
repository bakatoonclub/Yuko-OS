p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep('<article data-pid="${p.id}" class="glass rounded-2xl p-4 space-y-2.5 border border-slate-800/90">',
    '<article data-pid="${p.id}" class="glass rounded-2xl p-4 space-y-2.5 border border-slate-800/90${window.rwOfficial && window.rwOfficial(p) ? \' rw-official\' : \'\'}">${window.rwOfficial && window.rwOfficial(p) ? \'<div class="rw-off-rib"><span>👑 ประกาศจากเจ้าของระบบ</span><span class="rw-off-sub">บัญชีทางการ</span></div>\' : \'\'}')
rep("      const q = out.slice(); while (q.length) {","      const q = out.slice(); while (q.length) {")  # sanity anchor
rep("      const out = sortFeedByAffinity0(posts, cu); const res = [], later = [];",
    "      const out0 = sortFeedByAffinity0(posts, cu); const res = [], later = [];\n      // v2.211 โพสต์ทางการของเจ้าของระบบ (ภายใน 3 วัน) ขึ้นบนสุดเสมอ ใหม่สุดก่อน\n      const offs = out0.filter(x => window.rwOfficial && window.rwOfficial(x) && Date.now() - (x.ts || 0) < 259200000).sort((a, b) => (b.ts || 0) - (a.ts || 0));\n      const out = offs.concat(out0.filter(x => !offs.includes(x)));")
mod = r"""    // ===== v2.211 โพสต์ทางการของเจ้าของระบบ: ป้ายเด่น + ขึ้นบนสุด + แจ้งเตือนทุกคน =====
    window.rwOfficial = function (p) {
      try {
        const u = (state.users || []).find(x => x.id === p.authorId); if (!u) return false;
        const C = window.YukoCloud; const uid = u.cloudUid || (u.id === state.currentUserId && C && C.user ? C.user.uid : '');
        if (!uid) return false;
        const V = (window.YUKO_VERIFIED || {})[uid];
        return (window.YUKO_RANKS || {})[uid] === 'owner' || !!(V && V.label === 'เจ้าของระบบ');
      } catch (e) { return false; }
    };
    (function () {
      const st = document.createElement('style');
      st.textContent = '.rw-official{border:1px solid rgba(251,191,36,.75)!important;box-shadow:0 0 0 1px rgba(251,191,36,.25),0 12px 40px rgba(245,158,11,.20);background-image:linear-gradient(135deg,rgba(251,191,36,.12),rgba(236,72,153,.07) 55%,transparent);position:relative;overflow:hidden}.rw-official::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.10) 50%,transparent 60%);transform:translateX(-120%);animation:rwOffShine 5s ease-in-out infinite}@keyframes rwOffShine{0%,70%{transform:translateX(-120%)}100%{transform:translateX(120%)}}.rw-off-rib{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:-4px -4px 6px;padding:6px 10px;border-radius:12px;background:linear-gradient(90deg,#f59e0b,#f472b6);color:#1c1203;font-weight:800;font-size:12px}.rw-off-sub{font-size:10px;font-weight:700;background:rgba(0,0,0,.18);padding:2px 8px;border-radius:999px;color:#fff}';
      document.head.appendChild(st);
    })();
    window.rwOffCheck = function () {
      try {
        const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu) return;
        let seen = []; try { seen = JSON.parse(localStorage.getItem('rw_off_seen') || '[]'); } catch (e) {}
        const now = Date.now();
        const fresh = (state.feedPosts || []).filter(p => p && p.id && p.authorId !== cu.id && now - (p.ts || 0) < 259200000 && !seen.includes(p.id) && window.rwOfficial(p)).sort((a, b) => (b.ts || 0) - (a.ts || 0));
        if (!fresh.length) return;
        if (!seen.length && !localStorage.getItem('rw_off_init')) { localStorage.setItem('rw_off_init', '1'); }
        const top = fresh[0];
        fresh.slice(0, 3).forEach(p => { try { pushSystemNotification({ type: 'system', toUserId: cu.id, fromId: p.authorId, fromName: '👑 เจ้าของระบบ', fromAvatar: '', title: '👑 ประกาศจากเจ้าของระบบ', body: String(p.text || 'มีโพสต์ใหม่').slice(0, 90), targetPostId: p.id, playSound: false }); } catch (e) {} });
        fresh.forEach(p => seen.push(p.id)); try { localStorage.setItem('rw_off_seen', JSON.stringify(seen.slice(-60))); } catch (e) {}
        document.getElementById('rwOffBanner')?.remove();
        const d = document.createElement('div'); d.id = 'rwOffBanner';
        d.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:calc(10px + env(safe-area-inset-top));z-index:9460;width:min(94vw,420px);border-radius:18px;padding:12px 14px;color:#1c1203;background:linear-gradient(90deg,#fbbf24,#f472b6);box-shadow:0 14px 40px rgba(0,0,0,.5);display:flex;gap:10px;align-items:center';
        d.innerHTML = '<div style="font-size:26px">👑</div><div style="flex:1;min-width:0"><div style="font-weight:800;font-size:13px">ประกาศจากเจ้าของระบบ' + (fresh.length > 1 ? ' (' + fresh.length + ' โพสต์ใหม่)' : '') + '</div><div style="font-size:12px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + escapeHtml(String(top.text || 'มีโพสต์ใหม่').slice(0, 70)) + '</div></div><button type="button" data-offgo="' + escapeHtml(top.id) + '" style="background:#1c1203;color:#fff;font-weight:800;font-size:12px;border-radius:12px;padding:8px 12px">ดู</button><button type="button" data-offx="1" style="font-size:16px;padding:4px 6px">✕</button>';
        document.body.appendChild(d); try { if (navigator.vibrate) navigator.vibrate([60, 40, 60]); } catch (e) {}
        setTimeout(() => d.remove(), 15000);
      } catch (e) {}
    };
    document.addEventListener('click', (e) => {
      const g = e.target.closest && e.target.closest('[data-offgo],[data-offx]'); if (!g) return;
      document.getElementById('rwOffBanner')?.remove();
      if (g.dataset.offgo) { try { switchTab('home'); } catch (er) {} setTimeout(() => { const a = document.querySelector('[data-pid="' + g.dataset.offgo + '"]'); if (a) a.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 350); }
    });
    setTimeout(() => {
      const f = window.renderFeedPosts;
      if (typeof f === 'function' && !f.__rwOff) { const w = function () { const r = f.apply(this, arguments); setTimeout(window.rwOffCheck, 400); return r; }; w.__rwOff = 1; window.renderFeedPosts = w; }
    }, 3000);
    setInterval(() => { if (document.visibilityState === 'visible') window.rwOffCheck(); }, 60000);
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.210.0';","const APP_VERSION = '2.211.0';")
rep("      { v: '2.210.0',","      { v: '2.211.0', date: '2026-12-20', how: ['โพสต์ของเจ้าของระบบ: การ์ดขอบทองมีริบบิน 👑 ประกาศจากเจ้าของระบบ + บัญชีทางการ เด่นกว่าโพสต์อื่น', 'ขึ้นบนสุดของฟีดทุกคนเป็นเวลา 3 วัน', 'ทุกคนที่เปิดแอปจะมีแถบทองเด้งขึ้นพร้อมปุ่ม ดู และมีแจ้งเตือนในกระดิ่ง (แจ้งตอนเปิดแอปอยู่ — ถ้าปิดแอปต้องใช้ Push ซึ่งยังไม่มี)'], pub: ['โพสต์ทางการของเจ้าของระบบเด่นชัด และแจ้งทุกคน'], items: ['rwOfficial / rwOffCheck / .rw-official'] },\n      { v: '2.210.0',")
open(p,'w',encoding='utf-8').write(s)
