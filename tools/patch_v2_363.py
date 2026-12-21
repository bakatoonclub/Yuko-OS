import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.362.0';","const APP_VERSION = '2.363.0';")
rep("{ v: '2.362.0'", "{ v: '2.363.0', date: '2026-12-21', pub: ['🎁 ของขวัญขึ้นหน้าฟีด! เมื่อพี่แบงค์สร้างโค้ดรับของ จะมีการ์ด “ของขวัญจาก…” ขึ้นบนสุดของฟีดข่าว ทุกคนกด “รับเลย” ได้คนละ 1 ครั้งจนกว่าหมดเขต • หลังรับจะเห็นรายชื่อว่าใครรับไปแล้วบ้าง • ทุกครั้งที่มีคนรับ จะมีป๊อปอัปแจ้งเตือนสวยๆ พร้อมเสียง 3 วินาที (แอนิเมชันเข้า-ออกสุ่มทุกครั้ง) • ตอนคุณรับของขวัญก็แจ้งแบบเดียวกัน'], dev: ['gifts/{code} (ประกาศ, owner เขียน, signedIn อ่าน) + gifts/{code}/claimed/{uid} {uid,n,ts} (คนรับสร้างได้เองเมื่อมี codes/{code}/claims/{uid}) — rules ใหม่', 'IIFE v2.363: onSnapshot gifts (limit 6) + claimed (limit 60) → การ์ด #rwGiftBox ก่อน #feedPostsList, popup #rwGpWrap (สุ่ม 5 แบบเข้า/ออก, WebAudio chime, เคารพ __rwMute), สถานะ on/used จาก codes get cache 20s', 'แอดมินสร้างโค้ด: ช่อง “ประกาศขึ้นหน้าฟีด” (ค่าเริ่ม ติ๊ก) สร้าง gifts doc; ลบโค้ดลบ gifts ด้วย; redeem() เรียก rwGiftClaimed'], items: [] },\n      { v: '2.362.0'")
rep("          popup(d, list.length ? list :","          try { window.rwGiftClaimed && window.rwGiftClaimed(code, d); } catch (e) {}\n          popup(d, list.length ? list :")
rep("><div id=\"cdMsgOut\" style=\"margin-top:8px","><label style=\"display:flex;gap:8px;align-items:center;margin-top:10px;font-size:12.5px;font-weight:700\"><input type=\"checkbox\" id=\"cdPub\" checked> 📣 ประกาศขึ้นหน้าฟีดข่าว ให้ทุกคนกดรับได้เลย</label><div id=\"cdMsgOut\" style=\"margin-top:8px")
rep("msg = ''; F.items = {}; showToast('สร้างโค้ด ' + code + ' แล้ว', 'success');","try { const pb = d.querySelector('#cdPub'); if (!pb || pb.checked) await C.db.collection('gifts').doc(code).set({ code: code, ev: ev, title: ev, rw: rw, items: items, msg: v('cdMsg').trim().slice(0, 120), from: fr, to: to, max: Math.max(0, parseInt(v('cdMax'), 10) || 0), ts: Date.now(), by: C.user.uid }); } catch (e2) { showToast('สร้างโค้ดแล้ว แต่ประกาศขึ้นฟีดไม่ได้ (ต้องวางกฎใหม่)', 'warn'); }\n            msg = ''; F.items = {}; showToast('สร้างโค้ด ' + code + ' แล้ว', 'success');")
rep("await C.db.collection('codes').doc(cd2).delete();","await C.db.collection('codes').doc(cd2).delete(); try { await C.db.collection('gifts').doc(cd2).delete(); } catch (e9) {}")
gift=open('tools/gift_v363.js',encoding='utf-8').read()
rep("    // ===== v2.356 ระบบปาร์ตี้ (สูงสุด 5 คน) =====", gift+"    // ===== v2.356 ระบบปาร์ตี้ (สูงสุด 5 คน) =====")
open(path,'w',encoding='utf-8').write(s)
