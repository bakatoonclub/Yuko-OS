"""v2.130.0 ปุ่ม reaction/สติกเกอร์ดีไซน์ใหม่ + เด้งทุกปุ่ม + กันกดค้างบันทึกรูปโปรไฟล์/อวตาร"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.129.0';", "const APP_VERSION = '2.130.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.130.0', date: '2026-12-20', pub: ['ปุ่มรีแอคชั่นและสติกเกอร์ดีไซน์ใหม่ มีเอฟเฟกต์เด้งและอนิเมชัน', 'ปุ่มทุกปุ่มเด้งตอบสนองเมื่อกด', 'กดค้างที่รูปโปรไฟล์/ไอคอนไม่ขึ้นเมนูบันทึกรูปอีกต่อไป'], items: ['CSS: ปุ่ม [data-rx]/[data-mprx]/[data-send-sticker]/[data-dm-stk] เป็นแคปซูลแก้วไล่สีตามชนิด + พลุอีโมจิตอนกด (yBurst) + เด้งสปริง • ทุก button ใช้ scale: (ไม่ชน transform เดิม) • กันบันทึกรูป: -webkit-touch-callout:none, user-select:none, pointer-events:none บน button img, ดัก contextmenu/dragstart บนรูปโปรไฟล์/อวตาร/ปก'] },\n")
CSS = """    /* v2.130.0 ปุ่มสวย เด้ง + กันบันทึกรูป */
    button:not([disabled]), [role="button"], summary { -webkit-tap-highlight-color: transparent; transition: scale .38s cubic-bezier(.34, 1.7, .55, 1), background-color .2s ease, border-color .2s ease, color .2s ease, opacity .2s ease, box-shadow .25s ease, transform .2s ease, filter .2s ease; }
    button:not([disabled]):active, [role="button"]:active, summary:active { scale: .93; transition-duration: .08s, .2s, .2s, .2s, .2s, .25s, .2s, .2s; }
    img[data-view-member], img.rounded-full, button img, .nav-btn img, #pfTimelineAvatar, #pfTimelineCoverImg, #mpAvatarImg, #navProfileMiniAvatar, #ldUserAvatar, #dmPeerAvatar, #pfQuickComposerAvatar, #profileAvatarMenuSheet img { -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; -webkit-user-drag: none; }
    button img, .nav-btn img { pointer-events: none; }
    [data-rx], [data-mprx], [data-send-sticker], [data-dm-stk], [data-story-rx], [data-svrx] { --rc: 148, 163, 184; position: relative; border-radius: 9999px; background: linear-gradient(145deg, rgba(255, 255, 255, .09), rgba(255, 255, 255, .02)) !important; border: 1px solid rgba(255, 255, 255, .12) !important; backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); box-shadow: 0 2px 8px rgba(0, 0, 0, .25), inset 0 1px 0 rgba(255, 255, 255, .12); }
    [data-rx] > span:first-child, [data-mprx] > span:first-child { font-size: 17px; line-height: 1; filter: drop-shadow(0 2px 3px rgba(0, 0, 0, .35)); display: inline-block; transition: scale .3s cubic-bezier(.34, 1.8, .55, 1); }
    [data-rx$=":like"], [data-mprx$=":like"] { --rc: 59, 130, 246; } [data-rx$=":heart"], [data-mprx$=":heart"] { --rc: 244, 63, 94; } [data-rx$=":love"], [data-mprx$=":love"] { --rc: 236, 72, 153; }
    [data-rx$=":haha"], [data-mprx$=":haha"] { --rc: 250, 204, 21; } [data-rx$=":smile"], [data-mprx$=":smile"] { --rc: 251, 146, 60; } [data-rx$=":wow"], [data-mprx$=":wow"] { --rc: 168, 85, 247; } [data-rx$=":angry"], [data-mprx$=":angry"] { --rc: 239, 68, 68; }
    [data-rx].scale-105, [data-mprx].on { background: linear-gradient(145deg, rgba(var(--rc), .42), rgba(var(--rc), .1)) !important; border-color: rgba(var(--rc), .75) !important; box-shadow: 0 0 16px rgba(var(--rc), .45), inset 0 1px 0 rgba(255, 255, 255, .25); }
    [data-rx]:hover > span:first-child { scale: 1.25; }
    [data-send-sticker], [data-dm-stk], [data-story-rx], [data-svrx] { width: 38px; height: 38px; padding: 0 !important; display: inline-flex; align-items: center; justify-content: center; font-size: 22px; margin: 2px; border-radius: 14px; }
    [data-send-sticker]:hover, [data-dm-stk]:hover { scale: 1.18; box-shadow: 0 0 14px rgba(125, 211, 252, .35); }
    @keyframes yEmojiPop { 0% { scale: 1; rotate: 0deg; } 30% { scale: 1.9; rotate: -14deg; } 55% { scale: .85; rotate: 8deg; } 78% { scale: 1.25; rotate: -3deg; } 100% { scale: 1; rotate: 0deg; } }
    .y-pop > span:first-child, .y-pop { animation: yEmojiPop .6s cubic-bezier(.3, 1.4, .5, 1) both; }
    .y-burst { position: fixed; z-index: 9999; pointer-events: none; left: 0; top: 0; }
    .y-burst span { position: absolute; font-size: 20px; left: 0; top: 0; opacity: 0; animation: yBurst .85s cubic-bezier(.2, .8, .3, 1) forwards; animation-delay: var(--d, 0s); }
    @keyframes yBurst { 0% { opacity: 1; transform: translate(-50%, -50%) scale(.4); } 25% { opacity: 1; } 100% { opacity: 0; transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) scale(1.2) rotate(var(--r)); } }
    @media (prefers-reduced-motion: reduce) { button:not([disabled]), [role="button"] { transition: none !important; } button:not([disabled]):active { scale: 1; } .y-pop, .y-pop > span:first-child, .y-burst span { animation: none !important; } }
    /* v2.122.0 เมนูซ้ายลื่น + เด้งตอบสนอง */
"""
rep("    /* v2.122.0 เมนูซ้ายลื่น + เด้งตอบสนอง */\n", CSS)
JS = r"""    // v2.130.0 พลุอีโมจิตอนกด reaction/สติกเกอร์ + กันกดค้างบันทึกรูป
    (function () {
      const SEL = '[data-rx], [data-mprx], [data-send-sticker], [data-dm-stk], [data-story-rx], [data-svrx]';
      document.addEventListener('click', (e) => {
        const b = e.target.closest && e.target.closest(SEL); if (!b) return;
        const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; if (reduce) return;
        const emo = (b.dataset.sendSticker ? b.dataset.sendSticker.split(':').slice(1).join(':') : (b.dataset.dmStk || '')) || ((b.querySelector('span') || b).textContent || '').trim().slice(0, 4) || '✨';
        const key = b.dataset.rx || b.dataset.mprx || '';
        const r = b.getBoundingClientRect(); const cx = e.clientX || (r.left + r.width / 2), cy = e.clientY || (r.top + r.height / 2);
        const w = document.createElement('div'); w.className = 'y-burst'; w.style.transform = `translate(${cx}px,${cy}px)`;
        const n = document.documentElement.classList.contains('yuko-low-spec') ? 4 : 8;
        for (let i = 0; i < n; i++) { const a = (Math.PI * 2 * i) / n + Math.random() * .5; const d = 36 + Math.random() * 38; const sp = document.createElement('span'); sp.textContent = emo; sp.style.setProperty('--x', Math.cos(a) * d + 'px'); sp.style.setProperty('--y', (Math.sin(a) * d - 22) + 'px'); sp.style.setProperty('--r', (Math.random() * 80 - 40) + 'deg'); sp.style.setProperty('--d', (i * .015) + 's'); w.appendChild(sp); }
        document.body.appendChild(w); setTimeout(() => w.remove(), 1100);
        setTimeout(() => { const nb = key ? document.querySelector(`[data-rx="${key}"],[data-mprx="${key}"]`) : b; if (nb && nb.isConnected) { nb.classList.remove('y-pop'); void nb.offsetWidth; nb.classList.add('y-pop'); setTimeout(() => nb.classList.remove('y-pop'), 700); } }, 40);
      });
      const NOSAVE = 'img[data-view-member], img.rounded-full, button img, .nav-btn img, #pfTimelineAvatar, #pfTimelineCoverImg, #mpAvatarImg, #navProfileMiniAvatar, #ldUserAvatar, #dmPeerAvatar, #pfQuickComposerAvatar';
      const block = (e) => { const t = e.target; if (t && t.closest && t.tagName === 'IMG' && t.matches(NOSAVE)) e.preventDefault(); else if (t && t.closest && t.closest('button, .nav-btn') && (t.tagName === 'IMG' || t.querySelector && t.querySelector('img'))) e.preventDefault(); };
      document.addEventListener('contextmenu', block, true); document.addEventListener('dragstart', block, true);
    })();

    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures
"""
rep("    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures\n", JS)
open(path, 'w', encoding='utf-8').write(s)
