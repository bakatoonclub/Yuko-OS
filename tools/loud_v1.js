/* v2.596 ความดังเท่ากันทั้งแอป −14 LUFS (มาตรฐานสตรีมมิง): เพลงในโพสต์ สตอรี่ โน้ต โปรไฟล์ เสียงน้อง คลิป
   วัดจากไฟล์จริงครั้งเดียวต่อไฟล์ แล้วแบ่งค่าให้ทุกเครื่องผ่าน Worker (op lufs) • ไม่แก้ไฟล์ต้นฉบับ
   คอม/Android: คูณเข้า volume ของตัวเล่น (โค้ดเดิมที่ปรับ volume ไม่รู้ตัว) • iPhone ปรับ volume ไม่ได้ → เสียงล้วนใช้ลิงก์ Cloudinary ที่ปรับเดซิเบลมาแล้ว คลิปวิดีโอบน iPhone ยังดังตามไฟล์
   ตัวเล่นที่คุมเองด้วย gain (หน้าต่างเพลง): ตั้ง el.__rwLn = 1 • ปิด/เปิด: ปุ่ม "ดังเท่ากัน −14" ในหน้าต่างเพลง • ตรวจ: loud_check */
(function () {
  if (window.rwLoud) return; var KEY = 'rw_loud_v1', L = {}, T = -14, P = HTMLMediaElement.prototype, D = Object.getOwnPropertyDescriptor(P, 'volume'), prev = P.play;
  try { L = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  var on = function () { try { return localStorage.getItem('rw_pl_lu') !== '0'; } catch (e) { return true; } };
  var canVol = (function () { try { var a = document.createElement('audio'); a.volume = .5; return a.volume === .5; } catch (e) { return false; } })();
  var RX = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/(?:[^\/]*\/)*?(yuko\/[A-Za-z0-9_\/-]+?)(?:\.[a-z0-9]+)?(?:[?#].*)?$/;
  function id(u) { var m = RX.exec(u || ''); return m ? m[1] : ''; }
  var svT = 0; function keep() { clearTimeout(svT); svT = setTimeout(function () { var K = Object.keys(L); if (K.length > 700) K.slice(0, 200).forEach(function (k) { delete L[k]; }); try { localStorage.setItem(KEY, JSON.stringify(L)); } catch (e) {} }, 800); }
  /* เดซิเบลที่ต้องปรับ: ลดได้เต็มที่ เพิ่มได้เท่าที่ยอดคลื่นไม่แตก และไม่เกิน +9 */
  function db(k) { var x = L[k]; if (!on() || !x || !(x[0] > -60)) return null; var d = T - x[0]; if (d > 0) d = Math.min(d, 9, Math.max(0, 20 * Math.log10(.97 / Math.max(.02, x[1])))); return Math.max(-24, d); }
  function base(el, g) { if (!canVol) return; if (el.__rwB == null) { if (g === 1) return; el.__rwU = D.get.call(el); Object.defineProperty(el, 'volume', { configurable: true, get: function () { return this.__rwU; }, set: function (v) { v = Number(v); if (!(v >= 0 && v <= 1)) return D.set.call(this, v); this.__rwU = v; D.set.call(this, v * this.__rwB); } }); } if (el.__rwB === g) return; el.__rwB = g; D.set.call(el, el.__rwU * g); }
  function link(src, d) { return src.replace('/video/upload/', '/video/upload/e_volume:' + d + 'dB/'); }
  function apply(el) {
    if (el.srcObject || el.__rwLn) return; var src = el.currentSrc && el.currentSrc === el.src ? el.currentSrc : (el.src || el.currentSrc), k = id(src); if (!k) { base(el, 1); return; }
    var d = db(k); if (d == null) { base(el, 1); if (!el.muted && on()) want(k, el); return; } if (/e_volume:/.test(src)) return;
    if (el.tagName === 'VIDEO' || (canVol && d < 1.5)) return base(el, Math.min(1, Math.pow(10, d / 20)));
    var r = Math.round(d); if (Math.abs(r) < 1 || !el.paused || el.currentTime > .15) return; base(el, 1);
    el.addEventListener('error', function () { if (el.src.indexOf('e_volume:') < 0) return; el.src = src; prev.call(el).catch(function () {}); }, { once: true }); el.src = link(src, r);
  }
  P.play = function () { try { apply(this); } catch (e) {} return prev.apply(this, arguments); };
  document.addEventListener('volumechange', function (e) { var v = e.target; if (v.tagName === 'VIDEO' && !v.muted && !v.paused && v.__rwB == null) try { apply(v); } catch (x) {} }, true);
  /* ---------- หาค่า: ในเครื่อง → ค่ากลาง → วัดเอง ทีละไฟล์ตอนว่าง ---------- */
  var ASK = {}, asked = {}, at = 0, Q = [], busy = false, W = new Map();
  function want(k, el) { if (el) { if (!W.has(k)) W.set(k, new Set()); W.get(k).add(el); } if (L[k] || asked[k]) return; asked[k] = 1; ASK[k] = el && el.tagName === 'VIDEO' ? 2 : 1; clearTimeout(at); at = setTimeout(ask, 350); }
  function got(k, v) { L[k] = v; keep(); var s = W.get(k); W.delete(k); if (s) s.forEach(function (el) { if (canVol && !el.paused && id(el.currentSrc || el.src) === k) try { apply(el); } catch (e) {} }); }
  async function ask() {
    var m = ASK, ks = Object.keys(m).slice(0, 100); ASK = {}; if (!ks.length) return; var r = null; try { r = typeof cldWorker === 'function' ? await cldWorker({ op: 'lufs', get: ks }) : null; } catch (e) {} var z = (r && r.ok && r.j && r.j.v) || {};
    ks.forEach(function (k) { if (z[k]) got(k, z[k]); else if (m[k] !== 3) { Q.push(k); } }); run();
  }
  async function run() {
    if (busy || !Q.length) return; var c = navigator.connection; if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return; busy = true; var k = Q.shift();
    try {
      await new Promise(function (r) { setTimeout(r, 1500); }); if (document.hidden || (window.rwMoving && window.rwMoving())) await new Promise(function (r) { setTimeout(r, 2500); });
      var Off = window.OfflineAudioContext || window.webkitOfflineAudioContext, f = window.rwPlayer && window.rwPlayer.lufs; if (Off && f) { var r = await fetch('https://res.cloudinary.com/v2kacv7m/video/upload/br_64k/' + k + '.mp3'); if (r.ok && +(r.headers.get('content-length') || 0) < 6e6) { var b = await r.arrayBuffer(), x = new Off(1, 1, 22050), buf = await new Promise(function (ok, no) { var q = x.decodeAudioData(b, ok, no); if (q && q.then) q.then(ok, no); }), v = await f(buf); put(k, v); } }
    } catch (e) {} busy = false; if (Q.length) setTimeout(run, 1200);
  }
  function put(k, v) { if (!k || !v || !(v[0] <= 0)) return; if (L[k]) return; got(k, v); try { if (v[0] > -60 && window.YukoCloud && window.YukoCloud.user && typeof cldWorker === 'function') cldWorker({ op: 'lufs', put: [k, v[0], v[1]] }).catch(function () {}); } catch (e) {} }
  /* ขอค่าของเพลงทั้งคลังไว้ก่อน (คำขอเดียว ไม่ดาวน์โหลดเพลง) */
  setTimeout(function () { try { var C = window.YukoCloud; if (!C || !C.ready || !C.user || !window.rwPack) return; window.rwPack.get('music', function () { return C.db.collection('musicLib').orderBy('ts', 'desc').limit(100); }).then(function (s) { s.docs.forEach(function (d) { var k = id(d.data().url); if (k && !L[k] && !asked[k]) { asked[k] = 1; ASK[k] = 3; } }); ask().then(function () { Object.keys(asked).forEach(function (k) { if (!L[k]) delete asked[k]; }); }); }).catch(function () {}); } catch (e) {} }, 9000);
  window.rwLoud = { id: id, get: function (u) { return L[id(u)] || null; }, put: function (u, v) { put(id(u), v); }, db: function (u) { return db(id(u)); }, apply: apply, link: link };
})();
