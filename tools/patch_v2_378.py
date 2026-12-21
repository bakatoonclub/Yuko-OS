import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.377.0';","const APP_VERSION = '2.378.0';")
rep("{ v: '2.377.0'", "{ v: '2.378.0', date: '2026-12-21', pub: ['📜 แก้หน้าต่างภารกิจประจำวันเลื่อนไม่ได้/เด้งกลับขึ้นบนสุด: ตอนนี้เลื่อนดูได้อิสระ ไม่กระโดดกลับตอนมีการอัปเดตหรือกดรับรางวัล • หน้าต่างและแผงเลื่อนทั้งแอปไม่ดึงหน้าเบื้องหลังเลื่อนตามอีกแล้ว'], dev: ['qDraw(): เก็บ/คืน scrollTop ของ .qb ก่อน/หลังเขียน innerHTML ใหม่ (สาเหตุ: qDraw ถูกเรียกซ้ำจาก qClaim/ตัวซิงก์ แล้วรีเซ็ตเลื่อน)', '.qb overscroll-behavior:contain + touch-action:pan-y; CSS ทั่วแอป overscroll-behavior:contain กับ [style*=overflow-y:auto],[style*=overflow:auto],.overflow-y-auto,.overflow-auto (rwDeskCss)'], items: [] },\n      { v: '2.377.0'")
rep("w.querySelector('.qp').innerHTML = h; qBadge();","const qb0 = w.querySelector('.qb'), sc0 = qb0 ? qb0.scrollTop : 0; w.querySelector('.qp').innerHTML = h; const qb1 = w.querySelector('.qb'); if (qb1 && sc0) qb1.scrollTop = sc0; qBadge();")
rep("#rwQs .qb{overflow-y:auto;","#rwQs .qb{overscroll-behavior:contain;touch-action:pan-y;overflow-y:auto;")
rep("st.textContent = '.rwNavLb{","st.textContent = '[style*=\"overflow-y:auto\"],[style*=\"overflow:auto\"],.overflow-y-auto,.overflow-auto{overscroll-behavior:contain}.rwNavLb{")
open(path,'w',encoding='utf-8').write(s)
