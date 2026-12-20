"""v2.119.0 — วิดีโอเล่นอัตโนมัติตอนเลื่อนฟีด (ปิดเสียง) + อนิเมชันยูไอ"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.118.1';", "const APP_VERSION = '2.119.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.119.0', date: '2026-12-20', items: ['เลื่อนฟีด/ไทม์ไลน์: วิดีโอเล่นอัตโนมัติแบบปิดเสียงเมื่อเห็นเกินครึ่งจอ และหยุดเมื่อเลื่อนผ่าน (แตะวิดีโอเพื่อเปิดเสียง) • ปิดอัตโนมัติเมื่อเปิดโหมดประหยัดเน็ต/ลดการเคลื่อนไหว หรือปิดเองที่เมนู ⚙️ มุมวิดีโอ', 'อนิเมชันยูไอ: การ์ดโพสต์เลื่อนขึ้นนุ่มๆ ตอนโหลด, สลับแท็บเฟดเข้า, ปุ่มในการ์ดมีเอฟเฟกต์กด, การ์ดเรืองแสงเบาๆ ตอนชี้ • ปิดเองในเครื่องสเปกต่ำ/ผู้ตั้งค่าลดการเคลื่อนไหว'] },\n")
# CSS
rep("    @keyframes fadeIn {\n      from { opacity: 0; transform: translateY(6px); }", """    /* v2.119.0 อนิเมชันนุ่มๆ (เคารพ prefers-reduced-motion และปิดในเครื่องสเปกต่ำ) */
    @media (prefers-reduced-motion: no-preference) {
      html:not(.yuko-low-spec):not(.yuko-android-lite) .y-rise { animation: yRise .5s cubic-bezier(.22, 1, .36, 1) both; }
      @keyframes yRise { from { opacity: 0; transform: translateY(20px) scale(.985); } to { opacity: 1; transform: none; } }
      html:not(.yuko-low-spec) .tab-panel:not(.hidden) { animation: yTab .32s ease both; }
      @keyframes yTab { from { opacity: 0; } to { opacity: 1; } }
      html:not(.yuko-low-spec) article button, html:not(.yuko-low-spec) article [data-view-member] { transition: transform .14s ease, background-color .18s ease, opacity .18s ease; }
      html:not(.yuko-low-spec) article button:active { transform: scale(.94); }
      html:not(.yuko-low-spec):not(.yuko-android-lite) #feedPostsList article, html:not(.yuko-low-spec):not(.yuko-android-lite) #pfTimelinePosts article { transition: box-shadow .25s ease, border-color .25s ease; }
      html:not(.yuko-low-spec):not(.yuko-android-lite) #feedPostsList article:hover, html:not(.yuko-low-spec):not(.yuko-android-lite) #pfTimelinePosts article:hover { box-shadow: 0 8px 28px rgba(8, 102, 255, .12); border-color: rgba(8, 102, 255, .35); }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }""")
# article id
rep('<article class="glass rounded-2xl p-4 space-y-2.5 border border-slate-800/90">', '<article data-pid="${p.id}" class="glass rounded-2xl p-4 space-y-2.5 border border-slate-800/90">')
# menu: autoplay toggle
rep("</button>`).join('');\n            m.addEventListener('click', (ev) => { const b = ev.target.closest('[data-q]'); if (!b) return;",
    "</button>`).join('') + `<button type=\"button\" data-ap class=\"block w-full text-left px-3 py-1.5 rounded-lg hover:bg-white/10 border-t border-white/10 text-slate-100\">${window.yukoAutoplayOn && window.yukoAutoplayOn() ? '⏸ ปิดเล่นอัตโนมัติ' : '▶️ เปิดเล่นอัตโนมัติ'}</button>`;\n            m.addEventListener('click', (ev) => { const ab = ev.target.closest('[data-ap]'); if (ab) { const on = window.yukoAutoplayOn(); try { localStorage.setItem('yuko_autoplay', on ? '0' : '1'); } catch (er) {} m.remove(); showToast(on ? 'ปิดเล่นวิดีโออัตโนมัติแล้ว' : 'เปิดเล่นวิดีโออัตโนมัติแล้ว', 'info'); window.yukoAutoplayRefresh && window.yukoAutoplayRefresh(); return; } const b = ev.target.closest('[data-q]'); if (!b) return;")
# autoplay + reveal module
rep("    // v2.117.1 ปุ่มเลือกคุณภาพวิดีโอ Cloudinary\n", r"""    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน + เอฟเฟกต์โผล่ของการ์ด
    (function feedAutoplayAndReveal() {
      const reduced = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      const saver = () => { try { return !!(navigator.connection && navigator.connection.saveData); } catch (e) { return false; } };
      window.yukoAutoplayOn = () => { let v = '1'; try { v = localStorage.getItem('yuko_autoplay') || '1'; } catch (e) {} return v !== '0' && !reduced() && !saver(); };
      const vids = new Set();
      const io = ('IntersectionObserver' in window) ? new IntersectionObserver((es) => {
        es.forEach(e => {
          const v = e.target;
          if (e.isIntersecting && e.intersectionRatio >= 0.6 && window.yukoAutoplayOn() && !document.hidden) {
            if (!v.dataset.unm) v.muted = true;
            v.setAttribute('playsinline', ''); v.playsInline = true;
            vids.forEach(o => { if (o !== v && !o.paused) o.pause(); });
            v.play().catch(() => {});
          } else if (!v.paused && !v.dataset.userplay) { v.pause(); } else if (!e.isIntersecting) { v.pause(); delete v.dataset.userplay; }
        });
      }, { threshold: [0, 0.6, 1] }) : null;
      function scan() {
        document.querySelectorAll('#feedPostsList video, #pfTimelinePosts video, #mpPostsList video').forEach(v => {
          if (v.dataset.ap) return; v.dataset.ap = '1'; vids.add(v); v.loop = true;
          v.addEventListener('volumechange', () => { if (!v.muted) v.dataset.unm = '1'; });
          v.addEventListener('play', () => { if (!v.muted) v.dataset.userplay = '1'; });
          io && io.observe(v);
        });
        [...vids].forEach(v => { if (!document.contains(v)) { vids.delete(v); io && io.unobserve(v); } });
      }
      window.yukoAutoplayRefresh = () => { if (!window.yukoAutoplayOn()) vids.forEach(v => v.pause()); };
      document.addEventListener('visibilitychange', () => { if (document.hidden) vids.forEach(v => v.pause()); });
      const seen = new Set();
      function reveal() {
        document.querySelectorAll('#feedPostsList article[data-pid], #pfTimelinePosts article[data-pid]').forEach(a => {
          const id = a.dataset.pid; if (seen.has(id)) return; seen.add(id); if (seen.size > 600) seen.clear();
          a.classList.add('y-rise');
        });
      }
      let tm = 0; new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(() => { reveal(); scan(); }, 120); }).observe(document.body, { childList: true, subtree: true });
      setTimeout(() => { reveal(); scan(); }, 600);
    })();
    // v2.117.1 ปุ่มเลือกคุณภาพวิดีโอ Cloudinary
""")
open(path, 'w', encoding='utf-8').write(s)
