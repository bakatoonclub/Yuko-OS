/* v2.401 วิดเจ็ตเดสก์ท็อป (P1): ย่อ/ซ่อน/ลากย้ายอิสระ/ยืดหด + ปุ่มคืนตำแหน่ง + ลบเงาสี่เหลี่ยม + เอฟเฟกต์/เสียงสุ่มเมื่อย้ายวิดเจ็ตหรือปุ่มลอย */
(function () {
  if (window.rwDW) return;
  const KEY = 'rw_dw_v1';
  let st = {}; try { st = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { st = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} syncReset(); }
  const rm = function () { try { return matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('rw-no-anim'); } catch (e) { return false; } };
  const css = document.createElement('style'); css.id = 'rwDwCss';
  css.textContent = '.rwdc{border-radius:22px!important;box-shadow:none!important;filter:drop-shadow(0 10px 20px rgba(2,6,23,.38))}'
    + '.rwdc:hover{box-shadow:none!important;filter:drop-shadow(0 14px 26px rgba(14,165,233,.24))}'
    + 'html.rw-no-glow .rwdc,html.rw-p-low .rwdc{filter:none!important}'
    + '.rwdw-ct{position:absolute;top:8px;right:8px;display:flex;gap:5px;opacity:0;transform:translateY(-4px);transition:opacity .2s,transform .2s;z-index:3}'
    + '.rwdc:hover .rwdw-ct,.rwdc.dg .rwdw-ct{opacity:1;transform:none}'
    + '.rwdw-ct button{width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.12);color:#e2e8f0;font:800 12px/22px system-ui,sans-serif;text-align:center;padding:0;transition:background .2s,transform .2s}'
    + '.rwdw-ct button:hover{background:rgba(56,189,248,.45);transform:scale(1.12)}.rwdw-ct button[data-w="x"]:hover{background:rgba(244,63,94,.6)}'
    + '.rwdw-rz{position:absolute;right:3px;bottom:3px;width:16px;height:16px;cursor:nwse-resize;opacity:0;transition:opacity .2s;z-index:3;border-radius:0 0 16px 0;background:radial-gradient(circle at 70% 70%,rgba(148,163,184,.8) 1.5px,transparent 2px),radial-gradient(circle at 30% 70%,rgba(148,163,184,.6) 1.5px,transparent 2px),radial-gradient(circle at 70% 30%,rgba(148,163,184,.6) 1.5px,transparent 2px)}'
    + '.rwdc:hover .rwdw-rz{opacity:1}'
    + '.rwdc{cursor:grab}.rwdc button,.rwdc a,.rwdc input{cursor:pointer}'
    + '.rwdc.dg{cursor:grabbing!important;transition:none!important;transform:none!important;z-index:5;filter:drop-shadow(0 22px 34px rgba(14,165,233,.35))!important}'
    + '#rwDFree{position:fixed;inset:0;pointer-events:none;z-index:21}#rwDFree>.rwdc{position:absolute;pointer-events:auto;margin:0!important;animation:none}'
    + 'body:not(.rw-deskon) #rwDFree{display:none}'
    + '.rwdc.sz{overflow:auto;scrollbar-width:none}.rwdc.sz::-webkit-scrollbar{display:none}'
    + '.rwdc.mn{max-height:50px!important;height:auto!important;overflow:hidden!important}.rwdc.mn .rwdw-rz{display:none}'
    + '.rwdc.mn::after{content:"";position:absolute;left:0;right:0;bottom:0;height:18px;background:linear-gradient(transparent,rgba(15,23,42,.9));pointer-events:none}'
    + '.rwdc.hd{display:none!important}'
    + '#rwDwReset{position:fixed;left:50%;bottom:18px;z-index:9050;transform:translate(-50%,120px);padding:10px 18px;border-radius:999px;background:linear-gradient(135deg,rgba(99,102,241,.95),rgba(236,72,153,.95));color:#fff;font:800 13px/1 system-ui,sans-serif;filter:drop-shadow(0 8px 18px rgba(99,102,241,.45));transition:transform .45s cubic-bezier(.2,1.5,.4,1),opacity .3s;opacity:0;pointer-events:none;white-space:nowrap}'
    + '#rwDwReset.on{transform:translate(-50%,0);opacity:1;pointer-events:auto}#rwDwReset:hover{transform:translate(-50%,-3px) scale(1.04)}'
    + '.rwfxP{position:fixed;left:0;top:0;pointer-events:none;z-index:9500;font-size:18px;line-height:1;will-change:transform,opacity}'
    + '.rwfxR{position:fixed;pointer-events:none;z-index:9500;border-radius:50%;border:3px solid rgba(125,211,252,.9);will-change:transform,opacity}'
    + '@keyframes rwdwJelly{0%{transform:scale(1)}30%{transform:scale(1.08,.92)}50%{transform:scale(.95,1.06)}70%{transform:scale(1.03,.97)}100%{transform:scale(1)}}'
    + '@keyframes rwdwBounce{0%,100%{transform:translateY(0)}35%{transform:translateY(-14px)}60%{transform:translateY(4px)}80%{transform:translateY(-3px)}}'
    + '@keyframes rwdwTilt{0%,100%{transform:rotate(0)}25%{transform:rotate(-4deg)}55%{transform:rotate(3deg)}80%{transform:rotate(-1deg)}}'
    + '@keyframes rwdwPop{0%{transform:scale(.88);opacity:.6}60%{transform:scale(1.05);opacity:1}100%{transform:scale(1)}}'
    + '@keyframes rwdwFlip{0%{transform:perspective(600px) rotateY(0)}50%{transform:perspective(600px) rotateY(14deg)}100%{transform:perspective(600px) rotateY(0)}}'
    + '@keyframes rwdwGlow{0%,100%{filter:drop-shadow(0 10px 20px rgba(2,6,23,.38))}40%{filter:drop-shadow(0 0 26px rgba(250,204,21,.75))}}'
    + '.rwdc.a0{animation:rwdwJelly .6s ease both!important}.rwdc.a1{animation:rwdwBounce .7s ease both!important}.rwdc.a2{animation:rwdwTilt .6s ease both!important}'
    + '.rwdc.slide{transition:left .45s cubic-bezier(.2,1.6,.4,1),top .45s cubic-bezier(.2,1.6,.4,1)!important}'
    + '@keyframes rwdwBump{0%{transform:none}30%{transform:scale(.94,1.05) translateX(var(--bx,0))}60%{transform:scale(1.03,.97)}100%{transform:none}}.rwdc.bump{animation:rwdwBump .45s ease both!important}'
    + '.rwdc.a3{animation:rwdwPop .5s cubic-bezier(.2,1.5,.4,1) both!important}.rwdc.a4{animation:rwdwFlip .7s ease both!important}.rwdc.a5{animation:rwdwGlow .9s ease both!important}';
  document.head.appendChild(css);
  let free = null;
  function freeBox() { if (!free) { free = document.createElement('div'); free.id = 'rwDFree'; document.body.appendChild(free); } return free; }
  const reset = document.createElement('button'); reset.type = 'button'; reset.id = 'rwDwReset'; document.body.appendChild(reset);
  function syncReset() {
    const ks = Object.keys(st); const hid = ks.filter(function (k) { return st[k] && st[k].hide; }).length;
    reset.textContent = '↺ คืนตำแหน่งวิดเจ็ตเดิม' + (hid ? ' (ซ่อนอยู่ ' + hid + ')' : '');
    reset.classList.toggle('on', ks.length > 0 && document.body.classList.contains('rw-deskon'));
  }
  /* ---------- เสียงสุ่ม ---------- */
  const MEL = [[523, 659, 784], [784, 988, 1319], [440, 554, 659, 880], [659, 523, 784, 1047], [392, 523, 659], [880, 1175, 1568]];
  function sfx() {
    try {
      if (window.__rwMute || (window.rwFx && !window.rwFx.on('sfx', true))) return; const ac = window.rwAudio ? window.rwAudio() : null; if (!ac) return; if (ac.state === 'suspended') ac.resume().catch(function () {});
      const m = MEL[Math.floor(Math.random() * MEL.length)], t0 = ac.currentTime, ty = ['sine', 'triangle'][Math.floor(Math.random() * 2)];
      m.forEach(function (f, i) { const o = ac.createOscillator(), g = ac.createGain(), t = t0 + i * .065; o.type = ty; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.07, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .28); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .3); });
    } catch (e) {}
  }
  /* ---------- เอฟเฟกต์อนุภาคสุ่ม (ไม่แตะ transform ของปุ่ม) ---------- */
  const SETS = [['✨', '⭐', '✨', '💫'], ['💖', '💗', '💕'], ['🎉', '🎊', '✨'], ['🌟', '⭐', '🌠'], ['🫧', '💧', '🫧'], ['🌸', '🌼', '🌷']];
  function anim(el, kf, ms, done) { try { const a = el.animate(kf, { duration: ms, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' }); a.onfinish = function () { el.remove(); if (done) done(); }; } catch (e) { el.remove(); } }
  function burst(x, y) {
    if (rm()) return; const kind = Math.floor(Math.random() * 3);
    if (kind === 0 || kind === 2) { const r = document.createElement('i'); r.className = 'rwfxR'; const c = ['rgba(125,211,252,.9)', 'rgba(244,114,182,.9)', 'rgba(250,204,21,.9)', 'rgba(167,139,250,.9)'][Math.floor(Math.random() * 4)]; r.style.borderColor = c; r.style.left = (x - 20) + 'px'; r.style.top = (y - 20) + 'px'; r.style.width = r.style.height = '40px'; document.body.appendChild(r); anim(r, [{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(2.6)', opacity: 0 }], 650); }
    if (kind >= 1) {
      const set = SETS[Math.floor(Math.random() * SETS.length)], n = 7;
      for (let i = 0; i < n; i++) { const p = document.createElement('span'); p.className = 'rwfxP'; p.textContent = set[i % set.length]; document.body.appendChild(p); const a = (Math.PI * 2 * i / n) + Math.random() * .5, d = 40 + Math.random() * 46; anim(p, [{ transform: 'translate(' + (x - 9) + 'px,' + (y - 9) + 'px) scale(.4)', opacity: 1 }, { transform: 'translate(' + (x - 9 + Math.cos(a) * d) + 'px,' + (y - 9 + Math.sin(a) * d - 18) + 'px) scale(1.1) rotate(' + (Math.random() * 120 - 60) + 'deg)', opacity: 0 }], 750 + Math.random() * 250); }
    }
  }
  function fxEl(el) { try { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); } catch (e) {} sfx(); }
  function wobble(c) { if (rm()) return; for (let i = 0; i < 6; i++) c.classList.remove('a' + i); void c.offsetWidth; const k = 'a' + Math.floor(Math.random() * 6); c.classList.add(k); setTimeout(function () { c.classList.remove(k); }, 950); }
  /* ---------- วิดเจ็ต ---------- */
  function keyOf(c) { if (c.id) return c.id; const col = c.parentElement && c.parentElement.id === 'rwDR' ? 'R' : 'L'; const h = c.querySelector('h4'); return col + ':' + (h ? h.textContent.trim().slice(0, 24) : (c.querySelector('#rwDClock') ? 'clock' : 'w' + Array.prototype.indexOf.call(c.parentElement.children, c))); }
  function enhance(c) {
    if (c.dataset.wk) return; const k = keyOf(c); c.dataset.wk = k; c.__home = { p: c.parentElement, i: Array.prototype.indexOf.call(c.parentElement.children, c) };
    const ct = document.createElement('div'); ct.className = 'rwdw-ct'; ct.innerHTML = '<button type="button" data-w="mn" title="ย่อ/ขยาย">–</button><button type="button" data-w="x" title="ซ่อน">✕</button>'; c.appendChild(ct);
    const rz = document.createElement('i'); rz.className = 'rwdw-rz'; rz.title = 'ลากเพื่อยืด/หด'; c.appendChild(rz);
    apply(c);
  }
  function goHome(c) { const h = c.__home; if (!h || !h.p) return; c.classList.remove('fr', 'sz', 'mn', 'hd'); c.style.left = c.style.top = c.style.width = c.style.height = ''; const ref = h.p.children[h.i] || null; if (c.parentElement !== h.p || c.nextSibling !== ref) h.p.insertBefore(c, ref); }
  function toFree(c, r) { r = r || c.getBoundingClientRect(); freeBox().appendChild(c); c.classList.add('fr'); c.style.left = Math.round(r.left) + 'px'; c.style.top = Math.round(r.top) + 'px'; c.style.width = Math.round(r.width) + 'px'; }
  function clamp(c) { const W = innerWidth, H = innerHeight; const w = c.offsetWidth, h = c.offsetHeight; let x = parseFloat(c.style.left) || 0, y = parseFloat(c.style.top) || 0; x = Math.max(4, Math.min(W - Math.min(w, W - 8) - 4, x)); y = Math.max(4, Math.min(H - 40, y)); c.style.left = x + 'px'; c.style.top = y + 'px'; }
  /* v2.410 ห้ามทับกัน: วิดเจ็ตที่ย้ายอิสระจะถูกดันออกจากวิดเจ็ตอื่น (ทั้งในคอลัมน์และที่ลอยอยู่) + เด้งใส่กันตอนเข้าใกล้ */
  const GAP = 12;
  function others(c) { return Array.prototype.slice.call(document.querySelectorAll('.rwdc[data-wk]')).filter(function (o) { if (o === c || o.classList.contains('hd')) return false; const r = o.getBoundingClientRect(); return r.width > 0 && r.height > 0; }); }
  function hit(a, b) { return a.left < b.right + GAP && a.right + GAP > b.left && a.top < b.bottom + GAP && a.bottom + GAP > b.top; }
  function rectAt(c, x, y) { const w = c.offsetWidth, h = c.offsetHeight; return { left: x, top: y, right: x + w, bottom: y + h }; }
  function freeSpot(c, x0, y0) {
    const os = others(c).map(function (o) { return o.getBoundingClientRect(); }), W = innerWidth, H = innerHeight, w = c.offsetWidth, h = c.offsetHeight;
    const ok = function (x, y) { if (x < 4 || y < 4 || x + w > W - 4 || y + Math.min(h, 120) > H - 4) return false; const r = rectAt(c, x, y); for (let i = 0; i < os.length; i++) if (hit(r, os[i])) return false; return true; };
    if (ok(x0, y0)) return [x0, y0];
    for (let rad = 16; rad < Math.max(W, H); rad += 16) { for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; const x = Math.round(x0 + Math.cos(a) * rad), y = Math.round(y0 + Math.sin(a) * rad); if (ok(x, y)) return [x, y]; } }
    return [x0, y0];
  }
  function settle(c, anim) {
    if (!c.classList.contains('fr') || c.classList.contains('hd')) return false; const x0 = parseFloat(c.style.left) || 0, y0 = parseFloat(c.style.top) || 0; const p = freeSpot(c, x0, y0); if (p[0] === x0 && p[1] === y0) return false;
    if (anim) { c.classList.add('slide'); setTimeout(function () { c.classList.remove('slide'); }, 520); const me = c.getBoundingClientRect(); others(c).forEach(function (o) { const r = o.getBoundingClientRect(); if (hit(me, r)) bump(o, me); }); }
    c.style.left = p[0] + 'px'; c.style.top = p[1] + 'px'; return true;
  }
  let lastBump = 0;
  function bump(o, by) { if (rm()) return; const r = o.getBoundingClientRect(); o.style.setProperty('--bx', ((r.left + r.width / 2) < (by.left + by.right) / 2 ? -8 : 8) + 'px'); o.classList.remove('bump'); void o.offsetWidth; o.classList.add('bump'); setTimeout(function () { o.classList.remove('bump'); }, 480); if (Date.now() - lastBump > 140) { lastBump = Date.now(); boing(); } }
  function boing() { try { if (window.__rwMute || (window.rwFx && !window.rwFx.on('sfx', true))) return; const ac = window.rwAudio && window.rwAudio(); if (!ac) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(260, t); o.frequency.exponentialRampToValueAtTime(520, t + .09); o.frequency.exponentialRampToValueAtTime(330, t + .2); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.09, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .24); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .26); } catch (e) {} }
  function apply(c) {
    const s = st[c.dataset.wk];
    if (!s) { goHome(c); return; }
    c.classList.toggle('hd', !!s.hide); c.classList.toggle('mn', !!s.mn);
    if (s.x != null) { if (!c.classList.contains('fr')) toFree(c); c.style.left = s.x + 'px'; c.style.top = s.y + 'px'; if (s.w) c.style.width = s.w + 'px'; if (s.h) { c.style.height = s.h + 'px'; c.classList.add('sz'); } clamp(c); }
  }
  function rec(c) { const k = c.dataset.wk; const s = st[k] = st[k] || {}; if (c.classList.contains('fr')) { s.x = Math.round(parseFloat(c.style.left)); s.y = Math.round(parseFloat(c.style.top)); s.w = Math.round(c.offsetWidth); if (c.classList.contains('sz')) s.h = Math.round(parseFloat(c.style.height)); } save(); }
  function scan() { document.querySelectorAll('#rwDL>.rwdc,#rwDR>.rwdc').forEach(enhance); syncReset(); if (D || !document.body.classList.contains('rw-deskon')) return; document.querySelectorAll('#rwDFree>.rwdc').forEach(function (c) { if (settle(c, true)) rec(c); }); }
  let D = null;
  document.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || e.pointerType === 'touch') return; const c = e.target.closest && e.target.closest('.rwdc[data-wk]'); if (!c) return;
    const rz = e.target.closest('.rwdw-rz'); if (!rz && e.target.closest('button,a,input,textarea,select,.rwdw-ct')) return;
    const r = c.getBoundingClientRect(); D = { c: c, rz: !!rz, sx: e.clientX, sy: e.clientY, r: r, mv: false, id: e.pointerId }; if (rz) e.preventDefault();
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!D || e.pointerId !== D.id) return; const dx = e.clientX - D.sx, dy = e.clientY - D.sy;
    if (!D.mv) { if (Math.hypot(dx, dy) < 6) return; D.mv = true; if (!D.c.classList.contains('fr')) toFree(D.c, D.r); D.c.classList.add('dg'); D.ox = parseFloat(D.c.style.left); D.oy = parseFloat(D.c.style.top); D.ow = D.c.offsetWidth; D.oh = D.c.offsetHeight; try { document.getSelection().removeAllRanges(); } catch (x) {} }
    e.preventDefault();
    if (D.rz) { D.c.classList.add('sz'); D.c.classList.remove('mn'); D.c.style.width = Math.max(180, Math.min(innerWidth - 20, D.ow + dx)) + 'px'; D.c.style.height = Math.max(70, Math.min(innerHeight - 20, D.oh + dy)) + 'px'; }
    else { D.c.style.left = (D.ox + dx) + 'px'; D.c.style.top = (D.oy + dy) + 'px'; }
    { const me = D.c.getBoundingClientRect(); D.touch = D.touch || new Set(); others(D.c).forEach(function (o) { const on = hit(me, o.getBoundingClientRect()); if (on && !D.touch.has(o)) { D.touch.add(o); bump(o, me); } else if (!on) D.touch.delete(o); }); }
  }, { passive: false, capture: true });
  function end(e) {
    if (!D) return; const d = D; D = null; if (!d.mv) return; d.c.classList.remove('dg'); clamp(d.c);
    if (!d.rz) { const s = st[d.c.dataset.wk]; if (s) delete s.mn; d.c.classList.remove('mn'); }
    settle(d.c, true);
    rec(d.c); wobble(d.c); fxEl(d.c);
    const kill = function (ev) { ev.stopPropagation(); ev.preventDefault(); }; document.addEventListener('click', kill, { capture: true, once: true }); setTimeout(function () { document.removeEventListener('click', kill, true); }, 50);
  }
  document.addEventListener('pointerup', end, true); document.addEventListener('pointercancel', end, true);
  document.addEventListener('click', function (e) {
    const b = e.target.closest && e.target.closest('.rwdw-ct button'); if (!b) return; e.preventDefault(); e.stopPropagation();
    const c = b.closest('.rwdc[data-wk]'); if (!c) return; const k = c.dataset.wk; const s = st[k] = st[k] || {};
    if (b.dataset.w === 'mn') { s.mn = !s.mn; if (!s.mn && s.x == null && !s.hide) delete st[k]; c.classList.toggle('mn', !!s.mn); wobble(c); sfx(); }
    else { s.hide = true; fxEl(c); c.classList.add('hd'); }
    save();
  }, true);
  reset.addEventListener('click', function () {
    st = {}; save(); const all = document.querySelectorAll('.rwdc[data-wk]'); const arr = Array.prototype.slice.call(all).sort(function (a, b) { return (a.__home ? a.__home.i : 0) - (b.__home ? b.__home.i : 0); });
    arr.forEach(function (c) { goHome(c); }); arr.forEach(function (c, i) { setTimeout(function () { wobble(c); }, i * 70); }); fxEl(reset);
  });
  window.addEventListener('resize', function () { document.querySelectorAll('#rwDFree>.rwdc').forEach(clamp); }, { passive: true });
  /* ปุ่ม/หน้าต่างลอยอื่นๆ: ย้ายแล้วมีเอฟเฟกต์+เสียงสุ่ม */
  const FLO = '#rwLogoFab,#rwQOrb,#rwWcOrb,#rwFcBtn,#rwFanD,#rwMan,#rwShFab,#rwMwBtn';
  let F = null;
  document.addEventListener('pointerdown', function (e) { const el = e.target.closest && e.target.closest(FLO); F = el ? { el: el, x: e.clientX, y: e.clientY, id: e.pointerId } : null; }, true);
  document.addEventListener('pointerup', function (e) { const f = F; F = null; if (!f || e.pointerId !== f.id) return; if (Math.hypot(e.clientX - f.x, e.clientY - f.y) < 14) return; setTimeout(function () { if (f.el.isConnected) fxEl(f.el); }, 380); }, true);
  setInterval(scan, 1500); setTimeout(scan, 400);
  const mo = new MutationObserver(function () { syncReset(); }); mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  /* v2.410 ปุ่มลอยขอบจอ (แชตถึงเพื่อน / แชตโลก) ห้ามซ้อนกับปุ่มอื่น — ขยับลงหรือขึ้นให้เองแบบนุ่มๆ (มือถือ/iPad/คอม) */
  let pDown = false; document.addEventListener('pointerdown', function () { pDown = true; }, true); document.addEventListener('pointerup', function () { setTimeout(function () { pDown = false; }, 600); }, true); document.addEventListener('pointercancel', function () { pDown = false; }, true);
  function vis(el) { if (!el) return null; const c = getComputedStyle(el); if (c.display === 'none' || c.visibility === 'hidden' || +c.opacity === 0) return null; const r = el.getBoundingClientRect(); return r.width && r.height ? r : null; }
  function edgeTidy() {
    if (pDown || window.rwDodge) return; /* v2.545 ใช้ dodge_v1 ตัวเดียว สองระบบแย่งกันเลื่อนทำให้ปุ่มกระตุก */ const fixed = ['rwQOrb', 'rwFanD', 'rwShFab', 'yukoOrb'].map(function (id) { return vis(document.getElementById(id)); }).filter(Boolean); const mov = ['rwFcBtn', 'rwWcOrb'].map(function (id) { return document.getElementById(id); }).filter(function (el) { return vis(el); });
    const taken = fixed.slice();
    mov.forEach(function (el) {
      let r = el.getBoundingClientRect(); const h = r.height, H = innerHeight; let top = r.top, moved = false;
      for (let i = 0; i < 12; i++) { const o = taken.filter(function (q) { return q.left < r.right + 6 && q.right > r.left - 6 && q.top < top + h + 10 && q.bottom + 10 > top; })[0]; if (!o) break; const down = o.bottom + 12, up = o.top - h - 12; top = (down + h < H - 90) ? down : (up > 64 ? up : down); moved = true; r = { left: r.left, right: r.right, top: top, bottom: top + h }; }
      if (moved) { el.style.transition = (el.style.transition ? el.style.transition + ',' : '') + 'top .45s cubic-bezier(.2,1.5,.4,1)'; el.style.top = Math.round(top) + 'px'; }
      taken.push({ left: r.left, right: r.right, top: top, bottom: top + h });
    });
  }
  setInterval(edgeTidy, 2000); setTimeout(edgeTidy, 2500); window.addEventListener('resize', function () { setTimeout(edgeTidy, 300); }, { passive: true });
  window.rwDW = { reset: function () { reset.click(); }, state: function () { return st; }, fx: fxEl, sfx: sfx };
})();
