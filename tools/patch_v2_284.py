p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.283.0';","const APP_VERSION = '2.284.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.284.0', date: '2026-12-21', how: ['แจ้งเตือนทุกแบบขึ้นรูปโปรไฟล์คนที่โต้ตอบ (ดึงรูปล่าสุดเสมอ) และจัดลำดับความสำคัญ: 🔴 ด่วน (แท็ก/โทร/คำขอเพื่อน) • 🟠 สำคัญ (คอมเมนต์/ตอบกลับ/เพื่อน/ผู้ติดตามใหม่) • 🔵 ทั่วไป (ถูกใจ/รีแอกชัน) • 🟣 ระบบ — แต่ละระดับสีไฮไลต์ต่างกัน และเรียงสำคัญสุดก่อนในแต่ละกลุ่ม', 'มีคนกดติดตามคุณ → แจ้งเตือน \"เริ่มติดตามคุณ\" (ต้องวางกฎ Firestore ใหม่)'], pub: ['แจ้งเตือนมีรูปโปรไฟล์ จัดลำดับความสำคัญด้วยสีไฮไลต์ และแจ้งเมื่อมีคนติดตาม'], items: ['แจ้งเตือนมีรูปโปรไฟล์+สีตามความสำคัญ และแจ้งเตือนผู้ติดตามใหม่'] },\n")
# inbox follow type
rep("mention: ['กล่าวถึงคุณในคอมเมนต์', 'tag'] }","mention: ['กล่าวถึงคุณในคอมเมนต์', 'tag'], follow: ['เริ่มติดตามคุณ', 'follow'] }")
rep("try { if (window.rwFollow) { window.rwFollow.push(targetId, true); window.rwFollow.burst(); } } catch (e) {}",
    "try { if (window.rwFollow) { window.rwFollow.push(targetId, true); window.rwFollow.burst(); } } catch (e) {}\n        try { if (target.cloudUid && window.yukoInboxSend) window.yukoInboxSend(target.cloudUid, 'follow', ''); } catch (e) {}")
# renderer
rep("""      const renderNf = (n) => {
        const isNew""","""      // v2.284 ระดับความสำคัญ: 1 ด่วน 2 สำคัญ 3 ทั่วไป 4 ระบบ
      const nfPri = (n) => {
        const t = n.type, txt = String(n.title || '') + ' ' + String(n.body || '');
        if (t === 'tag' || t === 'call' || /แท็ก|กล่าวถึง|mention/i.test(txt)) return 1;
        if (t === 'friend' || t === 'comment' || t === 'follow' || t === 'role' || t === 'live') return 2;
        if (t === 'like' || t === 'love' || t === 'chat' || n.reaction) return 3;
        return 4;
      };
      const PRI = { 1: ['border-l-4 border-red-500 bg-red-500/15 ring-1 ring-red-400/50', 'ด่วน', 'bg-red-500 text-white'], 2: ['border-l-4 border-amber-400 bg-amber-500/12 ring-1 ring-amber-400/30', 'สำคัญ', 'bg-amber-400 text-slate-900'], 3: ['border-l-4 border-sky-400 bg-sky-500/8', '', ''], 4: ['border-l-4 border-violet-400 bg-violet-500/8', 'ระบบ', 'bg-violet-500 text-white'] };
      ['neu', 'today', 'older'].forEach(k => groups[k].sort((a, b) => (nfPri(a) - nfPri(b)) || (Number(b.ts || 0) - Number(a.ts || 0))));
      const renderNf = (n) => {
        const isNew""")
rep("const typeBar = isTag ? 'border-l-4 border-amber-400 bg-amber-500/20 ring-1 ring-amber-400/50' : ({","const pri = nfPri(n); const typeBar = PRI[pri][0] + ' ' + (isNew ? 'nf-pri' + pri : ''); const __unusedBar = ({")
rep("const av = n.fromAvatar || (typeof makeInitialsAvatar === 'function' ? makeInitialsAvatar(n.fromName || 'Y') : '');\n        const bd = badgeMap",
    "const __fu = n.fromId ? (state.users || []).find(x => x.id === n.fromId) : null;\n        const av = (__fu && __fu.avatar) || n.fromAvatar || (typeof makeInitialsAvatar === 'function' ? makeInitialsAvatar(n.fromName || 'Y') : '');\n        const bd = badgeMap")
rep("${isTag ? '<span class=\"px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-900 text-[9px] font-extrabold\">แท็กคุณ</span>' : (isNew ? '<span class=\"w-2.5 h-2.5 rounded-full bg-[#0866FF]\"></span>' : '')}",
    "${isTag ? '<span class=\"px-1.5 py-0.5 rounded-full bg-red-500 text-white text-[9px] font-extrabold\">แท็กคุณ</span>' : (PRI[pri][1] ? '<span class=\"px-1.5 py-0.5 rounded-full ' + PRI[pri][2] + ' text-[9px] font-extrabold\">' + PRI[pri][1] + '</span>' : (isNew ? '<span class=\"w-2.5 h-2.5 rounded-full bg-[#0866FF]\"></span>' : ''))}")
open(p,'w',encoding='utf-8').write(s)
# rules
r=open('firestore.rules',encoding='utf-8').read()
a="inc().t in ['like', 'comment', 'reply', 'react', 'mention', 'sreply']"
assert r.count(a)==1
r=r.replace(a,"inc().t in ['like', 'comment', 'reply', 'react', 'mention', 'sreply', 'follow']")
open('firestore.rules','w',encoding='utf-8').write(r)
