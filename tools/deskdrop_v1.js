/* v2.628 คอม: เมนูเลื่อนลงมาจากปุ่มโลโก้ที่มีลูกศร (หน้าตาและรายการเดียวกับลิ้นชักมือถือ/แท็บเล็ต แค่เปลี่ยนที่เปิด)
   ใช้ตัวลิ้นชักเดิม #fbLeftDrawer ใส่คลาส dkDrop • จอสัมผัส/จอแคบไม่เปลี่ยน */
(function () {
  var W = window, w = document.getElementById('fbLeftDrawer'), p = document.getElementById('fbLeftDrawerPanel'); if (!w || !p || W.rwDeskDrop) return;
  var desk = function () { return innerWidth >= 1024 && matchMedia('(pointer:fine)').matches; }, fab = function () { return document.getElementById('rwLogoFab'); };
  var A = '#fbLeftDrawer.dkDrop:not(#_)', B = A + ' #fbLeftDrawerPanel:not(#_)', c = document.createElement('style'); c.id = 'rwDkCss2';
  c.textContent = A + '{background:transparent!important;transition:none!important}' + B + '{position:fixed!important;left:var(--dx);top:var(--dy);bottom:auto!important;width:384px!important;max-width:calc(100vw - 24px)!important;height:auto!important;max-height:var(--dh)!important;border-radius:34px!important;padding-bottom:6px!important;transform-origin:44px 0;transform:none!important;opacity:1;box-shadow:0 30px 80px -18px rgba(0,0,0,.75),inset 0 0 0 1px rgba(255,255,255,.13)!important;transition:transform .42s cubic-bezier(.25,1.35,.4,1),opacity .16s!important}'
    + A + ' #fbLeftDrawerPanel.-translate-x-full:not(#_){transform:translateY(-22px) scale(.94,.8)!important;opacity:0;pointer-events:none;transition:transform .2s ease-in,opacity .18s!important}' + A + ' #fbLeftDrawerPanel>div:first-child{flex:none!important;padding-top:12px!important}'
    + 'html.dkOpen #rwLogoFab:not(#_){visibility:visible!important}#rwLogoFab .dd{transition:rotate .3s cubic-bezier(.3,1.5,.5,1)}@media(prefers-reduced-motion:reduce){' + B + '{transition:opacity .12s!important}}';
  document.head.appendChild(c);
  function put() {
    var on = desk() && !!fab(); w.classList.toggle('dkDrop', on); if (!on) return; var r = fab().getBoundingClientRect(), g = 12, pw = Math.min(384, innerWidth - 24), low = r.top > innerHeight * .55, x = Math.max(12, Math.min(innerWidth - pw - 12, r.left)), y = low ? 12 : Math.min(r.bottom + 10, innerHeight - 220);
    p.style.setProperty('--dx', Math.round(x) + 'px'); p.style.setProperty('--dy', Math.round(y) + 'px'); p.style.setProperty('--dh', Math.round((low ? r.top - 22 : innerHeight - y) - g) + 'px');
  }
  var sync = function () { var o = !w.classList.contains('hidden') && !p.classList.contains('-translate-x-full'), f = fab(); document.documentElement.classList.toggle('dkOpen', o && w.classList.contains('dkDrop')); if (f && desk() && f.classList.contains('open') !== o) { f.classList.toggle('open', o); var d = f.querySelector('.dd'); if (d) d.setAttribute('aria-expanded', String(o)); } };
  new MutationObserver(sync).observe(w, { attributes: true, attributeFilter: ['class'] }); new MutationObserver(sync).observe(p, { attributes: true, attributeFilter: ['class'] });
  addEventListener('resize', put, { passive: true }); W.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.documentElement.classList.contains('dkOpen')) { e.stopPropagation(); closeLeftDrawer(); } }, true);
  var o0 = W.openLeftDrawer; if (typeof o0 === 'function') { W.openLeftDrawer = function () { put(); return o0.apply(this, arguments); }; } W.rwDeskDrop = { put: put }; put();
})();
