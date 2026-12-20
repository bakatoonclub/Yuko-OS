p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
mod=r'''    // ===== v2.203.1 กันเสียงค้าง: ปิด/ซ่อน/ลบหน้าต่างใด ๆ ที่มีคลิป-เสียง → หยุดเล่นทันที =====
    (function () {
      function stop(root) {
        try {
          if (!root || root.nodeType !== 1) return;
          const list = root.matches && root.matches('video,audio') ? [root] : Array.from(root.querySelectorAll ? root.querySelectorAll('video,audio') : []);
          list.forEach(m => { try { if (m.srcObject) return; /* กล้อง/ไลฟ์สด ไม่แตะ */ if (!m.paused) m.pause(); } catch (e) {} });
          if (root.id === 'storyViewerModal') { const b = document.getElementById('svBody'); if (b) b.innerHTML = ''; }
        } catch (e) {}
      }
      const hiddenNow = (el) => el.classList && (el.classList.contains('hidden') || el.style.display === 'none' || el.style.visibility === 'hidden');
      const mo = new MutationObserver((muts) => {
        for (const m of muts) {
          if (m.type === 'attributes') { const t = m.target; if (t && t.nodeType === 1 && hiddenNow(t)) stop(t); }
          else if (m.type === 'childList') { m.removedNodes.forEach(n => stop(n)); }
        }
      });
      const start = () => { try { mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'style'], childList: true, subtree: true }); } catch (e) {} };
      if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
      // ออกจากแอป/ล็อกจอ/สลับแท็บ → หยุดคลิปใน Story
      document.addEventListener('visibilitychange', () => { if (document.hidden) stop(document.getElementById('storyViewerModal')); });
      window.addEventListener('pagehide', () => { stop(document.body); });
      window.rwStopMedia = stop;
    })();

'''
k=s.index("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
s=s[:k]+mod+s[k:]
rep("const APP_VERSION = '2.203.0';","const APP_VERSION = '2.203.1';")
rep("      { v: '2.203.0',","      { v: '2.203.1', date: '2026-12-20', how: ['ปิด Story แล้วเสียงคลิปหยุดทันที (รวมถึงตอนเลื่อนข้ามคน/ปิดหน้าต่างอื่นที่มีคลิป)'], pub: ['แก้เสียงคลิปใน Story ค้างหลังกดออก และกันบั๊กเดียวกันทุกหน้าต่างที่มีวิดีโอ/เสียง'], items: ['MutationObserver หยุด video/audio เมื่อ element ถูก hidden/ลบ + เคลียร์ svBody + pagehide/visibility'] },\n      { v: '2.203.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.203.0**","**v2.203.1**",1).rstrip('\n')+"\n- v2.203.1: แก้เสียงคลิปค้างหลังปิด Story (observer หยุดสื่อเมื่อ hidden/ถูกลบ)\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
d=open('docs/LESSONS.md',encoding='utf-8').read().rstrip('\n')+"\n- ปิดหน้าต่างด้วยการใส่ class hidden อย่างเดียว ไม่หยุด <video>/<audio> → เสียงค้าง; innerHTML ทับ element ที่กำลังเล่นก็ค้างได้ ต้องมี observer กลางหยุดสื่อเมื่อซ่อน/ลบ\n"
open('docs/LESSONS.md','w',encoding='utf-8').write(d)
