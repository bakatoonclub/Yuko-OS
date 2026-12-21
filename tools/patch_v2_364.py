import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.363.0';","const APP_VERSION = '2.364.0';")
rep("{ v: '2.363.0'", "{ v: '2.364.0', date: '2026-12-21', pub: ['👥 แก้กดยอมรับคำเชิญปาร์ตี้แล้วขึ้น “เข้าร่วมไม่สำเร็จ” — ตอนนี้เข้าร่วมได้ (ต้องวางกฎ Firestore ชุดใหม่)'], dev: ['rules parties read: เพิ่มเงื่อนไข exists(partyInvites/{uid_pid}) — runTransaction ใน accept() ต้อง tx.get(party) ก่อน update แต่ผู้ถูกเชิญยังไม่ใช่สมาชิก → permission-denied (เทส rules เดิมใช้ updateDoc ตรงๆ เลยไม่เจอ) เพิ่มเคสทดสอบ 149/0'], items: [] },\n      { v: '2.363.0'")
open(path,'w',encoding='utf-8').write(s)
