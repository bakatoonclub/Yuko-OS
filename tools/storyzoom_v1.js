/* v2.529 สตอรี่: ใช้นิ้วย่อ/ขยาย/หมุน/ลากรูปได้ทันที (แตะสองครั้ง = กลับค่าเดิม) รูปที่ได้รวมเป็นภาพ 1080×1920 ตามที่เห็น */
(function () {
  if (window.__rwStz) return; window.__rwStz = 1;
  var st = document.getElementById('seStage'); if (!st) return;
  var W = 1080, H = 1920, orig = '', baked = '', img = null, tf = { x: 0, y: 0, s: 1, r: 0 }, cv = null, pts = new Map(), base = null, lastTap = 0, moved = false, raf = 0;
  var on = function () { return typeof SE !== 'undefined' && SE.media && SE.media.type === 'image' && SE.media.src; };
  function reset() { tf = { x: 0, y: 0, s: 1, r: 0 }; }
  function ensure() {
    if (!on()) return Promise.resolve(false);
    if (SE.media.src === baked && img) return Promise.resolve(true);
    if (SE.media.src === orig && img) return Promise.resolve(true);
    orig = SE.media.src; baked = ''; reset();
    return new Promise(function (ok) { var i = new Image(); i.onload = function () { img = i; ok(true); }; i.onerror = function () { ok(false); }; i.src = orig; });
  }
  function draw(c) {
    var g = c.getContext('2d'), w = c.width, h = c.height, iw = img.naturalWidth, ih = img.naturalHeight, k = Math.max(w / iw, h / ih);
    /* พื้นหลังเบลอ (ย่อเล็กแล้วขยาย ใช้ได้บน iPhone ที่ไม่รองรับ filter) */
    var sm = document.createElement('canvas'); sm.width = 36; sm.height = 64; var k2 = Math.max(36 / iw, 64 / ih); sm.getContext('2d').drawImage(img, (36 - iw * k2) / 2, (64 - ih * k2) / 2, iw * k2, ih * k2);
    g.imageSmoothingQuality = 'high'; g.drawImage(sm, 0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, w, h);
    g.save(); g.translate(w / 2 + tf.x * w, h / 2 + tf.y * h); g.rotate(tf.r * Math.PI / 180); g.scale(tf.s, tf.s); g.drawImage(img, -iw * k / 2, -ih * k / 2, iw * k, ih * k); g.restore();
  }
  function live() {
    if (raf) return; raf = requestAnimationFrame(function () {
      raf = 0; if (!img) return;
      if (!cv || !cv.isConnected) { var m = st.querySelector('img[draggable="false"]'); if (!m) return; cv = document.createElement('canvas'); cv.width = 540; cv.height = 960; cv.className = 'absolute inset-0 w-full h-full'; m.after(cv); m.style.visibility = 'hidden'; }
      draw(cv);
    });
  }
  function commit() {
    if (!img || !on()) return; var c = document.createElement('canvas'); c.width = W; c.height = H; draw(c);
    try { baked = c.toDataURL('image/jpeg', 0.86); } catch (e) { showToast('ปรับรูปนี้ไม่ได้ค่ะ', 'warn'); return; }
    SE.media = { type: 'image', src: baked }; SE.file = null; cv = null; seRender();
  }
  function snap() {
    var a = Array.from(pts.values()); if (!a.length) { base = null; return; }
    base = { n: a.length, cx: a.reduce(function (t, p) { return t + p.x; }, 0) / a.length, cy: a.reduce(function (t, p) { return t + p.y; }, 0) / a.length, x: tf.x, y: tf.y, s: tf.s, r: tf.r,
      d: a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1 : 1, a: a.length > 1 ? Math.atan2(a[1].y - a[0].y, a[1].x - a[0].x) : 0 };
  }
  st.addEventListener('pointerdown', function (e) {
    if (!on() || e.target.closest('[data-ov]')) return;
    var p = { x: e.clientX, y: e.clientY }; pts.set(e.pointerId, p); moved = pts.size > 1;
    if (pts.size === 2) { SE.sel = -1; SE.pinch = true; }
    ensure().then(function (ok) { if (ok && pts.has(e.pointerId)) snap(); });
  }, true);
  window.addEventListener('pointermove', function (e) {
    if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (!base || !img) return;
    var a = Array.from(pts.values()); if (a.length !== base.n) return snap();
    var r = st.getBoundingClientRect(), cx = a.reduce(function (t, p) { return t + p.x; }, 0) / a.length, cy = a.reduce(function (t, p) { return t + p.y; }, 0) / a.length;
    if (!moved && Math.hypot(cx - base.cx, cy - base.cy) < 6) return; moved = true;
    tf.x = Math.max(-0.8, Math.min(0.8, base.x + (cx - base.cx) / r.width)); tf.y = Math.max(-0.8, Math.min(0.8, base.y + (cy - base.cy) / r.height));
    if (Math.abs(tf.x) < 0.015) tf.x = 0; if (Math.abs(tf.y) < 0.012) tf.y = 0;
    if (a.length > 1) { tf.s = Math.max(0.3, Math.min(6, base.s * Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) / base.d)); var rot = base.r + (Math.atan2(a[1].y - a[0].y, a[1].x - a[0].x) - base.a) * 180 / Math.PI; tf.r = Math.abs(rot) < 4 ? 0 : rot; }
    live();
  }, { passive: true });
  function end(e) {
    if (!pts.delete(e.pointerId)) return;
    if (pts.size) { snap(); return; }
    base = null; setTimeout(function () { SE.pinch = false; }, 80);
    if (moved) return commit();
    var now = Date.now(); if (now - lastTap < 320 && (tf.x || tf.y || tf.r || tf.s !== 1)) { reset(); commit(); } lastTap = now;
  }
  window.addEventListener('pointerup', end); window.addEventListener('pointercancel', end);
  var wt = 0;
  st.addEventListener('wheel', function (e) { if (!on() || SE.sel !== -1) return; e.preventDefault(); ensure().then(function (ok) { if (!ok) return; tf.s = Math.max(0.3, Math.min(6, tf.s * (e.deltaY < 0 ? 1.07 : 0.94))); live(); clearTimeout(wt); wt = setTimeout(commit, 250); }); }, { passive: false });
})();
