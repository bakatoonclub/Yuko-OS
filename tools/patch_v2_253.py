p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mod = r"""    // ===== v2.253 เดสก์ท็อป: ลากย้าย/จัดวางหน้าต่างเองได้ (การ์ดแผงซ้าย-ขวา + ตลาดสัตว์เลี้ยง) — ดับเบิลคลิกหัวการ์ดเพื่อคืนที่เดิม =====
    (function () {
      const KEY = 'rw_dpos_v1';
      function desk() { return document.body.classList.contains('rw-deskon') && window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches; }
      function ld() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
      function sv(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
      const css = document.createElement('style'); css.id = 'rwDragCss';
      css.textContent = 'body.rw-deskon .rwdc>h4{cursor:grab;user-select:none}body.rw-deskon .rwdc.rwmv{position:fixed!important;z-index:30;box-shadow:0 18px 40px -12px rgba(0,0,0,.7)}body.rw-deskon .rwdc.rwdr{cursor:grabbing;z-index:60;scale:1.02;transition:none!important}body.rw-deskon .rwdc.rwmv{transition:box-shadow .2s}#rwMk .mkh{cursor:grab}@media(hover:none){#rwMk .mkh{cursor:auto}}';
      document.head.appendChild(css);
      function keyOf(c) { const h = c.querySelector('h4'); return (c.id || (c.parentNode && c.parentNode.id) || 'x') + ':' + (h ? h.textContent.trim().slice(0, 12) : '?'); }
      function clampXY(x, y, w, h) { return [Math.max(0, Math.min(window.innerWidth - Math.min(w, 120), x)), Math.max(0, Math.min(window.innerHeight - 40, y))]; }
      function applyPos(c, p) { const r = c.getBoundingClientRect(); const w = p.w || r.width; const xy = clampXY(p.x, p.y, w, r.height); c.classList.add('rwmv'); c.style.width = w + 'px'; c.style.left = xy[0] + 'px'; c.style.top = xy[1] + 'px'; }
      function restore() {
        if (!desk()) return; const all = ld();
        document.querySelectorAll('#rwDL .rwdc,#rwDR .rwdc').forEach(function (c) { const k = keyOf(c); if (all[k] && !c.classList.contains('rwmv') && !c.classList.contains('rwdr')) applyPos(c, all[k]); });
      }
      let st = null;
      document.addEventListener('mousedown', function (e) {
        if (e.button !== 0 || !desk()) return;
        const h = e.target.closest && e.target.closest('#rwDL .rwdc>h4,#rwDR .rwdc>h4,#rwMk .mkh'); if (!h) return;
        if (e.target.closest('button,input,a')) return;
        const mk = h.classList.contains('mkh'); const c = mk ? h.closest('.mkc') : h.parentNode; const r = c.getBoundingClientRect();
        st = { c: c, mk: mk, x: e.clientX, y: e.clientY, l: r.left, t: r.top, w: r.width, on: false, ol: parseFloat(c.style.left) || 0, ot: parseFloat(c.style.top) || 0 };
      });
      document.addEventListener('mousemove', function (e) {
        if (!st) return; const dx = e.clientX - st.x, dy = e.clientY - st.y;
        if (!st.on) { if (Math.abs(dx) + Math.abs(dy) < 5) return; st.on = true; if (st.mk) { st.c.style.position = 'relative'; } else { st.c.classList.add('rwmv', 'rwdr'); st.c.style.width = st.w + 'px'; st.c.style.left = st.l + 'px'; st.c.style.top = st.t + 'px'; } }
        e.preventDefault();
        if (st.mk) { st.c.style.left = (st.ol + dx) + 'px'; st.c.style.top = (st.ot + dy) + 'px'; }
        else { const xy = clampXY(st.l + dx, st.t + dy, st.w, 40); st.c.style.left = xy[0] + 'px'; st.c.style.top = xy[1] + 'px'; }
      });
      document.addEventListener('mouseup', function () {
        if (!st) return; const s0 = st; st = null; if (!s0.on || s0.mk) return;
        s0.c.classList.remove('rwdr'); const all = ld(); all[keyOf(s0.c)] = { x: parseFloat(s0.c.style.left), y: parseFloat(s0.c.style.top), w: s0.w }; sv(all);
      });
      document.addEventListener('dblclick', function (e) {
        const h = e.target.closest && e.target.closest('#rwDL .rwdc>h4,#rwDR .rwdc>h4'); if (!h || !desk()) return;
        const c = h.parentNode; const all = ld(); delete all[keyOf(c)]; sv(all);
        c.classList.remove('rwmv'); c.style.left = c.style.top = c.style.width = '';
        try { if (window.showToast) showToast('คืนตำแหน่งการ์ดแล้ว', 'success'); } catch (er) {}
      });
      window.addEventListener('resize', function () { document.querySelectorAll('#rwDL .rwdc.rwmv,#rwDR .rwdc.rwmv').forEach(function (c) { const r = c.getBoundingClientRect(); const xy = clampXY(r.left, r.top, r.width, r.height); c.style.left = xy[0] + 'px'; c.style.top = xy[1] + 'px'; }); });
      setInterval(restore, 1500); setTimeout(restore, 800);
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
s=s.replace("const APP_VERSION = '2.252.0';","const APP_VERSION = '2.253.0';")
a="      { v: '2.252.0',"; assert s.count(a)==1
s=s.replace(a,"      { v: '2.253.0', date: '2026-12-20', how: ['คอม: ลากหัวการ์ดในแผงซ้าย/ขวา (และหัวหน้าต่างตลาดสัตว์เลี้ยง) เพื่อย้ายไปวางตรงไหนก็ได้ ระบบจำตำแหน่งให้', 'ดับเบิลคลิกหัวการ์ดเพื่อคืนตำแหน่งเดิม (ใช้ได้เฉพาะบนคอม)'], pub: ['จัดวางหน้าต่างบนคอมได้อิสระ'], items: ['บนคอมลากย้ายการ์ดและหน้าต่างไปจัดวางเองได้อิสระ ระบบจำตำแหน่งให้'] },\n"+a)
open(p,'w',encoding='utf-8').write(s)
