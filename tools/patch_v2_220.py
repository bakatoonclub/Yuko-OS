p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("if (!d || !d.v) return;\n            el.value = d.v; n++;","if (!d || !d.v || !d.v.trim()) return;\n            el.value = d.v; if (el.offsetParent !== null) n++;")
rep("const APP_VERSION = '2.219.0';","const APP_VERSION = '2.220.0';")
rep("      { v: '2.219.0',","      { v: '2.220.0', date: '2026-12-20', how: ['ไม่ขึ้นข้อความ กู้คืนข้อความที่พิมพ์ค้าง ถ้าไม่มีช่องที่มองเห็นและมีข้อความจริง (กันผู้ใช้งง)'], pub: ['แก้ข้อความแจ้งเตือนที่ทำให้งง'], items: ['rwDrafts toast'] },\n      { v: '2.219.0',")
open(p,'w',encoding='utf-8').write(s)
