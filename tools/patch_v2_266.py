import re
p='index.html'; s=open(p,encoding='utf-8').read()
# 1) ลบข้อความขยะ "amber" ในข้อกำหนด
n=s.count('          <p class="text-slate-300 mb-1">amber</p>\n'); assert n==6,n
s=s.replace('          <p class="text-slate-300 mb-1">amber</p>\n','')
# 2) max-height:Nvh -> เพิ่มบรรทัด dvh ตามหลัง (มี vh เป็น fallback)
cnt=[0]
def f(m):
    cnt[0]+=1; return m.group(1)+m.group(2)+'vh;'+m.group(1)+m.group(2)+'dvh;'
s=re.sub(r'(max-height: ?)(\d+)vh;(?!\s*max-height: ?\d+dvh)',f,s)
print('inline',cnt[0])
# 3) CSS ตัวช่วยคลาส Tailwind vh -> dvh + ปรับกล่อง modal ให้อยู่ในพื้นที่ที่มองเห็นจริงของเบราว์เซอร์
vals=sorted(set(re.findall(r'max-h-\[(\d+)vh\]',s)),key=int)
rules=''.join('.max-h-\\[%svh\\]{max-height:%sdvh}'%(v,v) for v in vals)
mod=r"""    // ===== v2.266 หน้าต่างไม่ล้นจอในเบราว์เซอร์ (แถบ Safari/Chrome ย่อ-ขยาย): ใช้ความสูงแบบ dvh + safe-area =====
    (function () {
      const st = document.createElement('style'); st.id = 'rwVp266';
      st.textContent = '@supports (height:1dvh){""" + rules + r"""#termsModal,#memberProfileModal{height:100dvh}}'
        + '.fixed.inset-0.flex.items-center.justify-center{padding-bottom:max(1rem,env(safe-area-inset-bottom))}';
      document.head.appendChild(st);
      /* เก็บสถานะวิวพอร์ตจริงไว้ให้ส่วนอื่นใช้ (เดสก์ท็อป/มือถือ/แท็บเล็ต) */
      const upd = function () { try { const vv = window.visualViewport; document.documentElement.style.setProperty('--rw-vh', ((vv ? vv.height : innerHeight) * 0.01) + 'px'); } catch (e) {} };
      upd(); window.addEventListener('resize', upd); if (window.visualViewport) window.visualViewport.addEventListener('resize', upd);
    })();
"""
anchor="    // ===== v2.265 แถบเลื่อน"
assert s.count(anchor)==1
s=s.replace(anchor,mod+anchor)
s=s.replace("const APP_VERSION = '2.265.0';","const APP_VERSION = '2.266.0';")
k="      { v: '2.265.0',"; assert s.count(k)==1
s=s.replace(k,"      { v: '2.266.0', date: '2026-12-20', how: ['แก้หน้าต่าง (เช่น ข้อกำหนดการใช้บริการ) ที่ล้นจอใต้แถบเบราว์เซอร์ ตอนนี้ปรับความสูงตามพื้นที่ที่มองเห็นจริง และลบข้อความ amber ที่หลุดในข้อกำหนด'], pub: ['แก้หน้าต่างล้นจอในเบราว์เซอร์'], items: ['แก้หน้าต่างที่ล้นจอในเบราว์เซอร์มือถือ ให้พอดีกับพื้นที่ที่มองเห็น'] },\n"+k)
open(p,'w',encoding='utf-8').write(s)
