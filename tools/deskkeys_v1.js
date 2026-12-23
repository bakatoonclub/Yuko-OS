/* v2.571 คอม: ESC = ปิดหน้าต่าง/แชต/เมนูที่อยู่บนสุดทีละชั้น (เด้งออก + เสียง กันข้อความค้างหาย) • คลิกขวา = แถบรีแอคตรงเมาส์ (แชตส่วนตัว แชตลอย กลุ่ม แชตโลก โพสต์ คอมเมนต์)
   Shift+คลิกขวา หรือคลิกขวาที่ลิงก์/ช่องพิมพ์/ข้อความที่ลากเลือก = เมนูปกติของเบราว์เซอร์ • หน้าต่างใหม่ไม่ต้องลงทะเบียน ขอแค่มีปุ่มปิด (✕, [data-x], [aria-label=ปิด]) • ห้ามปิดด้วย ESC: ใส่ data-rw-noesc • ตรวจ: tools/deskkeys_check.js */
(function () {
  if (window.rwEsc) return;
  var $ = function (i) { return document.getElementById(i); }, desk = function () { return innerWidth >= 768 && matchMedia('(hover:hover) and (pointer:fine)').matches; };
  /* เกม โทร ไลฟ์ และหน้าที่บังคับอ่าน: ESC ไม่ปิดให้ */
  var KEEP = /^(termsModal|authModal|forceRenameModal|welcomeGate|incomingAlertModal|callOverlay|liveStreamModal|rwLiveBox|rwAr|rwWd|rwMnGame|rwVaBar|rwUpdPop|rwSnow|a2hsGate)$/;
  var BASE = /^(rwPet|rwPetBub|rwPl|rwPl2|rwFlWrap|rwPsDisc|rwWcOrb|rwQOrb|rwFcBtn|rwEvBub|rwFanD|rwFanBg|rwShFab|yukoOrb|rwTgL|rwQtB|rwCompactNotice|rwBar|toastContainer|vidUpPill|rwUpOk|rwPhTx|rwDL|rwDR|rwdw.*|rwLogoFab)$/;
  var CLOSE = '[data-x],[data-a="x"],[data-g="x"],[data-h="x"],[data-sd="x"],[data-ph-a="x"],[data-v="x"],[data-k="x"],[data-d="x"],[data-tx],[data-mk="x"],[data-wa="x"],[data-wa="min"],[data-flc],.rw-xbtn,[id^="btnClose"],[id$="Close"],[data-close],[aria-label="ปิด"],[aria-label^="ปิดหน้าต่าง"],[aria-label="Close"]';
  var shown = function (e) { if (!e || !e.isConnected) return false; var r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || r.bottom < 1 || r.top > innerHeight - 1 || r.right < 1 || r.left > innerWidth - 1) return false; var s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > .05; };
  /* ชั้นบนสุด: ไล่จากกล่อง fixed ที่เห็นอยู่จริง แล้วเลือกตัวที่ถูกวาดทับบนสุด (z-index ของรากใน body) */
  function root(e) { var q = e, z = 0; while (q && q !== document.body) { var v = parseInt(getComputedStyle(q).zIndex, 10); if (v) z = v; if (q.parentElement === document.body) break; q = q.parentElement; } return z; }
  function layers() {
    var L = []; document.querySelectorAll('body>*,[id$="Modal"],[id$="Drawer"],[id$="Sheet"],[role="dialog"]').forEach(function (e, i) {
      if (/^(SCRIPT|STYLE|LINK|TEMPLATE|CANVAS)$/.test(e.tagName) || BASE.test(e.id) || !shown(e)) return; var s = getComputedStyle(e), r = e.getBoundingClientRect(), dlg = e.getAttribute('role') === 'dialog' || /(Modal|Drawer|Sheet)$/.test(e.id); if ((s.position !== 'fixed' && !dlg) || s.pointerEvents === 'none' || r.width < 150 || r.height < 90) return; if (e.tagName === 'NAV' || e.tagName === 'ASIDE' || e.tagName === 'HEADER' || e.closest('aside,nav')) return; if (!dlg && !btnOf(e) && !(r.width > innerWidth * .9 && r.height > innerHeight * .85 && /^rw/.test(e.id))) return;
      L.push({ e: e, z: root(e), o: i, own: parseInt(s.zIndex, 10) || 0 });
    }); return L.sort(function (a, b) { return b.z - a.z || (a.e.contains(b.e) ? 1 : b.e.contains(a.e) ? -1 : 0) || b.own - a.own || b.o - a.o; });
  }
  function btnOf(e) {
    var a = [].filter.call(e.querySelectorAll(CLOSE), function (b) { return shown(b) && !b.disabled && /^(BUTTON|A|DIV|SPAN)$/.test(b.tagName) && !(b.closest('[role=dialog],[id$="Modal"]') !== e && b.closest('[role=dialog],[id$="Modal"]') && e.contains(b.closest('[role=dialog],[id$="Modal"]'))); }); if (a.length) return a[0];
    return [].find.call(e.querySelectorAll('button'), function (b) { return shown(b) && !b.disabled && /^(✕|×|X|ปิด|ปิดหน้าต่าง|ยกเลิก|ไว้ก่อน)$/.test(b.textContent.trim()); }) || null;
  }
  var born = new WeakMap(); document.addEventListener('focusin', function (e) { var i = e.target; if (i.matches && i.matches('textarea,input') && !born.has(i)) born.set(i, i.value); }, true);
  function dirty(e) { return [].some.call(e.querySelectorAll('textarea,input:not([type]),input[type=text],input[type=url]'), function (i) { return shown(i) && i.value.trim() && born.has(i) && i.value !== born.get(i) && !/search|ค้นหา/i.test(i.id + i.placeholder); }); }
  var snd = function () { try { if (window.rwPolish) window.rwPolish.snd('close'); } catch (e) {} }, busy = 0, arm = null;
  function panel(e) { var W = innerWidth, k = [].filter.call(e.children, function (c) { var r = c.getBoundingClientRect(); return r.width > 140 && r.height > 80 && getComputedStyle(c).pointerEvents !== 'none' && !/rwSz/.test(c.className); }).sort(function (a, b) { return b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight; })[0], r = e.getBoundingClientRect(); return k && r.width > W * .9 ? k : e; }
  function out(e, done) {
    var p = panel(e), A = []; snd(); if (!p.animate) return done(); A.push(p.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(1.035) translateY(-6px)', opacity: 1, offset: .32 }, { transform: 'scale(.82) translateY(46px)', opacity: 0 }], { duration: 230, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' })); if (p !== e) A.push(e.animate([{ opacity: 1 }, { opacity: 1, offset: .35 }, { opacity: 0 }], { duration: 235, fill: 'forwards' }));
    setTimeout(function () { try { done(); } catch (er) {} setTimeout(function () { A.forEach(function (a) { a.cancel(); }); }, 340); }, 225);
  }
  /* ของเล็กที่ลอยทับ: ปิดก่อนหน้าต่าง */
  function small() {
    var m = $('mentionPop'); if (m && !m.classList.contains('hidden')) { m.classList.add('hidden'); return true; }
    var t = document.querySelector('#rwTgP [data-tx]'); if (t) { t.click(); return true; } var b = document.querySelector('#rwSfBox,#rwCrBar'); if (b && shown(b)) { b.remove(); return true; }
    var x = document.querySelectorAll('.rwRxP,.rwRxBg'); if (x.length) { x.forEach(function (e) { e.remove(); }); snd(); return true; } return false;
  }
  function esc() {
    if (small()) return true; var L = layers(), t = L[0]; if (!t) return false; var e = t.e; if (KEEP.test(e.id) || e.closest('[data-rw-noesc]') || e.querySelector(':scope>[data-rw-noesc]')) return null;
    if (e.id === 'rwMw') { var bk = e.querySelector('[data-mw="bk"]:not([hidden])'); if (bk && shown(bk)) { bk.click(); return true; } var mx = e.querySelector('[data-mw="x"]'); if (mx) { mx.click(); return true; } }
    if (dirty(e) && !(arm && arm.e === e && Date.now() - arm.t < 3500)) { arm = { e: e, t: Date.now() }; var p = panel(e); if (p.animate) p.animate([{ translate: '0 0' }, { translate: '-8px 0' }, { translate: '7px 0' }, { translate: '-3px 0' }, { translate: '0 0' }], { duration: 260 }); showToast('มีข้อความที่ยังไม่ส่ง กด ESC อีกครั้งเพื่อปิด', 'info'); return true; }
    arm = null; var b = btnOf(e); busy = Date.now() + 330; var f = document.activeElement; if (f && e.contains(f) && f.blur) f.blur();
    out(e, function () { if (e.id === 'privateChatModal' && b) { b.__go = 1; b.click(); return; } if (b && b.isConnected) b.click(); else if (/Modal$|Drawer$|Sheet$/.test(e.id) && e.classList.contains('fixed')) e.classList.add('hidden'); else e.click(); }); return true;
  }
  window.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || e.isComposing || !desk() || document.fullscreenElement) return; { var g = document.getElementById('rwWld'); if (g && !g.classList.contains('sub')) return; } /* v2.628 อยู่ในเกม: Esc เป็นของเกม */ if (e.repeat || Date.now() < busy) { e.preventDefault(); e.stopImmediatePropagation(); return; } var r = esc(); if (r) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  /* ---------- คลิกขวา ---------- */
  function at(id, x, y) { var d = $(id), k = d && d.firstElementChild; if (!k) return; d.classList.add('rwAtM'); var w = k.offsetWidth, h = k.offsetHeight; k.style.left = Math.max(10, Math.min(innerWidth - w - 10, x - 40)) + 'px'; k.style.top = (y + h + 14 > innerHeight ? Math.max(10, y - h - 8) : y + 8) + 'px'; }
  function fake(x, y) { return { getBoundingClientRect: function () { return { left: x - 34, right: x + 34, top: y - 4, bottom: y + 4, width: 68, height: 8 }; } }; }
  window.rwRxAt = fake;
  window.addEventListener('contextmenu', function (e) {
    if (!desk() || e.shiftKey) return; var t = e.target; if (!t || !t.closest || t.closest('input,textarea,select,[contenteditable=true],a[href],audio')) return; var sel = getSelection && getSelection(); if (sel && !sel.isCollapsed && String(sel).trim() && sel.containsNode && sel.containsNode(t, true)) return;
    var x = e.clientX, y = e.clientY, ok = function () { e.preventDefault(); e.stopImmediatePropagation(); }, b;
    if ((b = t.closest('#dmMessagesList [data-dm-msg]'))) { ok(); rwDmSheet(+b.dataset.dmMsg); return at('rwDmSheet', x, y); }
    if ((b = t.closest('#rwflBody [data-fmi]'))) { ok(); var id = b.dataset.fp, i = +b.dataset.fmi; return window.rwRx.picker(fake(x, y), ['❤️', '😂', '😮', '😢', '👍', '🔥'].map(function (k) { return { k: k, e: k, label: '' }; }), '', function (k) { var p = activeDmPeerId; try { activeDmPeerId = id; rwDmReact(i, k); } finally { activeDmPeerId = p; } window.dispatchEvent(new Event('rwfldraw')); }); }
    if ((b = t.closest('.yc-row')) && b.closest('[data-elist]')) { var c = b.querySelector('[data-eng="creact"][data-cid]:not([data-pick])'); if (c && window.rwCrOpen) { ok(); return window.rwCrOpen(c, x, y); } }
    if ((b = t.closest('article[data-pid]')) && !t.closest('[data-ebox]')) { var m = b.querySelector('[data-rxmain],[data-mprxmain]'); if (m && window.rwRx) { ok(); window.__rwRxNow = { x: x, y: y }; m.dispatchEvent(new window.PointerEvent('pointerdown', { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerType: 'mouse' })); window.__rwRxNow = null; } }
  }, true);
  var st = document.createElement('style'); st.id = 'rwDkCss3'; st.textContent = '#rwDmSheet.rwAtM{display:block!important;background:rgba(0,0,0,.12)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}#rwDmSheet.rwAtM>div{position:absolute;width:310px!important;max-width:calc(100vw - 20px)!important;padding:12px!important;border-radius:26px!important;box-shadow:0 20px 50px rgba(0,0,0,.6),0 0 30px rgba(139,92,246,.35);animation:rwDkI .2s cubic-bezier(.2,1.4,.4,1)}@keyframes rwDkI{from{opacity:0;transform:scale(.8)}}.rwfl-rx{display:inline-block;margin-top:3px;padding:1px 7px;border-radius:99px;font-size:12px;background:rgba(0,0,0,.35)}'; document.head.appendChild(st);
  window.rwEsc = { close: esc, layers: layers, btn: btnOf, out: out, panel: panel, dirty: dirty, ok: function (e) { return !KEEP.test(e.id) && !BASE.test(e.id); } };
})();
