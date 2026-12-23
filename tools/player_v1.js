/* v2.486 (เดิม v2.466) เครื่องเล่นคลังเพลง OFFICIAL: การ์ดเล่นเพลง สเปกตรัม เลือกคุณภาพ • เจ้าของอัปโหลด/แก้ไขได้ — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwMplay) return; window.__rwMplay = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[A-Za-z0-9_,:.\/-]+$/;
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var owner = function () { var C = CU(); return !!(C && C.myRole === 'owner'); };
  /* MP3 สูงสุดจริง 320 kbps • "ต้นฉบับ" = ไฟล์ที่อัปโหลด (WAV/FLAC ไม่ลดคุณภาพ) */
  var Q = [['orig', 'ต้นฉบับ'], ['320', 'สูง'], ['192', 'กลาง'], ['96', 'ต่ำ']];
  /* บิตเรตจริงของไฟล์ต้นฉบับ = ขนาดไฟล์ ÷ ความยาว */
  var kb = {};
  function origKbps(t, dur) {
    var u = srcFor(t, 'orig'); if (!dur || !isFinite(dur)) return; if (kb[u]) return showKbps(u);
    kb[u] = -1; fetch(u, { method: 'HEAD' }).then(function (r) { var n = +r.headers.get('content-length'); if (r.ok && n) { kb[u] = Math.round(n * 8 / dur / 1000); showKbps(u); } }).catch(function () {});
  }
  function showKbps(u) { var b = document.querySelector('#rwMplay .ql [data-q="orig"]'); if (b && cur && srcFor(cur, 'orig') === u && kb[u] > 0) b.textContent = 'ต้นฉบับ ' + kb[u] + ' kbps'; }
  var quality = function () { try { var v = localStorage.getItem('rw_pl_q') || '320'; return v === '128' || v === '64' ? '96' : v; } catch (e) { return '320'; } };
  var lib = [], busy = false, err = '', cur = null, au = null, AC = null, an = null, raf = 0, noCors = false, artist = '', gn = null, swapT = 0, an2 = null, anUrl = '', scrub = null, pauseT = 0, muteWas, dur0 = 0;
  var BANDS = 44, FPS = 30, cache = {};

  function srcFor(t, q) {
    var m = /^(https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/)(?:[^\/]*\/)*?(yuko\/.+?)(\.[a-z0-9]+)?$/.exec(t.url);
    if (!m) return t.url;
    var cut = /\/(so_[\d.]+,du_[\d.]+)\//.exec(t.url), head = m[1] + (cut ? cut[1] + '/' : '');
    return q === 'orig' ? (cut ? t.url : m[1] + m[2]) : head + 'br_' + q + 'k/' + m[2] + '.mp3';
  }
  function el() {
    if (au) return au;
    au = new Audio(); au.__rwLn = 1; if (!noCors) au.crossOrigin = 'anonymous'; au.preload = 'metadata';
    au.addEventListener('timeupdate', time); au.addEventListener('loadedmetadata', time); au.addEventListener('loadedmetadata', function () { if (cur && !/du_/.test(cur.url)) origKbps(cur, au.duration); });
    au.addEventListener('play', sync); au.addEventListener('pause', sync); au.addEventListener('play', function () { boxKick(); }); au.addEventListener('pause', function () { boxKick(); document.querySelectorAll('.rwBox').forEach(function (b) { paintBox(b); }); }); au.addEventListener('ended', function () { if (cur && /du[_]/.test(cur.url)) { try { au.currentTime = 0; } catch (e) {} au.pause(); return; } if ($('rwMplay')) step(1); else sync(); }); /* v2.560 เพลงถัดไปเล่นต่อเองเฉพาะตอนเปิดเครื่องเล่นอยู่ */
    au.addEventListener('error', function () {
      if (!cur) return;
      if (au.src !== cur.url) { au.src = cur.url; au.play().catch(function () {}); note('คุณภาพนี้เล่นไม่ได้ เล่นไฟล์มาตรฐานแทน'); }
    });
    return au;
  }
  /* v2.586 ความดังคงที่ -14 LUFS (มาตรฐานแพลตฟอร์มโซเชียล/สตรีมมิง) วัดจากไฟล์จริงตาม ITU-R BS.1770 ครั้งเดียวแล้วจำไว้ • ไม่แก้ไฟล์ต้นฉบับ กดฟังความดังเดิมได้ทุกเมื่อ */
  var LK = 'rw_lufs_v1', LU = {}, ln = null; try { LU = JSON.parse(localStorage.getItem(LK) || '{}') || {}; } catch (e) {}
  var even = function () { try { return localStorage.getItem('rw_pl_lu') !== '0'; } catch (e) { return true; } };
  function luGain(u) { var x = LU[u] || (window.rwLoud && window.rwLoud.get(u)); if (!even() || !x || !(x[0] > -60)) return 1; var g = Math.pow(10, (-14 - x[0]) / 20), cap = .97 / Math.max(.02, x[1]); return Math.max(.1, Math.min(g, g > 1 ? Math.max(1, cap) : g, 4)); }
  function luSet(sec) { if (!ln || !AC) return; var v = luGain(cur && cur.url), n = AC.currentTime; ln.gain.cancelScheduledValues(n); ln.gain.setValueAtTime(ln.gain.value, n); ln.gain.linearRampToValueAtTime(v, n + (sec || .02)); luDraw(); }
  function luDraw() { var b = document.querySelector('#rwMplay .lu'); if (!b) return; var on = even(), x = cur && LU[cur.url]; b.querySelectorAll('button').forEach(function (z) { var y = (z.dataset.l === '1') === on; z.classList.toggle('on', y); z.setAttribute('aria-pressed', y); }); b.querySelector('small').textContent = !cur ? '' : !x ? 'กำลังวัด' : x[0].toFixed(1) + ' LUFS'; }
  async function loud(buf) {
    var fs = buf.sampleRate, n = buf.length, C = Math.min(2, buf.numberOfChannels), hop = Math.round(fs / 10), nb = Math.floor(n / hop), E = new Float64Array(nb), pk = 0, K = Math.tan(Math.PI * 1681.974450955533 / fs), Q = .7071752369554196, V = Math.pow(10, 3.999843853973347 / 20), Vb = Math.pow(V, .4996667741545416), a0 = 1 + K / Q + K * K;
    var b0 = (V + Vb * K / Q + K * K) / a0, b1 = 2 * (K * K - V) / a0, b2 = (V - Vb * K / Q + K * K) / a0, a1 = 2 * (K * K - 1) / a0, a2 = (1 - K / Q + K * K) / a0, K2 = Math.tan(Math.PI * 38.13547087602444 / fs), Q2 = .5003270373238773, d0 = 1 + K2 / Q2 + K2 * K2, c1 = 2 * (K2 * K2 - 1) / d0, c2 = (1 - K2 / Q2 + K2 * K2) / d0;
    for (var c = 0; c < C; c++) { var d = buf.getChannelData(c), x1 = 0, x2 = 0, y1 = 0, y2 = 0, z1 = 0, z2 = 0, i = 0; for (var b = 0; b < nb; b++) { var s = 0, e = (b + 1) * hop; for (; i < e; i++) { var x = d[i], y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2, z = y - 2 * y1 + y2 - c1 * z1 - c2 * z2; x2 = x1; x1 = x; y2 = y1; y1 = y; z2 = z1; z1 = z; s += z * z; if (x > pk) pk = x; else if (-x > pk) pk = -x; } E[b] += s / hop; if (b % 150 === 149) await new Promise(function (r) { setTimeout(r, 0); }); } }
    if (C === 1) for (b = 0; b < nb; b++) E[b] *= 2; /* โมโนออกสองลำโพง */
    var B = []; for (b = 0; b + 3 < nb; b++) B.push((E[b] + E[b + 1] + E[b + 2] + E[b + 3]) / 4); var L = function (v) { return -.691 + 10 * Math.log10(v + 1e-12); }; function avg(A) { return A.reduce(function (p, q) { return p + q; }, 0) / (A.length || 1); } var G = B.filter(function (v) { return L(v) > -70; }); if (!G.length) return [-99, pk]; var th = L(avg(G)) - 10; G = G.filter(function (v) { return L(v) > th; }); return [Math.round(L(avg(G)) * 10) / 10, Math.round(pk * 1000) / 1000];
  }
  function luKeep(u, v) { LU[u] = v; if (window.rwLoud) window.rwLoud.put(u, v); var K = Object.keys(LU); if (K.length > 400) K.slice(0, 100).forEach(function (k) { delete LU[k]; }); try { localStorage.setItem(LK, JSON.stringify(LU)); } catch (e) {} if (cur && cur.url === u) luSet(.8); }
  function graph() {
    if (an || noCors) return;
    try {
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      AC = AC || new A(); var s = AC.createMediaElementSource(el()); gn = AC.createGain(); an = AC.createAnalyser(); an.fftSize = 128; an.smoothingTimeConstant = 0.78; ln = AC.createGain(); ln.gain.value = luGain(cur && cur.url); s.connect(an); an.connect(gn); gn.connect(ln); ln.connect((window.rwMix ? window.rwMix.bus(AC, 'music') : AC.destination)); el().__mxB = 1; /* เบาเสียงด้วย gain เพราะ iOS ไม่ให้ปรับ volume */
    } catch (e) { an = null; }
  }
  /* v2.561 ลำโพงกลางถูกเปลี่ยน: ตัวเล่นผูกกับลำโพงเก่า ต้องสร้างใหม่แล้วเล่นต่อที่เดิม */
  window.addEventListener('rwaudioreset', function () { if (!an || !au) return; var o = au, on = !o.paused, t = o.currentTime, src = o.src; an = null; gn = null; au = null; o.pause(); if (!src) return; var a = el(); a.src = src; a.addEventListener('loadedmetadata', function () { try { a.currentTime = t; } catch (e) {} }, { once: true }); if (on) { graph(); a.play().catch(function () {}); } sync(); });
  function fade(to, sec) {
    if (gn && AC) { var g = gn.gain, now = AC.currentTime; g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); g.linearRampToValueAtTime(to, now + sec); return; }
    if (au) au.volume = to;
  }
  function fft(re, im) {
    var n = re.length, i, j = 0, k, len;
    for (i = 1; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { var t = re[i]; re[i] = re[j]; re[j] = t; } }
    for (len = 2; len <= n; len <<= 1) { var ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang); for (i = 0; i < n; i += len) { var cr = 1, ci = 0; for (k = 0; k < len / 2; k++) { var a = i + k, b = a + len / 2, xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr; re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi; var nr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nr; } } }
  }
  async function analyze(t) {
    var url = srcFor(t, '64'); if (cache[t.url]) return cache[t.url];
    var Off = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!Off) return null;
    var r = await fetch(url); if (!r.ok) r = await fetch(t.url); if (!r.ok) return null;
    var bytes = await r.arrayBuffer(); if (bytes.byteLength > 25 * 1048576) return null;
    var ctx = new Off(1, 1, 22050);
    var buf = await new Promise(function (ok, no) { var p = ctx.decodeAudioData(bytes, ok, no); if (p && p.then) p.then(ok, no); });
    if (!LU[t.url]) loud(buf).then(function (v) { luKeep(t.url, v); }).catch(function () {});
    var d = buf.getChannelData(0), rate = buf.sampleRate, N = 1024, hop = Math.floor(rate / FPS), frames = Math.max(1, Math.floor(d.length / hop));
    var out = new Uint8Array(frames * BANDS), peaks = new Float32Array(480), re = new Float32Array(N), im = new Float32Array(N), edge = [], i, f, b;
    for (b = 0; b <= BANDS; b++) edge[b] = Math.max(1, Math.round(2 * Math.pow((N / 2 - 1) / 2, b / BANDS)));
    for (f = 0; f < frames; f++) {
      var at = f * hop; for (i = 0; i < N; i++) { re[i] = (d[at + i] || 0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / N)); im[i] = 0; }
      fft(re, im);
      for (b = 0; b < BANDS; b++) { var lo = edge[b], hi = Math.max(lo + 1, edge[b + 1]), m = 0; for (i = lo; i < hi; i++) m = Math.max(m, Math.sqrt(re[i] * re[i] + im[i] * im[i])); var db = 20 * Math.log10(m / (N / 4) + 1e-6); out[f * BANDS + b] = Math.max(0, Math.min(255, (db + 62 + b * 0.35) * 4.6)); }
      if (f % 400 === 399) await new Promise(function (ok) { setTimeout(ok, 0); });
    }
    var step = d.length / peaks.length, mx = 0.001;
    for (i = 0; i < peaks.length; i++) { var s0 = Math.floor(i * step), e0 = Math.floor((i + 1) * step), sum = 0, c = 0; for (f = s0; f < e0; f += 8) { sum += d[f] * d[f]; c++; } peaks[i] = Math.sqrt(sum / (c || 1)); mx = Math.max(mx, peaks[i]); }
    for (i = 0; i < peaks.length; i++) peaks[i] = Math.pow(peaks[i] / mx, 0.8);
    /* รูปคลื่นละเอียด 20 ช่องต่อวินาที สำหรับหน้าตัดท่อน */
    var fs = Math.floor(rate / 20), fine = new Float32Array(Math.ceil(d.length / fs)), fm = 0.001;
    for (i = 0; i < fine.length; i++) { var q = 0, n2 = 0; for (f = i * fs; f < Math.min(d.length, (i + 1) * fs); f += 4) { q += d[f] * d[f]; n2++; } fine[i] = Math.sqrt(q / (n2 || 1)); fm = Math.max(fm, fine[i]); }
    for (i = 0; i < fine.length; i++) fine[i] = Math.pow(fine[i] / fm, 0.9);
    var keys = Object.keys(cache); if (keys.length > 4) delete cache[keys[0]];
    return (cache[t.url] = { frames: out, n: frames, peaks: peaks, fine: fine, dur: buf.duration });
  }
  function prep(t) {
    anUrl = t.url; an2 = cache[t.url] || null; luSet(); if (an2 && LU[t.url]) return;
    analyze(t).then(function (r) { if (anUrl === t.url) { an2 = r; kick(); } }).catch(function () {});
  }
  function kick() { if (!raf && $('rwMplay')) raf = requestAnimationFrame(frame); }
  /* ตอนฟังเพลง ปิดเสียงเอฟเฟกต์ของแอป ให้เหลือแต่เสียงเพลง */
  function quiet(on) { if (on) { if (muteWas === undefined) muteWas = !!window.__rwMute; window.__rwMute = true; } else if (muteWas !== undefined) { window.__rwMute = muteWas; muteWas = undefined; } }
  function pauseSoft() { if (!au || au.paused) return; clearTimeout(pauseT); fade(0, .45); pauseT = setTimeout(function () { au.pause(); pauseT = 0; }, 470); setIc(document.querySelector('#rwMplay .pp'), false); document.querySelectorAll('.rwBox').forEach(function (b) { paintBox(b); }); }
  function resumeSoft() { clearTimeout(pauseT); pauseT = 0; if (AC && AC.state === 'suspended') AC.resume(); if (au.paused) { if (gn) { gn.gain.cancelScheduledValues(AC.currentTime); gn.gain.setValueAtTime(0.001, AC.currentTime); } else au.volume = 0; au.play().catch(function () {}); } fade(1, .6); sync(); }
  var IC = { play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>', pause: '<svg viewBox="0 0 24 24"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>', prev: '<svg viewBox="0 0 24 24"><path d="M6 5h2.4v14H6zM19 5.5v13L9.5 12z"/></svg>', next: '<svg viewBox="0 0 24 24"><path d="M15.6 5H18v14h-2.4zM5 5.5v13l9.5-6.5z"/></svg>' };
  /* v2.555 เขียนไอคอนเฉพาะตอนสถานะเปลี่ยน: เขียนซ้ำทุกเฟรมทำให้ไอคอนใต้เมาส์ถูกเปลี่ยนกลางคลิก กดหยุดไม่ติดและกระพริบ */
  function setIc(b, on) { if (b && b.__on !== !!on) { b.__on = !!on; b.innerHTML = on ? IC.pause : IC.play; } }
  function setTx(n, v) { if (n && n.textContent !== v) n.textContent = v; }
  /* เปลี่ยนแผ่น: แผ่นเก่าหมุนออก แผ่นใหม่กลิ้งเข้า ประกายโน้ตกระจาย */
  function swapFx(dir) {
    var disc = document.querySelector('#rwMplay .disc'), card = document.querySelector('#rwMplay .card');
    if (!disc || !disc.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    disc.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(' + (-90 * dir) + 'px) rotate(' + (-220 * dir) + 'deg) scale(.5)', opacity: 0, offset: .45 }, { transform: 'translateX(' + (90 * dir) + 'px) rotate(' + (220 * dir) + 'deg) scale(.5)', opacity: 0, offset: .46 }, { transform: 'none', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.3,.9,.3,1)' });
    card.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(1.6) saturate(1.5)', offset: .45 }, { filter: 'brightness(1)' }], { duration: 620 });
    var r = disc.getBoundingClientRect();
    ['🎵', '✨', '🎶', '💜', '✨', '🎵', '⭐', '🎶'].forEach(function (ic, i) {
      var p = document.createElement('span'); p.textContent = ic; p.style.cssText = 'position:fixed;z-index:9760;pointer-events:none;font-size:18px;left:' + (r.left + r.width / 2) + 'px;top:' + (r.top + r.height / 2) + 'px';
      document.body.appendChild(p); var a = i / 8 * Math.PI * 2;
      p.animate([{ transform: 'translate(0,0) scale(.4)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * 90 + 'px,' + Math.sin(a) * 70 + 'px) scale(1.2)', opacity: 0 }], { duration: 700, delay: 180, fill: 'both' }).onfinish = function () { p.remove(); };
    });
  }
  function play(t, at) {
    clearTimeout(swapT);
    if (au && !au.paused && cur && cur.url !== t.url && at == null) {
      var l = list(), dir = l.findIndex(function (x) { return x.url === t.url; }) >= l.findIndex(function (x) { return x.url === cur.url; }) ? 1 : -1;
      swapFx(dir); fade(0, .28); swapT = setTimeout(function () { start(t); }, 300); return;
    }
    start(t, at);
  }
  function start(t, at) {
    var a = el(); graph(); if (AC && AC.state === 'suspended') AC.resume();
    var same = cur && cur.url === t.url; cur = t; try { var sid = t.id || (find(t.url) || {}).id; if (sid && window.rwStat) window.rwStat('mu', sid, 'v'); } catch (e) {} var mp = $('rwMplay'); if (mp) { mp.dataset.url = t.url || ''; mp.dataset.title = t.title || ''; } clearTimeout(pauseT); pauseT = 0; prep(t);
    if (!same || at != null) { a.src = srcFor(t, quality()); if (at) a.addEventListener('loadedmetadata', function () { try { a.currentTime = at; } catch (e) {} }, { once: true }); }
    if (gn && AC) { gn.gain.cancelScheduledValues(AC.currentTime); gn.gain.setValueAtTime(same ? 1 : 0.001, AC.currentTime); } else a.volume = 1;
    a.play().catch(function () {}); if (!same) fade(1, /du[_]/.test(t.url) ? .08 : .45); draw();
  }
  function toggle(t) { if (cur && t && cur.url === t.url && au && au.src) { if (!au.paused && !pauseT) pauseSoft(); else resumeSoft(); } else if (t) play(t); }
  function list() { return lib.filter(function (x) { return owner() || (!x.hidden && x.license); }); }
  function step(d) { var l = list(); if (!l.length || !cur) return; var i = l.findIndex(function (x) { return x.url === cur.url; }); play(l[(i + d + l.length) % l.length]); }
  var mm = function (s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  function note(m) { var n = document.querySelector('#rwMplay [data-note]'); if (n) n.textContent = m; }
  var total = function () { return (au && isFinite(au.duration) && au.duration) || (an2 && an2.dur) || 0; };
  function time() {
    var s = $('rwMplay'); if (!s || !au) return; var d = total(), at = scrub != null ? scrub * d : au.currentTime;
    s.querySelector('[data-t]').textContent = mm(at); s.querySelector('[data-d]').textContent = mm(d);
    var w = s.querySelector('.wave'); w.setAttribute('aria-valuenow', d ? Math.round(at / d * 100) : 0);
    var bub = s.querySelector('.bubble'); bub.hidden = scrub == null; if (scrub != null) { bub.textContent = mm(at); bub.style.left = (scrub * 100) + '%'; }
  }
  function sync() {
    var s = $('rwMplay'); var on = !!(au && !au.paused && !pauseT); quiet(on); if (!s) return;
    setIc(s.querySelector('[data-a="pp"]'), on); setIc(s.querySelector('.hpp'), on);
    var disc = s.querySelector('.disc'); if (disc) disc.classList.toggle('spin', on);
    s.querySelector('.card').classList.toggle('live', on);
    s.querySelectorAll('.tr').forEach(function (r) { var me = cur && r.dataset.u === cur.url; r.classList.toggle('on', !!me); r.querySelector('.go').innerHTML = me && on ? IC.pause : IC.play; });
    s.querySelectorAll('.rwHot [data-hot]').forEach(function (r) { var me = !!(cur && r.dataset.hot === cur.url); r.classList.toggle('on', me); r.classList.toggle('pl', me && on); });
    kick();
  }
  var levels = new Float32Array(BANDS);
  function fit(cv) { var r = Math.min(2, window.devicePixelRatio || 1), w = Math.round(cv.clientWidth * r), h = Math.round(cv.clientHeight * r); if (w && (cv.width !== w || cv.height !== h)) { cv.width = w; cv.height = h; } return cv.getContext('2d'); }
  function bar(g, x, y, w, h) { if (g.roundRect) { g.beginPath(); g.roundRect(x, y, w, h, w / 2); g.fill(); } else g.fillRect(x, y, w, h); }
  function frame() {
    raf = 0; var s = $('rwMplay'); if (!s) return; if (s.__off && scrub == null) return; /* การ์ดพ้นจอ: ไม่วาดคลื่น เลื่อนลื่นขึ้น */
    var on = au && !au.paused, d = total(), pos = scrub != null ? scrub : d && au ? au.currentTime / d : 0, i, moving = false;
    /* สเปกตรัม: จากไฟล์จริงตามเวลาที่เล่น (สำรอง: ตัววิเคราะห์สด) */
    var cv = s.querySelector('.spec'), g = fit(cv), W = cv.width, H = cv.height, live = null;
    if (!an2 && an && on) { live = new Uint8Array(an.frequencyBinCount); an.getByteFrequencyData(live); if (!live.some(Boolean)) live = null; }
    var f = an2 && au ? Math.min(an2.n - 1, Math.floor(au.currentTime * FPS)) : 0, t = Date.now() / 170, energy = 0;
    g.clearRect(0, 0, W, H);
    var grad = g.createLinearGradient(0, H, W, 0); grad.addColorStop(0, '#22d3ee'); grad.addColorStop(.5, '#a78bfa'); grad.addColorStop(1, '#f472b6');
    var bw = W / BANDS;
    for (i = 0; i < BANDS; i++) {
      var v = !on ? 0 : an2 ? an2.frames[f * BANDS + i] / 255 : live ? live[Math.floor(i * live.length / BANDS)] / 255 : .18 + .22 * Math.abs(Math.sin(t + i * .5) * Math.cos(t * .6 + i * .17));
      levels[i] = v > levels[i] ? levels[i] + (v - levels[i]) * .65 : levels[i] * .86 + v * .14;
      if (levels[i] > .012) moving = true; energy += levels[i];
      var h = Math.max(bw * .55, levels[i] * levels[i] * .55 * H + levels[i] * .45 * H);
      g.fillStyle = grad; bar(g, i * bw + bw * .18, H * .72 - h * .72, bw * .64, h * .72);
      g.globalAlpha = .28; bar(g, i * bw + bw * .18, H * .74, bw * .64, h * .26); g.globalAlpha = 1;
    }
    var disc = s.querySelector('.art-wrap'); if (disc) disc.style.setProperty('--beat', (on ? Math.min(1, (levels[0] + levels[1] + levels[2] + levels[3]) / 4) : 0).toFixed(3));
    /* รูปคลื่น + ตำแหน่งเพลง (รูดเพื่อกรอ) */
    var wc = s.querySelector('.wave canvas'), q = fit(wc), WW = wc.width, HH = wc.height, n = 80, sw = WW / n;
    q.clearRect(0, 0, WW, HH);
    var g2 = q.createLinearGradient(0, 0, WW, 0); g2.addColorStop(0, '#22d3ee'); g2.addColorStop(1, '#f472b6');
    for (i = 0; i < n; i++) {
      var pk = an2 ? an2.peaks[Math.floor(i / n * an2.peaks.length)] : .28 + .2 * Math.abs(Math.sin(i * .7)), hh = Math.max(sw * .6, pk * HH * .92);
      q.fillStyle = 'rgba(255,255,255,.2)'; bar(q, i * sw + sw * .2, (HH - hh) / 2, sw * .6, hh);
      var fill = Math.max(0, Math.min(1, pos * n - i)); if (fill) { q.save(); q.beginPath(); q.rect(i * sw, 0, sw * .2 + sw * .6 * fill, HH); q.clip(); q.fillStyle = g2; bar(q, i * sw + sw * .2, (HH - hh) / 2, sw * .6, hh); q.restore(); }
    }
    q.fillStyle = '#fff'; bar(q, Math.max(0, Math.min(WW - 5, pos * WW - 2.5)), 0, 5, HH);
    time();
    if (on || moving || scrub != null) raf = requestAnimationFrame(frame);
  }
  var cover = function (x) { return window.rwSongCover ? window.rwSongCover(x) : ''; };
  function draw() {
    var s = $('rwMplay'); if (!s) return; var t = cur, c = t && cover(t);
    s.querySelector('.disc').style.backgroundImage = c ? 'url("' + c + '")' : '';
    s.querySelector('.disc').textContent = c ? '' : '🎵';
    s.querySelector('.bg').style.backgroundImage = c ? 'url("' + c + '")' : '';
    s.querySelector('[data-title]').textContent = t ? t.title : 'แตะเพลงเพื่อเริ่มฟัง'; s.querySelector('[data-nt]').textContent = t ? t.title : 'RealWorld Music';
    var cov = !!(t && COVER.test(t.copyright || ''));
    { var ab = s.querySelector('[data-artist]'), ah = t ? (cov ? 'คัฟเวอร์โดย ' : '') + singers(t.artist).map(function (n) { return '<button type="button" data-go="' + E(n) + '" aria-label="ดูโปรไฟล์ ' + E(n) + '">' + E(n) + ' ›</button>'; }).join(' ') + [t.album, t.year].filter(Boolean).map(function (z) { return ' • ' + E(z); }).join('') : 'คลังเพลง OFFICIAL'; if (ab.__h !== ah) { ab.__h = ah; ab.innerHTML = ah; } }
    note(t && t.copyright && !cov ? t.copyright : ''); var cl = s.querySelector('[data-cred]'); if (cl) { var ch = (window.rwCredHtml && t && window.rwCredHtml(find(t.url) || t)) || ''; if (cl.__h !== ch) { cl.__h = ch; cl.innerHTML = ch; } } luDraw();
    var og = s.querySelector('[data-og]'), key = cov ? t.url : ''; if (og.dataset.u !== key) { og.dataset.u = key; og.innerHTML = cov ? ogHtml(t) : ''; }
    var ly = s.querySelector('[data-ly]'); ly.hidden = !(t && t.lyrics); ly.querySelector('div').textContent = (t && t.lyrics) || '';
    var found = window.rwMuRows(list().filter(function (x) { return !artist || same(x.artist, artist) || !!(window.rwCredHas && window.rwCredHas(x, artist)); }), s.querySelector('[data-k]').value.trim(), draw), rows = found.rows;
    var sh = s.querySelector('.sh'); sh.classList.toggle('art', !!artist);
    s.querySelector('[data-hd]').textContent = artist ? '🎤 ' + artist + ' • ' + rows.length + ' เพลง' : '🎧 RealWorld Music'; if (window.rwArtistPanel) window.rwArtistPanel(s, artist);
    s.querySelector('[data-back]').hidden = !artist;
    if (artist && !(t && same(t.artist, artist))) { var f = rows[0], fc = f && cover(f); s.querySelector('.disc').style.backgroundImage = fc ? 'url("' + fc + '")' : ''; s.querySelector('.disc').textContent = fc ? '' : '🎤'; s.querySelector('[data-title]').textContent = artist; { var az = s.querySelector('[data-artist]'); az.__h = ''; az.textContent = 'ศิลปินในคลัง OFFICIAL'; } }
    var box = s.querySelector('.ls'), html = (found.note ? '<p class="em">' + E(found.note) + '</p>' : '') + (err ? '<p class="em">' + E(err) + '</p>' : rows.length ? rows.map(function (x) {
      var cv = cover(x);
      return '<div class="tr" data-u="' + E(x.url) + '"><button type="button" class="go" data-a="tr">▶</button><span class="cv"' + (cv ? ' style="background-image:url(&quot;' + E(cv) + '&quot;)"' : '') + '>' + (cv ? '' : '🎵') + '</span><span class="n"><b>' + E(x.title) + '</b><small>' + E((COVER.test(x.copyright || '') ? '🎤 คัฟเวอร์ • ' : '') + window.rwSongInfo(x) + (x.hidden ? ' • ซ่อนอยู่' : '') + (x.license ? '' : ' • ⚠️ ยังไม่ระบุสิทธิ์')) + '</small></span>' + (x.id ? '<button type="button" class="mi" data-a="use" title="ใช้ในโพสต์">✍️</button>' : '') + (owner() && x.id && (x.hidden || !x.license) ? '<button type="button" class="pub" data-a="pub" aria-label="เผยแพร่">🚀<u> เผยแพร่</u></button>' : '') + (owner() && x.id ? '<button type="button" class="mi" data-a="ed" title="แก้ไข">✏️</button>' : '') + '</div>';
    }).join('') : busy ? '<p class="em">กำลังโหลด…</p>' : found.note ? '' : '<p class="em">' + (lib.length ? 'ยังไม่มีเพลงที่เผยแพร่' : 'ยังไม่มีเพลงในคลัง') + '<br><button type="button" class="pill" data-a="reload">🔄 โหลดใหม่</button></p>');
    if (box.__h !== html) { var hot = !artist && !s.querySelector('[data-k]').value.trim() && box.querySelector('.rwHot'); box.__h = html; box.innerHTML = html; if (hot) box.insertBefore(hot, box.firstChild); } /* รายการเท่าเดิมไม่วาดซ้ำ แถบยอดนิยมไม่กระพริบ */
    sync(); time();
  }
  async function load() {
    var C = CU(); err = '';
    if (!C) { busy = false; err = 'เข้าสู่ระบบ Cloud เพื่อฟังคลังเพลงค่ะ'; return; }
    busy = true;
    try { lib = (await window.rwMusicDocs(C.db)).map(function (d) { return Object.assign({ id: d.id }, d.data()); }).filter(function (x) { return OK.test(x.url || ''); }); }
    catch (e) { err = 'โหลดคลังเพลงไม่สำเร็จ (รหัส: ' + String((e && (e.code || e.message)) || 'ไม่ทราบ').slice(0, 60) + ')'; }
    busy = false;
  }
  /* สิทธิ์มาช้ากว่าหน้าจอ: รู้บทบาทแล้วเติมปุ่มลงเพลงและแสดงแบบร่างให้เจ้าของ */
  window.addEventListener('yukocloud:role', function () { var s = $('rwMplay'); if (!s) return; if ((owner() || window.rwMusicEditor) && !s.querySelector('[data-a="up"]')) s.querySelector('[data-a="x"]').insertAdjacentHTML('beforebegin', '<button type="button" class="pill pri" data-a="up">➕ ลงเพลง</button>'); load().then(draw); });
  /* เผยแพร่: ให้ผู้ใช้เห็นและใช้ได้ (ต้องระบุสิทธิ์ก่อน) */
  function publish(x) {
    var C = CU(); if (!C || !owner()) return;
    var save = async function (patch, full) {
      try {
        var ref = C.db.collection('musicLib').doc(x.id);
        if (full) { var d = Object.assign({}, x, patch, { by: C.user.uid, ts: Number(x.ts) || Date.now() }); delete d.id; await ref.set(d); } else await ref.update(patch);
        showToast('🚀 เผยแพร่แล้ว ทุกคนเห็นและใช้เพลงนี้ได้', 'success'); await load(); draw();
      } catch (e) { showToast('เผยแพร่ไม่สำเร็จ ตรวจว่าวางกฎ Firestore ชุดล่าสุดแล้ว', 'warn'); }
    };
    if (x.license && (x.license === 'own' || x.copyright || x.link)) return save({ hidden: false }, false);
    var el = document.createElement('div'); el.id = 'rwPub';
    el.innerHTML = '<div class="sh"><b>🚀 เผยแพร่ “' + E(x.title) + '”</b><small>เลือกสิทธิ์ของเพลงก่อน</small><label><input type="radio" name="l" value="own" checked> เพลงของเราเอง</label><label><input type="radio" name="l" value="permission"> ได้รับอนุญาตจากเจ้าของ</label><label><input type="radio" name="l" value="free"> ปลอดค่าลิขสิทธิ์</label><input type="url" maxlength="300" placeholder="ลิงก์หลักฐาน/ที่มา (ถ้าไม่ใช่เพลงของเรา)" value="' + E(x.link) + '"><p></p><div><button type="button" data-p="x">ยกเลิก</button><button type="button" data-p="ok" class="pri">ฉันมีสิทธิ์ • เผยแพร่</button></div></div>';
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-p]'); if (e.target !== el && !b) return; if (!b || b.dataset.p === 'x') return el.remove();
      var lic = el.querySelector('input[name=l]:checked').value, link = el.querySelector('input[type=url]').value.trim();
      if (lic !== 'own' && !/^https:\/\//.test(link)) { el.querySelector('p').textContent = 'ใส่ลิงก์หลักฐานที่ขึ้นต้นด้วย https:// ก่อนค่ะ'; return; }
      el.remove(); save({ hidden: false, license: lic, link: link, artist: x.artist || '' }, true);
    });
    document.body.appendChild(el);
  }
  function close() { clearTimeout(swapT); scrub = null; if (au && !au.paused) { fade(0, .4); setTimeout(function () { if (!$('rwMplay')) { au.pause(); quiet(false); } }, 430); } else quiet(false); cancelAnimationFrame(raf); raf = 0; var s = $('rwMplay'); if (s) s.remove(); }
  /* v2.560 เพลงอยู่กับ "หน้าที่ฟัง": เครื่องเล่นเต็ม • กล่องเพลงที่ยังแสดงอยู่ • หรือโปรไฟล์ศิลปินที่กดไปจากเพลงนั้น • ออกจากที่นั้น = ค่อยๆ เบาแล้วหยุด */
  var carry = null, away = 0;
  function onProfile(id) { var m = $('memberProfileModal'), tp = $('tab-profile'); if (m && !m.classList.contains('hidden')) return activeMemberProfileId === id; return id === state.currentUserId && !!tp && !tp.classList.contains('hidden'); }
  function atHome() {
    if ($('rwMplay')) { carry = null; return true; }
    if (carry) { if (onProfile(carry.id)) { carry.seen = 1; return true; } if (!carry.seen && Date.now() - carry.t < 3000) return true; return false; }
    var m = $('memberProfileModal'), op = m && !m.classList.contains('hidden');
    return [].some.call(document.querySelectorAll('.rwBox,.rwMc[data-mc]'), function (b) { return (b.dataset.u || b.dataset.mc) === cur.url && b.getClientRects().length > 0 && (!op || m.contains(b)); }); /* นับป้ายเพลงด้วย: ฟีดเพิ่งวาดใหม่ กล่องยังไม่ทันสร้าง */
  }
  function leave() { carry = null; if (!au || au.paused || pauseT) return; fade(0, 1.2); pauseT = setTimeout(function () { au.pause(); pauseT = 0; sync(); }, 1250); document.querySelectorAll('.rwBox').forEach(function (b) { paintBox(b); }); nowBar(); }
  setInterval(function () { if (!au || !cur) return; if (au.paused) { if (carry && !atHome()) carry = null; return nowBar(); } if (pauseT || document.hidden) return; if (atHome()) away = 0; else if (++away >= 3) { away = 0; leave(); } nowBar(); }, 350);
  /* แถบเพลงที่กำลังเล่น ระหว่างดูโปรไฟล์ศิลปิน */
  function nowBar() {
    var b = $('rwNowBar'); if (!carry || !cur || $('rwMplay')) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('div'); b.id = 'rwNowBar'; b.setAttribute('role', 'group'); b.setAttribute('aria-label', 'เพลงที่กำลังเล่น'); b.innerHTML = '<i></i><button type="button" class="t" data-n="open"><b></b><small>แตะเพื่อเปิดเครื่องเล่น</small></button><button type="button" class="p" data-n="pp" aria-label="เล่นหรือหยุด"></button><button type="button" class="p" data-n="x" aria-label="ปิดเพลง">✕</button>'; b.addEventListener('click', function (e) { var k = e.target.closest('[data-n]'); if (!k) return; e.stopPropagation(); k = k.dataset.n; if (k === 'pp') { toggle(cur); nowBar(); } else if (k === 'x') leave(); else { carry = null; open(); } }); document.body.appendChild(b); }
    var on = !!(au && !au.paused && !pauseT), c = cover(find(cur.url) || cur); setTx(b.querySelector('b'), cur.title || 'เพลง'); setIc(b.querySelector('[data-n=pp]'), on); if (b.classList.contains('on') !== on) b.classList.toggle('on', on); var i = b.querySelector('i'); if (i.dataset.c !== (c || '')) { i.dataset.c = c || ''; i.style.backgroundImage = c ? 'url("' + c + '")' : ''; }
  }
  /* ปิดหน้าเครื่องเล่นโดยเพลงยังเล่นต่อ (ใช้ตอนกดไปโปรไฟล์ศิลปิน) */
  function closeKeep() { clearTimeout(swapT); scrub = null; cancelAnimationFrame(raf); raf = 0; var s = $('rwMplay'); if (s) s.remove(); }
  function open(url, title, at) {
    if (!$('rwMplay')) {
      var s = document.createElement('div'); s.id = 'rwMplay';
      s.innerHTML = '<div class="sh"><div class="hd"><button type="button" class="pill" data-a="back" data-back hidden>‹</button><button type="button" class="hpp" data-a="hpp" aria-label="เล่นหรือหยุด"></button><b data-hd>🎧 RealWorld Music</b><b data-nt></b><span style="flex:1"></span>' + (owner() ? '<button type="button" class="pill" data-a="man" aria-label="จัดการเพลงทั้งหมด">🗂️</button>' : '') + (owner() || window.rwMusicEditor ? '<button type="button" class="pill pri" data-a="up">➕ ลงเพลง</button>' : '') + '<button type="button" class="pill" data-a="x" aria-label="ปิด">✕</button></div>' +
        '<div class="card"><div class="bg"></div><div class="top"><div class="art-wrap"><div class="disc">🎵</div></div><div class="meta"><b data-title></b><small data-artist></small><small data-cred></small><button type="button" data-a="artist" style="margin-top:4px;padding:3px 10px;border-radius:99px;font-size:11px;font-weight:800;background:rgba(255,255,255,.12);align-self:center">👤 ใครร้อง / เกี่ยวข้อง</button></div></div><canvas class="spec"></canvas>' +
        '<div class="wave" role="slider" tabindex="0" aria-label="กรอเพลง" aria-valuemin="0" aria-valuemax="100"><span class="bubble" hidden></span><canvas></canvas></div><div class="tm"><span data-t>0:00</span><span data-d>0:00</span></div>' +
        '<div class="ctl"><button type="button" data-a="prev" aria-label="เพลงก่อนหน้า">' + IC.prev + '</button><button type="button" data-a="pp" class="pp" aria-label="เล่นหรือหยุด">' + IC.play + '</button><button type="button" data-a="next" aria-label="เพลงถัดไป">' + IC.next + '</button></div>' +
        '<div class="ql">' + Q.map(function (q) { return '<button type="button" data-a="q" data-q="' + q[0] + '"' + (quality() === q[0] ? ' class="on"' : '') + '>' + q[1] + '</button>'; }).join('') + '</div><div class="lu" role="group" aria-label="ความดังเพลง"><button type="button" data-a="lu" data-l="1">🎚️ ดังเท่ากัน -14</button><button type="button" data-a="lu" data-l="0">ต้นฉบับ <small></small></button></div><small data-note class="cr"></small><div data-og></div><details data-ly hidden><summary>📝 เนื้อเพลง</summary><div></div></details><button type="button" class="rep" data-a="rep">⚖️ แจ้งเพลงละเมิดลิขสิทธิ์</button></div>' +
        '<input type="text" data-k placeholder="ค้นหาเพลง ศิลปิน อัลบั้ม"><div class="ls"></div></div>';
      s.addEventListener('input', function (e) { if (e.target.hasAttribute('data-k')) draw(); });
      /* รูดบนคลื่นเสียงหรือสเปกตรัมเพื่อกรอ: แสดงเวลาตามนิ้ว ปล่อยแล้วกระโดดตรงจุด */
      var area = null, x0 = function (e) { var r = area.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); };
      var seek = function (p) { var d = total(); if (au && d) seekSoft(p * d); };
      s.addEventListener('pointerdown', function (e) { var w = e.target.closest('.wave,.spec'); if (!w || !cur) return; e.preventDefault(); area = w; try { w.setPointerCapture(e.pointerId); } catch (er) {} scrub = x0(e); kick(); });
      s.addEventListener('pointermove', function (e) { if (scrub == null || !area) return; scrub = x0(e); kick(); });
      var up = function (e) { if (scrub == null) return; var p = e.type === 'pointerup' ? x0(e) : scrub; scrub = null; area = null; seek(p); kick(); try { navigator.vibrate && navigator.vibrate(8); } catch (er) {} };
      s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
      s.addEventListener('keydown', function (e) { if (!e.target.classList.contains('wave') || !au) return; if (e.key === 'ArrowLeft') au.currentTime = Math.max(0, au.currentTime - 5); else if (e.key === 'ArrowRight') au.currentTime = au.currentTime + 5; kick(); });
      s.addEventListener('click', function (e) {
        if (e.target === s) return close(); var gz = e.target.closest('[data-go]'); if (gz) return goArtist(gz.dataset.go);
        var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a, row = b.closest('.tr'), x = row && lib.concat(cur ? [cur] : []).find(function (m) { return m.url === row.dataset.u; });
        if (a === 'x') close();
        else if (a === 'back') { artist = ''; draw(); }
        else if (a === 'lu') { try { localStorage.setItem('rw_pl_lu', b.dataset.l); } catch (er) {} luSet(.35); luDraw(); }
        else if (a === 'rep') { if (cur && !cur.id) { var hit = find(cur.url); if (hit) cur.id = hit.id; } if (!cur || !cur.id) return note('เพลงนี้ไม่ได้อยู่ในคลัง จึงแจ้งจากตรงนี้ไม่ได้ กด 🚩 ที่โพสต์แทนได้ค่ะ'); if (au) au.pause(); window.openReport({ type: 'song', id: cur.id, uid: '', label: 'เพลง “' + cur.title + '” — ' + (cur.artist || '') }); var d = document.getElementById('repDlg'); if (d) { d.style.zIndex = '9800'; var w = d.querySelector('#repWhy'); [].forEach.call(w.options, function (o) { if (o.text.indexOf('ลิขสิทธิ์') >= 0) o.selected = true; }); } }
        else if (a === 'artist') { if (cur && cur.artist) { artist = cur.artist; s.querySelector('[data-k]').value = ''; draw(); } }
        else if (a === 'man') { if (au) au.pause(); window.rwMusicManage(); var mm2 = document.getElementById('rwMuMan'); if (mm2) mm2.style.zIndex = '9800'; }
        else if (a === 'reload') { busy = true; err = ''; draw(); load().then(draw); }
        else if (a === 'tr') { window.rwMuUse(x, 'p'); if (s.querySelector('[data-k]').value.trim()) window.rwMuUse(x, 's'); toggle(x); }
        else if (a === 'pp' || a === 'hpp') { if (cur) toggle(cur); else if (list()[0]) play(list()[0]); }
        else if (a === 'prev') step(-1); else if (a === 'next') step(1);
        else if (a === 'q') { try { localStorage.setItem('rw_pl_q', b.dataset.q); } catch (er) {} s.querySelectorAll('.ql button').forEach(function (y) { y.classList.toggle('on', y === b); }); if (cur) { var at = au.currentTime, was = !au.paused; play(cur, at); if (!was) au.pause(); } }
        else if (a === 'use' && x && window.rwSetPostMusic) { if (au) au.pause(); window.rwPickSegment(x).then(function (v) { if (!v) return; close(); window.rwSetPostMusic(v); showToast('ใส่เพลงในโพสต์แล้ว', 'success'); }); }
        else if (a === 'pub' && x) publish(x);
        else if (a === 'up' || (a === 'ed' && x)) { if (au) au.pause(); window.rwSongEditor(a === 'up' ? null : x, function () { load().then(draw); }); }
      });
      document.body.appendChild(s);
      if (window.IntersectionObserver) new IntersectionObserver(function (z) { var o = !z[z.length - 1].isIntersecting; s.__off = o; s.querySelector('.sh').classList.toggle('min', o && !!cur); if (!o) kick(); }, { root: s.querySelector('.sh'), rootMargin: '-120px 0px 0px 0px' }).observe(s.querySelector('.card'));
    }
    var pick = function () { if (!url) return; var t = lib.find(function (x) { return x.url === url; }) || { url: url, title: title || 'เพลง' }; if (at > 0) { if (au && !au.paused) au.pause(); start(t, at); } else play(t); };
    busy = !lib.length; draw(); if (url) { cur = null; pick(); }
    load().then(function () { if (url && cur) cur = lib.find(function (x) { return x.url === url; }) || cur; draw(); });
  }
  function same(a, b) { var f = function (v) { return String(v || '').trim().toLowerCase(); }; return !!f(a) && f(a) === f(b); }
  /* v2.555 กดชื่อหรือรูปคนร้อง: เป็นสมาชิก = เปิดโปรไฟล์ • ไม่ใช่ = หน้าเพลงของศิลปิน */
  var SPLIT = /\s*(?:,|\s+feat\.?\s+|\s+ft\.?\s+)\s*/i;
  function singers(s) { return String(s || '').split(SPLIT).map(function (n) { return n.trim(); }).filter(Boolean); }
  async function goArtist(name) {
    var n = String(name || '').trim().replace(/^@/, ''); if (!n) return;
    var hit = function (u) { return u && (same(u.displayName, n) || same(u.username, n)); }, u = (state.users || []).find(hit), C = CU();
    if (!u && C && C.searchPeople) { try { u = ((await C.searchPeople(n)) || []).find(hit) || (state.users || []).find(hit); } catch (e) {} }
    if (!u) return openArtist(n);
    var mp = $('rwMplay'), play1 = au && !au.paused && !pauseT; if (play1) carry = { id: u.id, t: Date.now() }; if (!mp) { openMemberProfile(u.id); return nowBar(); }
    /* v2.586 หน้าต่างเพลงหลบออกจากจอแบบสุ่ม แล้วโปรไฟล์โผล่ขึ้นมา */
    mp.style.background = 'transparent'; mp.style.transition = 'background .3s'; var go = function () { if (play1) carry = { id: u.id, t: Date.now() }; if ($('rwMplay')) { if (play1) closeKeep(); else close(); } openMemberProfile(u.id); nowBar(); }; if (window.rwExit) window.rwExit(mp.querySelector('.sh'), go); else go();
  }
  function openArtist(name) { artist = (window.rwArtistMain && window.rwArtistMain(name)) || name; open(); draw(); }
  window.rwPlayer = { open: function (u, t, at) { artist = ''; open(u, t, at); }, close: close, now: function () { return cur && au ? { url: cur.url, playing: !au.paused && !pauseT, carry: !!carry, at: au.currentTime } : null; }, artist: openArtist, pause: function () { pauseSoft(); }, analyze: function (t) { return analyze(t); }, lufs: function (b) { return loud(b); }, ctl: { au: function () { return au; }, cur: function () { return cur; }, find: function (u) { return find(u); }, play: function (t) { play(t); }, toggle: function () { toggle(cur); }, pause: function () { pauseSoft(); }, seek: function (t) { seekSoft(t); }, total: function () { return total(); }, rate: function (r) { if (au) { au.preservesPitch = true; au.playbackRate = r; } } }, gain: function () { return ln ? ln.gain.value : null; } };

  /* เพลงที่ถูกใช้: แผ่นดิสก์ + ศิลปิน + เครดิตที่มา ตามข้อมูลที่ลงไว้ในคลัง */
  var loadedAt = 0;
  var find = function (url) { return lib.find(function (x) { return x.pid && String(url || '').indexOf(x.pid) >= 0; }); };
  var LIC = { own: 'เพลงของ RealWorld', permission: 'ใช้โดยได้รับอนุญาต', free: 'ปลอดค่าลิขสิทธิ์', cc: 'Creative Commons' };
  /* v2.506 เพลงคัฟเวอร์: บอกว่าใครคัฟเวอร์ ต้นฉบับพับซ่อนไว้จนกว่าจะกดดู */
  var COVER = /^คัฟเวอร์จาก: (.*?) — (.*)$/;
  (function () { var st = document.createElement('style'); st.id = 'rwOgCss'; st.textContent = '.og{margin-top:6px;font-size:12px;color:#e2e8f0}.og summary{cursor:pointer;color:#c4b5fd;font-weight:800;list-style:none;padding:4px 0}.og summary::-webkit-details-marker{display:none}.og>div{padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.08);line-height:1.9}.og button,.og a{display:inline-block;margin-top:4px;padding:5px 12px;border-radius:99px;background:rgba(139,92,246,.45);color:#fff;font-weight:800;text-decoration:none}'; document.head.appendChild(st); })();
  function ogHtml(x) {
    var m = COVER.exec(x.copyright || ''); if (!m) return '';
    var o = list().find(function (y) { return y.url !== x.url && y.title === m[1] && y.artist === m[2] && !COVER.test(y.copyright || ''); });
    var link = /^https:\/\/[^\s"<>]+$/.test(x.link || '') ? x.link : '';
    return '<details class="og"><summary>🔍 ดูเพลงต้นฉบับ</summary><div><b>' + E(m[1]) + '</b> — ' + E(m[2]) + '<br>' + (o ? '<button type="button" data-orig="' + E(o.url) + '" data-ot="' + E(o.title) + '">▶ ฟังต้นฉบับ</button> ' : '') + (link ? '<a href="' + E(link) + '" target="_blank" rel="noopener noreferrer">🔗 เปิดแหล่งต้นฉบับ</a>' : '') + '</div></details>';
  }
  window.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('[data-orig]'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation(); var c = $('btnCloseStoryViewer') || $('svClose'); if (b.closest('#svCredit') && c) c.click(); window.rwPlayer.open(b.dataset.orig, b.dataset.ot);
  }, true);
  function creditHtml(x) {
    var cv = cover(x), link = /^https:\/\/[^\s"<>]+$/.test(x.link || '') ? x.link : '';
    var cov = COVER.test(x.copyright || ''); if (cov) link = '';
    var src = cov ? 'เพลงคัฟเวอร์' : [x.copyright, LIC[x.license]].filter(Boolean).join(' • ') || (link ? '' : 'ยังไม่ได้ระบุที่มา');
    var who = singers(x.artist); return '<span class="d" data-art="' + E(who[0] || '') + '"' + (cv ? ' style="background-image:url(&quot;' + E(cv) + '&quot;)"' : '') + '></span><span class="c"><span class="who">' + (who.length ? who : ['']).map(function (n, i) { return '<button type="button" data-art="' + E(n) + '">' + (i ? '' : '🎤 ' + (cov ? 'คัฟเวอร์โดย ' : '')) + E(n || 'ไม่ระบุศิลปิน') + ' ›</button>'; }).join('') + '</span><small>' + E(src) + (link ? (src ? ' • ' : '') + '<a href="' + E(link) + '" target="_blank" rel="noopener noreferrer">ที่มา</a>' : '') + '</small>' + ogHtml(x) + '</span>';
  }
  /* v2.511 กล่องแผ่นดิสก์ในโพสต์: รูปปก/ศิลปิน คลื่นเสียงกรอได้แม่นยำ เลือกบิตเรต เล่นในโพสต์ได้เลย */
  var boxRaf = 0;
  var BARS = 72;
  function trackOf(box) { var u = box.dataset.u, x = find(u); return x ? Object.assign({}, x, { url: u }) : { url: u, title: box.dataset.title || 'เพลง' }; }
  function isCur(box) { return !!(cur && cur.url === box.dataset.u); }
  /* กรอแบบนุ่ม: เบาเสียงลงแวบเดียว กระโดด แล้วดังกลับ */
  function seekSoft(at) {
    if (!au) return; var go = function () { try { au.currentTime = at; } catch (e) {} };
    if (au.paused || !gn) return go();
    fade(0.001, .06); setTimeout(function () { go(); fade(1, .18); }, 70);
  }
  function boxHtml(c, x) {
    var u = c.getAttribute('data-mc'), title = (x && x.title) || c.textContent.replace(/^[▶❚\s]*🎵\s*/, ''), artist = (x && x.artist) || '', cv = x && cover(x);
    var who = artist && (state.users || []).find(function (p) { return same(p.displayName, artist) && p.avatar; }), pic = cv || (who && who.avatar) || '';
    var credit = x ? creditHtml(x) : '';
    return '<div class="rwBox" data-u="' + E(u) + '" data-title="' + E(title) + '"><div class="bg"' + (pic ? ' style="background-image:url(&quot;' + E(pic) + '&quot;)"' : '') + '></div>' +
      '<div class="row"><div class="vin"' + (artist ? ' data-bx="artist" data-n="' + E(singers(artist)[0]) + '" role="button" tabindex="0" aria-label="ดูโปรไฟล์ ' + E(singers(artist)[0]) + '"' : '') + '><i' + (pic ? ' style="background-image:url(&quot;' + E(pic) + '&quot;)"' : '') + '>' + (pic ? '' : '🎵') + '</i>' + (who && cv ? '<img src="' + E(who.avatar) + '" alt="">' : '') + '</div>' +
      '<div class="mt"><span class="of">✓ OFFICIAL</span><b>' + E(title) + '</b>' + (artist ? '<span class="who">' + singers(artist).map(function (n, i) { return '<button type="button" data-bx="artist" data-n="' + E(n) + '">' + (i ? '' : '🎤 ' + (x && COVER.test(x.copyright || '') ? 'คัฟเวอร์โดย ' : '')) + E(n) + ' ›</button>'; }).join('') + '</span>' : '') + '</div>' +
      '<button type="button" class="pp" data-bx="pp" aria-label="เล่นหรือหยุด">' + IC.play + '</button></div>' +
      '<div class="wv" role="slider" aria-label="กรอเพลง"><canvas></canvas><span class="bb" hidden></span></div><div class="tm"><span data-t>0:00</span><span data-d>--:--</span></div>' +
      '<div class="ft"><div class="ql">' + Q.map(function (q) { return '<button type="button" data-bx="q" data-q="' + q[0] + '">' + q[1] + '</button>'; }).join('') + '</div><button type="button" data-bx="full" aria-label="เปิดเครื่องเล่น">⤢</button></div>' +
      (credit ? '<div class="rwCr">' + credit + '</div>' : '') + '<div class="gx"><button type="button" data-bx="whole">🎧 ฟังเต็มเพลง</button><button type="button" data-bx="lib">📚 คลังเพลง</button></div></div>';
  }
  /* v2.591 คลื่นแก้วไดนามิก: 60 เฟรม/วิ วาดสองเส้นทางครั้งเดียว • แท่งนูนตามนิ้วแบบเลนส์ คลื่นกระเพื่อมตอนปล่อย เต้นตามเสียงจริงตอนเล่น • เวลาเพลงเดินเรียบ (iPhone บอกเวลาทีละ ~0.25 วิ) */
  var lite = function () { return /\brw-(lite|p-low)\b/.test(document.documentElement.className) || matchMedia('(prefers-reduced-motion:reduce)').matches; }, clk = { c: -1, at: 0, v: 0 }, pkU = null;
  function smoothT(now) { var c = au.currentTime; if (c !== clk.c) { var g = clk.v + (now - clk.at) / 1000 * (au.playbackRate || 1); clk.v = Math.abs(g - c) > .45 || clk.c < 0 ? c : g + (c - g) * .25; clk.c = c; clk.at = now; } if (au.paused) return c; return Math.min(clk.v + Math.min(.6, (now - clk.at) / 1000 * (au.playbackRate || 1)), au.duration || 1e9); }
  function geo(box) {
    var cv = box.querySelector('canvas'), w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1), G = box._g; if (!w) return null; if (G && G.w === w && G.h === h && cv.width === Math.round(w * dpr)) return G;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); var g = cv.getContext('2d'), q = g.createLinearGradient(0, 0, w, 0); [[0, '#5fe3d0'], [.35, '#6db0ff'], [.7, '#a899ff'], [1, '#f57fc4']].forEach(function (s) { q.addColorStop(s[0], s[1]); });
    return box._g = { w: w, h: h, dpr: dpr, g: g, grad: q, a: G ? G.a : new Float32Array(BARS), z: 0, x: 0, rp: 0, rx: 0, cv: cv, tx: box.querySelector('[data-t]'), td: box.querySelector('[data-d]'), bb: box.querySelector('.bb'), pp: box.querySelector('.pp') };
  }
  function rbar(g, x, y, w, h) { var r = Math.min(w / 2, h / 2); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
  function paintBox(box, now) {
    var G = geo(box); if (!G) return false; now = now || performance.now(); var lt = lite(), g = G.g, w = G.w, h = G.h, mine = isCur(box), data = cache[box.dataset.u], d = (mine && au && isFinite(au.duration) && au.duration) || (data && data.dur) || 0;
    var drag = box._drag, on = !!(mine && au && !au.paused && !pauseT), t = drag != null ? drag * d : mine && au ? (on ? smoothT(now) : au.currentTime) : 0, k = drag != null ? drag : d ? Math.min(1, t / d) : 0, mid = h / 2, step = w / BARS, bw = Math.max(2, step * .6), f = on && data ? Math.min(data.n - 1, Math.floor(t * FPS)) : -1, busy = false;
    if (pkU && mine && pkU.u === cur.url && drag == null && isFinite(au.duration) && au.duration) { var pk0 = pkU.k; pkU = null; try { au.currentTime = pk0 * au.duration; } catch (e) {} clk.c = -1; } /* ปล่อยก่อนรู้ความยาวเพลง: พอรู้แล้วกระโดดไปจุดที่ปล่อย */
    G.z += ((drag != null ? 1 : 0) - G.z) * (lt ? 1 : .22); if (drag != null) G.x = drag; if (Math.abs(G.z - (drag != null ? 1 : 0)) > .01) busy = true; var age = (now - G.rp) / 1000, rip = !lt && age < 1.1; if (rip) busy = true;
    g.setTransform(G.dpr, 0, 0, G.dpr, 0, 0); g.clearRect(0, 0, w, h); var P = new window.Path2D(), U = new window.Path2D();
    for (var i = 0; i < BARS; i++) {
      var p = (i + .5) / BARS, pk = data ? data.peaks[Math.floor(i / BARS * data.peaks.length)] : .22 + .18 * Math.abs(Math.sin(i * .7) * Math.cos(i * .23)), to = Math.max(.09, pk * .74);
      if (f >= 0) { var near = Math.exp(-Math.pow((p - k) / .13, 2)); to = to * (1 - near * .45) + data.frames[f * BANDS + (i % BANDS)] / 255 * (.16 + near * .62); if (!lt) to += Math.sin(now / 420 + i * .34) * .018; }
      if (G.z > .01) { var q = p - G.x, lens = Math.exp(-q * q / .0052) * G.z; to = to * (1 - .32 * G.z) + lens * .62; }
      if (rip) { var dr = Math.abs(p - G.rx) - age * .95; to += Math.exp(-dr * dr / .0021) * .42 * (1 - age / 1.1); }
      to = Math.min(1, to); var cu = G.a[i] += (to - G.a[i]) * (lt ? 1 : .34); if (Math.abs(to - cu) > .012) busy = true; var bh = Math.max(4, cu * (h - 4)); rbar(p <= k ? P : U, i * step + (step - bw) / 2, mid - bh / 2, bw, bh);
    }
    g.fillStyle = 'rgba(255,255,255,.24)'; g.fill(U); g.fillStyle = G.grad; g.fill(P);
    if (k > 0 || drag != null) { var hx = Math.max(7, Math.min(w - 7, k * w)), R = 6 + G.z * 3.5 + (on && f >= 0 ? data.frames[f * BANDS + 2] / 255 * 2.4 : 0); if (!lt) { var gl = g.createRadialGradient(hx, mid, 0, hx, mid, 30 + G.z * 16); gl.addColorStop(0, 'rgba(255,255,255,.4)'); gl.addColorStop(.4, 'rgba(168,153,255,.24)'); gl.addColorStop(1, 'rgba(168,153,255,0)'); g.fillStyle = gl; g.fillRect(hx - 48, 0, 96, h); } g.fillStyle = 'rgba(255,255,255,.92)'; g.fillRect(hx - 1, 1, 2, h - 2); g.beginPath(); g.arc(hx, mid, R, 0, 6.2832); g.fillStyle = '#fff'; g.fill(); }
    setTx(G.tx, mm(t)); if (d) setTx(G.td, mm(d)); if (G.bb.hidden !== (drag == null)) G.bb.hidden = drag == null; if (drag != null) { setTx(G.bb, mm(t) + '.' + Math.floor((t % 1) * 10)); G.bb.style.transform = 'translateX(' + Math.max(26, Math.min(w - 26, k * w)).toFixed(1) + 'px)'; }
    if (box.classList.contains('on') !== on) box.classList.toggle('on', on); setIc(G.pp, on);
    var qn = quality(); if (box.__q !== qn) { box.__q = qn; box.querySelectorAll('[data-q]').forEach(function (b) { b.classList.toggle('sel', b.dataset.q === qn); }); }
    return busy || on || drag != null;
  }
  var boxAt = 0, live = new Set(); function seen(b) { var r = b.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight; }
  /* วาดเฉพาะกล่องที่กำลังขยับ • กล่องที่อยู่นอกจอเช็กทุก 0.4 วิ ไม่วัดหน้าจอทุกเฟรม */
  function boxLoop(now) {
    if (now - boxAt < (lite() ? 48 : 0)) { boxRaf = requestAnimationFrame(boxLoop); return; } boxAt = now;
    live.forEach(function (b) { if (!b.isConnected) return live.delete(b); if (b._drag == null && now - (b._sn || 0) > 400) { b._sn = now; b._vis = seen(b); } if (b._drag == null && b._vis === false) { if (!isCur(b) || !au || au.paused) live.delete(b); return; } if (!paintBox(b, now)) live.delete(b); }); boxRaf = live.size && !document.hidden ? requestAnimationFrame(boxLoop) : 0;
  }
  function boxKick() { document.querySelectorAll('.rwBox').forEach(function (b) { if (b._drag != null || isCur(b) || b.classList.contains('on')) { b._sn = 0; live.add(b); } }); if (!boxRaf) boxRaf = requestAnimationFrame(boxLoop); }
  function need(box) { var u = box.dataset.u; if (cache[u] || box._an) return; box._an = 1; analyze({ url: u }).then(function () { paintBox(box); }).catch(function () {}); }
  var boxIo = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { need(e.target); paintBox(e.target); boxIo.unobserve(e.target); } }); }, { rootMargin: '80px' }) : null;
  function playBox(box) { var t = trackOf(box); if (isCur(box) && au && au.src) toggle(t); else { if (au && !au.paused) au.pause(); start(t); } need(box); setTimeout(function () { boxKick(); paintBox(box); }, 60); }
  function bindBox(box) {
    var wv = box.querySelector('.wv'), rc = null, at = function (e) { var r = rc || (rc = wv.getBoundingClientRect()); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); };
    wv.addEventListener('pointerdown', function (e) { e.stopPropagation(); e.preventDefault(); need(box); try { wv.setPointerCapture(e.pointerId); } catch (er) {} rc = null; window.__rwHand = Date.now() + 15000; box._drag = at(e); boxKick(); });
    wv.addEventListener('pointermove', function (e) { if (box._drag != null) box._drag = at(e); });
    var up = function (cancel) {
      if (box._drag == null) return; var k = box._drag; box._drag = null; rc = null; window.__rwHand = 0; live.add(box); if (!boxRaf) boxRaf = requestAnimationFrame(boxLoop); if (cancel) return; if (box._g) { box._g.rp = performance.now(); box._g.rx = k; } clk.c = -1;
      var data = cache[box.dataset.u];
      if (isCur(box) && au && isFinite(au.duration)) { seekSoft(k * au.duration); if (au.paused) resumeSoft(); }
      else { if (au && !au.paused) au.pause(); var sec = data ? k * data.dur : 0; pkU = data ? null : { u: box.dataset.u, k: k }; start(trackOf(box), sec || 0.01); }
      setTimeout(function () { boxKick(); paintBox(box); }, 120); try { navigator.vibrate && navigator.vibrate(8); } catch (er) {}
    };
    wv.addEventListener('pointerup', function () { up(false); }); wv.addEventListener('pointercancel', function () { up(true); });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-bx]'); if (!b) return; e.stopPropagation(); var a = b.dataset.bx;
      if (a === 'pp') playBox(box);
      else if (a === 'artist') goArtist(b.dataset.n);
      else if (a === 'full') { artist = ''; open(box.dataset.u, box.dataset.title); }
      else if (a === 'whole') { /* ฟังต่อจากจุดเดียวกันในเพลงเต็ม */
        var u0 = box.dataset.u, fx = find(u0), so = /so[_]([\d.]+)/.exec(u0), pos = isCur(box) && au ? au.currentTime : 0; artist = ''; open((fx && fx.url) || u0.replace(/\/so[_][\d.]+,du[_][\d.]+\//, '/'), box.dataset.title, pos > 0 ? (so ? +so[1] : 0) + pos : 0);
      }
      else if (a === 'lib') { artist = ''; open(); setTimeout(function () { var k = document.querySelector('#rwMplay [data-k]'); if (k) k.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 250); }
      else if (a === 'q') { try { localStorage.setItem('rw_pl_q', b.dataset.q); } catch (er) {} if (isCur(box) && au) { var pos = au.currentTime, was = !au.paused; au.src = srcFor(cur, b.dataset.q); au.addEventListener('loadedmetadata', function () { try { au.currentTime = pos; } catch (er) {} if (was) au.play().catch(function () {}); }, { once: true }); } paintBox(box); }
    });
    if (boxIo) boxIo.observe(box); else paintBox(box);
    paintBox(box);
  }
  /* v2.560 ฟีดวาดใหม่พอดีตอนนิ้วกดค้างบนปุ่ม → ปุ่มเดิมหายไป เบราว์เซอร์ไม่ส่ง click ให้ จึงสั่งแทนที่กล่องใหม่ตรงจุดเดิม */
  var prs = null;
  document.addEventListener('pointerdown', function (e) { var b = e.target.closest && e.target.closest('.rwBox .pp'); prs = b ? { b: b, u: b.closest('.rwBox').dataset.u, x: e.clientX, y: e.clientY, t: Date.now() } : null; }, true);
  document.addEventListener('pointerup', function (e) { var q = prs; prs = null; if (!q || (q.b.isConnected && e.target.closest && e.target.closest('.pp') === q.b) || Date.now() - q.t > 700 || Math.hypot(e.clientX - q.x, e.clientY - q.y) > 12) return; setTimeout(function () { if (q.b.isConnected) return playBox(q.b.closest('.rwBox')); var L = [].filter.call(document.querySelectorAll('.rwBox'), function (n) { return n.dataset.u === q.u && n.getClientRects().length; }), n = L.sort(function (m, z) { return Math.abs(m.getBoundingClientRect().top - q.y) - Math.abs(z.getBoundingClientRect().top - q.y); })[0]; if (n) playBox(n); }, 30); }, true);
  function decorate() {
    var chips = document.querySelectorAll('.rwMc[data-mc]'), tag = $('svMusic');
    if (!chips.length && !tag) return;
    if (!lib.length) { if (CU() && Date.now() - loadedAt > 60000) { loadedAt = Date.now(); load(); } return; }
    chips.forEach(function (c) {
      var nx = c.nextElementSibling, x = find(c.getAttribute('data-mc'));
      if ((c.closest('article[data-pid]') && !c.classList.contains('note')) || c.classList.contains('rwMcBox')) {
        if (nx && nx.classList.contains('rwBox')) { c.style.display = 'none'; if (!nx.classList.contains('on')) paintBox(nx); return; }
        if (!x) return; if (nx && nx.classList.contains('rwCr')) nx.remove();
        var tmp = document.createElement('div'); tmp.innerHTML = boxHtml(c, x); var bx = tmp.firstChild; c.insertAdjacentElement('afterend', bx); c.style.display = 'none'; bindBox(bx); if (isCur(bx)) boxKick(); return;
      }
      if (!x || (nx && nx.classList.contains('rwCr'))) { if (nx && nx.classList.contains('rwCr')) nx.classList.toggle('pl', /❚/.test(c.textContent)); return; }
      var d = document.createElement('div'); d.className = 'rwCr'; d.innerHTML = creditHtml(x); c.insertAdjacentElement('afterend', d);
    });
    var old = $('svCredit');
    if (!tag) { if (old) old.remove(); return; }
    var title = tag.dataset.t || '', y = lib.find(function (m) { return title.indexOf(m.title) === 0; });
    if (!y) { if (old) old.remove(); return; }
    if (old && old.dataset.t === title) return; if (old) old.remove();
    var e = document.createElement('div'); e.id = 'svCredit'; e.className = 'rwCr pl'; e.dataset.t = title; e.innerHTML = creditHtml(y); tag.parentNode.appendChild(e);
  }
  window.rwMcDecorate = decorate;
  /* v2.560 ฟีดวาดใหม่ → ใส่กล่องเพลงกลับก่อนเฟรมถัดไป ไม่ให้กล่องหายแล้วโผล่ (กระพริบ) */
  (function () { if (!('MutationObserver' in window)) return; var q = 0, go = function () { q = 0; try { decorate(); if (au && !au.paused) boxKick(); } catch (e) {} }, mo = new MutationObserver(function (L) { if (!q && L.some(function (m) { return m.addedNodes.length; })) q = requestAnimationFrame(go); }); ['feedPostsList', 'pfTimelinePosts', 'mpPostsList'].forEach(function (id) { var n = $(id); if (n) mo.observe(n, { childList: true }); }); })();
  setInterval(function () { if (!document.hidden) try { decorate(); } catch (er) {} }, 1500);
  window.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.rwCr [data-art]'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation(); var c = $('btnCloseStoryViewer') || $('svClose'); if (b.closest('#svCredit') && c) c.click(); goArtist(b.dataset.art);
  }, true);
  /* ทุกป้ายเพลงในโพสต์/โน้ต เปิดเครื่องเล่นพร้อมสเปกตรัม */
  window.addEventListener('click', function (e) {
    var c = e.target && e.target.closest && e.target.closest('.rwMc[data-mc]'); if (!c) return;
    e.preventDefault(); e.stopImmediatePropagation(); open(c.getAttribute('data-mc'), c.textContent.replace(/^[▶❚\s]*🎵\s*/, ''));
  }, true);

  var bcss = document.createElement('style'); bcss.id = 'rwBoxCss'; bcss.textContent =
    '.rwBox{position:relative;overflow:hidden;margin-top:8px;padding:14px;border-radius:24px;color:#fff;background:linear-gradient(145deg,#251c46,#120f22 60%,#2a1233);border:1px solid rgba(251,191,36,.35);box-shadow:0 14px 34px -14px rgba(124,58,237,.7),inset 0 1px 0 rgba(255,255,255,.1)}.rwBox>*{position:relative;z-index:1}.rwBox>.bg{position:absolute;inset:-30px;z-index:0;background:center/cover;filter:blur(34px) saturate(1.4);opacity:.28}' +
    '.rwBox .row{display:flex;align-items:center;gap:12px}.rwBox .vin{position:relative;flex:none;width:76px;height:76px}.rwBox .vin i{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;font-style:normal;font-size:24px;background:center/cover;border:9px solid #0b0a12;box-shadow:0 0 0 1px rgba(196,181,253,.45),0 8px 20px rgba(0,0,0,.55);background-color:#4c3f7a}.rwBox.on .vin i{animation:rwMplaySpin 5s linear infinite}.rwBox .vin img{position:absolute;right:-4px;bottom:-4px;width:30px;height:30px;border-radius:50%;object-fit:cover;border:2px solid #fbbf24}' +
    '.rwBox .mt{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:2px}.rwBox .of{font-size:9.5px;font-weight:900;letter-spacing:.08em;padding:2px 8px;border-radius:99px;color:#1c1203;background:linear-gradient(90deg,#fde68a,#f59e0b)}.rwBox .mt b{max-width:100%;font-size:15px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.rwBox .who,.rwCr .who{display:flex;flex-wrap:wrap;gap:0 10px;max-width:100%}.rwBox [data-bx="artist"],.rwCr [data-art]{cursor:pointer}.rwBox .who button{padding:5px 0!important}.rwBox .mt button{font-size:12px;font-weight:800;color:#c4b5fd;min-height:0!important;padding:0!important;background:transparent!important;border:0!important}' +
    '#rwNowBar{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));translate:-50% 0;z-index:9380;display:flex;align-items:center;gap:8px;width:min(440px,calc(100vw - 24px));padding:8px 10px;border-radius:99px;color:#fff;background:linear-gradient(120deg,#3b1a5a,#1b1740);border:1.5px solid #f0abfc;box-shadow:0 12px 32px rgba(0,0,0,.6)}html:not(.uiMember) #rwNowBar{bottom:calc(104px + env(safe-area-inset-bottom))}#rwNowBar i{flex:none;width:44px;height:44px;border-radius:50%;background:#4c3f7a center/cover;border:5px solid #0b0a12}#rwNowBar.on i{animation:rwNbR 5s linear infinite}@keyframes rwNbR{to{transform:rotate(360deg)}}#rwNowBar .t{flex:1;min-width:0;min-height:44px;text-align:left;color:#fff}#rwNowBar .t b{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:14px}#rwNowBar .t small{font-size:11.5px;color:#e9d5ff}#rwNowBar .p{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:#fff;background:rgba(255,255,255,.16)}#rwNowBar .p svg{width:24px;height:24px;fill:#fff;pointer-events:none}@media(prefers-reduced-motion:reduce){#rwNowBar.on i{animation:none}}.rwBox .gx{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.rwBox .gx button{flex:1 1 130px;min-height:44px;padding:0 14px;border-radius:99px;font-size:14px;font-weight:800;color:#1c1203;background:linear-gradient(90deg,#fde68a,#f59e0b)}.rwBox .gx button+button{color:#fff;background:rgba(167,139,250,.35);border:1px solid rgba(196,181,253,.6)}.rwBox .who button{text-align:left!important}#rwMplay [data-artist] button{min-height:36px;padding:0 6px;color:#fde68a;font-weight:800;font-size:14px}.rwBox .pp svg{pointer-events:none}.rwBox .pp{flex:none;width:52px!important;height:52px!important;padding:0!important;border-radius:50%!important;background:#fff!important;color:#14101f!important;display:flex;align-items:center;justify-content:center;box-shadow:0 0 20px rgba(167,139,250,.65);border:0!important}.rwBox .pp svg{width:24px;height:24px;fill:currentColor}' +
    '.rwBox .wv{position:relative;height:66px;margin-top:10px;touch-action:pan-y;cursor:pointer}.rwBox .wv canvas{width:100%;height:100%;display:block}.rwBox .bb{position:absolute;left:0;bottom:70px;translate:-50% 0;will-change:transform;padding:2px 9px;border-radius:99px;background:#fff;color:#14101f;font-size:12px;font-weight:900;font-variant-numeric:tabular-nums}.rwBox .bb[hidden]{display:none}' +
    '.rwBox .tm{display:flex;justify-content:space-between;font-size:11px;color:#94a3b8;font-variant-numeric:tabular-nums}.rwBox .ft{display:flex;align-items:center;gap:6px;margin-top:8px}.rwBox .ql{flex:1;display:flex;gap:5px;overflow-x:auto;scrollbar-width:none}.rwBox .ft button{flex:none;height:30px!important;min-height:0!important;padding:0 10px!important;border-radius:99px!important;border:1px solid rgba(255,255,255,.12)!important;background:rgba(255,255,255,.08)!important;color:#e2e8f0!important;font-size:11px!important;font-weight:800}.rwBox .ft button.sel{background:#22d3ee!important;color:#06222a!important;border-color:transparent!important}' +
    '.rwBox .rwCr{margin-top:6px}.rwBox .rwCr .d,.rwBox .rwCr [data-art]{display:none}' +
    /* ปุ่มใต้โพสต์ไม่ตกบรรทัดบนจอเล็ก และทุกปุ่มในแอปมีแรงกดตอบสนองเหมือนกัน */
    '@media(max-width:480px){.rw-act{gap:5px}.rw-act button:not([data-rxwho]):not([data-sharewho]){height:38px;padding:0 9px}.rw-act [data-rxmain]{min-width:66px}}button:not([disabled]):active{filter:brightness(1.18)}button:focus-visible,a:focus-visible{outline:2px solid #38bdf8;outline-offset:2px}';
  document.head.appendChild(bcss);
  var css = document.createElement('style'); css.id = 'rwMplayCss';
  css.textContent = '#rwMplay{position:fixed;inset:0;z-index:9710;background:rgba(2,6,23,.82);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwMplay{align-items:center}}' +
    '#rwMplay .sh{width:100%;max-width:480px;height:94dvh;display:flex;flex-direction:column;gap:10px;padding:12px 12px max(env(safe-area-inset-bottom),12px);border-radius:26px 26px 0 0;background:linear-gradient(175deg,#1d1736,#0b0a14 55%);border:1px solid rgba(167,139,250,.28)}@media(min-width:640px){#rwMplay .sh{border-radius:26px;height:min(90dvh,760px)}}' +
    '#rwMplay .hd{display:flex;align-items:center;gap:8px;font-size:15px}#rwMplay .pill{min-height:36px;padding:0 13px;border-radius:99px;background:rgba(255,255,255,.1);font-size:12px;font-weight:800}#rwMplay .pill.pri{background:linear-gradient(135deg,#8b5cf6,#ec4899)}' +
    '#rwMplay .card{flex:none;padding:12px;border-radius:22px;background:linear-gradient(145deg,rgba(139,92,246,.22),rgba(14,165,233,.12),rgba(236,72,153,.18));border:1px solid rgba(255,255,255,.12);box-shadow:0 10px 34px rgba(124,58,237,.25)}' +
    '#rwMplay details{margin-top:6px;font-size:12px}#rwMplay details div{max-height:22dvh;overflow-y:auto;white-space:pre-wrap;color:#e2e8f0;line-height:1.6;margin-top:4px}' +
    '#rwMplay .sh.art .top{flex-direction:column;text-align:center}#rwMplay .sh.art .disc{width:128px;height:128px;font-size:46px;box-shadow:0 0 34px rgba(167,139,250,.55)}#rwMplay .sh.art .meta{align-items:center;max-width:100%}#rwMplay .sh.art .meta b{font-size:19px}#rwMplay [data-artist]{cursor:pointer}#rwMplay [hidden]{display:none}' +
    '.rwCr{display:flex;align-items:center;gap:8px;margin-top:5px;max-width:100%}.rwCr .d{flex:none;width:30px;height:30px;border-radius:99px;background:repeating-radial-gradient(circle,#171427 0 1.5px,#3b3361 1.5px 3px) center/cover;border:2px solid #a78bfa}.rwCr.pl .d{animation:rwMplaySpin 4s linear infinite}.rwCr .c{min-width:0;display:flex;flex-direction:column;align-items:flex-start}.rwCr button{font-size:12px;font-weight:800;color:#c4b5fd;min-height:0!important;padding:0!important;background:transparent!important;border:0!important}.rwCr small{font-size:10px;color:#94a3b8;line-height:1.35}.rwCr a{color:#7dd3fc;text-decoration:underline}#svCredit{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 108px);z-index:20;text-shadow:0 1px 3px #000}' +
    '#rwMplay .rep{display:block;margin-top:6px;font-size:10.5px;color:#94a3b8;text-decoration:underline;min-height:0!important;padding:0!important;background:transparent!important;border:0!important}' +
    '#rwMplay .top{display:flex;gap:12px;align-items:center}#rwMplay .disc{flex:none;width:68px;height:68px;border-radius:99px;display:flex;align-items:center;justify-content:center;font-size:26px;background:repeating-radial-gradient(circle,#171427 0 2px,#2b2546 2px 4px) center/cover;border:3px solid rgba(196,181,253,.7)}#rwMplay .disc.spin{animation:rwMplaySpin 6s linear infinite}@keyframes rwMplaySpin{to{rotate:360deg}}' +
    '#rwMplay .meta{min-width:0;display:flex;flex-direction:column}#rwMplay .meta b,#rwMplay .meta small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwMplay .meta b{font-size:16px}#rwMplay .meta small{color:#c4b5fd;font-size:12px}' +
    '#rwMplay canvas{width:100%;height:54px;display:block;margin-top:8px}#rwMplay input[type=range]{width:100%;accent-color:#a78bfa;margin-top:4px;-webkit-appearance:auto!important;appearance:auto!important}#rwMplay .tm{display:flex;justify-content:space-between;font-size:10.5px;color:#94a3b8}' +
    '#rwMplay .ctl{display:flex;justify-content:center;align-items:center;gap:22px}#rwMplay .ctl button{width:42px;height:42px;border-radius:99px;font-size:17px}#rwMplay .ctl .pp{width:54px;height:54px;font-size:20px;background:linear-gradient(135deg,#8b5cf6,#ec4899);box-shadow:0 0 22px rgba(236,72,153,.5)}' +
    '#rwMplay .ql{display:flex;gap:5px;overflow-x:auto;margin-top:8px}#rwMplay .ql button{flex:none;padding:5px 10px;border-radius:99px;font-size:10.5px;font-weight:800;background:rgba(255,255,255,.08);color:#cbd5e1}#rwMplay .ql button.on{background:#22d3ee;color:#04222b}#rwMplay .cr{display:block;font-size:10px;color:#94a3b8;margin-top:5px}' +
    '#rwMplay input[type=text]{flex:none;background:#0f0d18;border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:8px 15px;color:#fff}#rwMplay .ls{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain}' +
    '#rwMplay .tr{display:flex;align-items:center;gap:9px;padding:7px;border-radius:15px}#rwMplay .tr.on{background:rgba(139,92,246,.24)}#rwMplay .go{flex:none;width:34px;height:34px;border-radius:99px;background:rgba(255,255,255,.12);font-size:12px}#rwMplay .cv{flex:none;width:40px;height:40px;border-radius:11px;background:#2b2540 center/cover;display:flex;align-items:center;justify-content:center}#rwMplay .n{flex:1;min-width:0}#rwMplay .n b,#rwMplay .n small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwMplay .n b{font-size:13px}#rwMplay .n small{font-size:11px;color:#94a3b8}#rwMplay .mi{flex:none;width:34px;height:34px;border-radius:99px;background:rgba(255,255,255,.08)}#rwMplay .em{text-align:center;color:#94a3b8;font-size:12px;padding:26px 0}';
  css.textContent += '#rwMplay .card{position:relative;overflow:hidden;background:#171230;padding:14px}#rwMplay .card>*{position:relative;z-index:1}#rwMplay .card>.bg{position:absolute;inset:-30px;z-index:0;background:radial-gradient(120% 90% at 15% 0%,#5b21b6 0%,transparent 60%),radial-gradient(100% 80% at 100% 100%,#9d174d 0%,transparent 60%);background-size:cover;filter:blur(26px) saturate(1.5);opacity:.75}' +
    '#rwMplay .art-wrap{flex:none;border-radius:99px;scale:calc(1 + var(--beat,0) * .09);box-shadow:0 0 calc(10px + var(--beat,0) * 34px) rgba(167,139,250,.85)}#rwMplay .disc{width:84px;height:84px;font-size:30px}#rwMplay .meta b{font-size:19px}' +
    '#rwMplay canvas.spec{display:block;width:100%;height:96px;margin-top:10px;touch-action:none;cursor:pointer}#rwMplay .wave{position:relative;height:46px;margin-top:2px;touch-action:none;cursor:pointer}#rwMplay .wave canvas{display:block;width:100%;height:100%;margin:0}#rwMplay .bubble{position:absolute;bottom:calc(100% + 4px);translate:-50% 0;padding:3px 9px;border-radius:99px;background:#fff;color:#1b1530;font-size:12px;font-weight:900;z-index:2;pointer-events:none}#rwMplay .tm{font-size:11.5px;font-variant-numeric:tabular-nums;margin-top:3px}' +
    '#rwMplay .ctl{margin-top:4px;gap:28px}#rwMplay .ctl button{display:flex;align-items:center;justify-content:center;background:transparent!important;border:0!important;transition:scale .15s}#rwMplay .ctl button:active{scale:.88}#rwMplay .ctl svg{width:26px;height:26px;fill:#fff}#rwMplay .ctl .pp{width:64px;height:64px;border-radius:99px;background:#fff!important;box-shadow:0 8px 26px rgba(255,255,255,.28)}#rwMplay .ctl .pp svg{width:30px;height:30px;fill:#1b1530}#rwMplay .go svg{width:16px;height:16px;fill:#fff;vertical-align:middle}';
  /* v2.583 หน้าต่างเพลงเลื่อนชั้นเดียวทั้งแผ่น (เดิมซ้อนสองชั้นเลยสะดุด) • หัวกับช่องค้นหาติดบน • การ์ดเพลงเตี้ยลง อ่านออกบนปกสีสว่าง */
  css.textContent += '#rwMplay .sh{height:auto;max-height:min(88dvh,760px);display:block;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-top:0}#rwMplay .sh::-webkit-scrollbar{display:none}#rwMplay .hd{position:sticky;top:0;z-index:6;margin:0 -12px;padding:16px 12px 8px;background:#1c1635}#rwMplay .hd b{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#rwMplay .hd .pill{flex:none;min-height:40px}#rwMplay .hd .hpp{display:none;flex:none;width:40px;height:40px;border-radius:50%;place-items:center;background:#fff}#rwMplay .hpp svg{width:20px;height:20px;fill:#1b1530}#rwMplay .min .hpp{display:grid}#rwMplay [data-nt]{display:none}#rwMplay .min [data-nt]{display:block;flex:1}#rwMplay .min :is([data-hd],[data-nt]+span){display:none}'
    + '#rwMplay input[data-k]{position:sticky;top:64px;z-index:5;width:100%;box-sizing:border-box;min-height:44px;margin:10px 0 6px;font-size:16px;background:#120f22;box-shadow:0 -5px 0 7px #17112b}#rwMplay .ls{overflow:visible;padding-bottom:6px}#rwMplay .tr{content-visibility:auto;contain-intrinsic-size:auto 56px}#rwMplay :is(.go,.mi){width:40px;height:40px}@media(max-width:480px){#rwMplay .pub{width:40px;height:40px;padding:0;font-size:16px}#rwMplay .pub u{display:none}}#rwMplay .pub u{text-decoration:none}'
    + '#rwMplay .card{padding:12px 14px;box-shadow:none}#rwMplay .card>.bg{opacity:.6;filter:blur(26px) saturate(1.3) brightness(.5)}#rwMplay .disc{width:64px;height:64px;font-size:26px}#rwMplay .meta{flex-direction:row;flex-wrap:wrap;align-items:center;gap:0 8px;flex:1}#rwMplay .meta [data-title]{flex:0 0 100%}#rwMplay .meta small:empty{display:none}#rwMplay .meta>*{max-width:100%}#rwMplay .meta b{font-size:17px}#rwMplay .meta [data-artist] button{padding:0 6px 0 0}#rwMplay .meta [data-a=artist]{align-self:center!important;margin:0!important;min-height:30px}#rwMplay canvas.spec{height:52px;margin-top:6px}#rwMplay .wave{height:36px}#rwMplay .tm{font-size:12.5px;color:#f1f5f9}#rwMplay .ctl{margin-top:-14px}#rwMplay .ctl .pp{width:56px;height:56px}#rwMplay .ql{margin-top:6px;justify-content:center;scrollbar-width:none}#rwMplay .ql button{min-height:32px;padding:0 13px;font-size:12px;color:#f1f5f9;background:rgba(255,255,255,.14)}#rwMplay .lu{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:8px;padding:4px;border-radius:24px;background:rgba(2,6,23,.38)}#rwMplay .lu button{min-height:36px;padding:0 8px;border-radius:99px;font-size:12.5px;font-weight:700;color:#e2e8f0;transition:background .25s}#rwMplay .lu button.on{color:#1b1530;background:linear-gradient(180deg,#fff,#d9e6ff)}#rwMplay .lu small{font-size:11.5px;font-weight:500;opacity:.85}#rwMplay .lu{margin-top:6px!important}#rwMplay .lu button{white-space:nowrap}#rwMplay [data-cred] button{min-height:32px;padding:0 10px;margin:2px 0;border-radius:99px;font-size:13px;font-weight:700;color:#fff;background:rgba(167,139,250,.38);transition:scale .15s}#rwMplay [data-cred] button:active{scale:.93}#rwMplay .meta [data-cred]{white-space:normal;flex-basis:100%;line-height:1.9}#rwMplay .cr{font-size:12px;text-align:center;color:#e2e8f0}#rwMplay .cr:empty{display:none}#rwMplay .rep{margin:4px auto 0;font-size:12px;color:#e2e8f0}#rwMplay .sh.art .disc{width:96px;height:96px}';
  css.textContent += '#rwMplay .tr .go{display:flex;align-items:center;justify-content:center;padding:0;min-width:34px}';
  css.textContent += '#rwMplay .pub{flex:none;padding:0 11px;min-height:34px;border-radius:99px;font-size:11px;font-weight:900;background:linear-gradient(135deg,#10b981,#06b6d4)}#rwPub{position:fixed;inset:0;z-index:9745;background:rgba(2,6,23,.82);display:flex;align-items:center;justify-content:center;padding:16px;color:#fff}#rwPub .sh{width:100%;max-width:360px;padding:16px;border-radius:22px;background:#17122b;border:1px solid rgba(52,211,153,.5)}#rwPub small{display:block;font-size:12px;color:#94a3b8;margin:4px 0 8px}#rwPub label{display:flex;gap:9px;align-items:center;padding:7px 0;font-size:13px}#rwPub input[type=radio]{width:18px;height:18px}#rwPub input[type=url]{width:100%;margin-top:6px;padding:10px 12px;border-radius:12px;background:#0f0c1d;border:1px solid rgba(255,255,255,.15);color:#fff}#rwPub p{font-size:12px;color:#fda4af;margin-top:6px}#rwPub .sh>div{display:flex;gap:8px;margin-top:8px}#rwPub button{flex:1;min-height:42px;border-radius:99px;font-weight:900;font-size:12.5px;background:rgba(255,255,255,.1)}#rwPub .pri{background:linear-gradient(135deg,#10b981,#06b6d4)}';
  document.head.appendChild(css);
})();
