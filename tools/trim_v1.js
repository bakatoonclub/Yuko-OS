/* v2.491 เลือกท่อนเพลง: ปัดเลื่อน/บีบซูมคลื่นเสียง ลากหมุดเริ่ม-จบ ปล่อยแล้วฟังทันที (จุดจบเล่นย้อน 4 วิ) — ฝังใน index.html หลัง music_v1 */
(function () {
  if (window.__rwTrim) return; window.__rwTrim = 1;
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var r1 = function (v) { return Math.round(v * 10) / 10; };
  var fmt = function (v) { v = Math.max(0, r1(v)); var m = Math.floor(v / 60), s = (v - m * 60).toFixed(1); return m + ':' + (s < 10 ? '0' : '') + s; };
  var parse = function (t) { t = String(t).trim().replace(',', '.'); var m = /^(\d+):(\d+(\.\d+)?)$/.exec(t); if (m) return Number(m[1]) * 60 + Number(m[2]); return /^\d+(\.\d+)?$/.test(t) ? Number(t) : NaN; };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  /* รวมท่อนที่คนเลือกใช้: จุดเริ่มห่างกันไม่เกิน 3 วิ และยาวใกล้กัน นับเป็นท่อนเดียวกัน */
  function group(list) {
    var g = [];
    list.forEach(function (p) {
      var a = Number(p.a), d = Number(p.d); if (!(a >= 0 && d >= 1 && d <= 600)) return;
      var m = g.find(function (y) { return Math.abs(y.a - a) <= 3 && Math.abs(y.d - d) <= 5; });
      if (m) { m.a = (m.a * m.n + a) / (m.n + 1); m.d = (m.d * m.n + d) / (m.n + 1); m.n++; } else g.push({ a: a, d: d, n: 1 });
    });
    return g.sort(function (p, q) { return q.n - p.n; }).slice(0, 3);
  }
  async function popular(x) {
    if (x.hlPick) return [];
    var C = CU();
    if (C && x.id) { try { var s = await C.db.collection('musicLib').doc(x.id).collection('picks').limit(300).get(); if (s.docs.length) return group(s.docs.map(function (d) { return d.data(); })); } catch (e) {} }
    /* สำรอง: ท่อนที่เห็นในโพสต์ Story และโน้ตที่เข้าถึงได้ */
    var used = [], pid = String(x.pid || '');
    var add = function (m) { var u = m && m.url, r = u && pid && u.indexOf(pid) >= 0 && /so[_]([\d.]+),du[_]([\d.]+)/.exec(u); if (r) used.push({ a: r[1], d: r[2] }); };
    (state.feedPosts || []).forEach(function (p) { add(p.music); }); (state.stories || []).forEach(function (p) { add(p.music); }); Object.keys(state.notes || {}).forEach(function (k) { add(state.notes[k] && state.notes[k].music); });
    return group(used);
  }
  function remember(x, a, d) { var C = CU(); if (!C || !x.id || x.hlPick) return; C.db.collection('musicLib').doc(x.id).collection('picks').doc(C.user.uid).set({ a: a, d: d, ts: Date.now() }).catch(function () {}); }
  /* ท่อนแนะนำ: ช่วง 30 วิ ที่เสียงแน่นและดังที่สุด (ประมาณท่อนฮุกจากคลื่นเสียง) */
  function hook(fine, dur) {
    if (!fine || dur < 40) return null;
    var w = 30 * 20, sum = 0, best = -1, at = 0, i;
    for (i = 0; i < fine.length; i++) { sum += fine[i]; if (i >= w) sum -= fine[i - w]; if (i >= w - 1 && i - w + 1 >= 8 * 20 && sum > best) { best = sum; at = i - w + 1; } }
    return best < 0 ? null : { a: at / 20, d: 30 };
  }
  window.rwPickSegment = function (x) {
    return new Promise(function (done) {
      var old = document.getElementById('rwTrim'); if (old) old.remove();
      if (window.rwPlayer && window.rwPlayer.pause) window.rwPlayer.pause();
      var el = document.createElement('div'); el.id = 'rwTrim';
      var field = function (k, label) { return '<div class="f"><span>' + label + '</span><input type="text" inputmode="decimal" data-v="' + k + '" aria-label="' + label + '"><div>' + [[-1, '−1'], [-0.1, '−.1'], [0.1, '+.1'], [1, '+1']].map(function (n) { return '<button type="button" data-n="' + k + ':' + n[0] + '">' + n[1] + '</button>'; }).join('') + '</div></div>'; };
      el.innerHTML = '<div class="sh"><div class="hd"><b>✂️ เลือกท่อนเพลง</b><button type="button" data-s="x" aria-label="ปิด">✕</button></div><small class="nm">' + E(x.title) + '</small><div class="len">' + [[15, '15 วิ'], [30, '30 วิ'], [60, '60 วิ'], [0, 'ทั้งเพลง']].map(function (l) { return '<button type="button" data-l="' + l[0] + '">' + l[1] + '</button>'; }).join('') + '</div><div class="pop" hidden></div>' +
        '<div class="zm"><button type="button" data-s="zo" aria-label="ซูมออก">－</button><span data-len></span><button type="button" data-s="zi" aria-label="ซูมเข้า">＋</button></div><canvas class="wf"></canvas><div class="ax"><span data-a0></span><span>ปัดเพื่อเลื่อน • บีบเพื่อซูม</span><span data-a1></span></div><canvas class="map"></canvas><div class="two">' + field('a', 'เริ่ม (IN)') + field('b', 'จบ (OUT)') + '</div><div class="bt2"><button type="button" data-s="play">▶ ฟังท่อนนี้</button><button type="button" data-s="tail">⏭ ฟังช่วงจบ</button><button type="button" data-s="ok" class="pri">ใช้ท่อนนี้</button></div></div>';
      document.body.appendChild(el);
      var cv = el.querySelector('.wf'), mp = el.querySelector('.map'), dur = 0, a = 0, b = 30, v0 = 0, v1 = 0, peaks = null, fine = null, raf = 0, stopAt = 0, au = new Audio(x.url);
      au.preload = 'auto';
      var pops = [], tip = null;
      function chips() {
        var box = el.querySelector('.pop'); if (!box || !dur) return;
        var list = (window.rwSongHl ? window.rwSongHl.clean(x.hl) : []).filter(function (h) { return h.a < dur; }).map(function (h) { return { p: h, hl: 1, t: '⭐ ' + E(h.n) + ' ' + fmt(h.a).slice(0, -2) + ' • ' + Math.round(h.d) + ' วิ' }; }).concat(pops.map(function (p, i) { return { p: p, t: (i ? '👥 นิยม' : '🔥 นิยมสุด') + ' ' + fmt(p.a).slice(0, -2) + ' • ' + Math.round(p.d) + ' วิ • ' + p.n + ' คน' }; }));
        if (tip && !pops.some(function (p) { return Math.abs(p.a - tip.a) <= 3; })) list.push({ p: tip, t: '✨ แนะนำ ' + fmt(tip.a).slice(0, -2) + ' • 30 วิ' });
        box.hidden = !list.length; box.innerHTML = list.map(function (c) { return '<button type="button"' + (c.hl ? ' class="hl"' : '') + ' data-pop="' + r1(c.p.a) + ':' + r1(c.p.d) + '">' + c.t + '</button>'; }).join('');
      }
      popular(x).then(function (r) { pops = r; chips(); }).catch(function () {});
      var clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
      function setView(from, span) { span = clamp(span, Math.min(6, dur), dur); v0 = clamp(from, 0, dur - span); v1 = v0 + span; }
      function zoomBy(k, centre) { var span = v1 - v0; if (centre === undefined) centre = (a >= v0 && a <= v1 && b >= v0 && b <= v1) ? (a + b) / 2 : (v0 + v1) / 2; var ns = clamp(span * k, Math.min(6, dur), dur); setView(centre - (centre - v0) / span * ns, ns); draw(); }
      function reveal(t) { if (t < v0 || t > v1) setView(t - (v1 - v0) / 2, v1 - v0); }
      function setDur(d) { if (!d || !isFinite(d) || dur) return; dur = r1(d); b = Math.min(dur, 30); setView(0, Math.min(dur, 60)); if (x.at) { a = r1(clamp(x.at.a, 0, dur - 1)); b = r1(Math.min(dur, a + x.at.d)); setView(a - (b - a) * .25, (b - a) * 1.6); } draw(); setTimeout(chips, 0); }
      au.addEventListener('loadedmetadata', function () { setDur(au.duration); });
      if (window.rwPlayer && window.rwPlayer.analyze) window.rwPlayer.analyze(x).then(function (r) { if (r) { peaks = r.peaks; fine = r.fine || null; setDur(r.dur); tip = hook(fine, dur); chips(); draw(); } }).catch(function () {});
      var X = function (t, w) { return (t - v0) / (v1 - v0 || 1) * w; };
      var amp = function (t0, t1) {
        if (fine) { var i = Math.max(0, Math.floor(t0 * 20)), j = Math.min(fine.length, Math.max(i + 1, Math.ceil(t1 * 20))), m = 0; for (; i < j; i++) m = Math.max(m, fine[i]); return m; }
        if (peaks && dur) return peaks[Math.min(peaks.length - 1, Math.floor((t0 + t1) / 2 / dur * peaks.length))];
        return .3 + .2 * Math.abs(Math.sin(t0 * 3));
      };
      function size(c) { var k = Math.min(2, window.devicePixelRatio || 1), W = Math.round(c.clientWidth * k), H = Math.round(c.clientHeight * k); if (W && (c.width !== W || c.height !== H)) { c.width = W; c.height = H; } return k; }
      function draw() {
        if (!el.isConnected) return;
        var k = size(cv), W = cv.width, H = cv.height, g = cv.getContext('2d'); g.clearRect(0, 0, W, H);
        var ga = g.createLinearGradient(0, 0, W, 0); ga.addColorStop(0, '#22d3ee'); ga.addColorStop(.5, '#a78bfa'); ga.addColorStop(1, '#f472b6');
        var xa = X(a, W), xb = X(b, W), sw = 4 * k, span = v1 - v0 || 1;
        g.fillStyle = 'rgba(139,92,246,.2)'; g.fillRect(xa, 0, xb - xa, H);
        g.fillStyle = 'rgba(167,139,250,.85)'; g.fillRect(xa, 0, xb - xa, 16 * k);
        if (xb - xa > 90 * k) { g.fillStyle = '#fff'; g.font = '800 ' + 10 * k + 'px sans-serif'; g.textAlign = 'center'; g.fillText('⇆ ย้ายทั้งท่อน', clamp((xa + xb) / 2, 50 * k, W - 50 * k), 11.5 * k); }
        /* แท่งคลื่นผูกกับเวลา จึงเลื่อนตามนิ้วได้ลื่น */
        var dt = span / (W / sw), i0 = Math.floor(v0 / dt);
        for (var i = i0; i * dt < v1; i++) {
          var t = i * dt, h = Math.max(2 * k, amp(t, t + dt) * (H - 30 * k)), px = X(t, W);
          g.fillStyle = t >= a && t <= b ? ga : 'rgba(255,255,255,.22)'; g.fillRect(px + k, 16 * k + (H - 16 * k - h) / 2, sw - 1.6 * k, h);
        }
        /* เส้นวินาที */
        var step = span > 90 ? 30 : span > 40 ? 10 : span > 15 ? 5 : 1; g.fillStyle = 'rgba(255,255,255,.45)'; g.font = 9 * k + 'px sans-serif'; g.textAlign = 'center';
        for (var tt = Math.ceil(v0 / step) * step; tt <= v1; tt += step) { g.fillRect(X(tt, W), H - 6 * k, k, 6 * k); g.fillText(Math.floor(tt / 60) + ':' + ('0' + Math.floor(tt % 60)).slice(-2), X(tt, W), H - 8 * k); }
        [[xa, '#22d3ee', 'IN'], [xb, '#f472b6', 'OUT']].forEach(function (m) {
          g.fillStyle = m[1]; g.fillRect(m[0] - 1.5 * k, 0, 3 * k, H);
          var cx = clamp(m[0], 17 * k, W - 17 * k); g.beginPath(); g.arc(cx, H / 2 + 8 * k, 15 * k, 0, 7); g.fill(); g.fillStyle = '#0d0b18'; g.font = '900 ' + 9 * k + 'px sans-serif'; g.textAlign = 'center'; g.fillText(m[2], cx, H / 2 + 11 * k);
        });
        if (!au.paused) { g.fillStyle = '#fff'; g.fillRect(X(au.currentTime, W) - 1.5 * k, 0, 3 * k, H); }
        /* แผนที่ทั้งเพลง */
        var k2 = size(mp), MW = mp.width, MH = mp.height, q = mp.getContext('2d'); q.clearRect(0, 0, MW, MH);
        if (dur) {
          for (var j = 0; j < MW; j += 3 * k2) { var t2 = j / MW * dur, h2 = Math.max(k2, amp(t2, t2 + 3 * k2 / MW * dur) * MH * .85); q.fillStyle = t2 >= a && t2 <= b ? '#c4b5fd' : 'rgba(255,255,255,.2)'; q.fillRect(j, (MH - h2) / 2, 2 * k2, h2); }
          q.strokeStyle = '#fde047'; q.lineWidth = 2 * k2; q.strokeRect(v0 / dur * MW + k2, k2, Math.max(4 * k2, (v1 - v0) / dur * MW - 2 * k2), MH - 2 * k2);
          if (!au.paused) { q.fillStyle = '#fff'; q.fillRect(au.currentTime / dur * MW, 0, 2 * k2, MH); }
        }
        el.querySelector('[data-a0]').textContent = fmt(v0); el.querySelector('[data-a1]').textContent = fmt(v1 || dur); el.querySelector('[data-len]').textContent = dur ? 'ท่อนยาว ' + (b - a).toFixed(1) + ' วิ' : 'กำลังอ่านเพลง…';
        ['a', 'b'].forEach(function (key) { var i = el.querySelector('[data-v="' + key + '"]'); if (document.activeElement !== i) i.value = fmt(key === 'a' ? a : b); });
      }
      function set(key, v) { if (!dur || isNaN(v)) return draw(); if (key === 'a') a = r1(clamp(v, 0, b - 1)); else b = r1(clamp(v, a + 1, dur)); draw(); }
      function label() { var p = el.querySelector('[data-s="play"]'); if (p) p.textContent = au.paused ? '▶ ฟังท่อนนี้' : '■ หยุด'; }
      function loop() { raf = 0; if (au.paused) return draw(); if (au.currentTime >= stopAt) { au.pause(); label(); return draw(); } if (!held && au.currentTime > v1 && au.currentTime < dur) setView(au.currentTime - (v1 - v0) * .1, v1 - v0); draw(); raf = requestAnimationFrame(loop); }
      function halt() { au.pause(); cancelAnimationFrame(raf); raf = 0; label(); }
      function listen(from, to) { cancelAnimationFrame(raf); raf = 0; stopAt = to; try { au.currentTime = clamp(from, 0, dur || from); } catch (e) {} var p = au.play(); var go = function () { label(); if (!raf) loop(); }; if (p && p.then) p.then(go).catch(function () {}); else go(); }
      var fromIn = function () { listen(a, b); }, tail = function () { listen(Math.max(a, b - 4), b); };
      var preview = function (key) { if (key === 'b') tail(); else fromIn(); };
      /* ท่าทาง: หมุด = ตั้งเริ่ม/จบ • แถบบน = ย้ายทั้งท่อน • ที่อื่น = ปัดเลื่อน • 2 นิ้ว = ซูม • แตะ = ฟังจากจุดนั้น */
      var pts = new Map(), held = null, edge = 0;
      var timeAt = function (cx) { var r = cv.getBoundingClientRect(); return v0 + clamp((cx - r.left) / r.width, 0, 1) * (v1 - v0); };
      cv.addEventListener('pointerdown', function (e) {
        if (!dur) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (er) {}
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.size === 2) { var p = Array.from(pts.values()); held = { m: 'z', d: Math.abs(p[0].x - p[1].x) || 1, span: v1 - v0, c: timeAt((p[0].x + p[1].x) / 2), v0: v0 }; return halt(); }
        var r = cv.getBoundingClientRect(), px = e.clientX - r.left, xa = clamp(X(a, r.width), 17, r.width - 17), xb = clamp(X(b, r.width), 17, r.width - 17), da = Math.abs(px - xa), db = Math.abs(px - xb);
        var m = Math.min(da, db) <= 30 ? (da <= db ? 'a' : 'b') : (e.clientY - r.top <= 30 && px > X(a, r.width) && px < X(b, r.width)) ? 'm' : 'p';
        held = { m: m, x: e.clientX, v0: v0, off: timeAt(e.clientX) - (m === 'b' ? b : a), len: b - a, moved: false };
        halt(); draw();
      });
      cv.addEventListener('pointermove', function (e) {
        if (!pts.has(e.pointerId) || !held) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); var r = cv.getBoundingClientRect();
        if (held.m === 'z') { if (pts.size < 2) return; var p = Array.from(pts.values()), ns = clamp(held.span * held.d / (Math.abs(p[0].x - p[1].x) || 1), Math.min(6, dur), dur); setView(held.c - (held.c - held.v0) / held.span * ns, ns); return draw(); }
        if (Math.abs(e.clientX - held.x) > 5) held.moved = true; if (!held.moved) return;
        if (held.m === 'p') { setView(held.v0 - (e.clientX - held.x) / r.width * (v1 - v0), v1 - v0); return draw(); }
        /* ลากหมุดชนขอบ → เลื่อนตามเอง */
        edge = e.clientX < r.left + 24 ? -1 : e.clientX > r.right - 24 ? 1 : 0; if (edge) setView(v0 + edge * (v1 - v0) * .025, v1 - v0);
        var t = timeAt(e.clientX) - held.off;
        if (held.m === 'm') { a = r1(clamp(t, 0, dur - held.len)); b = r1(a + held.len); draw(); } else set(held.m, t);
      });
      var up = function (e) {
        if (!pts.delete(e.pointerId) || !held) return; var h = held; if (h.m === 'z') { if (!pts.size) held = null; return; } held = null;
        if (e.type === 'pointercancel') return draw();
        if (!h.moved) { if (h.m === 'p') listen(timeAt(e.clientX), Math.max(b, timeAt(e.clientX) + 8)); else preview(h.m); return; }
        if (h.m !== 'p') preview(h.m); else draw();
      };
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
      var mapHeld = false;
      var mapGo = function (e) { var r = mp.getBoundingClientRect(); setView(clamp((e.clientX - r.left) / r.width, 0, 1) * dur - (v1 - v0) / 2, v1 - v0); draw(); };
      mp.addEventListener('pointerdown', function (e) { if (!dur) return; e.preventDefault(); mapHeld = true; try { mp.setPointerCapture(e.pointerId); } catch (er) {} mapGo(e); });
      mp.addEventListener('pointermove', function (e) { if (mapHeld) mapGo(e); });
      mp.addEventListener('pointerup', function () { mapHeld = false; }); mp.addEventListener('pointercancel', function () { mapHeld = false; });
      el.addEventListener('change', function (e) { var k = e.target.getAttribute('data-v'); if (k) { set(k, parse(e.target.value)); e.target.value = fmt(k === 'a' ? a : b); reveal(k === 'a' ? a : b); draw(); preview(k); } });
      function end(v) { halt(); au.src = ''; el.remove(); done(v); }
      el.addEventListener('click', function (e) {
        var n = e.target.closest('[data-n]'); if (n) { var p = n.getAttribute('data-n').split(':'); set(p[0], (p[0] === 'a' ? a : b) + Number(p[1])); reveal(p[0] === 'a' ? a : b); return preview(p[0]); }
        var pp = e.target.closest('[data-pop]'); if (pp && dur) { var v = pp.getAttribute('data-pop').split(':'); a = r1(Math.max(0, Math.min(Number(v[0]), dur - 1))); b = r1(Math.min(dur, a + Number(v[1]))); setView(a - (b - a) * .25, (b - a) * 1.6); draw(); return fromIn(); }
        var l = e.target.closest('[data-l]'); if (l && dur) { var len = Number(l.getAttribute('data-l')); if (!len) { a = 0; b = dur; setView(0, dur); } else { len = Math.min(len, dur); a = r1(Math.min(a, dur - len)); b = r1(a + len); setView(a - len * .25, len * 1.6); } draw(); return fromIn(); }
        var s = e.target.closest('[data-s]'); if (e.target === el || (s && s.dataset.s === 'x')) return end(null); if (!s) return;
        if (s.dataset.s === 'zi') return zoomBy(0.5);
        if (s.dataset.s === 'zo') return zoomBy(2);
        if (s.dataset.s === 'tail') return tail();
        if (s.dataset.s === 'play') return au.paused ? fromIn() : (halt(), draw());
        var whole = !dur || (a <= 0.05 && b >= dur - 0.2), url = whole ? x.url : x.url.replace('/video/upload/', '/video/upload/so_' + r1(a) + ',du_' + r1(b - a) + '/');
        if (!whole) remember(x, r1(a), r1(b - a));
        end({ url: url, title: (String(x.title || '') + (x.artist ? ' — ' + x.artist : '')).slice(0, 80), a: r1(whole ? 0 : a), d: r1(whole ? dur : b - a) });
      });
      setTimeout(draw, 50);
    });
  };
  var css = document.createElement('style'); css.id = 'rwTrimCss';
  css.textContent = '#rwTrim{position:fixed;inset:0;z-index:9750;background:rgba(2,6,23,.84);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwTrim{align-items:center}}#rwTrim .sh{width:100%;max-width:480px;max-height:94dvh;overflow-y:auto;padding:14px 14px max(env(safe-area-inset-bottom),18px);border-radius:26px 26px 0 0;background:linear-gradient(175deg,#1e1640,#100d1e)}#rwTrim .hd{display:flex;justify-content:space-between;align-items:center}#rwTrim .nm{display:block;color:#c4b5fd;font-size:12px}' +
    '#rwTrim button{min-height:36px;border-radius:99px;background:rgba(255,255,255,.1);font-size:12px;font-weight:800;padding:0 10px}#rwTrim .len{display:flex;gap:6px;margin-top:10px}#rwTrim .len button{flex:1;padding:0 2px}#rwTrim .len .on{background:#22d3ee;color:#04222b}' +
    '#rwTrim canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}#rwTrim .wf{height:150px;margin-top:6px;cursor:grab;border-radius:12px;background:rgba(0,0,0,.25)}#rwTrim .map{height:36px;margin-top:6px;border-radius:9px;background:rgba(0,0,0,.3);cursor:pointer}#rwTrim .zm{display:flex;align-items:center;justify-content:space-between;margin-top:10px}#rwTrim .zm button{width:44px;font-size:18px}#rwTrim .zm [data-len]{color:#fde68a;font-weight:900;font-size:13px}#rwTrim .ax{display:flex;justify-content:space-between;font-size:11px;color:#94a3b8;font-variant-numeric:tabular-nums}' +
    '#rwTrim .two{display:flex;gap:8px;margin-top:10px}#rwTrim .f{flex:1;min-width:0;padding:8px;border-radius:16px;background:rgba(255,255,255,.06);text-align:center}#rwTrim .f span{font-size:11px;font-weight:900;color:#c4b5fd}#rwTrim .f input{width:100%;text-align:center;margin:4px 0;padding:7px;border-radius:11px;background:#0d0b18;border:1px solid rgba(255,255,255,.15);color:#fff;font-size:18px;font-variant-numeric:tabular-nums}#rwTrim .f div{display:flex;gap:3px}#rwTrim .f button{flex:1;min-height:32px;min-width:0!important;padding:0;font-size:11px}' +
    '#rwTrim .bt2{display:flex;gap:8px;margin-top:12px}#rwTrim .bt2 button{flex:1;min-height:46px;font-size:13.5px}#rwTrim .bt2 .pri{background:linear-gradient(135deg,#8b5cf6,#ec4899)}';
  css.textContent += '#rwTrim .pop button.hl{order:-1;background:linear-gradient(135deg,#fbbf24,#f472b6);color:#1c1203}#rwTrim .pop{display:flex;gap:6px;overflow-x:auto;margin-top:8px;padding-bottom:2px}#rwTrim .pop[hidden]{display:none}#rwTrim .pop button{flex:none;white-space:nowrap;background:linear-gradient(135deg,rgba(251,146,60,.35),rgba(236,72,153,.35));border:1px solid rgba(251,191,36,.45)}';
  document.head.appendChild(css);
})();
