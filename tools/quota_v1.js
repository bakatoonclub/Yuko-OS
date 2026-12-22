/* v2.563 โควตาฐานข้อมูล: รู้ทันทีเมื่อเต็ม บอกผู้ใช้ตามจริง (ข้อมูลไม่หาย) พักการดึง แล้วกลับมาเองเมื่อรีเซ็ต • นับจำนวนอ่านต่อวันแยกตามคอลเลกชันไว้ให้เจ้าของดู
   ฟีเจอร์ใหม่ที่ดึงข้อมูลเป็นรอบ: เช็ก window.rwLive() ก่อนดึงเสมอ (เปิดจออยู่ + ผู้ใช้ยังใช้งาน + โควตาไม่เต็ม) */
(function () {
  if (window.rwQuota) return;
  var used = Date.now(), full = 0, unsent = {}, M = null,  tm = 0, D = { d: '', c: {} }, dirty = 0; ['pointerdown', 'keydown', 'wheel', 'touchmove', 'scroll'].forEach(function (n) { document.addEventListener(n, function () { used = Date.now(); }, { capture: true, passive: true }); });
  /* v2.585 เบรกอัตโนมัติ: เครื่องเดียวอ่านเกินเพดานของวัน หรือทั้งแอปเกิน 88% = หยุดการดึงเป็นรอบทั้งหมด เหลือเฉพาะที่ผู้ใช้กดเอง + แชต โควตาจึงไม่ถูกเผาจนหมดเพราะเครื่องเดียวหรือบั๊กเดียว */
  var CAP = 5000; function mine() { var t = 0; if (D.d === day()) for (var k in D.c) t += D.c[k]; return t; } var brk = 0, brkAt = 0; window.rwBrake = function () { if (Date.now() - brkAt > 5000) { brkAt = Date.now(); brk = mine() > CAP ? 1 : M && M.n > M.lim * .88 ? 2 : 0; } return brk; };
  window.rwIdle = function () { return Date.now() - used; };
  window.rwLive = function (ms) { return !document.hidden && !full && !window.rwBrake() && Date.now() - used < (ms || 180000) / (window.rwSave ? 3 : 1); };
  /* มิเตอร์รวมทั้งแอป: ทุกเครื่องส่งยอดอ่านไปกับคำขอสำเนา Worker รวมให้ • ใช้เกิน 70% ของวัน = โหมดประหยัดทุกเครื่อง (window.rwSave) ก่อนที่จะเต็ม */
  function take() { var c = unsent; unsent = {}; return c; }
  function meter(m) { M = m; brkAt = 0; window.rwSave = !!m.save || window.rwBrake() > 0; }
  var day = function () { return new Date(Date.now() - 8 * 36e5).toISOString().slice(0, 10); }; try { D = JSON.parse(localStorage.getItem('rw_reads') || 'null') || D; } catch (e) {}
  function count(p, n) { var k = String(p || '?').replace(/^.*\/(\w+)$/, '$1').slice(0, 24); if (D.d !== day()) D = { d: day(), c: {} }; D.c[k] = (D.c[k] || 0) + Math.max(1, n || 0); unsent[k] = (unsent[k] || 0) + Math.max(1, n || 0); dirty = 1; }
  setInterval(function () { if (!dirty) return; dirty = 0; try { localStorage.setItem('rw_reads', JSON.stringify(D)); } catch (e) {} }, 8000);
  function patch() {
    var F = window.firebase && window.firebase.firestore; if (!F || !F.Query || !F.Query.prototype.get) return false; if (F.Query.prototype.get.__q) return true;
    var path = function (q) { try { return q.path || (q._delegate && q._delegate._query && q._delegate._query.path && q._delegate._query.path.toString()) || '?'; } catch (e) { return '?'; } }, note = function (e) { if (e && e.code === 'resource-exhausted' && e.message !== 'rate-limited') hit(); throw e; };
    var g = F.Query.prototype.get, w = function () { var p = path(this); return g.apply(this, arguments).then(function (s) { if (!(s.metadata && s.metadata.fromCache)) count(p, s.size); return s; }, note); }; w.__q = 1; F.Query.prototype.get = w;
    var dg = F.DocumentReference.prototype.get; F.DocumentReference.prototype.get = function () { var p = this.parent && this.parent.path; return dg.apply(this, arguments).then(function (s) { if (!(s.metadata && s.metadata.fromCache)) count(p, 1); return s; }, note); };
    var on = F.Query.prototype.onSnapshot; F.Query.prototype.onSnapshot = function () { var p = path(this), a = [].slice.call(arguments), i = a.findIndex(function (f) { return typeof f === 'function'; }); if (i >= 0) { var h = a[i]; a[i] = function (s) { try { if (!(s.metadata && s.metadata.fromCache)) count(p, s.docChanges().length); } catch (e) {} return h.apply(this, arguments); }; } return on.apply(this, a); }; return true;
  }
  var n = 0, pt = setInterval(function () { if (patch() || ++n > 200) clearInterval(pt); }, 60);
  /* โควตาฟรีรีเซ็ตเที่ยงคืนเวลาแปซิฟิก */
  function back() { var t = Date.now(), d = new Date(new Date(t).toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })), m = new Date(d); m.setHours(24, 0, 0, 0); return new Date(t + (m - d)); }
  function hit() { if (full) return; full = Date.now(); window.dispatchEvent(new Event('rwquota')); bar(); clearInterval(tm); tm = setInterval(probe, 240000); }
  function bar() {
    var b = document.getElementById('rwQtB'); var own = !!(window.YukoCloud && window.YukoCloud.myRole === 'owner'); if (!full || !own) { if (b) b.remove(); return; } try { if (localStorage.getItem('rw_qt_bar') === day()) return; } catch (e) {} /* v2.572 ปิดแล้ววันนี้: เหลือปุ่มสถานะลอยแทน */ if (b) return; /* v2.565 แถบนี้เจ้าของเห็นคนเดียว */ b = document.createElement('div'); b.id = 'rwQtB'; b.setAttribute('role', 'status'); var h = back().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    b.innerHTML = '<i>🌙</i><span><b>ฐานข้อมูลพักชั่วคราว ข้อมูลไม่ได้หาย</b><small>วันนี้มีคนใช้เยอะจนเต็มโควตา แชต สตอรี่ และโพสต์จะกลับมาประมาณ ' + h + ' น. • สมาชิกคนอื่นไม่เห็นข้อความนี้</small></span><button type="button" aria-label="ปิด">✕</button>'; b.querySelector('button').addEventListener('click', function () { b.remove(); try { localStorage.setItem('rw_qt_bar', day()); } catch (e) {} if (window.rwQuotaOrb) window.rwQuotaOrb.draw(); }); document.body.appendChild(b);
  }
  async function probe() {
    try { var p = window.firebase && window.firebase.apps && window.firebase.apps[0] && window.firebase.apps[0].options.projectId; if (!p) return null; var r = await fetch('https://firestore.googleapis.com/v1/projects/' + p + '/databases/(default)/documents/config/team', { cache: 'no-store' }); if (r.status === 429) { hit(); return true; }
      if (full) { full = 0; clearInterval(tm); bar(); if (window.YukoCloud && window.YukoCloud.myRole === 'owner') showToast('ฐานข้อมูลกลับมาแล้ว กำลังโหลดข้อมูลล่าสุด', 'success'); window.dispatchEvent(new Event('rwquotaok')); } return false; } catch (e) { return null; }
  }
  window.addEventListener('yukocloud:role', bar);
  setTimeout(function first() { if (document.hidden || !window.YukoCloud || !window.YukoCloud.user) return setTimeout(first, 9000); probe(); }, 9000);
  window.rwQuota = { full: function () { return !!full; }, probe: probe, hit: hit, back: back, reads: function () { return D; }, take: take, meter: meter, total: function () { return M; } };
  var c = document.createElement('style'); c.id = 'rwQtCss'; c.textContent = '#rwQtB{position:fixed;z-index:9480;left:50%;translate:-50% 0;top:calc(env(safe-area-inset-top,0px) + 62px);width:min(94vw,470px);display:flex;align-items:center;gap:12px;padding:12px 12px 12px 16px;border-radius:26px;color:#fff;background:linear-gradient(120deg,#312e81,#4a1d5f);border:1px solid rgba(196,181,253,.5);box-shadow:0 14px 34px rgba(0,0,0,.5);animation:rwQtI .4s cubic-bezier(.2,1.3,.4,1)}@keyframes rwQtI{from{opacity:0;transform:translateY(-24px)}}#rwQtB i{font-style:normal;font-size:27px}#rwQtB span{flex:1;min-width:0}#rwQtB b{display:block;font-size:15px}#rwQtB small{display:block;margin-top:2px;font-size:13px;line-height:1.45;color:#ddd6fe}#rwQtB button{flex:none;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.14)}'; document.head.appendChild(c);
})();
