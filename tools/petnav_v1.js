/* v2.595 เมนูน้องเรียงเป็นชั้น: กดเมนู = หน้าใหม่เลื่อนเข้าจากขวา หน้าเดิมถอยไปซ้าย • ปัดลง/✕/ESC = หน้านี้ตกลงไป หน้าก่อนหน้าขยายกลับขึ้นมา ทำได้เรื่อยๆ จนปิดเมนูหลัก
   หน้าใหม่ในชุดน้อง: เติมใน WIN (id: [ปุ่ม/ฟังก์ชันเปิดซ้ำ]) ไม่ต้องเขียนอะไรในหน้าต่างนั้น • ตรวจ: petnav_check • ฝังก่อน </body> (หลัง sheetfx_v1) */
(function () {
  if (window.rwPetNav || !window.rwEsc) return; var E = window.rwEsc, W = window, core = function () { return W.rwPetCore; };
  var WIN = {
    rwPh: function () { return function () { W.rwPetHub(); }; }, rwBag: function () { return function () { W.rwPetBag(); }; }, rwMk: function () { return function () { W.rwPetMarket(); }; }, rwPf: function () { return function () { core().profile(); }; },
    rwPetPnl: function () { var t = core().tabNow(); return function () { core().tab(t); }; }, rwPlay: function () { return function () { W.rwPetPlay(); }; }, rwQs: function () { return function () { W.rwQuest.open(); }; }, rwStd: function () { return function () { W.rwStudio(); }; },
    rwPmkW: function (e) { var b = e.querySelector('[data-t][aria-selected="true"]'), t = b ? b.dataset.t : 'shop'; return function () { W.rwPmk.open(t); }; }, rwForgeEd: null, rwPn: function (e) { var b = e.querySelector('[aria-selected="true"]'), t = b ? b.dataset.t : 'all'; return function () { W.rwPetBell.open(t); }; }, rwTr: function () { return function () { W.rwArenaTrain(); }; }, rwArena: null, rwAr: null, rwVo: null, rwGc: function () { return function () { W.rwGacha.open(); }; }, rwWk: function (e) { return e.__re || null; },
    rwMg: function (e) { var o = e.__o; return e.querySelector('[data-stbox]') ? function () { W.rwPetStatus(); } : o ? function () { W.rwMagic.open(o); } : null; }
  };
  var ST = [], cur = null, click = null, back = null, wait = 0, calm = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches || document.documentElement.classList.contains('rw-g0'); };
  var is = function (n) { return n.nodeType === 1 && WIN[n.id] !== undefined && !n.__ghost; }, key = function (e) { return e.id + (e.id === 'rwWk' ? ':' + (e.getAttribute('data-k') || '') : e.id === 'rwMg' ? ':' + ((e.querySelector('.hd b') || {}).textContent || '').slice(0, 24) : ''); }, gone = function (e) { return !e.isConnected || e.matches('.cl,.out'); };
  var tab = function () { var t = document.querySelector('.tab-panel:not(.hidden)'); return t ? t.id : ''; };
  function scr(e) { var l = [e].concat([].slice.call(e.querySelectorAll('.sh,.bdy,.body,.bd,.bd3,.psx,.mkb,div'))); for (var i = 0; i < l.length && i < 160; i++) if (l[i].scrollTop > 0) return { i: l[i].id, c: l[i].className, y: l[i].scrollTop }; return null; }
  function snap(e) { var f = WIN[e.id], r = null; try { r = f && f(e); } catch (x) {} return r ? { k: key(e), open: r, y: scr(e), tab: tab() } : null; }
  /* จำหน้าเดิมไว้ก่อนที่ปุ่มจะทำงาน */
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return; var w = t; while (w && w.parentElement !== document.body) w = w.parentElement; if (!w || !is(w)) { if (e.isTrusted) click = null; return; }
    var b = t.closest('button,a,[role=button],[data-h],[data-st],[data-bg],[data-d],[data-i]'), x = E.btn(w), shut = t === w || t.classList.contains('bd') || (b && (b === x || b.matches('[data-mg="x"],[data-h="x"],[data-x],[data-pf="x"],[data-a="x"],[aria-label="ปิด"]') || /^(✕|×|ปิด)$/.test(b.textContent.trim())));
    click = { w: w, at: Date.now(), shut: !!shut, s: shut ? null : snap(w), tab: tab(), g: null }; if (!shut && b && !calm() && w.querySelectorAll('*').length < 1300 && !w.querySelector('canvas,video,iframe')) { var c = click; c.box = E.panel(w).getBoundingClientRect(); c.g = w.cloneNode(true); }
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cur) click = { w: cur, at: Date.now(), shut: true, tab: tab() }; }, true);
  function still(l) { var p = E.panel(l); if (p.getAnimations) [l, p].concat([].slice.call(p.children, 0, 3)).forEach(function (q) { q.getAnimations().forEach(function (a) { try { if (a.effect.getComputedTiming().iterations !== Infinity) a.finish(); } catch (e) {} }); }); return p; }
  function slide(l, dir) { l.__nav = 1; if (calm() || !l.animate) return; requestAnimationFrame(function () { if (!l.isConnected) return; var p = still(l); if (p === l) p = l.firstElementChild && l.offsetWidth >= innerWidth ? l : l; p.animate(dir > 0 ? [{ transform: 'translateX(' + Math.min(innerWidth, 520) + 'px) scale(.96)', opacity: .3 }, { transform: 'translateX(-9px)', opacity: 1, offset: .72 }, { transform: 'none', opacity: 1 }] : [{ transform: 'translateY(-14px) scale(.9)', opacity: 0 }, { transform: 'translateY(2px) scale(1.012)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { duration: dir > 0 ? 340 : 300, easing: 'cubic-bezier(.22,.85,.3,1)' }); }); }
  function leave(o, l) { if (calm()) return; var g; if (l.isConnected) { g = l; } else { g = o.g; if (!g) return; g.__ghost = 1; g.style.pointerEvents = 'none'; g.inert = true; document.body.appendChild(g); } still(g); var p = E.panel(g), a = p.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(-' + Math.min(innerWidth * .6, 340) + 'px) scale(.9)', opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.4,0,.7,.4)', fill: 'forwards' }); if (p !== g) g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 270, fill: 'forwards' }); if (g !== l) setTimeout(function () { g.remove(); }, 270); else a.onfinish = function () { if (gone(l)) l.style.visibility = 'hidden'; }; }
  function push(s) { if (!s) return; if (ST.length && ST[ST.length - 1].k === s.k) return; ST.push(s); if (ST.length > 12) ST.shift(); }
  function came(n) {
    var c = click && Date.now() - click.at < 1300 ? click : null, k = key(n); clearTimeout(wait);
    if (back) { var b = back; back = null; cur = n; slide(n, -1); if (b.y) [0, 90, 260].forEach(function (d) { setTimeout(function () { var l = [n].concat([].slice.call(n.querySelectorAll(b.y.i ? '#' + b.y.i : 'div'))).filter(function (x) { return x.className === b.y.c; })[0]; if (l && l.scrollTop < b.y.y) l.scrollTop = b.y.y; }, d); }); return; }
    var old = cur; cur = n; if (!c || c.shut || !c.s) { if (!c && !(old && old.isConnected)) ST = []; return; } if (c.s.k === k) return;
    /* หน้าเดิมหายหรือกำลังหาย = เดินหน้า • ยังเปิดค้างอยู่ข้างใต้ = ซ้อนทับ ปิดแล้วเห็นหน้าเดิมเองอยู่แล้ว */
    if (gone(c.w)) { push(c.s); slide(n, 1); leave(c, c.w); } else { n.__on = c; } c.used = 1;
  }
  function left(n) {
    if (n !== cur) return; var c = click && Date.now() - click.at < 1500 ? click : null, live = [].filter.call(document.body.children, function (e) { return is(e) && !gone(e); }); if (live.length) { cur = live[live.length - 1]; return; } cur = null;
    if (c && !c.shut && c.w === n) { clearTimeout(wait); wait = setTimeout(function () { if (!cur) pop(c); }, 1000); } else { clearTimeout(wait); wait = setTimeout(function () { if (!cur) pop(c); }, 40); }
  }
  function pop(c) {
    if (!ST.length) return; if (ST[ST.length - 1].tab !== tab() || document.getElementById('rwWld') || E.layers().some(function (l) { return !is(l.e) && l.e.id !== 'rwPet'; })) { ST = []; return; }
    var s = ST.pop(); back = s; click = null; try { s.open(); } catch (e) { back = null; } setTimeout(function () { if (back === s) { back = null; if (!cur) pop(); } }, 700);
  }
  new MutationObserver(function (M) { M.forEach(function (m) { m.addedNodes.forEach(function (n) { if (is(n)) came(n); }); m.removedNodes.forEach(function (n) { if (is(n)) left(n); }); }); }).observe(document.body, { childList: true });
  W.rwPetNav = { stack: function () { return ST.map(function (s) { return s.k; }); }, clear: function () { ST = []; clearTimeout(wait); } }; W.rwPetHubCancel = W.rwPetNav.clear;
})();
