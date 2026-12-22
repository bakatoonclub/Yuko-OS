/* v2.522 ปุ่มระบบสัตว์เลี้ยง: เด้งนุ่ม ๆ + วงคลื่นตอนแตะ (ใช้ scale เดี่ยว ไม่ชนกับ transform เดิม) */
(function () {
  if (window.__rwPetUi) return; window.__rwPetUi = 1;
  const ROOT = '#rwPetPnl,#rwBag,#rwMk,#rwMkPv,#rwMkCf,#rwPf,#rwCoinSh,#rwQs,#rwPlSheet,#rwWd,.rwMg,#rwPlay,#rwPh';
  const c = document.createElement('style'); c.id = 'rwPetUiCss';
  c.textContent = '.rwpRip{position:fixed;z-index:2147483000;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;pointer-events:none;border:2px solid #c4b5fd;box-shadow:0 0 10px #a78bfa;animation:rwpRip .5s ease-out forwards}@keyframes rwpRip{to{transform:scale(4.2);opacity:0}}';
  document.head.appendChild(c);
  function calm() {
    const h = document.documentElement;
    return h.classList.contains('rw-petlow') || h.classList.contains('rw-lite') || (window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches);
  }
  document.addEventListener('pointerdown', function (e) {
    const t = e.target && e.target.closest ? e.target.closest('button,[role="button"],[data-pa]') : null;
    if (!t || t.disabled || !t.closest(ROOT) || calm()) return;
    try { if (t.animate) t.animate([{ scale: '1' }, { scale: '.9' }, { scale: '1.06' }, { scale: '1' }], { duration: 340, easing: 'cubic-bezier(.3,1.4,.5,1)' }); } catch (x) {}
    const r = document.createElement('span'); r.className = 'rwpRip'; r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
    document.body.appendChild(r); setTimeout(function () { r.remove(); }, 520);
  }, { capture: true, passive: true });
})();
