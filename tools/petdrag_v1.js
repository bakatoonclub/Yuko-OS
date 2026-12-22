/* v2.535 ลากแล้ววางในระบบสัตว์เลี้ยง: กระเป๋า • โปรไฟล์น้อง • ช่องน้องในลานเล่น
   ตรวจความเข้ากันก่อนเสมอ (ช่อง / ชนิดของ / สายอาชีพ) — ของที่มี cls หรือ only ในแคตตาล็อกจะถูกตรวจให้อัตโนมัติ */
(function () {
  if (window.__rwPdrag) return; window.__rwPdrag = 1;
  var SLOT = { head: 'หัว', face: 'หน้า', body: 'ตัว', back: 'หลัง', feet: 'เท้า' };
  var core = function () { return window.rwPetCore; };
  var item = function (id) { return ((window.rwPetAllItems && window.rwPetAllItems()) || []).filter(function (x) { return x.id === id; })[0]; };
  var css = document.createElement('style'); css.id = 'rwPdragCss';
  css.textContent = '.rwDg{position:fixed;z-index:2147483200;pointer-events:none;translate:-50% -60%;scale:1.12;opacity:.95;filter:drop-shadow(0 12px 18px rgba(0,0,0,.55));margin:0!important;animation:none!important}.rwDropOk{outline:3px solid #34d399!important;outline-offset:2px;box-shadow:0 0 22px #34d399!important}.rwDropNo{outline:3px solid #fb7185!important;outline-offset:2px}.rwDropHint{outline:2px dashed rgba(196,181,253,.8)!important;outline-offset:2px}.rwShake{animation:rwShake .4s}@keyframes rwShake{25%{translate:-7px 0}75%{translate:7px 0}}.rwDragging{opacity:.35!important}'
    + '#rwBag .it,#rwBag .slot.full,#rwPlay .sl.has,#rwPlay .pc,#rwPf [data-pf="wear"],#rwPf [data-pf="use"],#rwPf [data-pf="bfset"]{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}';
  document.head.appendChild(css);

  /* ของชิ้นนี้ใช้กับปลายทางได้ไหม → '' = ได้ , ข้อความ = เหตุผลที่ไม่ได้ */
  function why(it, slot) {
    if (!it) return 'ไม่พบไอเท็มนี้';
    var S = core() && core().S(); if (!S) return 'เปิดน้องก่อนนะ';
    if (it.g === 'hu') return 'ไอเท็มนี้ใช้กับน้องไม่ได้ เป็นของตัวละครคน';
    if (it.cls && S.cls && it.cls !== S.cls) return 'ไอเท็มนี้ใช้กับน้องไม่ได้ ต้องเป็นสายอาชีพเดียวกัน';
    if (it.cls && !S.cls) return 'ไอเท็มนี้ใช้กับน้องไม่ได้ น้องยังไม่มีสายอาชีพ';
    if (Array.isArray(it.only) && it.only.length && it.only.indexOf(S.skin) < 0) return 'ไอเท็มนี้ใช้กับน้องไม่ได้ เป็นของสายพันธุ์อื่น';
    if (slot === 'bf') return it.g === 'med' ? '' : 'ช่องบัฟใส่ได้เฉพาะยา';
    if (slot && slot !== 'pet') { if (!it.s) return 'ของชิ้นนี้ไม่ใช่ชุด ลากไปที่ตัวน้องเพื่อใช้'; if (it.s !== slot) return 'ช่องนี้สำหรับ' + SLOT[slot] + ' แต่ของชิ้นนี้เป็นของ' + SLOT[it.s]; }
    return '';
  }
  window.rwPetCanUse = why;
  var say = function (m) { try { showToast(m, 'warn'); } catch (e) {} };

  /* กติกาแต่ละหน้า: src = สิ่งที่ลากได้ , targets = จุดวาง , check = ได้/เหตุผล , drop = ทำจริง */
  var RULES = [
    { root: '#rwBag', src: '.it', targets: '.slot,.doll .me', check: function (s, t) { return why(item(s.dataset.id), t.classList.contains('slot') ? t.dataset.id : 'pet'); },
      drop: function (s) { if (!(s.dataset.bg === 'wear' && s.classList.contains('on'))) s.click(); } },
    { root: '#rwBag', src: '.slot.full', targets: '.body,.tabs', check: function () { return ''; },
      drop: function (s) { var C = core(), sl = s.dataset.id; C.S().eq[sl] = ''; C.save(); var b = document.querySelector('#rwBag [data-bg="tab"][data-id="wear"]'); if (b) b.click(); } },
    { root: '#rwPf', src: '[data-pf="wear"],[data-pf="use"]', targets: '.st,.sd button', check: function (s, t) { var sl = t.dataset && t.dataset.sl; return why(item(s.dataset.id), !sl ? 'pet' : /^bf/.test(sl) ? 'bf' : sl === 'deco' ? 'pet' : sl); },
      drop: function (s) { s.click(); } },
    { root: '#rwPf', src: '[data-pf="bfset"]', targets: '.sd button[data-sl^="bf"]', check: function (s) { return why(item(s.dataset.id), 'bf'); }, drop: function (s) { s.click(); } },
    { root: '#rwPlay', src: '.pc,.sl.has', targets: '.team .sl,.stage,.pickbox', check: function (s, t) { if (s.classList.contains('pc') && t.classList.contains('pickbox')) return ' '; return ''; },
      drop: function (s, t) {
        var root = document.getElementById('rwPlay'), id = s.dataset.id, q = function (x) { var n = root.querySelector(x); if (n) n.click(); }, C = core(), S = C.S();
        var toMain = t.classList.contains('stage') || t.classList.contains('main');
        if (s.classList.contains('pc')) { s.click(); if (toMain) { q('.team .sl[data-id="' + id + '"]'); q('[data-p="main"]'); } return; }
        if (id === S.skin) { if (t.dataset.id && t.dataset.id !== id) { q('.team .sl[data-id="' + t.dataset.id + '"]'); q('[data-p="main"]'); } return; }
        if (toMain) { q('.team .sl[data-id="' + id + '"]'); q('[data-p="main"]'); return; }
        if (t.classList.contains('pickbox')) { q('.team .sl[data-id="' + id + '"]'); q('[data-p="drop"]'); return; }
        var team = (S.team || []).filter(function (x) { return x !== id; }), at = t.dataset.id ? team.indexOf(t.dataset.id) : team.length; team.splice(at < 0 ? team.length : at, 0, id); S.team = team.slice(0, 4); C.save(); q('.team .sl[data-id="' + id + '"]');
      } }
  ];

  var d = null, holdT = 0, swallow = 0;
  function targetAt(x, y) {
    var root = d.root, n = document.elementsFromPoint(x, y).filter(function (e) { return root.contains(e); })[0]; if (!n) return null; /* ข้ามป๊อปอัป/แจ้งเตือนที่บังอยู่ */
    var t = n.closest(d.rule.targets.split(',').map(function (s) { return d.rule.root + ' ' + s; }).join(','));
    return t && root.contains(t) && t !== d.src ? t : null;
  }
  function mark(on) { d.root.querySelectorAll(d.rule.targets).forEach(function (t) { t.classList.toggle('rwDropHint', on && t !== d.src && !d.rule.check(d.src, t)); if (!on) t.classList.remove('rwDropOk', 'rwDropNo'); }); }
  function begin() {
    if (!d || d.on) return; d.on = true;
    var r = d.src.getBoundingClientRect(), g = d.src.cloneNode(true); g.removeAttribute('id'); g.classList.add('rwDg'); g.style.width = r.width + 'px'; g.style.height = r.height + 'px'; g.style.left = d.x + 'px'; g.style.top = d.y + 'px';
    d.root.appendChild(g); g.style.position = 'fixed'; d.ghost = g; d.src.classList.add('rwDragging'); mark(true);
    try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
  }
  function move(x, y) {
    d.ghost.style.left = x + 'px'; d.ghost.style.top = y + 'px';
    var t = targetAt(x, y); if (t !== d.over) { if (d.over) d.over.classList.remove('rwDropOk', 'rwDropNo'); d.over = t; if (t) t.classList.add(d.rule.check(d.src, t) ? 'rwDropNo' : 'rwDropOk'); }
    /* เลื่อนรายการเองเมื่อลากไปชิดขอบ */
    var sc = d.root.querySelector('.sh,.pc .pb,.body'); if (sc && sc.scrollHeight > sc.clientHeight) { var b = sc.getBoundingClientRect(); if (y > b.bottom - 40) sc.scrollTop += 9; else if (y < b.top + 40) sc.scrollTop -= 9; }
  }
  function end(cancel) {
    clearTimeout(holdT); if (!d) return; var z = d; if (!z.on) { d = null; return; }
    var t = z.over; mark(false); if (z.ghost) z.ghost.remove(); z.src.classList.remove('rwDragging'); swallow = Date.now() + 450; d = null;
    if (cancel || !t) return;
    var no = z.rule.check(z.src, t);
    if (no) { if (no.trim()) say(no); t.classList.add('rwShake'); setTimeout(function () { t.classList.remove('rwShake'); }, 450); return; }
    d = null; swallow = 0; z.rule.drop(z.src, t); swallow = Date.now() + 450;
    try { window.rwPetReact && window.rwPetReact(document.querySelector('#rwBag .doll .me,#rwPlay .me .in,#rwPf .rwpv'), null, null, ['✨', '💫']); navigator.vibrate && navigator.vibrate(18); } catch (e) {}
  }
  document.addEventListener('pointerdown', function (e) {
    if (e.button || d || !e.target.closest) return;
    for (var i = 0; i < RULES.length; i++) {
      var R = RULES[i], src = e.target.closest(R.src.split(',').map(function (s) { return R.root + ' ' + s; }).join(',')); if (!src || src.disabled) continue;
      d = { rule: R, src: src, root: src.closest(R.root), x: e.clientX, y: e.clientY, on: false, mouse: e.pointerType === 'mouse', over: null };
      clearTimeout(holdT); if (!d.mouse) holdT = setTimeout(begin, 220); return;
    }
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!d) return;
    if (!d.on) { var far = Math.hypot(e.clientX - d.x, e.clientY - d.y); if (d.mouse && far > 6) begin(); else if (!d.mouse && far > 10) { clearTimeout(holdT); d = null; } if (!d || !d.on) return; }
    d.x = e.clientX; d.y = e.clientY; move(e.clientX, e.clientY);
  }, true);
  document.addEventListener('touchmove', function (e) { if (d && d.on) { e.preventDefault(); var t = e.touches[0]; move(t.clientX, t.clientY); } }, { passive: false, capture: true });
  document.addEventListener('pointerup', function (e) { if (d && d.on) { move(e.clientX, e.clientY); } end(false); }, true);
  document.addEventListener('pointercancel', function () { if (d && d.on && !d.mouse) return; end(true); }, true);
  document.addEventListener('touchend', function () { if (d && d.on) end(false); }, true);
  window.addEventListener('click', function (e) { if (swallow && Date.now() < swallow && e.isTrusted) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  document.addEventListener('contextmenu', function (e) { if (d) e.preventDefault(); }, true);
})();
