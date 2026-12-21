import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.395.0';","const APP_VERSION = '2.396.0';")
rep("{ v: '2.395.0'", "{ v: '2.396.0', date: '2026-12-21', pub: ['⚡ แก้การ์ดไอเท็ม/สัตว์ให้บันทึกแล้วเห็นทันที: เปลี่ยนชื่อ/รายละเอียด/ไอคอน/รูป หรือสร้างการ์ดใหม่ หน้าตลาดจะอัปเดตทันทีโดยไม่ต้องเปิดใหม่ (เดิมต้องรอและไม่มีอะไรเกิดขึ้น) • ถ้าบันทึกกับเซิร์ฟเวอร์ไม่สำเร็จ จะย้อนกลับและบอกสาเหตุชัดๆ (เช่น ยังไม่ได้วางกฎ Firestore ล่าสุด / ไม่มีสิทธิ์)'], dev: ['catedit: commit()/remove() optimistic (อัปเดต OV/OC → apply → rwPetRedraw → ปิดหน้าต่าง แล้ว set/delete; ล้มเหลว → revert + toast พร้อม e.code); snapshot ก็ redraw', 'pet IIFE: window.rwPetRedraw() (mkDraw+pfDraw+render), window.rwPetUninject(id)'], items: [] },\n      { v: '2.395.0'")
rep("      window.rwPetInject = function (arr) {","      window.rwPetRedraw = function () { try { if (mkEl) mkDraw(true); } catch (e) {} try { if (pfEl) pfDraw(true); } catch (e) {} try { render(); } catch (e) {} };\n      window.rwPetUninject = function (id) { try { const o = MK_ALL[id]; if (!o) return; if (MK[o.g]) MK[o.g] = MK[o.g].filter(function (x) { return x.id !== id; }); delete MK_ALL[id]; } catch (e) {} };\n      window.rwPetInject = function (arr) {")
a=s.index("/* v2.389–2.390 ผู้จัดการ/แอดมินแก้การ์ด"); b=s.index("</script>",a); s=s[:a]+open('tools/catedit_v1.js',encoding='utf-8').read()+s[b:]
open(path,'w',encoding='utf-8').write(s)
