"""v2.160.0 เจ้าของคือบัญชีที่ไม่มีใครลบคอนเทนต์ได้ (Rules canModOver) + ผูกบัญชี Google ในโปรไฟล์บนมือถือใช้ GIS"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.159.0';", "const APP_VERSION = '2.160.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.160.0', date: '2026-12-20', pub: ['เจ้าของถูกคุ้มครองเต็มที่: แอดมินลบโพสต์/คอมเมนต์/ประกาศของเจ้าของไม่ได้ แบนหรือแก้บทบาทเจ้าของไม่ได้'], items: ['Rules: canModOver(targetUid) = canModerate() && roleOf(target) != owner ใช้กับ delete ของ posts/comments/groups/pages/market', 'ทุกปุ่ม Google บนมือถือใช้ GIS (signInWithGooglePopup เองตรวจมือถือ → GIS) แก้ Brave/Android ที่ยังเจอหน้า firebaseapp.com', 'cloud_test: เทสต์ PDPA ตามปุ่มลบบัญชีใหม่ + เทสต์คุ้มครองเจ้าของ 4 ข้อ (118/118)'] },\n")
rep("""        if (!(C.ready && C.auth)) { await C.init(); if (!C.ready) return null; }
        const provider = new window.firebase.auth.GoogleAuthProvider();""", """        if (!(C.ready && C.auth)) { await C.init(); if (!C.ready) return null; }
        if (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform))) return C.signInWithGoogleGis(); // v2.160 มือถือห้ามใช้ popup ของ Firebase
        const provider = new window.firebase.auth.GoogleAuthProvider();""")
open(path, 'w', encoding='utf-8').write(s)
