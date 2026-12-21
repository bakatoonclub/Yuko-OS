p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.319.0';","const APP_VERSION = '2.320.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.320.0', date: '2026-12-21', pub: ['🛍️ แก้ตลาดสัตว์เลี้ยงโหลดไม่สำเร็จในบางเครื่อง: รอระบบคลาวด์พร้อมก่อน ลองโหลดซ้ำอัตโนมัติ (ไม่ค้างถ้าเน็ตช้า) และบอกสาเหตุชัดเจน เช่น ยังไม่ล็อกอิน / เน็ตมีปัญหา / ขอบ่อยเกินให้รอสักครู่'], dev: ['catLoad: รอ YukoCloud.ready+user สูงสุด 10 วิ (เดิมคืน false ทันทีถ้ายังไม่พร้อม), fetch มี AbortController 12 วิ + retry 2 ครั้ง (backoff 1.2s/2.5s), เก็บ catErr (login/net/rate/server) ให้ openMarket ใช้แสดงข้อความ, 429 ไม่ retry; ไม่ cache ความล้มเหลว'], items: [] },
""")
rep("""            const C = window.YukoCloud; if (!(C && C.ready && C.user)) { catP = null; return !!CATV; }
            const tok = await C.user.getIdToken(); const r = await fetch('https://yuko-media-app.tetsuyatabasa.workers.dev', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ op: 'catalog', have: CATV }) });
            const j = await r.json(); catAt = Date.now();
            if (j && j.ok && j.MK) {""","""            catErr = '';
            let C = window.YukoCloud; for (let w = 0; w < 20 && !(C && C.ready && C.user); w++) { await new Promise(function (z) { setTimeout(z, 500); }); C = window.YukoCloud; }
            if (!(C && C.ready && C.user)) { catP = null; catErr = (uid() ? 'cloud' : 'login'); return !!CATV; }
            let j = null;
            for (let t = 0; t < 3 && !(j && j.ok); t++) {
              if (t) await new Promise(function (z) { setTimeout(z, t === 1 ? 1200 : 2500); });
              try {
                const tok = await C.user.getIdToken(t > 0); const ac = new AbortController(), tm = setTimeout(function () { ac.abort(); }, 12000);
                const r = await fetch('https://yuko-media-app.tetsuyatabasa.workers.dev', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ op: 'catalog', have: CATV }), signal: ac.signal }); clearTimeout(tm);
                if (r.status === 429) { catErr = 'rate'; break; }
                j = await r.json(); if (!(j && j.ok)) catErr = 'server';
              } catch (e) { catErr = 'net'; }
            }
            catAt = Date.now();
            if (j && j.ok && j.MK) {""")
rep("      let catP = null, catAt = 0;","      let catP = null, catAt = 0, catErr = '';")
rep("else toast('โหลดตลาดไม่สำเร็จ ลองใหม่อีกครั้ง","else toast(catErr === 'login' ? 'ต้องล็อกอินก่อนถึงจะเข้าตลาดได้นะ' : catErr === 'rate' ? 'เปิดตลาดบ่อยไป รอสักครู่แล้วลองใหม่นะ' : catErr === 'net' ? 'เน็ตมีปัญหา โหลดตลาดไม่ได้ ลองใหม่อีกครั้งนะ' : 'โหลดตลาดไม่สำเร็จ ลองใหม่อีกครั้ง")
open(p,'w',encoding='utf8').write(s)
