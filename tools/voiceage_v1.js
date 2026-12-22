/* v2.557 เรทเสียงน้อง: อายุจากด่าน ageGate (ตั้งครั้งเดียว กฎฐานข้อมูลเป็นคนกัน) • ไม่ตั้ง = ฟังได้เฉพาะเสียงทุกวัย */
(function () {
  if (window.rwVoiceAge) return;
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; }, born = 0, who = '', p = null, OFF = 'rw_pv_r_off';
  var yrs = function () { if (!born) return -1; var a = new Date(born), n = new Date(), y = n.getFullYear() - a.getFullYear(); if (n < new Date(n.getFullYear(), a.getMonth(), a.getDate())) y--; return y; };
  var prof = function () { try { var u = getCurrentUser(), t = Date.parse((u && u.about && u.about.birthday) || ''); return t || 0; } catch (e) { return 0; } };
  var hide = function () { try { return localStorage.getItem(OFF) === '1'; } catch (e) { return false; } };
  function load() { var C = CU(); if (!C) return Promise.resolve(); if (who !== C.user.uid) { who = C.user.uid; born = 0; p = null; } if (!p) p = C.db.collection('ageGate').doc(who).get().then(function (d) { var b = d.exists && d.data().born; born = b ? (b.toMillis ? b.toMillis() : +new Date(b.seconds ? b.seconds * 1000 : b)) : 0; }).catch(function () { p = null; }); return p; }
  var ok = function (r) { var C = CU(); return !!C && who === C.user.uid && !hide() && yrs() >= +r; };
  function open() {
    load().then(function () {
      var o = document.getElementById('rwVage'); if (o) o.remove(); var y = yrs(), pb = prof(), w = document.createElement('div'); w.id = 'rwVage'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', 'เรทเสียงน้อง');
      var iso = pb ? new Date(pb).toISOString().slice(0, 10) : '';
      w.innerHTML = '<div><b>🔊 เรทเสียงน้อง</b>' + (y >= 0 ? '<p>' + (y >= 18 ? 'ฟังได้ทุกเรท รวมเสียง 18+ ที่มีคำหยาบ' : y >= 13 ? 'ฟังเสียงทั่วไปและ 13+ ได้' : 'ฟังเสียงทั่วไปได้') + '</p>' + (y >= 13 ? '<button type="button" data-a="sw">' + (hide() ? 'เปิดเสียงที่มีคำหยาบ' : 'ปิดเสียงที่มีคำหยาบ') + '</button>' : '') : '<p>ตอนนี้ฟังได้เฉพาะเสียงทุกวัย ใส่วันเกิดเพื่อฟังเสียงตามอายุ ตั้งได้ครั้งเดียว แก้เองไม่ได้</p><input type="date" aria-label="วันเกิด" value="' + iso + '"' + (iso ? ' readonly' : '') + ' max="' + new Date().toISOString().slice(0, 10) + '"><button type="button" data-a="ok" class="pri">ยืนยันวันเกิดนี้</button>') + '<button type="button" data-a="x">ปิด</button></div>';
      w.addEventListener('click', async function (e) {
        var b = e.target.closest('[data-a]'); if (!b && e.target !== w) return; var a = b ? b.dataset.a : 'x'; if (a === 'x') return w.remove();
        if (a === 'sw') { try { localStorage.setItem(OFF, hide() ? '0' : '1'); } catch (er) {} window.dispatchEvent(new Event('rwvoiceage')); return open(); }
        var t = Date.parse(w.querySelector('input').value), C = CU(); if (!t || t > Date.now() || !C) return showToast('เลือกวันเกิดก่อน', 'info'); if (!(await yukoConfirm('วันเกิด ' + new Date(t).toLocaleDateString('th-TH', { dateStyle: 'long' }) + ' ถูกต้องไหม ตั้งแล้วแก้เองไม่ได้', 'ยืนยันวันเกิด'))) return;
        b.disabled = true; try { await C.db.collection('ageGate').doc(C.user.uid).set({ born: new Date(t), at: window.firebase.firestore.FieldValue.serverTimestamp() }); p = null; await load(); window.dispatchEvent(new Event('rwvoiceage')); open(); } catch (er) { b.disabled = false; showToast('บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง', 'warn'); }
      });
      document.body.appendChild(w);
    });
  }
  var c = document.createElement('style'); c.id = 'rwVageCss'; c.textContent = '#rwVage{position:fixed;inset:0;z-index:2147481000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(2,6,23,.75);color:#fff}#rwVage>div{width:100%;max-width:360px;padding:18px;border-radius:26px;text-align:center;background:linear-gradient(170deg,#2b1f58,#14102a)}#rwVage b{font-size:18px}#rwVage p{margin:8px 0 12px;font-size:13.5px;line-height:1.6;color:#cbd5e1}#rwVage input{width:100%;height:48px;padding:0 14px;border-radius:14px;font-size:16px;color:#fff;background:#0d0b18;border:1px solid rgba(255,255,255,.2);color-scheme:dark}#rwVage button{width:100%;min-height:48px;margin-top:8px;border-radius:16px;font-weight:800;color:#fff;background:rgba(255,255,255,.12)}#rwVage .pri{background:linear-gradient(135deg,#8b5cf6,#ec4899)}'; document.head.appendChild(c);
  window.rwVoiceAge = { ok: ok, open: open, years: yrs, levels: function () { return load().then(function () { return (ok(13) ? ['live13'] : []).concat(ok(18) ? ['live18'] : []); }); } };
  window.addEventListener('yukocloud:auth', function () { p = null; born = 0; who = ''; });
})();
