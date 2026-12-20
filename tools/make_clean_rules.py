# สร้าง docs/firestore.rules.clean.txt จาก firestore.rules (ตัดคอมเมนต์ // แบบรู้จักเครื่องหมายคำพูด)
import re
src=open('firestore.rules',encoding='utf-8').read().split('\n'); out=[]
for ln in src:
    q=None; i=0; cut=len(ln)
    while i<len(ln):
        c=ln[i]
        if q:
            if c=='\\': i+=1
            elif c==q: q=None
        else:
            if c in '\'"': q=c
            elif c=='/' and ln[i:i+2]=='//': cut=i; break
        i+=1
    t=ln[:cut].rstrip()
    if t.strip(): out.append(t)
open('docs/firestore.rules.clean.txt','w',encoding='utf-8').write('\n'.join(out)+'\n')
t='\n'.join(out); print(len(t.encode()), t.count('{'), t.count('}'))
