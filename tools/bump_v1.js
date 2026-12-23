/* v2.585 แจ้ง Worker ว่าเอกสารสาธารณะเปลี่ยน (op bump) แทนการให้ทุกเครื่องอ่านซ้ำเป็นรอบ • ดักที่ Firestore SDK จุดเดียว: ทุกฟีเจอร์ที่เขียนคอลเลกชันใน COL ได้ผลเองโดยไม่ต้องแก้โค้ด
   + ออนไลน์/เห็นล่าสุดผ่าน op pres (ไม่ใช้โควตา Firestore) • เพิ่มคอลเลกชันสาธารณะใหม่: เติม PACKQ/FEEDQ ใน Worker แล้วเติม COL ที่นี่ */
(function () {
  if (window.rwBump) return;
  var COL = { posts: [], stories: [], notes: [], worldChat: ['wc'], wcRx: ['wcr'], roles: ['staff', 'banned'], verified: ['verified'], supporters: ['supporters'], perks: ['perks'], memes: ['memes'], petVoice: ['voice', 'voice13', 'voice18'], voiceLines: ['vlines'], catalogOverrides: ['catO'], catalogCustom: ['catC'], musicLib: ['music'] };
  var q = {}, tm = 0, run = null, URL0 = 'https://yuko-media-app.tetsuyatabasa.workers.dev', dirty = {}, down = 0;
  var CU = function () { var C = window.YukoCloud; return C && C.user && C.user.getIdToken ? C : null; };
  async function post(b, keep) { var C = CU(); if (!C) throw new Error('auth'); var t = await C.user.getIdToken(), r = await fetch(URL0, { method: 'POST', keepalive: !!keep, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(b) }); if (!r.ok) throw new Error('w' + r.status); return r.json(); }
  /* v2.614 ของที่เจ้าของเพิ่งเขียน (ติ๊กถูก ยศ ผู้สนับสนุน) จำไว้ในเครื่องจนกว่าสำเนากลางจะแก้สำเร็จจริง: ตอนโควตาเต็ม Worker อ่านเอกสารไม่ได้ สำเนาเก่าจึงเคยทับจนติ๊กหาย • ลองแจ้งซ้ำเองทุก 3 นาที */
  var KEEP = { verified: 1, roles: 1, supporters: 1 }, PK = 'rw_bump_p', pend = {}; try { pend = JSON.parse(localStorage.getItem(PK) || '{}') || {}; } catch (e) {}
  function savep() { try { Object.keys(pend).length ? localStorage.setItem(PK, JSON.stringify(pend)) : localStorage.removeItem(PK); } catch (e) {} }
  function hold(path, op, d) { var m = /^(\w+)\/([^\/]+)$/.exec(path || ''); if (!m || !KEEP[m[1]]) return; var x = null; if (op !== 'delete') { x = {}; Object.keys(d || {}).forEach(function (k) { if (/^(string|number|boolean)$/.test(typeof d[k])) x[k] = d[k]; }); if (op === 'update' && pend[m[0]] && pend[m[0]].d) x = Object.assign({}, pend[m[0]].d, x); } pend[m[0]] = { d: x, at: Date.now(), ok: 0 }; savep(); window.dispatchEvent(new CustomEvent('rwhold', { detail: m[1] })); }
  function over(c, map) { var now = Date.now(), ch = 0; Object.keys(pend).forEach(function (k) { var p = pend[k], i = k.indexOf('/'); if (p.ok && now - p.ok > 24e4) { delete pend[k]; ch = 1; return; } if (k.slice(0, i) !== c) return; var id = k.slice(i + 1); if (p.d) map[id] = Object.assign({}, map[id], p.d); else delete map[id]; }); if (ch) savep(); return map; }
  setInterval(function () { if (document.hidden || !CU() || Date.now() - down < 60000) return; Object.keys(pend).forEach(function (k) { var p = pend[k], i = k.indexOf('/'); if (!p.ok && Date.now() - p.at > 15e4) { if (Date.now() - p.at > 7 * 864e5) { delete pend[k]; savep(); } else mark(k); } }); }, 18e4);
  function mark(path) { var m = /^(\w+)\/([^\/]+)$/.exec(path || ''); if (!m || !COL[m[1]]) return; q[m[0]] = { c: m[1], id: m[2] }; COL[m[1]].forEach(function (k) { dirty[k] = Date.now(); }); clearTimeout(tm); tm = setTimeout(flush, 350); }
  function flush() {
    clearTimeout(tm); var L = Object.keys(q).map(function (k) { return q[k]; }); if (!L.length) return run || Promise.resolve(); q = {}; var ks = {}; L.forEach(function (x) { COL[x.c].forEach(function (k) { ks[k] = 1; }); }); ks = Object.keys(ks);
    var go = async function () { try { for (var i = 0; i < L.length; i += 12) { var A = L.slice(i, i + 12), j = await post({ op: 'bump', L: A }, true); if (!j.ok) throw 0; var ms = j.miss || []; A.forEach(function (x) { var p = pend[x.c + '/' + x.id]; if (p && ms.indexOf(x.c + '/' + x.id) < 0) p.ok = Date.now(); }); savep(); } down = 0; } catch (e) { down = Date.now(); } ks.forEach(function (k) { dirty[k] = 0; }); window.dispatchEvent(new CustomEvent('rwbump', { detail: ks })); };
    var p = (run || Promise.resolve()).then(go); run = p; p.then(function () { if (run === p) run = null; }); return p;
  }
  function patch() {
    var F = window.firebase && window.firebase.firestore; if (!F || !F.DocumentReference || !F.DocumentReference.prototype.set) return false; if (F.DocumentReference.prototype.set.__b) return true;
    var D = F.DocumentReference.prototype; ['set', 'update', 'delete'].forEach(function (n) { var o = D[n], w = function () { var p = this.path, d = arguments[0], r = o.apply(this, arguments); if (r && r.then) r.then(function () { hold(p, n, d); mark(p); }, function () {}); return r; }; w.__b = 1; D[n] = w; });
    var A = F.CollectionReference.prototype, add = A.add; A.add = function () { var r = add.apply(this, arguments); if (r && r.then) r.then(function (d) { mark(d && d.path); }, function () {}); return r; };
    var B = F.WriteBatch && F.WriteBatch.prototype; if (B) { ['set', 'update', 'delete'].forEach(function (n) { var o = B[n]; B[n] = function (ref, d) { (this.__p = this.__p || []).push([ref && ref.path, n, d]); return o.apply(this, arguments); }; }); var cm = B.commit; B.commit = function () { var P = this.__p || [], r = cm.apply(this, arguments); if (r && r.then) r.then(function () { P.forEach(function (x) { hold(x[0], x[1], x[2]); mark(x[0]); }); }, function () {}); return r; }; }
    return true;
  }
  /* v2.586 เบรกคำขอไป Cloudflare ต่อเครื่อง (ฟรี 100,000 ครั้ง/วันรวมทุกคน): งานเบื้องหลังเกิน 700 ครั้ง/ชม. = พัก 10 นาที กันบั๊กวนยิงซ้ำ • สิ่งที่ผู้ใช้กดเอง (โพสต์ AI อัปโหลด) ไม่ถูกเบรก */
  var BG = /"op":"(feeds?|pack|pres|heat|bump|wcpull|preview)"/, H = [], stop = 0, f0 = window.fetch; window.fetch = function (u, o) {
    if (typeof u === 'string' && u.indexOf(URL0) === 0 && o && typeof o.body === 'string' && BG.test(o.body.slice(0, 40))) { var now = Date.now(); if (now < stop) return Promise.reject(new TypeError('worker-brake')); while (H.length && now - H[0] > 36e5) H.shift(); H.push(now); if (H.length > 700) { stop = now + 6e5; H = []; } }
    return f0.apply(this, arguments);
  };
  window.rwWorkerRate = function () { return { h: H.length, stop: stop > Date.now() }; };
  var n = 0, pt = setInterval(function () { if (patch() || ++n > 200) clearInterval(pt); }, 60);
  window.rwBump = { over: over, mark: mark, flush: flush, patch: patch, dirty: function (k) { return !!dirty[k]; }, idle: function () { return flush(); }, down: function () { return !!down && Date.now() - down < 60000; } };

  /* ---------- ออนไลน์/เห็นล่าสุด ---------- */
  var wait = null, bad = 0, OLD = {}; try { OLD = JSON.parse(localStorage.getItem('rw_pres_old') || '{}') || {}; } catch (e) {}
  /* รวมคำขอที่มาพร้อมกันเป็นครั้งเดียว • คืน { uid: เวลา หรือ -1 (ซ่อน) } • ผิดพลาด = โยน error ให้ตัวเรียกใช้ทางสำรอง */
  function ask(ids, me) {
    if (Date.now() - bad < 300000) return Promise.reject(new Error('pres-down')); if (!wait) { var w = wait = { a: {}, me: 0, p: null }; w.p = new Promise(function (r) { setTimeout(r, 120); }).then(async function () { wait = null; var A = Object.keys(w.a), s = {}; for (var i = 0; i === 0 || i < A.length; i += 90) { var j = await post({ op: 'pres', me: i ? 0 : w.me, ask: A.slice(i, i + 90) }); Object.assign(s, j.s); if (j.on != null) window.rwOnlineN = Math.max(1, j.on); } return s; }).catch(function (e) { bad = Date.now(); throw e; }); }
    (ids || []).forEach(function (x) { wait.a[x] = 1; }); if (me) wait.me = me; return wait.p;
  }
  /* คนที่ยังไม่เคยส่งสถานะผ่านทางใหม่: อ่านจากเอกสารเดิมได้คนละครั้งต่อ 12 ชม. */
  function old(ids) { var now = Date.now(), r = ids.filter(function (x) { return !(now - (OLD[x] || 0) < 432e5); }).slice(0, 30); if (r.length) { r.forEach(function (x) { OLD[x] = now; }); var K = Object.keys(OLD); if (K.length > 500) K.slice(0, 200).forEach(function (k) { delete OLD[k]; }); try { localStorage.setItem('rw_pres_old', JSON.stringify(OLD)); } catch (e) {} } return r; }
  window.rwPresence = { ask: ask, old: old };
})();
