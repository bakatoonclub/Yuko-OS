/* v2.376 ปุ่ม “แชตถึงเพื่อน” มุมขวา: พาสเทลน้ำเงิน-ชมพู ซ่อนครึ่งดวงชิดขอบขวา ดึงออกมาได้ ปล่อยแล้วเด้งกลับด้วยฟิสิกส์สปริง • ดึงจนสุดหรือแตะ = เปิดแชตเพื่อน */
(function () {
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  const PK = 'rw_fc_y', LW = 112; let b = null, half = 66, x = 0, v = 0, target = 0, raf = 0, drag = null, lastT = 0, crossed = false;
  function css() {
    if (document.getElementById('rwFcCss')) return; const c = document.createElement('style'); c.id = 'rwFcCss';
    c.textContent = '#rwFcBtn{position:fixed;right:max(8px,env(safe-area-inset-right));z-index:9290;height:46px;padding:0 12px;display:flex;align-items:center;border-radius:99px;border:1px solid rgba(255,255,255,.75);color:#3b2a66;font-weight:900;font-size:13.5px;white-space:nowrap;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;background:linear-gradient(120deg,#a5c8ff 0%,#c9b6ff 52%,#ffb3d9 100%);box-shadow:0 6px 18px -4px rgba(147,130,255,.75),inset 0 1px 0 rgba(255,255,255,.8)}#rwFcBtn .lb{overflow:hidden;max-width:0;opacity:0}'
      + '#rwFcBtn:active{cursor:grabbing}#rwFcBtn .ic{font-size:20px;filter:drop-shadow(0 1px 2px rgba(255,255,255,.8))}#rwFcBtn b{position:absolute;left:-6px;top:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#ef4444;color:#fff;font-size:11px;line-height:20px;text-align:center;display:none}#rwFcBtn.un b{display:block}'
      + '#rwFcBtn.un{animation:rwFcGlow 1.6s ease-in-out infinite}'
      + '@keyframes rwFcGlow{0%,100%{box-shadow:0 6px 18px -4px rgba(147,130,255,.75),0 0 0 0 rgba(255,179,217,.0)}50%{box-shadow:0 6px 22px -2px rgba(255,179,217,.95),0 0 18px 4px rgba(165,200,255,.7)}}'
      + '@media (prefers-reduced-motion:reduce){#rwFcBtn.un{animation:none}}';
    document.head.appendChild(c);
  }
  function unreadN() { try { const u = state.dmUnread || {}; return Object.keys(u).reduce(function (a, k) { return a + (Number(u[k]) || 0); }, 0); } catch (e) { return 0; } }
  function paint() { if (!b) return; const k = Math.max(0, x / half), l = b.lastElementChild; l.style.maxWidth = Math.round(Math.min(1.15, k) * LW) + 'px'; l.style.opacity = Math.min(1, k * 1.4); l.style.paddingLeft = Math.round(Math.min(1, k) * 8) + 'px'; } /* v2.561 พัก = วงกลมเต็มดวงในจอ ดึงแล้วยืดเป็นแคปซูล */
  function step(t) {
    if (drag) { raf = 0; return; } const dt = Math.min(0.032, (t - lastT) / 1000 || 0.016); lastT = t;
    const k = 240, c = 15; v += (-k * (x - target) - c * v) * dt; x += v * dt; paint();
    if (Math.abs(v) < 4 && Math.abs(x - target) < .4) { x = target; v = 0; paint(); raf = 0; return; } raf = requestAnimationFrame(step);
  }
  function spring(to, v0) { target = to; if (v0 != null) v = v0; if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(step); } }
  function openChat() { sfx('up'); try { if (typeof switchTab === 'function') switchTab('friends-chat'); } catch (e) {} }
  function build() {
    if (b) return; css(); b = document.createElement('button'); b.type = 'button'; b.id = 'rwFcBtn'; b.setAttribute('aria-label', 'แชตถึงเพื่อน'); b.innerHTML = '<b></b><span class="ic">💌</span><span class="lb">แชตถึงเพื่อน</span>'; document.body.appendChild(b);
    let y = .62; try { const q = parseFloat(localStorage.getItem(PK)); if (q >= .1 && q <= .85) y = q; } catch (e) {} b.style.top = Math.round(innerHeight * y) + 'px';
    x = 0; paint();
    b.addEventListener('pointerdown', function (e) { cancelAnimationFrame(raf); raf = 0; crossed = false; drag = { sx: e.clientX, sy: e.clientY, x0: x, top0: b.offsetTop, mode: '', t: Date.now() }; try { b.setPointerCapture(e.pointerId); } catch (er) {} });
    b.addEventListener('pointermove', function (e) {
      if (!drag) return; const dx = drag.sx - e.clientX, dy = e.clientY - drag.sy;
      if (!drag.mode && Math.hypot(dx, dy) > 6) drag.mode = Math.abs(dy) > Math.abs(dx) * 1.3 ? 'v' : 'h';
      if (drag.mode === 'h') { let n = drag.x0 + dx; const max = half + 6; if (n > max) n = max + (n - max) * .25; if (n < -10) n = -10 + (n + 10) * .3; x = n; paint(); if (!crossed && x > half * .6) { crossed = true; sfx('tap'); } }
      else if (drag.mode === 'v') { b.style.top = Math.max(70, Math.min(innerHeight - 120, drag.top0 + dy)) + 'px'; }
    });
    function end() {
      if (!drag) return; const d = drag; drag = null;
      if (d.mode === 'v') { try { localStorage.setItem(PK, String(b.offsetTop / innerHeight)); } catch (e) {} spring(0, 0); return; }
      if (d.mode === 'h') { const out = x > half * .6; if (out) openChat(); spring(0, out ? -260 : 0); return; }
      sfx('tap'); openChat(); spring(0, -380); /* แตะ = เด้งทักทายแล้วเปิดแชต */
    }
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', function () { drag = null; spring(0, 0); });
    b.addEventListener('mouseenter', function () { if (!drag) spring(half * .45, 0); }); b.addEventListener('mouseleave', function () { if (!drag) spring(0, 0); });
  }
  function tick() {
    try {
      const cu = typeof getCurrentUser === 'function' ? getCurrentUser() : null; const pm = document.getElementById('privateChatModal'); const show = !!cu && !(pm && !pm.classList.contains('hidden'));
      if (!show) { if (b) b.style.display = 'none'; return; } build(); b.style.display = 'flex'; const n = unreadN(); b.classList.toggle('un', n > 0); b.querySelector('b').textContent = n > 9 ? '9+' : n;
    } catch (e) {}
  }
  setInterval(tick, 2000); setTimeout(tick, 1800); window.addEventListener('resize', function () { if (b) b.style.top = Math.min(innerHeight - 120, b.offsetTop) + 'px'; });
  window.rwFriendBtn = { open: openChat };
})();
