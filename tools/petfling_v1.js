/* v2.563 ปัดน้องกระเด็น: ปัดเร็ว = พุ่งไปชนขอบจอ เด้ง หมุน มีเสียงและความรู้สึก ใช้ได้ทุกหน้า
   น้องเลือกอารมณ์เองจากอารมณ์จริง นิสัย และจำนวนครั้งที่โดนปัด แล้วใช้เสียงที่นักพากย์ลงไว้ (ปลายทาง fx_fling) • ไม่มีเสียงพากย์ = พูดเป็นข้อความกับเสียงเอฟเฟกต์ */
(function () {
  if (window.rwPetFling) return;
  var T = [], fly = 0, n = 0, lastAt = 0, last = '', el = function () { return document.getElementById('rwPet'); }, core = function () { return window.rwPetCore; }, S = function () { try { return core().S(); } catch (e) { return null; } };
  var calm = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches || (!!window.rwGfx && window.rwGfx.level() === 0); }, pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var SAY = {
    joy: ['วู้ววว! ขออีกรอบ 🎢', 'บินได้แล้วโว้ย! ✈️', 'เด้งดึ๋งงง 555 เอาอีก!', 'สไตรค์! นับแต้มให้ด้วย 🎳', 'ลมตีหน้าเย็นดีจัง 🪽'],
    happy: ['อุ๊ย เด้งซะไกลเลย 😆', 'เบา ๆ ก็ได้ ตัวแค่นี้เอง 🤭', 'ขอบจอทักทายเราแล้วนะ 👋', 'มึนนิด ๆ แต่สนุกดี 😵‍💫'],
    sulk: ['งอนแล้ว… ปัดเหมือนเราเป็นแมลงวัน 😒', 'หัวโนแล้วเนี่ย โอ๋ก่อน 🥺', 'ขอเวลานอกก่อนได้ไหม 🙄', 'ไม่เล่นแล้ว ไปนั่งมุมห้องก็ได้ 😮‍💨'],
    angry: ['พอ! เราไม่ใช่ลูกปิงปอง 💢', 'ปัดอีกทีเจอดีแน่ 😤', 'ขอบจอร้าวก็เพราะนายนั่นแหละ! 😡', 'เดี๋ยวเอาขนมไปซ่อนให้หมดเลย 👊'],
    sad: ['ฮือ… ทำไมต้องแรงด้วย 😿', 'เจ็บนะรู้ไหม 💧', 'หิวก็หิว ยังมาโดนปัดอีก 😢'],
    sick: ['ป่วยอยู่นะ… เบา ๆ หน่อย 🤒', 'โลกหมุนไปหมดแล้ว 😵', 'ขอยาก่อน ค่อยเล่น 💊']
  };
  setTimeout(function () { try { window.rwPetLines.set('fling', SAY); } catch (e) {} }, 6000);
  /* อารมณ์: ป่วย > หิว > โดนบ่อย > อารมณ์ปัจจุบัน • นิสัยทำให้โกรธง่ายหรือยาก */
  function feel() {
    var s = S(); if (!s) return 'happy'; if (s.sick) return 'sick'; if (s.food < 18 && Math.random() < .6) return 'sad'; var p = (window.rwPet && window.rwPet.info && (window.rwPet.info() || {}).pers) || '', heat = n + ({ feisty: 2, spicy: 1, sweet: -1, playful: -2 }[p] || 0) + (s.mood < 35 ? 2 : s.mood > 80 ? -1 : 0);
    var r = Math.random() * 1.6; heat += r; return heat < 3 ? 'joy' : heat < 4.6 ? 'happy' : heat < 6.4 ? 'sulk' : 'angry';
  }
  function react() {
    var s = S(), m = feel(); if (!s) return; s.mood = Math.max(0, Math.min(100, s.mood + { joy: 1.2, happy: .5, sulk: -1, angry: -2, sad: -1.5, sick: -1 }[m])); try { core().save(); core().express(m === 'sad' ? 'sad' : m, 3400); } catch (e) {}
    if (window.rwVoicePlayTg && (window.rwVoicePlayTg('fx_fling', m) || (Math.random() < .5 && window.rwVoicePlayTg('fx_bump', m)))) return;
    var t = m !== 'sick' && Math.random() < .25 && window.rwPetFree ? window.rwPetFree('bump') : ''; if (!t) do { t = pick(SAY[m]); } while (t === last); last = t; try { window.rwPet.say(t, 3200); } catch (e) {}
  }
  function wall(x, y, v, e) {
    var g = Math.min(1, v / 2.6); if (window.rwDodge && window.rwDodge.crash) window.rwDodge.crash(x, y); try { navigator.vibrate && navigator.vibrate(Math.round(8 + g * 22)); } catch (er) {}
    var b = e.querySelector('.bd') || e, side = x < 8 || x > innerWidth - 8; if (b.animate && !calm()) b.animate([{ scale: '1 1' }, { scale: side ? 1 - .34 * g + ' ' + (1 + .24 * g) : 1 + .24 * g + ' ' + (1 - .34 * g) }, { scale: '1 1' }], { duration: 230, easing: 'ease-out' });
    var c = document.createElement('i'); c.className = 'rwFgW'; c.style.left = x + 'px'; c.style.top = y + 'px'; document.body.appendChild(c); setTimeout(function () { c.remove(); }, 520);
  }
  function box() { var L = window.__rwLay || {}, top = Math.max(4, (L.top || 0) - 40); return { l: 2, t: top, r: innerWidth - 94, b: innerHeight - 108 }; }
  /* คืน true = รับช่วงต่อแล้ว ไม่ต้องเล่นท่าปล่อยมือปกติ */
  window.rwPetFling = function () {
    var e = el(), s = S(), now = performance.now(), lp = T[T.length - 1], L = lp && now - lp.t < 130 ? T.filter(function (p) { return lp.t - p.t < 120; }) : []; T = []; if (!e || !s || s.dead || L.length < 2) return false; var a = L[0], z = L[L.length - 1], dt = Math.max(8, z.t - a.t), vx = (z.x - a.x) / dt, vy = (z.y - a.y) / dt, sp = Math.hypot(vx, vy); if (sp < .6) return false; var k = Math.min(1, 4.2 / sp); vx *= k; vy *= k;
    n = Date.now() - lastAt < 90000 ? n + 1 : 1; lastAt = Date.now(); var x = parseFloat(e.style.left) || 0, y = parseFloat(e.style.top) || 0, x0 = x, y0 = y, big = !window.rwGfx || window.rwGfx.level() > 2, rot = 0, hits = 0, prev = now, tr = 0, B = box(); cancelAnimationFrame(fly); e.classList.add('drag', 'rwfling');
    if (calm()) { s.x = Math.max(B.l, Math.min(B.r, x + vx * 160)); s.y = Math.max(B.t, Math.min(B.b, y + vy * 160)); e.style.left = s.x + 'px'; e.style.top = s.y + 'px'; e.classList.remove('drag', 'rwfling'); react(); return true; }
    (function step(t) {
      var d = Math.min(34, Math.max(1, t - prev)); prev = t; x += vx * d; y += vy * d; var f = Math.pow(.9965, d); vx *= f; vy *= f; var v = Math.hypot(vx, vy), hx = 0;
      if (x < B.l || x > B.r) { hx = 1; x = x < B.l ? B.l : B.r; if (v > .16) wall(x === B.l ? 2 : innerWidth - 2, y + 52, v, e); vx *= -.72; vy *= .94; hits++; }
      if (y < B.t || y > B.b) { hx = 1; y = y < B.t ? B.t : B.b; if (v > .16) wall(x + 46, y === B.t ? B.t + 6 : y + 104, v, e); vy *= -.72; vx *= .94; hits++; }
      rot += vx * d * .55; e.style.translate = (x - x0) + 'px ' + (y - y0) + 'px'; e.style.rotate = rot + 'deg'; s.x = x; s.y = y;
      if (big && v > .5 && t - tr > 60) { tr = t; var q = document.createElement('i'); q.className = 'rwFgT'; q.style.left = x + 46 + 'px'; q.style.top = y + 60 + 'px'; q.style.setProperty('--h', Math.round(200 + v * 60)); document.body.appendChild(q); setTimeout(function () { q.remove(); }, 480); }
      if (v > .05 && t - now < 5200 && e.isConnected && !T.length) { fly = requestAnimationFrame(step); return; }
      e.style.translate = ''; e.style.left = x + 'px'; e.style.top = y + 'px';
      var near = Math.round(rot / 360) * 360; e.animate([{ rotate: rot + 'deg' }, { rotate: near + (rot > near ? -9 : 9) + 'deg', offset: .7 }, { rotate: near + 'deg' }], { duration: 420, easing: 'ease-out' }); e.style.rotate = '0deg'; e.classList.remove('drag', 'rwfling'); document.documentElement.classList.remove('rwGrab'); try { core().save(); } catch (er) {} setTimeout(react, 160);
    })(now + 1); return true;
  };
  window.addEventListener('pointerdown', function (e) { var p = el(); T = []; if (p && p.contains(e.target)) { if (fly && p.classList.contains('rwfling')) { cancelAnimationFrame(fly); var s0 = S(); p.style.translate = ''; p.style.rotate = '0deg'; if (s0) { p.style.left = s0.x + 'px'; p.style.top = s0.y + 'px'; } p.classList.remove('drag', 'rwfling'); } T = [{ x: e.clientX, y: e.clientY, t: performance.now() }]; window.__rwFgOn = 1; } else window.__rwFgOn = 0; }, true);
  window.addEventListener('pointermove', function (e) { if (!window.__rwFgOn) return; T.push({ x: e.clientX, y: e.clientY, t: performance.now() }); if (T.length > 24) T.shift(); }, { capture: true, passive: true });
  window.addEventListener('pointerup', function () { window.__rwFgOn = 0; }, true);
  var c = document.createElement('style'); c.id = 'rwFgCss'; c.textContent = '#rwPet.rwfling{transition:none!important;animation:none!important;transform-origin:50% 55%}.rwFgT,.rwFgW{position:fixed;z-index:7999;pointer-events:none;border-radius:50%}.rwFgT{width:22px;height:22px;margin:-11px;background:radial-gradient(circle,hsl(var(--h) 95% 78%/.85),transparent 70%);animation:rwFgA .48s ease-out both}@keyframes rwFgA{to{transform:scale(.15);opacity:0}}.rwFgW{z-index:9990;width:70px;height:70px;margin:-35px;border:4px solid #fde047;box-shadow:0 0 26px #fb923c;animation:rwFgB .5s ease-out both}@keyframes rwFgB{from{transform:scale(.2);opacity:1}to{transform:scale(1.9);opacity:0}}'; document.head.appendChild(c);
})();
