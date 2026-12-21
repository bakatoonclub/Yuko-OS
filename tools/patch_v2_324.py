p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.323.0';","const APP_VERSION = '2.324.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.324.0', date: '2026-12-21', pub: ['📬 ระบบรายงาน: เรื่องที่แก้เสร็จแล้วจะย้ายไปอยู่ในกลุ่ม "✅ เสร็จแล้ว" อัตโนมัติ (ไม่ค้างในรายการที่ยังเปิด) และผู้แจ้งจะได้รับแจ้งเตือนว่า "แก้ไขสำเร็จแล้ว ขอบคุณที่แจ้งปัญหาเข้ามา"'], dev: ['FIXED{id:[ver,msg]} เพิ่ม LY622gruCRXXAlrlXe97 (2.310.0); loadAdmin: เจ้าของ/แอดมินเปิดหน้ารายงาน → เอกสารที่อยู่ใน FIXED และ APP_VERSION>=ver แต่ยังไม่ done/rejected จะถูก update เป็น status=done + note (ตามกฎเดิม แอดมินแก้ status/note ได้) แล้ว watchReplies ฝั่งผู้แจ้งจะเด้งแจ้งเตือน; ข้อความ done = note + "แก้ไขสำเร็จแล้ว ขอบคุณที่แจ้งปัญหาเข้ามา"; ทุกครั้งที่แก้บั๊กที่มี id รายงาน ให้เพิ่มเข้า FIXED'], items: [] },
""")
rep("const FIXED = { 'DAmIUc9WDgmML8TR2pXt': ['2.271.3', 'แก้ให้อัปโหลดรูปบน Android ได้แล้ว'] };","const FIXED = { 'DAmIUc9WDgmML8TR2pXt': ['2.271.3', 'แก้ให้อัปโหลดรูปบน Android ได้แล้ว'], 'LY622gruCRXXAlrlXe97': ['2.310.0', 'แก้ให้เปิดโปรไฟล์น้องได้ปกติบนจอกว้างแล้ว'] };")
rep("msg = (x.note ? x.note + ' — ' : '') + String(x.text || '').slice(0, 60); }","msg = x.status === 'done' ? ((x.note ? x.note + ' — ' : '') + 'แก้ไขสำเร็จแล้ว ขอบคุณที่แจ้งปัญหาเข้ามานะคะ') : ((x.note ? x.note + ' — ' : '') + String(x.text || '').slice(0, 60)); }")
rep("items = sn.docs.map(d => ({ id: d.id, ...d.data() })); drawAdmin(); } catch (e) { $('fbaList')","items = sn.docs.map(d => ({ id: d.id, ...d.data() })); items.forEach(function (it) { try { const f = FIXED[it.id]; if (f && vGe(APP_VERSION, f[0]) && it.status !== 'done' && it.status !== 'rejected') { it.status = 'done'; it.note = f[1].slice(0, 300); C.db.collection('feedback').doc(it.id).update({ status: 'done', note: it.note, reviewedBy: myUid(), reviewedAt: Date.now() }).catch(function () {}); } } catch (e) {} }); drawAdmin(); } catch (e) { $('fbaList')")
open(p,'w',encoding='utf8').write(s)
