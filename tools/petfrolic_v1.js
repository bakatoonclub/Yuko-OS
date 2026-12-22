/* v2.550 กดน้องในหน้าต่างย้ำ ๆ → กระโดดออกจากช่อง วิ่งและกระโดดเล่นรอบจอ แล้วกลับเข้าที่เดิม (แตะระหว่างวิ่ง = กระโดดหนีขำ ๆ) */
(function () {
  if (window.rwPetFrolic) return; var busy = false;
  var css = document.createElement('style'); css.id = 'rwFrCss'; css.textContent = '.rwFr{position:fixed;left:0;top:0;z-index:9890;cursor:pointer;will-change:transform;touch-action:manipulation}.rwFr>*{position:static!important;translate:none!important;animation:none!important}.rwFrD{position:fixed;z-index:9889;width:14px;height:14px;margin:-7px;border-radius:50%;pointer-events:none;background:radial-gradient(circle,#fff,rgba(196,181,253,.7) 60%,transparent);animation:rwFrD .6s ease-out both}@keyframes rwFrD{to{transform:translate(var(--x),-22px) scale(.2);opacity:0}}.rwFrHome{visibility:hidden}';
  document.head.appendChild(css);
  function dust(x, y) { for (var i = 0; i < 6; i++) { var d = document.createElement('i'); d.className = 'rwFrD'; d.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--x:' + (i * 14 - 35) + 'px'; document.body.appendChild(d); setTimeout(function (n) { n.remove(); }, 650, d); } }
  /* src = ตัวน้องในช่อง, home() = ช่องปัจจุบัน (หน้าต่างอาจวาดใหม่ระหว่างวิ่ง) */
  window.rwPetFrolic = async function (src, home) {
    if (busy || !src || !src.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) return false; var r = src.getBoundingClientRect(); if (!r.width) return false; busy = true;
    var g = document.createElement('div'); g.className = 'rwFr'; var c = src.cloneNode(true); /* คง id ของไล่สีไว้ ไม่งั้นตัวน้องกลายเป็นใส */ g.style.width = src.offsetWidth + 'px'; g.style.height = src.offsetHeight + 'px'; g.appendChild(c); document.body.appendChild(g);
    var w = src.offsetWidth, h = src.offsetHeight, P = { x: r.left, y: r.top }, hide = setInterval(function () { var n = home(); if (n && !n.classList.contains('rwFrHome')) n.classList.add('rwFrHome'); }, 60), extra = 0, beep = function (a, b) { try { window.rwPetCore.beep(a, b); } catch (e) {} }; src.classList.add('rwFrHome');
    g.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); if (extra < 4) extra++; beep(700, 1300); });
    async function hop(x, y, up, ms, spin) {
      x = Math.max(4, Math.min(innerWidth - w - 4, x)); y = Math.max(60, Math.min(innerHeight - h - 12, y)); var f = x < P.x ? -1 : 1, T = function (px, py, sx, sy, a) { return 'translate(' + px + 'px,' + py + 'px) rotate(' + (a || 0) + 'deg) scale(' + f * sx + ',' + sy + ')'; }, K = [{ transform: T(P.x, P.y + h * .08, 1.16, .82), offset: 0, easing: 'ease-out' }], a = spin ? 360 * f : 0;
      for (var i = 1; i < 8; i++) { var t = i / 8; K.push({ transform: T(P.x + (x - P.x) * t, P.y + (y - P.y) * t - up * 4 * t * (1 - t), t < .5 ? .9 : .96, t < .5 ? 1.12 : 1.04, a * t), offset: .1 + t * .78, easing: 'linear' }); } K.push({ transform: T(x, y + h * .08, 1.18, .8, a), offset: .92 }, { transform: T(x, y, 1, 1, a), offset: 1 });
      beep(380 + Math.random() * 160, 760 + Math.random() * 260); var an = g.animate(K, { duration: ms, fill: 'forwards' }); await an.finished.catch(function () {}); P = { x: x, y: y }; dust(x + w / 2, y + h - 6); g.style.transform = T(x, y, 1, 1); an.cancel();
    }
    try {
      try { if (window.rwPetTalk && !window.rwPetTalk.on()) window.rwPetTalk.babble('เย้ ไปวิ่งเล่นกัน', 'joy'); } catch (e) {}
      var W = innerWidth, G = innerHeight - h - 90, left = P.x > W / 2, t0 = Date.now(), n = 0;
      await hop(W / 2 - w / 2, G, 130, 620, true);
      while ((n < 3 || extra > 0) && Date.now() - t0 < 14000 && !document.hidden) { /* วิ่งเลียบพื้น แล้วกระโดดสูง */
        if (extra > 0) { extra--; await hop(Math.random() * W, 120 + Math.random() * (G - 120), 90, 460, true); continue; }
        var to = left ? 10 : W - w - 10, steps = Math.max(3, Math.min(6, Math.round(Math.abs(to - P.x) / 110))), d = (to - P.x) / steps; for (var i = 0; i < steps; i++) await hop(P.x + d, G, 26, 210); left = !left; n++;
        await hop(W * (.2 + Math.random() * .6), innerHeight * (.22 + Math.random() * .3), 110, 560, n % 2 === 0); await hop(P.x + (left ? -60 : 60), G, 40, 440);
      }
      var H = home(), q = H && H.getBoundingClientRect(); if (q && q.width) await hop(q.left, q.top, 120, 640, true);
    } finally { clearInterval(hide); g.remove(); document.querySelectorAll('.rwFrHome').forEach(function (n) { n.classList.remove('rwFrHome'); }); busy = false; }
    return true;
  };
})();
