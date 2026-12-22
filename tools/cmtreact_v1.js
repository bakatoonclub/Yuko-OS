/* v2.488 คอมเมนต์: กดถูกใจค้าง → แถบอีโมจิ รูดเลือก ปล่อยเพื่อส่ง + แอนิเมชัน/เสียง — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwCr) return; window.__rwCr = 1;
  var RX = [['like', '👍', 'ถูกใจ'], ['love', '❤️', 'รักเลย'], ['haha', '😂', 'ขำ'], ['wow', '😮', 'ว้าว'], ['sad', '😢', 'เศร้า'], ['angry', '😡', 'โกรธ']];
  var bar = null, btn = null, hold = 0, sel = -1, swallow = 0, sx = 0, sy = 0, AC = null;
  var SEL = '[data-eng="creact"][data-cid]';
  function tone(f, at, len, vol) { var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + at; o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.5, t + len); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + len + 0.02); }
  function sound(kind, i) {
    try {
      if (window.__rwMute) return; var A = window.AudioContext || window.webkitAudioContext; if (!A) return; AC = AC || new A(); if (AC.state === 'suspended') AC.resume();
      if (kind === 'open') tone(520, 0, 0.14, 0.06); else if (kind === 'hover') tone(700 + i * 90, 0, 0.07, 0.05); else [784, 1047, 1319, 1568, 2093].forEach(function (f, k) { tone(f, k * 0.055, 0.22, 0.07); });
    } catch (e) {}
  }
  function close() { clearTimeout(hold); if (bar) { bar.remove(); bar = null; } sel = -1; btn = null; }
  function open() {
    if (!btn || !btn.isConnected) return; swallow = Date.now() + 100000;
    bar = document.createElement('div'); bar.id = 'rwCrBar';
    bar.innerHTML = RX.map(function (r, i) { return '<button type="button" data-i="' + i + '" style="animation-delay:' + i * 35 + 'ms" aria-label="' + r[2] + '"><span>' + r[1] + '</span><small>' + r[2] + '</small></button>'; }).join('');
    document.body.appendChild(bar);
    var b = btn.getBoundingClientRect(), w = bar.offsetWidth;
    bar.style.left = Math.max(8, Math.min(innerWidth - w - 8, b.left - 12)) + 'px'; bar.style.top = Math.max(8, b.top - bar.offsetHeight - 10) + 'px';
    sound('open'); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
    bar.addEventListener('click', function (e) { var x = e.target.closest('[data-i]'); if (x) pick(Number(x.dataset.i)); });
  }
  /* v2.571 คลิกขวาบนคอม: แถบขึ้นตรงเมาส์ แตะเลือกได้เลย */
  window.rwCrOpen = function (b, x, y) { close(); btn = b; open(); swallow = 0; if (!bar) return; bar.style.left = Math.max(8, Math.min(innerWidth - bar.offsetWidth - 8, x - 40)) + 'px'; bar.style.top = Math.max(8, y - bar.offsetHeight - 12) + 'px'; };
  function hover(x, y) {
    if (!bar) return; var t = document.elementFromPoint(x, y), h = t && t.closest && t.closest('#rwCrBar [data-i]');
    var i = h ? Number(h.dataset.i) : -1; if (i === sel) return; sel = i;
    bar.querySelectorAll('[data-i]').forEach(function (n, k) { n.classList.toggle('on', k === i); });
    if (i >= 0) { sound('hover', i); try { navigator.vibrate && navigator.vibrate(6); } catch (e) {} }
  }
  function burst(x, y, ic) {
    if (document.documentElement.classList.contains('rw-lite')) return;
    for (var i = 0; i < 14; i++) {
      var p = document.createElement('span'); p.textContent = i % 3 ? ic : '✨'; p.style.cssText = 'position:fixed;z-index:99996;pointer-events:none;left:' + x + 'px;top:' + y + 'px;font-size:' + (12 + Math.random() * 14) + 'px'; document.body.appendChild(p);
      if (!p.animate) { p.remove(); continue; }
      var a = i / 14 * Math.PI * 2, d = 40 + Math.random() * 60;
      p.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d - 30) + 'px) scale(1.2) rotate(' + (Math.random() * 90 - 45) + 'deg)', opacity: 0 }], { duration: 750 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' }).onfinish = (function (el) { return function () { el.remove(); }; })(p);
    }
  }
  function pick(i) {
    var r = RX[i], b = btn; if (!r || !b) return close();
    var cid = b.dataset.cid, root = b.closest('[data-elist]') || document, target = root.querySelector('[data-cpick-row="' + cid + '"] [data-r="' + r[0] + '"]');
    var q = bar && bar.children[i].getBoundingClientRect(); close(); swallow = Date.now() + 400;
    if (q) burst(q.left + q.width / 2, q.top + q.height / 2, r[1]);
    sound('pick'); if (target) { target.__rwPass = 1; target.click(); }
  }
  document.addEventListener('pointerdown', function (e) {
    if (bar && !e.target.closest('#rwCrBar')) { close(); swallow = 0; }
    var t = e.target.closest && e.target.closest(SEL); if (!t || t.closest('[data-cpick-row]')) return;
    close(); swallow = 0; btn = t; sx = e.clientX; sy = e.clientY; try { if (t.releasePointerCapture) t.releasePointerCapture(e.pointerId); } catch (er) {} hold = setTimeout(open, 320);
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!btn) return; if (!bar) { if (Math.hypot(e.clientX - sx, e.clientY - sy) > 10) { clearTimeout(hold); btn = null; } return; }
    hover(e.clientX, e.clientY);
  }, { passive: true });
  document.addEventListener('touchmove', function (e) { if (bar) { e.preventDefault(); var t = e.touches[0]; hover(t.clientX, t.clientY); } }, { passive: false });
  var release = function () { clearTimeout(hold); if (!bar) { btn = null; return; } if (sel >= 0) pick(sel); else swallow = Date.now() + 400; /* ปล่อยนอกแถบ: แถบค้างไว้ให้แตะเลือก */ };
  document.addEventListener('pointerup', release, true); document.addEventListener('touchend', release, true);
  /* กันคลิกถูกใจซ้อนหลังกดค้าง */
  window.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#rwCrBar')) return; var t = e.target.closest && e.target.closest(SEL); if (t && !t.__rwPass && Date.now() < swallow && !t.closest('[data-cpick-row]')) { e.preventDefault(); e.stopImmediatePropagation(); swallow = 0; } if (t) t.__rwPass = 0; }, true);
  document.addEventListener('contextmenu', function (e) { if (e.target.closest && e.target.closest(SEL + ',#rwCrBar')) e.preventDefault(); }, true);
  var css = document.createElement('style'); css.id = 'rwCrCss';
  css.textContent = SEL + '{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation}' +
    '#rwCrBar{position:fixed;z-index:99995;display:flex;gap:2px;padding:6px 8px;border-radius:99px;background:rgba(30,27,52,.97);border:1px solid rgba(196,181,253,.45);box-shadow:0 14px 34px rgba(0,0,0,.55),0 0 26px rgba(139,92,246,.45);animation:rwCrIn .28s cubic-bezier(.2,1.5,.4,1)}@keyframes rwCrIn{from{transform:translateY(12px) scale(.7);opacity:0}}' +
    '#rwCrBar button{position:relative;width:44px;height:44px;min-width:0!important;min-height:0!important;padding:0!important;border:0!important;background:transparent!important;animation:rwCrPop .35s cubic-bezier(.2,1.7,.4,1) both;touch-action:none}@keyframes rwCrPop{from{transform:translateY(16px) scale(.3);opacity:0}}' +
    '#rwCrBar span{display:inline-block;font-size:27px;transition:transform .16s cubic-bezier(.2,1.8,.4,1)}#rwCrBar .on span{transform:translateY(-20px) scale(1.75)}#rwCrBar small{position:absolute;left:50%;bottom:calc(100% + 30px);translate:-50% 0;padding:2px 8px;border-radius:99px;background:#000c;color:#fff;font-size:10.5px;font-weight:800;white-space:nowrap;opacity:0}#rwCrBar .on small{opacity:1}';
  document.head.appendChild(css);
})();
