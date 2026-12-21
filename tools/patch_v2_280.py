p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.279.0';","const APP_VERSION = '2.280.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.280.0', date: '2026-12-21', how: ['ไลฟ์สดเปิดให้เฉพาะเจ้าของ แอดมิน และผู้ที่ได้รับสิทธิ์ \"ไลฟ์สด\" ก่อน (ประหยัดโควตา) ผู้ใช้ทั่วไปยังดูไลฟ์ได้ตามปกติ', 'เจ้าของเปิดให้ทุกคนไลฟ์ได้ที่ เมนู › 🎛️ ลูกเล่น & ธีม › 🎥 เปิดไลฟ์สดให้ทุกคน • ให้สิทธิ์รายคนที่หน้าจัดการผู้ใช้ (ติ๊ก ไลฟ์สด)', 'บังคับที่ฝั่งเซิร์ฟเวอร์ด้วย (กฎ Firestore lives + config/live)'], pub: ['ไลฟ์สดเปิดให้ทีมงานก่อน ระหว่างทดสอบความเสถียร'], items: ['ไลฟ์สด: ทีมงานและผู้ได้รับสิทธิ์เริ่มไลฟ์ได้ก่อน ผู้ใช้ทั่วไปยังเข้าดูได้'] },\n")
rep("      ['canExport', 'Export'],\n      ['isAdmin', 'จัดการผู้ใช้']","      ['canExport', 'Export'],\n      ['canLive', 'ไลฟ์สด'],\n      ['isAdmin', 'จัดการผู้ใช้']")
rep("canSyncDrive: true, canExport: true, isAdmin: true };","canSyncDrive: true, canExport: true, canLive: true, isAdmin: true };")
rep("canSyncDrive: false, canExport: false, isAdmin: false };","canSyncDrive: false, canExport: false, canLive: false, isAdmin: false };")
rep("canSyncDrive: false, canExport: true, isAdmin: false };","canSyncDrive: false, canExport: true, canLive: false, isAdmin: false };")
rep("      C.liveOpenHost = async function () {\n        const uid = myUid();\n        if (!uid || !C.db) { showToast('ต้องเข้าสู่ระบบบัญชี Cloud ก่อนถึงจะไลฟ์ได้ค่ะ', 'warn'); return; }",
"""      /* v2.280 ประตูไลฟ์สด: ทีมงาน/ผู้มีสิทธิ์ canLive เท่านั้น จนกว่าเจ้าของเปิด config/live.open */
      C.liveGate = async function () {
        try {
          if (hasPerm('canLive')) return true; if (window.__rwLiveOpen === true) return true; if (!C.db) return false;
          if (Date.now() - (C.__lgAt || 0) > 120000) { const sn = await C.db.collection('config').doc('live').get(); window.__rwLiveOpen = !!(sn.exists && sn.data().open === true); C.__lgAt = Date.now(); }
          return window.__rwLiveOpen === true;
        } catch (e) { return false; }
      };
      C.liveOpenHost = async function () {
        const uid = myUid();
        if (!uid || !C.db) { showToast('ต้องเข้าสู่ระบบบัญชี Cloud ก่อนถึงจะไลฟ์ได้ค่ะ', 'warn'); return; }
        if (!(await C.liveGate())) { showToast('🎥 ตอนนี้ไลฟ์สดเปิดให้ทีมงานและผู้ได้รับสิทธิ์ก่อน กำลังทดสอบความเสถียร เร็วๆ นี้จะเปิดให้ทุกคนค่ะ', 'info'); return; }""")
rep("      async function lvGoLive() {\n        const uid = myUid(); if (!uid || !LV.stream) return;","      async function lvGoLive() {\n        const uid = myUid(); if (!uid || !LV.stream) return;\n        if (!(await C.liveGate())) { showToast('ไลฟ์สดยังไม่เปิดให้ผู้ใช้ทั่วไปค่ะ', 'info'); return; }")
# owner switch in the effects panel
rep("          d.innerHTML = '<div style=\"width:100%;max-width:520px;","          const rows = (function () { let own = false; try { own = !!(window.YukoCloud && window.YukoCloud.myRole === 'owner'); } catch (e) {} return own ? ROWS.concat([['liveopen', '🎥 เปิดไลฟ์สดให้ทุกคน', 'ปิดอยู่ = เฉพาะผู้ดูแลและผู้ได้รับสิทธิ์ (ประหยัดโควตา) • เปิด = ผู้ใช้ทั่วไปไลฟ์ได้ (เจ้าของเท่านั้นที่เห็นปุ่มนี้)', false]]) : ROWS; })();\n          d.innerHTML = '<div style=\"width:100%;max-width:520px;")
rep("+ ROWS.map(function (r) { const on = window.rwFx.on(r[0], r[3]);","+ rows.map(function (r) { const on = r[0] === 'liveopen' ? window.__rwLiveOpen === true : window.rwFx.on(r[0], r[3]);")
rep("const b = e.target.closest('[data-fx]'); if (!b) return; const k = b.dataset.fx; const row = ROWS.filter(function (r) { return r[0] === k; })[0];\n          window.rwFx.set(k, !window.rwFx.on(k, row[3])); draw();",
"""const b = e.target.closest('[data-fx]'); if (!b) return; const k = b.dataset.fx;
          if (k === 'liveopen') { const C = window.YukoCloud; if (!(C && C.db && C.myRole === 'owner')) return; const nv = !(window.__rwLiveOpen === true); C.db.collection('config').doc('live').set({ open: nv, ts: Date.now() }).then(function () { window.__rwLiveOpen = nv; C.__lgAt = Date.now(); try { showToast(nv ? '🎥 เปิดไลฟ์สดให้ทุกคนแล้ว' : '🎥 ไลฟ์สดกลับเป็นเฉพาะทีมงาน/ผู้ได้รับสิทธิ์', 'info'); } catch (x) {} draw(); }).catch(function () { try { showToast('ตั้งค่าไม่สำเร็จ', 'warn'); } catch (x) {} }); return; }
          const row = ROWS.filter(function (r) { return r[0] === k; })[0];
          window.rwFx.set(k, !window.rwFx.on(k, row[3])); draw();""")
open(p,'w',encoding='utf-8').write(s); print('ok')
