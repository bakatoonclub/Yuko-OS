"""v2.144.0 Google popup ต้องถูกเรียกทันทีในจังหวะกด (iOS บล็อก popup ถ้ามี await ก่อน)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.143.0';", "const APP_VERSION = '2.144.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.144.0', date: '2026-12-20', pub: ['ปรับการเข้าสู่ระบบด้วย Google ให้เปิดหน้าต่างเลือกบัญชีได้บน iPad/iPhone'], items: ['signInWithGooglePopup: เรียก signInWithPopup แบบ synchronous ทันทีที่กด (ไม่มี await ก่อนหน้า) เพื่อไม่ให้ Safari บล็อก popup', 'เตรียม Firebase ล่วงหน้าตอนโหลดแอป', 'ถ้ายังไม่พร้อมจึงรอ init แล้วตกไปแผ่นปุ่ม Google (GIS)'] },\n")
rep("""      C.signInWithGooglePopup = async function () {
        await C.init();
        if (!C.ready) return null;
        const provider = new window.firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        const cred = await C.auth.signInWithPopup(provider);""", """      C.signInWithGooglePopup = async function () {
        // iOS: popup ต้องเปิดในจังหวะที่ผู้ใช้กด → ถ้า init เสร็จแล้วห้าม await ก่อน signInWithPopup
        if (!(C.ready && C.auth)) { await C.init(); if (!C.ready) return null; }
        const provider = new window.firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        const cred = await C.auth.signInWithPopup(provider);""")
rep("    setTimeout(() => { try { window.YukoCloud.init(); } catch (e) {} }, 1200);", "    setTimeout(() => { try { window.YukoCloud.init(); } catch (e) {} }, 300);")
open(path, 'w', encoding='utf-8').write(s)
