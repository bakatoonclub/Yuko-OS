/* v2.576 หน้าต่างทุกบาน: เปิดเด้งขึ้น + เสียง • ปิดย่อลง + เสียง • ลากลงเพื่อปิด (นิ้วบนมือถือ/แท็บเล็ต, เมาส์จับแถบหัวบนคอม)
   หน้าต่างใหม่ไม่ต้องลงทะเบียน: กล่อง fixed ใต้ body ที่มีแผ่นข้างในและปุ่มปิด ได้เองทั้งหมด (ใช้ตัวหาปุ่มปิดชุดเดียวกับ rwEsc) • ไม่ให้ลาก: ใส่ data-rw-nodrag • มีข้อความพิมพ์ค้าง = เด้งกลับ ไม่ปิด • ตรวจ: tools/sheetfx_check.js */
(function () {
  if (window.rwSheetFx || !window.rwEsc) return;
  var E = window.rwEsc, NM = /(Modal|Sheet|Drawer)$/, seen = new window.WeakSet(), lastO = 0, D = null, eat = 0;
  var calm = function () { try { return window.rwGfx && +window.rwGfx.level === 0 || (window.rwGfx && typeof window.rwGfx.level === 'function' && window.rwGfx.level() === 0); } catch (e) { return false; } };
  var snd = function (k) { try { if (window.rwPolish) window.rwPolish.snd(k); } catch (e) {} };
  /* ชั้นหน้าต่างที่จุดนี้อยู่ */
  function layer(t) {
    for (var q = t; q && q !== document.body && q !== document.documentElement; q = q.parentElement) {
      if (!(q.parentElement === document.body || NM.test(q.id) || q.getAttribute('role') === 'dialog')) continue;
      if (getComputedStyle(q).position !== 'fixed') continue; if (!E.ok(q) || q.closest('[data-rw-noesc]') || q.querySelector(':scope>[data-rw-noesc]')) return null; var r = q.getBoundingClientRect(); return r.width > 180 && r.height > 120 ? q : null;
    } return null;
  }
  function scrim(l) { var r = l.getBoundingClientRect(); return r.width >= innerWidth * .9 && r.height >= innerHeight * .8; }
  /* ---------- เปิด ---------- */
  function opened(l) {
    if (!l.isConnected || !E.ok(l) || calm()) return; var s = getComputedStyle(l); if (s.position !== 'fixed' || s.display === 'none' || !scrim(l) || s.pointerEvents === 'none') return; var p = E.panel(l); if (p === l || !E.btn(l)) return;
    grip(l, p); var own = p.getAnimations && p.getAnimations().some(function (a) { return a.playState === 'running'; });
    if (!own && p.animate && !l.__nav) { var low = p.getBoundingClientRect().bottom > innerHeight - 40; p.animate(low ? [{ translate: '0 46%', opacity: .2 }, { translate: '0 -9px', opacity: 1, offset: .68 }, { translate: '0 0', opacity: 1 }] : [{ scale: '.86', translate: '0 26px', opacity: 0 }, { scale: '1.018', translate: '0 -4px', opacity: 1, offset: .66 }, { scale: '1', translate: '0 0', opacity: 1 }], { duration: 330, easing: 'cubic-bezier(.22,.9,.36,1)' }); l.animate([{ backgroundColor: 'transparent' }, {}], { duration: 220 }); }
    if (Date.now() - lastO > 260) { lastO = Date.now(); snd('open'); }
  }
  function grip(l, p) { if (!matchMedia('(pointer:coarse)').matches || p.querySelector(':scope>.rwGrip') || l.closest('[data-rw-nodrag]')) return; if (getComputedStyle(p).position === 'static') { var A = p.querySelectorAll('*'); if (A.length > 500 || [].some.call(A, function (x) { return x.offsetParent === l && getComputedStyle(x).position === 'absolute'; })) return; p.style.position = 'relative'; } var f = p.firstElementChild; if (f && f.offsetHeight < 9 && f.offsetWidth < 80) return; var g = document.createElement('i'); g.className = 'rwGrip'; g.setAttribute('aria-hidden', 'true'); p.appendChild(g); }
  var later = function (n) { if (n.nodeType !== 1 || seen.has(n) || /^(SCRIPT|STYLE|LINK)$/.test(n.tagName)) return; seen.add(n); requestAnimationFrame(function () { opened(n); }); };
  new MutationObserver(function (M) { M.forEach(function (m) { m.addedNodes.forEach(later); }); }).observe(document.body, { childList: true });
  var hid = new MutationObserver(function (M) { M.forEach(function (m) { if (/\bhidden\b/.test(m.oldValue || '') && !m.target.classList.contains('hidden')) requestAnimationFrame(function () { opened(m.target); }); }); });
  document.querySelectorAll('[id$="Modal"],[id$="Sheet"],[id$="Drawer"]').forEach(function (e) { hid.observe(e, { attributes: true, attributeFilter: ['class'], attributeOldValue: true }); });
  /* ---------- ปิดด้วยปุ่ม / แตะนอกแผ่น ---------- */
  function shut(l, b) { b.__fx = 1; try { b.click(); } finally { b.__fx = 0; } }
  window.addEventListener('click', function (e) {
    if (e.isTrusted && eat && Date.now() - eat < 400) { eat = 0; e.preventDefault(); e.stopImmediatePropagation(); return; }
    if (!e.isTrusted || !e.target.closest || calm()) return; var t = e.target, b = t.closest('button,a,[role=button]'), l = layer(t); if (!l || !scrim(l) || E.panel(l) === l) return;
    if (b) { if (b.__fx || E.btn(l) !== b || l.id === 'privateChatModal') return; e.preventDefault(); e.stopImmediatePropagation(); if (l.__fxB) return; l.__fxB = 1; E.out(l, function () { l.__fxB = 0; shut(l, b); }); return; }
    if (t === l) { var c = l.cloneNode(true), w = l.parentNode; setTimeout(function () { if (l.isConnected || !w || (l.id && document.getElementById(l.id))) return; ghost(c); }, 0); }
  }, true);
  function ghost(c) { if (c.querySelectorAll('*').length > 1500) return snd('close'); c.querySelectorAll('video,audio,iframe').forEach(function (m) { m.remove(); }); c.style.pointerEvents = 'none'; c.inert = true; seen.add(c); document.body.appendChild(c); E.out(c, function () { c.remove(); }); }
  /* ---------- ลากลงเพื่อปิด ---------- */
  var NO = 'input,textarea,select,canvas,audio,[contenteditable=true],[data-rw-nodrag],[draggable=true],[role=slider],.leaflet-container';
  function begin(t, x, y, mouse) {
    if (!t.closest || t.closest(NO)) return null; var l = layer(t); if (!l) return null; var p = E.panel(l), r = p.getBoundingClientRect(), whole = r.height > innerHeight * .93; if (!p.contains(t) || r.width > innerWidth + 2) return null; if (p === l && !whole && !E.btn(l)) return null; if ((mouse || whole) && y - r.top > 72) return null; if (mouse && t.closest('button,a,[role=button]')) return null; if (p === l && !mouse && !whole && NM.test(l.id) === false && !/^rw/.test(l.id)) return null;
    for (var q = t; q && q !== p.parentElement; q = q.parentElement) { var s = getComputedStyle(q); if (s.touchAction === 'none') return null; if (q.scrollTop > 0 && /(auto|scroll)/.test(s.overflowY)) return null; if (q === p) break; }
    var b = E.btn(l); if (!b && !scrim(l)) return null; /* v2.632 นิ้วขยับนิดเดียวตอนกดปุ่มห้ามนับเป็นการลาก (เดิม 9px กลืนการกด) • ลากจากเนื้อหาต้องลากไกลจริงจึงปิด สะบัดเบาๆ ไม่ปิด */ return { l: l, p: p, b: b, c: mouse ? null : t.closest('button,a,[role=button],[data-h],summary,label'), low: !mouse && y - r.top > 84, x: x, y: y, h: r.height, on: 0, dy: 0, T: [], hit: 0 };
  }
  function move(x, y, ev) {
    var d = D; if (!d) return; var dx = x - d.x, dy = y - d.y; if (!d.on) { if (Math.hypot(dx, dy) < (d.c ? 26 : 9)) { if (Math.hypot(dx, dy) > 8) d.mv = 1; return; } if (dy < 0 || Math.abs(dx) > dy * .75) { end0(); return; } d.on = 1; d.y = y; dy = 0; d.p.style.willChange = 'translate'; d.p.style.transition = 'none'; }
    if (ev && ev.cancelable) ev.preventDefault(); d.dy = Math.max(0, dy); d.T.push([performance.now(), d.dy]); if (d.T.length > 6) d.T.shift(); d.p.style.translate = '0 ' + d.dy + 'px'; d.l.style.opacity = d.p === d.l ? '' : String(Math.max(.35, 1 - d.dy / (d.h * 1.6)));
    var over = d.dy > lim(d); if (over !== !!d.hit) { d.hit = over ? 1 : 0; if (over) { try { navigator.vibrate && navigator.vibrate(9); } catch (e) {} } }
  }
  var lim = function (d) { return d.low ? Math.min(220, d.h * .42) : Math.min(150, d.h * .3); };
  function clean(d) { d.p.style.translate = ''; d.p.style.willChange = ''; d.p.style.transition = ''; d.l.style.opacity = ''; }
  function end0() { D = null; document.removeEventListener('touchmove', tm, { passive: false }); }
  /* นิ้วขยับ 9–26px บนปุ่ม: เบราว์เซอร์บางตัวไม่ส่ง click ให้ → กดแทน และกัน click จริงที่มาช้าไม่ให้ซ้ำ */
  function nudge(b) { var got = 0, f = function (e) { if (e.isTrusted) got = 1; }; window.addEventListener('click', f, true); setTimeout(function () { window.removeEventListener('click', f, true); if (got || !b.isConnected || b.disabled) return; eat = Date.now(); b.click(); }, 70); }
  function end() {
    var d = D; end0(); if (d && !d.on && d.c && d.mv) return nudge(d.c); if (!d || !d.on) return; eat = Date.now(); var a = d.T[0], z = d.T[d.T.length - 1], v = a && z && z[0] > a[0] ? (z[1] - a[1]) / (z[0] - a[0]) : 0, go = d.dy > lim(d) || (!d.low && v > .55 && d.dy > 34);
    if (go && E.dirty(d.l)) { go = false; showToast('มีข้อความที่ยังไม่ส่ง กดปุ่มปิดถ้าต้องการออก', 'info'); }
    if (!go) { var y = d.dy; clean(d); if (d.p.animate) d.p.animate([{ translate: '0 ' + y + 'px' }, { translate: '0 -7px', offset: .7 }, { translate: '0 0' }], { duration: 300, easing: 'ease-out' }); snd('tap'); return; }
    snd('close'); var from = d.dy, A = [d.p.animate([{ translate: '0 ' + from + 'px' }, { translate: '0 ' + (innerHeight - d.p.getBoundingClientRect().top + from + 30) + 'px' }], { duration: Math.max(130, 240 - v * 60), easing: 'ease-in', fill: 'forwards' }), d.l.animate([{ opacity: d.l.style.opacity || 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' })];
    setTimeout(function () { clean(d); var b = d.b && d.b.isConnected ? d.b : E.btn(d.l); try { if (b) { if (d.l.id === 'privateChatModal') b.__go = 1; shut(d.l, b); } else d.l.click(); if (d.l.isConnected && /^rw/.test(d.l.id)) { d.l.style.visibility = 'hidden'; setTimeout(function () { if (d.l.isConnected && !d.l.matches('.out,.cl')) d.l.style.visibility = ''; }, 900); } } finally { setTimeout(function () { A.forEach(function (x) { x.cancel(); }); }, 60); } }, 225);
  }
  function tm(e) { if (e.touches.length > 1) { if (D && D.on) clean(D); return end0(); } move(e.touches[0].clientX, e.touches[0].clientY, e); }
  document.addEventListener('touchstart', function (e) { if (e.touches.length !== 1) return; var t = e.touches[0]; D = begin(e.target, t.clientX, t.clientY, false); if (D) document.addEventListener('touchmove', tm, { passive: false }); }, { passive: true, capture: true });
  document.addEventListener('touchend', end, true); document.addEventListener('touchcancel', function () { var d = D; end0(); if (d && d.on) clean(d); }, true);
  document.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button) return; D = begin(e.target, e.clientX, e.clientY, true); }, true);
  document.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && D) { if (!e.buttons) return end(); move(e.clientX, e.clientY, D.on ? e : null); } }, true); document.addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse') end(); }, true);
  var c = document.createElement('style'); c.id = 'rwSfxCss'; c.textContent = '/* ข้อความแจ้งสั้นๆ แตะทะลุถึงปุ่มข้างใต้ */#toast{pointer-events:none!important}#toast :is(button,a){pointer-events:auto!important}.rwGrip{position:absolute;z-index:5;top:7px;left:50%;width:42px;height:4.5px;margin-left:-21px;border-radius:99px;background:rgba(255,255,255,.32);pointer-events:none}'; document.head.appendChild(c);
  window.rwSheetFx = { layer: layer, opened: opened };
})();
