p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.320.0';","const APP_VERSION = '2.321.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.321.0', date: '2026-12-21', pub: ['📅 "เช็คอินรายวัน" อยู่ในภารกิจทุกวันแล้ว (เดิมสุ่มไม่เจอบางวัน) และนับให้อัตโนมัติเมื่อเข้าแอปในวันนั้น', '🎁 ทำภารกิจเสร็จได้รางวัลเข้าทันที ไม่ต้องกดรับเอง (เดิมต้องเปิดหน้าภารกิจแล้วกดรับ ถ้าไม่กดก็เหมือนไม่ได้ของ) รวมโบนัสครบทุกข้อด้วย และของที่ค้างไว้จะได้ย้อนหลังทันทีที่เปิดแอป'], dev: ['qPick: บังคับ ck1 เป็นภารกิจระดับง่ายข้อแรกทุกวัน; qDay: Q.p.checkin=1 อัตโนมัติ; qAuto() ใน qBadge (guard qAuto.b) เคลม RW ภารกิจที่ครบแต่ยังไม่รับ + เรียก qBonus เมื่อ cl>=6 + toast; ปุ่มรับเดิมยังอยู่ (กรณี S ไม่พร้อมตอนนั้น)'], items: [] },
""")
rep("take(1, 2); take(2, 3); take(3, 1); return out;","out.push('ck1'); used.checkin = 1; take(1, 1); take(2, 3); take(3, 1); return out;")
rep("Q.done = 1; S.qStreak = st;","Q.done = 1; S.qStreak = st;") if False else None
rep("ps: null, ids2: qPick(d) }; } return S.q; }","ps: null, ids2: qPick(d) }; } if (!S.q.p.checkin) S.q.p.checkin = 1; return S.q; }")
rep("      function qBadge() { try { qOrbSync(); } catch (e) {}","""      function qAuto() {
        if (qAuto.b || !S || S.dead) return; qAuto.b = 1;
        try { const Q = qDay(); if (!Q) return; let g = 0; qList().forEach(function (q) { if ((Q.p[q.k] || 0) >= q.n && Q.cl.indexOf(q.id) < 0) { Q.cl.push(q.id); S.coins = (S.coins || 0) + q.r; g += q.r; } }); if (g) { save(); try { toast('📜 ภารกิจสำเร็จ! +' + g + ' RW เข้ากระเป๋าแล้ว'); beep(660, 880); } catch (e) {} } if (!Q.bn && Q.cl.length >= 6) qBonus(); } catch (e) {} finally { qAuto.b = 0; }
      }
      function qBadge() { try { qAuto(); } catch (e) {} try { qOrbSync(); } catch (e) {}""")
open(p,'w',encoding='utf8').write(s)
