/* v2.616 กันจอเลื่อนลงมาทั้งก้อน (iPad/จอกว้างที่หน้าเลื่อนอยู่ใน <main>): ปิดการเด้งของทั้งหน้า ให้เด้งเฉพาะกล่องที่เลื่อนอยู่
   โหมดนี้ = main เลื่อนเอง → html.rwShellS • มือถือที่เลื่อนทั้งหน้าไม่ถูกแตะ • ตรวจ: tools/pullguard_check.js */
(function () {
  if (window.__rwPg) return; window.__rwPg = 1; var H = document.documentElement, mn = null, y0 = 0, x0 = 0, box = null, ok = false;
  function mode() { mn = document.querySelector('main'); var on = !!mn && /auto|scroll/.test(getComputedStyle(mn).overflowY); if (on !== H.classList.contains('rwShellS') && !H.classList.contains('rwLockM')) H.classList.toggle('rwShellS', on); }
  var c = document.createElement('style'); c.textContent = 'html.rwShellS,html.rwShellS body{overscroll-behavior:none}html.rwShellS body main,html.rwShellS aside,html.rwShellS aside nav{overscroll-behavior-y:contain}'; document.head.appendChild(c);
  /* กล่องใกล้นิ้วที่เลื่อนแนวตั้งได้จริง */
  function scroller(n) { for (; n && n.nodeType === 1 && n !== document.body; n = n.parentElement) if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) return n; return null; }
  document.addEventListener('touchstart', function (e) { ok = false; if (!H.classList.contains('rwShellS') || e.touches.length !== 1) return; y0 = e.touches[0].clientY; x0 = e.touches[0].clientX; box = scroller(e.target); var a = e.target.closest && e.target.closest('aside,header,nav,.fb-floating-nav'); ok = !!a || !box; }, { passive: true });
  /* ดักเฉพาะแถบข้างกับหัวหน้าเว็บ ฟีดจึงเลื่อนลื่นเหมือนเดิม */
  function hold(e) { if (!ok || !e.cancelable || e.touches.length !== 1) return; var dy = e.touches[0].clientY - y0, dx = e.touches[0].clientX - x0; if (Math.abs(dy) <= Math.abs(dx)) return; if (e.target.type === 'range') return; if (!box || (dy > 0 && box.scrollTop <= 0) || (dy < 0 && box.scrollTop + box.clientHeight >= box.scrollHeight - 1)) e.preventDefault(); }
  function bind() { document.querySelectorAll('body>div>aside,body aside.sticky,body>header,body>div>header,.fb-floating-nav').forEach(function (n) { if (n.__pg) return; n.__pg = 1; n.addEventListener('touchmove', hold, { passive: false }); }); }
  mode(); bind(); window.addEventListener('resize', mode); setInterval(function () { mode(); bind(); }, 3000);
})();
