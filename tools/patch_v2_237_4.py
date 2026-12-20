p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const RW_DISCORD = ''; ","const RW_DISCORD = 'https://discord.gg/5qxak5qZRc'; ")
rep("        try { window.open(RW_DISCORD, '_blank', 'noopener'); } catch (e) { location.href = RW_DISCORD; }",
"""        const code = RW_DISCORD.split('/').pop();
        const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform));
        if (mobile) { try { window.open(RW_DISCORD, '_blank', 'noopener'); } catch (e) { location.href = RW_DISCORD; } return; } /* มือถือ: ลิงก์เชิญเปิดแอป Discord เอง (universal link) ถ้าไม่มีแอปจะเปิดเว็บ */
        /* คอม: ลองเปิดโปรแกรม Discord ก่อน ถ้าไม่เด้ง (ไม่ได้ติดตั้ง) ค่อยเปิดหน้าเว็บ */
        let left = false; const onB = function () { left = true; }; window.addEventListener('blur', onB, { once: true });
        try { const f = document.createElement('iframe'); f.style.display = 'none'; f.src = 'discord://-/invite/' + code; document.body.appendChild(f); setTimeout(function () { f.remove(); }, 2500); } catch (e) {}
        setTimeout(function () { window.removeEventListener('blur', onB); if (!left) { try { window.open(RW_DISCORD, '_blank', 'noopener'); } catch (e) { location.href = RW_DISCORD; } } }, 1400);""")
rep("const APP_VERSION = '2.237.3';","const APP_VERSION = '2.237.4';")
rep("      { v: '2.237.3',","      { v: '2.237.4', date: '2026-12-20', how: ['เปิดใช้ปุ่ม Discord ทางการ: มือถือแตะแล้วเด้งเข้าแอป Discord เข้าห้องทันที (ถ้าไม่มีแอปเปิดทางเว็บ) • คอมลองเปิดโปรแกรม Discord ก่อน ถ้าไม่ได้ติดตั้งจะเปิดหน้าเว็บให้'], pub: ['เปิดใช้ปุ่ม Discord ทางการแล้ว'], items: ['เข้าห้อง Discord ทางการได้จากเมนู คุยกันหรือแจ้งบั๊กได้เลย'] },\n      { v: '2.237.3',")
open(p,'w',encoding='utf-8').write(s)
