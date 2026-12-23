/* v2.565 ข้อมูลสาธารณะชุดใหญ่ (ยศทีมงาน สถิติ มีม เสียงพากย์ เพลง แคตตาล็อก แชตโลก) อ่านจากสำเนาของ Worker แทน Firestore: ทั้งแอปอ่านครั้งเดียวแล้วแจกทุกคน
   Firestore เต็ม/ล่ม = ใช้สำเนาล่าสุด • Worker ล่ม = กลับไปอ่านตรง • เขียนแล้วสำเนาถูกแก้ทันที (bump_v1)
   ใช้: rwPack.get(ชื่อ, () => query) → snapshot • rwPack.on(ชื่อ, () => query, cb, err) → เลิกฟัง • เพิ่มชุดใหม่: เติมที่ PACKQ ใน tools/worker/delete-video.js และ T ที่นี่ */
(function () {
  if (window.rwPack) return;
  var T = { staff: 300, banned: 900, verified: 1800, supporters: 3600, perks: 3600, stats: 14400, memes: 1800, voice: 1800, vlines: 21600, voice13: 1800, voice18: 1800, catO: 600, catC: 600, music: 900, wc: 45, wcr: 120 }, COL = { staff: 'roles', banned: 'roles', voice: 'petVoice', voice13: 'petVoice', voice18: 'petVoice', vlines: 'voiceLines', catO: 'catalogOverrides', catC: 'catalogCustom', music: 'musicLib', wc: 'worldChat', wcr: 'wcRx' };
  var mem = {}, wait = null, box = null, down = 0, URL0 = 'https://yuko-media-app.tetsuyatabasa.workers.dev';
  var CU = function () { var C = window.YukoCloud; return C && C.user && C.db ? C : null; };
  var store = function () { return box || (box = 'caches' in window ? caches.open('rw-pack').catch(function () { return null; }) : Promise.resolve(null)); };
  window.addEventListener('rwcacheclear', function () { mem = {}; box = null; });
  async function disk(k) { if (mem[k]) return mem[k]; try { var c = await store(), r = c && await c.match('https://pack.local/' + k); if (r) mem[k] = await r.json(); } catch (e) {} return mem[k] || null; }
  async function keep(k, p) { mem[k] = p; if (k === 'wc') return; try { var c = await store(); if (c) await c.put('https://pack.local/' + k, new Response(JSON.stringify(p))); } catch (e) {} }
  function snap(k, p) { var col = COL[k] || k, docs = p.docs.map(function (x) { return { id: x.id, exists: true, data: function () { return JSON.parse(JSON.stringify(x.d)); }, get ref() { return CU().db.collection(col).doc(x.id); } }; }); return { docs: docs, size: docs.length, empty: !docs.length, pack: true, metadata: { fromCache: false }, forEach: function (f) { docs.forEach(f); }, docChanges: function () { return docs.map(function (d) { return { type: 'added', doc: d }; }); } }; }
  /* รวมหลายชุดที่ขอพร้อมกันเป็นคำขอเดียว */
  function pull(k) { if (!wait) { wait = { k: {}, p: null }; var w = wait; w.p = new Promise(function (r) { setTimeout(r, 90); }).then(function () { wait = null; return send(Object.keys(w.k)); }); } wait.k[k] = 1; return wait.p.then(function (o) { if (!o[k]) throw new Error('pack'); return o[k]; }); }
  async function send(L) {
    if (Date.now() - down < 60000) throw new Error('pack-down'); var C = CU(), H = {}; if (!C || !C.user.getIdToken) throw new Error('pack-auth'); await Promise.all(L.map(disk)); L.forEach(function (k) { H[k] = mem[k] ? mem[k].at : 0; });
    var r; try { r = await fetch(URL0, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + await C.user.getIdToken() }, body: JSON.stringify({ op: 'pack', have: H, rc: window.rwQuota ? window.rwQuota.take() : {} }) }); } catch (e) { down = Date.now(); throw e; } var j = r.ok ? await r.json() : null; if (!j || !j.ok || !j.p) { down = Date.now(); throw new Error('pack'); }
    if (j.m && window.rwQuota) window.rwQuota.meter(j.m);
    var out = {}; await Promise.all(L.map(async function (k) { var x = j.p[k]; if (!x) return; if (x.same && mem[k]) { mem[k].got = Date.now(); out[k] = mem[k]; } else if (x.docs) { var p = { at: x.at, got: Date.now(), docs: x.docs, stale: !!x.stale }; await keep(k, p); out[k] = p; } if (x.stale && window.rwQuota) window.rwQuota.probe(); })); return out;
  }
  async function get(k, q, force) {
    /* v2.585 เจ้าของก็ใช้สำเนา (เดิมอ่านตรงทั้งคลังทุกครั้งที่อัปเสียง/แก้ของ) • เพิ่งเขียนไป: รอ Worker แก้สำเนาให้เสร็จก่อนแล้วดึงใหม่ ได้ของล่าสุดเสมอ */
    var B = window.rwBump; if (B && B.dirty(k)) { await B.idle(); force = true; if (B.down() && q && !(window.rwQuota && window.rwQuota.full())) return q().get(); } var p = await disk(k); if (p && !force && Date.now() - p.got < T[k] * 1000 * (window.rwSave ? 3 : 1)) return snap(k, p);
    try { return snap(k, await pull(k)); } catch (e) { if (p) return snap(k, p); if (q && !(window.rwQuota && window.rwQuota.full())) return q().get(); throw e; }
  }
  function on(k, q, cb, err) {
    var off = false, un = null, last = 0, sig = '', tm = 0; function direct() { if (off || un) return; un = q().onSnapshot(cb, function (e) { un = null; if (err) err(e); }); }
    var give = function (p) { last = p.at; var z = JSON.stringify(p.docs); if (z === sig) return; sig = z; cb(snap(k, p)); }; /* เนื้อหาเท่าเดิม ไม่ปลุกหน้าจอ */
    var inFlight = false, refreshAgain = false, next = 0, lp = 0;
    async function tick(reason) {
      if (off || un) return;
      if (inFlight) { if (reason === 'update') refreshAgain = true; return; }
      if (reason !== 'update' && last && window.rwLive && !window.rwLive(300000)) return;
      if (reason === 'timer' && last && window.rwSave && Date.now() < next) return;
      if (reason === 'timer' && last && window.rwWcUp && (k === 'wc' || k === 'wcr') && Date.now() - lp < 9e5) return; /* v2.625 สายสดทำงานอยู่ ไม่ต้องถามซ้ำ */
      lp = Date.now();
      inFlight = true;
      next = Date.now() + T[k] * 3000;
      try {
        var data = await pull(k);
        if (!off && !un && data.at !== last) give(data);
      } catch (e) {
        if (!last && !(window.rwQuota && window.rwQuota.full()) && e?.message !== 'pack-auth' && !(reason === 'timer' && window.rwSave)) direct();
      } finally {
        inFlight = false;
        if (refreshAgain) { refreshAgain = false; tick('update'); }
      }
    }
    disk(k).then(function (data) { if (off) return; if (data && !last) give(data); tick('start'); });
    tm = setInterval(function () { tick('timer'); }, T[k] * 1000);
    var change = function (event) {
      if (!event.detail?.includes(k)) return;
      if (window.rwBump?.down() && !window.rwQuota?.full() && !window.rwSave) direct();
      else tick('update');
    };
    var recover = function () { tick('update'); };
    window.addEventListener('rwbump', change);
    window.addEventListener('rwquotaok', recover);
    return function () {
      off = true; clearInterval(tm);
      window.removeEventListener('rwbump', change);
      window.removeEventListener('rwquotaok', recover);
      if (un) try { un(); } catch (e) {}
    };
  }
  window.rwPack = { get: get, on: on };
})();
