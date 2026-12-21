import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("dev: ['fix: resize","dev: ['fix: #rwFanBg/#rwFanM/#rwFanD/#rwFanP หาย (null classList บน Safari tab-profile) → ensure() สร้างใหม่ใต้ body ทุกครั้งก่อนใช้ + กัน null', 'fix: resize")
rep("    function mobile() { return window.innerWidth < 1024; }\n    function build() {","""    function mobile() { return window.innerWidth < 1024; }
    function ensure() {
      var B = document.body; if (!B) return false;
      function mkEl(tag, id, html) { if (!qs(id)) { var e = document.createElement(tag); e.id = id; if (html) e.innerHTML = html; B.appendChild(e); } else if (qs(id).parentNode !== B && id !== 'rwFanD') { B.appendChild(qs(id)); } }
      mkEl('div', 'rwFanBg'); mkEl('div', 'rwFanM'); mkEl('div', 'rwFanP');
      if (!qs('rwFanD')) { var d = document.createElement('button'); d.type = 'button'; d.id = 'rwFanD'; d.title = 'เมนูลัดผู้ช่วย'; d.setAttribute('aria-label', 'เมนูลัดผู้ช่วย'); d.innerHTML = '<span class="orb-aura" style="top:-10px"></span><span class="orb"><span class="orb-in">✦</span></span>'; B.appendChild(d); }
      return !!(qs('rwFanBg') && qs('rwFanM') && qs('rwFanP'));
    }
    function build() {""")
rep("      isOn = v; if (!quiet) {","      if (!ensure()) return; isOn = v; if (!quiet) {")
rep("bg.classList.toggle('on', v); bg.classList.toggle('m', mobile());","if (bg) { bg.classList.toggle('on', v); bg.classList.toggle('m', mobile()); }")
open(path,'w',encoding='utf-8').write(s)
