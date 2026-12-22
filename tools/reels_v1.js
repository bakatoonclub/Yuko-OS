/* v2.452 Reels: คลิปเล่นเองเมื่อเลื่อนถึง (หยุดเมื่อพ้นจอ) + ดึงคลิปสาธารณะจาก Cloud ให้มีดู — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwReels) return; window.__rwReels = 1;
  var box = document.getElementById('rwReelsList'), tab = document.getElementById('tab-reels');
  if (!box || !tab || !('IntersectionObserver' in window)) return;
  var css = document.createElement('style'); css.id = 'rwReelsCss'; css.textContent = '#rwReelsList article{scroll-margin-top:70px;scroll-snap-align:start}html.rwReelsOn{scroll-snap-type:y proximity}#rwReelsList video{min-height:46dvh}.rw-unm{display:block;margin:6px auto 0;padding:6px 14px;border-radius:99px;background:rgba(255,255,255,.12);color:#fff;font-size:12px;font-weight:800}';
  document.head.appendChild(css);
  var vis = new Map(), sound = false, current = null;
  var shown = function () { return !tab.classList.contains('hidden'); };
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
  /* v2.504 คลิปจบ → เลื่อนไปคลิปถัดไป (คลิปสุดท้ายวนกลับคลิปแรก) ผู้ใช้ยังปัดขึ้นลงเองได้ตลอด */
  function next(v) {
    if (v !== current || !shown() || document.hidden || document.fullscreenElement || (vis.get(v) || 0) < 0.55) return;
    var list = Array.prototype.slice.call(box.querySelectorAll('article video')).filter(function (x) { return !x.closest('.rwPrev'); });
    var n = list[(list.indexOf(v) + 1) % list.length];
    if (!n || n === v) { try { v.currentTime = 0; v.play().catch(function () {}); } catch (e) {} return; }
    delete n.dataset.userPaused; try { n.currentTime = 0; } catch (e) {}
    (n.closest('article') || n).scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { vis.set(e.target, e.isIntersecting ? e.intersectionRatio : 0); }); choose(); }, { threshold: [0, 0.55, 0.8, 1] });
  function watch() { box.querySelectorAll('article video:not(.rwPrev video)').forEach(function (v) { if (v.dataset.rwW) return; v.dataset.rwW = '1'; v.preload = 'metadata'; io.observe(v); v.addEventListener('ended', function () { next(v); }); v.addEventListener('pause', function () { if (!v.ended && v === current && shown() && (vis.get(v) || 0) >= 0.55) v.dataset.userPaused = '1'; }); v.addEventListener('play', function () { delete v.dataset.userPaused; }); }); }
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
