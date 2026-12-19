"""v2.95.0 — หน้าต่างขยายตามหน้าจอ (แนวตั้ง/แนวนอน) + แตะพื้นที่ว่างเพื่อปิด — python3 tools/patch_v2_95.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.94.1';", "const APP_VERSION = '2.95.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.95.0', date: '2026-12-20', items: ['หน้าต่างแชตและหน้าต่างอื่นๆ ขยายใช้พื้นที่หน้าจอตามอุปกรณ์ (มือถือ/iPad แนวตั้ง-แนวนอน) ไม่เหลือช่องว่างโล่ง และกดพื้นที่ว่างรอบหน้าต่างเพื่อปิดได้', 'เอาข้อความ Google Drive ออกจากหัวแชต'] },\n")
rep("body:not(.ai-on) .ai-feature{display:none!important}", """body:not(.ai-on) .ai-feature{display:none!important}
/* v2.95.0 หน้าต่างขยายตามหน้าจอ */
.fixed.inset-0 > div[class*="max-w-"]:not(.overflow-hidden){max-height:94dvh;overflow-y:auto}
@media (min-width:768px){.fixed.inset-0 > div.max-w-sm{max-width:30rem}.fixed.inset-0 > div.max-w-md{max-width:38rem}}
@media (orientation:landscape) and (min-width:900px){.fixed.inset-0 > div.max-w-sm{max-width:38rem}.fixed.inset-0 > div.max-w-md{max-width:48rem}}
#privateChatModal > div{height:min(92dvh,900px)}""")
rep('<div class="glass-accent rounded-3xl w-full max-w-md max-h-[92vh] flex flex-col border border-sky-400/40 shadow-2xl overflow-hidden animate-in">\n      <div class="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-800 shrink-0">\n        <div class="flex items-center gap-2 min-w-0">\n          <img id="dmPeerAvatar"',
    '<div class="glass-accent rounded-3xl w-full max-w-md max-h-[94dvh] flex flex-col border border-sky-400/40 shadow-2xl overflow-hidden animate-in">\n      <div class="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-800 shrink-0">\n        <div class="flex items-center gap-2 min-w-0">\n          <img id="dmPeerAvatar"')
rep('<div id="dmMessagesList" class="flex-1 min-h-[200px] max-h-80 overflow-y-auto', '<div id="dmMessagesList" class="flex-1 min-h-[200px] overflow-y-auto')
rep('<div class="text-[10px] text-emerald-300">เชื่อมต่อ &amp; ซิงก์เข้า Google Drive</div>', '<div class="text-[10px] text-emerald-300">● ออนไลน์</div>')
# แตะพื้นที่ว่างปิดหน้าต่าง
rep("""    // ===== v2.94.0 Story ใหม่ =====""", """    // v2.95.0 แตะพื้นที่ว่างรอบหน้าต่างเพื่อปิด (ยกเว้นหน้าต่างที่ห้ามปิดกลางคัน)
    (function initBackdropClose() {
      const SKIP = /live|force|imgCrop|storyEditor|call|photoLightbox|storyViewer|loading|splash/i;
      let downOn = null;
      document.addEventListener('pointerdown', (e) => { downOn = e.target; }, true);
      document.addEventListener('click', (e) => {
        const el = e.target;
        if (!el || !el.id || el !== downOn || !el.classList || !el.classList.contains('fixed') || !el.classList.contains('inset-0') || el.classList.contains('hidden')) return;
        if (SKIP.test(el.id) || !/modal|sheet|drawer/i.test(el.id)) return;
        const closeBtn = el.querySelector('[id^="btnClose"],[id^="btnCancel"]');
        if (closeBtn) closeBtn.click(); else el.classList.add('hidden');
      });
    })();

    // ===== v2.94.0 Story ใหม่ =====""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
