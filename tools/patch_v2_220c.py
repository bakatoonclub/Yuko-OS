p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep('  <meta http-equiv="Content-Security-Policy"','  <meta name="robots" content="noai, noimageai">\n  <meta name="googlebot" content="noai, noimageai">\n  <meta http-equiv="Content-Security-Policy"')
rep("const APP_VERSION = '2.220.1';","const APP_VERSION = '2.220.2';")
rep("      { v: '2.220.1',","      { v: '2.220.2', date: '2026-12-20', how: ['เพิ่ม robots.txt + meta noai กันบอท AI เก็บข้อมูล/ซอร์สเว็บ (กันได้เฉพาะบอทที่เคารพกติกา)'], pub: [], items: ['robots.txt'] },\n      { v: '2.220.1',")
open(p,'w',encoding='utf-8').write(s)
