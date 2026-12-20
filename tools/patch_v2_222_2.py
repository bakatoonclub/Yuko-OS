import re
p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
lines=s.split('\n'); idx=[i for i,l in enumerate(lines) if "{ id: 'rules'," in l]; assert len(idx)==1 and lines[idx[0]].rstrip().endswith('},'),lines[idx[0]][-40:]
del lines[idx[0]]; s='\n'.join(lines)
rep("const APP_VERSION = '2.222.1';","const APP_VERSION = '2.222.2';")
rep("      { v: '2.222.1',","      { v: '2.222.2', date: '2026-12-20', how: ['เอา \"วางกฎ Firestore\" ออกจากเมนูงานค้าง เพราะพี่แบงค์วางกฎเรียบร้อยแล้ว'], pub: [], items: ['rwTodo'] },\n      { v: '2.222.1',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/BACKLOG.md',encoding='utf-8').read()
d=re.sub(r"1\. วางกฎ Firestore ชุดใหม่[^\n]*\n","1. ~~วางกฎ Firestore~~ ✅ พี่แบงค์วางแล้ว (2026-12-20) — รอทดสอบ: ส่งสลิป/ประกาศทางการ\n",d,1)
open('docs/BACKLOG.md','w',encoding='utf-8').write(d)
