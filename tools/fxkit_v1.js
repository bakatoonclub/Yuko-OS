/* v2.586 ชุดเอฟเฟกต์กลาง: rwRef = แคปซูลรีเฟรช (ดึงลง/กำลังโหลด/เสร็จ) • rwExit(กล่อง, แล้วทำอะไร) = หน้าต่างหลบออกจากจอแบบสุ่ม 8 ท่า ไม่ซ้ำท่าเดิมติดกัน • ฝังใน index.html ก่อน </body> */
(function () {
  if (window.rwRef) return;
  var calm = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches; }, lite = function () { return calm() || /\brw-(lite|p-low)\b/.test(document.documentElement.className); };
  /* เสียงน่ารักสั้นๆ: ใช้ลำโพงกลางของแอป เคารพปุ่มปิดเสียง */
  function snd(N, type) { try { if (window.__rwMute || (window.rwFx && !window.rwFx.on('sfx', true))) return; var A = window.rwAudio && window.rwAudio(); if (!A || A.state !== 'running') return; var t = A.currentTime; N.forEach(function (n) { var o = A.createOscillator(), g = A.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(n[0], t + n[1]); if (n[2]) o.frequency.exponentialRampToValueAtTime(n[2], t + n[1] + .14); g.gain.setValueAtTime(.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(.075, t + n[1] + .015); g.gain.exponentialRampToValueAtTime(.0001, t + n[1] + .22); o.connect(g); g.connect(A.destination); o.start(t + n[1]); o.stop(t + n[1] + .26); }); } catch (e) {} }
  var c = document.createElement('style'); c.id = 'rwFxkCss';
  c.textContent = '#rwRf{--k:0;position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 66px);z-index:9995;display:flex;align-items:center;gap:11px;height:50px;padding:0 20px 0 8px;border-radius:99px;pointer-events:none;color:#fff;font-size:14.5px;font-weight:700;white-space:nowrap;background:linear-gradient(90deg,#0891b2,#6d28d9 33%,#db2777 66%,#0891b2);background-size:200% 100%;box-shadow:0 12px 30px -8px rgba(109,40,217,.75),inset 0 1px 1px rgba(255,255,255,.55),inset 0 -3px 8px rgba(2,6,23,.28);opacity:0;transform:translate(-50%,-34px) scale(.7);transition:transform .42s cubic-bezier(.2,1.5,.4,1),opacity .2s}#rwRf.on{opacity:1;transform:translate(-50%,0) scale(1)}#rwRf.pull{opacity:calc(.25 + var(--k)*.75);transform:translate(-50%,calc(-34px + var(--k)*34px)) scale(calc(.7 + var(--k)*.3));transition:none}#rwRf.go{animation:rwRfBg 1.6s linear infinite}@keyframes rwRfBg{to{background-position:-200% 0}}'
    + '#rwRf .o{position:relative;flex:none;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.65),rgba(255,255,255,.14) 62%);box-shadow:inset 0 1px 1px rgba(255,255,255,.7)}#rwRf svg{position:absolute;inset:0;width:34px;height:34px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}#rwRf .r{stroke-dasharray:63;stroke-dashoffset:calc(63 - var(--k)*50);transform:rotate(calc(var(--k)*280deg - 90deg));transform-origin:50% 50%}#rwRf.go .r{stroke-dashoffset:40;animation:rwRfS .75s linear infinite}@keyframes rwRfS{from{transform:rotate(-90deg)}to{transform:rotate(270deg)}}#rwRf .c{stroke-dasharray:22;stroke-dashoffset:22}#rwRf.ok .r{opacity:0}#rwRf.ok .c{stroke-dashoffset:0;transition:stroke-dashoffset .3s .05s ease-out}#rwRf.ok{background:linear-gradient(100deg,#059669,#0891b2)}#rwRf.ok .o{animation:rwRfP .45s cubic-bezier(.2,1.8,.4,1)}@keyframes rwRfP{0%{transform:scale(.6)}60%{transform:scale(1.22)}}#rwRf u{position:absolute;left:25px;top:25px;width:7px;height:7px;border-radius:50%;background:var(--c);animation:rwRfD .7s cubic-bezier(.1,.7,.3,1) forwards}@keyframes rwRfD{to{transform:translate(var(--x),var(--y)) scale(.1);opacity:0}}@media(prefers-reduced-motion:reduce){#rwRf,#rwRf *{animation:none!important;transition:opacity .2s!important}}'
    + '.rwXg{position:fixed;inset:0;z-index:9989;pointer-events:none;background:radial-gradient(circle at 50% 50%,rgba(244,114,182,.35),transparent 60%);animation:rwXg .5s ease-out forwards}@keyframes rwXg{to{opacity:0;transform:scale(1.5)}}';
  document.head.appendChild(c);
  var el = null, tm = 0, armed = false;
  function box() { if (!el || !el.isConnected) { el = document.createElement('div'); el.id = 'rwRf'; el.setAttribute('role', 'status'); el.innerHTML = '<span class="o"><svg viewBox="0 0 34 34"><circle class="r" cx="17" cy="17" r="10"/><path class="c" d="M11 17.5l4.2 4.2L23.5 13"/></svg></span><span class="t"></span>'; document.body.appendChild(el); void el.offsetWidth; } return el; }
  var tx = function (s) { var t = box().querySelector('.t'); if (t.textContent !== s) t.textContent = s; };
  function hide() { clearTimeout(tm); armed = false; if (el) el.className = ''; }
  /* k = ดึงได้กี่ส่วน 0–1 */
  function pull(k) { var b = box(); clearTimeout(tm); if (k <= 0) return hide(); b.className = 'pull'; b.style.setProperty('--k', Math.min(1, k).toFixed(3)); if (k >= 1 && !armed) { armed = true; snd([[620, 0, 940]]); try { if (navigator.vibrate) navigator.vibrate(10); } catch (e) {} } else if (k < 1) armed = false; tx(k >= 1 ? 'ปล่อยเพื่อรีเฟรช' : 'ดึงลงเพื่อรีเฟรช'); }
  function go(t) { var b = box(); clearTimeout(tm); armed = false; b.style.setProperty('--k', 1); b.className = 'on go'; tx(t || 'กำลังโหลดของใหม่'); snd([[523, 0], [659, .07], [880, .14]], 'triangle'); tm = setTimeout(hide, 6000); }
  function done(t) { var b = box(); clearTimeout(tm); b.className = 'on ok'; tx(t || 'ใหม่ล่าสุดแล้ว'); snd([[880, 0, 1180], [1320, .1, 1760]]); if (!lite()) for (var i = 0; i < 9; i++) { var u = document.createElement('u'), a = i / 9 * 6.283; u.style.cssText = '--x:' + Math.round(Math.cos(a) * 44) + 'px;--y:' + Math.round(Math.sin(a) * 36) + 'px;--c:' + ['#fde68a', '#f9a8d4', '#a5f3fc'][i % 3]; b.appendChild(u); u.addEventListener('animationend', function () { this.remove(); }); } tm = setTimeout(hide, 1150); }
  window.rwRef = { pull: pull, go: go, done: done, hide: hide };

  /* ---------- เปิดโปรไฟล์ทับคลิป: เสียงค่อยๆ เบาแล้วหยุด • กลับมาหน้าเดิม คลิปเดิมค่อยๆ ดังขึ้นเล่นต่อ ----------
     iPhone ไม่ให้เว็บปรับระดับเสียงคลิป จึงหยุด/เล่นต่อทันทีแทนการเฟด */
  var P = null, kept = []; function ramp(v, a, b, ms, end) { clearInterval(v.__fk); var t0 = Date.now(); try { v.volume = a; } catch (e) {} v.__fk = setInterval(function () { var k = Math.min(1, (Date.now() - t0) / ms); try { v.volume = Math.max(0, Math.min(1, a + (b - a) * k)); } catch (e) {} if (k >= 1) { clearInterval(v.__fk); if (end) end(); } }, 30); }
  function away() { kept = []; document.querySelectorAll('video').forEach(function (v) { if (v.paused || v.srcObject || P.contains(v) || v.closest('.rwPrev,#storyViewerModal') || !v.duration) return; var o = v.volume, a = v.closest('article[data-pid]'); kept.push({ v: v, o: o, u: v.dataset.userplay || '', m: v.muted, t: v.currentTime, p: a && a.dataset.pid, b: a && a.parentElement && a.parentElement.id }); if (v.muted) return v.pause(); ramp(v, o, 0, 700, function () { v.pause(); v.volume = o; }); }); }
  /* ฟีดอาจวาดใหม่ระหว่างที่ดูโปรไฟล์: หาคลิปเดิมจากรหัสโพสต์แล้วเล่นต่อที่เวลาเดิม */
  function again(x, n) {
    if (!P.classList.contains('hidden') || document.hidden) return; var v = x.v; if (!v.isConnected) { v = x.p && document.querySelector((x.b ? '#' + CSS.escape(x.b) + ' ' : '') + 'article[data-pid="' + CSS.escape(x.p) + '"] video'); if (!v) return; x.t = Math.max(x.t, x.v.currentTime || 0); x.v = v; v.muted = x.m; try { v.currentTime = x.t; } catch (e) {} }
    var r = v.getBoundingClientRect(); clearInterval(v.__fk); if (!r.height || r.bottom < 60 || r.top > innerHeight - 60) { v.volume = x.o; return; } if (x.u) v.dataset.userplay = x.u; delete v.dataset.userPaused; var p = v.play(); if (!v.muted) ramp(v, n ? Math.min(.35, x.o) : 0, x.o, 900); if (p && p.catch) p.catch(function () { clearInterval(v.__fk); v.volume = x.o; });
    if (n < 4) setTimeout(function () { if (!v.isConnected) again(x, n + 1); }, 420);
  }
  function home() { var K = kept; kept = []; setTimeout(function () { if (!P.classList.contains('hidden')) { kept = K; return; } K.forEach(function (x) { again(x, 0); }); }, 60); }
  (function hook() { P = document.getElementById('memberProfileModal'); if (!P) return setTimeout(hook, 1500); var was = !P.classList.contains('hidden'); new MutationObserver(function () { var on = !P.classList.contains('hidden'); if (on === was) return; was = on; if (on) away(); else home(); }).observe(P, { attributes: true, attributeFilter: ['class'] }); })();
  window.rwOverProfile = function (v) { return !!P && !P.classList.contains('hidden') && !(v && P.contains(v)); };

  /* ---------- หน้าต่างหลบออกจากจอ ---------- */
  var OUT = [
    [{ transform: 'none' }, { transform: 'translateX(-14px) rotate(2deg)', offset: .25 }, { transform: 'translateX(120%) rotate(18deg)', opacity: .4 }],
    [{ transform: 'none' }, { transform: 'translateX(14px) rotate(-2deg)', offset: .25 }, { transform: 'translateX(-120%) rotate(-18deg)', opacity: .4 }],
    [{ transform: 'none' }, { transform: 'translateY(12px) scale(1.02,.97)', offset: .25 }, { transform: 'translateY(-115%) scale(.8)', opacity: .5 }],
    [{ transform: 'perspective(900px)' }, { transform: 'perspective(900px) rotateX(-70deg) translateY(60%) scale(.8)', opacity: 0 }],
    [{ transform: 'perspective(900px)' }, { transform: 'perspective(900px) rotateY(95deg) scale(.75)', opacity: .1 }],
    [{ transform: 'none', borderRadius: '30px' }, { transform: 'scale(.5,1.06)', offset: .45 }, { transform: 'scale(.02,.02)', borderRadius: '50%', opacity: .6 }],
    [{ transform: 'none', filter: 'blur(0)' }, { transform: 'scale(1.25)', filter: 'blur(14px)', opacity: 0 }],
    [{ transform: 'none' }, { transform: 'scale(.92) rotate(-6deg)', offset: .3 }, { transform: 'translate(60%,90%) rotate(48deg) scale(.35)', opacity: .2 }]
  ], SN = [[[420, 0, 1250]], [[1250, 0, 420]], [[500, 0, 1600]], [[900, 0, 300], [300, .12, 180]], [[700, 0, 1050], [1050, .1, 700]], [[1400, 0, 200]], [[600, 0], [900, .06], [1350, .12]], [[800, 0, 1200], [500, .14, 250]]], last = -1;
  window.rwExit = function (b, cb) {
    var fin = 0, end = function () { if (fin++) return; if (cb) cb(); }; if (!b || !b.animate || calm()) return end();
    var i; do { i = Math.floor(Math.random() * OUT.length); } while (i === last); last = i; snd(SN[i]); if (!lite()) { var g = document.createElement('div'); g.className = 'rwXg'; document.body.appendChild(g); setTimeout(function () { g.remove(); }, 520); }
    try { if (navigator.vibrate) navigator.vibrate([8, 20, 12]); } catch (e) {} b.style.pointerEvents = 'none'; var a = b.animate(OUT[i], { duration: 420, easing: 'cubic-bezier(.5,0,.75,.4)', fill: 'forwards' }); a.onfinish = end; setTimeout(end, 560); return i;
  };
  window.rwExit.n = OUT.length;
})();
