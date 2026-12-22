/* v2.489 เลือกท่อนเพลง: ลากบนคลื่นเสียง ตั้งจุดเริ่ม/จบละเอียด 0.1 วิ ซูมได้ ฟังตัวอย่างได้ — ฝังใน index.html หลัง music_v1 */
(function () {
  if (window.__rwTrim) return; window.__rwTrim = 1;
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var r1 = function (v) { return Math.round(v * 10) / 10; };
  var fmt = function (v) { v = Math.max(0, r1(v)); var m = Math.floor(v / 60), s = (v - m * 60).toFixed(1); return m + ':' + (s < 10 ? '0' : '') + s; };
  var parse = function (t) { t = String(t).trim().replace(',', '.'); var m = /^(\d+):(\d+(\.\d+)?)$/.exec(t); if (m) return Number(m[1]) * 60 + Number(m[2]); return /^\d+(\.\d+)?$/.test(t) ? Number(t) : NaN; };
  window.rwPickSegment = function (x) {
    return new Promise(function (done) {
      var old = document.getElementById('rwTrim'); if (old) old.remove();
      if (window.rwPlayer && window.rwPlayer.pause) window.rwPlayer.pause();
      var el = document.createElement('div'); el.id = 'rwTrim';
      var field = function (k, label) { return '<div class="f"><span>' + label + '</span><input type="text" inputmode="decimal" data-v="' + k + '" aria-label="' + label + '"><div>' + [[-1, '−1'], [-0.1, '−.1'], [0.1, '+.1'], [1, '+1']].map(function (n) { return '<button type="button" data-n="' + k + ':' + n[0] + '">' + n[1] + '</button>'; }).join('') + '</div></div>'; };
      el.innerHTML = '<div class="sh"><div class="hd"><b>✂️ เลือกท่อนเพลง</b><button type="button" data-s="x" aria-label="ปิด">✕</button></div><small class="nm">' + E(x.title) + '</small><div class="len">' + [[15, '15 วิ'], [30, '30 วิ'], [60, '60 วิ'], [0, 'ทั้งเพลง']].map(function (l) { return '<button type="button" data-l="' + l[0] + '">' + l[1] + '</button>'; }).join('') + '<button type="button" data-s="zoom">🔍 ซูม</button></div>' +
        '<canvas></canvas><div class="ax"><span data-a0></span><span data-len></span><span data-a1></span></div><div class="two">' + field('a', 'เริ่ม (IN)') + field('b', 'จบ (OUT)') + '</div><div class="bt2"><button type="button" data-s="play">▶ ฟังท่อนนี้</button><button type="button" data-s="ok" class="pri">ใช้ท่อนนี้</button></div></div>';
      document.body.appendChild(el);
      var cv = el.querySelector('canvas'), dur = 0, a = 0, b = 30, v0 = 0, v1 = 0, peaks = null, drag = null, raf = 0, zoom = false, au = new Audio(x.url);
      au.preload = 'auto';
      function setDur(d) { if (!d || !isFinite(d) || dur) return; dur = r1(d); v1 = dur; b = Math.min(dur, 30); draw(); }
      au.addEventListener('loadedmetadata', function () { setDur(au.duration); });
      if (window.rwPlayer && window.rwPlayer.analyze) window.rwPlayer.analyze(x).then(function (r) { if (r) { peaks = r.peaks; setDur(r.dur); draw(); } }).catch(function () {});
      var X = function (t, w) { return (t - v0) / (v1 - v0 || 1) * w; };
      function draw() {
        if (!el.isConnected) return;
        var k = Math.min(2, window.devicePixelRatio || 1), W = Math.round(cv.clientWidth * k), H = Math.round(cv.clientHeight * k); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        var g = cv.getContext('2d'); g.clearRect(0, 0, W, H);
        var n = 90, sw = W / n, ga = g.createLinearGradient(0, 0, W, 0); ga.addColorStop(0, '#22d3ee'); ga.addColorStop(.5, '#a78bfa'); ga.addColorStop(1, '#f472b6');
        var xa = X(a, W), xb = X(b, W);
        g.fillStyle = 'rgba(139,92,246,.18)'; g.fillRect(xa, 0, xb - xa, H);
        for (var i = 0; i < n; i++) {
          var t = v0 + (i + .5) / n * (v1 - v0), pk = peaks && dur ? peaks[Math.min(peaks.length - 1, Math.floor(t / dur * peaks.length))] : .3 + .2 * Math.abs(Math.sin(i * .8));
          var h = Math.max(sw * .6, pk * H * .82); g.fillStyle = t >= a && t <= b ? ga : 'rgba(255,255,255,.22)'; g.fillRect(i * sw + sw * .22, (H - h) / 2, sw * .56, h);
        }
        [[xa, '#22d3ee'], [xb, '#f472b6']].forEach(function (m) { g.fillStyle = m[1]; g.fillRect(m[0] - 2 * k, 0, 4 * k, H); g.beginPath(); g.arc(m[0], H - 9 * k, 9 * k, 0, 7); g.fill(); g.beginPath(); g.arc(m[0], 9 * k, 9 * k, 0, 7); g.fill(); });
        if (!au.paused) { g.fillStyle = '#fff'; g.fillRect(X(au.currentTime, W) - 1.5 * k, 0, 3 * k, H); }
        el.querySelector('[data-a0]').textContent = fmt(v0); el.querySelector('[data-a1]').textContent = fmt(v1 || dur); el.querySelector('[data-len]').textContent = dur ? 'ยาว ' + (b - a).toFixed(1) + ' วิ' : 'กำลังอ่านเพลง…';
        ['a', 'b'].forEach(function (key) { var i = el.querySelector('[data-v="' + key + '"]'); if (document.activeElement !== i) i.value = fmt(key === 'a' ? a : b); });
      }
      function set(key, v) { if (!dur || isNaN(v)) return draw(); if (key === 'a') a = r1(Math.max(0, Math.min(b - 1, v))); else b = r1(Math.min(dur, Math.max(a + 1, v))); halt(); draw(); }
      function view() { if (!zoom) { v0 = 0; v1 = dur; return; } var span = Math.max(8, Math.min(dur, (b - a) * 1.4)), mid = (a + b) / 2; v0 = Math.max(0, Math.min(dur - span, mid - span / 2)); v1 = v0 + span; }
      function loop() { raf = 0; if (au.paused) return draw(); if (au.currentTime >= b) { au.pause(); el.querySelector('[data-s="play"]').textContent = '▶ ฟังท่อนนี้'; return draw(); } draw(); raf = requestAnimationFrame(loop); }
      function halt() { au.pause(); cancelAnimationFrame(raf); raf = 0; var p = el.querySelector('[data-s="play"]'); if (p) p.textContent = '▶ ฟังท่อนนี้'; }
      function play() { if (!au.paused) return halt(), draw(); try { au.currentTime = a; } catch (e) {} au.play().then(function () { el.querySelector('[data-s="play"]').textContent = '■ หยุด'; loop(); }).catch(function () {}); }
      var at = function (e) { var r = cv.getBoundingClientRect(); return v0 + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (v1 - v0); };
      cv.addEventListener('pointerdown', function (e) {
        if (!dur) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (er) {}
        var t = at(e), near = (v1 - v0) * 0.07, da = Math.abs(t - a), db = Math.abs(t - b);
        drag = Math.min(da, db) <= near ? (da <= db ? 'a' : 'b') : t > a && t < b ? 'm' : t < a ? 'a' : 'b';
        if (drag === 'm') drag = { off: t - a, len: b - a }; else set(drag, t); halt();
      });
      cv.addEventListener('pointermove', function (e) { if (!drag) return; var t = at(e); if (typeof drag === 'string') return set(drag, t); a = r1(Math.max(0, Math.min(dur - drag.len, t - drag.off))); b = r1(a + drag.len); draw(); });
      var up = function () { if (!drag) return; drag = null; if (zoom) view(); draw(); play(); };
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', function () { drag = null; });
      el.addEventListener('change', function (e) { var k = e.target.getAttribute('data-v'); if (k) { set(k, parse(e.target.value)); e.target.value = fmt(k === 'a' ? a : b); view(); draw(); } });
      function end(v) { halt(); au.src = ''; el.remove(); done(v); }
      el.addEventListener('click', function (e) {
        var n = e.target.closest('[data-n]'); if (n) { var p = n.getAttribute('data-n').split(':'); set(p[0], (p[0] === 'a' ? a : b) + Number(p[1])); view(); return draw(); }
        var l = e.target.closest('[data-l]'); if (l && dur) { var len = Number(l.getAttribute('data-l')); if (!len) { a = 0; b = dur; } else { len = Math.min(len, dur); a = r1(Math.min(a, dur - len)); b = r1(a + len); } halt(); view(); return draw(); }
        var s = e.target.closest('[data-s]'); if (e.target === el || (s && s.dataset.s === 'x')) return end(null); if (!s) return;
        if (s.dataset.s === 'zoom') { zoom = !zoom; s.classList.toggle('on', zoom); view(); return draw(); }
        if (s.dataset.s === 'play') return play();
        var whole = !dur || (a <= 0.05 && b >= dur - 0.2), url = whole ? x.url : x.url.replace('/video/upload/', '/video/upload/so_' + r1(a) + ',du_' + r1(b - a) + '/');
        end({ url: url, title: (String(x.title || '') + (x.artist ? ' — ' + x.artist : '')).slice(0, 80) });
      });
      setTimeout(draw, 50);
    });
  };
  var css = document.createElement('style'); css.id = 'rwTrimCss';
  css.textContent = '#rwTrim{position:fixed;inset:0;z-index:9750;background:rgba(2,6,23,.84);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwTrim{align-items:center}}#rwTrim .sh{width:100%;max-width:480px;max-height:94dvh;overflow-y:auto;padding:14px 14px max(env(safe-area-inset-bottom),18px);border-radius:26px 26px 0 0;background:linear-gradient(175deg,#1e1640,#100d1e)}#rwTrim .hd{display:flex;justify-content:space-between;align-items:center}#rwTrim .nm{display:block;color:#c4b5fd;font-size:12px}' +
    '#rwTrim button{min-height:36px;border-radius:99px;background:rgba(255,255,255,.1);font-size:12px;font-weight:800;padding:0 10px}#rwTrim .len{display:flex;gap:6px;margin-top:10px}#rwTrim .len button{flex:1;padding:0 2px}#rwTrim .len .on{background:#22d3ee;color:#04222b}' +
    '#rwTrim canvas{display:block;width:100%;height:112px;margin-top:12px;touch-action:none;cursor:ew-resize}#rwTrim .ax{display:flex;justify-content:space-between;font-size:11px;color:#94a3b8;font-variant-numeric:tabular-nums}#rwTrim .ax [data-len]{color:#fde68a;font-weight:900}' +
    '#rwTrim .two{display:flex;gap:8px;margin-top:10px}#rwTrim .f{flex:1;min-width:0;padding:8px;border-radius:16px;background:rgba(255,255,255,.06);text-align:center}#rwTrim .f span{font-size:11px;font-weight:900;color:#c4b5fd}#rwTrim .f input{width:100%;text-align:center;margin:4px 0;padding:7px;border-radius:11px;background:#0d0b18;border:1px solid rgba(255,255,255,.15);color:#fff;font-size:18px;font-variant-numeric:tabular-nums}#rwTrim .f div{display:flex;gap:3px}#rwTrim .f button{flex:1;min-height:32px;min-width:0!important;padding:0;font-size:11px}' +
    '#rwTrim .bt2{display:flex;gap:8px;margin-top:12px}#rwTrim .bt2 button{flex:1;min-height:46px;font-size:13.5px}#rwTrim .bt2 .pri{background:linear-gradient(135deg,#8b5cf6,#ec4899)}';
  document.head.appendChild(css);
})();
