/* v2.379 วินิจฉัยบั๊ก/อาการกระตุกเบื้องต้น (ไม่ใช้โควตา AI): จับตำแหน่ง error + การกระทำล่าสุด (เฉพาะปุ่ม/ลิงก์ ไม่เก็บข้อความที่พิมพ์) → สรุป "สาเหตุที่น่าจะเป็น" ภาษาไทยแนบไปกับรายงาน feedback • ตรวจกระตุกตอนเลื่อนแล้วเด้งการ์ดให้ลดเอฟเฟกต์/ส่งรายงาน */
(function () {
  const acts = []; let loc = '';
  document.addEventListener('click', function (e) {
    try { const t = e.target && e.target.closest && e.target.closest('button,a,[role=button],[data-tab],[data-menu-go]'); if (!t || /^(INPUT|TEXTAREA)$/.test(t.tagName)) return;
      const d = t.getAttribute('data-menu-go') || t.getAttribute('data-tab') || t.id || t.getAttribute('aria-label') || (t.textContent || '').trim().slice(0, 16) || t.tagName.toLowerCase();
      acts.push(String(d).replace(/\s+/g, ' ').slice(0, 24)); if (acts.length > 6) acts.shift(); } catch (x) {}
  }, true);
  window.addEventListener('error', function (e) { try { if (e && e.filename) loc = String(e.filename).split('/').pop().slice(0, 30) + ':' + e.lineno + ':' + e.colno; } catch (x) {} }, true);
  const R = [
    [/Cannot read[ ](?:property|properties) of (null|undefined)(?: \(reading '([^']+)'\))?/i, function (m) { return ['โค้ดอ่านค่า' + (m[2] ? " '" + m[2] + "'" : '') + ' จากข้อมูลที่ยังไม่มี (' + m[1] + ') — มักเพราะ element/ข้อมูลยังไม่ถูกสร้างหรือถูกลบก่อน', 'เช็ก null ก่อนใช้ หรือรอให้ข้อมูลโหลดเสร็จ']; }],
    [/Cannot access '?(\w+)'? before initialization/i, function (m) { return ['ใช้ตัวแปร ' + m[1] + ' ก่อนประกาศ (TDZ)', 'ย้ายการประกาศ const/let ขึ้นก่อนจุดที่เรียกใช้ตอนโหลด (ดู LESSONS: TDZ)']; }],
    [/(\w+) is not defined/i, function (m) { return ['ไม่พบตัวแปร/ฟังก์ชัน ' + m[1] + ' — ไม่ได้ประกาศ ชื่อผิด หรืออยู่คนละสโคป/สคริปต์', 'ตรวจชื่อ ลำดับการโหลดสคริปต์ หรือเปิดผ่าน window.' + m[1]]; }],
    [/(\S+) is not a function/i, function (m) { return ['เรียก ' + m[1] + ' ซึ่งไม่ใช่ฟังก์ชัน — ยังไม่ถูกติดตั้ง/ถูกทับ/ชื่อผิด', 'เช็กว่าฟังก์ชันถูกกำหนดก่อนเรียก (ถ้าเป็น window.xxx ต้องมีตัวป้องกัน typeof)']; }],
    [/permission-denied|insufficient permissions/i, function () { return ['กฎ Firestore ปฏิเสธการเขียน/อ่าน — กฎบนเซิร์ฟเวอร์น่าจะยังไม่ใช่ล่าสุด', 'วาง firestore.rules ล่าสุดใน Firebase Console แล้ว Publish']; }],
    [/resource-exhausted|quota/i, function () { return ['โควตา Firestore/Worker/พื้นที่เก็บข้อมูลเต็ม', 'ลดจำนวนอ่าน-เขียน หรือรอรีเซ็ตโควตารายวัน']; }],
    [/QuotaExceeded|localStorage|storage/i, function () { return ['พื้นที่เก็บข้อมูลในเครื่องเต็ม', 'ล้างแคช/ข้อมูลเก่า หรือลดขนาดข้อมูลที่เก็บ']; }],
    [/unavailable|network|offline|timeout|fetch/i, function () { return ['เครือข่ายหรือเซิร์ฟเวอร์ไม่ตอบชั่วคราว', 'มักหายเอง ถ้าเกิดซ้ำให้ตรวจ Worker/บริการปลายทาง']; }],
    [/jank/i, function () { return ['เลื่อนแล้วเฟรมช้า (>34ms) เกินเกณฑ์ — น่าจะเกิดจากเบลอ/เงา/แอนิเมชัน/รูป-วิดีโอจำนวนมากบนเครื่องที่ไม่แรง', 'ลดระดับความลื่น (ประหยัด) หรือปิดเบลอ/แอนิเมชัน แล้วดูสเปกเครื่อง']; }]
  ];
  function analyze(msg) { const t = String(msg || ''); for (let i = 0; i < R.length; i++) { const m = R[i][0].exec(t); if (m) return R[i][1](m); } return ['ยังสรุปสาเหตุแน่ชัดไม่ได้ — ดูตำแหน่ง/ขั้นตอนก่อนหน้าประกอบ', 'ลองทำซ้ำตามขั้นตอนก่อนหน้า แล้วดู stack']; }
  function block(msg) {
    try { const a = analyze(msg), J = window.rwJank || {}; const lv = (function () { try { return localStorage.getItem('rw_perf_lv') || 'auto'; } catch (e) { return 'auto'; } })();
      let cs = ''; try { const st = window.YukoCloud && window.YukoCloud.syncState ? window.YukoCloud.syncState() : null; if (st) cs = '\n☁️ ซิงก์: ' + st.why + (st.local ? ' • แอป ' + st.local : '') + (st.cloud ? ' • Cloud ' + st.cloud : ''); } catch (e) {}
      return cs + ('\n🧠 สาเหตุที่น่าจะเป็น: ' + a[0] + '\n🔧 แนวทาง: ' + a[1] + (loc ? '\n📍 ตำแหน่ง: ' + loc : '') + (acts.length ? '\n👣 ก่อนหน้านี้กด: ' + acts.join(' › ') : '') + '\n⚙️ ความลื่น: ' + lv + (window.rwDev && window.rwDev.tier ? ' • เครื่อง ' + window.rwDev.tier : '') + (J.fr ? ' • กระตุก ' + J.lg + '/' + J.fr + ' เฟรม' : '')).slice(0, 560);
    } catch (e) { return ''; }
  }
  window.rwDiag = { analyze: analyze, block: block };
  document.addEventListener('click', function (e) { const b = e.target && e.target.closest && e.target.closest('#rwErrLite'); if (!b) return; try { localStorage.setItem('rw_perf_lv', 'low'); window.rwApplyPerf && window.rwApplyPerf(); document.getElementById('rwErrCard') && document.getElementById('rwErrCard').remove(); showToast('⚡ ปรับเป็นโหมดประหยัดแล้ว ลองเลื่อนดูอีกครั้ง'); } catch (x) {} });
  /* ตรวจกระตุกตอนเลื่อน: ทุก 6 วิ ถ้าเฟรมที่วัดได้ ≥90 และช้าเกิน 30% ติดต่อกัน 2 รอบ → เด้งการ์ด (ไม่เกิน 1 ครั้ง/ชั่วโมง) */
  let bad = 0, lastCard = 0, pf = 0, pl = 0;
  setInterval(function () {
    try { const J = window.rwJank; if (!J) return; const lv = localStorage.getItem('rw_perf_lv') || 'auto'; const df = J.fr - pf, dl = J.lg - pl; pf = J.fr; pl = J.lg; const ratio = df ? dl / df : 0;
      if (df >= 90 && ratio > 0.3 && lv !== 'low') bad++; else if (df >= 90) bad = 0;
      if (bad >= 2 && Date.now() - lastCard > 3600000 && typeof window.rwErrCard === 'function') { lastCard = Date.now(); bad = 0; window.rwErrCard('ตรวจพบอาการกระตุกตอนเลื่อน', new Error('jank: เฟรมช้า ' + dl + '/' + df + ' (' + Math.round(ratio * 100) + '%) ช้าสุด ' + Math.round(J.worst) + 'ms')); } } catch (e) {}
  }, 6000);
})();
