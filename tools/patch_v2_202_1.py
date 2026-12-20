p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep("""      const src = p.media && p.media.src ? escapeHtml(safeSrc(p.media.src)) : '';
      const isC = p.profileChange === 'cover' || p.tag === 'รูปปกใหม่';""","""      const isC = p.profileChange === 'cover' || p.tag === 'รูปปกใหม่';
      // v2.202.1 รูปไม่ขึ้น (ซิงก์รูปไม่ทัน/ใหญ่เกิน) → ใช้รูปประจำตัวปัจจุบันของเจ้าของโพสต์แทน
      let rawSrc = p.media && p.media.src ? safeSrc(p.media.src) : '';
      if (!rawSrc && !isC) { const au = (state.users || []).find(x => x.id === p.authorId); rawSrc = au && au.avatar ? safeSrc(au.avatar) : (p.authorAvatar ? safeSrc(p.authorAvatar) : ''); }
      const src = rawSrc ? escapeHtml(rawSrc) : '';
      const agoTxt = (() => { try { return typeof nfRelTime === 'function' ? nfRelTime(p.ts) : ''; } catch (e) { return ''; } })();""")
rep("""<div class="text-[13px] font-bold text-white leading-snug">✨ ${pr}ได้เปลี่ยน${what}ใหม่</div>
        <div class="text-[10px] text-slate-400">แตะรูปเพื่อดูภาพใหญ่</div></div>`;""","""<div class="text-[13px] font-bold text-white leading-snug">✨ ${pr}ได้เปลี่ยน${what}ใหม่</div>
        <div class="text-[11px] text-sky-300 font-semibold">${agoTxt ? '🕒 ' + escapeHtml(agoTxt) : ''}</div>
        <div class="text-[10px] text-slate-400">แตะรูปเพื่อดูภาพใหญ่</div></div>`;""")
rep("const APP_VERSION = '2.202.0';","const APP_VERSION = '2.202.1';")
rep("      { v: '2.202.0',","      { v: '2.202.1', date: '2026-12-20', how: ['โพสต์เปลี่ยนรูปโปรไฟล์ แสดงรูปวงกลม + สถานะ เปลี่ยนรูปประจำตัวใหม่ · เมื่อสักครู่/กี่นาที/กี่ชั่วโมง/กี่วันที่แล้ว'], pub: ['แก้โพสต์เปลี่ยนรูปโปรไฟล์ที่ขึ้นแต่แคปชันไม่มีรูป', 'ถ้าไม่ได้พิมพ์แคปชัน จะขึ้นเป็นการ์ดรูป พร้อมบอกเวลาที่เปลี่ยน'], items: ['pcCardHtml: fallback author avatar + agoTxt'] },\n      { v: '2.202.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.202.0**","**v2.202.1**",1).rstrip('\n')+"\n- v2.202.1: การ์ดเปลี่ยนรูปโปรไฟล์ ใช้รูปปัจจุบันของเจ้าของถ้ารูปในโพสต์หาย + บอกเวลา\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
