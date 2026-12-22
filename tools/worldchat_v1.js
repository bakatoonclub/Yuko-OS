/* v2.369 แชตโลก "สายลมสื่อสาร" (C1: ในแอป) — ไอคอนลอยเรืองแสง/สั่น/ออร่าคลื่น (เงียบ) + หน้าต่างแชตลอย (มีเสียงเข้า/ออก)
   คอลเลกชัน worldChat/{id} {src:'app'|'dc', from, fn, text, ts} • ช่อง src:'dc' เตรียมไว้ให้สะพาน Discord (C2–C3) */
(function () {
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const CU = function () { try { const C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; } catch (e) { return null; } };
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  const meName = function () { try { const cu = getCurrentUser() || {}; return String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40); } catch (e) { return 'ผู้เล่น'; } };
  const BR = 'https://yuko-media-app.tetsuyatabasa.workers.dev'; let DCM = [], bridgeOff = 0, tickN = 0, dcMax = 0, dcFirst = true;
  const ALL = function () { return M.concat(DCM).sort(function (a, b) { return a.ts - b.ts; }); };
  const SK = 'rw_wc_seen', PK = 'rw_wc_pos';
  let docked = false, side = 'r', dockTm = 0;
  let M = [], unsub = null, started = false, win = null, lastSend = 0, seen = 0, first = true, ping = 0, pingTm = 0;
  try { seen = +localStorage.getItem(SK) || 0; } catch (e) {}
  function css() {
    if (document.getElementById('rwWcCss')) return; const c = document.createElement('style'); c.id = 'rwWcCss';
    c.textContent = '#rwWcOrb{position:fixed;z-index:9300;width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;cursor:pointer;touch-action:none;user-select:none;-webkit-user-select:none;background:none;border:0;padding:0;transition:translate .35s cubic-bezier(.2,1,.3,1),opacity .35s,left .3s,scale .2s;animation:rwWcAura 3.4s ease-in-out infinite}#rwWcOrb.drg{transition:none}#rwWcOrb.sr b{right:auto;left:-4px}#rwWcOrb.zap{scale:1.15}'
      + '#rwWcOrb::before,#rwWcOrb::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid rgba(196,181,253,.9);opacity:0;pointer-events:none}'
      + '#rwWcOrb .rg{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,#22d3ee,#818cf8,#e879f9,#fb7185,#fbbf24,#22d3ee);-webkit-mask:radial-gradient(circle,transparent 52%,#000 56%);mask:radial-gradient(circle,transparent 52%,#000 56%);animation:rwWcSpin 5s linear infinite;filter:drop-shadow(0 0 6px rgba(167,139,250,.9))}#rwWcOrb.zap .rg{animation-duration:.5s}'
      + '#rwWcOrb .ct{position:absolute;inset:7px;border-radius:50%;background:radial-gradient(circle,rgba(129,140,248,.55),rgba(30,27,75,.96) 64%);box-shadow:inset 0 0 12px rgba(167,139,250,.85);overflow:hidden}#rwWcOrb .ct::before{content:"";position:absolute;inset:-30%;background:conic-gradient(from 0deg,transparent,rgba(196,181,253,.6),transparent 35%,rgba(103,232,249,.45),transparent 70%);animation:rwWcSpin 2.4s linear infinite reverse}#rwWcOrb .ic{position:relative;font-size:19px;filter:drop-shadow(0 0 5px #fff)}'
      + '#rwWcOrb em{position:absolute;left:50%;top:100%;translate:-50% 3px;white-space:nowrap;font-style:normal;font-weight:900;font-size:11.5px;padding:1px 10px 2px;border-radius:999px;background:rgba(15,23,42,.85);border:1px solid rgba(196,181,253,.55);filter:drop-shadow(0 0 6px rgba(167,139,250,.8))}#rwWcOrb em span{background:linear-gradient(90deg,#67e8f9,#f0abfc,#fde68a);-webkit-background-clip:text;background-clip:text;color:transparent}#rwWcOrb.dk em{opacity:0}#rwWcOrb .bu{position:absolute;inset:0;border-radius:50%;border:3px solid #e9d5ff;pointer-events:none;animation:rwWcBurst .6s ease-out forwards}'
      + '#rwWcOrb.ping{animation:rwWcShake .5s ease-in-out infinite,rwWcGlow 1.4s ease-in-out infinite}#rwWcOrb.ping::before{animation:rwWcWave 1.6s ease-out infinite}#rwWcOrb.ping::after{animation:rwWcWave 1.6s ease-out .8s infinite}'
      + '@keyframes rwWcSpin{to{rotate:360deg}}@keyframes rwWcBurst{to{scale:2.6;opacity:0}}@keyframes rwWcAura{0%,100%{box-shadow:0 0 14px 3px rgba(129,140,248,.45),0 0 30px 8px rgba(232,121,249,.2)}50%{box-shadow:0 0 22px 6px rgba(103,232,249,.55),0 0 44px 14px rgba(167,139,250,.35)}}'
      + '#rwWcOrb b{position:absolute;right:-4px;top:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#ef4444;font-size:11px;line-height:20px;text-align:center;font-weight:900;display:none}#rwWcOrb.un b{display:block}'
      + '@keyframes rwWcShake{0%,100%{rotate:0deg}20%{rotate:-9deg}40%{rotate:8deg}60%{rotate:-6deg}80%{rotate:5deg}}'
      + '@keyframes rwWcGlow{0%,100%{box-shadow:0 0 10px 2px rgba(103,232,249,.6),0 0 24px 6px rgba(129,140,248,.35)}50%{box-shadow:0 0 22px 7px rgba(103,232,249,.95),0 0 46px 16px rgba(167,139,250,.6)}}'
      + '@keyframes rwWcWave{0%{transform:scale(1);opacity:.85}100%{transform:scale(2.5);opacity:0}}'
      + '#rwWc{position:fixed;z-index:9400;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));width:min(360px,calc(100vw - 24px));height:min(70vh,520px);display:flex;flex-direction:column;border-radius:22px;overflow:hidden;color:#fff;background:linear-gradient(170deg,rgba(30,27,75,.97),rgba(15,23,42,.98));border:1px solid rgba(165,180,252,.35);box-shadow:0 12px 40px rgba(0,0,0,.6),0 0 30px rgba(99,102,241,.35);transform:translateY(24px) scale(.85);opacity:0;transform-origin:bottom right;transition:transform .32s cubic-bezier(.2,1.2,.4,1),opacity .25s}'
      + '#rwWc.on{transform:none;opacity:1}#rwWc.out{transform:translateY(24px) scale(.8);opacity:0;transition:transform .25s ease-in,opacity .22s}'
      + '#rwWc .hd{display:flex;align-items:center;gap:8px;padding:12px 14px;font-weight:800;font-size:14px;border-bottom:1px solid rgba(255,255,255,.1)}#rwWc .hd small{font-weight:600;font-size:11px;color:#a5b4fc}#rwWc .hd button{margin-left:auto;width:30px;height:30px;border-radius:10px;background:rgba(255,255,255,.1);color:#fff}'
      + '#rwWc .ls{flex:1;overflow-y:auto;padding:8px 12px;-webkit-overflow-scrolling:touch}#rwWc .m{margin-top:9px;max-width:88%}#rwWc .m.me{margin-left:auto;text-align:right}#rwWc .nm{font-size:11px;color:#c7d2fe;margin:0 4px 2px}#rwWc .tg{display:inline-block;padding:0 6px;border-radius:999px;font-size:9.5px;margin-left:4px;font-weight:800}#rwWc .tg.app{background:rgba(52,211,153,.25);color:#6ee7b7}#rwWc .tg.dc{background:rgba(129,140,248,.3);color:#c7d2fe}'
      + '#rwWc .bb{display:inline-block;padding:8px 12px;border-radius:16px;font-size:14px;line-height:1.4;white-space:pre-wrap;word-break:break-word;text-align:left;background:rgba(255,255,255,.1)}#rwWc .m.me .bb{background:linear-gradient(135deg,#6366f1,#8b5cf6)}'
      + '#rwWc .ft{display:flex;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom) * 0);border-top:1px solid rgba(255,255,255,.1)}#rwWc input{flex:1;min-width:0;height:42px;border-radius:999px;padding:0 14px;background:rgba(255,255,255,.1);color:#fff;font-size:14px;border:1px solid rgba(255,255,255,.12);outline:0}#rwWc .sd{width:42px;height:42px;border-radius:50%;background:#6366f1;font-size:17px;color:#fff;flex:none}'
      + '@media (prefers-reduced-motion:reduce){#rwWcOrb,#rwWcOrb .rg,#rwWcOrb .ct::before,#rwWcOrb.ping,#rwWcOrb.ping::before,#rwWcOrb.ping::after{animation:none!important}#rwWcOrb.ping{box-shadow:0 0 18px 6px rgba(103,232,249,.9)}#rwWc{transition:none}}';
    document.head.appendChild(c);
  }
  function orb() {
    let o = document.getElementById('rwWcOrb'); if (o) return o; css();
    o = document.createElement('button'); o.type = 'button'; o.id = 'rwWcOrb'; o.setAttribute('aria-label', 'แชตโลก สายลมสื่อสาร'); o.innerHTML = '<i class="rg"></i><i class="ct"></i><span class="ic">💬</span><b></b><em><span>แชตโลก</span></em>';
    let p = null; try { p = JSON.parse(localStorage.getItem(PK) || 'null'); } catch (e) {} const W = innerWidth, H = innerHeight;
    o.style.left = Math.max(0, Math.min(W - 58, p && p.x != null ? p.x : W - 58)) + 'px'; o.style.top = Math.max(60, Math.min(H - 110, p && p.y != null ? p.y : H - 250)) + 'px';
    let dr = null, moved = 0; o.addEventListener('pointerdown', function (e) { clearTimeout(dockTm); docked = false; applyDock(); o.classList.add('drg'); dr = { x: e.clientX, y: e.clientY, l: o.offsetLeft, t: o.offsetTop }; moved = 0; try { o.setPointerCapture(e.pointerId); } catch (er) {} });
    o.addEventListener('pointermove', function (e) { if (!dr) return; const dx = e.clientX - dr.x, dy = e.clientY - dr.y; if (Math.abs(dx) + Math.abs(dy) > 6) moved = 1; if (moved) { o.style.left = Math.max(2, Math.min(innerWidth - 58, dr.l + dx)) + 'px'; o.style.top = Math.max(50, Math.min(innerHeight - 60, dr.t + dy)) + 'px'; } });
    o.addEventListener('pointerup', function () { if (!dr) return; dr = null; o.classList.remove('drg'); if (moved) { try { localStorage.setItem(PK, JSON.stringify({ x: o.offsetLeft, y: o.offsetTop })); } catch (e) {} const cx0 = o.offsetLeft + 29; if (cx0 < 80 || cx0 > innerWidth - 80) dockNow(); else schedDock(); } else { zap(o); toggle(); } });
    o.addEventListener('mouseenter', function () { if (docked) { docked = false; applyDock(); } clearTimeout(dockTm); }); o.addEventListener('mouseleave', schedDock);
    document.body.appendChild(o); schedDock(); return o;
  }
  function zap(o) { try { sfx('tap'); o.classList.add('zap'); const b = document.createElement('i'); b.className = 'bu'; o.appendChild(b); setTimeout(function () { b.remove(); o.classList.remove('zap'); }, 620); } catch (e) {} }
  function applyDock() { const o = document.getElementById('rwWcOrb'); if (!o) return; o.classList.toggle('sr', side === 'r'); o.classList.toggle('dk', docked && !win); if (!docked || win) { o.style.translate = ''; o.style.opacity = ''; return; } const hot = ping || unread() > 0, vis = hot ? 34 : 16; o.style.translate = (side === 'l' ? -(58 - vis) : (58 - vis)) + 'px 0'; o.style.opacity = hot ? '1' : '.55'; }
  function dockNow() { const o = document.getElementById('rwWcOrb'); if (!o || win) return; side = (o.offsetLeft + 29 < innerWidth / 2) ? 'l' : 'r'; o.style.left = (side === 'l' ? 0 : innerWidth - 58) + 'px'; docked = true; applyDock(); try { localStorage.setItem(PK, JSON.stringify({ x: o.offsetLeft, y: o.offsetTop })); } catch (e) {} }
  function schedDock() { clearTimeout(dockTm); dockTm = setTimeout(dockNow, 7000); }
  function unread() { const me = CU() && CU().user.uid; return ALL().filter(function (m) { return m.ts > seen && m.from !== me; }).length; }
  function paintOrb() { const o = document.getElementById('rwWcOrb'); if (!o) return; const n = unread(); o.classList.toggle('un', n > 0 && !win); o.querySelector('b').textContent = n > 9 ? '9+' : n; o.classList.toggle('ping', !!ping && !win); o.style.display = CU() ? 'flex' : 'none'; applyDock(); }
  function linkedText(value) {
    const parts = String(value || '').split(/(https?:\/\/[^\s<>"']+)/gi);
    return parts.map(function (part, index) {
      if (index % 2 === 0) return esc(part);
      const url = part.replace(/[),.!?\]]+$/, '');
      try {
        const parsed = new URL(url);
        if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) return esc(part);
        return '<a style="text-decoration:underline" target="_blank" rel="noopener noreferrer" href="' + esc(parsed.href) + '">' + esc(url) + '</a>' + esc(part.slice(url.length));
      } catch (e) { return esc(part); }
    }).join('');
  }
  function list() {
    const me = CU() && CU().user.uid;
    const A = ALL(); return A.length ? A.map(function (m) { const mine = m.src !== 'dc' && m.from === me; return '<div class="m' + (mine ? ' me' : '') + '"><div class="nm">' + esc(m.fn || 'ผู้เล่น') + '<span class="tg ' + (m.src === 'dc' ? 'dc' : 'app') + '">' + (m.src === 'dc' ? '💬 Discord' : '🌍 RealWorld') + '</span></div><div class="bb"><div class="wcText">' + linkedText(m.text) + '</div></div></div>'; }).join('') : '<div style="text-align:center;color:#94a3b8;font-size:13px;margin-top:40px">ยังไม่มีใครพิมพ์ — ทักทายคนแรกเลย 👋</div>';
  }
  function paint() { try { const l = win && win.querySelector('.ls'); if (!l) return; const near = l.scrollHeight - l.scrollTop - l.clientHeight < 90; const html = list(); if (l.__wcHtml === html) return; l.innerHTML = html; l.__wcHtml = html; if (window.rwLinkPreview) window.rwLinkPreview.scan(); if (near || !l.__i) { l.scrollTop = l.scrollHeight; l.__i = 1; } } catch (e) {} }
  function markSeen() { const A = ALL(), t = A.length ? A[A.length - 1].ts : Date.now(); seen = Math.max(seen, t); try { localStorage.setItem(SK, String(seen)); } catch (e) {} paintOrb(); }
  function open() {
    if (win) return; if (!CU()) { try { showToast('ต้องล็อกอินก่อนถึงจะแชตโลกได้', 'warn'); } catch (e) {} return; } css(); listen();
    const w = document.createElement('div'); w.id = 'rwWc'; w.innerHTML = '<div class="hd">🌐 สายลมสื่อสาร <small>แชตโลก • แอป ↔ Discord</small><button type="button" aria-label="ปิด">✕</button></div><div class="ls"></div><div class="ft"><input maxlength="300" placeholder="พิมพ์ข้อความ…" aria-label="ข้อความ"><button type="button" class="sd" aria-label="ส่ง">➤</button></div>';
    document.body.appendChild(w); win = w; paint(); requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('on'); }); }); sfx('up'); markSeen(); ping = 0;
    w.querySelector('.hd button').addEventListener('click', close); w.querySelector('.sd').addEventListener('click', send); w.querySelector('.ft input:not([type=file])').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); send(); } });
  }
  function close() { if (!win) return; const w = win; win = null; w.classList.remove('on'); w.classList.add('out'); sfx('down'); setTimeout(function () { w.remove(); }, 300); markSeen(); schedDock(); applyDock(); }
  function toggle() { if (win) close(); else open(); }
  async function send() {
    const C = CU(); const inp = win && win.querySelector('.ft input:not([type=file])'); if (!C || !inp) return; const t = inp.value.trim(); if (!t) return;
    if (Date.now() - lastSend < 2000) { try { showToast('พิมพ์เร็วไปนิด รอสักครู่นะ', 'warn'); } catch (e) {} return; } lastSend = Date.now(); inp.value = '';
    try { await C.db.collection('worldChat').add({ src: 'app', from: C.user.uid, fn: meName(), text: t.slice(0, 300), ts: Date.now() }); sfx('bloop'); try { window.rwQuest && window.rwQuest.add('wchat'); } catch (e) {} bridge('wcsend', { text: t.slice(0, 300), fn: meName() }); } catch (e) { inp.value = t; try { showToast('ส่งไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่ก่อน)', 'warn'); } catch (er) {} }
  }
  async function bridge(op, body) {
    try { const C = CU(); if (!C || bridgeOff) return null; const tok = await C.user.getIdToken(); const r = await fetch(BR, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(Object.assign({ op: op }, body || {})) }); if (r.status === 501) { bridgeOff = 1; return null; } if (!r.ok) return null; return await r.json(); } catch (e) { return null; }
  }
  async function pull() {
    if (document.hidden || bridgeOff || !CU()) return; const j = await bridge('wcpull'); if (!j || !j.msgs) return;
    const mx = j.msgs.length ? Math.max.apply(null, j.msgs.map(function (m) { return m.ts; })) : 0; const fresh = !dcFirst && mx > dcMax; dcFirst = false; dcMax = Math.max(dcMax, mx);
    DCM = j.msgs.map(function (m) { return { src: 'dc', id: 'dc' + m.id, from: 'dc', fn: m.fn, text: m.text, ts: m.ts }; });
    if (win) { paint(); markSeen(); } else if (fresh) { ping = 1; clearTimeout(pingTm); pingTm = setTimeout(function () { ping = 0; paintOrb(); }, 12000); } paintOrb();
  }
  function listen() {
    const C = CU(); if (!C || unsub) return;
    unsub = C.db.collection('worldChat').orderBy('ts', 'desc').limit(40).onSnapshot(function (sn) {
      const arr = []; sn.forEach(function (d) { const o = d.data(); o.id = d.id; arr.push(o); }); arr.sort(function (a, b) { return a.ts - b.ts; });
      if (!C.user) { try { unsub && unsub(); } catch (e) {} unsub = null; first = true; return; } /* v2.412 ออกจากระบบแล้ว → หยุดฟัง (เดิมพัง C.user=null) */
      const me = C.user.uid, oldMax = M.length ? M[M.length - 1].ts : 0; M = arr;
      const fresh = !first && arr.some(function (m) { return m.ts > oldMax && m.from !== me; }); first = false;
      if (win) { paint(); markSeen(); } else if (fresh) { ping = 1; clearTimeout(pingTm); pingTm = setTimeout(function () { ping = 0; paintOrb(); }, 12000); }
      paintOrb();
    }, function () { unsub = null; });
    window.addEventListener('yukocloud:auth', function () { const C2 = window.YukoCloud; if (!(C2 && C2.user) && unsub) { try { unsub(); } catch (e) {} unsub = null; first = true; M = []; } }, { once: true });
  }
  function boot() { try { if (!CU()) { const o = document.getElementById('rwWcOrb'); if (o) o.style.display = 'none'; return; } orb(); if (!started) { started = true; } listen(); paintOrb(); } catch (e) {} }
  setInterval(boot, 3000); setInterval(function () { tickN++; if (win || tickN % 3 === 0) pull(); }, 6000); setTimeout(boot, 1500);
  window.rwWorldChat = { open: open, close: close };
})();
