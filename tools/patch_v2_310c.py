p='index.html';s=open(p,encoding='utf8').read()
a="const sk = MK_ALL[S.skin] || MK.chr[0];\n        const props"
assert s.count(a)==1
s=s.replace(a,"const sk = MK_ALL[S.skin] || MK.chr[0] || {}; /* v2.310 แคตตาล็อกยังไม่โหลด → ไม่พัง */\n        const props")
open(p,'w',encoding='utf8').write(s)
