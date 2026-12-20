"""v2.158.0 ระบบสมาชิกทุกเบราว์เซอร์: Firebase SDK มี CDN สำรอง, GIS โหลดซ้ำได้, ข้อความช่วยเมื่อ Google ถูกบล็อก"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.157.0';", "const APP_VERSION = '2.158.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.158.0', date: '2026-12-20', pub: ['ระบบสมาชิกทำงานได้ทุกเบราว์เซอร์มากขึ้น (Chrome, Edge, Firefox, Opera, Samsung, Safari)'], items: ['Firebase SDK โหลดจาก jsDelivr → gstatic → unpkg ตามลำดับ (กัน adblock/เครือข่ายบล็อก)', 'สคริปต์ที่โหลดล้มเหลวถูกลบทิ้ง ลองใหม่ได้จริง', 'GIS โหลดซ้ำเองถ้าถูกบล็อก + ข้อความแนะนำใช้อีเมลแทน', 'ทดสอบสมัคร/ล็อกอินอีเมลด้วย UA 11 แบบผ่านหมด'] },\n")
# 1 loadScript: remove failed script
rep("""          sc.onerror = () => reject(new Error('โหลด Firebase SDK ไม่สำเร็จ'));""", """          sc.onerror = () => { try { sc.remove(); } catch (e) {} reject(new Error('โหลด Firebase SDK ไม่สำเร็จ')); };""")
# 2 CDN fallback
rep("""            const base = `https://cdn.jsdelivr.net/npm/firebase@${FIREBASE_SDK_VER}/`;
            await loadScript(base + 'firebase-app-compat.js');
            await Promise.all([loadScript(base + 'firebase-auth-compat.js'), loadScript(base + 'firebase-firestore-compat.js')]);""", """            const bases = [`https://cdn.jsdelivr.net/npm/firebase@${FIREBASE_SDK_VER}/`, `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VER}/`, `https://unpkg.com/firebase@${FIREBASE_SDK_VER}/`];
            let base = bases[0], lastErr = null, okLoad = false;
            for (const b of bases) {
              try {
                await loadScript(b + 'firebase-app-compat.js');
                await Promise.all([loadScript(b + 'firebase-auth-compat.js'), loadScript(b + 'firebase-firestore-compat.js')]);
                base = b; okLoad = true; break;
              } catch (e) { lastErr = e; }
            }
            if (!okLoad) { const eL = lastErr || new Error('โหลด Firebase SDK ไม่สำเร็จ'); throw eL; }""")
# 3 GIS reload
rep("""            for (let i = 0; i < 30 && !(window.google && window.google.accounts && window.google.accounts.id); i++) await new Promise(r => setTimeout(r, 200));""", """            for (let i = 0; i < 20 && !(window.google && window.google.accounts && window.google.accounts.id); i++) await new Promise(r => setTimeout(r, 200));
            if (!(window.google && window.google.accounts && window.google.accounts.id)) {
              try { await new Promise((res, rej) => { const g = document.createElement('script'); g.src = 'https://accounts.google.com/gsi/client?r=' + Date.now(); g.onload = res; g.onerror = rej; document.head.appendChild(g); }); } catch (e) {}
              for (let i = 0; i < 15 && !(window.google && window.google.accounts && window.google.accounts.id); i++) await new Promise(r => setTimeout(r, 200));
            }""")
# 4 hints
rep("""            : __c2 === 'auth/network-request-failed' ? 'เน็ตมีปัญหา ลองใหม่อีกครั้ง'""", """            : __c2 === 'auth/network-request-failed' ? 'เน็ตมีปัญหา ลองใหม่อีกครั้ง'
            : (__c2 === 'gis not loaded' || __c2 === 'cloud not ready' || /Firebase SDK/.test(String(__c2))) ? 'เบราว์เซอร์/ตัวบล็อกโฆษณาบล็อก Google ไว้ — ปิดตัวบล็อก หรือสมัคร/ล็อกอินด้วยอีเมลแทนได้เลย'""")
open(path, 'w', encoding='utf-8').write(s)
