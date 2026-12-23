/* v2.545 วิดเจ็ตลอยไม่ทับกัน: ตัวที่โดนชนกระโดดหนีไปที่ว่างใกล้สุด (ออร่า+หางแสง) พอทางโล่งก็กระโดดกลับบ้าน
   ใช้ margin-top แยกจาก top/transform ของแต่ละตัว ตำแหน่งที่ผู้ใช้ตั้งไว้จึงไม่หาย • วิดเจ็ตใหม่: ใส่ data-rw-float */
(function () {
  if (window.__rwDodge) return; window.__rwDodge = 1;
  var IDS = ['rwPet', 'rwFlWrap', 'rwPsDisc', 'rwWcOrb', 'rwQOrb', 'rwFcBtn', 'rwEvBub', 'rwFanD', 'rwShFab', 'yukoOrb'], WALL = { rwPet: 1, rwFanD: 1, rwShFab: 1, yukoOrb: 1 }, EXTRA = { rwWcOrb: 24, rwQOrb: 4 }, held = null, heldAt = 0, last = null, calm = {}, busy = new WeakMap();
  var lite = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches || /\brw-(lite|p-low)\b/.test(document.documentElement.className); };
  function rect(el) { var r = el.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom + (EXTRA[el.id] || 0), h: r.height + (EXTRA[el.id] || 0) }; }
  function seen(el) { if (!el || el === null) return false; var r = el.getBoundingClientRect(); if (r.width < 8 || r.right < 4 || r.left > innerWidth - 4 || r.bottom < 0 || r.top > innerHeight) return false; var s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > .05; }
  function list() {
    var a = IDS.map(function (i) { return document.getElementById(i); }).concat(Array.from(document.querySelectorAll('[data-rw-float]'))).filter(seen);
    if (document.body.classList.contains('rwPsHome')) a = a.filter(function (e) { return e.id !== 'rwPsDisc'; });
    var up = function (x) { var i = a.indexOf(x); if (i > 0) { a.splice(i, 1); a.unshift(x); } };
    if (!held && Date.now() - heldAt < 4000) up(last); up(document.getElementById('rwPet')); ['rwFanD', 'rwShFab', 'yukoOrb'].forEach(function (i) { up(document.getElementById(i)); }); up(held); return a; /* ลำดับ: ตัวที่ถืออยู่ → น้อง → ตัวที่เพิ่งวาง → ที่เหลือ */
  }
  var hit = function (a, b, p) { return a.l < b.r + p && a.r > b.l - p && a.t < b.b + p && a.b > b.t - p; };
  var mt = function (el) { return el.__rwM || 0; };
  function bounds() { var L = window.__rwLay || {}; return [(L.top || 56) + 6, innerHeight - (L.nav || 20) - 10]; }
  function free(r, walls) {
    var B = bounds(), best = null, ys = []; walls.forEach(function (w) { ys.push(w.t - r.h - 16, w.b + 16); }); ys.push(r.t);
    ys.forEach(function (y) { if (y < B[0] || y + r.h > B[1]) return; var c = { l: r.l, r: r.r, t: y, b: y + r.h }; if (walls.some(function (w) { return hit(c, w, 4); })) return; if (best == null || Math.abs(y - r.t) < Math.abs(best - r.t)) best = y; });
    return best;
  }
  var vAt = 0; /* v2.549 เสียงพากย์ตามอารมณ์: โดนชน = งอน/โกรธ • กลับบ้าน = ร่าเริง • ไม่มีเสียงพากย์ = เสียงเด้งเดิม */
  function boing(up) { try { if (window.__rwMute || (window.rwFx && !window.rwFx.on('sfx', true))) return; if (Date.now() - vAt > 3500 && window.rwVoicePlayTg && window.rwVoicePlayTg('fx_bump', up ? ['sulk', 'angry', 'joy'][Math.floor(Math.random() * 3)] : 'happy')) { vAt = Date.now(); return; } var A = window.rwAudio && window.rwAudio(); if (!A) return; if (A.state === 'suspended') return; var t = A.currentTime, o = A.createOscillator(), g = A.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(up ? 320 : 700, t); o.frequency.exponentialRampToValueAtTime(up ? 980 : 420, t + .16); g.gain.setValueAtTime(.06, t); g.gain.exponentialRampToValueAtTime(.0001, t + .22); o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + .24); } catch (e) {} }
  function aura(x, y) { var a = document.createElement('span'); a.className = 'rwDgA'; a.style.left = x + 'px'; a.style.top = y + 'px'; a.innerHTML = '<i></i><i></i>'; document.body.appendChild(a); setTimeout(function () { a.remove(); }, 750); }
  function trail(el) { var n = 0, t = setInterval(function () { var r = el.getBoundingClientRect(); if (++n > 8 || !r.width) return clearInterval(t); var d = document.createElement('span'); d.className = 'rwDgT'; d.style.left = Math.min(innerWidth - 12, Math.max(12, r.left + r.width * (.3 + Math.random() * .4))) + 'px'; d.style.top = (r.top + r.height * (.3 + Math.random() * .4)) + 'px'; d.style.setProperty('--h', Math.round(Math.random() * 120 + 200)); document.body.appendChild(d); setTimeout(function () { d.remove(); }, 560); }, 45); }
  function jump(el, to, home) {
    var from = mt(el); if (Math.abs(to - from) < 2) return; el.__rwM = to; el.style.marginTop = to ? to + 'px' : ''; busy.set(el, Date.now() + 520); if (!el.animate) return;
    if (lite()) { el.animate([{ marginTop: from + 'px' }, { marginTop: to + 'px' }], { duration: 160 }); return; }
    var d = to - from, r = el.getBoundingClientRect(), x = Math.max(20, Math.min(innerWidth - 20, r.left + r.width / 2)), G = window.rwGfx, own = getComputedStyle(el).translate, tr = !own || own === 'none'; if (G) G.watch(700); if (G ? G.n(4) > 1 : true) aura(x, r.top - d + r.height / 2);
    if (tr) el.animate([{ translate: '0 ' + -d + 'px', scale: '1 1' }, { translate: '0 ' + -d + 'px', scale: '1.18 .78', offset: .16 }, { translate: '0 ' + -d * .3 + 'px', scale: '.86 1.2', offset: .5 }, { translate: '0 ' + Math.sign(d) * 9 + 'px', scale: '1.08 .92', offset: .8 }, { translate: '0 0', scale: '1 1' }], { duration: 460, easing: 'ease-out' });
    else el.animate([{ marginTop: from + 'px', scale: '1 1' }, { marginTop: from + 'px', scale: '1.18 .78', offset: .16 }, { marginTop: from + d * .7 + 'px', scale: '.86 1.2', offset: .5 }, { marginTop: to + Math.sign(d) * 9 + 'px', scale: '1.08 .92', offset: .8 }, { marginTop: to + 'px', scale: '1 1' }], { duration: 460, easing: 'ease-out' });
    if (!G || G.level() > 2) { trail(el); setTimeout(function () { aura(x, r.top + r.height / 2); }, 380); } boing(!home);
  }
  /* v2.562 เสียงพุ่งชน + ประกายตรงจุดปะทะ */
  var cAt = 0; function crash(x, y) { if (Date.now() - cAt < 260) return; cAt = Date.now(); var N = window.rwGfx ? (window.rwGfx.crash() ? window.rwGfx.n(9) : 0) : 9; if (!lite()) for (var i = 0; i < N; i++) (function (i) { var s = document.createElement('i'), a = i / 9 * 6.28, d = 26 + i % 3 * 12; s.className = 'rwDgK'; s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.setProperty('--h', 30 + i * 36); document.body.appendChild(s); s.animate([{ transform: 'rotate(' + a + 'rad) translateX(4px) scaleX(.4)', opacity: 1 }, { transform: 'rotate(' + a + 'rad) translateX(' + d + 'px) scaleX(1.3)', opacity: 0 }], { duration: 380, easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = function () { s.remove(); }; })(i);
    try { if (window.__rwMute || (window.rwFx && !window.rwFx.on('sfx', true))) return; var A = window.rwAudio && window.rwAudio(); if (!A || A.state !== 'running') return; var t = A.currentTime, n = A.createBuffer(1, Math.round(A.sampleRate * .16), A.sampleRate), d0 = n.getChannelData(0), b = A.createBufferSource(), g = A.createGain(), o = A.createOscillator(), g2 = A.createGain(); for (var j = 0; j < d0.length; j++) d0[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / d0.length, 3); b.buffer = n; g.gain.value = .13; b.connect(g); g.connect(A.destination); b.start(t); o.type = 'triangle'; o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(52, t + .16); g2.gain.setValueAtTime(.2, t); g2.gain.exponentialRampToValueAtTime(.0001, t + .22); o.connect(g2); g2.connect(A.destination); o.start(t); o.stop(t + .24); } catch (e) {} }
  /* ปุ่มลอยหลบปุ่มในหน้าเอง: พอหยุดเลื่อน สุ่มจุดตามแนวตั้งของปุ่มลอยว่าใต้มันมีปุ่ม/ช่องพิมพ์ไหม แล้วค่อย ๆ เลื่อนไปช่องว่าง • ใช้ได้กับทุกหน้าโดยไม่ต้องลงทะเบียน */
  var SOFT = { rwWcOrb: 1, rwQOrb: 1, rwFcBtn: 1, rwEvBub: 1, rwGateB: 1 }, lane = {}, laneAt = 0, FLOAT = IDS.map(function (i) { return '#' + i; }).join(',') + ',[data-rw-float],.rwDgA,.rwDgT,#rwPetBub,#rwNavFade';
  function scan(l, r) { var out = [], cur = null, B = bounds(); var weak = window.rwGfx && window.rwGfx.level() < 2, st = weak ? 30 : 20, xs = weak ? [(l + r) / 2] : [l + 6, r - 6]; for (var y = B[0]; y < B[1]; y += st) { var hitB = null; xs.some(function (x) { var L = document.elementsFromPoint(Math.min(innerWidth - 2, x), y), i = 0; while (i < L.length && L[i].closest(FLOAT)) i++; var b = L[i] && L[i].closest('button,a[href],input,textarea,select,[role=button],[data-tab]'); if (b && b.getBoundingClientRect().height < 130) hitB = b; return !!hitB; }); if (hitB) { if (cur && cur.e === hitB) cur.b = y; else out.push(cur = { e: hitB, l: l, r: r, t: y, b: y }); } else cur = null; } return out.map(function (c) { var q = c.e.getBoundingClientRect(); return { l: c.l, r: c.r, t: q.top - 4, b: q.bottom + 4, soft: 1 }; }); }
  function content(el, r) { if (!SOFT[el.id] || document.hidden || Date.now() - scrollAt < 260) return null; var k = el.id, c = lane[k]; if (c && c.at === laneAt && Math.abs(c.l - r.l) < 3) return c.w; c = lane[k] = { at: laneAt, l: r.l, w: scan(r.l, r.r) }; return c.w; }
  var scrollAt = 0; document.addEventListener('scroll', function () { scrollAt = Date.now(); laneAt++; clearTimeout(content.t); content.t = setTimeout(run, 320); }, { capture: true, passive: true }); setInterval(function () { if (!document.hidden && (!window.rwGfx || window.rwGfx.level() > 1 || ++slowN % 4 === 0)) laneAt++; }, 2500); var slowN = 0;
  function glide(el, to) { var from = mt(el); if (Math.abs(to - from) < 3) return; el.__rwM = to; el.style.marginTop = to ? to + 'px' : ''; busy.set(el, Date.now() + 340); if (el.animate) el.animate([{ marginTop: from + 'px' }, { marginTop: to + (to - from) * .06 + 'px', offset: .75 }, { marginTop: to + 'px' }], { duration: lite() ? 140 : 320, easing: 'cubic-bezier(.3,.8,.3,1)' }); }
  var mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
  function run() {
    if (document.hidden) return; var a = list(), placed = [], soft = null;
    a.forEach(function (el, i) {
      var r = rect(el), fixed = WALL[el.id] || el === held || (mouse && Date.now() - heldAt > 2500 && el.matches(':hover')); /* ชี้อยู่ = ห้ามกระโดดหนีเมาส์ */
      if (fixed || (busy.get(el) || 0) > Date.now()) { placed.push(r); return; }
      var over = placed.some(function (w) { return hit(r, w, 0); });
      if (over) { calm[el.id] = 0; var walls = placed.concat(a.slice(i + 1).map(rect)), y = free(r, walls); if (y == null) y = free(r, placed); if (y != null) { var hw = placed.filter(function (w) { return hit(r, w, 0); })[0]; if (hw) crash((Math.max(r.l, hw.l) + Math.min(r.r, hw.r)) / 2, (Math.max(r.t, hw.t) + Math.min(r.b, hw.b)) / 2); jump(el, mt(el) + y - r.t); r = { l: r.l, r: r.r, t: y, b: y + r.h, h: r.h }; } }
      else if (!held && (soft = content(el, r)) && soft.some(function (w) { return hit(r, w, 0); })) { calm[el.id] = 0; var y2 = free(r, placed.concat(a.slice(i + 1).map(rect), soft)); if (y2 != null && Math.abs(mt(el) + y2 - r.t) < 110) /* ห่างบ้านไม่เกิน 110px จะได้ไม่วิ่งไปมา */ { glide(el, mt(el) + y2 - r.t); r = { l: r.l, r: r.r, t: y2, b: y2 + r.h, h: r.h }; } }
      else if (mt(el)) { /* บ้านเดิมว่างแล้ว 2.5 วิ → กลับ */
        var m = mt(el), h = { l: r.l, r: r.r, t: r.t - m, b: r.b - m, h: r.h }, others = a.filter(function (o) { return o !== el; }).map(rect).concat(content(el, r) || []);
        if (held || others.some(function (w) { return hit(h, w, 6); })) calm[el.id] = 0; else if (!calm[el.id]) calm[el.id] = Date.now(); else if (Date.now() - calm[el.id] > 2500) { calm[el.id] = 0; jump(el, 0, true); r = h; }
      }
      placed.push(r);
    });
  }
  /* เริ่มลาก: รวมระยะที่หลบไว้เข้า top จริง ไม่ให้ตำแหน่งกระโดด */
  document.addEventListener('pointerdown', function (e) {
    var el = e.target.closest && e.target.closest(IDS.map(function (i) { return '#' + i; }).join(',') + ',[data-rw-float]'); if (!el) return; held = el; last = el; heldAt = Date.now();
    var m = mt(el); if (m && el.style.top) { el.style.top = parseFloat(el.style.top) + m + 'px'; el.style.marginTop = ''; el.__rwM = 0; }
  }, true);
  var th = 0; document.addEventListener('pointermove', function () { if (!held || Date.now() - th < (held.id === 'rwPet' ? 170 : 90)) return; th = Date.now(); run(); }, { capture: true, passive: true });
  ['pointerup', 'pointercancel'].forEach(function (k) { document.addEventListener(k, function () { if (!held) return; held = null; heldAt = Date.now(); setTimeout(run, 60); }, true); });
  var beat = 0; setInterval(function () { if (window.rwGfx && window.rwGfx.level() < 2 && ++beat % 2) return; run(); }, 500);
  /* v2.570 ช่องพิมพ์คอมเมนต์/แชตต้องไม่ถูกบัง: ปุ่มลอยที่ยังทับแถวช่องพิมพ์อยู่ (รวมปุ่มท้าตี/แกล้ง/ความสัมพันธ์ตอนดูโปรไฟล์คนอื่น) จางหายชั่วคราว พ้นแล้วกลับมาเอง • ไม่ทับ = ไม่ยุ่ง */
  var PLB = ['rwPlDuel', 'rwPlPk', 'rwPlRel', 'rwPlStop'], TUCK = PLB.concat(['rwPet', 'rwFlWrap', 'rwPsDisc', 'rwWcOrb', 'rwQOrb', 'rwFcBtn', 'rwEvBub', 'rwGateB']), OVER = FLOAT + ',' + PLB.map(function (i) { return '#' + i; }).join(',') + ',#rwPl,#rwPl2', FLD = '[data-ein],input[id^="cmt_in_"],input[id^="mpc_"],#dmChatInput,#svReplyInput', tk = {};
  function rows() { return Array.from(document.querySelectorAll(FLD)).map(function (f) { var r = f.getBoundingClientRect(); if (r.width < 40 || r.bottom < 0 || r.top > innerHeight) return null; var L = document.elementsFromPoint(Math.min(innerWidth - 2, r.left + r.width / 2), Math.max(1, Math.min(innerHeight - 2, r.top + r.height / 2))), i = 0; while (i < L.length && L[i].closest(OVER)) i++; if (L[i] !== f) return null; /* อยู่หลังหน้าต่างอื่น */ var q = f.parentElement.getBoundingClientRect(); return q.height < 96 ? { l: q.left, r: q.right, t: q.top, b: q.bottom } : { l: r.left, r: r.right, t: r.top, b: r.bottom }; }).filter(Boolean); }
  function tuck() {
    if (document.hidden) return; var E = TUCK.map(function (i) { return document.getElementById(i); }).filter(Boolean); if (!E.length) return; var R = rows();
    E.forEach(function (el) { var id = el.id, on = el.classList.contains('rwTuck'), b = el.getBoundingClientRect(), over = el !== held && b.width > 0 && R.some(function (w) { return hit({ l: b.left, r: b.right, t: b.top, b: b.bottom }, w, on ? 8 : 2); }); tk[id] = over ? (tk[id] || 0) + 1 : 0; var want = over && (on || PLB.indexOf(id) >= 0 || tk[id] >= 3); if (want !== on) el.classList.toggle('rwTuck', want); });
  }
  setInterval(tuck, 350); document.addEventListener('focusin', function (e) { if (e.target.matches && e.target.matches(FLD)) setTimeout(tuck, 60); });
  var css = document.createElement('style'); css.id = 'rwDgCss';
  css.textContent = '.rwDgK{position:fixed;z-index:9281;width:16px;height:4px;margin:-2px 0 0;border-radius:9px;transform-origin:0 50%;pointer-events:none;background:hsl(var(--h) 95% 65%);box-shadow:0 0 10px hsl(var(--h) 95% 60%)}.rwDgA{position:fixed;z-index:9280;width:0;height:0;pointer-events:none}.rwDgA i{position:absolute;left:-44px;top:-44px;width:88px;height:88px;border-radius:50%;background:conic-gradient(#22d3ee,#a78bfa,#f472b6,#fde047,#22d3ee);-webkit-mask:radial-gradient(circle,transparent 52%,#000 56%,#000 64%,transparent 70%);mask:radial-gradient(circle,transparent 52%,#000 56%,#000 64%,transparent 70%);animation:rwDgR .7s cubic-bezier(.2,.8,.3,1) both}.rwDgA i+i{background:radial-gradient(circle,rgba(196,181,253,.75),transparent 65%);-webkit-mask:none;mask:none;animation-duration:.5s}@keyframes rwDgR{from{transform:scale(.3) rotate(0);opacity:1}to{transform:scale(1.7) rotate(160deg);opacity:0}}'
    + '.rwDgT{position:fixed;z-index:9279;width:11px;height:11px;margin:-5px;border-radius:50%;pointer-events:none;background:hsl(var(--h),95%,75%);box-shadow:0 0 14px hsl(var(--h),95%,65%);animation:rwDgF .55s ease-out both}@keyframes rwDgF{to{transform:translateY(12px) scale(.1);opacity:0}}';
  css.textContent += '.rwTuck{opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:opacity .18s,visibility .18s!important}';
  document.head.appendChild(css); window.rwDodge = { run: run, crash: crash };
})();
