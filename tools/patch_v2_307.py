p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.306.0';","const APP_VERSION = '2.307.0';")
rep("APP_CHANGELOG = [\n","APP_CHANGELOG = [\n      { v: '2.307.0', date: '2026-12-21', pub: ['น้องเลี้ยงจำชื่อที่ตั้งไว้ถาวร ไม่ต้องตั้งใหม่ แม้เปลี่ยนเครื่องหรือล็อกอินใหม่'], dev: ['pet: สำรองชื่อแยก rw_pet_name_<uid>/<cloudUid>; load() กู้ชื่อกลับถ้าสถานะน้องถูกรีเซ็ตเป็นค่าเริ่มต้น'], items: [] },\n")
rep("        if (!o.v) o.v = 1; delete o.__csync;\n","        if (!o.v) o.v = 1; delete o.__csync;\n        /* v2.307 กู้ชื่อที่เคยตั้งไว้ ถ้าน้องถูกรีเซ็ตเป็นค่าเริ่มต้น */ try { if (o.name === 'น้องแสง' && !o.renames) { const cu1 = cuid(); const sv = localStorage.getItem('rw_pet_name_' + id) || (cu1 && localStorage.getItem('rw_pet_name_' + cu1)) || ''; if (sv) { o.name = sv; o.renames = Math.max(1, o.renames || 0); } } } catch (e) {}\n")
rep("const js = JSON.stringify(S); localStorage.setItem(KEY0 + uid(), js); const cu = cuid();","const js = JSON.stringify(S); localStorage.setItem(KEY0 + uid(), js); const cu = cuid(); try { if (S.name && S.name !== 'น้องแสง') { localStorage.setItem('rw_pet_name_' + uid(), S.name); if (cu) localStorage.setItem('rw_pet_name_' + cu, S.name); } } catch (e) {}")
open(p,'w',encoding='utf8').write(s)
