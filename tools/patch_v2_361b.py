import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("window.addEventListener('resize', function () { if (isOn) setOn(false); });","var wasM = window.innerWidth < 1024; window.addEventListener('resize', function () { var m = window.innerWidth < 1024; if (m !== wasM) { wasM = m; if (isOn) setOn(false, true); } });")
rep(".rwFi:active { scale: .96; }",".rwFi { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }\n    .rwFi:active { scale: .96; }")
rep("dev: ['rwFan: WebAudio","dev: ['fix: resize (แถบ URL มือถือย่อ/ขยาย) เคยปิดพัดเอง → ปิดเฉพาะตอนข้าม breakpoint 1024', 'rwFan: WebAudio")
open(path,'w',encoding='utf-8').write(s)
