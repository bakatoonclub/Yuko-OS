p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mod = r"""    // ===== v2.259 โปรไฟล์สมาชิก: เลื่อนได้ทั้งหน้า (มือถือ) + เด้งดึ๋งและข้อความ "ไม่มีโพสต์อื่นแล้ว" ตอนสุดรายการ =====
    (function () {
      const css = document.createElement('style'); css.id = 'rwEndCss';
      css.textContent = '#memberProfileModal>div{overflow-y:auto!important;display:block!important;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scroll-behavior:smooth}#memberProfileModal>div>.overflow-y-auto{overflow:visible!important}#btnCloseMemberProfile{position:fixed!important;right:12px!important;z-index:9310!important}' +
        '.rwEnd{text-align:center;padding:22px 12px 34px;color:#64748b;font-size:12.5px;font-weight:700}.rwEnd span{display:inline-block;font-size:26px;margin-bottom:4px}' +
        '.rwBnc{animation:rwBnc .55s cubic-bezier(.2,1.6,.4,1)}@keyframes rwBnc{0%{translate:0 0}30%{translate:0 -26px}60%{translate:0 6px}100%{translate:0 0}}' +
        '.rwEnd.pop span{animation:rwEndP .6s cubic-bezier(.2,1.8,.4,1)}@keyframes rwEndP{0%{scale:1}40%{scale:1.6;rotate:-12deg}100%{scale:1;rotate:0deg}}@media(prefers-reduced-motion:reduce){.rwBnc,.rwEnd.pop span{animation:none}}';
      document.head.appendChild(css);
      const LISTS = ['mpPostsList', 'pfTimelinePosts'];
      function ensure() {
        LISTS.forEach(function (id) {
          const l = document.getElementById(id); if (!l) return; const has = l.querySelector('article[data-pid]');
          let m = l.parentNode.querySelector(':scope>.rwEnd[data-for="' + id + '"]');
          if (has && !m) { m = document.createElement('div'); m.className = 'rwEnd'; m.setAttribute('data-for', id); m.innerHTML = '<span>🐾</span><br>ไม่มีโพสต์อื่นแล้วนะ'; l.insertAdjacentElement('afterend', m); }
          else if (!has && m) m.remove();
        });
      }
      setInterval(ensure, 1500);
      function scroller(el) { let x = el; while (x && x !== document.documentElement) { const cs = getComputedStyle(x); if (/(auto|scroll)/.test(cs.overflowY) && x.scrollHeight > x.clientHeight + 2) return x; x = x.parentElement; } return document.scrollingElement || document.documentElement; }
      let sy = 0, sc = null, fired = false;
      document.addEventListener('touchstart', function (e) { sy = e.touches[0].clientY; sc = scroller(e.target); fired = false; }, { passive: true });
      document.addEventListener('touchmove', function (e) {
        if (fired || !sc) return; const dy = e.touches[0].clientY - sy; if (dy > -18) return;
        const atEnd = sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2; if (!atEnd) return;
        const m = document.querySelector('.rwEnd'); if (!m || !(sc.contains(m) || sc === document.scrollingElement)) return;
        fired = true; m.classList.remove('pop'); void m.offsetWidth; m.classList.add('pop');
        const t = m; t.classList.remove('rwBnc'); void t.offsetWidth; t.classList.add('rwBnc'); setTimeout(function () { t.classList.remove('rwBnc'); }, 650);
        try { if (navigator.vibrate) navigator.vibrate(12); } catch (er) {}
      }, { passive: true });
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
s=s.replace("const APP_VERSION = '2.258.1';","const APP_VERSION = '2.259.0';")
a="      { v: '2.258.1',"; assert s.count(a)==1
s=s.replace(a,"      { v: '2.259.0', date: '2026-12-20', how: ['แก้โปรไฟล์สมาชิกบนมือถือเลื่อนไม่ได้/ค้าง: ตอนนี้เลื่อนได้ทั้งหน้าลื่นๆ และปุ่ม ✕ ติดจอเสมอ', 'เลื่อนสุดรายการโพสต์จะมีเอฟเฟกต์เด้งดึ๋งและข้อความ ไม่มีโพสต์อื่นแล้วนะ'], pub: ['แก้โปรไฟล์คนอื่นเลื่อนไม่ได้บนมือถือ และมีเอฟเฟกต์เมื่อสุดรายการ'], items: ['แก้ปัญหาเลื่อนดูโปรไฟล์คนอื่นไม่ได้บนมือถือ และเพิ่มเอฟเฟกต์เด้งเมื่อสุดโพสต์'] },\n"+a)
open(p,'w',encoding='utf-8').write(s)
