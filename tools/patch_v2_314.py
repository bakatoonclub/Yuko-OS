p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.313.0';","const APP_VERSION = '2.314.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.314.0', date: '2026-12-21', pub: ['💻 บนคอมพิวเตอร์ พิมพ์คอมเมนต์แล้วกด Enter เพื่อส่งได้เลย (แชทเพื่อน/แชทสด/แชท AI ส่งด้วย Enter อยู่แล้ว) • Shift+Enter ไม่ส่ง • บนมือถือ Enter ยังขึ้นบรรทัดใหม่ตามเดิม'], dev: ['capture keydown: #cmt_in_* + Enter (ไม่ shift/ctrl/alt, ไม่ isComposing/keyCode 229) + (hover:hover)&(pointer:fine) → คลิก [data-add-cmt] ของโพสต์นั้น; ผ่าน guard need() เดิมของระบบล็อกอิน'], items: [] },
""")
rep("      document.addEventListener('keydown', (e) => { if (e.key !== 'Enter') return; const id = (e.target && e.target.id) || ''; if ((/^cmt_in_/.test(id)",
"""      /* v2.314 Enter ส่งคอมเมนต์ (เดสก์ท็อป) */
      document.addEventListener('keydown', (e) => { if (e.key !== 'Enter' || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey || e.isComposing || e.keyCode === 229) return; const id = (e.target && e.target.id) || ''; if (!/^cmt_in_/.test(id)) return; if (!(window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches)) return; const b = document.querySelector('[data-add-cmt="' + id.slice(7) + '"]'); if (b) { e.preventDefault(); b.click(); } });
      document.addEventListener('keydown', (e) => { if (e.key !== 'Enter') return; const id = (e.target && e.target.id) || ''; if ((/^cmt_in_/.test(id)""")
open(p,'w',encoding='utf8').write(s)
