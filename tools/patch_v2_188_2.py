p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep("if (handleEl) handleEl.textContent = '@' + cu.username + (cu.email ? ' • ' + cu.email : '');","if (handleEl) { handleEl.textContent = ''; handleEl.classList.add('hidden'); } // v2.188.2 ไม่โชว์ username/อีเมลบนโปรไฟล์")
rep("document.getElementById('mpUsername').textContent = '@' + target.username;","{ const _mu = document.getElementById('mpUsername'); _mu.textContent = ''; _mu.classList.add('hidden'); } // v2.188.2 ไม่โชว์ username")
rep("const APP_VERSION = '2.188.1';","const APP_VERSION = '2.188.2';")
rep("      { v: '2.188.1',","      { v: '2.188.2', date: '2026-12-20', pub: ['หน้าโปรไฟล์และไทม์ไลน์ไม่แสดง @username และอีเมลอีกต่อไป (เห็นเฉพาะชื่อที่แสดง)'], items: ['pfTimelineHandle/mpUsername ซ่อน'] },\n      { v: '2.188.1',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.188.1**","**v2.188.2**",1).rstrip('\n')+"\n- v2.188.2: ซ่อน @username/อีเมลบนหน้าโปรไฟล์+ไทม์ไลน์\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
