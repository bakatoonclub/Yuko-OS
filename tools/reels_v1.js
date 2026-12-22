/* v2.452 Reels: คลิปเล่นเองเมื่อเลื่อนถึง (หยุดเมื่อพ้นจอ) + ดึงคลิปสาธารณะจาก Cloud ให้มีดู — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwReels) return; window.__rwReels = 1;
  var box = document.getElementById('rwReelsList'), tab = document.getElementById('tab-reels');
  if (!box || !tab || !('IntersectionObserver' in window)) return;
  var css = document.createElement('style'); css.id = 'rwReelsCss'; css.textContent = '#tab-reels,#rwReelsList,#rwReelsList article{min-width:0;max-width:100%;box-sizing:border-box}#rwReelsList article>*{min-width:0;max-width:100%}#rwReelsList article{scroll-margin-top:70px}#rwReelsList .y-media1{position:relative;transform-origin:50% 50%}#rwReelsList .y-media1.rlFx{will-change:transform,opacity}.rlLock{animation:rlLk .6s cubic-bezier(.2,1.3,.4,1)}@keyframes rlLk{0%{box-shadow:0 0 0 0 rgba(244,114,182,.9),0 0 0 0 rgba(139,92,246,.6)}60%{box-shadow:0 0 0 3px rgba(244,114,182,.75),0 0 34px 6px rgba(139,92,246,.55)}100%{box-shadow:0 0 0 1px rgba(244,114,182,.25),0 0 22px -4px rgba(139,92,246,.35)}}#rwReelsList .rlOn{box-shadow:0 0 0 1px rgba(244,114,182,.25),0 0 22px -4px rgba(139,92,246,.35)!important}@media(prefers-reduced-motion:reduce){.rlLock{animation:none}}#rwReelsList .y-media1 video{min-height:0!important;max-height:calc(100dvh - 270px)!important;width:100%;object-fit:contain;background:#000}#rwReelsList .rl-port video{height:calc(100dvh - 270px)!important}#rwReelsList .rl-land video{height:auto!important;aspect-ratio:auto}#rwReelsList .rl-sq video{height:auto!important}#rwReelsList .rlTag{position:absolute;left:10px;top:10px;z-index:4;padding:4px 10px;border-radius:99px;background:rgba(2,6,23,.62);color:#fff;font-size:11px;font-weight:900;pointer-events:none}#rwReelsList .rw-unm{position:absolute;left:50%;top:44px;translate:-50% 0;z-index:5;background:rgba(2,6,23,.7)}.rw-unm{display:block;margin:6px auto 0;padding:6px 14px;border-radius:99px;background:rgba(255,255,255,.12);color:#fff;font-size:12px;font-weight:800}';
  document.head.appendChild(css);
  var tapAt = 0; ['pointerup', 'keydown'].forEach(function (k) { window.addEventListener(k, function (e) { if (e.target && e.target.closest && e.target.closest('#rwReelsList .y-media1') || k === 'keydown') tapAt = Date.now(); }, true); });
  var vis = new Map(), sound = false, current = null;
  /* v2.518 ดูสัดส่วนและความยาวคลิปจริง: แนวตั้ง/แนวนอนจัดการ์ดให้พอดีจอ • คลิปไม่เกิน 1 นาที = คลิปสั้น ขึ้นก่อน */
  var SHORT = 60, meta = (function () { try { return JSON.parse(localStorage.getItem('rw_vmeta') || '{}') || {}; } catch (e) { return {}; } })(), saveT = 0;
  window.rwReelRank = function (p) { var x = p && meta[p.id]; return x && x[0] > SHORT + 0.5 ? 1 : 0; };
  function fit(v) {
    var w = v.videoWidth, h = v.videoHeight, d = v.duration, art = v.closest('article[data-pid]'), host = v.closest('.y-media1') || v.parentNode; if (!art || !host || !w || !h) return;
    var form = h > w * 1.08 ? 'port' : w > h * 1.08 ? 'land' : 'sq';
    host.classList.remove('rl-port', 'rl-land', 'rl-sq'); host.classList.add('rl-' + form);
    if (!isFinite(d) || !d) return;
    var tag = host.querySelector('.rlTag'); if (!tag) { tag = document.createElement('span'); tag.className = 'rlTag'; host.appendChild(tag); }
    var mm = Math.floor(d / 60), ss = Math.round(d % 60); if (ss === 60) { mm++; ss = 0; }
    tag.textContent = (d <= SHORT + 0.5 ? '⚡ คลิปสั้น ' : '🎞️ คลิปยาว ') + mm + ':' + (ss < 10 ? '0' : '') + ss;
    var id = art.getAttribute('data-pid'), old = meta[id]; if (old && old[0] === Math.round(d)) return;
    meta[id] = [Math.round(d), form]; clearTimeout(saveT); saveT = setTimeout(function () { try { var k = Object.keys(meta); if (k.length > 300) k.slice(0, k.length - 300).forEach(function (x) { delete meta[x]; }); localStorage.setItem('rw_vmeta', JSON.stringify(meta)); } catch (e) {} }, 800);
  }
  var shown = function () { return !tab.classList.contains('hidden') && !(window.rwOverProfile && window.rwOverProfile()); }; /* โปรไฟล์ทับอยู่ = ไม่เล่นเบื้องหลัง */
  function play(v) {
    if (current && current !== v) { try { current.pause(); } catch (e) {} }
    current = v; v.playsInline = true; v.loop = false; v.muted = !sound;
    v.play().catch(function () { v.muted = true; v.play().catch(function () {}); }).then(function () {
      var n = v.parentNode && v.parentNode.querySelector('.rw-unm');
      if (v.muted && !n && v.parentNode) { n = document.createElement('button'); n.type = 'button'; n.className = 'rw-unm'; n.textContent = '🔊 แตะเพื่อเปิดเสียง'; n.onclick = function () { sound = localStorage.getItem('yuko_feed_sound') !== 'x'; v.muted = false; n.remove(); v.play().catch(function () {}); }; v.parentNode.appendChild(n); }
      else if (!v.muted && n) n.remove();
    });
  }
  function choose() {
    if (!shown() || document.hidden) { if (current) current.pause(); return; }
    var best = null, r = 0.55; vis.forEach(function (ratio, v) { if (!v.isConnected) { vis.delete(v); return; } if (ratio >= r) { r = ratio; best = v; } });
    if (best) { if (best !== current || best.paused && !best.dataset.userPaused) play(best); } else if (current) current.pause();
  }
  /* v2.584 ล็อกตำแหน่ง: ปล่อยนิ้วแล้วคลิปที่ใกล้สุดเลื่อนเข้ากลางพื้นที่ว่างเอง (ระหว่างแถบบนกับแถบล่าง) • เลื่อนไปอ่านคอมเมนต์ไกลจากคลิป = ไม่ดึงกลับ */
  var host = function (v) { return v.closest('.y-media1') || v; }, calm = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches || document.documentElement.matches('.rw-p-low,.yuko-low-spec,.rw-lite'); };
  var area = function (sc) { if (sc) { var r = sc.getBoundingClientRect(); return [r.top, r.bottom]; } var top = 0, bot = innerHeight; document.querySelectorAll('header').forEach(function (h) { var q = h.getBoundingClientRect(); if (q.height && q.top <= 1 && q.bottom < innerHeight / 3 && /fixed|sticky/.test(getComputedStyle(h).position)) top = Math.max(top, q.bottom); }); var n = document.querySelector('.fb-floating-nav'), z = n && n.getBoundingClientRect(); if (z && z.height && z.top > innerHeight / 2) bot = Math.min(bot, z.top); return [top + 8, bot - 8]; };
  var pane = function (el) { for (var p = el.parentElement; p && p !== document.body; p = p.parentElement) if (p.scrollHeight > p.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(p).overflowY)) return p; return null; };
  var gap = function (el, sc) { if (sc === undefined) sc = pane(el); var r = el.getBoundingClientRect(), a = area(sc), h = a[1] - a[0]; return r.height > h ? r.top - a[0] : (r.top + r.bottom) / 2 - (a[0] + a[1]) / 2; };
  var raf = 0, touching = false, gl = false, again = 0;
  function glide(el, ms, done) {
    var sc = pane(el), get = function () { return sc ? sc.scrollTop : window.scrollY; }, set = function (y) { if (sc) sc.scrollTop = y; else window.scrollTo({ top: y, behavior: 'instant' }); }; cancelAnimationFrame(raf); var y0 = get(), d = gap(el, sc), t0 = performance.now(); { var lo = -y0, hi = sc ? sc.scrollHeight - sc.clientHeight - y0 : document.documentElement.scrollHeight - innerHeight - y0; d = Math.max(lo, Math.min(hi, d)); } if (Math.abs(d) < 1) { again = 9; if (done) done(); return; } /* คลิปแรก/สุดท้าย: สุดขอบแล้วถือว่าล็อก */ if (calm()) { set(y0 + d); if (done) done(); return; }
    gl = true; var f = function (t) { var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 4); set(y0 + d * e); if (k < 1) raf = requestAnimationFrame(f); else { gl = false; if (done) done(); } }; raf = requestAnimationFrame(f);
  }
  var stopGl = function () { cancelAnimationFrame(raf); gl = false; }, locked = null;
  function lock(h) { h.style.transform = h.style.opacity = ''; if (locked && locked !== h) locked.classList.remove('rlOn', 'rlLock'); if (locked === h) return; locked = h; h.classList.add('rlOn', 'rlLock'); setTimeout(function () { h.classList.remove('rlLock'); }, 650); try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {} }
  var reels = function () { return Array.prototype.filter.call(box.querySelectorAll('article video'), function (x) { return !x.closest('.rwPrev'); }).map(host); };
  function settle() {
    if (!shown() || touching || gl || document.hidden) return; var ae = document.activeElement; if (ae && /INPUT|TEXTAREA/.test(ae.tagName) && box.contains(ae)) return;
    var a = area(pane(box)), h = a[1] - a[0], best = null, bd = 1e9; reels().forEach(function (x) { var g = Math.abs(gap(x)); if (g < bd) { bd = g; best = x; } }); if (!best || bd > h * .36) return; if (bd < 5) { again = 0; return lock(best); } glide(best, 380, function () { lock(best); choose(); if (++again < 4) setTimeout(settle, 260); else again = 0; }); /* แถบบนยุบ/คลิปโหลดเสร็จแล้วขนาดเปลี่ยน → จัดซ้ำให้ตรง */
  }
  /* เอฟเฟกต์ตอนเลื่อน: คลิปที่เข้ากลางจอพุ่งขึ้น คลิปที่ออกเอนหลังและจางลง */
  var fxR = 0;
  function fx() { fxR = 0; if (!shown() || calm()) return; var a = area(pane(box)), mid = (a[0] + a[1]) / 2, H = innerHeight; reels().forEach(function (h) { var r = h.getBoundingClientRect(); if (r.bottom < -80 || r.top > H + 80) { if (h.classList.contains('rlFx')) { h.classList.remove('rlFx'); h.style.transform = h.style.opacity = ''; } return; } var d = Math.max(-1, Math.min(1, ((r.top + r.bottom) / 2 - mid) / H)), q = Math.abs(d) < .03 ? 0 : d; h.classList.add('rlFx'); h.style.transform = q ? 'perspective(1100px) rotateX(' + (-q * 16).toFixed(2) + 'deg) scale(' + (1 - Math.abs(q) * .16).toFixed(3) + ')' : ''; h.style.opacity = q ? (1 - Math.abs(q) * .55).toFixed(3) : ''; }); }
  var stT = 0; document.addEventListener('scroll', function (e) { if (!shown() || e.target !== document && !(e.target.contains && e.target.contains(box))) return; /* คอมเลื่อนใน <main> มือถือเลื่อนทั้งหน้า */ if (!fxR) fxR = requestAnimationFrame(fx); clearTimeout(stT); stT = setTimeout(settle, 130); }, { passive: true, capture: true });
  window.addEventListener('touchstart', function () { touching = true; stopGl(); }, { passive: true }); ['touchend', 'touchcancel'].forEach(function (k) { window.addEventListener(k, function (e) { if (e.touches && e.touches.length) return; touching = false; clearTimeout(stT); stT = setTimeout(settle, 160); }, { passive: true }); }); window.addEventListener('wheel', stopGl, { passive: true });
  /* หน้าโปรไฟล์/ไทม์ไลน์: คลิปที่กดดูเองจบแล้วไปคลิปถัดไป (คลิปที่เล่นเองแบบปิดเสียงวนอยู่กับที่ ไม่พาเลื่อน) */
  var LST = '#pfTimelinePosts,#mpPostsList';
  var after = function (v) { var b = v.closest(LST), L = b ? Array.prototype.filter.call(b.querySelectorAll('article video'), function (x) { return !x.closest('.rwPrev') && (x.getAttribute('src') || x.dataset.rwsrc); }) : []; return L[L.indexOf(v) + 1] || null; };
  document.addEventListener('timeupdate', function (e) { var v = e.target; if (v.tagName !== 'VIDEO' || !v.closest(LST) || !v.duration || v.duration - v.currentTime > 1.2) return; v.loop = !(v.dataset.userplay && after(v)); }, true);
  document.addEventListener('ended', function (e) { var v = e.target; if (v.tagName !== 'VIDEO' || !v.closest || !v.closest(LST) || document.hidden || document.fullscreenElement) return; var n = after(v); if (!n) return; n.dataset.userplay = '1'; n.muted = v.muted; try { n.currentTime = 0; } catch (x) {} delete v.dataset.userplay; glide(host(n), 560, function () { lock(host(n)); }); n.play().catch(function () {}); }, true);
  window.rwReels = { gap: gap, pane: pane, settle: settle, glide: glide, host: host };
  /* v2.504 คลิปจบ → เลื่อนไปคลิปถัดไป (คลิปสุดท้ายวนกลับคลิปแรก) ผู้ใช้ยังปัดขึ้นลงเองได้ตลอด */
  function next(v) {
    if (v !== current || !shown() || document.hidden || document.fullscreenElement || (vis.get(v) || 0) < 0.55) return;
    var list = Array.prototype.slice.call(box.querySelectorAll('article video')).filter(function (x) { return !x.closest('.rwPrev'); });
    var n = list[(list.indexOf(v) + 1) % list.length];
    if (!n || n === v) { try { v.currentTime = 0; v.play().catch(function () {}); } catch (e) {} return; }
    delete n.dataset.userPaused; try { n.currentTime = 0; } catch (e) {}
    glide(host(n), 560);
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { vis.set(e.target, e.isIntersecting ? e.intersectionRatio : 0); }); choose(); }, { threshold: [0, 0.55, 0.8, 1] });
  function watch() { box.querySelectorAll('article video:not(.rwPrev video)').forEach(function (v) { if (v.dataset.rwW) return; v.dataset.rwW = '1'; v.preload = 'metadata'; io.observe(v); v.addEventListener('loadedmetadata', function () { fit(v); setTimeout(choose, 60); }); /* ไฟล์มาช้ากว่าตอนเลื่อนถึง: เล่นทันทีที่พร้อม */ if (v.readyState >= 1) fit(v); v.addEventListener('ended', function () { next(v); }); v.addEventListener('pause', function () { if (v.ended || v !== current || !shown() || (vis.get(v) || 0) < 0.55) return; if (Date.now() - tapAt < 900) { v.dataset.userPaused = '1'; return; } var n = Date.now(); if (n - (v.__rt || 0) > 8000) { v.__rt = n; setTimeout(choose, 450); } }); /* v2.584 นับว่าคนกดหยุดเฉพาะตอนเพิ่งแตะจริง ระบบหยุดเอง (สลับไฟล์/เสียงอื่น) ต้องเล่นต่อได้ */ v.addEventListener('play', function () { delete v.dataset.userPaused; }); }); }
  new MutationObserver(watch).observe(box, { childList: true });
  new MutationObserver(function () { document.documentElement.classList.toggle('rwReelsOn', shown()); if (shown()) { watch(); load(); window.scrollTo(0, 0); setTimeout(choose, 300); } else { if (current) current.pause(); current = null; } }).observe(tab, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', choose);

  /* ฟีดซิงก์แค่ 3 วันล่าสุด → เปิด Reels แล้วดึงคลิปสาธารณะเพิ่ม (ครั้งละรอบ) */
  var loaded = 0;
  async function load() {
    var C = window.YukoCloud; if (!(C && C.ready && C.user && C.db && C.importPostById) || Date.now() - loaded < 10 * 60000) return; loaded = Date.now();
    try {
      var have = {}; (state.feedPosts || []).forEach(function (p) { if (p && p.media && p.media.src) have[p.id] = 1; });
      var s = await C.db.collection('posts').where('privacy', '==', 'public').where('mtype', '==', 'video').limit(30).get(), n = 0;
      for (var i = 0; i < s.docs.length; i++) { var d = s.docs[i]; if (have[d.id] || d.data().authorUid === C.user.uid) continue; await C.importPostById(d.id); n++; }
      if (n) { try { saveState(); } catch (e) {} if (shown()) renderReelsFeed(); }
    } catch (e) { loaded = 0; }
  }
})();
