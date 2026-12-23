/* v2.587 เอฟเฟกต์เมนูกลาง
   rwPop(ปุ่ม, html, เมื่อเลือก(ปุ่มที่กด, ปิด)) = เมนูแก้วลอยจากปุ่ม อยู่ในจอเสมอ • กดปุ่มเดิมซ้ำ/แตะที่อื่น/เลื่อน/ESC = หุบกลับเข้าปุ่ม
   เมนูลอยเดิมทุกตัวในแอปได้ท่าโผล่และหุบเข้าปุ่มแบบสุ่มเองอัตโนมัติ (เฝ้าดูแค่ 0.4 วิหลังกดปุ่ม ไม่เปลืองเครื่อง) • ฝังใน index.html ก่อน </body> */
(function () {
  if (window.rwPop) return;
  var calm = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches; }, lite = function () { return calm() || /\brw-(lite|p-low)\b/.test(document.documentElement.className); };
  var css = document.createElement('style'); css.id = 'rwMfxCss';
  css.textContent = '.rwPop{position:fixed;z-index:99970;min-width:210px;max-width:calc(100vw - 20px);max-height:min(70vh,460px);overflow-y:auto;overscroll-behavior:contain;padding:7px;border:0!important;border-radius:28px!important;color:#fff;background:linear-gradient(160deg,rgba(64,56,110,.86),rgba(20,18,44,.93));-webkit-backdrop-filter:blur(18px) saturate(1.6);backdrop-filter:blur(18px) saturate(1.6);box-shadow:0 20px 50px -12px rgba(0,0,0,.75),inset 0 1px 1px rgba(255,255,255,.4),inset 0 -8px 20px rgba(124,58,237,.2);scrollbar-width:none}'
    + '.rwPop h6{margin:0;padding:8px 14px 6px;font-size:13px;font-weight:700;color:#c9c3e6}.rwPop button{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:0 15px;border-radius:99px;font-size:15px;font-weight:600;text-align:left;color:#f3f0ff;transition:background .15s,transform .15s}.rwPop button small{margin-left:auto;padding-left:14px;font-size:13px;font-weight:500;color:#bdb6da;white-space:nowrap}@media(hover:hover){.rwPop button:hover{background:rgba(255,255,255,.13)}}.rwPop button:active{transform:scale(.96)}.rwPop button.a{background:linear-gradient(100deg,#6d28d9,#db2777);color:#fff}.rwPop button.a small{color:#fbe4f4}.rwPop hr{border:0;height:1px;margin:6px 14px;background:rgba(255,255,255,.15)}'
    + '.rwMf{position:fixed;z-index:99975;pointer-events:none;left:0;top:0}.rwMf i{position:absolute;border-radius:50%;font-style:normal}.rwMgh{position:fixed!important;z-index:99965!important;pointer-events:none!important;margin:0!important;right:auto!important;bottom:auto!important}';
  document.head.appendChild(css);

  /* ---------- 8 ท่า: ทุกท่ามีจุดหมุนอยู่ที่ปุ่ม จึงโผล่จากปุ่มและหุบกลับเข้าปุ่มจริง ---------- */
  var Z = [
    [{ transform: 'scale(.05)', opacity: 0 }, { transform: 'scale(1.07)', offset: .65 }, { transform: 'none' }],
    [{ transform: 'scale(.1,.02)', opacity: 0 }, { transform: 'scale(.12,1.05)', offset: .45, opacity: 1 }, { transform: 'scale(1.05,.98)', offset: .8 }, { transform: 'none' }],
    [{ transform: 'rotate(-50deg) scale(.08)', opacity: 0 }, { transform: 'rotate(6deg) scale(1.04)', offset: .7 }, { transform: 'none' }],
    [{ transform: 'rotate(60deg) scale(.08)', opacity: 0 }, { transform: 'rotate(-5deg) scale(1.03)', offset: .7 }, { transform: 'none' }],
    [{ transform: 'perspective(700px) rotateX(-95deg) scale(.6)', opacity: 0 }, { transform: 'perspective(700px) rotateX(14deg)', offset: .7 }, { transform: 'perspective(700px)' }],
    [{ transform: 'perspective(700px) rotateY(95deg) scale(.5)', opacity: 0 }, { transform: 'perspective(700px) rotateY(-12deg)', offset: .7 }, { transform: 'perspective(700px)' }],
    [{ transform: 'scale(.05)', opacity: 0, filter: 'blur(12px)' }, { transform: 'scale(1.1,.92)', offset: .55, filter: 'blur(0)' }, { transform: 'scale(.97,1.03)', offset: .78 }, { transform: 'none', filter: 'blur(0)' }],
    [{ transform: 'translateY(30px) scale(.2,.4)', opacity: 0 }, { transform: 'translateY(-9px) scale(1.02,1.05)', offset: .6 }, { transform: 'none' }]
  ], FX = ['spark', 'ring', 'star', 'drop', 'petal', 'bolt'], lastZ = -1, lastF = -1, C = ['#a5f3fc', '#f9a8d4', '#fde68a', '#c4b5fd', '#fff'];
  var pick = function (n, l) { var i; do { i = Math.floor(Math.random() * n); } while (i === l); return i; };
  var mid = function (r) { return [r.left + r.width / 2, r.top + r.height / 2]; };
  /* ประกายรอบปุ่ม: ออก = กระจาย • เข้า = ถูกดูดกลับ */
  function burst(r, back) {
    if (lite() || !r) return; var k = lastF = pick(FX.length, lastF), f = FX[k], c = mid(r), d = document.createElement('div'), n = f === 'ring' ? 3 : 10; d.className = 'rwMf'; d.dataset.f = f;
    for (var i = 0; i < n; i++) {
      var e = document.createElement('i'), a = i / n * 6.283 + Math.random() * .5, R = 34 + Math.random() * 34, x = Math.cos(a) * R, y = Math.sin(a) * R, z = f === 'ring' ? 40 : f === 'drop' ? 9 : 7, col = C[i % 5];
      e.style.cssText = 'left:' + (c[0] - z / 2) + 'px;top:' + (c[1] - z / 2) + 'px;width:' + z + 'px;height:' + z + 'px;' + (f === 'ring' ? 'border:2px solid ' + col : f === 'star' || f === 'bolt' ? 'color:' + col + ';font-size:15px;line-height:1' : f === 'petal' ? 'background:' + col + ';border-radius:90% 0 90% 0' : f === 'drop' ? 'background:radial-gradient(circle at 32% 28%,#fff,' + col + '88 60%,transparent)' : 'background:' + col + ';box-shadow:0 0 8px ' + col);
      if (f === 'star') e.textContent = '✦'; if (f === 'bolt') e.textContent = 'ϟ'; d.appendChild(e);
      var K = f === 'ring' ? [{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(' + (1.6 + i * .5) + ')', opacity: 0 }] : [{ transform: 'translate(0,0) scale(.3)', opacity: 1 }, { transform: 'translate(' + x + 'px,' + y + 'px) rotate(' + (a * 60) + 'deg) scale(1)', opacity: 1, offset: .55 }, { transform: 'translate(' + x * 1.25 + 'px,' + (y * 1.25 + (f === 'petal' || f === 'drop' ? 16 : 0)) + 'px) rotate(' + a * 110 + 'deg) scale(0)', opacity: 0 }];
      if (back) K = K.reverse().map(function (q) { var o = Object.assign({}, q); if (o.offset) o.offset = 1 - o.offset; return o; });
      e.animate(K, { duration: back ? 330 : 560, delay: f === 'ring' ? i * 70 : 0, easing: 'ease-out', fill: 'both' });
    }
    document.body.appendChild(d); setTimeout(function () { d.remove(); }, 800);
  }
  function org(el, from) { var r = el.getBoundingClientRect(), c = mid(from); return Math.max(-20, Math.min(r.width + 20, c[0] - r.left)) + 'px ' + Math.max(-20, Math.min(r.height + 20, c[1] - r.top)) + 'px'; }
  function show(el, from) { burst(from); if (calm() || !el.animate) return; el.style.transformOrigin = org(el, from); el.__mz = lastZ = pick(Z.length, lastZ); el.animate(Z[el.__mz], { duration: 400, easing: 'cubic-bezier(.2,.9,.3,1)' }); }
  function shut(el, from, end) { burst(from, 1); if (calm() || !el.animate) return end(); el.style.transformOrigin = org(el, from); var K = Z[el.__mz || 0], o = K[0], done = 0, fin = function () { if (!done++) end(); }, a = el.animate([K[K.length - 1], o], { duration: 220, easing: 'cubic-bezier(.5,0,.9,.5)', fill: 'forwards' }); a.onfinish = fin; setTimeout(fin, 320); }

  /* ---------- rwPop ---------- */
  var P = null;
  function close() { if (!P) return; var p = P; P = null; var r = p.b.isConnected ? p.b.getBoundingClientRect() : p.r; if (!r.width) r = p.r; p.b.setAttribute('aria-expanded', 'false'); p.el.style.pointerEvents = 'none'; shut(p.el, r, function () { p.el.remove(); }); try { p.off && p.off(); } catch (e) {} }
  window.rwPop = function (b, html, on, off) {
    if (P && P.b === b) { close(); return null; } close(); var el = document.createElement('div'); el.className = 'rwPop'; el.setAttribute('role', 'menu'); el.innerHTML = html; el.style.visibility = 'hidden'; document.body.appendChild(el);
    var r = b.getBoundingClientRect(), w = el.offsetWidth, vh = innerHeight, up = r.top - 14, dn = vh - r.bottom - 14, h = el.offsetHeight, top = dn >= h || dn >= up; if (h > (top ? dn : up)) { el.style.maxHeight = Math.max(150, top ? dn : up) + 'px'; h = el.offsetHeight; }
    el.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.right - w + 6)) + 'px'; el.style.top = (top ? r.bottom + 8 : r.top - 8 - h) + 'px'; el.style.visibility = ''; b.setAttribute('aria-expanded', 'true'); P = { el: el, b: b, r: r, off: off, y: r.top }; show(el, r);
    el.addEventListener('click', function (e) { e.stopPropagation(); var x = e.target.closest('button'); if (x && on(x, close) !== false) close(); }); return { el: el, close: close };
  };
  window.rwPop.close = close; window.rwPop.fx = burst; window.rwPop.is = function (b) { return !!P && P.b === b; };
  document.addEventListener('pointerdown', function (e) { if (P && !P.el.contains(e.target) && !P.b.contains(e.target)) close(); }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && P) { e.stopImmediatePropagation(); close(); } }, true);
  document.addEventListener('scroll', function (e) { if (P && !P.el.contains(e.target) && Math.abs(P.b.getBoundingClientRect().top - P.y) > 24) close(); }, true);
  /* คลิปหาย/ฟีดวาดใหม่ = เมนูไม่ค้าง */ setInterval(function () { if (P && !P.b.isConnected) close(); }, 700);

  /* ---------- เมนูลอยเดิม: จับตัวที่โผล่หรือหายหลังกดปุ่ม ---------- */
  var OPEN = [], ob = null, ot = 0, SKIP = '.rwPop,.rwMf,.rwMgh,#rwFanM,#rwFanP,#rwFanBg,[data-nofx],.rwXg,#rwRf,.toast,[id*="oast"]';
  var vis = function (e) { return e.isConnected && e.offsetWidth > 0 && getComputedStyle(e).visibility !== 'hidden'; };
  function isMenu(e, b) {
    if (e.nodeType !== 1 || e.matches(SKIP) || e.closest(SKIP) || e.contains(b) || !vis(e)) return false; var s = getComputedStyle(e); if (s.position !== 'absolute' && s.position !== 'fixed') return false; var r = e.getBoundingClientRect(), q = b.getBoundingClientRect(); if (r.width < 90 || r.height < 40 || r.width > 460 || r.height > innerHeight * .7 || (r.width >= innerWidth - 4 && r.height > 200)) return false;
    if (e.querySelectorAll('button,a,[role="menuitem"],[data-act]').length < 2 || e.querySelector('video,textarea')) return false; var gx = Math.max(0, r.left - q.right, q.left - r.right), gy = Math.max(0, r.top - q.bottom, q.top - r.bottom); return gx < 70 && gy < 70;
  }
  function ghost(o) { if (lite() || o.e.id) /* v2.625 เมนูที่สไตล์ผูกกับ id: สำเนาที่ถูกถอด id จะเสียรูป (ไอคอนใหญ่เต็มจอ) ใช้แค่ประกาย */ return burst(o.b.isConnected ? o.b.getBoundingClientRect() : o.q, 1); var g = o.copy; g.className += ' rwMgh'; g.classList.remove('hidden'); g.removeAttribute('id'); g.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); }); g.style.cssText += ';display:' + o.dis + '!important;left:' + o.r.left + 'px!important;top:' + o.r.top + 'px!important;width:' + o.r.width + 'px;height:' + o.r.height + 'px;overflow:hidden'; g.__mz = o.z; document.body.appendChild(g); shut(g, o.b.isConnected && o.b.offsetWidth ? o.b.getBoundingClientRect() : o.q, function () { g.remove(); }); }
  function sweep() { OPEN = OPEN.filter(function (o) { if (vis(o.e)) return true; if (o.copy) ghost(o); return false; }); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button,[role="button"],a,summary,.menu-card'); OPEN.forEach(function (o) { if (vis(o.e)) { o.r = o.e.getBoundingClientRect(); o.dis = getComputedStyle(o.e).display; o.copy = o.e.cloneNode(true); } });
    if (b && b.matches('.menu-card,.fb-floating-nav button,[role="menuitem"]') && !b.closest(SKIP)) burst(b.getBoundingClientRect()); if (OPEN.length) setTimeout(sweep, 0); if (!b || b.closest('.rwPop')) return;
    var S = new Set(), look = function (L) { L.forEach(function (m) { if (m.type === 'childList') m.addedNodes.forEach(function (n) { if (n.nodeType === 1) S.add(n); }); else S.add(m.target); }); S.forEach(function (n) { if (b.isConnected && !OPEN.some(function (o) { return o.e === n || o.e.contains(n); }) && isMenu(n, b)) { show(n, b.getBoundingClientRect()); OPEN.push({ e: n, b: b, q: b.getBoundingClientRect(), z: n.__mz }); } }); S.clear(); if (OPEN.length) sweep(); };
    if (ob) ob.disconnect(); ob = new MutationObserver(look); ob.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] }); clearTimeout(ot); ot = setTimeout(function () { ob && ob.disconnect(); ob = null; }, 400);
  }, true);
})();
