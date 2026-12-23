"""ปล่อยเวอร์ชัน: python3 tools/dev/rel.py r.json $(TZ=Asia/Bangkok date +%Y-%m-%dT%H:%M:%S+07:00)
r.json = [v, เดิม, โน้ตไทย, pub[], dev[], {รหัสแถว AI_RELAY: แถวใหม่}, บรรทัด NOW, บรรทัด STATUS] ห้ามมี ' ในข้อความ"""
import sys,json
v,prev,note,pub,dev,relay,nw,st=json.load(open(sys.argv[1],encoding='utf-8')); at=sys.argv[2]
s=open('index.html',encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
q=lambda L:'['+', '.join("'"+x+"'" for x in L)+']'
rep("const APP_VERSION = '%s';"%prev,"const APP_VERSION = '%s';"%v)
rep("      { v: '%s', date:"%prev,"      { v: '%s', date: '%s', at: '%s', pub: %s, dev: %s },\n      { v: '%s', date:"%(v,at[:10],at,q(pub),q(dev),prev))
rep("      '%s': ['"%prev,"      '%s': ['%s'],\n      '%s': ['"%(v,note,prev)); open('index.html','w',encoding='utf-8').write(s)
t=open('docs/AI_RELAY.md',encoding='utf-8').read()
for k,line in relay.items():
    i=t.index('| '+k+' |'); j=t.index('\n',i); t=t[:i]+line+t[j:]
open('docs/AI_RELAY.md','w',encoding='utf-8').write(t)
sv,sp=v[:-2],prev[:-2]
t=open('docs/NOW.md',encoding='utf-8').read(); assert '## v'+sp+'\n' in t; open('docs/NOW.md','w',encoding='utf-8').write(t.replace('## v'+sp+'\n','## v'+sv+'\n- '+nw+'\n\n## v'+sp+'\n',1))
t=open('docs/STATUS.md',encoding='utf-8').read(); open('docs/STATUS.md','w',encoding='utf-8').write(t.replace('- v'+sp+':','- v'+sv+': '+st+'\n\n- v'+sp+':',1))
# รายงานใน HANDOFF: แถวใหม่ + ล้างงานค้าง
import subprocess,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import wip
F=sorted({os.path.basename(x[3:]).replace('.js','') for x in subprocess.run(['git','status','--porcelain'],capture_output=True,text=True).stdout.splitlines() if 'tools/' in x and '_check' not in x and 'tools/dev' not in x}|{os.path.basename(x).replace('.js','') for x in subprocess.run(['git','diff','--name-only','origin/main'],capture_output=True,text=True).stdout.splitlines() if x.startswith('tools/') and '_check' not in x and 'tools/dev' not in x})
wip.write([]); t=open('docs/HANDOFF.md',encoding='utf-8').read(); h,r=t.split('<!-- LOG -->\n',1); R=[x for x in r.splitlines() if x.startswith('|')]
open('docs/HANDOFF.md','w',encoding='utf-8').write(h+'<!-- LOG -->\n'+'\n'.join((['| %s | %s | %s | %s |'%(sv,at[:16].replace('T',' '),note.replace('|','/'),', '.join(F) or 'index.html')]+R)[:40])+'\n')

