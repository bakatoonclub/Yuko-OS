/* v2.584 กราฟช่วงที่คนดูมากสุดของคลิป (ทุกที่ที่มีคลิป: ฟีด Reels โปรไฟล์ Story เครื่องเล่นเต็มจอ)
   นับว่าช่วงไหนถูกดู/ย้อนดู แบ่งคลิปเป็น 40 ช่อง รวมที่ Worker op heat (Durable Object ไม่ใช้โควตา Firestore ไม่เก็บว่าใครดู) • ฝังใน index.html ก่อน </body> */
(function () {
  if (window.rwHeat) return;
  var N = 40, TTL = 6 * 36e5, LS = 'rw_heat_v1', mem; try { mem = JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { mem = {}; }
  var save = function () { try { var k = Object.keys(mem); if (k.length > 120) k.sort(function (a, b) { return mem[a].t - mem[b].t; }).slice(0, k.length - 120).forEach(function (x) { delete mem[x]; }); localStorage.setItem(LS, JSON.stringify(mem)); } catch (e) {} };
  var key = function (v) { var m = /res\.cloudinary\.com\/v2kacv7m\/video\/upload\/(?:[^/]*\/)*?(yuko\/[A-Za-z0-9_\/-]+)\.[a-z0-9]+(?:$|[?#])/.exec(v.currentSrc || v.getAttribute('src') || ''); return m && m[1].length < 140 ? m[1] : ''; };
  var wait = {}, off = 0;
  async function post(b) {
    var C = window.YukoCloud, A = window.rwAi; if (!A || !C || !C.ready || !C.user || Date.now() < off) return null;
    try { var t = await C.user.getIdToken(), r = await fetch(A.URL, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(Object.assign({ op: 'heat' }, b)) }); if (!r.ok) { off = Date.now() + (r.status === 429 ? 6e5 : 3e5); return null; } return await r.json(); } catch (e) { off = Date.now() + 6e4; return null; }
  }
  function put(k, j) { if (j && Array.isArray(j.b) && j.b.length === N) { mem[k] = { t: Date.now(), n: j.n || 0, b: j.b }; save(); window.dispatchEvent(new CustomEvent('rwheat', { detail: k })); } }
  function load(k) { if (!k || wait[k] || mem[k] && Date.now() - mem[k].t < TTL) return; wait[k] = 1; post({ k: k }).then(function (j) { delete wait[k]; if (j) put(k, j); }); }
  /* รูปร่างกราฟ: เกลี่ยให้นุ่ม แล้วขยายส่วนต่าง • ทุกช่วงดูเท่ากัน/คนดูยังน้อย = ไม่โชว์ */
  function shape(k) {
    var m = mem[k]; if (!m || m.n < 2) return null; var b = m.b, s = b.map(function (x, i) { return ((b[i - 1] == null ? x : b[i - 1]) + x * 2 + (b[i + 1] == null ? x : b[i + 1])) / 4; }), hi = Math.max.apply(null, s), lo = Math.min.apply(null, s); if (!hi || (hi - lo) / hi < .12) return null;
    var y = s.map(function (x) { return .12 + .88 * (x - lo) / (hi - lo); }), pk = 0, i; for (i = 1; i < N; i++) if (y[i] > y[pk]) pk = i; if (pk < 2) { var q = 2; for (i = 3; i < N - 1; i++) if (y[i] > y[q]) q = i; if (y[q] > .55) pk = q; } /* ต้นคลิปสูงเสมอเพราะทุกคนเริ่มตรงนั้น */
    var P = y.map(function (v, i) { return [(i + .5) / N * 100, 100 - v * 96]; }), d = 'M0 100L0 ' + P[0][1].toFixed(1); P.forEach(function (p, i) { var a = P[i - 1] || [0, p[1]], mx = (a[0] + p[0]) / 2; d += 'C' + mx.toFixed(1) + ' ' + a[1].toFixed(1) + ' ' + mx.toFixed(1) + ' ' + p[1].toFixed(1) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }); return { d: d + 'L100 ' + P[N - 1][1].toFixed(1) + 'L100 100Z', pk: (pk + .5) / N };
  }
  /* span(): ช่วงที่แสดงจริง [เริ่ม, ยาว] เป็นวินาที (Story ที่ตัดคลิป) */
  function attach(v, host, span) {
    var el = document.createElement('div'), at = '', sh = null; el.className = 'rwHt'; el.setAttribute('aria-hidden', 'true'); host.appendChild(el);
    var paint = function () {
      var k = key(v), D = isFinite(v.duration) ? v.duration : 0, s = span && span(), id = k + '|' + ((mem[k] || {}).t || 0) + (s ? s.join() + D : ''); if (id === at) return; at = id; sh = shape(k); el.classList.toggle('on', !!sh); if (!sh) { el.innerHTML = ''; return; }
      var x = 0, w = 100; if (s && D) { x = s[0] / D * 100; w = Math.max(1, s[1] / D * 100); } var px = (sh.pk * 100 - x) / w * 100;
      el.innerHTML = ['a', 'b'].map(function (c) { return '<svg class="' + c + '" viewBox="' + x.toFixed(2) + ' 0 ' + w.toFixed(2) + ' 100" preserveAspectRatio="none"><path d="' + sh.d + '"/></svg>'; }).join('') + (px > 2 && px < 98 ? '<b style="left:' + px.toFixed(1) + '%">🔥</b>' : '');
    };
    var tick = function () { if (!el.isConnected) return; paint(); if (!sh) return; var D = isFinite(v.duration) ? v.duration : 0, s = (span && span()) || [0, D]; el.style.setProperty('--p', s[1] ? (Math.min(1, Math.max(0, (v.currentTime - s[0]) / s[1])) * 100).toFixed(1) + '%' : '0%'); };
    ['timeupdate', 'seeked', 'loadedmetadata'].forEach(function (e) { v.addEventListener(e, tick); }); window.addEventListener('rwheat', function f(e) { if (!el.isConnected) return window.removeEventListener('rwheat', f); if (e.detail === key(v)) tick(); });
    track(v); if (!v.paused) load(key(v)); tick(); return { el: el, tick: tick, near: function (t) { var D = v.duration; return !!(sh && D && Math.abs(t / D - sh.pk) < .035); } };
  }
  /* นับช่วงที่ดูจริง (ดูซ้ำสูงสุด 3 รอบต่อช่องต่อครั้ง กันวนเล่นอัตโนมัติดันยอด) */
  var ALL = new Set();
  function track(v) {
    if (v.__rwHk) return; v.__rwHk = 1; var S = null, qt = 0;
    var fresh = function (k) { return { k: k, b: new Array(N).fill(0), sent: new Array(N).fill(0), f: 1, last: v.currentTime }; };
    var flush = function () { clearTimeout(qt); if (!S) return; var o = S.b.map(function (x, i) { return Math.max(0, Math.min(30, Math.round(x * 10)) - S.sent[i]); }), sum = o.reduce(function (a, x) { return a + x; }, 0); if (sum < 8) return; o.forEach(function (x, i) { S.sent[i] += x; }); var k = S.k, f = S.f; S.f = 0; post({ k: k, b: o, f: f }).then(function (j) { if (j) put(k, j); }); };
    v.addEventListener('timeupdate', function () { var k = key(v), d = v.duration, t = v.currentTime; if (!k || !isFinite(d) || d < 3) return; if (!S || S.k !== k) { if (S) flush(); S = fresh(k); } var dt = t - S.last; S.last = t; if (v.paused || v.seeking || dt <= 0 || dt > 1.6 * Math.max(1, v.playbackRate)) return; var i = Math.min(N - 1, Math.floor(t / d * N)); S.b[i] = Math.min(3, S.b[i] + dt / (d / N)); var j = Math.min(N - 1, Math.floor((t - dt) / d * N)); for (var q = j + 1; q < i; q++) S.b[q] = Math.min(3, S.b[q] + 1); });
    v.addEventListener('play', function () { load(key(v)); clearTimeout(qt); }); v.addEventListener('pause', function () { clearTimeout(qt); qt = setTimeout(flush, 4000); }); v.addEventListener('ended', flush); v.__rwHf = flush; ALL.add(v);
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) ALL.forEach(function (v) { if (v.isConnected) v.__rwHf(); else ALL.delete(v); }); });
  var c = document.createElement('style'); c.id = 'rwHeatCss';
  c.textContent = '.rwHt{position:absolute;left:0;right:0;bottom:calc(100% - 10px);height:24px;pointer-events:none;opacity:0;transform:scaleY(.2);transform-origin:bottom;transition:opacity .35s,transform .45s cubic-bezier(.2,1.4,.4,1)}.rwHt.on{opacity:1;transform:none}.rwHt svg{position:absolute;inset:0;width:100%;height:100%;display:block}.rwHt .a{fill:rgba(255,255,255,.34)}.rwHt .b{fill:#f472b6;clip-path:inset(0 calc(100% - var(--p,0%)) 0 0)}.rwHt b{position:absolute;bottom:calc(100% - 3px);translate:-50% 0;font-size:13px;line-height:1;filter:drop-shadow(0 1px 3px #000)}.drag>.rwHt{height:38px}'
    + '#svProgressBars>.rwHt{left:0;right:0;bottom:14px;height:18px;margin:0}#svProgressBars:has(>.rwHt.on){margin-top:16px}#rwVp .skw{position:relative;flex:1;display:flex;align-items:center;min-width:0}#rwVp .skw .rwHt{bottom:calc(50% + 4px);height:30px}#rwVp .row:has(.rwHt.on){padding-top:26px}#rwVp .rwHt .b{fill:var(--vc)}@media(prefers-reduced-motion:reduce){.rwHt{transition:none}}';
  document.head.appendChild(c);
  /* Story: กราฟเหนือแถบเวลา */
  setInterval(function () {
    if (document.hidden) return; var b = document.getElementById('svProgressBars'), m = document.getElementById('storyViewerModal'); if (!b || !m || m.classList.contains('hidden')) return; var v = document.querySelector('#svBody video'), o = b.querySelector('.rwHt'); if (o && o.__v === v && o.__s === (v.currentSrc || v.src)) return; if (o) o.remove(); if (!v || !v.duration) return;
    var id = viewingStoryId, h = attach(v, b, function () { var s = (state.stories || []).find(function (x) { return x.id === id; }), t = (s && s.media && s.media.trim) || {}, D = isFinite(v.duration) ? v.duration : 0, a = Number(t.start) || 0, e = Math.min(Number(t.end) || D, D, a + 60); return [a, Math.max(.5, e - a)]; }); h.el.__v = v; h.el.__s = v.currentSrc || v.src;
  }, 500);
  window.rwHeat = { attach: attach, track: track, key: key, put: put, shape: shape, load: load, flush: function (v) { if (v.__rwHf) v.__rwHf(); } };
})();
