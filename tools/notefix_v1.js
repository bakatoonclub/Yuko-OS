/* v2.536 โน้ต: บอกตรง ๆ ว่าเพื่อนเห็นแล้วหรือยัง • เครื่องที่ยังไม่เชื่อม Cloud จะส่งให้เองเมื่อเชื่อมแล้ว • กด Enter แชร์ได้ */
(function () {
  if (window.__rwNoteFix) return; window.__rwNoteFix = 1;
  var $ = function (id) { return document.getElementById(id); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var mine = function () { return state.notes && state.notes[state.currentUserId]; };
  var warn = function (m) { try { showToast(m, 'warn'); } catch (e) {} };
  async function verify() {
    var n = mine(); if (!n) return; var C = CU();
    if (!C) return warn('โน้ตบันทึกในเครื่องนี้แล้ว แต่ยังไม่ได้เชื่อม Cloud เพื่อนจึงยังไม่เห็น (กด “เชื่อมต่อ Cloud” บนหน้าฟีด)');
    try {
      var d = await C.db.collection('notes').doc(C.user.uid).get({ source: 'server' });
      if (!d.exists || Number(d.data().ts) !== Number(n.ts)) { await C.mirrorNote(); d = await C.db.collection('notes').doc(C.user.uid).get({ source: 'server' }); }
      if (!d.exists || Number(d.data().ts) !== Number(n.ts)) warn('โน้ตยังขึ้น Cloud ไม่สำเร็จ ลองกดแชร์อีกครั้งค่ะ');
    } catch (e) { warn('แชร์โน้ตขึ้น Cloud ไม่สำเร็จ: ' + ((e && e.code) || 'ตรวจอินเทอร์เน็ต')); }
  }
  var save = $('btnSaveMyNote'), inp = $('noteTextInput');
  if (save) save.addEventListener('click', function () { setTimeout(verify, 2500); });
  if (inp && save) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); save.click(); } });
  /* โน้ตที่ค้างในเครื่อง → ส่งตามเมื่อเชื่อม Cloud สำเร็จ */
  var done = '';
  setInterval(function () {
    var C = CU(), n = mine(); if (!C || !n || n.cloud || !(n.expiresAt > Date.now()) || done === C.user.uid + n.ts) return;
    done = C.user.uid + n.ts; try { C.mirrorNote(); } catch (e) {}
  }, 8000);
})();
