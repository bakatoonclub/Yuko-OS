/* v2.502 การ์ดวิดีโอ (Reels • ไทม์ไลน์ • โปรไฟล์): แถบควบคุมชุดเดียว ไม่ซ้อนกับของเครื่อง + กรอแบบมีภาพตัวอย่าง ปล่อยแล้วเล่น
   ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwVcard) return; window.__rwVcard = 1;
  var LIST = '#rwReelsList article video, #pfTimelinePosts article video, #mpPostsList article video';
  var clamp = function (n, a, b) { return Math.min(b, Math.max(a, n)); };
  var fmt = function (s, d) { s = Math.max(0, s || 0); var m = Math.floor(s / 60), r = s - m * 60; return m + ':' + (r < 10 ? '0' : '') + (d ? r.toFixed(1) : Math.floor(r)); };
  var st = document.createElement('style'); st.id = 'rwVcCss'; st.textContent =
    '.rwVc{position:relative!important;border-radius:22px!important;overflow:hidden;background:#05070d!important;border:1px solid rgba(255,255,255,.1)!important;box-shadow:0 18px 40px -18px rgba(0,0,0,.9),0 0 0 1px rgba(139,92,246,.12)}' +
    '.rwVc video{display:block;width:100%;border-radius:0!important;box-shadow:none!important;margin:0 auto}' +
    '.rwVc [data-vsnd],.rwVc .rwVb{display:none!important}' +
    '.rwVc .vcHit{position:absolute;inset:0;z-index:2;cursor:pointer;touch-action:manipulation}' +
    '.rwVc .vcBig{position:absolute;left:50%;top:50%;translate:-50% -50%;width:66px;height:66px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:26px;color:#fff;background:rgba(15,23,42,.55);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.45);pointer-events:none;transition:opacity .2s,scale .2s}' +
    '.rwVc.playing .vcBig{opacity:0;scale:1.25}' +
    '.rwVc .vcUi{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:30px 12px 10px;background:linear-gradient(180deg,transparent,rgba(2,6,23,.82));color:#fff;transition:opacity .25s,transform .25s}' +
    '.rwVc.idle .vcUi{opacity:0;transform:translateY(10px);pointer-events:none}' +
    '.rwVc .vcSk{position:relative;height:28px;cursor:pointer;touch-action:none}.rwVc .vcSk:before,.rwVc .vcSk i,.rwVc .vcSk u{content:"";position:absolute;left:0;top:12px;height:4px;border-radius:99px;transition:height .15s,top .15s}.rwVc .vcSk:before{width:100%;background:rgba(255,255,255,.25)}.rwVc .vcSk u{background:rgba(255,255,255,.35);width:0}.rwVc .vcSk i{width:0;background:linear-gradient(90deg,#8b5cf6,#ec4899)}.rwVc .vcSk i:after{content:"";position:absolute;right:-7px;top:50%;translate:0 -50%;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 10px rgba(236,72,153,.9)}.rwVc .vcSk.drag:before,.rwVc .vcSk.drag i,.rwVc .vcSk.drag u{top:10px;height:8px}' +
    '.rwVc .vcRow{display:flex;align-items:center;gap:8px}.rwVc .vcRow button{position:static!important;flex:none;min-width:38px;height:38px;width:auto!important;padding:0 9px;border-radius:99px!important;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:800;color:#fff;background:rgba(255,255,255,.14)!important}.rwVc .vcTm{font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}.rwVc .vcSp{flex:1}' +
    '.rwVc [data-cqm]{top:auto!important;bottom:58px!important;max-height:70%;overflow-y:auto}' +
    '.rwPrev{position:absolute;bottom:34px;z-index:20;width:auto;translate:-50% 0;border-radius:10px;overflow:hidden;background:#000;border:1.5px solid #fff;box-shadow:0 8px 20px rgba(0,0,0,.7);pointer-events:none;display:none}.rwPrev.on{display:block}.rwPrev video{display:block;width:104px;height:64px;min-height:0!important;max-height:104px!important;object-fit:cover;background:#000;border-radius:0!important}.rwPrev b{display:block;text-align:center;font-size:11px;padding:2px 6px;color:#fff;background:#0f172a;font-variant-numeric:tabular-nums}.rwPrev small{display:block;text-align:center;font-size:9px;padding:0 0 3px;color:#94a3b8;background:#0f172a}';
  document.head.appendChild(st);

  /* ภาพตัวอย่างตอนกรอ: วิดีโอเงาอีกตัวเลื่อนไปยังเวลาที่ชี้ (ไม่ใช้โควตาแปลงไฟล์ของ Cloud) */
  function preview(host, main) {
    var box = document.createElement('div'); box.className = 'rwPrev'; box.innerHTML = '<video muted playsinline preload="auto"></video><b></b>';
    host.appendChild(box); var pv = box.querySelector('video'), lab = box.querySelector('b'), want = 0;
    var go = function () { if (pv.readyState >= 1 && !pv.seeking && Math.abs(pv.currentTime - want) > 0.05) { try { pv.currentTime = want; } catch (e) {} } };
    pv.addEventListener('seeked', go); pv.addEventListener('loadedmetadata', go);
    pv.addEventListener('loadedmetadata', function () { var a = pv.videoWidth, b = pv.videoHeight; if (!a || !b) return; var k = Math.min(104 / a, 96 / b); pv.style.setProperty('width', Math.max(54, Math.round(a * k)) + 'px', 'important'); pv.style.setProperty('height', Math.round(b * k) + 'px', 'important'); });
    return {
      show: function (t, x) {
        var src = main.currentSrc || main.getAttribute('src') || ''; if (src && pv.getAttribute('src') !== src) { pv.src = src; pv.load(); }
        want = t; lab.textContent = fmt(t, true); box.classList.add('on');
        var w = host.clientWidth || 300; box.style.left = clamp(x, 56, Math.max(56, w - 56)) + 'px'; go();
      },
      hide: function () { box.classList.remove('on'); }
    };
  }
  window.rwVPrev = preview;

  function card(v) {
    if (v.dataset.rwVc || v.closest('.rwPrev')) return;
    var host = v.closest('.y-media1') || v.parentElement; if (!host || host.querySelectorAll('video:not(.rwPrev video)').length !== 1) return;
    v.dataset.rwVc = '1'; v.dataset.rwVb = '1'; v.removeAttribute('controls'); v.playsInline = true; host.classList.add('rwVc');
    var hit = document.createElement('div'); hit.className = 'vcHit'; hit.innerHTML = '<span class="vcBig">▶</span>';
    var ui = document.createElement('div'); ui.className = 'vcUi';
    ui.innerHTML = '<div class="vcSk" role="slider" aria-label="เลื่อนเวลาคลิป"><u></u><i></i></div><div class="vcRow"><button type="button" data-a="pp" aria-label="เล่นหรือหยุด">▶</button><span class="vcTm">0:00 / 0:00</span><span class="vcSp"></span><button type="button" data-a="mu" aria-label="เสียง">🔇</button><button type="button" data-a="sp" aria-label="ความเร็ว">1×</button><button type="button" data-a="fs" aria-label="เต็มจอ">⛶</button></div>';
    host.appendChild(hit); host.appendChild(ui);
    var sk = ui.querySelector('.vcSk'), fill = sk.querySelector('i'), buf = sk.querySelector('u'), tm = ui.querySelector('.vcTm'), pp = ui.querySelector('[data-a="pp"]'), mu = ui.querySelector('[data-a="mu"]');
    var prev = preview(ui, v), drag = null, idleT = 0, SPD = [1, 1.25, 1.5, 2, 0.5], si = 0;
    var dur = function () { return isFinite(v.duration) ? v.duration : 0; };
    var wake = function () { host.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(function () { if (!v.paused && !drag && !host.querySelector('[data-cqm]')) host.classList.add('idle'); }, 2800); };
    var paint = function () {
      var d = dur(), t = drag ? drag.t : v.currentTime; fill.style.width = (d ? t / d * 100 : 0) + '%';
      try { if (d && v.buffered.length) buf.style.width = Math.min(100, v.buffered.end(v.buffered.length - 1) / d * 100) + '%'; } catch (e) {}
      tm.textContent = fmt(t) + ' / ' + fmt(d); pp.textContent = v.paused ? '▶' : '⏸'; mu.textContent = v.muted ? '🔇' : '🔊'; host.classList.toggle('playing', !v.paused);
      var gear = host.querySelector('button[title="คุณภาพวิดีโอ"]'); if (gear && gear.parentNode !== mu.parentNode) mu.parentNode.insertBefore(gear, ui.querySelector('[data-a="fs"]'));
    };
    ['timeupdate', 'play', 'pause', 'loadedmetadata', 'durationchange', 'seeked', 'volumechange', 'progress'].forEach(function (e) { v.addEventListener(e, paint); });
    v.addEventListener('play', wake); v.addEventListener('pause', function () { clearTimeout(idleT); host.classList.remove('idle'); });
    var toggle = function () { if (v.paused) { delete v.dataset.userPaused; v.dataset.userplay = '1'; v.play().catch(function () {}); } else { v.dataset.userPaused = '1'; delete v.dataset.userplay; v.pause(); } wake(); };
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
      if (a === 'fs') { try { if (document.fullscreenElement) document.exitFullscreen(); else if (host.requestFullscreen) host.requestFullscreen(); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); } catch (er) {} }
    });
    var at = function (e) {
      var r = sk.getBoundingClientRect(), d = dur(), fine = r.top - e.clientY > 45;
      if (fine) drag.t = clamp(drag.t + (e.clientX - drag.x) / r.width * d * 0.15, 0, d); else drag.t = clamp((e.clientX - r.left) / r.width, 0, 1) * d;
      drag.x = e.clientX; prev.show(drag.t, r.left - ui.getBoundingClientRect().left + (d ? drag.t / d : 0) * r.width); paint();
    };
    sk.addEventListener('pointerdown', function (e) {
      e.stopPropagation(); e.preventDefault(); if (!dur()) { v.preload = 'auto'; v.load(); return; }
      drag = { t: v.currentTime, x: e.clientX, was: !v.paused }; try { sk.setPointerCapture(e.pointerId); } catch (x) {} sk.classList.add('drag'); clearTimeout(idleT); v.pause(); at(e);
    });
    sk.addEventListener('pointermove', function (e) { if (drag) at(e); });
    var end = function (cancel) {
      if (!drag) return; var g = drag; drag = null; sk.classList.remove('drag'); prev.hide();
      if (!cancel) { try { v.currentTime = g.t; } catch (x) {} }
      if (!cancel || g.was) { delete v.dataset.userPaused; v.dataset.userplay = '1'; v.play().catch(function () {}); }
      paint(); wake();
    };
    sk.addEventListener('pointerup', function () { end(false); });
    sk.addEventListener('pointercancel', function () { end(true); });
    paint();
  }
  function scan() { document.querySelectorAll(LIST).forEach(function (v) { try { card(v); } catch (e) {} }); }
  var t = 0; new MutationObserver(function () { clearTimeout(t); t = setTimeout(scan, 60); }).observe(document.body, { childList: true, subtree: true });
  scan();
})();
