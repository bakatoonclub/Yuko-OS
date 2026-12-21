p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.317.0';","const APP_VERSION = '2.318.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.318.0', date: '2026-12-21', pub: ['📱 บนมือถือซ่อนเมนู "ปรับหน้าจอคอม" แล้ว (แสดงเฉพาะบนคอม)'], dev: ['#rwDpCard display:none เป็นค่าเริ่มต้น แสดงเฉพาะ (min-width:768px)&(pointer:fine); ค่า deskpref เดิมบนมือถือไม่มีผลอยู่แล้ว'], items: [] },
""")
rep('<style id="rwCalm">\n','<style id="rwCalm">\n#rwDpCard{display:none!important}\n@media (min-width:768px) and (pointer:fine){#rwDpCard{display:flex!important}}\n')
open(p,'w',encoding='utf8').write(s)
