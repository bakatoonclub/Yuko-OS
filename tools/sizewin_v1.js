/* v2.570 หน้าต่างยืดขยายได้บนคอม: ลากได้ 8 ทิศ + ลากหัวเพื่อย้าย • เว้นขอบจอ 16px • ชนขอบ = แสงที่ขอบจอ + ประกาย + เด้ง + เสียง • จำขนาด
   หน้าต่างใหม่: rwSizer(แผ่น, { key, head, min:[w,h] }) • ตรวจ: tools/sizewin_check.js */
(function () {
  if (window.rwSizer) return;
  var G = 16, big = function () { return matchMedia('(min-width:768px)').matches; };
  window.rwSizer = function (el, o) {
    if (!el || el.__sz) return; el.__sz = 1; var K = 'rw_sz_' + o.key, mw = (o.min || [420, 320])[0], mh = (o.min || [420, 320])[1], d = null, ev = null, hot = {}, hz = 0, box = null; try { box = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) {}
    ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].forEach(function (z) { var h = document.createElement('i'); h.className = 'rwSz'; h.dataset.z = z; h.setAttribute('aria-hidden', 'true'); el.appendChild(h); }); el.classList.add('rwSzW'); if (o.head) o.head.classList.add('rwSzH');
    function clamp(b) { var W = innerWidth - G * 2, H = innerHeight - G * 2, w = Math.max(Math.min(mw, W), Math.min(W, b.w)), h = Math.max(Math.min(mh, H), Math.min(H, b.h)); return { w: w, h: h, x: Math.max(G, Math.min(innerWidth - G - w, b.x)), y: Math.max(G, Math.min(innerHeight - G - h, b.y)) }; }
    function put() { var s = el.style; if (!box || !big()) { ['position', 'left', 'top', 'width', 'height', 'maxWidth', 'maxHeight'].forEach(function (k) { s[k] = ''; }); el.classList.remove('rwSzOn'); return; } var b = clamp(box); s.position = 'fixed'; s.left = b.x + 'px'; s.top = b.y + 'px'; s.width = b.w + 'px'; s.height = b.h + 'px'; s.maxWidth = s.maxHeight = 'none'; el.classList.add('rwSzOn'); }
    function save() { try { if (box) localStorage.setItem(K, JSON.stringify(box)); else localStorage.removeItem(K); } catch (e) {} }
    /* ชนขอบจอ: แจ้งครั้งเดียวต่อการชนหนึ่งครั้ง ถอยออกแล้วชนใหม่ถึงแจ้งอีก */
    function bump(side, x, y) {
      if (hot[side]) return; hot[side] = 1; var g = window.rwGfx, r = el.getBoundingClientRect(), b = document.createElement('div'); b.className = 'rwSzB'; b.dataset.s = side; document.body.appendChild(b); setTimeout(function () { b.remove(); }, 620);
      el.classList.add('rwSzHit'); clearTimeout(el.__ht); el.__ht = setTimeout(function () { el.classList.remove('rwSzHit'); }, 420);
      if (window.rwDodge) window.rwDodge.crash(side === 'w' ? r.left : side === 'e' ? r.right : Math.max(r.left, Math.min(r.right, x)), side === 'n' ? r.top : side === 's' ? r.bottom : Math.max(r.top, Math.min(r.bottom, y)));
      if (el.animate && (!g || g.level() > 1)) { var h = side === 'e' || side === 'w', q = side === 'e' || side === 's' ? -1 : 1, t = function (n) { return h ? n * q + 'px 0' : '0 ' + n * q + 'px'; }; el.animate([{ translate: '0 0' }, { translate: t(9), scale: h ? '.985 1.006' : '1.006 .985' }, { translate: t(-3), scale: '1' }, { translate: '0 0' }], { duration: 300, easing: 'ease-out' }); } try { navigator.vibrate && navigator.vibrate(14); } catch (e) {}
    }
    el.addEventListener('pointerdown', function (e) {
      if (!big() || e.button) return; var z = e.target.closest('.rwSz'), h = !z && o.head && o.head.contains(e.target) && !e.target.closest('button,a,input,select'); if (!z && !h) return; e.preventDefault(); el.style.animation = 'none'; hz = Date.now(); var r = el.getBoundingClientRect(); d = { z: z ? z.dataset.z : 'm', x: e.clientX, y: e.clientY, b: { x: r.left, y: r.top, w: r.width, h: r.height } }; hot = {}; el.classList.add('rwSzD'); try { el.setPointerCapture(e.pointerId); } catch (er) {}
    });
    el.addEventListener('pointermove', function (e) { if (!d) return; var go = !ev; ev = e; if (go) requestAnimationFrame(step); });
    function step() {
      var e = ev; ev = null; if (!d || !e) return; var dx = e.clientX - d.x, dy = e.clientY - d.y, b = d.b, L = b.x, T = b.y, R = b.x + b.w, B = b.y + b.h, X = innerWidth - G, Y = innerHeight - G, z = d.z, c = {};
      if (z === 'm') { L += dx; T += dy; if (L <= G) c.w = 1; if (L + b.w >= X) c.e = 1; if (T <= G) c.n = 1; if (T + b.h >= Y) c.s = 1; L = Math.max(G, Math.min(X - b.w, L)); T = Math.max(G, Math.min(Y - b.h, T)); R = L + b.w; B = T + b.h; }
      else { if (z.indexOf('e') >= 0) { R += dx; if (R >= X) { R = X; c.e = 1; } R = Math.max(L + mw, R); } if (z.indexOf('w') >= 0) { L += dx; if (L <= G) { L = G; c.w = 1; } L = Math.min(R - mw, L); } if (z.indexOf('s') >= 0) { B += dy; if (B >= Y) { B = Y; c.s = 1; } B = Math.max(T + mh, B); } if (z[0] === 'n') { T += dy; if (T <= G) { T = G; c.n = 1; } T = Math.min(B - mh, T); } }
      box = { x: Math.round(L), y: Math.round(T), w: Math.round(R - L), h: Math.round(B - T) }; put(); ['n', 's', 'e', 'w'].forEach(function (k) { if (c[k]) bump(k, e.clientX, e.clientY); else hot[k] = 0; });
    }
    function up() { if (!d) return; d = null; el.classList.remove('rwSzD'); save(); } el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    /* ดับเบิลคลิกหัวหรือขอบ = เต็มพื้นที่ / กลับขนาดเดิม */
    el.addEventListener('dblclick', function (e) { if (!big() || Date.now() - hz > 700) return; /* จับเมาส์ไว้แล้ว เป้าของดับเบิลคลิกจะเป็นตัวแผ่น จึงดูจากจุดที่กดครั้งล่าสุด */ var full = box && box.w >= innerWidth - G * 2 - 2 && box.h >= innerHeight - G * 2 - 2; box = full ? null : { x: G, y: G, w: innerWidth - G * 2, h: innerHeight - G * 2 }; put(); save(); if (window.rwPolish) window.rwPolish.snd(full ? 'close' : 'open'); });
    window.addEventListener('resize', put); put(); return { reset: function () { box = null; put(); save(); }, get: function () { return box; } };
  };
  var c = document.createElement('style'); c.id = 'rwSzCss';
  c.textContent = '.rwSz,.rwSzB{display:none}@media(min-width:768px){.rwSzW{position:relative}.rwSzH{cursor:move;user-select:none;-webkit-user-select:none}.rwSz{display:block;position:absolute;z-index:6;margin:0!important;touch-action:none}.rwSz[data-z=n],.rwSz[data-z=s]{left:22px;right:22px;height:9px;cursor:ns-resize}.rwSz[data-z=e],.rwSz[data-z=w]{top:22px;bottom:22px;width:9px;cursor:ew-resize}.rwSz[data-z*=n]{top:0}.rwSz[data-z^=s]{bottom:0}.rwSz[data-z=e],.rwSz[data-z$=e]{right:0}.rwSz[data-z=w],.rwSz[data-z$=w]{left:0}.rwSz[data-z=ne],.rwSz[data-z=nw],.rwSz[data-z=se],.rwSz[data-z=sw]{width:24px;height:24px}.rwSz[data-z=nw],.rwSz[data-z=se]{cursor:nwse-resize}.rwSz[data-z=ne],.rwSz[data-z=sw]{cursor:nesw-resize}'
    + '.rwSz::after{content:"";position:absolute;border-radius:99px;background:linear-gradient(90deg,#a78bfa,#f472b6);opacity:0;transition:opacity .18s}.rwSz:hover::after,.rwSzD .rwSz::after{opacity:.75}.rwSz[data-z=n]::after,.rwSz[data-z=s]::after{left:calc(50% - 34px);width:68px;height:4px;top:2px}.rwSz[data-z=e]::after,.rwSz[data-z=w]::after{top:calc(50% - 34px);height:68px;width:4px;left:2px}.rwSz[data-z=se]::after{opacity:.55;inset:auto 5px 5px auto;width:13px;height:13px;border-radius:0 0 12px 0;background:none;border:solid #c4b5fd;border-width:0 3px 3px 0}'
    + '.rwSzD{user-select:none;-webkit-user-select:none}.rwSzHit{outline:3px solid #fb7185;outline-offset:2px;transition:outline-color .3s}.rwSzB{display:block;position:fixed;z-index:9990;pointer-events:none;animation:rwSzB .6s ease-out both}.rwSzB[data-s=e],.rwSzB[data-s=w]{top:0;bottom:0;width:70px;background:radial-gradient(ellipse at var(--p,100%) 50%,rgba(251,113,133,.95),rgba(192,38,211,.45) 35%,transparent 70%)}.rwSzB[data-s=e]{right:0}.rwSzB[data-s=w]{left:0;--p:0%}.rwSzB[data-s=n],.rwSzB[data-s=s]{left:0;right:0;height:70px;background:radial-gradient(ellipse at 50% var(--p,100%),rgba(251,113,133,.95),rgba(192,38,211,.45) 35%,transparent 70%)}.rwSzB[data-s=s]{bottom:0}.rwSzB[data-s=n]{top:0;--p:0%}@keyframes rwSzB{0%{opacity:0}18%{opacity:1}45%{opacity:.35}62%{opacity:.8}100%{opacity:0}}}';
  document.head.appendChild(c);
  var p = document.getElementById('clPanel'); if (p) window.rwSizer(p, { key: 'changelog', head: p.children[1], min: [420, 340] });
})();
