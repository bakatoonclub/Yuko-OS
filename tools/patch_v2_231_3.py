p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("        if (navigator.brave) return C.signInWithGoogleGis(); /* v2.231.2 Brave บล็อก popup ของ Firebase → ขึ้น The requested action is invalid */\n",
"""        /* v2.231.3 ทุกเบราว์เซอร์คอม (Chrome/Edge/Brave/Firefox/Opera/Safari) ใช้ Google Identity Services เป็นหลัก เพราะ popup ของ Firebase พึ่ง storage ข้ามโดเมนที่เบราว์เซอร์ใหม่ๆ บล็อก */
        try { return await C.signInWithGoogleGis(); }
        catch (e0) { if (e0 && (e0.__cancel || /cancel/i.test(String(e0.message || '')))) throw e0; }
""")
rep("const APP_VERSION = '2.231.2';","const APP_VERSION = '2.231.3';")
rep("      { v: '2.231.2',","      { v: '2.231.3', date: '2026-12-20', how: ['ล็อกอิน Google บนคอมทุกเบราว์เซอร์ (Chrome, Edge, Brave, Firefox, Opera, Safari) ใช้หน้าเลือกบัญชีของ Google โดยตรงแทน popup ของ Firebase ที่ถูกบล็อกจาก storage ข้ามโดเมน ถ้าโหลดไม่ได้จึงค่อยลอง popup เดิม'], pub: ['แก้เข้าสู่ระบบด้วย Google ไม่ได้บนคอมทุกเบราว์เซอร์'], items: ['signInWithGooglePopup'] },\n      { v: '2.231.2',")
open(p,'w',encoding='utf-8').write(s)
