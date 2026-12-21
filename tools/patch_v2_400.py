p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("const APP_VERSION = '2.399.0';","const APP_VERSION = '2.400.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.400.0', date: '2026-12-21', pub: ['🔊 แก้เสียงเอฟเฟกต์บนคอมบางครั้งไม่ดัง/เงียบไปเลย: ทั้งแอปใช้ลำโพงตัวเดียวกัน และปลุกเสียงให้ทุกครั้งที่คลิกหรือกดคีย์', '📜 แก้หน้าต่างภารกิจประจำวันกระพริบ/กระตุกเป็นพักๆ (โดยเฉพาะบนคอม) — วาดใหม่เฉพาะตอนข้อมูลเปลี่ยนจริง และไม่เล่นแอนิเมชันซ้ำ'], dev: ['AudioContext shim ต้น <head>: new AudioContext() (ไม่มี option) คืน context กลางตัวเดียว (close() = no-op) — เดิมมี ~20 จุดสร้าง context เอง บางจุดสร้างใหม่ทุกเสียง/สร้างนอก gesture แล้วค้าง suspended; ปลุก resume ทุก pointerdown/keydown/touchend/visibilitychange; window.rwAudio()', 'qDraw/qAdvPaint ผ่าน qSet(w,h): ข้ามถ้า HTML เท่าเดิม (interval 5 วิ/qOrbSync 30 วิ เคยวาดใหม่ทุกนาที) + class .rd ปิด animation ของ .qc.on ตอนวาดซ้ำ'], items: [] },\n")
rep('  <script id="yukoThemeJs">\n', '''  <script id="rwAudioShim">
/* v2.400 ลำโพงกลางตัวเดียวทั้งแอป + ปลุกเสียงทุกครั้งที่ผู้ใช้กด (แก้เสียงเงียบบนคอม) */
(function () { try {
  var A = window.AudioContext || window.webkitAudioContext; if (!A || A.__rw) return; var shared = null;
  function get() { if (!shared || shared.state === 'closed') { shared = new A(); try { shared.close = function () { return Promise.resolve(); }; } catch (e) {} } return shared; }
  function S(o) { if (o && typeof o === 'object' && Object.keys(o).length) return new A(o); return get(); }
  S.prototype = A.prototype; S.__rw = 1; window.AudioContext = S; if (window.webkitAudioContext) window.webkitAudioContext = S; window.rwAudio = get;
  function wake() { try { if (shared && shared.state !== 'running' && shared.state !== 'closed') shared.resume().catch(function () {}); } catch (e) {} }
  ['pointerdown', 'keydown', 'touchend', 'click'].forEach(function (ev) { document.addEventListener(ev, wake, { capture: true, passive: true }); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) wake(); });
} catch (e) {} })();
  </script>
  <script id="yukoThemeJs">
''')
rep("const qb0 = w.querySelector('.qb'), sc0 = qb0 ? qb0.scrollTop : 0; w.querySelector('.qp').innerHTML = h; const qb1 = w.querySelector('.qb'); if (qb1 && sc0) qb1.scrollTop = sc0; qBadge();\n      }\n      function qDraw() {",
    "qSet(w, h);\n      }\n      function qSet(w, h) { if (w.__qh === h) return; const fst = w.__qh === undefined; w.__qh = h; const qb0 = w.querySelector('.qb'), sc0 = qb0 ? qb0.scrollTop : 0; w.querySelector('.qp').innerHTML = h; const qb1 = w.querySelector('.qb'); if (qb1 && sc0) qb1.scrollTop = sc0; if (!fst) w.classList.add('rd'); qBadge(); }\n      function qDraw() {")
rep("const qb0 = w.querySelector('.qb'), sc0 = qb0 ? qb0.scrollTop : 0; w.querySelector('.qp').innerHTML = h; const qb1 = w.querySelector('.qb'); if (qb1 && sc0) qb1.scrollTop = sc0; qBadge();\n      }\n      function qOpen() {",
    "qSet(w, h);\n      }\n      function qOpen() {")
rep("#rwQs .qc.on{background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;animation:rwpIn .3s both}", "#rwQs .qc.on{background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;animation:rwpIn .3s both}#rwQs.rd .qc.on,#rwQs.rd .qp *{animation:none!important}")
open(p,'w',encoding='utf-8').write(s)
