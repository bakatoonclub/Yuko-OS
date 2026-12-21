/* v2.382 เดสก์ท็อป: (1) แถบซ้ายซ่อนอัตโนมัติ 3 โหมด (เปิดตลอด/ซ่อนเอง 5 วิ/ซ่อนเสมอ) ชี้ขอบซ้ายเพื่อเรียก • (2) โลโก้ RealWorld ลอยมุมจอ ลากย้ายอิสระ ดูดติดมุมแบบเด้ง กดมีเอฟเฟกต์+เสียง+รีเฟรชฟีด */
(function () {
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  const get = function (k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  const desk = function () { try { return matchMedia('(min-width:1024px) and (pointer:fine)').matches; } catch (e) { return false; } };
  const css = document.createElement('style'); css.id = 'rwShellCss';
  css.textContent = 'html.rw-sb-fix aside.rwSb{position:fixed!important;left:0;top:0;bottom:0;z-index:9200;height:100vh!important;transform:translateX(-104%);transition:transform .45s cubic-bezier(.2,1.25,.4,1),box-shadow .3s;will-change:transform}html.rw-sb-fix aside.rwSb.show{transform:none;box-shadow:0 0 70px rgba(0,0,0,.65),0 0 30px rgba(99,102,241,.35)}#rwSbEdge{position:fixed;left:0;top:0;bottom:0;width:9px;z-index:9199;display:none}html.rw-sb-fix #rwSbEdge{display:block}'
    + '#rwLogoFab{position:fixed;z-index:9280;display:flex;align-items:center;gap:7px;height:50px;padding:0 16px 0 8px;border-radius:26px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;background:linear-gradient(160deg,rgba(49,46,129,.92),rgba(15,23,42,.94));box-shadow:0 8px 28px -6px rgba(0,0,0,.7),0 0 0 1px rgba(196,181,253,.45),0 0 26px -2px rgba(167,139,250,.7);animation:rwLfAura 3.6s ease-in-out infinite;transition:left .5s cubic-bezier(.2,1.45,.35,1),top .5s cubic-bezier(.2,1.45,.35,1),padding .35s,scale .2s;overflow:hidden}'
    + '#rwLogoFab.drg{transition:padding .35s,scale .2s;cursor:grabbing;scale:1.06}#rwLogoFab:active{scale:.96}#rwLogoFab img{width:38px;height:38px;flex:none;filter:drop-shadow(0 0 8px rgba(244,114,182,.7));animation:rwGhostBob 3.2s ease-in-out infinite}'
    + '#rwLogoFab .tx{font-weight:900;font-size:19px;letter-spacing:.01em;white-space:nowrap;max-width:140px;overflow:hidden;transition:max-width .4s ease,opacity .3s;background:linear-gradient(100deg,#67e8f9,#c4b5fd 35%,#f9a8d4 60%,#fde68a 85%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rwLfShine 4s linear infinite}'
    + '#rwLogoFab.min{padding:0 6px}#rwLogoFab.min .tx{max-width:0;opacity:0}'
    + '#rwLogoFab::before{content:"";position:absolute;inset:-60%;background:conic-gradient(from 0deg,transparent 0 70%,rgba(255,255,255,.35) 78%,transparent 86%);animation:rwSpin 6s linear infinite;pointer-events:none;mix-blend-mode:overlay}'
    + '@keyframes rwLfAura{0%,100%{box-shadow:0 8px 28px -6px rgba(0,0,0,.7),0 0 0 1px rgba(196,181,253,.45),0 0 22px -2px rgba(167,139,250,.6)}50%{box-shadow:0 8px 28px -6px rgba(0,0,0,.7),0 0 0 1px rgba(244,114,182,.6),0 0 40px 2px rgba(103,232,249,.55)}}@keyframes rwLfShine{to{background-position:-220% 0}}@keyframes rwSpin{to{rotate:360deg}}'
    + '.rwLfRing{position:fixed;z-index:9279;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;border:3px solid rgba(233,213,255,.95);pointer-events:none;animation:rwLfRing .9s ease-out forwards}@keyframes rwLfRing{to{scale:5;opacity:0}}.rwLfSp{position:fixed;z-index:9281;pointer-events:none;font-size:18px;animation:rwLfSp 1.1s ease-out forwards;filter:drop-shadow(0 0 6px rgba(196,181,253,.9))}@keyframes rwLfSp{to{translate:var(--sx) var(--sy);opacity:0;rotate:var(--sr);scale:.4}}'
    + '@media (prefers-reduced-motion:reduce){#rwLogoFab,#rwLogoFab img,#rwLogoFab .tx,#rwLogoFab::before{animation:none!important}}';
  document.head.appendChild(css);
  /* ---------- 1) แถบซ้าย ---------- */
  let sb = null, edge = null, hideTm = 0, shown = true;
  const mode = function () { return get('rw_sb_mode', 'auto'); };
  function setShown(v) { if (!sb || v === shown) return; shown = v; sb.classList.toggle('show', v); if (v) sfx('tap'); }
  function sched(ms) { clearTimeout(hideTm); const m = mode(); if (m === 'on' || !desk()) return; hideTm = setTimeout(function () { if (sb && !sb.matches(':hover') && !sb.contains(document.activeElement)) setShown(false); else sched(1500); }, ms); }
  let sbKey = '';
  function applySb() {
    sb = sb || document.querySelector('aside.glass'); if (!sb) return; const m = mode(), fix = m !== 'on' && desk(), key = m + '|' + fix; if (key === sbKey) return; sbKey = key; sb.classList.add('rwSb'); document.documentElement.classList.toggle('rw-sb-fix', fix);
    if (!edge) { edge = document.createElement('div'); edge.id = 'rwSbEdge'; document.body.appendChild(edge); edge.addEventListener('mouseenter', function () { setShown(true); sched(5000); }); sb.addEventListener('mouseenter', function () { clearTimeout(hideTm); }); sb.addEventListener('mouseleave', function () { sched(m2() === 'off' ? 1200 : 5000); }); sb.addEventListener('focusin', function () { setShown(true); clearTimeout(hideTm); }); }
    if (!fix) { sb.classList.remove('show'); shown = true; clearTimeout(hideTm); return; }
    if (m === 'off') { shown = true; setShown(false); } else { sb.classList.add('show'); shown = true; sched(5000); }
  }
  function m2() { return mode(); }
  window.rwSbMode = function (v) { if (v) { set('rw_sb_mode', v); applySb(); } return mode(); };
  window.addEventListener('resize', function () { applySb(); });
  /* ---------- 2) โลโก้ลอย ---------- */
  let fab = null, idleTm = 0;
  const POS = 'rw_lfab_v1';
  function placed() { try { return Object.assign({ c: 'bl', ox: 18, oy: 18 }, JSON.parse(get(POS, '{}'))); } catch (e) { return { c: 'bl', ox: 18, oy: 18 }; } }
  function place(c, ox, oy, anim) {
    if (!fab) return; const w = fab.offsetWidth, h = fab.offsetHeight; const x = c[1] === 'l' ? ox : innerWidth - w - ox, y = c[0] === 't' ? oy : innerHeight - h - oy; fab.style.left = Math.max(0, x) + 'px'; fab.style.top = Math.max(0, y) + 'px';
  }
  function wake() { if (!fab) return; fab.classList.remove('min'); clearTimeout(idleTm); idleTm = setTimeout(function () { if (fab && !fab.matches(':hover')) { fab.classList.add('min'); const p = placed(); setTimeout(function () { place(p.c, p.ox, p.oy); }, 420); } }, 6000); }
  function burst() {
    const r = fab.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; const ring = document.createElement('div'); ring.className = 'rwLfRing'; ring.style.left = cx + 'px'; ring.style.top = cy + 'px'; document.body.appendChild(ring); setTimeout(function () { ring.remove(); }, 950);
    const em = ['✨', '💫', '⭐', '🌸', '💖', '🫧']; for (let i = 0; i < 12; i++) { const s = document.createElement('div'); s.className = 'rwLfSp'; s.textContent = em[i % em.length]; const a = Math.random() * 6.283, d = 70 + Math.random() * 130; s.style.left = cx + 'px'; s.style.top = cy + 'px'; s.style.setProperty('--sx', Math.cos(a) * d + 'px'); s.style.setProperty('--sy', Math.sin(a) * d + 'px'); s.style.setProperty('--sr', (Math.random() * 360 - 180) + 'deg'); s.style.fontSize = (13 + Math.random() * 14) + 'px'; document.body.appendChild(s); setTimeout(function () { s.remove(); }, 1200); }
    sfx('up'); setTimeout(function () { sfx('bloop'); }, 140); setTimeout(function () { sfx('tap'); }, 300); try { if (navigator.vibrate) navigator.vibrate([8, 30, 14]); } catch (e) {}
  }
  function buildFab() {
    if (fab || !desk()) return; fab = document.createElement('div'); fab.id = 'rwLogoFab'; fab.className = 'rw-logo'; fab.setAttribute('role', 'button'); fab.setAttribute('aria-label', 'RealWorld โลโก้ — กดรีเฟรชฟีด ลากย้ายได้'); fab.innerHTML = '<img src="icons/ghost.svg" alt=""><span class="tx">RealWorld</span>'; document.body.appendChild(fab);
    const p = placed(); place(p.c, p.ox, p.oy);
    let dr = null, moved = false;
    fab.addEventListener('pointerdown', function (e) { wake(); dr = { x: e.clientX, y: e.clientY, l: fab.offsetLeft, t: fab.offsetTop }; moved = false; try { fab.setPointerCapture(e.pointerId); } catch (er) {} });
    fab.addEventListener('pointermove', function (e) { if (!dr) return; const dx = e.clientX - dr.x, dy = e.clientY - dr.y; if (!moved && Math.hypot(dx, dy) > 6) { moved = true; fab.classList.add('drg'); } if (moved) { fab.style.left = Math.max(0, Math.min(innerWidth - fab.offsetWidth, dr.l + dx)) + 'px'; fab.style.top = Math.max(0, Math.min(innerHeight - fab.offsetHeight, dr.t + dy)) + 'px'; } });
    fab.addEventListener('pointerup', function () {
      if (!dr) return; dr = null; fab.classList.remove('drg');
      if (moved) { const cx = fab.offsetLeft + fab.offsetWidth / 2, cy = fab.offsetTop + fab.offsetHeight / 2; const c = (cy < innerHeight / 2 ? 't' : 'b') + (cx < innerWidth / 2 ? 'l' : 'r'); const o = { c: c, ox: 18, oy: 18 }; set(POS, JSON.stringify(o)); place(o.c, o.ox, o.oy); sfx('tap'); }
      else { burst(); try { window.rwRefreshFeed && window.rwRefreshFeed(); } catch (e) {} }
      wake();
    });
    fab.addEventListener('mouseenter', wake); fab.addEventListener('mouseleave', wake); window.addEventListener('resize', function () { const q = placed(); place(q.c, q.ox, q.oy); }); wake();
  }
  function tick() { try { applySb(); if (desk()) buildFab(); else if (fab) { fab.remove(); fab = null; } const cu = typeof getCurrentUser === 'function' ? getCurrentUser() : null; } catch (e) {} }
  setTimeout(tick, 1200); setInterval(tick, 4000);
  window.rwLogoFab = { burst: function () { if (fab) burst(); } };
})();
