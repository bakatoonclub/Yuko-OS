p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.318.0';","const APP_VERSION = '2.319.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.319.0', date: '2026-12-21', pub: ['💬 หน้าต่างแชทส่วนตัวบนมือถือเล็กลง ไม่เต็มจอแนวตั้งแล้ว (เริ่มที่ ~62% ของจอ ชิดขอบล่าง)', 'ลากแถบจับ ▬ ด้านบนหน้าต่างเพื่อยืด/หดความสูงได้อิสระ (260px ถึง 94% ของจอ) ระบบจำขนาดที่ตั้งไว้และล็อกไว้ตามนั้น — ข้อความยาวแค่เลื่อนดูในกรอบ เลื่อนนุ่มและไม่ดึงหน้าเบื้องหลังตาม', 'ดับเบิลแตะแถบจับ = รีเซ็ตกลับขนาดเริ่มต้น'], dev: ['@media(max-width:767px): #privateChatModal items-end, panel height:min(var(--dmh,62dvh),94dvh)!important; #dmGrip (inject เป็นลูกคนแรกของ panel) pointer-drag → --dmh px บน documentElement, เก็บ rw_dmh_v1; #dmMessagesList overscroll-behavior:contain + scroll-behavior:smooth + -webkit-overflow-scrolling:touch; เดสก์ท็อปไม่เปลี่ยน'], items: [] },
""")
rep('<style id="rwCalm">\n','''<style id="rwCalm">
#dmGrip{display:none}
@media (max-width:767px){
#privateChatModal{align-items:flex-end!important;padding-bottom:max(8px,env(safe-area-inset-bottom))!important}
#privateChatModal > div{height:min(var(--dmh,62dvh),94dvh)!important;max-height:94dvh!important;transition:none}
#privateChatModal #dmGrip{display:flex;justify-content:center;align-items:center;height:22px;flex:0 0 22px;touch-action:none;cursor:ns-resize;margin-top:-2px}
#dmGrip i{display:block;width:44px;height:5px;border-radius:3px;background:rgba(148,163,184,.55)}
#dmGrip:active i{background:rgba(56,189,248,.9)}
#dmMessagesList{overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scroll-behavior:smooth;min-height:0!important}
}
''')
mod = r'''
    // ===== v2.319 แชทส่วนตัวมือถือ: หน้าต่างเล็กลง + ลากแถบจับยืด/หดความสูง จำขนาดไว้ =====
    (function () {
      const K = 'rw_dmh_v1', root = document.documentElement;
      function setH(px) { root.style.setProperty('--dmh', Math.round(px) + 'px'); }
      try { const v = parseFloat(localStorage.getItem(K)); if (v > 0) setH(v); } catch (e) {}
      function init() {
        const pnl = document.querySelector('#privateChatModal > div'); if (!pnl || document.getElementById('dmGrip')) return;
        const g = document.createElement('div'); g.id = 'dmGrip'; g.innerHTML = '<i></i>'; pnl.insertBefore(g, pnl.firstChild);
        let y0 = 0, h0 = 0, drag = false;
        g.addEventListener('pointerdown', function (e) { drag = true; y0 = e.clientY; h0 = pnl.getBoundingClientRect().height; try { g.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
        g.addEventListener('pointermove', function (e) { if (!drag) return; const mx = window.innerHeight * .94, h = Math.max(260, Math.min(mx, h0 + (y0 - e.clientY))); setH(h); });
        const end = function () { if (!drag) return; drag = false; try { localStorage.setItem(K, String(parseFloat(root.style.getPropertyValue('--dmh')) || 0)); } catch (x) {} };
        g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
        g.addEventListener('dblclick', function () { root.style.removeProperty('--dmh'); try { localStorage.removeItem(K); } catch (x) {} });
      }
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
    })();
'''
rep("    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก", mod + "    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก")
open(p,'w',encoding='utf8').write(s)
