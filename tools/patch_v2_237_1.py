p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mod = """    // ===== v2.237.1 ปุ่ม Discord ทางการ (เมนูซ้าย + หน้าเมนู) — ตั้งลิงก์เชิญที่ RW_DISCORD =====
    const RW_DISCORD = ''; /* ใส่ลิงก์เชิญ Discord ทางการ (https://discord.gg/xxxx) — ไม่ใช่ความลับ */
    (function () {
      const SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="#fff" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>';
      function openDiscord() {
        if (!RW_DISCORD) { showToast('ห้อง Discord กำลังเตรียมเปิดเร็วๆ นี้ค่ะ 💜', 'info'); return; }
        try { window.open(RW_DISCORD, '_blank', 'noopener'); } catch (e) { location.href = RW_DISCORD; }
      }
      window.rwOpenDiscord = openDiscord;
      function add() {
        const g = document.querySelector('#fbLeftDrawerPanel .grid.grid-cols-3');
        if (g && !document.getElementById('ldDiscordBtn')) {
          const b = document.createElement('button'); b.type = 'button'; b.id = 'ldDiscordBtn'; b.className = 'p-3 rounded-xl text-left transition'; b.style.cssText = 'background:linear-gradient(135deg,#5865F2,#4752c4)';
          b.innerHTML = '<div style="height:28px;display:flex;align-items:center">' + SVG + '</div><div class="text-xs font-bold text-white mt-1">Discord</div>';
          b.addEventListener('click', openDiscord); g.appendChild(b);
        }
        const ref = document.querySelector('button[data-menu-go="invite"]');
        if (ref && !document.getElementById('rwDcCard')) {
          const c = document.createElement('button'); c.type = 'button'; c.id = 'rwDcCard'; c.className = ref.className; c.style.cssText = 'background:linear-gradient(135deg,rgba(88,101,242,.55),rgba(71,82,196,.4));border-color:rgba(88,101,242,.6)';
          c.innerHTML = '<span style="height:24px;display:flex;align-items:center">' + SVG + '</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">Discord ทางการ</span><span class="block text-[11px] text-slate-200 leading-tight mt-0.5">คุยกัน • แจ้งบั๊ก</span></span>';
          c.addEventListener('click', openDiscord); ref.parentNode.appendChild(c);
        }
      }
      add(); const rm1 = renderMenuHub; renderMenuHub = function () { rm1(); try { add(); } catch (e) {} };
      setTimeout(add, 1500);
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
rep("const APP_VERSION = '2.237.0';","const APP_VERSION = '2.237.1';")
rep("      { v: '2.237.0',","      { v: '2.237.1', date: '2026-12-20', how: ['เพิ่มปุ่ม Discord ทางการ ที่เมนูซ้ายมือและหน้าเมนู (ไอคอน Discord สีม่วง) แตะแล้วเปิดห้อง Discord'], pub: ['เพิ่มปุ่ม Discord ทางการ'], items: ['เพิ่มปุ่ม Discord ทางการ เข้าไปคุยหรือแจ้งบั๊กได้'] },\n      { v: '2.237.0',")
open(p,'w',encoding='utf-8').write(s)
