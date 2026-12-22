/* v2.543 โหมดดูมุมมองตามยศ (ส่วนบูต ต้องรันก่อนสคริปต์อื่น): อ่านค่าที่เจ้าของเลือก + กั้นการบันทึกทั้งหมด (เครื่อง/คลาวด์/อัปโหลด) */
(function () {
  var V = null; try { V = JSON.parse(sessionStorage.getItem('rw_viewas') || 'null'); } catch (e) {}
  if (!V || !V.role) return;
  window.__rwViewAs = V; window.__rwVaErr = []; window.__rwVaStop = 0;
  var clickAt = 0, told = 0;
  document.addEventListener('click', function () { clickAt = Date.now(); }, true);
  window.addEventListener('error', function (e) { if (e.message) window.__rwVaErr.push(String(e.message).slice(0, 160)); });
  window.addEventListener('unhandledrejection', function (e) { window.__rwVaErr.push(String((e.reason && e.reason.message) || e.reason).slice(0, 160)); });
  function blocked() { window.__rwVaStop++; if (Date.now() - clickAt < 2500 && Date.now() - told > 4000) { told = Date.now(); try { showToast('👁 โหมดดูมุมมอง: ปุ่มทำงาน แต่ไม่บันทึกจริง', 'info'); } catch (e) {} } }
  window.__rwVaBlocked = blocked;
  /* localStorage: เขียนลงหน่วยความจำชั่วคราวแทน */
  var P = Storage.prototype, g = P.getItem, s = P.setItem, r = P.removeItem, c = P.clear, ov = Object.create(null);
  var isL = function (t) { try { return t === window.localStorage; } catch (e) { return false; } };
  P.getItem = function (k) { return isL(this) && k in ov ? ov[k] : g.call(this, k); };
  P.setItem = function (k, v) { if (isL(this)) ov[k] = String(v); else s.call(this, k, v); };
  P.removeItem = function (k) { if (isL(this)) ov[k] = null; else r.call(this, k); };
  P.clear = function () { if (!isL(this)) c.call(this); };
  /* IndexedDB ของแอป (ยกเว้นของ Firebase ที่ใช้ล็อกอิน) */
  try {
    var S = IDBObjectStore.prototype;
    ['put', 'add', 'delete', 'clear'].forEach(function (m) { var o = S[m]; S[m] = function () { var n = ''; try { n = this.transaction.db.name; } catch (e) {} return /^fire/i.test(n) ? o.apply(this, arguments) : this.count(); }; });
  } catch (e) {}
  /* เครือข่าย: Worker อ่านได้อย่างเดียว • ห้ามอัปโหลด */
  var READ = ['feed', 'catalog', 'preview'], F = window.fetch;
  window.fetch = function (u, o) {
    var url = String((u && u.url) || u || '');
    if (/api\.cloudinary\.com/.test(url)) { blocked(); return Promise.resolve(new Response('{"error":{"message":"viewas"}}', { status: 403 })); }
    if (/yuko-media-app\./.test(url)) { var op = ''; try { op = JSON.parse(o.body).op; } catch (e) {} if (READ.indexOf(op) < 0) { blocked(); return Promise.resolve(new Response('{"ok":false,"error":"viewas"}', { status: 403 })); } }
    return F.apply(window, arguments);
  };
  var X = XMLHttpRequest.prototype, xo = X.open, xs = X.send;
  X.open = function (m, u) { this.__va = /api\.cloudinary\.com|yuko-media-app\./.test(String(u)); return xo.apply(this, arguments); };
  X.send = function () { if (!this.__va) return xs.apply(this, arguments); var x = this; blocked(); setTimeout(function () { x.dispatchEvent(new Event('error')); }, 0); };
  /* Firestore/Auth: เรียกทันทีหลังโหลด SDK */
  window.__rwVaLock = function () {
    var fs = firebase.firestore, no = function () { blocked(); return Promise.resolve(); };
    ['set', 'update', 'delete'].forEach(function (k) { fs.DocumentReference.prototype[k] = no; });
    fs.CollectionReference.prototype.add = function () { blocked(); return Promise.resolve(this.doc()); };
    var B = fs.WriteBatch && fs.WriteBatch.prototype; if (B) B.commit = no;
    fs.Firestore.prototype.batch = function () { var b = { set: function () { return b; }, update: function () { return b; }, delete: function () { return b; }, commit: no }; return b; };
    fs.Firestore.prototype.runTransaction = function () { blocked(); return Promise.reject(Object.assign(new Error('viewas'), { code: 'viewas' })); };
    window.__rwVaLocked = 1;
  };
  /* สิทธิ์พิเศษรายคน: ล็อกค่าไว้ ไม่ให้โค้ดอื่นเขียนทับ */
  var gr = V.grants || {};
  [['rwMusicEditor', 'music'], ['rwVoiceActor', 'voice']].forEach(function (a) { Object.defineProperty(window, a[0], { configurable: true, get: function () { return !!gr[a[1]] || V.role === 'creator' || (V.role === 'voice' && a[1] === 'voice'); }, set: function () {} }); });
})();
