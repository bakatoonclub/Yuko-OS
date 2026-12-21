import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.364.0';","const APP_VERSION = '2.365.0';")
rep("{ v: '2.364.0'", "{ v: '2.365.0', date: '2026-12-21', pub: ['📜 แก้ภารกิจประจำวันที่ทำไม่ติด: ภารกิจ “อยู่ในแอป 5/15/30 นาที”, “เปลี่ยนชุดให้น้อง” และ “ซื้อของในตลาด” เมื่อก่อนไม่นับความคืบหน้า ทำให้ครบ 6 ข้อรับโบนัสไม่ได้ — ตอนนี้นับแล้ว'], dev: ['QP k=online/outfit/buy ไม่มี qAdd() เรียกที่ไหนเลย → เพิ่ม qAdd(buy) ใน mkBuy, qAdd(outfit) ในปุ่มใส่/ถอดชุด (3 จุด), qAdd(online,null,1) ทุก 60 วิขณะแอปเปิดอยู่หน้าจอ'], items: [] },\n      { v: '2.364.0'")
rep("        save(); toast('ซื้อ ' + it.n + ' แล้ว ' + it.ic);\n","        save(); try { qAdd('buy'); } catch (e) {} toast('ซื้อ ' + it.n + ' แล้ว ' + it.ic);\n")
rep("S.eq[it.s] = S.eq[it.s] === id ? '' : id; save(); beep(600, 800);","S.eq[it.s] = S.eq[it.s] === id ? '' : id; save(); try { qAdd('outfit'); } catch (e) {} beep(600, 800);")
rep("else if (k === 'wear') { S.eq[it.s] = id; save(); ","else if (k === 'wear') { S.eq[it.s] = id; save(); try { qAdd('outfit'); } catch (e) {} ")
rep("if (it && S.owned.indexOf(id) >= 0) { S.eq[it.s] = id; save(); render(); pfDraw(true); beep(600, 900); }","if (it && S.owned.indexOf(id) >= 0) { S.eq[it.s] = id; save(); try { qAdd('outfit'); } catch (e) {} render(); pfDraw(true); beep(600, 900); }")
rep("      window.rwQuest = { open: qOpen, add: qAdd, ready: qReady };","      window.rwQuest = { open: qOpen, add: qAdd, ready: qReady };\n      setInterval(function () { try { if (!document.hidden && S && !S.dead) qAdd('online', null, 1); } catch (e) {} }, 60000);")
open(path,'w',encoding='utf-8').write(s)
