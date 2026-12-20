p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mod=open('tools/follow_module.js',encoding='utf-8').read()
rep("    // ===== v2.262 ปุ่มยศบนไทม์ไลน์", mod+"    // ===== v2.262 ปุ่มยศบนไทม์ไลน์")
rep("        cu.following.splice(idx, 1);\n        target.followers = target.followers.filter(x => x !== cu.id);","        cu.following.splice(idx, 1);\n        target.followers = target.followers.filter(x => x !== cu.id);\n        try { if (window.rwFollow) window.rwFollow.push(targetId, false); } catch (e) {}")
rep("        recordProfileInteraction(targetId, 'follow');\n        showToast(`กำลังติดตาม","        recordProfileInteraction(targetId, 'follow');\n        try { if (window.rwFollow) { window.rwFollow.push(targetId, true); window.rwFollow.burst(); } } catch (e) {}\n        showToast(`กำลังติดตาม")
rep("const APP_VERSION = '2.271.4';","const APP_VERSION = '2.272.0';")
rep("      { v: '2.271.4', date: '2026-12-20',","      { v: '2.272.0', date: '2026-12-20', how: ['ระบบผู้ติดตามใหม่: การ์ดยอดผู้ติดตาม/กำลังติดตามสวยเรืองแสงบนโปรไฟล์ตัวเองและคนอื่น มีระดับ (ดาวรุ่ง ขวัญใจ ยอดนิยม ตำนาน) แตะดูรายชื่อ ค้นหา และติดตามกลับได้ ซิงก์ข้ามอุปกรณ์ แจ้งเตือนเมื่อมีคนติดตาม และฉลองเมื่อครบ 10/50/100/500/1000 คน'], pub: ['ระบบผู้ติดตามใหม่ สวยและซิงก์ข้ามเครื่อง'], items: ['ระบบผู้ติดตามใหม่: ดูยอด รายชื่อ แจ้งเตือน และฉลองหมุดหมาย'] },\n      { v: '2.271.4', date: '2026-12-20',")
open(p,'w',encoding='utf-8').write(s)
r=open('firestore.rules',encoding='utf-8').read()
a="    // v2.197 ข้อมูลเครื่อง (ผู้ใช้ยินยอมแล้วเท่านั้น)"
assert r.count(a)==1
r=r.replace(a,"""    // v2.272 ผู้ติดตาม: เอกสาร follows/{ผู้ติดตาม_ผู้ถูกติดตาม} ทุกคนที่ล็อกอินอ่านได้ สร้าง/ลบได้เฉพาะเจ้าของฝั่งผู้ติดตาม
    match /follows/{id} {
      allow read: if signedIn();
      allow create: if signedIn() && !blocked() && request.resource.data.keys().hasOnly(['f', 't', 'ts'])
        && request.resource.data.f == request.auth.uid && request.resource.data.t is string
        && request.resource.data.t != request.auth.uid && id == request.auth.uid + '_' + request.resource.data.t;
      allow delete: if signedIn() && resource.data.f == request.auth.uid;
    }
"""+a)
open('firestore.rules','w',encoding='utf-8').write(r)
