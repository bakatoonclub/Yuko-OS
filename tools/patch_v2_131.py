"""v2.131.0 โพสต์รูป/วิดีโอแนวตั้ง → การ์ดแยกสองฝั่ง (ซ้ายสื่อ ขวาข้อความ/ปุ่ม) ไม่มีที่ว่างสีดำ"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.130.0';", "const APP_VERSION = '2.131.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.131.0', date: '2026-12-20', pub: ['โพสต์รูป/วิดีโอแนวตั้งแสดงเป็นสองการ์ดคู่กัน (รูปซ้าย รายละเอียดขวา) ไม่มีช่องดำว่าง'], items: ['ตรวจทิศทางสื่อ (load/loadedmetadata + MutationObserver) → article.y-split (จอ ≥640px: grid 2 คอลัมน์), มือถือ: ถอดพื้นดำ/จำกัดสูง 75vh • cache ทิศทางตาม src'] },\n")
rep("""mediaHtml = `<div class="rounded-xl overflow-hidden bg-slate-950 border border-slate-800">${p.media.src ? `<video src=""", """mediaHtml = `<div class="y-media1 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">${p.media.src ? `<video src=""")
rep("""mediaHtml = `<div class="rounded-xl overflow-hidden bg-slate-950 border border-slate-800 cursor-zoom-in"><img src="${p.media.src}" """, """mediaHtml = `<div class="y-media1 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 cursor-zoom-in"><img src="${p.media.src}" """)
rep("    /* v2.122.0 เมนูซ้ายลื่น + เด้งตอบสนอง */\n", """    /* v2.131.0 สื่อแนวตั้ง = การ์ดคู่ */
    .y-media1.y-portrait { background: transparent; }
    .y-media1.y-portrait img, .y-media1.y-portrait video { width: auto; max-width: 100%; max-height: 75vh; margin: 0 auto; display: block; }
    @media (min-width: 640px) {
      article.y-split { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); column-gap: 14px; align-items: start; }
      article.y-split > * { grid-column: 2; }
      article.y-split > .y-media-col { grid-column: 1; grid-row: 1 / span 30; margin-top: 0 !important; position: sticky; top: 8px; }
      article.y-split > .y-media-col.y-portrait img, article.y-split > .y-media-col.y-portrait video { width: 100%; max-height: 80vh; object-fit: contain; }
    }
    /* v2.122.0 เมนูซ้ายลื่น + เด้งตอบสนอง */
""")
rep("    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures\n", r"""    // v2.131.0 ตรวจสื่อแนวตั้ง → จัดการ์ดคู่
    (function () {
      const ori = {}; // src -> 'p' | 'l'
      function apply(w) {
        const m = w.querySelector('img, video'); if (!m) return; const src = m.currentSrc || m.src || '';
        let o = ori[src]; const nw = m.naturalWidth || m.videoWidth || 0, nh = m.naturalHeight || m.videoHeight || 0;
        if (nw && nh) o = ori[src] = (nh / nw >= 1.1 ? 'p' : 'l');
        if (!o) return;
        const art = w.closest('article'); const port = o === 'p';
        w.classList.toggle('y-portrait', port);
        if (art && art.contains(w) && w.parentElement === art) { art.classList.toggle('y-split', port); w.classList.toggle('y-media-col', port); }
      }
      const scan = (root) => { (root || document).querySelectorAll('.y-media1').forEach(apply); };
      document.addEventListener('load', (e) => { const t = e.target; if (t && t.tagName === 'IMG') { const w = t.closest && t.closest('.y-media1'); if (w) apply(w); } }, true);
      document.addEventListener('loadedmetadata', (e) => { const t = e.target; if (t && t.tagName === 'VIDEO') { const w = t.closest && t.closest('.y-media1'); if (w) apply(w); } }, true);
      const watch = () => { ['feedPostsList', 'pfTimelinePosts'].forEach(id => { const el = document.getElementById(id); if (el && !el.__ySplit) { el.__ySplit = 1; new MutationObserver(() => scan(el)).observe(el, { childList: true }); scan(el); } }); };
      watch(); setTimeout(watch, 1500); setInterval(watch, 5000);
    })();

    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures
""")
open(path, 'w', encoding='utf-8').write(s)
