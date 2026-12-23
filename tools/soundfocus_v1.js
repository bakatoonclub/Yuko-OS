/* v2.545 ผู้คุมเสียงกลาง: เสียงหลักดังทีละตัว ตัวใหม่มา ตัวเก่าเฟดออก • เพลงโปรไฟล์หลบให้ทุกเสียง แล้วเฟดกลับเมื่อเงียบ
   ครอบ play() ของสื่อทุกตัว ฟีเจอร์ใหม่จึงเข้ากติกาเอง
   ป้าย: el.__rwK = 'bg' (เพลงโปรไฟล์) | 'fx' (เสียงสั้น: พากย์น้อง แจ้งเตือน เรียกเข้า ไม่ไล่ใคร) • el.__rwG = กลุ่มที่เล่นร่วมกันได้ */
(function () {
  if (window.__rwFocus) return; window.__rwFocus = 1;
  var P = HTMLMediaElement.prototype, op = P.play, live = new Set(), OUT = 350, freeAt = 0, storySnd = false, seenEmb = null;
  var canVol = (function () { try { var a = document.createElement('audio'); a.volume = .5; return a.volume === .5; } catch (e) { return false; } })(); /* iPhone ปรับ volume ไม่ได้ */
  var ps = function () { return window.rwPsong; }, kind = function (el) { return el.__rwK || ''; };
  var grp = function (el) { return el.__rwG || (el.closest && el.closest('#storyViewerModal') ? 'story' : ''); };
  function silent(el) {
    if (el.srcObject) return !(el.srcObject.getAudioTracks && el.srcObject.getAudioTracks().length);
    var s = el.currentSrc || el.src; if (!s || s.indexOf('data:audio/wav;base64,UklGRiQAAABXQVZF') === 0) return true;
    return el.tagName === 'VIDEO' && el.readyState >= 2 && (el.mozHasAudio === false || (!!el.audioTracks && el.audioTracks.length === 0) || ('webkitAudioDecodedByteCount' in el && el.currentTime > .6 && el.webkitAudioDecodedByteCount === 0));
  }
  function aud(el) { return !el.paused && !el.ended && !el.muted && !(window.rwMix && window.rwMix.of(el) === 0) && !el.__rwOut && (el.__rwIn || !canVol || el.volume > .01) && !silent(el); }
  function ramp(el, to, ms, done) {
    clearInterval(el.__rwT); if (!canVol) { if (done) done(); return; } var a = el.volume, t0 = Date.now();
    el.__rwT = setInterval(function () { var k = Math.min(1, (Date.now() - t0) / ms); try { el.volume = Math.max(0, Math.min(1, a + (to - a) * k)); } catch (e) {} if (k >= 1) { clearInterval(el.__rwT); if (done) done(); } }, 25);
  }
  function restore(el) { clearInterval(el.__rwT); clearTimeout(el.__rwD); if (el.__rwV != null) { try { el.volume = el.__rwV; } catch (e) {} } el.__rwV = null; el.__rwIn = 0; el.__rwOut = 0; }
  function out(el) {
    if (el.__rwOut) return; if (el.__rwV == null) el.__rwV = el.volume; clearTimeout(el.__rwD); el.__rwIn = 0; el.__rwOut = 1;
    ramp(el, 0, OUT, function () { el.pause(); restore(el); });
  }
  function others(el) { var g = grp(el); return Array.from(live).filter(function (o) { return o !== el && !kind(o) && !o.srcObject && aud(o) && !(g && grp(o) === g); }); }
  function hush(el) { if (canVol && !el.srcObject && el.__rwV == null) { el.__rwV = el.volume; el.__rwIn = 1; el.volume = 0; } }
  /* ตัวใหม่เริ่มมีเสียงจริง → ไล่ตัวเก่า รอจนเงียบ แล้วค่อยเฟดเข้า */
  function claim(el, bgWas) {
    el.__rwA = 1; var o = others(el), emb = document.querySelectorAll('.rwEmb,.rwYtBox');
    if (!el.srcObject) { o.forEach(out); emb.forEach(function (b) { b.remove(); }); document.querySelectorAll('.rwYt.on').forEach(function (c) { c.classList.remove('on'); }); }
    if (o.length || bgWas) hush(el);
    if (el.__rwIn) { clearTimeout(el.__rwD); el.__rwD = setTimeout(function () { if (el.__rwV != null && !el.paused) ramp(el, el.__rwV, 500, function () { el.__rwV = null; el.__rwIn = 0; }); }, OUT); }
  }
  function reg(el) {
    if (el.__rwReg) return; el.__rwReg = 1;
    el.addEventListener('playing', function () { if (el.__rwPend) { var b = el.__rwPend === 2; el.__rwPend = 0; if (aud(el)) claim(el, b); else if (el.__rwIn) restore(el); } });
    el.addEventListener('pause', function () { el.__rwA = 0; el.__rwPend = 0; if (el.__rwIn || el.__rwOut) restore(el); });
    el.addEventListener('volumechange', function () { if (el.muted) el.__rwA = 0; else if (!kind(el) && !el.__rwA && !el.__rwPend && !el.__rwIn && aud(el)) { var b = bgOn(); hold(); claim(el, b); } });
  }
  var bgOn = function () { return !!(ps() && ps().playing()); };
  function hold() { freeAt = Date.now(); if (ps()) ps().hold(); }
  function begin(el) {
    reg(el); live.add(el); if (el.__rwOut) restore(el); if (kind(el) || el.muted || silent(el) || el.__rwA) return;
    var b = bgOn(); el.__rwPend = b ? 2 : 1; if (b || others(el).length) hush(el); hold();
  }
  P.play = function () {
    var el = this; if (el.paused || el.__rwOut) begin(el);
    var r = op.apply(el, arguments); if (r && r.catch) r.catch(function () { if (el.paused) { el.__rwPend = 0; restore(el); } }); return r;
  };
  document.addEventListener('play', function (e) { var el = e.target; if (el instanceof HTMLMediaElement && !el.__rwPend && !el.__rwA) { begin(el); if (el.readyState > 2 && el.__rwPend) { var b = el.__rwPend === 2; el.__rwPend = 0; if (aud(el)) claim(el, b); } } }, true);
  var shown = function (id) { var m = document.getElementById(id); return !!m && !m.classList.contains('hidden') && m.getClientRects().length > 0; };
  setInterval(function () {
    var fg = false, fx = false; live.forEach(function (el) { if (el.paused && !el.__rwPend) { live.delete(el); return; } if (kind(el) === 'bg') return; if (aud(el) || (el.__rwPend && !el.muted)) { if (kind(el) === 'fx') fx = true; else fg = true; } });
    if (window.__rwPetTalk) fx = true; var emb = document.querySelector('.rwEmb iframe,.rwYtBox iframe'); if (emb && emb !== seenEmb) live.forEach(function (o) { if (!kind(o) && !o.srcObject && aud(o)) out(o); }); seenEmb = emb;
    live.forEach(function (el) { if (el.__rwIn && !el.__rwPend && !el.paused) { el.__rwN = (el.__rwN || 0) + 1; if (el.__rwN > 9) { el.__rwN = 0; restore(el); } } else el.__rwN = 0; }); /* v2.561 เสียงที่ถูกหรี่ค้างเกิน 3 วิ คืนระดับเดิม */
    var st = shown('storyViewerModal'); if (!st) storySnd = false; else if (fg || document.getElementById('svMusic') || document.querySelector('#svBody video')) storySnd = true; /* หลบตลอดที่ดู Story มีเสียง แม้หยุดชั่วคราว */
    if (fg || emb || storySnd || document.querySelector('#rwMplay,#rwTrim,#rwMusPick,#rwVo') || document.getElementById('rwSndSheet') || ringing || shown('storyEditorModal') || shown('callOverlay')) hold();
    else if (ps() && Date.now() - freeAt > 900) ps().release();
    if (ps()) ps().duck(fx);
    if (canVol) live.forEach(function (o) { if (kind(o) || o.srcObject || o.__rwIn || o.__rwOut) return; if (fx && o.__rwDk == null && aud(o)) { o.__rwDk = o.volume; ramp(o, o.volume * .3, 200); } else if (!fx && o.__rwDk != null) { var v = o.__rwDk; o.__rwDk = null; ramp(o, v, 350); } }); /* น้องพูด: เสียงหลักเบาลง */
  }, 300);
  var zc = document.createElement('style'); zc.id = 'rwStZ'; zc.textContent = '#memberProfileModal:not(.hidden)~#storyViewerModal,html.uiMember #storyViewerModal{z-index:9400}'; document.head.appendChild(zc); /* Story เปิดจากโปรไฟล์ต้องอยู่เหนือโปรไฟล์ */
  /* มีเพลง/คลิปหลักเล่นอยู่ → เสียงเอฟเฟกต์สังเคราะห์ทุกตัวเงียบ (ปุ่ม แจ้งเตือน) • ยกเว้นเสียงของน้อง สายเรียกเข้าและตอนลองเสียงในหน้าตั้งค่า */
  var ringing = false, petAt = false, PETUI = '#rwPh,#rwPlay,#rwPf,#rwBag,#rwMk,#rwMkPv,#rwPetPnl,#rwArena,#rwAr,#rwMg,.rwMg,#rwWd';
  window.rwPetSnd = function () { petAt = true; setTimeout(function () { petAt = false; }, 0); }; /* เสียงของน้องดังได้เสมอ: เรียกก่อนสร้างเสียง */
  function quiet() { return !ringing && !petAt && !document.querySelector('#rwSndSheet,' + PETUI) && (bgOn() || Array.from(live).some(function (o) { return kind(o) !== 'fx' && aud(o); })); }
  try { var O = OscillatorNode.prototype, os = O.start; O.start = function () { if (quiet()) { try { this.disconnect(); } catch (e) {} } return os.apply(this, arguments); }; } catch (e) {}
  if (window.rwRing) { var r0 = window.rwRing; window.rwRing = { start: function () { ringing = true; window.rwFocus.clear(); hold(); return r0.start(); }, stop: function () { ringing = false; return r0.stop(); } }; }
  /* ผู้ใช้กดเล่นเพลงโปรไฟล์เอง → ตัวอื่นหลบให้ */
  window.rwFocus = { quiet: quiet, clear: function () { live.forEach(function (o) { if (!kind(o) && !o.srcObject && aud(o)) out(o); }); document.querySelectorAll('.rwEmb,.rwYtBox').forEach(function (b) { b.remove(); }); freeAt = 0; }, playing: function () { return Array.from(live).filter(aud); } };
})();
