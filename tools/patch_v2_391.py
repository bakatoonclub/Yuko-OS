import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.390.0';","const APP_VERSION = '2.391.0';")
rep("{ v: '2.390.0'", "{ v: '2.391.0', date: '2026-12-21', pub: ['🤖 กล่อง “ข้อเสนอ & บั๊กจากผู้ใช้” (แอดมิน): แต่ละรายงานมีปุ่ม “ให้ AI วิเคราะห์” สรุปสาเหตุที่น่าจะเป็น จุดที่ควรตรวจ แนวทางแก้ และความเร่งด่วน (จำผลไว้ในเครื่อง) และปุ่ม “คัดลอกไปวางให้ Claude Code” รวมรายงาน+ผลวิเคราะห์พร้อมคำสั่ง'], dev: ['tools/fbai_v1.js: MutationObserver บน #fbaList เติมปุ่มต่อการ์ด; rwAi.chat (op ai) เรียกเมื่อกดเท่านั้น prompt วิศวกรอาวุโส ≤10 บรรทัด; cache localStorage rw_fbai_cache_v1 (40 รายการ); ไม่แก้กฎ/ข้อมูลใน Firestore'], items: [] },\n      { v: '2.390.0'")
a=s.index("/* v2.384 เครื่องเล่นวิดีโอสไตล์ใหม่"); b=s.index("</script>",a)
a2=s.index("/* v2.389–2.390 ผู้จัดการ/แอดมินแก้การ์ด"); b2=s.index("</script>",a2)+len("</script>")
s=s[:b2]+"\n<script>\n"+open('tools/fbai_v1.js',encoding='utf-8').read()+"</script>"+s[b2:]
open(path,'w',encoding='utf-8').write(s)
