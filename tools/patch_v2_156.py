"""v2.156.0 อีเมลยืนยันจริงจาก Firebase (แทน OTP ปลอมที่แค่เปิด mailto): ส่งอัตโนมัติหลังสมัคร + ปุ่มส่งซ้ำ"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.155.0';", "const APP_VERSION = '2.156.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.156.0', date: '2026-12-20', pub: ['สมัครสมาชิกแล้วระบบส่งอีเมลยืนยันให้จริงอัตโนมัติ (กดลิงก์ในอีเมล) และกดส่งซ้ำได้'], items: ['เดิมปุ่ม ขอ OTP แค่สร้างรหัสในเครื่องแล้วเปิด mailto ไม่เคยส่งอีเมลจริง → เปลี่ยนเป็น Firebase sendEmailVerification', 'afterLocalLogin: สร้างบัญชี Cloud ใหม่สำเร็จ → ส่งอีเมลยืนยันทันที + แจ้งให้ตรวจสแปม', 'sendEmailVerificationLink (โปรไฟล์): ถ้าผูก Cloud แล้วใช้ Firebase แทน mailto', 'ปุ่ม ขอ OTP ในฟอร์มสมัครกลายเป็นข้อมูลอธิบาย; ช่องรหัส = รหัสเชิญ (ถ้ามี)'] },\n")
# 1 auto-send on create
rep("""                try { cred = await C.auth.createUserWithEmailAndPassword(email, password); }
                catch (e2) {""", """                try { cred = await C.auth.createUserWithEmailAndPassword(email, password);
                  try { await cred.user.sendEmailVerification(); showToast('ส่งอีเมลยืนยันไปที่ ' + email + ' แล้วค่ะ — เปิดอีเมล (เช็คสแปมด้วย) แล้วกดลิงก์', 'success'); } catch (e3) {} }
                catch (e2) {""")
# 2 profile verify link via firebase
rep("""      const verifyUrl = `https://bakatoonclub.github.io/Yuko-OS/index.html?verify_email=${encodeURIComponent(email)}&code=${code}`;""", """      try {
        const C0 = window.YukoCloud;
        if (C0 && C0.ready && C0.user && String(C0.user.email || '').toLowerCase() === email) {
          if (C0.user.emailVerified) { showToast('อีเมลนี้ยืนยันแล้วค่ะ ✅', 'success'); return; }
          await C0.user.sendEmailVerification();
          showToast('ส่งอีเมลยืนยันไปที่ ' + email + ' แล้วค่ะ — เปิดอีเมล (เช็คสแปมด้วย) แล้วกดลิงก์', 'success'); return;
        }
      } catch (e0) { showToast('ส่งอีเมลยืนยันไม่สำเร็จ: ' + ((e0 && (e0.code || e0.message)) || 'ลองใหม่'), 'warn'); return; }
      const verifyUrl = `https://bakatoonclub.github.io/Yuko-OS/index.html?verify_email=${encodeURIComponent(email)}&code=${code}`;""")
# 3 OTP button -> info
rep("""      const otp = generateSecureOtp6();
      const exp = Date.now() + 5 * 60 * 1000;""", """      showToast('ไม่ต้องขอ OTP แล้วค่ะ — พอสมัครเสร็จ ระบบจะส่งอีเมลยืนยันให้อัตโนมัติ (กดลิงก์ในอีเมล เช็คสแปมด้วย)', 'info');
      return;
      const otp = generateSecureOtp6();
      const exp = Date.now() + 5 * 60 * 1000;""")
rep('>ขอ OTP</button>', '>ℹ️ ยืนยันอีเมล</button>')
rep('placeholder="รหัส OTP / รหัสเชิญ 6 หลัก (กรอกเพื่อยืนยัน', 'placeholder="รหัสเชิญ 6 หลัก (ถ้ามี — ไม่ต้องกรอกก็ได้) ', 1) if s.count('placeholder="รหัส OTP / รหัสเชิญ 6 หลัก (กรอกเพื่อยืนยัน') == 1 else None
open(path, 'w', encoding='utf-8').write(s)
