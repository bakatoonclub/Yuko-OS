/* v2.515 กันฟลัด: จำกัดการสร้างข้อมูลรัวๆ จากแอป + กันเว็บอื่นฝังแอปไว้หลอกกด — ฝังใน index.html ก่อน </body>
   หมายเหตุ: กันได้เฉพาะคำขอจากตัวแอป การกันสคริปต์ภายนอกต้องเปิดบังคับ App Check ใน Firebase Console และพึ่งตัวจำกัดใน Worker */
(function () {
  if (window.__rwFlood) return; window.__rwFlood = 1;
  try { if (window.top !== window.self) { document.documentElement.style.display = 'none'; window.top.location = window.self.location.href; } } catch (e) { document.documentElement.style.display = 'none'; }
  var LIM = [[10000, 12], [60000, 45]], seen = {}, warned = 0;
  function allow(key) {
    var now = Date.now(), a = (seen[key] || []).filter(function (t) { return now - t < 60000; });
    var ok = LIM.every(function (l) { return a.filter(function (t) { return now - t < l[0]; }).length < l[1]; });
    if (ok) a.push(now); seen[key] = a; return ok;
  }
  window.rwFloodAllow = allow;
  function patch() {
    var P = window.firebase && window.firebase.firestore && window.firebase.firestore.CollectionReference;
    if (!P || !P.prototype.add) return false;
    var add = P.prototype.add; if (add.__rwFlood) return true;
    var wrapped = function () {
      if (!allow(String(this.id || 'x'))) {
        if (Date.now() - warned > 4000) { warned = Date.now(); try { showToast('ส่งถี่เกินไป รอสักครู่แล้วลองใหม่ค่ะ', 'warn'); } catch (e) {} }
        var err = new Error('rate-limited'); err.code = 'resource-exhausted'; return Promise.reject(err);
      }
      return add.apply(this, arguments);
    };
    wrapped.__rwFlood = 1; P.prototype.add = wrapped; return true;
  }
  var n = 0, t = setInterval(function () { if (patch() || ++n > 240) clearInterval(t); }, 500);
  function row() {
    var box = document.getElementById('ldAccApp'); if (!box || document.getElementById('ldTrans')) return;
    var a = document.createElement('a'); a.id = 'ldTrans'; a.href = 'transparency.html'; a.target = '_blank'; a.rel = 'noopener'; a.className = 'block w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-200'; a.textContent = '🔍 ความโปร่งใสและความปลอดภัย'; box.appendChild(a);
  }
  row(); setTimeout(row, 3000);
})();
