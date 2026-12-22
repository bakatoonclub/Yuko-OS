from pathlib import Path
p=Path('index.html');s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:90],s.count(a))
 s=s.replace(a,b)
rep("const APP_VERSION = '2.430.0';", "const APP_VERSION = '2.431.0';")
rep('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      {v:'2.431.0',date:'2026-12-22',pub:['ปรับการตรวจบัญชีและการโหลดแอปให้เสถียรขึ้น'],dev:['Phone-number claims from Firebase can satisfy posting verification after email grace period without granting email-owner privileges; emulator configuration now precedes Firestore persistence; bounded mention encoding; update prompts omit raw developer notes'],items:[]},""")
rep("      '2.430.0':['มีการ์ด", "      '2.431.0':['ปรับการตรวจบัญชีและการโหลดแอปให้เสถียรขึ้น'],\n      '2.430.0':['มีการ์ด")
rep('assets/realworld.css?v=2.430.0','assets/realworld.css?v=2.431.0')
a="            try { C.db.enablePersistence({ synchronizeTabs: true }).catch(function () {}); } catch (e) {} /* v2.275 แคชในเครื่อง ลดการอ่านซ้ำ */\n"
rep(a,'')
rep("            C.auth.onAuthStateChanged(u => {", "            if (!emuHost) { try { C.db.enablePersistence({ synchronizeTabs: true }).catch(function () {}); } catch(e) {} }\n            C.auth.onAuthStateChanged(u => {")
rep("const payload=JSON.stringify({p:String(cloudPost).slice(0,90),t:String(text||'').slice(0,22)}).slice(0,140);", "const packed={p:String(cloudPost).slice(0,90),t:String(text||'').slice(0,22)};let payload=JSON.stringify(packed);while(payload.length>140&&packed.t){packed.t=packed.t.slice(0,-1);payload=JSON.stringify(packed);}")
rep("        : note;", "        : 'พร้อมอัปเดตเวอร์ชันใหม่';")
rep("document.getElementById('updPopNote').textContent = `${note} • ไม่ต้องสร้างไอคอนหน้าจอซ้ำค่ะ`;", "document.getElementById('updPopNote').textContent = 'ปรับปรุงการใช้งานและความเสถียร ดูรายละเอียดได้หลังอัปเดต';")
p.write_text(s)
p=Path('firestore.rules');rules=p.read_text();old="function emailOk() { return request.time < timestamp.date(2027, 1, 3) || request.auth.token.email_verified == true; }";assert rules.count(old)==1
rules=rules.replace(old,"""function emailOk() {
      return signedIn() && (request.time < timestamp.date(2027, 1, 3)
        || request.auth.token.get('email_verified', false) == true
        || request.auth.token.get('phone_number', '').matches('^[+][1-9][0-9]{7,14}$'));
    }""");p.write_text(rules)
