"""แก้ index.html + โมดูลใน tools/ พร้อมกัน (เจอ anchor ไม่ครบ 1 ครั้ง = หยุด ไม่เขียนอะไร)
import sys; sys.path.insert(0,'tools/dev'); from mod import M; m=M()
m.mod('tools/x_v1.js',[(เดิม,ใหม่)]); m.ix([(เดิม,ใหม่)]); m.add('tools/new_v1.js'); m.done()"""
import sys
class M:
    def __init__(z): z.s=open('index.html').read(); z.W={}
    def mod(z,f,P):
        o=z.W.get(f) or open(f).read(); o=o.strip(); assert z.s.count(o)==1,f; n=o
        for a,b in P:
            assert n.count(a)==1,(f,n.count(a),a[:90]); n=n.replace(a,b)
        z.s=z.s.replace(o,n); z.W[f]=n+'\n'
    def add(z,f):
        i=z.s.rindex('</body>'); z.s=z.s[:i]+'<script>\n'+open(f).read().strip()+'\n</script>\n'+z.s[i:]
    def ix(z,P):
        for a,b in P:
            assert z.s.count(a)==1,(z.s.count(a),a[:90]); z.s=z.s.replace(a,b)
    def done(z):
        open('index.html','w').write(z.s)
        for f in z.W: open(f,'w').write(z.W[f])
