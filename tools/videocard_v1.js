/* v2.502 การ์ดวิดีโอ (Reels • ไทม์ไลน์ • โปรไฟล์): แถบควบคุมชุดเดียว ไม่ซ้อนกับของเครื่อง + กรอแบบมีภาพตัวอย่าง ปล่อยแล้วเล่น
   ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwVcard) return; window.__rwVcard = 1;
  /* v2.584 ทุกที่ที่มีคลิป: ฟีด Reels โปรไฟล์ แชตส่วนตัว แชตกลุ่ม แชตโลก (Story และเครื่องเล่นเต็มมีแถบของตัวเอง) */
  var FEEDS = '#feedPostsList,#rwReelsList,#pfTimelinePosts,#mpPostsList', SKIP = '.rwPrev,#svBody,#rwVp,.yc-list,[data-elist],#storyEditorModal,#feedMediaPreviewInner';
  var fitFor = function (v) { if (v.classList.contains('yc-vid') || v.closest(SKIP)) return false; if (v.closest(FEEDS)) return !!v.closest('article'); return v.hasAttribute('controls') && /^https:/.test(v.getAttribute('src') || v.dataset.rwsrc || ''); };
  var ICO = { p: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.8l-11-6.8A1 1 0 0 0 8 5.2z"/></svg>', s: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>', g: '<svg class="ln" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/></svg>', v: '<svg class="ln" viewBox="0 0 24 24" aria-hidden="true"><path class="f" d="M4 9.5v5h3.4L12 18.6V5.4L7.4 9.5z"/><path d="M15.6 9a4.2 4.2 0 0 1 0 6M18.2 6.4a8 8 0 0 1 0 11.2"/></svg>', m: '<svg class="ln" viewBox="0 0 24 24" aria-hidden="true"><path class="f" d="M4 9.5v5h3.4L12 18.6V5.4L7.4 9.5z"/><path d="M16 9.6l4.8 4.8M20.8 9.6L16 14.4"/></svg>', f: '<svg class="ln" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.6 4H6a2 2 0 0 0-2 2v2.6M15.4 4H18a2 2 0 0 1 2 2v2.6M8.6 20H6a2 2 0 0 1-2-2v-2.6M15.4 20H18a2 2 0 0 0 2-2v-2.6"/></svg>', b: '<svg class="ln" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.5 7L6 12l5.5 5M18 7l-5.5 5L18 17"/></svg>', n: '<svg class="ln" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.5 7L18 12l-5.5 5M6 7l5.5 5L6 17"/></svg>' }, ico = function (e, on) { var k = on ? 's' : 'p'; if (e.__i !== k) { e.__i = k; e.innerHTML = ICO[k]; } };
  function icn(e, k) { if (e.__i !== k) { e.__i = k; e.innerHTML = ICO[k]; } }
  var clamp = function (n, a, b) { return Math.min(b, Math.max(a, n)); };
  var fmt = function (s, d) { s = Math.max(0, s || 0); var m = Math.floor(s / 60), r = s - m * 60; return m + ':' + (r < 10 ? '0' : '') + (d ? r.toFixed(1) : Math.floor(r)); };
  var st = document.createElement('style'); st.id = 'rwVcCss'; st.textContent =
    '.rwVc{position:relative!important;border-radius:22px!important;overflow:hidden;background:#05070d!important;border:1px solid rgba(255,255,255,.1)!important;box-shadow:0 18px 40px -18px rgba(0,0,0,.9),0 0 0 1px rgba(139,92,246,.12)}' +
    '.rwVc video{display:block;width:100%;border-radius:0!important;box-shadow:none!important;margin:0 auto}' +
    '.rwVc [data-vsnd],.rwVc .rwVb{display:none!important}' +
    '.rwVc .vcHit{position:absolute;inset:0;z-index:2;cursor:pointer;touch-action:manipulation}' +
    '.rwVc .vcBig{position:absolute;left:50%;top:50%;translate:-50% -50%;width:68px;height:68px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(150deg,rgba(255,255,255,.42),rgba(255,255,255,.12));-webkit-backdrop-filter:blur(12px) saturate(1.5);backdrop-filter:blur(12px) saturate(1.5);box-shadow:inset 0 1px 1px rgba(255,255,255,.8),inset 0 -3px 8px rgba(2,6,23,.25),0 8px 26px rgba(2,6,23,.45);pointer-events:none;transition:opacity .2s,scale .2s}' +
    '.rwVc svg{width:22px;height:22px;fill:#fff;pointer-events:none}.rwVc svg.ln{fill:none!important;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.rwVc svg .f{fill:#fff}.rwVc .vcBig svg{width:32px;height:32px}:is(.rwVc.playing,.rwVc.scrub) .vcBig{opacity:0;scale:1.25}' +
    '.rwVc .vcUi{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:30px 12px 10px;background:linear-gradient(180deg,transparent,rgba(2,6,23,.82));color:#fff;transition:opacity .25s,transform .25s}' +
    '.rwVc.idle .vcUi{opacity:0;transform:translateY(10px);pointer-events:none}' +
    /* v2.584 หลอดแก้วโค้งมน: หนาขึ้นตอนรูด หัวจับยืดตามความเร็วนิ้ว */
    '.rwVc .vcSk{position:relative;height:32px;margin:0 4px;cursor:pointer;touch-action:none}.rwVc .vcSk:before,.rwVc .vcSk>i,.rwVc .vcSk>u{content:"";position:absolute;left:0;top:11px;height:10px;border-radius:99px;transition:height .22s cubic-bezier(.2,1.6,.4,1),top .22s cubic-bezier(.2,1.6,.4,1)}.rwVc .vcSk:before{width:100%;background:linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,.14));box-shadow:inset 0 1px 1px rgba(255,255,255,.65),inset 0 -2px 4px rgba(2,6,23,.3),0 2px 8px rgba(2,6,23,.35);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}.rwVc .vcSk>u{background:rgba(255,255,255,.26);width:0}.rwVc .vcSk>i{width:0;min-width:10px;background:linear-gradient(90deg,#22d3ee,#8b5cf6 55%,#f472b6);box-shadow:inset 0 1px 1px rgba(255,255,255,.75),0 0 12px rgba(236,72,153,.5)}.rwVc .vcSk>i:after{content:"";position:absolute;right:-9px;top:50%;translate:0 -50%;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff 0 30%,rgba(255,255,255,.72) 62%,rgba(244,114,182,.6));box-shadow:0 2px 10px rgba(2,6,23,.5),inset 0 0 0 1px rgba(255,255,255,.9);transform:scaleX(var(--sx,1)) scaleY(var(--sy,1));transition:transform .18s,width .22s cubic-bezier(.2,1.6,.4,1),height .22s cubic-bezier(.2,1.6,.4,1)}' +
    '.rwVc .vcSk.drag:before,.rwVc .vcSk.drag>i,.rwVc .vcSk.drag>u{top:7px;height:18px}.rwVc .vcSk.drag>i{background-size:220% 100%;animation:vcFl 1.1s linear infinite;box-shadow:inset 0 1px 1px rgba(255,255,255,.8),0 0 22px rgba(236,72,153,.85)}@keyframes vcFl{to{background-position:-220% 0}}.rwVc .vcSk.drag>i:after{width:28px;height:28px;right:-13px}.rwVc .vcSk.pop>i:before{content:"";position:absolute;right:-9px;top:50%;translate:0 -50%;width:20px;height:20px;border-radius:50%;border:2px solid #fff;animation:vcPp .5s ease-out forwards}@keyframes vcPp{to{scale:3.2;opacity:0}}@media(prefers-reduced-motion:reduce){.rwVc .vcSk.drag>i,.rwVc .vcSk.pop>i:before{animation:none}}' +
    '.rwVcW{display:block;width:100%;margin-top:4px}.rwVc.sm .vcUi{padding:22px 6px 6px}.rwVc.sm .vcRow{gap:5px}.rwVc.sm [data-a="sp"],.rwVc.sm .vcRow>[title]{display:none!important}.rwVc.sm .vcTm{font-size:11px}.rwVc.sm .vcBig{width:52px;height:52px}#rwVp .sk{height:12px!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.6),inset 0 -2px 4px rgba(2,6,23,.3)}#rwVp .sk::-webkit-slider-thumb{width:22px!important;height:22px!important;background:radial-gradient(circle at 34% 28%,#fff 0 35%,rgba(255,255,255,.75) 70%,var(--vc))!important}' +
    '.rwVc .vcRow{display:flex;align-items:center;gap:8px}.rwVc .vcRow button{position:static!important;flex:none;min-width:38px;height:38px;width:auto!important;padding:0 9px;border-radius:99px!important;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:800;color:#fff;background:rgba(255,255,255,.14)!important}.rwVc .vcTm{font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}.rwVc .vcSp{flex:1}' +
    '.rwVc [data-cqm]{top:auto!important;bottom:58px!important;max-height:70%;overflow-y:auto}' +
    '.rwPrev{position:absolute;bottom:42px;z-index:20;width:auto;translate:-50% 0;border-radius:16px;overflow:hidden;background:#000;box-shadow:0 0 0 2px rgba(255,255,255,.85),0 10px 24px rgba(0,0,0,.6);pointer-events:none;opacity:0;visibility:hidden;transform:translateY(14px) scale(.6);transform-origin:50% 100%;transition:transform .28s cubic-bezier(.2,1.6,.4,1),opacity .16s,visibility .16s}.rwPrev.on{opacity:1;visibility:visible;transform:rotate(var(--tl,0deg))}.rwPrev video{display:block;width:88px;height:56px;min-height:0!important;max-height:88px!important;object-fit:cover;background:#000;border-radius:0!important}.rwPrev b{position:absolute;left:0;right:0;bottom:0;text-align:center;font-size:11.5px;padding:8px 4px 3px;color:#fff;white-space:nowrap;background:linear-gradient(180deg,transparent,rgba(2,6,23,.85));font-variant-numeric:tabular-nums}@media(prefers-reduced-motion:reduce){.rwPrev{transition:none}}';
  document.head.appendChild(st);

  /* ภาพตัวอย่างตอนกรอ: วิดีโอเงาอีกตัวเลื่อนไปยังเวลาที่ชี้ (ไม่ใช้โควตาแปลงไฟล์ของ Cloud) */
  function preview(host, main, heat) {
    var box = document.createElement('div'); box.className = 'rwPrev'; box.innerHTML = '<video muted playsinline preload="auto"></video><b></b>';
    host.appendChild(box); var pv = box.querySelector('video'), lab = box.querySelector('b'), want = 0;
    var go = function () { if (pv.readyState >= 1 && !pv.seeking && Math.abs(pv.currentTime - want) > 0.05) { try { pv.currentTime = want; } catch (e) {} } };
    pv.addEventListener('seeked', go); pv.addEventListener('loadedmetadata', go);
    pv.addEventListener('loadedmetadata', function () { var a = pv.videoWidth, b = pv.videoHeight; if (!a || !b) return; var k = Math.min(88 / a, 84 / b); pv.style.setProperty('width', Math.max(48, Math.round(a * k)) + 'px', 'important'); pv.style.setProperty('height', Math.round(b * k) + 'px', 'important'); });
    return {
      show: function (t, x) {
        var src = main.currentSrc || main.getAttribute('src') || ''; if (src && pv.getAttribute('src') !== src) { pv.src = src; pv.load(); }
        want = t; lab.textContent = (heat && heat.near(t) ? '🔥 คนดูเยอะ ' : '') + fmt(t, true); box.classList.add('on');
        var w = host.clientWidth || 300; box.style.left = clamp(x, 56, Math.max(56, w - 56)) + 'px'; go();
      },
      hide: function () { box.classList.remove('on'); }
    };
  }
  window.rwVPrev = preview;

  function card(v) {
    if (v.dataset.rwVc || v.closest('.rwPrev')) return;
    var host = v.closest('.y-media1') || (v.closest(FEEDS) && v.parentElement); if (host && host.querySelectorAll('video:not(.rwPrev video)').length !== 1) return;
    if (!host) { host = document.createElement('div'); host.className = 'rwVcW'; v.parentNode.insertBefore(host, v); host.appendChild(v); }
    v.dataset.rwVc = '1'; v.dataset.rwVb = '1'; v.removeAttribute('controls'); v.playsInline = true; host.classList.add('rwVc'); var size = function () { host.classList.toggle('sm', host.clientWidth > 0 && host.clientWidth < 290); }; size(); v.addEventListener('loadedmetadata', size); v.addEventListener('play', size);
    var hit = document.createElement('div'); hit.className = 'vcHit'; hit.innerHTML = '<span class="vcBig">' + ICO.p + '</span>';
    var ui = document.createElement('div'); ui.className = 'vcUi';
    ui.innerHTML = '<div class="vcSk" role="slider" aria-label="เลื่อนเวลาคลิป"><u></u><i></i></div><div class="vcRow"><button type="button" data-a="pp" aria-label="เล่นหรือหยุด"></button><span class="vcTm">0:00 / 0:00</span><span class="vcSp"></span><button type="button" data-a="mu" aria-label="เสียง"></button><button type="button" data-a="sp" aria-label="ความเร็ว">1×</button><button type="button" data-a="fs" aria-label="เต็มจอ">' + ICO.f + '</button></div>';
    host.appendChild(hit); host.appendChild(ui);
    var sk = ui.querySelector('.vcSk'), fill = sk.querySelector('i'), buf = sk.querySelector('u'), tm = ui.querySelector('.vcTm'), pp = ui.querySelector('[data-a="pp"]'), mu = ui.querySelector('[data-a="mu"]');
    var heat = window.rwHeat && window.rwHeat.attach(v, sk), prev = preview(ui, v, heat), drag = null, idleT = 0, SPD = [1, 1.25, 1.5, 2, 0.5], si = 0;
    var dur = function () { return isFinite(v.duration) ? v.duration : 0; };
    var wake = function () { host.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(function () { if (!v.paused && !drag && !host.querySelector('[data-cqm]')) host.classList.add('idle'); }, 2800); };
    var paint = function () {
      var d = dur(), t = drag ? drag.t : v.currentTime; fill.style.width = (d ? t / d * 100 : 0) + '%';
      try { if (d && v.buffered.length) buf.style.width = Math.min(100, v.buffered.end(v.buffered.length - 1) / d * 100) + '%'; } catch (e) {}
      tm.textContent = fmt(t) + ' / ' + fmt(d); ico(pp, !v.paused); icn(mu, v.muted ? 'm' : 'v'); host.classList.toggle('playing', !v.paused);
      var gear = host.querySelector('button[title="คุณภาพวิดีโอ"]'); if (gear) icn(gear, 'g'); if (gear && gear.parentNode !== mu.parentNode) mu.parentNode.insertBefore(gear, ui.querySelector('[data-a="fs"]'));
    };
    ['timeupdate', 'play', 'pause', 'loadedmetadata', 'durationchange', 'seeked', 'volumechange', 'progress'].forEach(function (e) { v.addEventListener(e, paint); });
    /* v2.584 หลอดวิ่งลื่นทุกเฟรม (เดิมขยับแค่ 4 ครั้งต่อวินาที) */
    var run = 0, flow = function () { run = 0; if (v.paused || !host.isConnected || document.hidden) return; if (!drag && !host.classList.contains('idle')) { var d = dur(); if (d) fill.style.width = (v.currentTime / d * 100).toFixed(3) + '%'; if (heat) heat.tick(); } run = requestAnimationFrame(flow); }, go = function () { if (!run) run = requestAnimationFrame(flow); }; ['play', 'playing', 'seeked'].forEach(function (e) { v.addEventListener(e, go); });
    v.addEventListener('play', wake); v.addEventListener('pause', function () { clearTimeout(idleT); host.classList.remove('idle'); });
    var toggle = function () { if (v.paused) { delete v.dataset.userPaused; v.dataset.userplay = '1'; v.play().catch(function () {}); } else { v.dataset.userPaused = '1'; delete v.dataset.userplay; v.pause(); } wake(); };
    host.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') wake(); }); /* เมาส์ชี้คลิป = แถบโผล่ รูดได้เลย */
    var lastTap = 0, tapT = 0;
    hit.addEventListener('click', function (e) {
      e.stopPropagation(); var r = hit.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, now = Date.now();
      if (now - lastTap < 300 && (x < 0.35 || x > 0.65)) { clearTimeout(tapT); lastTap = 0; v.currentTime = clamp(v.currentTime + (x < 0.5 ? -10 : 10), 0, dur() || 0); wake(); return; }
      lastTap = now; clearTimeout(tapT);
      if (host.classList.contains('idle')) { wake(); return; }
      tapT = setTimeout(toggle, 220);
    });
    ui.addEventListener('click', function (e) {
      e.stopPropagation(); var b = e.target.closest('[data-a]'); if (!b) return; var a = b.getAttribute('data-a'); wake();
      if (a === 'pp') return toggle();
      if (a === 'mu') {
        var feedBtn = host.querySelector('[data-vsnd]'), tap = host.parentElement && host.parentElement.querySelector('.rw-unm');
        if (feedBtn) feedBtn.click(); else if (v.muted && tap) tap.click(); else v.muted = !v.muted;
        setTimeout(paint, 80); return;
      }
      if (a === 'sp') { if (window.rwPerk && window.rwPerk('video_speed') && SPD.length === 5) SPD.push(3, 0.25); si = (si + 1) % SPD.length; v.playbackRate = SPD[si]; b.textContent = SPD[si] + '×'; return; }
      if (a === 'fs' && window.rwVideoPlayer) return window.rwVideoPlayer.from(v); if (a === 'fs') { try { if (document.fullscreenElement) document.exitFullscreen(); else if (host.requestFullscreen) host.requestFullscreen(); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); } catch (er) {} }
    });
    var at = function (e) {
      var r = sk.getBoundingClientRect(), d = dur(), fine = r.top - e.clientY > 45;
      if (fine) drag.t = clamp(drag.t + (e.clientX - drag.x) / r.width * d * 0.15, 0, d); else drag.t = clamp((e.clientX - r.left) / r.width, 0, 1) * d;
      var dx = e.clientX - drag.x, sp = Math.min(1, Math.abs(dx) / 26); sk.style.setProperty('--sx', (1 + sp * .5).toFixed(2)); sk.style.setProperty('--sy', (1 - sp * .28).toFixed(2)); ui.querySelector('.rwPrev').style.setProperty('--tl', clamp(dx * .7, -11, 11).toFixed(1) + 'deg'); clearTimeout(drag.st); drag.st = setTimeout(function () { sk.style.setProperty('--sx', 1); sk.style.setProperty('--sy', 1); var q = ui.querySelector('.rwPrev'); if (q) q.style.setProperty('--tl', '0deg'); }, 90);
      drag.x = e.clientX; prev.show(drag.t, r.left - ui.getBoundingClientRect().left + (d ? drag.t / d : 0) * r.width); paint();
    };
    sk.addEventListener('pointerdown', function (e) {
      e.stopPropagation(); e.preventDefault(); if (!dur()) { v.preload = 'auto'; v.load(); return; }
      drag = { t: v.currentTime, x: e.clientX, was: !v.paused }; try { sk.setPointerCapture(e.pointerId); } catch (x) {} sk.classList.add('drag'); host.classList.add('scrub'); clearTimeout(idleT); v.pause(); at(e);
    });
    sk.addEventListener('pointermove', function (e) { if (drag) at(e); });
    var end = function (cancel) {
      if (!drag) return; var g = drag; drag = null; sk.classList.remove('drag'); host.classList.remove('scrub'); sk.classList.add('pop'); setTimeout(function () { sk.classList.remove('pop'); }, 520); prev.hide();
      if (!cancel) { try { v.currentTime = g.t; } catch (x) {} }
      if (!cancel || g.was) { delete v.dataset.userPaused; v.dataset.userplay = '1'; v.play().catch(function () {}); }
      paint(); wake();
    };
    sk.addEventListener('pointerup', function () { end(false); });
    sk.addEventListener('pointercancel', function () { end(true); });
    paint();
  }
  function scan() { document.querySelectorAll('video:not([data-rw-vc])').forEach(function (v) { try { if (fitFor(v)) card(v); } catch (e) {} }); }
  var t = 0; new MutationObserver(function () { if (!t) t = setTimeout(function () { t = 0; scan(); }, 60); /* ไม่เลื่อนเวลาออกไปเรื่อยๆ: หน้าที่ขยับตลอดก็ยังได้แต่งการ์ด */ }).observe(document.body, { childList: true, subtree: true });
  scan();
})();
