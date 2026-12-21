p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.293.0';","const APP_VERSION = '2.294.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.294.0', date: '2026-12-21', how: ['แก้กรอบดำในไทม์ไลน์/โปรไฟล์: วิดีโอแสดงเฟรมแรกแทนจอดำ (เช่นบน iPhone) • ระหว่างรอโหลดเป็นกรอบไล่สีเรืองๆ ไม่ใช่ดำสนิท • รูปที่โหลดพลาดลองใหม่ให้เองหนึ่งครั้ง', 'ประหยัดโควตา: วิดีโอ/รูปที่ยังไม่เลื่อนมาใกล้จอจะยังไม่โหลดเลย โหลดเฉพาะเมตาดาต้า+เฟรมแรก (ไม่โหลดทั้งคลิป) และโหลดเมื่อเลื่อนใกล้ถึงเท่านั้น'], pub: ['แก้จอดำของวิดีโอ/รูปในไทม์ไลน์ และโหลดเฉพาะที่ใกล้จอเพื่อประหยัดโควตา'], items: ['แก้จอดำวิดีโอ/รูปในไทม์ไลน์ + โหลดแบบประหยัดโควตา'] },\n")
MOD = r"""    // ===== v2.294 กันจอดำของวิดีโอ/รูปในไทม์ไลน์ + โหลดเฉพาะที่ใกล้จอ (ประหยัดโควตา) =====
    (function () {
      if (!document.getElementById('rwVgCss')) { const st = document.createElement('style'); st.id = 'rwVgCss'; st.textContent =
        'video[data-rwv]:not([data-rok]){min-height:170px;background:linear-gradient(110deg,#1e1b4b 30%,#312e81 50%,#1e1b4b 70%) 0 0/220% 100%;animation:rwVgSh 1.6s linear infinite}@keyframes rwVgSh{to{background-position:-220% 0}}'
        + 'img[data-rwi]:not([data-rok]){background:linear-gradient(110deg,#0f172a 30%,#1e293b 50%,#0f172a 70%) 0 0/220% 100%;animation:rwVgSh 1.6s linear infinite;min-height:90px}'
        + '@media(prefers-reduced-motion:reduce){video[data-rwv]:not([data-rok]),img[data-rwi]:not([data-rok]){animation:none}}';
        document.head.appendChild(st); }
      const AREA = '#feedPostsList,#pfTimelinePosts,#mpPostsList,#pfSavedPostsList,#pfPhotosGrid,.yc-list';
      const io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; const v = e.target; io.unobserve(v); wake(v); }); }, { rootMargin: '450px 0px' }) : null;
      function wake(v) {
        const u = v.dataset.rwsrc; if (!u) return; v.dataset.rwsrc = ''; v.preload = 'metadata';
        v.src = u + (u.indexOf('#') < 0 ? '#t=0.001' : ''); /* #t ทำให้ iOS วาดเฟรมแรกแทนจอดำ */
      }
      function guardVid(v) {
        if (v.dataset.rwv) return; const src = v.getAttribute('src') || ''; if (!/^https?:/.test(src) || !v.closest(AREA)) return;
        v.dataset.rwv = '1'; v.addEventListener('loadeddata', function () { v.dataset.rok = '1'; }, { once: true });
        if (io && !v.autoplay) { v.dataset.rwsrc = src; v.removeAttribute('src'); try { v.load(); } catch (e) {} v.preload = 'none'; io.observe(v); }
        else v.setAttribute('src', src + (src.indexOf('#') < 0 ? '#t=0.001' : ''));
      }
      function guardImg(im) {
        if (im.dataset.rwi || !im.closest(AREA)) return; im.dataset.rwi = '1'; if (im.complete && im.naturalWidth) im.dataset.rok = '1';
      }
      function scan() { try { document.querySelectorAll(AREA).forEach(function (a) { a.querySelectorAll('video').forEach(guardVid); a.querySelectorAll('img').forEach(guardImg); }); } catch (e) {} }
      if (window.MutationObserver) { let q = 0; new MutationObserver(function () { if (q) return; q = 1; requestAnimationFrame(function () { q = 0; scan(); }); }).observe(document.body, { childList: true, subtree: true }); }
      document.addEventListener('load', function (e) { const t = e.target; if (t && t.tagName === 'IMG' && t.dataset && t.dataset.rwi) t.dataset.rok = '1'; }, true);
      document.addEventListener('error', function (e) { const t = e.target; if (!t || t.tagName !== 'IMG' || !t.dataset || !t.dataset.rwi || t.dataset.rwRetry) return; const s2 = t.getAttribute('src') || ''; if (!/^https?:/.test(s2)) return; t.dataset.rwRetry = '1'; setTimeout(function () { t.src = s2 + (s2.indexOf('?') < 0 ? '?' : '&') + '_r=' + Date.now(); }, 1200); }, true);
      scan();
    })();
"""
rep("    // v2.187.2 ผู้ใช้ทั่วไป: ป๊อบอัพเล็กด้านล่างบอกเวอร์ชันใหม่", MOD + "    // v2.187.2 ผู้ใช้ทั่วไป: ป๊อบอัพเล็กด้านล่างบอกเวอร์ชันใหม่")
open(p,'w',encoding='utf-8').write(s)
