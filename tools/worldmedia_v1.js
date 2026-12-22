/* v2.451 แชตโลก: ส่งรูป/ไฟล์เสียง/อัดเสียง (สเปกตรัม กรอได้ นับเวลา) + การ์ดลิงก์รูป/วิดีโอ/เว็บทั่วไป
   ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwWcm) return; window.__rwWcm = 1;
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/(image|video)\/upload\/[A-Za-z0-9_,:.\/-]+$/;
  var fmt = function (s) { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); };
  var N = 40, MAXS = 60;
  /* v2.576 เสียงใส: เดิมอัด 32 kbps แล้วบีบซ้ำอีกสองรอบ • ปิดโหมดตัดเสียงสะท้อน (iPhone/Android จะสลับไมค์เป็นคุณภาพโทรศัพท์) • ใช้ทุกจุดที่อัดเสียง: rwMicHQ + rwRecHQ(stream) */
  window.rwMicHQ = { echoCancellation: false, noiseSuppression: true, autoGainControl: true, channelCount: { ideal: 1 }, sampleRate: { ideal: 48000 } };
  window.rwRecHQ = function (st, bps) { var T = ['audio/webm;codecs=opus', 'audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/ogg;codecs=opus'], t = T.find(function (x) { try { return MediaRecorder.isTypeSupported(x); } catch (e) { return false; } }); try { return new MediaRecorder(st, Object.assign({ audioBitsPerSecond: bps || 128000 }, t ? { mimeType: t } : {})); } catch (e) { return new MediaRecorder(st); } };
  /* v2.576 เสียงใส: เดิมอัด 32 kbps แล้วบีบซ้ำอีกสองรอบ • ปิดโหมดตัดเสียงสะท้อน (iPhone/Android จะสลับไมค์เป็นคุณภาพโทรศัพท์) • ใช้ทุกจุดที่อัดเสียง: rwMicHQ + rwRecHQ(stream) */
  window.rwMicHQ = { echoCancellation: false, noiseSuppression: true, autoGainControl: true, channelCount: { ideal: 1 }, sampleRate: { ideal: 48000 } };
  window.rwRecHQ = function (st, bps) { var T = ['audio/webm;codecs=opus', 'audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/ogg;codecs=opus'], t = T.find(function (x) { try { return MediaRecorder.isTypeSupported(x); } catch (e) { return false; } }); try { return new MediaRecorder(st, Object.assign({ audioBitsPerSecond: bps || 128000 }, t ? { mimeType: t } : {})); } catch (e) { return new MediaRecorder(st); } };

  var css = document.createElement('style'); css.id = 'rwWcmCss'; css.textContent =
    '.wcm-img{display:block;max-width:220px;max-height:240px;border-radius:14px;cursor:zoom-in;margin-top:4px}.wcm-vid{display:block;width:240px;max-width:100%;border-radius:14px;margin-top:4px;background:#000}' +
    /* v2.576 การ์ดเสียงแบบสเปกตรัม: แท่งมนวาดบน canvas ไล่สีตามเวลา เต้นตามเสียงจริง ลากเลื่อนได้ลื่น */
    '.wcm-a{display:flex;align-items:center;gap:11px;width:min(282px,66vw);max-width:100%;padding:3px 2px;color:#fff;user-select:none;-webkit-user-select:none}.wcm-a .pl{flex:none;width:44px;height:44px;min-width:0!important;min-height:0!important;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;background:rgba(255,255,255,.2);transition:scale .15s}.wcm-a .pl:active{scale:.88}.wcm-a .pl svg{width:19px;height:19px;fill:currentColor}.wcm-a.on .pl{background:#fff;color:#7c3aed}.wcm-a .mid{flex:1;min-width:0}' +
    '.wcm-w{position:relative;height:42px;cursor:pointer;touch-action:pan-y}.wcm-w canvas{display:block;width:100%;height:100%}.wcm-w .kn{position:absolute;top:3px;bottom:3px;left:0;width:3px;margin-left:-1.5px;border-radius:9px;background:#fff;opacity:0;transition:opacity .15s;pointer-events:none}.wcm-a.on .kn{opacity:.95}.wcm-w .tp{position:absolute;bottom:calc(100% + 4px);left:0;translate:-50% 0;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:800;color:#111;background:#fff;opacity:0;pointer-events:none;transition:opacity .12s}.wcm-w.dg .tp{opacity:1}' +
    '.wcm-f{display:flex;align-items:center;justify-content:space-between;height:20px;margin-top:1px}.wcm-t{font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;opacity:.92}.wcm-a .sp{min-width:0!important;min-height:0!important;height:20px;padding:0 9px;border-radius:99px;font-size:11.5px;font-weight:800;color:inherit;background:rgba(255,255,255,.17);visibility:hidden}.wcm-a.on .sp{visibility:visible}' +
    '.wcm-link{display:block;margin-top:6px;padding:8px 10px;border-radius:12px;background:rgba(2,6,23,.45);border:1px solid rgba(255,255,255,.14);color:#fff;text-decoration:none;max-width:240px}.wcm-link b{display:block;font-size:12px}.wcm-link small{display:block;font-size:10.5px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#rwWc .ft .wcb{flex:none;width:42px;height:42px;border-radius:99px;background:rgba(255,255,255,.12);color:#fff;font-size:18px}#rwWc .ft input[type=text],#rwWc .ft input:not([type]){min-width:0}' +
    '#wcRec{display:flex;align-items:center;gap:8px;padding:10px 12px;border-top:1px solid rgba(255,255,255,.1)}#wcRec canvas{flex:1;min-width:0;height:36px}#wcRec b{font-size:13px;font-variant-numeric:tabular-nums}#wcRec button{flex:none;width:40px;height:40px;border-radius:99px;background:rgba(255,255,255,.14);color:#fff;font-weight:900}#wcRec .go{background:linear-gradient(135deg,#22d3ee,#a78bfa)}#wcRec .dot{width:10px;height:10px;border-radius:99px;background:#f43f5e;animation:wcBlink 1s infinite}@keyframes wcBlink{50%{opacity:.25}}';
  document.head.appendChild(css);

  /* ---------- แสดงข้อความสื่อ ---------- */
  var IC = { p: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2z"/></svg>', s: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.4" height="14" rx="1.6"/><rect x="13.6" y="5" width="4.4" height="14" rx="1.6"/></svg>' };
  function card(url, dur, peaks) { return '<div class="wcm-a" data-au="' + E(url) + '" data-d="' + (Number(dur) || 0) + '" data-p="' + (/^[0-9]{8,120}$/.test(peaks || '') && /[1-9]/.test(peaks) ? peaks : '') + '"><button type="button" class="pl" aria-label="เล่น">' + IC.p + '</button><div class="mid"><div class="wcm-w" role="slider" aria-label="ตำแหน่งเสียง" tabindex="0"><canvas></canvas><i class="kn"></i><span class="tp"></span></div><div class="wcm-f"><span class="wcm-t">' + fmt(dur) + '</span><button type="button" class="sp" aria-label="ความเร็ว">1x</button></div></div></div>'; }
  window.rwWcBubble = function (m) {
    if (!m || !m.url || !OK.test(m.url)) return '';
    if (m.mtype === 'image') return '<img class="wcm-img" src="' + E(m.url) + '" loading="lazy" alt="รูปภาพ" data-wcimg="' + E(m.url) + '">';
    if (m.mtype === 'audio') return card(m.url, m.dur, m.peaks);
    return '';
  };

  /* ---------- เครื่องเล่นเดียว ---------- */
  var au = new Audio(), cur = ''; au.preload = 'metadata';
  var SPD = [1, 1.5, 2], sp = 0, WF = {}, raf = 0; try { WF = JSON.parse(localStorage.getItem('rw_wf') || '{}') || {}; } catch (e) {}
  var lite = function () { return !!window.rwGfx && window.rwGfx.level() < 2; };
  /* แกะไฟล์จริงครั้งเดียว: รูปคลื่น (56 ค่า) + ระดับเสียงรายเฟรมไว้ให้แท่งเต้น + ความยาว */
  var FR = {}, busyW = {}; async function wave(url, need) {
    if ((WF[url] && !need) || (FR[url] && WF[url]) || busyW[url]) return; busyW[url] = 1;
    try {
      var r = await fetch(url), ab = await r.arrayBuffer(); if (ab.byteLength > 9e6) throw 0; var O = window.OfflineAudioContext || window.webkitOfflineAudioContext, oc = new O(1, 1, 44100), buf = await new Promise(function (ok, no) { var p = oc.decodeAudioData(ab, ok, no); if (p && p.then) p.then(ok, no); }), ch = buf.getChannelData(0), M = 56, v = [], mx = .001, i, j, st = Math.max(1, Math.floor(ch.length / M));
      for (i = 0; i < M; i++) { var q = 0, c = 0; for (j = i * st; j < Math.min(ch.length, (i + 1) * st); j += 31) { q += ch[j] * ch[j]; c++; } q = Math.sqrt(q / Math.max(1, c)); v.push(q); mx = Math.max(mx, q); }
      var fs = Math.floor(buf.sampleRate / 24), fr = new Float32Array(Math.ceil(ch.length / fs)); for (i = 0; i < fr.length; i++) { var a = 0; for (j = i * fs; j < Math.min(ch.length, (i + 1) * fs); j += 23) a = Math.max(a, Math.abs(ch[j])); fr[i] = Math.min(1, a / (mx * 3)); }
      FR[url] = fr; WF[url] = { p: v.map(function (z) { return Math.min(9, Math.round(Math.pow(z / mx, .75) * 9)); }).join(''), d: Math.round(buf.duration * 10) / 10 }; var K = Object.keys(WF); if (K.length > 90) K.slice(0, K.length - 90).forEach(function (z) { delete WF[z]; }); try { localStorage.setItem('rw_wf', JSON.stringify(WF)); } catch (e) {}
    } catch (e) {} busyW[url] = 0; document.querySelectorAll('.wcm-a').forEach(function (el) { if (el.dataset.au === url) paint(el); });
  }
  function durOf(el) { var on = el.dataset.au === cur; return on && isFinite(au.duration) && au.duration ? au.duration : (WF[el.dataset.au] || {}).d || Number(el.dataset.d) || 0; }
  function paint(el) {
    var w = el.querySelector('.wcm-w'), cv = w && w.firstElementChild; if (!cv || !cv.getContext) return; var on = el.dataset.au === cur, d = durOf(el), t = drag && drag.w === w ? drag.k * d : on ? au.currentTime : 0, k = d ? Math.min(1, t / d) : 0, D = Math.min(2, window.devicePixelRatio || 1), W = w.clientWidth, H = w.clientHeight; if (!W) return; if (cv.width !== Math.round(W * D)) { cv.width = Math.round(W * D); cv.height = Math.round(H * D); }
    var g = cv.getContext('2d'), P = el.dataset.p || (WF[el.dataset.au] || {}).p || '', n = Math.max(18, Math.floor(W / 5.4)), bw = W / n, play = on && !au.paused, fr = FR[el.dataset.au], amp = play && fr ? fr[Math.min(fr.length - 1, Math.floor(au.currentTime * 24))] || 0 : 0, now = performance.now() / 1000; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    var gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#67e8f9'); gr.addColorStop(.5, '#f0abfc'); gr.addColorStop(1, '#fde047');
    for (var pass = 0; pass < 2; pass++) { g.save(); g.beginPath(); if (pass) g.rect(0, 0, W * k, H); else g.rect(W * k, 0, W, H); g.clip(); g.fillStyle = pass ? gr : 'rgba(255,255,255,.42)';
      for (var i = 0; i < n; i++) { var v = P ? (+P[Math.floor(i / n * P.length)] || 0) / 9 : .22 + .1 * Math.abs(Math.sin(i * .9)), h = Math.max(3.4, v * H * .82); if (play && !lite()) { var near = Math.exp(-Math.pow((i / n - k) * 7, 2)); h = Math.min(H, h * (1 + amp * .35) + near * amp * H * .5 * (.6 + .4 * Math.sin(now * 11 + i))); } var x = i * bw + bw * .2, bwid = bw * .6, y = (H - h) / 2; g.beginPath(); if (g.roundRect) g.roundRect(x, y, bwid, h, bwid / 2); else g.rect(x, y, bwid, h); g.fill(); } g.restore(); }
    var kn = w.children[1]; kn.style.transform = 'translateX(' + (W * k).toFixed(1) + 'px)'; var tp = w.children[2]; if (drag && drag.w === w) { tp.style.transform = 'translateX(' + Math.max(18, Math.min(W - 18, W * k)).toFixed(1) + 'px)'; tp.textContent = fmt(t); }
    var tx = on && (t > 0 || play) ? fmt(t) + ' / ' + fmt(d) : fmt(d), q = el.querySelector('.wcm-t'); if (q.textContent !== tx) q.textContent = tx; w.setAttribute('aria-valuenow', Math.round(k * 100));
  }
  function loop() { raf = 0; var a = false; document.querySelectorAll('.wcm-a').forEach(function (el) { if (el.dataset.au === cur) { a = true; paint(el); } }); if (a && !au.paused && !document.hidden) raf = requestAnimationFrame(loop); }
  function sync() {
    document.querySelectorAll('.wcm-a').forEach(function (el) { var on = el.dataset.au === cur, st = on && !au.paused ? 's' : 'p'; el.classList.toggle('on', on); var b = el.querySelector('.pl'); if (b.dataset.s !== st) { b.dataset.s = st; b.innerHTML = IC[st]; b.setAttribute('aria-label', st === 's' ? 'หยุดชั่วคราว' : 'เล่น'); } var s2 = el.querySelector('.sp'); if (s2) s2.textContent = SPD[sp] + 'x'; paint(el); }); if (!au.paused && !raf) raf = requestAnimationFrame(loop);
  }
  /* การ์ดที่เพิ่งโผล่: วาด และแกะรูปคลื่นเมื่ออยู่ในจอ (เฉพาะที่ไม่มีมาให้) */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (L) { L.forEach(function (e) { if (!e.isIntersecting) return; io.unobserve(e.target); var el = e.target; paint(el); if (!el.dataset.p && !WF[el.dataset.au] && (Number(el.dataset.d) || 0) <= 180) wave(el.dataset.au); }); }) : null;
  setInterval(function () { if (document.hidden) return; document.querySelectorAll('.wcm-a:not([data-r])').forEach(function (el) { el.dataset.r = '1'; paint(el); if (el.dataset.au === cur) sync(); if (io) io.observe(el); }); }, 250); window.addEventListener('resize', function () { sync(); });
  ['pause', 'play', 'loadedmetadata', 'seeked'].forEach(function (k) { au.addEventListener(k, sync); });
  au.addEventListener('ended', function () { au.currentTime = 0; sync(); });
  au.addEventListener('error', function () { if (cur) { showToast('เล่นเสียงนี้ไม่ได้ ลองใหม่อีกครั้งค่ะ', 'warn'); cur = ''; sync(); } });
  function use(url) { if (cur !== url) { cur = url; au.src = url; au.defaultPlaybackRate = au.playbackRate = SPD[sp]; wave(url, true); } }
  function stop() { au.pause(); cur = ''; au.removeAttribute('src'); sync(); }
  /* ลากเลื่อน: ภาพตามนิ้วทันที ส่วนเสียงขยับไม่เกิน 12 ครั้ง/วินาที จึงลื่นและไม่กระตุก */
  var drag = null; function jump(el, k) { use(el.dataset.au); var go = function () { try { au.currentTime = Math.min(.995, k) * durOf(el); } catch (e) {} }; if (au.readyState > 0) go(); else au.addEventListener('loadedmetadata', go, { once: true }); }
  function kOf(w, x) { var r = w.getBoundingClientRect(); return Math.min(1, Math.max(0, (x - r.left) / r.width)); }
  document.addEventListener('pointerdown', function (e) { var w = e.target.closest && e.target.closest('.wcm-w'); if (!w || e.button > 0) return; e.stopPropagation(); drag = { w: w, el: w.closest('.wcm-a'), k: kOf(w, e.clientX), x: e.clientX, at: 0 }; w.classList.add('dg'); try { w.setPointerCapture(e.pointerId); } catch (x) {} paint(drag.el); }, true);
  document.addEventListener('pointermove', function (e) { if (!drag) return; drag.k = kOf(drag.w, e.clientX); if (!drag.q) { drag.q = 1; requestAnimationFrame(function () { if (!drag) return; drag.q = 0; paint(drag.el); if (drag.el.dataset.au === cur && Date.now() - drag.at > 80) { drag.at = Date.now(); jump(drag.el, drag.k); } }); } });
  var drop = function (e) { if (!drag) return; var d = drag; drag = null; d.w.classList.remove('dg'); if (e.type !== 'pointercancel') jump(d.el, d.k); sync(); }; document.addEventListener('pointerup', drop); document.addEventListener('pointercancel', drop);
  document.addEventListener('keydown', function (e) { var w = e.target.closest && e.target.closest('.wcm-w'); if (!w || ['ArrowLeft', 'ArrowRight'].indexOf(e.key) < 0) return; e.preventDefault(); var el = w.closest('.wcm-a'), d = durOf(el), t = el.dataset.au === cur ? au.currentTime : 0; jump(el, d ? Math.max(0, Math.min(1, (t + (e.key === 'ArrowRight' ? 3 : -3)) / d)) : 0); });
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var im = t.closest('[data-wcimg]'); if (im) { openPhotoLightbox(im.dataset.wcimg); var lb = document.getElementById('photoLightboxModal'); if (lb) lb.style.zIndex = 9800; return; }
    var b = t.closest('.wcm-a button'); if (!b) return; var el = b.closest('.wcm-a');
    if (b.classList.contains('sp')) { sp = (sp + 1) % SPD.length; au.playbackRate = au.defaultPlaybackRate = SPD[sp]; return sync(); }
    use(el.dataset.au); if (au.paused) au.play().catch(function () {}); else au.pause(); sync();
  });

  /* ---------- การ์ดลิงก์ที่ตัวพรีวิวเดิมไม่รองรับ ---------- */
  function links(list) {
    list.querySelectorAll('.wcText, .rw-bub .whitespace-pre-wrap').forEach(function (p) {
      var box = p.parentNode; if (box.getAttribute('data-wcl')) return; box.setAttribute('data-wcl', '1');
      var m = (p.textContent || '').match(/https:\/\/[^\s<>"']+/); if (!m) return; var u = m[0].replace(/[),.!?\]]+$/, ''), url; try { url = new URL(u); } catch (e) { return; }
      if (window.rwLinkPreview && window.rwLinkPreview.site(u) && !p.classList.contains('whitespace-pre-wrap')) return;
      var ours = url.hostname === 'res.cloudinary.com'; /* v2.463 CSP โหลดสื่อจากเว็บอื่นไม่ได้ → ใช้การ์ดลิงก์ */
      var h = ours && /\.(png|jpe?g|webp|gif)$/i.test(url.pathname) ? '<img class="wcm-img" src="' + E(url.href) + '" loading="lazy" referrerpolicy="no-referrer" alt="" data-wcimg="' + E(url.href) + '">' :
        ours && /\.(mp4|webm|mov)$/i.test(url.pathname) ? '<video class="wcm-vid" src="' + E(url.href) + '" controls playsinline preload="metadata"></video>' :
        ours && /\.(mp3|m4a|wav|ogg|aac)$/i.test(url.pathname) ? card(url.href, 0, '') :
        '<a class="wcm-link" href="' + E(url.href) + '" target="_blank" rel="noopener noreferrer"><b>🔗 ' + E(url.hostname.replace(/^www\./, '')) + '</b><small>' + E(url.href) + '</small></a>';
      box.insertAdjacentHTML('beforeend', h);
    });
  }

  /* ---------- ส่ง ---------- */
  async function post(mtype, url, dur, peaks) {
    var C = CU(); var cu = getCurrentUser() || {}; var fn = String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40);
    var d = { src: 'app', from: C.user.uid, fn: fn, text: '', ts: Date.now(), mtype: mtype, url: url }; if (mtype === 'audio') { d.dur = Math.round(dur || 0); d.peaks = peaks || ''; }
    if (!window.rwWcGate(url)) throw { code: 'cool' }; await window.rwWcPut(d);
  }
  var busy = false;
  async function sendBlob(kind, blob, peaks, dur) {
    var C = CU(); if (!C) return showToast('ต้องเข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn'); if (busy) return showToast('รอไฟล์ก่อนหน้าส่งเสร็จก่อนนะคะ', 'info'); busy = true;
    try {
      var uid = C.user.uid, rt = kind === 'image' ? 'image' : 'video';
      showToast('กำลังส่ง…', 'info');
      if (kind === 'audio' && window.rwShrink) blob = await window.rwShrink(blob, 'audio');
      var pid = await cldUploadRaw(blob, rt, 'yuko/chat/' + uid, 'chat,u_' + uid);
      var base = 'https://res.cloudinary.com/' + CLD_CLOUD + '/' + rt + '/upload/';
      await post(kind, kind === 'image' ? base + 'q_auto,f_auto,w_1280,c_limit/' + pid : base + 'f_mp3,br_160k/' + pid + '.mp3', dur, peaks);
    } catch (e) { showToast(e && e.code === 'cool' ? 'ส่งเร็วไปนิด รอไม่กี่วินาทีแล้วส่งใหม่นะ' : 'ส่งไม่สำเร็จ ลองใหม่อีกครั้งค่ะ', 'warn'); }
    busy = false;
  }
  async function analyse(file) {
    try {
      var A = window.AudioContext || window.webkitAudioContext, ac = new A(), buf = await ac.decodeAudioData(await file.arrayBuffer()), ch = buf.getChannelData(0), step = Math.floor(ch.length / N) || 1, v = [];
      for (var i = 0; i < N; i++) { var m = 0; for (var j = i * step; j < Math.min(ch.length, (i + 1) * step); j += 50) m = Math.max(m, Math.abs(ch[j])); v.push(m); }
      var top = Math.max.apply(null, v) || 1; ac.close(); return { dur: buf.duration, peaks: v.map(function (x) { return Math.min(9, Math.round(x / top * 9)); }).join('') };
    } catch (e) { return { dur: 0, peaks: '' }; }
  }
  async function pick(f) {
    if (!f) return;
    if (/^image\//.test(f.type)) { try { var c = await compressImageToMedia(f, 1080, 0.72, 230000); sendBlob('image', await (await fetch(c.dataUrl)).blob()); } catch (e) { showToast('อ่านรูปไม่สำเร็จค่ะ', 'warn'); } return; }
    if (/^audio\//.test(f.type) || /\.(mp3|m4a|wav|ogg|aac|flac|opus)$/i.test(f.name)) { if (f.size > 20 * 1024 * 1024) return showToast('ไฟล์เสียงไม่เกิน 20MB ค่ะ', 'warn'); var a = await analyse(f); sendBlob('audio', f, a.peaks, a.dur); return; }
    showToast('ส่งได้เฉพาะรูปหรือไฟล์เสียงค่ะ', 'warn');
  }

  /* ---------- อัดเสียง ---------- */
  var R = null;
  function endRec(send) {
    if (!R) return; var r = R; R = null; cancelAnimationFrame(r.raf); r.bar.remove(); r.foot.style.display = '';
    r.send = send; try { r.mr.stop(); } catch (e) {}
  }
  async function startRec(foot, done) {
    if (R) return; if (!navigator.mediaDevices || !window.MediaRecorder) return showToast('เครื่องนี้อัดเสียงในเบราว์เซอร์ไม่ได้ค่ะ', 'warn');
    var stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: window.rwMicHQ }); } catch (e) { return showToast('อนุญาตให้ใช้ไมโครโฟนก่อนนะคะ', 'warn'); }
    var A = window.AudioContext || window.webkitAudioContext, ac = new A(), an = ac.createAnalyser(); an.fftSize = 256; ac.createMediaStreamSource(stream).connect(an);
    var mr; mr = window.rwRecHQ(stream); var chunks = [], levels = [], t0 = Date.now();
    var bar = document.createElement('div'); bar.id = 'wcRec'; bar.innerHTML = '<button type="button" data-rec="x" aria-label="ยกเลิก">✕</button><span class="dot"></span><b>0:00</b><canvas width="300" height="72"></canvas><button type="button" class="go" data-rec="ok" aria-label="ส่ง">➤</button>';
    foot.style.display = 'none'; foot.parentNode.appendChild(bar);
    var me = R = { mr: mr, foot: foot, bar: bar, raf: 0, send: false };
    mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
    mr.onstop = function () {
      stream.getTracks().forEach(function (t) { t.stop(); }); try { ac.close(); } catch (e) {}
      var dur = Math.min(MAXS, (Date.now() - t0) / 1000); if (!me.send || dur < 0.6 || !chunks.length) return;
      var top = Math.max.apply(null, levels.concat(1)), v = []; for (var i = 0; i < N; i++) v.push(Math.min(9, Math.round((levels[Math.floor(i * levels.length / N)] || 0) / top * 9)));
      var fin = new Blob(chunks, { type: mr.mimeType || 'audio/mp4' }); fin.__rec = 1; done(fin, v.join(''), dur, mr.mimeType || 'audio/mp4');
    };
    bar.addEventListener('click', function (e) { var b = e.target.closest('[data-rec]'); if (b) endRec(b.dataset.rec === 'ok'); });
    var cv = bar.querySelector('canvas'), g = cv.getContext('2d'), data = new Uint8Array(an.frequencyBinCount), last = 0;
    (function draw() {
      if (R !== me) return; if (!bar.isConnected || !bar.offsetParent) return endRec(false);
      an.getByteFrequencyData(data); var s = (Date.now() - t0) / 1000, sum = 0, n = 32; g.clearRect(0, 0, 300, 72);
      for (var i = 0; i < n; i++) { var val = data[i * 2] / 255; sum += val; var h = Math.max(4, val * 70); g.fillStyle = 'hsl(' + (190 + i * 5) + ',90%,70%)'; g.fillRect(i * (300 / n) + 2, (72 - h) / 2, 300 / n - 4, h); }
      if (Date.now() - last > 100) { last = Date.now(); levels.push(sum / n); }
      bar.querySelector('b').textContent = fmt(s); if (s >= MAXS) return endRec(true);
      me.raf = requestAnimationFrame(draw);
    })();
    mr.start(250);
  }

  /* ---------- แชตกับเพื่อน ---------- */
  window.rwVoiceCard = { list: links, sync: sync, stop: stop };
  window.rwAudio = Object.assign(window.rwAudio || function () { return null; }, { /* v2.547 ต้องคงเป็นฟังก์ชัน: เดิมทับลำโพงกลาง เสียงเอฟเฟกต์เงียบ */
    bubble: function (url, dur, peaks) { return window.rwWcBubble({ url: url, mtype: 'audio', dur: dur, peaks: peaks }); },
    record: startRec, analyse: analyse
  });
  var dm = document.getElementById('privateChatModal'), dml = document.getElementById('dmMessagesList'), pickBtn = document.getElementById('btnPickDmImg');
  if (dm && dml && pickBtn) {
    pickBtn.insertAdjacentHTML('afterend', '<button type="button" id="btnDmMic" class="h-9 w-9 rounded-xl bg-slate-800 hover:bg-slate-700 text-base flex items-center justify-center shrink-0" title="อัดเสียง" aria-label="อัดเสียง">🎤</button>');
    document.getElementById('btnDmMic').addEventListener('click', function () {
      var peer = activeDmPeerId;
      startRec(pickBtn.parentNode, function (blob, peaks, dur, mime) {
        if (activeDmPeerId !== peer) return showToast('เปลี่ยนห้องแชตแล้ว ข้อความเสียงไม่ได้ถูกส่งค่ะ', 'info');
        pendingDmMedia = { kind: 'audio', blob: blob, mime: mime, name: 'voice', dataUrl: '', dur: Math.round(dur), peaks: peaks };
        showToast('กำลังส่งเสียง…', 'info'); sendPrivateMessage();
      });
    });
    new MutationObserver(function () { links(dml); sync(); }).observe(dml, { childList: true });
    new MutationObserver(function () { if (dm.classList.contains('hidden')) { stop(); endRec(false); } }).observe(dm, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- ต่อเข้ากับหน้าต่างแชตโลก ---------- */
  var wired = null;
  function wire() {
    var w = document.getElementById('rwWc');
    if (!w) { if (wired) { wired = null; stop(); endRec(false); } return; }
    if (w === wired) return; wired = w;
    var ft = w.querySelector('.ft'); if (!ft) return;
    ft.insertAdjacentHTML('afterbegin', '<button type="button" class="wcb" data-wcb="file" aria-label="ส่งรูปหรือไฟล์เสียง">＋</button><button type="button" class="wcb" data-wcb="mic" aria-label="อัดเสียง">🎤</button><input type="file" data-wcf accept="image/*,audio/*,.mp3,.m4a,.wav,.ogg,.aac" style="display:none">');
    var f = ft.querySelector('[data-wcf]'); f.addEventListener('change', function () { pick(f.files && f.files[0]); f.value = ''; });
    ft.addEventListener('click', function (e) { var b = e.target.closest('[data-wcb]'); if (!b) return; if (b.dataset.wcb === 'file') f.click(); else startRec(ft, function (blob, peaks, dur) { sendBlob('audio', blob, peaks, dur); }); });
    var list = w.querySelector('.ls'); var run = function () { links(list); sync(); }; new MutationObserver(run).observe(list, { childList: true }); run();
  }
  new MutationObserver(wire).observe(document.body, { childList: true });
})();
