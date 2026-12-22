/* v2.445 Story เดินเอง: รูป/ข้อความ 5 วินาที • วิดีโอตามความยาวจริง (ไม่เกิน 60 วิ) • แถบสถานะลากเลื่อนได้ • กดค้างเพื่อหยุด
   ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwStT) return; window.__rwStT = 1;
  var $ = function (id) { return document.getElementById(id); };
  var IMG_MS = 5000, MAX_S = 60;
  var T = { id: '', raf: 0, last: 0, ms: 0, born: 0, prevT: 0, hold: false, scrub: false, mutedTry: false };
  var modal = function () { return $('storyViewerModal'); };
  var story = function (id) { return (state.stories || []).find(function (x) { return x.id === id; }); };
  var fmt = function (s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); };

  var css = document.createElement('style'); css.id = 'rwStTCss'; css.textContent =
    '#svProgressBars{position:relative;touch-action:none;cursor:pointer;padding:8px 0!important;margin-bottom:4px!important}#svProgressBars>div{height:4px}#svProgressBars>div>div{transition:none!important}' +
    '#svClock{position:absolute;right:0;bottom:-9px;font-size:10px;font-weight:800;color:#fff;text-shadow:0 1px 3px #000;pointer-events:none}' +
    '#svUnmute{position:absolute;left:50%;bottom:18%;transform:translateX(-50%);z-index:30;min-height:48px;padding:0 24px;border-radius:99px;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;font-size:15px;font-weight:800;white-space:nowrap;box-shadow:0 8px 30px rgba(236,72,153,.6)}';
  document.head.appendChild(css);

  /* แตะหรือกดปุ่มตรงไหนก็ได้ใน Story = เปิดเสียงที่เบราว์เซอร์บล็อกไว้ */
  ['pointerdown', 'keydown'].forEach(function (k) { document.addEventListener(k, function () { var u = $('svUnmute'), v = u && video(); if (!v) return; v.muted = false; v.play().catch(function () {}); u.remove(); }, true); });
  function video() { var b = $('svBody'); return b && b.querySelector('video'); }
  function span(v) { /* ช่วงที่เล่นของคลิป */
    var s = story(T.id), tr = (s && s.media && s.media.trim) || {};
    var a = Number(tr.start) || 0, d = isFinite(v.duration) ? v.duration : 0, b = Number(tr.end) || d || a + MAX_S;
    if (d) b = Math.min(b, d); b = Math.min(b, a + MAX_S);
    return { a: a, len: Math.max(0.5, b - a) };
  }
  function fill(r) {
    var bar = $('svProgressBars'); if (!bar) return; var segs = bar.querySelectorAll(':scope>div'); var s = story(T.id); if (!s || !segs.length) return;
    var i = 0; try { i = Math.max(0, storyGroupFor(s).findIndex(function (x) { return x.id === T.id; })); } catch (e) {}
    var f = segs[i] && segs[i].firstElementChild; if (f) { f.classList.remove('w-0', 'w-full'); f.classList.add('bg-white'); f.style.width = (Math.min(1, Math.max(0, r)) * 100).toFixed(2) + '%'; }
  }
  function clock(t) { var bar = $('svProgressBars'); if (!bar) return; var c = $('svClock'); if (!c) { c = document.createElement('span'); c.id = 'svClock'; bar.appendChild(c); } if (c.textContent !== t) c.textContent = t; }
  function covered() { var m = modal(), el = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return !!(el && m && !m.contains(el)); }
  function paused() {
    var sheet = $('svViewersSheet'), ae = document.activeElement;
    return T.hold || T.scrub || document.hidden || (sheet && !sheet.classList.contains('hidden')) || (ae && modal().contains(ae) && /INPUT|TEXTAREA/.test(ae.tagName)) || covered();
  }
  function imagesReady() {
    var b = $('svBody'); if (!b) return false;
    if (b.querySelector('[data-sv-retry]')) return false; /* ยังโหลดจาก Cloud ไม่เสร็จ: ไม่นับเวลา */
    return Array.prototype.every.call(b.querySelectorAll('img'), function (i) { return i.complete; }) || Date.now() - T.born > 10000;
  }
  function stop() { if (window.rwStoryMusic) window.rwStoryMusic(null); cancelAnimationFrame(T.raf); T.raf = 0; T.id = ''; var u = $('svUnmute'); if (u) u.remove(); var b = $('svBody'); if (b) b.querySelectorAll('video').forEach(function (v) { try { v.pause(); } catch (e) {} }); }
  function next() { var id = T.id; cancelAnimationFrame(T.raf); T.raf = 0; if (viewingStoryId === id) stepStoryViewer(1); if (modal().classList.contains('hidden')) stop(); }
  function frame(now) {
    var m = modal(); if (!m || m.classList.contains('hidden') || viewingStoryId !== T.id) return stop();
    var dt = T.last ? Math.min(1500, now - T.last) : 0; /* ใช้เวลาจริง แม้เครื่องช้า */ T.last = now;
    var p = paused(), v = video(), st = story(T.id), lim = (st && st.music && window.rwStoryLim && window.rwStoryLim(st)) || IMG_MS; /* มีเพลง: นานเท่าท่อนที่เลือก */
    if (window.rwStoryMusic) window.rwStoryMusic(st, p);
    if (v && !v.error) {
      if (p && !T.scrub) { if (!v.paused) { v.pause(); v.dataset.rwP = '1'; } }
      else if (v.dataset.rwP) { delete v.dataset.rwP; v.play().catch(function () {}); }
      else if (v.paused && v.readyState > 2 && !T.mutedTry && !p && !v.ended) { /* เครื่องไม่ยอมเล่นเสียงเอง → เล่นแบบปิดเสียง + ปุ่มเปิดเสียง */
        T.mutedTry = true; v.play().catch(function (er) { if (!er || er.name !== 'NotAllowedError') { setTimeout(function () { T.mutedTry = false; }, 300); return; } /* แค่ถูกขัดจังหวะ ไม่ใช่ถูกบล็อก: ลองใหม่ ไม่ปิดเสียง */ v.muted = true; v.play().catch(function () {}); if (!$('svUnmute')) { var u = document.createElement('button'); u.type = 'button'; u.id = 'svUnmute'; u.textContent = '🔊 แตะเพื่อเปิดเสียง'; u.onclick = function (e) { e.stopPropagation(); v.muted = false; u.remove(); }; m.appendChild(u); } });
      }
      var sp = span(v), t = v.currentTime - sp.a;
      fill(t / sp.len); clock(fmt(t) + ' / ' + fmt(sp.len));
      var wrapped = T.prevT > sp.len - 0.7 && t < T.prevT - 1; T.prevT = t;
      if (!T.scrub && !p && v.readyState > 1 && (t >= sp.len - 0.15 || v.ended || wrapped)) return next();
      if (v.readyState === 0 && now - T.born > 20000) return next();
    } else {
      clock('');
      if (!p && imagesReady() && !(window.rwStoryMusicLoading && window.rwStoryMusicLoading(st))) T.ms += dt;
      fill(T.ms / lim);
      if (T.ms >= lim) return next();
    }
    T.raf = requestAnimationFrame(frame);
  }
  function preload(id) {
    try {
      var s = story(id), g = storyGroupFor(s), i = g.findIndex(function (x) { return x.id === id; }), n = g[i + 1];
      if (!n) { var gs = storyGroups(), gi = gs.findIndex(function (x) { return x.some(function (y) { return y.id === id; }); }); n = gs[gi + 1] && gs[gi + 1][0]; }
      if (n && n.media && n.media.type === 'image' && n.media.src) new Image().src = n.media.src;
    } catch (e) {}
  }
  function start(id) {
    cancelAnimationFrame(T.raf); var u = $('svUnmute'); if (u) u.remove();
    T.id = id; T.ms = 0; T.last = 0; T.prevT = 0; T.born = performance.now(); T.hold = false; T.scrub = false; T.mutedTry = false;
    var v = video(); if (v) { v.loop = false; v.removeAttribute('loop'); v.removeAttribute('controls'); }
    fill(0); clock(''); preload(id);
    T.raf = requestAnimationFrame(frame);
  }

  var open0 = openStoryViewer;
  openStoryViewer = function (id, dir) {
    var r = open0.apply(this, arguments);
    var m = modal(); if (!m || m.classList.contains('hidden') || viewingStoryId !== id) return r;
    start(id);
    if (dir) { var b = $('svBody'); try { b.animate([{ transform: 'perspective(900px) translateX(' + (dir > 0 ? 60 : -60) + '%) rotateY(' + (dir > 0 ? 55 : -55) + 'deg) scale(.86)', opacity: 0.2 }, { transform: 'perspective(900px) translateX(0) rotateY(0) scale(1)', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }); } catch (e) {} }
    return r;
  };
  new MutationObserver(function () { if (modal().classList.contains('hidden') && T.id) stop(); }).observe(modal(), { attributes: true, attributeFilter: ['class'] });

  /* ลากแถบเพื่อเลื่อนเวลา */
  var bar = $('svProgressBars');
  function seek(e) {
    var r = bar.getBoundingClientRect(), x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), v = video();
    if (v && !v.error && v.readyState > 0) { var sp = span(v); try { v.currentTime = sp.a + Math.min(x, 0.98) * sp.len; } catch (er) {} T.prevT = x * sp.len; }
    else { var s0 = story(T.id) || {}; T.ms = Math.min(x, 0.98) * ((s0.music && window.rwStoryLim && window.rwStoryLim(s0)) || IMG_MS); if (s0.music && window.rwStorySeek) window.rwStorySeek(T.ms / 1000); }
  }
  bar.addEventListener('pointerdown', function (e) { e.stopPropagation(); T.scrub = true; try { bar.setPointerCapture(e.pointerId); } catch (x) {} seek(e); });
  bar.addEventListener('pointermove', function (e) { if (T.scrub) seek(e); });
  ['pointerup', 'pointercancel'].forEach(function (k) { bar.addEventListener(k, function (e) { e.stopPropagation(); T.scrub = false; }); });

  /* กดค้าง = หยุดชั่วคราว (ปล่อยแล้วไม่ข้ามรูป) */
  var down = 0, m0 = modal();
  m0.addEventListener('pointerdown', function (e) { if (e.target.closest('input,textarea,#svProgressBars,button:not(#svPrevZone):not(#svNextZone)')) return; down = Date.now(); T.hold = true; });
  ['pointerup', 'pointercancel'].forEach(function (k) { m0.addEventListener(k, function () { if (down && Date.now() - down > 350) __svSwipeAt = Date.now(); down = 0; T.hold = false; }, true); });
  m0.addEventListener('contextmenu', function (e) { if (!e.target.closest('input,textarea')) e.preventDefault(); });
})();
