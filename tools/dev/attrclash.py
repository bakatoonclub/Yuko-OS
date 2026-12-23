#!/usr/bin/env python3
"""v2.628 หาชื่อ data-* ที่ตัวดักคลิกระดับ document ใช้แบบไม่ระบุกล่อง แล้วไปชนกับหน้าต่างของไฟล์อื่น (บทเรียน: data-qs ของสลับบัญชีดักปุ่มหน้าพากย์จนอัดเสียงไม่ได้)
ใช้: python3 tools/dev/attrclash.py  → ออก 1 ถ้าพบการชนที่ยังไม่ได้ยกเว้น"""
import re,glob,os,sys
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'); ix=open(R+'/index.html',encoding='utf8').read()
B=[open(R+'/world/game.js',encoding='utf8').read()]+[b for b in re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>',ix,re.S) if len(b)>200]; name=lambda b:(re.search(r'window\.(\w+)',b) or [0,'?'])[1]
use={}
for i,b in enumerate(B):
    for a in set(re.findall(r'[<\s](data-[a-z0-9-]+)(?==|\s|>|\')',b))|{'data-'+re.sub('([A-Z])',lambda m:'-'+m[1].lower(),x) for x in re.findall(r'\.dataset\.(\w+)\s*=[^=]',b)}|set(re.findall(r"setAttribute\('(data-[a-z0-9-]+)'",b)): use.setdefault(a,set()).add(i)
OK=set(sys.argv[1:]); bad=0
for i,b in enumerate(B):
    for m in re.finditer(r"(?:document|window|W)\.addEventListener\('(click|pointerdown|pointerup|touchstart|touchend|mousedown|dblclick|contextmenu)'",b):
        seg=b[m.start():m.start()+900]; end=re.search(r"\}, *(?:true|\{[^}]*\}|false)?\)?;",seg); 
        for c in re.findall(r"closest\((['\"])(.*?)\1\)",seg[:end.end() if end else 900]):
            for s in c[1].split(','):
                q=re.fullmatch(r"\s*\[(data-[a-z0-9-]+)\]\s*",s)
                if q and len(use.get(q[1],set())-{i})>0 and q[1] not in OK:
                    stop='Propagation' in seg[:700]; bad+=1; print(q[1],'| ตัวดัก:',name(b),i,m[1],'| ใช้ใน:',[name(B[j])+' '+str(j) for j in use[q[1]]-{i}][:6],'|',seg[:0]+('หยุด' if 'top' in seg and 'Propagation' in seg else 'ผ่าน'))
print('ชน',bad); sys.exit(1 if bad else 0)
