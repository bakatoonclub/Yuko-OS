#!/usr/bin/env python3
"""v2.628 ของหายากจากโลกผจญภัยที่ขายในตลาดผู้เล่นได้ (ซื้อในร้านไม่ได้เท่านั้น) • ราคากลางเป็น RW มาจากที่เดียวคือตารางนี้
รันหลังเพิ่มของใน tools/world3d/more.js: python3 tools/dev/w3mkt.py → เขียนลง Worker และ petmarket_v1.js ให้ตรงกัน (แล้ว embed petmarket ใหม่ด้วย mod.py)"""
import re,json,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'); s=open(R+'/tools/world3d/more.js',encoding='utf8').read(); B=[0,30,70,170]
E={'h':'👑','o':'👗','b':'🪽','g':'🥽','t':'🫧','d':'🐎','w':'🪄','a':'🛡️','r':'🎣','f':'🍲','u':'🧿','m':'🏺'}; X=dict(h5='💐',h8='🐲',h9='😇',h12='🛸',b5='🦇',b7='❄️',g3='🦊',x10='🎂',x14='🍮',x15='🍵',u5='🎵',u11='📡',m1='🧜',m2='🏆',m3='🪙',m4='⚫',m5='🐚',m6='🗺️',m7='⚛️',m8='👽',m9='💾',m10='🏮',m11='🪔',m12='🗡️',m13='🥚',m14='🪶',m15='⏳',m16='💿')
o={}
for l in re.search(r'ROWS = `(.*?)`',s,re.S)[1].split('\n'):
    i,n,_,k,r,p=l.split('|')[:6]
    if int(p)==0 and int(r)>=1: o['w3_'+i]=[n,X.get(i,E[k]),B[int(r)]]
M=dict(pearl='🫧',coral='🪸',seag='💎',scale='🧜',truf='🟤',fmush='🍄',mmush='🍄',moonp='🌸',mith='🪨',amber='🟠',silk='🧵',feath='🪶',ufop='🛸',ufoc='💽',ufog='🟢')
for k,n,v in re.findall(r"(\w+): \['([^']+)', (\d+), '#\w+', '",s[s.index('Object.assign(MATS'):]): o['w3_m_'+k]=[n,M.get(k,'📦'),max(4,round(int(v)*.6))]
j=json.dumps(o,ensure_ascii=False,separators=(',',':'))
for f,a in [('/tools/worker/delete-video.js','const W3M = '),('/tools/petmarket_v1.js','var W3M = ')]:
    t=open(R+f,encoding='utf8').read(); assert t.count(a)==1,f; t=re.sub(re.escape(a)+r'\{.*?\};',lambda m:a+j+';',t,count=1); open(R+f,'w',encoding='utf8').write(t)
print(len(o),'ชิ้น')
