/* v2.612 ล็อกฉากหลังเมื่อมีหน้าต่างเปิด (จุดเดียวใช้ทั้งแอป ทุกอุปกรณ์): หน้าต่างใหม่ไม่ต้องทำอะไรเพิ่ม แค่เป็นชั้น position:fixed ที่คลุมจอ
   รู้เองจากของที่อยู่กลางจอ • html.rwLock = overflow hidden (ล้อเมาส์ คีย์บอร์ด นิ้ว) + กันนิ้วลากทะลุเมื่อกล่องสุดขอบหรือไม่มีอะไรให้เลื่อน (iPhone รุ่นเก่า)
   ตำแหน่งฟีดเดิมไม่ขยับ • ระหว่างล็อกเบราว์เซอร์ไม่ต้องวาดฟีดข้างหลังใหม่ จึงลื่นขึ้น • ตรวจ: scrolllock_check */
(function () {
  if (window.rwLock) return; var H = document.documentElement, on = false, cur = null, t = 0, sx = 0, sy = 0, sc = null, mode = 0;
  /* ชั้นลอยที่คลุมจอของจุดนี้ */
  function layer(n) { var hit = null; for (; n && n !== document.body && n !== H; n = n.parentElement) { if (n.nodeType !== 1) continue; if (getComputedStyle(n).position === 'fixed') { var r = n.getBoundingClientRect(); if (r.width >= innerWidth * .9 && r.height >= innerHeight * .7) hit = n; } } return hit; }
  function look() {
    t = 0; if (on && window.__rwGm && H.classList.contains('rwInWorld') && !H.classList.contains('rwInW')) return; /* v2.634 กำลังเล่นเกม: ล็อกไว้แล้ว ไม่ต้องตรวจซ้ำทุกครั้งที่จอเปลี่ยน */ var w = innerWidth, h = innerHeight, L = null, P = [[.5, .5], [.04, .3], [.96, .3], [.5, .2]]; for (var i = 0; i < P.length && !L; i++) { L = layer(document.elementFromPoint(w * P[i][0], h * P[i][1])); }
    cur = L; if (!!L === on) return; on = !!L; if (on) { var mn = document.querySelector('main'), mo2 = mn && /auto|scroll/.test(getComputedStyle(mn).overflowY); H.classList.toggle('rwLockM', !!mo2); /* คอม: หน้าเลื่อนอยู่ใน <main> */ H.classList.toggle('rwLockG', innerWidth - H.clientWidth > 0); H.classList.add('rwLock'); document.addEventListener('touchmove', move, { passive: false, capture: true }); } else { H.classList.remove('rwLock', 'rwLockG', 'rwLockM'); document.removeEventListener('touchmove', move, { capture: true }); }
  }
  var ask = function () { if (!t) t = setTimeout(look, 60); };
  function yBox(n, dy) { for (; n && n !== document.body && n !== H; n = n.parentElement) { if (n.nodeType !== 1) continue; if (n.scrollHeight > n.clientHeight + 1) { var o = getComputedStyle(n).overflowY; if ((o === 'auto' || o === 'scroll' || n.tagName === 'TEXTAREA') && (dy < 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0)) return n; } if (n === cur) return null; } return null; }
  document.addEventListener('touchstart', function (e) { if (e.touches.length !== 1) { mode = 2; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; sc = e.target; mode = 0; ask(); }, { passive: true, capture: true });
  function move(e) {
    if (mode === 2 || e.touches.length !== 1) return; if (mode === 1) { if (e.cancelable) e.preventDefault(); return; } var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy; if (Math.abs(dx) < 3 && Math.abs(dy) < 3) return;
    if (Math.abs(dx) > Math.abs(dy) || (sc && sc.closest && sc.closest('input[type=range]'))) { mode = 2; return; } mode = yBox(sc, dy) ? 2 : 1; if (mode === 1 && e.cancelable) e.preventDefault();
  }
  var css = document.createElement('style'); css.id = 'rwLockCss'; css.textContent = 'html.rwLock{overflow:hidden!important;overscroll-behavior:none}html.rwLockG{scrollbar-gutter:stable}html.rwLockM main{overflow:hidden!important;scrollbar-gutter:stable}'; document.head.appendChild(css);
  var mo = new MutationObserver(function (L) { for (var i = 0; i < L.length; i++) { var m = L[i]; if (m.type === 'childList' ? m.target === document.body : m.target.parentNode === document.body || (m.target.classList && m.target.classList.contains('fixed'))) return ask(); } });
  mo.observe(document.body, { childList: true }); mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open'], subtree: false });
  /* ชั้นที่มีอยู่แล้วในหน้า (modal เดิม) ดูเฉพาะตัวมันเอง ไม่เฝ้าทั้งหน้า */
  var watch = function () { document.querySelectorAll('body>*,.fixed').forEach(function (n) { if (n.__rwLk || /^(SCRIPT|STYLE|LINK)$/.test(n.tagName)) return; n.__rwLk = 1; mo.observe(n, { attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open'] }); }); };
  watch(); new MutationObserver(watch).observe(document.body, { childList: true }); document.addEventListener('click', function () { setTimeout(ask, 260); }, true); window.addEventListener('resize', ask); setInterval(ask, 2500);
  window.rwLock = { check: look, on: function () { return on; }, layer: function () { return cur; } }; ask();
})();
