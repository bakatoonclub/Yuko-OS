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
  function meter(m) {
    if (!m || !Number.isFinite(m.n) || !Number.isFinite(m.lim) || m.n < 0 || m.lim <= 0) return;
    var previous = M;
    M = m; brkAt = 0;
    window.rwSave = m.save || m.n >= m.lim * .70 || (window.rwSave && m.n > m.lim * .65) || window.rwBrake() > 0;
    if (!previous || previous.n !== m.n || previous.lim !== m.lim) window.dispatchEvent(new Event('rwquotameter'));
  }
  var day = function () { return new Date(Date.now() - 8 * 36e5).toISOString().slice(0, 10); }; try { D = JSON.parse(localStorage.getItem('rw_reads') || 'null') || D; } catch (e) {}
  function count(p, n) { var k = String(p || '?').replace(/^.*\/(\w+)$/, '$1').slice(0, 24); if (D.d !== day()) D = { d: day(), c: {} }; D.c[k] = (D.c[k] || 0) + Math.max(1, n || 0); unsent[k] = (unsent[k] || 0) + Math.max(1, n || 0); dirty = 1; }
  setInterval(function () { if (!dirty) return; dirty = 0; try { localStorage.setItem('rw_reads', JSON.stringify(D)); } catch (e) {} }, 8000);
  function patch() {
    var F = window.firebase && window.firebase.firestore; if (!F || !F.Query || !F.Query.prototype.get) return false; if (F.Query.prototype.get.__q) return true;
    var path = function (q) { try { return q.path || (q._delegate && q._delegate._query && q._delegate._query.path && q._delegate._query.path.toString()) || '?'; } catch (e) { return '?'; } }, note = function (e) { if (e && e.code === 'resource-exhausted' && e.message !== 'rate-limited') hit(); throw e; };
    var g = F.Query.prototype.get, w = function () { var p = path(this); return g.apply(this, arguments).then(function (s) { if (!(s.metadata && s.metadata.fromCache)) count(p, s.size); return s; }, note); }; w.__q = 1; F.Query.prototype.get = w;
    var dg = F.DocumentReference.prototype.get; F.DocumentReference.prototype.get = function () { var p = this.parent && this.parent.path; return dg.apply(this, arguments).then(function (s) { if (!(s.metadata && s.metadata.fromCache)) count(p, 1); return s; }, note); };
    var on = F.Query.prototype.onSnapshot;
    F.Query.prototype.onSnapshot = function () {
      var p = path(this), args = Array.from(arguments);
      var index = args.findIndex(function (value) { return typeof value === 'function'; });
      if (index >= 0) {
        var success = args[index], failure = args[index + 1], counted = false;
        args[index] = function (snap) {
          try {
            if (!snap.metadata?.fromCache) {
              var changes = snap.docChanges().length;
              if (changes || !counted) count(p, changes);
              counted = true;
            }
          } catch (e) {}
          return success.apply(this, arguments);
        };
        if (typeof failure === 'function') args[index + 1] = function (error) {
          if (error?.code === 'resource-exhausted' && error.message !== 'rate-limited') hit();
          return failure.apply(this, arguments);
        };
      }
      return on.apply(this, args);
    };
    return true;
  }
  var n = 0, pt = setInterval(function () { if (patch() || ++n > 200) clearInterval(pt); }, 60);
  /* โควตาฟรีรีเซ็ตเที่ยงคืนเวลาแปซิฟิก */
  function back() { var t = Date.now(), d = new Date(new Date(t).toLocaleString('en-US', { timeZone: 'America/Los_Angeles' })), m = new Date(d); m.setHours(24, 0, 0, 0); return new Date(t + (m - d)); }
  function hit() {
    if (full) return;
    full = Date.now();
    window.dispatchEvent(new Event('rwquota'));
    clearInterval(tm);
    tm = setInterval(probe, 240000);
  }
  var checking = null, nextProbe = 0;
  function probe() {
    if (checking) return checking;
    if (document.hidden || Date.now() < nextProbe) return Promise.resolve(null);
    var cloud = window.YukoCloud, user = cloud?.user;
    if (!user || !cloud.db) return Promise.resolve(null);
    nextProbe = Date.now() + 240000;
    checking = (async function () {
      await cloud.db.collection('config').doc('team').get({ source: 'server' });
      if (window.YukoCloud?.user !== user) return null;
      if (full) {
        full = 0;
        clearInterval(tm);
        window.dispatchEvent(new Event('rwquotaok'));
      }
      return false;
    })().catch(function (error) {
      if (window.YukoCloud?.user === user && error?.code === 'resource-exhausted' && error.message !== 'rate-limited') { hit(); return true; }
      return null;
    }).finally(function () { checking = null; });
    return checking;
  }
  window.rwQuota = { full: function () { return !!full; }, probe: probe, hit: hit, back: back, day: day, reads: function () { return D; }, take: take, meter: meter, total: function () { return M; } };
  /* สถานะเต็มแสดงในปุ่มโควตาโดยไม่บังหน้าจอ */
})();
