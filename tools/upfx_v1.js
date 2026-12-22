/* v2.485 อัปโหลดเสร็จ/ล้มเหลว → ป๊อปอัป เสียง แอนิเมชัน ทุกเมนู (ดักคำขออัปโหลดไป Cloud ที่จุดเดียว) — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwUpFx) return; window.__rwUpFx = 1;
  var $ = function (id) { return document.getElementById(id); };
  var RX = /^https:\/\/api\.cloudinary\.com\/v1_1\/[^/]+\/(image|video|raw|auto)\/upload/;
  var okN = 0, bad = '', active = 0, t = 0, AC = null;
  var lite = function () { return document.documentElement.classList.contains('rw-lite') || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches); };
  function sound(ok) {
    try {
      if (window.__rwMute) return; var A = window.AudioContext || window.webkitAudioContext; if (!A) return; AC = AC || new A(); if (AC.state === 'suspended') AC.resume();
      var n = ok ? [523, 659, 784, 1047, 1319] : [392, 294, 196], at = AC.currentTime + 0.02;
      n.forEach(function (f, i) { var o = AC.createOscillator(), g = AC.createGain(), s = at + i * (ok ? 0.075 : 0.14); o.type = ok ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.11, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.3); o.connect(g); g.connect(AC.destination); o.start(s); o.stop(s + 0.32); });
    } catch (e) {}
  }
  function confetti(x, y) {
    if (lite()) return;
    var ic = ['✨', '🎉', '⭐', '💜', '🎊', '🩷'];
    for (var i = 0; i < 22; i++) {
      var p = document.createElement('span'); p.textContent = ic[i % 6]; p.style.cssText = 'position:fixed;z-index:99998;pointer-events:none;left:' + x + 'px;top:' + y + 'px;font-size:' + (12 + Math.random() * 12) + 'px'; document.body.appendChild(p);
      var a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 130;
      if (!p.animate) { p.remove(); continue; }
      p.animate([{ transform: 'translate(0,0) scale(.3)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d - 40) + 'px) rotate(' + Math.random() * 360 + 'deg) scale(1.1)', opacity: 1, offset: 0.7 }, { transform: 'translate(' + Math.cos(a) * d * 1.1 + 'px,' + (Math.sin(a) * d + 60) + 'px)', opacity: 0 }], { duration: 900 + Math.random() * 600, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' }).onfinish = (function (el) { return function () { el.remove(); }; })(p);
    }
  }
  function show(ok, title, body) {
    var old = $('rwUpPop'); if (old) old.remove();
    var el = document.createElement('div'); el.id = 'rwUpPop'; el.className = ok ? 'ok' : 'bad'; el.setAttribute('role', ok ? 'status' : 'alert');
    el.innerHTML = '<div class="ring"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23"/><path d="' + (ok ? 'M15 27l8 8 15-17' : 'M18 18l16 16M34 18L18 34') + '"/></svg></div><div class="tx"><b></b><small></small></div><button type="button" aria-label="ปิด">✕</button>';
    el.querySelector('b').textContent = title; el.querySelector('small').textContent = body || '';
    el.querySelector('button').addEventListener('click', function () { el.remove(); });
    document.body.appendChild(el); sound(ok);
    if (ok) { var r = el.querySelector('.ring').getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2); setTimeout(function () { el.classList.add('out'); setTimeout(function () { el.remove(); }, 350); }, 3600); }
    try { navigator.vibrate && navigator.vibrate(ok ? [20, 40, 30] : [90, 60, 90]); } catch (e) {}
  }
  /* รวมผลของหลายไฟล์เป็นแจ้งเตือนเดียว และรอดูก่อนว่าระบบลองใหม่สำเร็จไหม */
  function flush() {
    if (active > 0) { t = setTimeout(flush, 700); return; }
    if (okN) show(true, 'อัปโหลดเสร็จแล้ว!', okN > 1 ? 'สำเร็จ ' + okN + ' ไฟล์' : 'ไฟล์ขึ้นระบบเรียบร้อย');
    else if (bad) show(false, 'อัปโหลดไม่สำเร็จ', bad);
    okN = 0; bad = '';
  }
  function done(ok, why) { if (ok) okN++; else bad = why || 'ลองใหม่อีกครั้งนะคะ'; clearTimeout(t); t = setTimeout(flush, ok ? 900 : 2600); }
  var reason = function (status, text) {
    if (!status) return 'เน็ตหลุดหรือเครือข่ายขัดข้อง';
    var m = ''; try { m = JSON.parse(text).error.message; } catch (e) {}
    if (/file size|too large/i.test(m) || status === 413) return 'ไฟล์ใหญ่เกินไป';
    if (/format|unsupported|invalid[ ](image|video)/i.test(m)) return 'ชนิดไฟล์นี้ไม่รองรับ';
    return 'เซิร์ฟเวอร์ตอบ ' + status + (m ? ': ' + String(m).slice(0, 90) : '');
  };
  var XP = window.XMLHttpRequest && XMLHttpRequest.prototype;
  if (XP) {
    var op = XP.open, sd = XP.send;
    XP.open = function (m, u) { this.__rwUp = RX.test(String(u)); return op.apply(this, arguments); };
    XP.send = function () {
      var x = this;
      if (x.__rwUp) {
        /* อัปโหลดแบบแบ่งชิ้น: ชิ้นกลางๆ ยังไม่มี public_id ไม่ต้องแจ้ง */
        active++;
        x.addEventListener('loadend', function () {
          active--;
          var ok = x.status >= 200 && x.status < 300, txt = ''; try { txt = x.responseType === '' || x.responseType === 'text' ? x.responseText : JSON.stringify(x.response); } catch (e) {}
          if (ok && txt.indexOf('public_id') < 0) return;
          if (x.__rwAbort) return;
          done(ok, ok ? '' : reason(x.status, txt));
        });
        x.addEventListener('abort', function () { x.__rwAbort = true; });
      }
      return sd.apply(this, arguments);
    };
  }
  var f0 = window.fetch;
  if (f0) window.fetch = function (input, init) {
    var u = typeof input === 'string' ? input : (input && input.url) || '';
    var p = f0.apply(this, arguments);
    if (!RX.test(u)) return p;
    active++;
    p.then(function (r) { active--; r.clone().text().then(function (x) { if (r.ok && x.indexOf('public_id') < 0) return; done(r.ok, r.ok ? '' : reason(r.status, x)); }).catch(function () {}); }, function () { active--; done(false, reason(0)); });
    return p;
  };
  /* โพสต์/Story ที่มีรูป (ไม่ได้ผ่านการอัปโหลดไฟล์แยก) */
  var seen = null;
  setInterval(function () {
    try {
      var me = state.currentUserId; if (!me || state.loggedOut) return;
      var mine = (state.feedPosts || []).filter(function (p) { return p.authorId === me && p.media; }).map(function (p) { return 'p' + p.id; })
        .concat((state.stories || []).filter(function (s) { return s.authorId === me; }).map(function (s) { return 's' + s.id; }));
      if (seen === null || seen.u !== me) { seen = { u: me, ids: {} }; mine.forEach(function (i) { seen.ids[i] = 1; }); return; }
      var fresh = mine.filter(function (i) { return !seen.ids[i]; }); fresh.forEach(function (i) { seen.ids[i] = 1; });
      /* เฉพาะของที่เพิ่งสร้างในเครื่องนี้ ไม่ใช่ที่ซิงก์ย้อนหลัง */
      var now = Date.now(), made = fresh.filter(function (i) { var x = i[0] === 'p' ? (state.feedPosts || []).find(function (p) { return 'p' + p.id === i; }) : (state.stories || []).find(function (s) { return 's' + s.id === i; }); return x && now - Number(x.ts || x.createdAt || 0) < 15000; });
      if (made.length && !active && !okN && !$('rwUpPop')) show(true, made[0][0] === 'p' ? 'โพสต์แล้ว!' : 'ลง Story แล้ว!', 'เรียบร้อยค่ะ');
    } catch (e) {}
  }, 1200);
  window.rwUpNotify = show;
  var css = document.createElement('style'); css.id = 'rwUpFxCss';
  css.textContent = '#rwUpPop{position:fixed;z-index:99997;left:50%;top:calc(env(safe-area-inset-top,0px) + 14px);translate:-50% 0;width:min(92vw,370px);display:flex;align-items:center;gap:12px;padding:12px 12px 12px 14px;border-radius:22px;color:#fff;background:linear-gradient(135deg,#14213a,#221a3d);border:1.5px solid #34d399;box-shadow:0 14px 40px rgba(0,0,0,.55),0 0 28px rgba(52,211,153,.4);animation:rwUpIn .5s cubic-bezier(.2,1.5,.4,1)}#rwUpPop.bad{border-color:#f87171;box-shadow:0 14px 40px rgba(0,0,0,.55),0 0 28px rgba(248,113,113,.45);animation:rwUpIn .4s,rwUpShake .5s .35s}#rwUpPop.out{opacity:0;transition:opacity .3s}' +
    '@keyframes rwUpIn{from{transform:translateY(-130%) scale(.85);opacity:0}}@keyframes rwUpShake{25%{margin-left:-9px}50%{margin-left:8px}75%{margin-left:-4px}}' +
    '#rwUpPop .ring{flex:none;width:46px;height:46px}#rwUpPop svg{width:100%;height:100%;fill:none;stroke:#34d399;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}#rwUpPop.bad svg{stroke:#f87171}#rwUpPop circle{stroke-dasharray:145;stroke-dashoffset:145;animation:rwUpDraw .55s .1s forwards}#rwUpPop path{stroke-dasharray:60;stroke-dashoffset:60;animation:rwUpDraw .4s .5s forwards}@keyframes rwUpDraw{to{stroke-dashoffset:0}}' +
    '#rwUpPop .tx{flex:1;min-width:0}#rwUpPop b{display:block;font-size:14.5px}#rwUpPop small{display:block;font-size:12px;color:#cbd5e1;word-break:break-word}#rwUpPop button{flex:none;width:30px;height:30px;border-radius:99px;background:rgba(255,255,255,.1);font-size:12px}';
  document.head.appendChild(css);
})();
