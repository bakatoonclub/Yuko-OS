import re,sys,json
D,F=sys.argv[1:3]; s=open(F).read(); s2=s+''.join(open(F.replace('game.js',q+'.js')).read() for q in ['life','items','combat','place','net','quest','create','dungeon','party','chat','roster','more','gear','sky','tame','voice','boss','ui','coach','dock','pvp','pick','nowp']); n=sorted(set(re.findall(r"\bic\('([a-z0-9-]+)'",s2))|set(re.findall(r"\bi: '([a-z0-9-]+)'",s2))|set(re.findall(r"\|([a-z0-9-]+)\|[hobgtdwarfum]\|[0-3]\|",s2))|set('mic mic-off bug smile thumbs-up scale triangle-alert skull syringe armchair droplets paw-print hand package mountain send user-plus paw-print flame wind lock zap users-round refresh-cw door-open venus mars message-circle droplets mountain sword clover sparkles compass target heart shield user-round package coins minus gift settings circle-check swords map-pin flower-2 wand-sparkles wand shirt fish-symbol star message-circle fish cooking-pot'.split()))
o={}
for k in n:
    if k in ('bread','warp'): continue
    if k in ('venus','mars'): o[k]={'venus':"<circle cx='12' cy='8.5' r='5.5'/> <path d='M12 14v8'/> <path d='M8.5 18.5h7'/>",'mars':"<circle cx='10' cy='14' r='5.5'/> <path d='m14 10 6.5-6.5'/> <path d='M15 3.5h5.5V9'/>"}[k]; continue
    #  # ชื่อของในกระเป๋า ไม่ใช่ไอคอน
    t=open(D+'/'+k+'.svg').read(); o[k]=re.sub(r'\s+/>','/>',re.sub(r'\s+',' ',re.sub(r'<!--.*?-->|<svg[^>]*>|</svg>','',t,flags=re.S))).strip().replace('"',"'")
s=re.sub(r'/\*IC\*/.*?/\*IC\*/',lambda m:'/*IC*/'+json.dumps(o)+'/*IC*/',s,flags=re.S); open(F,'w').write(s); print(len(o),'icons')
