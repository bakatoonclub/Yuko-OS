/* v2.451 แชตโลก: ส่งรูป/ไฟล์เสียง/อัดเสียง (สเปกตรัม กรอได้ นับเวลา) + การ์ดลิงก์รูป/วิดีโอ/เว็บทั่วไป
   ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwWcm) return; window.__rwWcm = 1;
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/(image|video)\/upload\/[A-Za-z0-9_,:.\/-]+$/;
  var fmt = function (s) { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); };
  var N = 40, MAXS = 60;

  var css = document.createElement('style'); css.id = 'rwWcmCss'; css.textContent =
    '.wcm-img{display:block;max-width:220px;max-height:240px;border-radius:14px;cursor:zoom-in;margin-top:4px}.wcm-vid{display:block;width:240px;max-width:100%;border-radius:14px;margin-top:4px;background:#000}' +
    '.wcm-a{display:flex;align-items:center;gap:8px;width:230px;max-width:100%}.wcm-a button{flex:none;width:34px;height:34px;border-radius:99px;background:rgba(255,255,255,.2);color:#fff;font-size:13px;font-weight:900;display:flex;align-items:center;justify-content:center}.wcm-a .x{width:24px;height:24px;font-size:11px;visibility:hidden}.wcm-a.on .x{visibility:visible}' +
    '.wcm-w{flex:1;display:flex;align-items:center;gap:1.5px;height:32px;cursor:pointer;touch-action:none}.wcm-w i{flex:1;border-radius:99px;background:rgba(255,255,255,.32);min-height:3px}.wcm-w i.p{background:linear-gradient(180deg,#67e8f9,#f9a8d4)}.wcm-t{flex:none;font-size:10.5px;font-weight:800;font-variant-numeric:tabular-nums;min-width:30px;text-align:right}' +
    '.wcm-link{display:block;margin-top:6px;padding:8px 10px;border-radius:12px;background:rgba(2,6,23,.45);border:1px solid rgba(255,255,255,.14);color:#fff;text-decoration:none;max-width:240px}.wcm-link b{display:block;font-size:12px}.wcm-link small{display:block;font-size:10.5px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#rwWc .ft .wcb{flex:none;width:42px;height:42px;border-radius:99px;background:rgba(255,255,255,.12);color:#fff;font-size:18px}#rwWc .ft input[type=text],#rwWc .ft input:not([type]){min-width:0}' +
    '#wcRec{display:flex;align-items:center;gap:8px;padding:10px 12px;border-top:1px solid rgba(255,255,255,.1)}#wcRec canvas{flex:1;min-width:0;height:36px}#wcRec b{font-size:13px;font-variant-numeric:tabular-nums}#wcRec button{flex:none;width:40px;height:40px;border-radius:99px;background:rgba(255,255,255,.14);color:#fff;font-weight:900}#wcRec .go{background:linear-gradient(135deg,#22d3ee,#a78bfa)}#wcRec .dot{width:10px;height:10px;border-radius:99px;background:#f43f5e;animation:wcBlink 1s infinite}@keyframes wcBlink{50%{opacity:.25}}';
  document.head.appendChild(css);

  /* ---------- แสดงข้อความสื่อ ---------- */
  function bars(peaks) { var p = /^[0-9]{8,120}$/.test(peaks || '') ? peaks : ''; var h = ''; for (var i = 0; i < N; i++) { var v = p ? Number(p[Math.floor(i * p.length / N)]) : 2 + ((i * 7) % 5); h += '<i style="height:' + (10 + v * 10) + '%"></i>'; } return h; }
  window.rwWcBubble = function (m) {
    if (!m || !m.url || !OK.test(m.url)) return '';
    if (m.mtype === 'image') return '<img class="wcm-img" src="' + E(m.url) + '" loading="lazy" alt="รูปภาพ" data-wcimg="' + E(m.url) + '">';
    if (m.mtype === 'audio') return '<div class="wcm-a" data-au="' + E(m.url) + '" data-d="' + (Number(m.dur) || 0) + '"><button type="button" class="pl" aria-label="เล่น">▶</button><div class="wcm-w">' + bars(m.peaks) + '</div><span class="wcm-t">' + fmt(m.dur) + '</span><button type="button" class="x" aria-label="ปิดเสียง">✕</button></div>';
    return '';
  };

  /* ---------- เครื่องเล่นเดียว ---------- */
  var au = new Audio(), cur = ''; au.preload = 'metadata';
  function sync() {
    document.querySelectorAll('.wcm-a').forEach(function (el) {
      var on = el.dataset.au === cur, d = on && isFinite(au.duration) && au.duration ? au.duration : Number(el.dataset.d) || 0, t = on ? au.currentTime : 0, r = on && d ? t / d : 0;
      el.classList.toggle('on', on); var pl = el.querySelector('.pl'), tx = on && !au.paused ? '❚❚' : '▶'; if (pl.textContent !== tx) pl.textContent = tx;
      var bs = el.querySelectorAll('.wcm-w i'); for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('p', on && i / bs.length < r);
      el.querySelector('.wcm-t').textContent = on && t > 0 ? fmt(t) + '/' + fmt(d) : fmt(d);
    });
  }
  ['timeupdate', 'pause', 'play', 'loadedmetadata'].forEach(function (k) { au.addEventListener(k, sync); });
  au.addEventListener('ended', function () { au.currentTime = 0; sync(); });
  au.addEventListener('error', function () { if (cur) { showToast('เล่นเสียงนี้ไม่ได้ ลองใหม่อีกครั้งค่ะ', 'warn'); cur = ''; sync(); } });
  function use(url) { if (cur !== url) { cur = url; au.src = url; } }
  function stop() { au.pause(); cur = ''; au.removeAttribute('src'); sync(); }
  var drag = null;
  function seek(w, x) {
    var el = w.closest('.wcm-a'), r = w.getBoundingClientRect(), k = Math.min(0.999, Math.max(0, (x - r.left) / r.width)); use(el.dataset.au);
    var go = function () { var d = isFinite(au.duration) && au.duration ? au.duration : Number(el.dataset.d) || 0; try { au.currentTime = k * d; } catch (e) {} sync(); };
    if (au.readyState > 0) go(); else au.addEventListener('loadedmetadata', go, { once: true });
  }
  document.addEventListener('pointerdown', function (e) { var w = e.target.closest && e.target.closest('.wcm-w'); if (!w) return; drag = w; seek(w, e.clientX); try { w.setPointerCapture(e.pointerId); } catch (x) {} });
  document.addEventListener('pointermove', function (e) { if (drag) seek(drag, e.clientX); });
  document.addEventListener('pointerup', function () { drag = null; }); document.addEventListener('pointercancel', function () { drag = null; });
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var im = t.closest('[data-wcimg]'); if (im) { openPhotoLightbox(im.dataset.wcimg); var lb = document.getElementById('photoLightboxModal'); if (lb) lb.style.zIndex = 9800; return; }
    var b = t.closest('.wcm-a button'); if (!b) return; var el = b.closest('.wcm-a');
    if (b.classList.contains('x')) return stop();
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
        ours && /\.(mp3|m4a|wav|ogg|aac)$/i.test(url.pathname) ? '<div class="wcm-a" data-au="' + E(url.href) + '" data-d="0"><button type="button" class="pl">▶</button><div class="wcm-w">' + bars('') + '</div><span class="wcm-t">0:00</span><button type="button" class="x">✕</button></div>' :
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
      await post(kind, kind === 'image' ? base + 'q_auto,f_auto,w_1280,c_limit/' + pid : base + 'f_mp3/' + pid + '.mp3', dur, peaks);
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
    var stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return showToast('อนุญาตให้ใช้ไมโครโฟนก่อนนะคะ', 'warn'); }
    var A = window.AudioContext || window.webkitAudioContext, ac = new A(), an = ac.createAnalyser(); an.fftSize = 256; ac.createMediaStreamSource(stream).connect(an);
    var mr; try { mr = new MediaRecorder(stream, { audioBitsPerSecond: 32000 }); } catch (e) { mr = new MediaRecorder(stream); } var chunks = [], levels = [], t0 = Date.now();
    var bar = document.createElement('div'); bar.id = 'wcRec'; bar.innerHTML = '<button type="button" data-rec="x" aria-label="ยกเลิก">✕</button><span class="dot"></span><b>0:00</b><canvas width="300" height="72"></canvas><button type="button" class="go" data-rec="ok" aria-label="ส่ง">➤</button>';
    foot.style.display = 'none'; foot.parentNode.appendChild(bar);
    var me = R = { mr: mr, foot: foot, bar: bar, raf: 0, send: false };
    mr.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
    mr.onstop = function () {
      stream.getTracks().forEach(function (t) { t.stop(); }); try { ac.close(); } catch (e) {}
      var dur = Math.min(MAXS, (Date.now() - t0) / 1000); if (!me.send || dur < 0.6 || !chunks.length) return;
      var top = Math.max.apply(null, levels.concat(1)), v = []; for (var i = 0; i < N; i++) v.push(Math.min(9, Math.round((levels[Math.floor(i * levels.length / N)] || 0) / top * 9)));
      done(new Blob(chunks, { type: mr.mimeType || 'audio/mp4' }), v.join(''), dur, mr.mimeType || 'audio/mp4');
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
