/* v2.596 ขยายรูปทั้งแอป: แตะ 1 ครั้ง (รูปที่ไม่มีหน้าที่อื่น) หรือกดแช่ (รูปไหนก็ได้ รวมรูปโปรไฟล์ ปกเพลง) → รูปพุ่งออกจากตำแหน่งเดิมเต็มจอ ปิดแล้วหดกลับที่เดิม
   ใช้หน้าดูรูปเดิม (photoLightboxModal: ซูม ปัดเปลี่ยน แท็ก) • ไม่ให้ขยาย: ใส่ data-nozoom • รูปที่เป็นพื้นหลัง: ใส่ data-zoom • ตรวจ: imgzoom_check • ฝังก่อน </body> */
(function () {
  if (window.rwZoom || typeof openPhotoLightbox !== 'function') return; var $ = function (i) { return document.getElementById(i); }, M = $('photoLightboxModal'), I = $('lightboxImg'); if (!M || !I) return;
  var calm = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches || document.documentElement.classList.contains('rw-g0'); };
  var NO = '[data-nozoom],#photoLightboxModal,#rwPet,#rwWld,#rwPh,#rwBag,#rwMk,#rwPlay,#rwPetPnl,#rwAr,#rwGc,#rwPf,#rwAlbum [draggable],[data-dm-msg],.bb,.rw-bub,.rwRxP,[data-stk],.rw-story-card,#storyViewerModal,#storyEditorModal,#leaflet,.leaflet-container,#rwFan,.rwPop,#rwWcOrb,.rwChatHead,[data-ch-head],video', BG = '[data-zoom],#rwMplay .disc,.rwBox .vin i,#pfTimelineCover,#mpCoverImg';
  var from = null, last = null, press = null, eat = 0, held = 0;
  /* รูปโปรไฟล์ย่อ → ขอไฟล์ใหญ่ขึ้นตอนดูเต็มจอ */
  function big(u) { var m = /^(https:\/\/res\.cloudinary\.com\/v2kacv7m\/image\/upload\/)([^\/]*\b[wh]_(\d+)[^\/]*)\/(.+)$/.exec(u); return m && +m[3] < 700 ? m[1] + 'q_auto,f_auto,w_1200,c_limit/' + m[4] : u; }
  function pic(t) {
    if (!t || !t.closest || t.closest(NO)) return null; var i = t.tagName === 'IMG' ? t : null, b = i ? null : t.closest(BG); if (!i && !b) { var h = t.closest('button,a,[role=button],[data-view-member],.av'); if (h && h.childElementCount <= 3) { i = h.querySelector('img'); if (i && (h.offsetWidth > i.offsetWidth * 1.7 || i.closest(NO))) i = null; } }
    var e = i || b; if (!e) return null; var s = i ? (i.dataset.lightboxSrc || i.currentSrc || i.src) : (/url\(["']?(.*?)["']?\)/.exec(getComputedStyle(b).backgroundImage) || [])[1]; if (!s || /^data:image\/svg/.test(s) || /\/icons\//.test(s)) return null; var r = e.getBoundingClientRect(); return r.width >= 34 && r.height >= 34 ? { e: e, s: s } : null;
  }
  var ob = openPhotoLightbox, oc = lbClose;
  function box() { var r = I.getBoundingClientRect(); return r.width > 20 ? r : null; }
  function grow() {
    var f = from; if (!f || calm() || !I.animate) return; var go = function () { if (M.classList.contains('hidden') || from !== f) return; var r = box(), a = f.r; if (!r) return; var k = Math.max(a.width / r.width, a.height / r.height), dx = a.left + a.width / 2 - r.left - r.width / 2, dy = a.top + a.height / 2 - r.top - r.height / 2, cy = Math.max(0, (r.height - a.height / k) / 2), cx = Math.max(0, (r.width - a.width / k) / 2), rad = f.rad / k;
        I.getAnimations().forEach(function (x) { x.cancel(); }); I.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')', clipPath: 'inset(' + cy + 'px ' + cx + 'px round ' + rad + 'px)', opacity: 1 }, { transform: 'translate(0,-5px) scale(1.025)', clipPath: 'inset(0px 0px round 22px)', offset: .74 }, { transform: 'none', clipPath: 'inset(0px 0px round 22px)' }], { duration: 380, easing: 'cubic-bezier(.2,.85,.25,1)' }); M.animate([{ backgroundColor: 'rgba(0,0,0,0)' }, {}], { duration: 260 }); if (f.e.isConnected) { f.e.style.visibility = 'hidden'; setTimeout(function () { f.e.style.visibility = ''; }, 420); } };
    if (I.complete && I.naturalWidth) requestAnimationFrame(go); else I.addEventListener('load', go, { once: true });
  }
  openPhotoLightbox = function (src, list, idx) { var h = last && Date.now() - last.at < 900 ? last : null; from = h && h.e.isConnected ? { e: h.e, r: h.e.getBoundingClientRect(), rad: parseFloat(getComputedStyle(h.e).borderTopLeftRadius) || 0, s: src } : null; if (from && /%/.test(getComputedStyle(h.e).borderTopLeftRadius)) from.rad = Math.min(from.r.width, from.r.height) / 2; if (from) from.rad = Math.min(from.rad, from.r.width / 2); I.style.opacity = ''; var r = ob.apply(this, arguments); grow(); return r; };
  lbClose = function () {
    var f = from, r = box(), e = f && f.e; from = null; if (M.classList.contains('hidden')) return; var a = e && e.isConnected && e.offsetWidth ? e.getBoundingClientRect() : null, same = f && (I.src === f.s || I.currentSrc === f.s || lb.list.length < 2); if (!a || !same || !r || calm() || +M.style.opacity === 0 && M.style.opacity !== '' || a.bottom < 0 || a.top > innerHeight) return oc();
    /* หดกลับ: ภาพสำเนาวิ่งกลับไปที่รูปเดิม หน้าดูรูปปิดทันที กดอย่างอื่นต่อได้เลย */
    var g = document.createElement('img'); g.src = I.currentSrc || I.src; g.style.cssText = 'position:fixed;z-index:99990;pointer-events:none;object-fit:cover;margin:0;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;border-radius:22px'; document.body.appendChild(g); I.style.opacity = 0; setTimeout(function () { I.style.opacity = ''; }, 330); oc(); e.style.visibility = 'hidden';
    var end = function () { g.remove(); e.style.visibility = ''; }, x = g.animate([{}, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', borderRadius: f.rad + 'px' }], { duration: 270, easing: 'cubic-bezier(.3,.7,.25,1)' }); x.onfinish = end; setTimeout(end, 420);
  };
  function show(p) { last = { e: p.e, at: Date.now() }; openPhotoLightbox(big(p.s)); if (big(p.s) !== p.s) I.addEventListener('error', function () { if (!M.classList.contains('hidden')) I.src = p.s; }, { once: true }); }
  /* ---------- กดแช่ ---------- */
  function drop() { if (!press) return; clearTimeout(press.t); var e = press.p.e; if (press.a) press.a.cancel(); press = null; }
  document.addEventListener('pointerdown', function (e) {
    drop(); if (e.button > 0 || !e.isPrimary) return; var p = pic(e.target); if (p) last = { e: p.e, at: Date.now() }; if (!p) return;
    press = { p: p, x: e.clientX, y: e.clientY, t: setTimeout(function () { var q = press; if (!q) return; drop(); eat = Date.now(); held = 1; try { navigator.vibrate && navigator.vibrate(12); } catch (x) {} last = null; show(q.p); }, 430) }; if (!calm() && p.e.animate) press.a = p.e.animate([{ scale: 1 }, { scale: 1, offset: .25 }, { scale: .94 }], { duration: 430, fill: 'forwards' });
  }, true);
  document.addEventListener('pointermove', function (e) { if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 9) drop(); }, true); ['pointerup', 'pointercancel', 'scroll', 'blur'].forEach(function (n) { window.addEventListener(n, function () { drop(); if (n === 'pointerup' && held) { held = 0; eat = Date.now(); } }, true); });
  document.addEventListener('contextmenu', function (e) { if ((press || Date.now() - eat < 900) && pic(e.target)) e.preventDefault(); }, true);
  /* ---------- แตะครั้งเดียว ---------- */
  window.addEventListener('click', function (e) {
    if (eat && Date.now() - eat < 700) { eat = 0; if (e.isTrusted) { e.preventDefault(); e.stopImmediatePropagation(); } return; } var t = e.target; if (!e.isTrusted || !t.closest) return; var p = pic(t); if (!p) return; last = { e: p.e, at: Date.now() };
    if (t.closest('button,a,label,summary,[role=button],[onclick],[data-view-member],[data-lightbox-src],[data-lb-group],[data-go],[contenteditable]') || (getComputedStyle(t).cursor === 'pointer' && !p.e.matches(BG))) return; setTimeout(function () { if (!e.defaultPrevented && M.classList.contains('hidden')) show(p); }, 0);
  }, true);
  document.addEventListener('dragstart', function (e) { if (press) drop(); }, true);
  var c = document.createElement('style'); c.id = 'rwZoomCss'; c.textContent = '@media(pointer:coarse){img{-webkit-touch-callout:none}}'; document.head.appendChild(c); window.rwZoom = { show: show, pic: pic };
})();
