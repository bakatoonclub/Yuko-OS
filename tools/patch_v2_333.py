p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.332.0';","const APP_VERSION = '2.333.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.333.0', date: '2026-12-21', pub: ['📜 ประวัติการอัปเดตเรียบเรียงใหม่สำหรับทุกคน: แสดงเฉพาะสิ่งที่เปลี่ยนในแอปแบบเข้าใจง่าย ไม่มีเรื่องของแอดมิน/เจ้าของระบบ/เบื้องหลังระบบปนมา', '🙏 เมื่อแก้บั๊กที่ผู้ใช้แจ้งมา จะขึ้นชื่อผู้แจ้งและข้อความขอบคุณในประวัติอัปเดต (เช่น "ขอบคุณ … ที่แจ้งปัญหา — แก้ไขสำเร็จแล้ว")'], dev: ['renderChangelogModal: ผู้ใช้ทั่วไป/โหมดดูแบบผู้ใช้กรอง pub ที่ตรง adminOnlyPub (เจ้าของระบบ|แอดมิน|ผู้ดูแล|ระบบรายงาน|หน้ารายงาน|Firestore|rules|Worker|admin) และซ่อน release ที่ว่างหลังกรอง; เพิ่มฟิลด์ credits:[{n,t}] ต่อ release แสดงกล่อง 🙏; ทุกครั้งที่แก้บั๊กจากรายงานให้ใส่ credits ในแถว changelog + FIXED'], items: [] },
""")
rep("      const rels = APP_CHANGELOG.filter(r => Array.isArray(r.pub) && r.pub.length).slice(0, isAdm ? 40 : 15);","""      const adminOnlyPub = (t) => /เจ้าของระบบ|แอดมิน|ผู้ดูแล|ระบบรายงาน|หน้ารายงาน|Firestore|\\brules\\b|\\bWorker\\b|\\badmin\\b/i.test(String(t));
      const rels = APP_CHANGELOG.map(r => (isAdm || !Array.isArray(r.pub)) ? r : Object.assign({}, r, { pub: r.pub.filter(t => !adminOnlyPub(t)) })).filter(r => (Array.isArray(r.pub) && r.pub.length) || (Array.isArray(r.credits) && r.credits.length)).slice(0, isAdm ? 40 : 15);""")
rep("        const feats = rel.pub.filter(t => !isBug(t)), bugs = rel.pub.filter(isBug);\n        if ((flt === 'feat' && !feats.length) || (flt === 'bug' && !bugs.length)) return '';","""        const pubL = Array.isArray(rel.pub) ? rel.pub : [], cr = Array.isArray(rel.credits) ? rel.credits : []; const feats = pubL.filter(t => !isBug(t)), bugs = pubL.filter(isBug);
        if ((flt === 'feat' && !feats.length) || (flt === 'bug' && !bugs.length && !cr.length)) return '';
        const thanks = (flt !== 'feat' && cr.length) ? `<div class="rounded-lg bg-emerald-500/10 border border-emerald-400/30 px-2.5 py-2 space-y-1"><div class="text-[11px] font-bold text-emerald-300">🙏 แก้ไขสำเร็จแล้ว ขอบคุณที่แจ้งปัญหา</div>${cr.map(c => `<div class="text-[11px] text-slate-200 leading-relaxed">• <b class="text-white">${escapeHtml(c.n)}</b> — ${escapeHtml(c.t)} <span class="text-emerald-300">(แก้ไขแล้ว ขอบคุณมากค่ะ 💚)</span></div>`).join('')}</div>` : '';""")
rep("${flt !== 'feat' ? sec('🐞', 'แก้บั๊ก', bugs, 'text-amber-300') : ''}${how}${adm}","${flt !== 'feat' ? sec('🐞', 'แก้บั๊ก', bugs, 'text-amber-300') : ''}${thanks}${how}${adm}")
rep("{ v: '2.310.0', date: '2026-12-21', pub: [","{ v: '2.310.0', date: '2026-12-21', credits: [{ n: 'Nakano Tabasa', t: 'เปิดโปรไฟล์น้องบนจอกว้างแล้วขึ้นข้อผิดพลาด' }], pub: [")
open(p,'w',encoding='utf8').write(s)
