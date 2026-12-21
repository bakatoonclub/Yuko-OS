p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("const APP_VERSION = '2.404.0';","const APP_VERSION = '2.405.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.405.0', date: '2026-12-21', pub: ['🎖️ แก้สิทธิ์ของยศให้ทำงานจริง: ผู้ดูแล (🧹) ลบโพสต์/คอมเมนต์ที่ผิดกฎได้ทันทีโดยไม่ต้องติ๊กเพิ่ม และดูรายงาน/ข้อเสนอ & บั๊กได้ • ติ๊กสิทธิ์ “ไลฟ์สด” รายคนแล้วไลฟ์ได้จริง • ยศที่ยังไม่มีสิทธิ์ไลฟ์จะไม่เห็นปุ่มที่กดแล้วพัง แต่ขึ้นบอกชัดเจนแทน', '🔒 สิทธิ์ แชต / ส่งรูป-ไฟล์ / โทร ที่ตั้งในหน้าจัดการสมาชิกมีผลจริงแล้ว (เดิมตั้งได้แต่ไม่ถูกบังคับใช้) (ต้องวางกฎ Firestore ใหม่)'], dev: ['rules: canModerate = owner/admin/moderator(perms.deleteOthersPosts != false)/role ใดก็ได้ที่ perms.deleteOthersPosts == true; canLive + perms.live == true (คีย์ฝั่งแอป); feedback read/update + canReports() (moderator ยกเว้น perms.viewReports == false หรือใครก็ได้ที่ perms.viewReports == true)', 'client: defaultCloudPerms live = owner/admin/streamer/vtuber; yukoCan(live) ผ่านเมื่อ __rwLiveOpen; GUARDS เพิ่ม #btnSendDm(chat) #btnPickDmImg(media) #btnDmVoiceCall,#btnDmVideoCall(call) + keydown Enter ใน #dmChatInput'], items: [] },\n")
rep("        if (role === 'manager') return { ...base, editCatalog: true };","        base.live = ['streamer', 'vtuber'].includes(role);\n        if (role === 'manager') return { ...base, editCatalog: true };")
rep("        if (!C.ready || !C.user || !myUid()) return true;\n        return C.myPerms[perm] !== false;","        if (!C.ready || !C.user || !myUid()) return true;\n        if (perm === 'live' && window.__rwLiveOpen === true) return true;\n        return C.myPerms[perm] !== false;")
rep("        ['#gcSave', 'createGroup', 'สร้างกลุ่ม'],","        ['#gcSave', 'createGroup', 'สร้างกลุ่ม'],\n        ['#btnSendDm', 'chat', 'ส่งข้อความแชต'],\n        ['#btnPickDmImg', 'media', 'ส่งรูป/ไฟล์'],\n        ['#btnDmVoiceCall,#btnDmVideoCall', 'call', 'โทร'],")
rep("      document.addEventListener('submit', (ev) => {\n        if (ev.target && ev.target.id === 'chatForm' && !window.yukoCan('ai'))","      document.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && !ev.shiftKey && ev.target && ev.target.id === 'dmChatInput' && !window.yukoCan('chat')) { ev.preventDefault(); ev.stopImmediatePropagation(); denyToast('ส่งข้อความแชต'); } }, true);\n      document.addEventListener('submit', (ev) => {\n        if (ev.target && ev.target.id === 'chatForm' && !window.yukoCan('ai'))")
open(p,'w',encoding='utf-8').write(s)
r='firestore.rules';t=open(r).read()
def rr(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:60]);t=t.replace(a,b)
rr("""      return ownerAcct() || myRole() == 'admin'
        || (myRole() == 'moderator' && exists(/databases/$(database)/documents/roles/$(request.auth.uid))
            && get(/databases/$(database)/documents/roles/$(request.auth.uid)).data.get('perms', {}).get('deleteOthersPosts', false) == true);""",
"""      return ownerAcct() || myRole() == 'admin'
        || (myRole() == 'moderator' && get(/databases/$(database)/documents/roles/$(request.auth.uid)).data.get('perms', {}).get('deleteOthersPosts', true) != false)
        || (exists(/databases/$(database)/documents/roles/$(request.auth.uid)) && !(myRole() in ['suspended', 'banned'])
            && get(/databases/$(database)/documents/roles/$(request.auth.uid)).data.get('perms', {}).get('deleteOthersPosts', false) == true);""")
rr("get(/databases/$(database)/documents/roles/$(request.auth.uid)).data.get('perms', {}).get('canLive', false) == true); }",
   "(get(/databases/$(database)/documents/roles/$(request.auth.uid)).data.get('perms', {}).get('canLive', false) == true || get(/databases/$(database)/documents/roles/$(request.auth.uid)).data.get('perms', {}).get('live', false) == true)); }")
rr("    function canModOver(targetUid) {","    // v2.405 ดูรายงาน/feedback: เจ้าของ แอดมิน ผู้ดูแล (ยกเว้นถูกปิด viewReports) หรือใครก็ได้ที่ได้ perms.viewReports\n    function canReports() { return ownerAcct() || myRole() == 'admin'\n      || (myRole() == 'moderator' && get(/databases/$(database)/documents/roles/$(request.auth.uid)).data.get('perms', {}).get('viewReports', true) != false)\n      || (exists(/databases/$(database)/documents/roles/$(request.auth.uid)) && !(myRole() in ['suspended', 'banned']) && get(/databases/$(database)/documents/roles/$(request.auth.uid)).data.get('perms', {}).get('viewReports', false) == true); }\n    function canModOver(targetUid) {")
rr("allow read: if signedIn() && (resource.data.uid == request.auth.uid || myRole() in ['owner', 'admin']);","allow read: if signedIn() && (resource.data.uid == request.auth.uid || canReports());")
rr("      allow update: if signedIn() && myRole() in ['owner', 'admin']\n        && inc().diff(resource.data).affectedKeys().hasOnly(['status', 'note', 'reviewedBy', 'reviewedAt'])","      allow update: if signedIn() && canReports()\n        && inc().diff(resource.data).affectedKeys().hasOnly(['status', 'note', 'reviewedBy', 'reviewedAt'])")
open(r,'w').write(t)
