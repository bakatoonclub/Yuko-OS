p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("const APP_VERSION = '2.400.0';","const APP_VERSION = '2.401.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.401.0', date: '2026-12-21', pub: ['🧩 วิดเจ็ตบนคอม (นาฬิกา ทางลัด Discord คีย์ลัด ลูกเล่น ชวนเพื่อน): ชี้แล้วมีปุ่ม – ย่อ และ ✕ ซ่อน • ลากย้ายไปวางตรงไหนก็ได้ • ลากมุมขวาล่างเพื่อยืด/หด • ย้ายแล้วจำตำแหน่งไว้ • มีปุ่ม “↺ คืนตำแหน่งวิดเจ็ตเดิม” ด้านล่างจอ (เรียกวิดเจ็ตที่ซ่อนกลับมาด้วย)', '✨ ย้ายวิดเจ็ตหรือปุ่มลอย (โลโก้ ภารกิจ แชตโลก แชตถึงเพื่อน ฯลฯ) จะมีแอนิเมชันและเสียงสุ่มทุกครั้ง • วิดเจ็ตมุมโค้งมนขึ้น และเปลี่ยนเงาสี่เหลี่ยมเป็นแสงฟุ้งตามรูปทรง'], dev: ['tools/deskwidget_v1.js: .rwdc ใน #rwDL/#rwDR ได้ data-wk (id หรือ คอลัมน์:หัวข้อ) + .rwdw-ct/.rwdw-rz; ลากแล้วย้ายเข้า #rwDFree (fixed, ซ่อนเมื่อไม่มี body.rw-deskon); state rw_dw_v1 {key:{x,y,w,h,mn,hide}}; #rwDwReset', 'box-shadow → filter:drop-shadow (ปิดเมื่อ rw-no-glow/rw-p-low); เอฟเฟกต์อนุภาคใช้ Web Animations บน element แยก ไม่แตะ transform ของปุ่มลอย; เสียงผ่าน rwAudio(); window.rwDW'], items: [] },\n")
a=s.index("/* v2.382 เดสก์ท็อป: (1) แถบซ้าย"); b=s.index("</script>",a)+len("</script>")
s=s[:b]+"\n<script>\n"+open('tools/deskwidget_v1.js',encoding='utf-8').read()+"</script>"+s[b:]
open(p,'w',encoding='utf-8').write(s)
