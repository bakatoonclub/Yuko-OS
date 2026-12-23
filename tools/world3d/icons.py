import re,sys,json
D,F=sys.argv[1:3]; s=open(F).read(); s2=s+''.join(open(F.replace('game.js',q+'.js')).read() for q in ['life','items','combat','place','net']); n=sorted(set(re.findall(r"\bic\('([a-z0-9-]+)'",s2))|set(re.findall(r"\bi: '([a-z0-9-]+)'",s2))|set('droplets mountain sword clover sparkles compass target heart shield user-round package coins minus gift settings circle-check swords map-pin flower-2 wand-sparkles wand shirt fish-symbol star message-circle fish cooking-pot'.split()))
o={}
for k in n:
    if k in ('bread','warp'): continue  # ชื่อของในกระเป๋า ไม่ใช่ไอคอน
    t=open(D+'/'+k+'.svg').read(); o[k]=re.sub(r'\s+/>','/>',re.sub(r'\s+',' ',re.sub(r'<!--.*?-->|<svg[^>]*>|</svg>','',t,flags=re.S))).strip().replace('"',"'")
s=re.sub(r'/\*IC\*/.*?/\*IC\*/',lambda m:'/*IC*/'+json.dumps(o)+'/*IC*/',s,flags=re.S); open(F,'w').write(s); print(len(o),'icons')
