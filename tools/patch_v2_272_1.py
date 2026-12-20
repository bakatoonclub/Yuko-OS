p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("""placeholder="เล่ารายละเอียดได้เลยค่ะ — ถ้าเป็นบั๊กบอกขั้นตอนที่ทำแล้วเกิดอะไรขึ้น\"""","""placeholder="เล่าสั้นๆ ว่าเกิดอะไรขึ้น หรืออยากได้อะไร (ไม่ต้องใส่ชื่อ ระบบรู้จากโปรไฟล์ของคุณอยู่แล้ว)\"""")
rep("""      function summary() {
        const v = items.filter(x => ['new', 'reviewing', 'planned'].includes(x.status));""","""      async function resolveNames() { const ids = Array.from(new Set(items.map(x => x.uid).filter(Boolean))); await Promise.all(ids.map(async (u) => { try { const r = await C.userForUid(u); if (r) names[u] = (r.displayName || r.username || 'สมาชิก') + (r.username ? ' (@' + r.username + ')' : ''); } catch (e) {} })); }
      function summary() {
        const v = items.filter(x => ['new', 'reviewing', 'planned'].includes(x.status));""")
rep("""v${x.ver} ${x.device} — สถานะ ${x.status}\\n""","""v${x.ver} ${x.device} — โดย ${x.uid ? (names[x.uid] || 'สมาชิก') : 'ไม่ทราบ'}${x.auto ? ' [🤖 ระบบตรวจจับส่งอัตโนมัติ]' : ''} — สถานะ ${x.status}\\n""")
rep("if (t.closest('#fbaCopy')) { copyText(summary(), 'คัดลอกสรุปแล้ว — วางให้ Claude ประเมินได้เลยค่ะ'); return; }","if (t.closest('#fbaCopy')) { await resolveNames(); copyText(summary(), 'คัดลอกสรุปแล้ว — วางให้ Claude ประเมินได้เลยค่ะ'); return; }")
rep("<b class=\"text-white\">${TYPES[x.type] || ''}</b><span>โดย <span data-view-member=\"\">","<b class=\"text-white\">${TYPES[x.type] || ''}</b>${x.auto ? '<span class=\"px-1.5 py-0.5 rounded-full bg-violet-500/25 text-violet-200\">🤖 ระบบตรวจจับ</span>' : ''}<span>โดย <span data-view-member=\"\">")
rep("const APP_VERSION = '2.272.0';","const APP_VERSION = '2.272.1';")
rep("      { v: '2.272.0', date: '2026-12-20',","      { v: '2.272.1', date: '2026-12-20', how: ['ช่องข้อเสนอ/แจ้งบั๊ก ไม่ต้องใส่ชื่อ แค่เล่าว่าเกิดอะไรขึ้น ระบบรู้ผู้ส่งจากโปรไฟล์ และรายงานจากระบบตรวจจับอัตโนมัติจะระบุชื่อโปรไฟล์ผู้ส่งชัดเจนให้ทีมงาน'], pub: ['ข้อเสนอไม่ต้องใส่ชื่อ'], items: ['ช่องข้อเสนอไม่ต้องใส่ชื่อ แค่เล่าว่าเกิดอะไรขึ้น'] },\n      { v: '2.272.0', date: '2026-12-20',")
open(p,'w',encoding='utf-8').write(s)
