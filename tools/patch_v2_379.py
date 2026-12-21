import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.378.0';","const APP_VERSION = '2.379.0';")
rep("{ v: '2.378.0'", "{ v: '2.379.0', date: '2026-12-21', pub: ['🧠 รายงานบั๊กละเอียดและฉลาดขึ้น: เวลาแอปเจอข้อผิดพลาด การ์ดแจ้งทีมงานจะแนบ “สาเหตุที่น่าจะเป็น” + แนวทางแก้ + ตำแหน่งโค้ด + ปุ่มที่กดก่อนหน้า + ระดับความลื่นของเครื่อง ให้พี่แบงค์อ่านแล้วคัดลอกไปแก้ใน Claude Code ได้ทันที (ไม่เก็บข้อความที่พิมพ์ ไม่เก็บชื่อ/อีเมล)', '🐢 ตรวจอาการกระตุกตอนเลื่อนอัตโนมัติ: ถ้าเลื่อนฟีดแล้วเฟรมช้าต่อเนื่อง จะเด้งการ์ดให้กด “⚡ ลดเอฟเฟกต์” (ปรับเป็นโหมดประหยัดทันที) หรือส่งรายงาน'], dev: ['tools/diag_v1.js: window.rwDiag {analyze, block}; กฎ regex 9 ข้อ (null/undefined, TDZ, not defined, not a function, permission-denied, quota, storage, network, jank); เก็บ loc จาก window error + acts จากการคลิกปุ่ม/ลิงก์เท่านั้น (ไม่เก็บ input)', 'แพตช์ปุ่มส่งรายงาน + rwAutoSend: แทรก block หลัง msg (จำกัดรวม 1500 ตัวตามกฎ feedback ไม่ต้องวางกฎใหม่)', 'deskui: expose window.rwJank/rwApplyPerf; jank detector เทียบเดลต้าทุก 6 วิ (≥90 เฟรม, ช้า>30%, 2 รอบติด, การ์ดละ ≤1 ชม.) → rwErrCard + ปุ่ม #rwErrLite', 'ยังไม่เรียก AI (Worker op ai) อัตโนมัติเพื่อกันโควตา — ต่อยอดเป็นปุ่ม “ให้ AI วิเคราะห์” ฝั่งแอดมินได้'], items: [] },\n      { v: '2.378.0'")
rep("'[รายงานอัตโนมัติ] ' + cur.msg + '\\nหน้า: '","'[รายงานอัตโนมัติ] ' + cur.msg + (window.rwDiag ? window.rwDiag.block(cur.msg) : '') + '\\nหน้า: '")
rep("'[ตรวจพบอัตโนมัติ] ' + String(msg || '').slice(0, 300) + '\\nหน้า: '","'[ตรวจพบอัตโนมัติ] ' + String(msg || '').slice(0, 300) + (window.rwDiag ? window.rwDiag.block(msg) : '') + '\\nหน้า: '")
rep("</button><button type=\"button\" id=\"rwErrX\"","</button>' + (/กระตุก/.test(String(title || '')) ? '<button type=\"button\" id=\"rwErrLite\" style=\"height:38px;padding:0 12px;border-radius:12px;background:rgba(56,189,248,.25);border:1px solid rgba(56,189,248,.5);font-weight:800;font-size:12px\">⚡ ลดเอฟเฟกต์</button>' : '') + '<button type=\"button\" id=\"rwErrX\"")
# deskui block re-sync
a=s.index("/* v2.377 โลโก้ผีน้อยเดสก์ท็อป"); b=s.index("</script>",a)
s=s[:a]+open('tools/deskui_v1.js',encoding='utf-8').read()+s[b:]
rep("window.rwPerfPanel = panel; window.rwApplyPerf = applyPerf; window.rwJank = J;\n})();\n</script>\n" if False else "window.rwPerfPanel = panel; window.rwApplyPerf = applyPerf; window.rwJank = J;\n})();\n","window.rwPerfPanel = panel; window.rwApplyPerf = applyPerf; window.rwJank = J;\n})();\n</script>\n<script>\n"+open('tools/diag_v1.js',encoding='utf-8').read()+"")
open(path,'w',encoding='utf-8').write(s)
