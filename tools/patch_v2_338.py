import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.337.0';","const APP_VERSION = '2.338.0';")
rep("{ v: '2.337.0'", "{ v: '2.338.0', date: '2026-12-21', pub: ['👤 แตะชื่อหรือรูปโปรไฟล์บนหัวกล่องแชต (ทั้งแชตส่วนตัว แชตมุมจอคอม และป๊อปอัปข้อความเข้า) → เด้งไปหน้าโปรไฟล์คนนั้นทันที'], dev: ['drawPop(): #rwflAv/#rwflNm data-view-member + cursor', 'triggerIncomingAlert: incAlertAvatar/Name data-view-member=peerId', 'ตัวจับกลาง data-view-member: ถ้าอยู่ใน #incomingAlertModal ปิด alert, ถ้าอยู่ใน #privateChatModal ซ่อนแชตก่อนเปิดโปรไฟล์ (กันโปรไฟล์โดนบัง)'], items: [] },\n      { v: '2.337.0'")
rep("pop.querySelector('#rwflAv').src = avOf(u); pop.querySelector('#rwflNm').textContent = u.displayName || u.username;",
    "pop.querySelector('#rwflAv').src = avOf(u); pop.querySelector('#rwflNm').textContent = u.displayName || u.username; ['#rwflAv', '#rwflNm'].forEach(function (q) { const n = pop.querySelector(q); if (n) { n.setAttribute('data-view-member', u.id); n.style.cursor = 'pointer'; } });")
rep("      if (name) name.textContent = alertObj.peerName || 'เพื่อน';\n",
    "      if (name) name.textContent = alertObj.peerName || 'เพื่อน';\n      [av, name].forEach(n => { if (!n) return; if (alertObj.peerId && alertObj.peerId !== 'guest') { n.setAttribute('data-view-member', alertObj.peerId); n.style.cursor = 'pointer'; } else n.removeAttribute('data-view-member'); });\n")
rep("      const sv = document.getElementById('storyViewerModal'); if (sv && el.closest('#storyViewerModal')) sv.classList.add('hidden');\n      openMemberProfile(id);",
    "      const sv = document.getElementById('storyViewerModal'); if (sv && el.closest('#storyViewerModal')) sv.classList.add('hidden');\n      if (el.closest('#incomingAlertModal')) { try { closeIncomingAlert(); } catch (x) { document.getElementById('incomingAlertModal')?.classList.add('hidden'); } }\n      if (el.closest('#privateChatModal')) { const pm = document.getElementById('privateChatModal'); if (pm) pm.classList.add('hidden'); }\n      openMemberProfile(id);")
open(path,'w',encoding='utf-8').write(s)
