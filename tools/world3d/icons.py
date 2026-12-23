import re,sys,json
D,F=sys.argv[1:3]; s=open(F).read(); n=sorted(set(re.findall(r"\bic\('([a-z0-9-]+)'",s))|set(re.findall(r"\bi: '([a-z0-9-]+)'",s))|set('circle-check swords map-pin flower-2 wand-sparkles'.split()))
o={}
for k in n:
    t=open(D+'/'+k+'.svg').read(); o[k]=re.sub(r'\s+/>','/>',re.sub(r'\s+',' ',re.sub(r'<!--.*?-->|<svg[^>]*>|</svg>','',t,flags=re.S))).strip().replace('"',"'")
s=re.sub(r'/\*IC\*/.*?/\*IC\*/',lambda m:'/*IC*/'+json.dumps(o)+'/*IC*/',s,flags=re.S); open(F,'w').write(s); print(len(o),'icons')
