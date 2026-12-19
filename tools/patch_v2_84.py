"""v2.84.0 patch — YukoCloud foundation (Firebase, off until config) — python3 tools/patch_v2_84.py index.html"""
import sys
path = sys.argv[1]
s = open(path, encoding='utf-8').read()

def rep(old, new):
    global s
    n = s.count(old)
    assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'
    s = s.replace(old, new)

# CSP: allow Firebase Auth/Firestore endpoints + auth iframe
rep("connect-src 'self' https://www.googleapis.com",
    "connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firebaseinstallations.googleapis.com https://*.firebaseapp.com https://www.googleapis.com")
rep("frame-src 'self' https://vdo.ninja https://accounts.google.com",
    "frame-src 'self' https://vdo.ninja https://accounts.google.com https://*.firebaseapp.com")

# Settings: cloud status line
rep("""id="settingsVersionBadge">v2.28.1</span>
          </div>""",
"""id="settingsVersionBadge">v2.28.1</span>
          </div>
          <p id="cloudStatusLabel" class="text-[11px] text-slate-400 -mt-1 mb-2">☁️ Cloud: ยังไม่ได้ตั้งค่า (ใช้งานในเครื่อง)</p>""")

# YukoCloud module
rep("""    // v2.69.0 Auto-learn Bug/Feature Resolution & Persistent Update Log""",
"""    // v2.84.0 YukoCloud — ฐาน Firebase (ปิดอยู่จนกว่าจะใส่ FIREBASE_CONFIG) — แผน: docs/PLAN_BACKEND.md
    // ถ้าไม่มี config หรือโหลดไม่สำเร็จ แอปทำงานแบบเดิม (localStorage) 100%
    var FIREBASE_CONFIG = null; // ใส่ค่า firebaseConfig จาก Firebase Console (เป็นค่าสาธารณะ ไม่ใช่รหัสลับ)
    var FIREBASE_SDK_VER = '11.10.0';
    window.YukoCloud = (function () {
      const C = { enabled: false, ready: false, status: 'off', error: '', app: null, auth: null, db: null, user: null, _p: null };
      const LABELS = {
        off: '☁️ Cloud: ยังไม่ได้ตั้งค่า (ใช้งานในเครื่อง)',
        loading: '☁️ Cloud: กำลังเชื่อมต่อ...',
        ready: '☁️ Cloud: เชื่อมต่อแล้ว',
        error: '☁️ Cloud: เชื่อมต่อไม่สำเร็จ — ใช้งานในเครื่องไปก่อน'
      };
      function getConfig() {
        try {
          const o = JSON.parse(localStorage.getItem('yuko_firebase_config_override_v1') || 'null');
          if (o && o.projectId && o.apiKey) return o;
        } catch (e) {}
        return (FIREBASE_CONFIG && FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.apiKey) ? FIREBASE_CONFIG : null;
      }
      function setStatus(st, err) {
        C.status = st;
        C.error = err || '';
        const el = document.getElementById('cloudStatusLabel');
        if (el) el.textContent = LABELS[st] || '';
        try { window.dispatchEvent(new CustomEvent('yukocloud:status', { detail: { status: st, error: C.error } })); } catch (e) {}
      }
      function loadScript(src) {
        return new Promise((resolve, reject) => {
          if (document.querySelector(`script[data-yc="${src}"]`)) return resolve();
          const sc = document.createElement('script');
          sc.src = src;
          sc.async = true;
          sc.dataset.yc = src;
          sc.onload = () => resolve();
          sc.onerror = () => reject(new Error('โหลด Firebase SDK ไม่สำเร็จ'));
          document.head.appendChild(sc);
        });
      }
      function init() {
        if (C._p) return C._p;
        const cfg = getConfig();
        if (!cfg) { setStatus('off'); return Promise.resolve(null); }
        C.enabled = true;
        C._p = (async () => {
          try {
            setStatus('loading');
            const base = `https://cdn.jsdelivr.net/npm/firebase@${FIREBASE_SDK_VER}/`;
            await loadScript(base + 'firebase-app-compat.js');
            await Promise.all([loadScript(base + 'firebase-auth-compat.js'), loadScript(base + 'firebase-firestore-compat.js')]);
            const fb = window.firebase;
            C.app = fb.apps.length ? fb.app() : fb.initializeApp(cfg);
            C.auth = fb.auth();
            C.db = fb.firestore();
            const emuHost = localStorage.getItem('yuko_firebase_emulator_v1'); // ใช้เฉพาะตอนทดสอบ (tools/cloud_test.js)
            if (emuHost) {
              C.auth.useEmulator(`http://${emuHost}:9099`, { disableWarnings: true });
              C.db.useEmulator(emuHost, 8080);
            }
            C.auth.onAuthStateChanged(u => {
              C.user = u || null;
              try { window.dispatchEvent(new CustomEvent('yukocloud:auth', { detail: { user: C.user } })); } catch (e) {}
            });
            C.ready = true;
            setStatus('ready');
            return C;
          } catch (e) {
            setStatus('error', (e && e.message) || String(e));
            C._p = null;
            return null;
          }
        })();
        return C._p;
      }
      C.init = init;
      C.getConfig = getConfig;
      C.label = () => LABELS[C.status] || '';
      return C;
    })();
    setTimeout(() => { try { window.YukoCloud.init(); } catch (e) {} }, 1200);

    // v2.69.0 Auto-learn Bug/Feature Resolution & Persistent Update Log""")

rep("""    const APP_VERSION = '2.83.0';""", """    const APP_VERSION = '2.84.0';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.84.0', date: '2026-12-19', items: ['วางฐานระบบ Cloud (Firebase) สำหรับใช้งานร่วมกับเพื่อนข้ามเครื่อง: โหลดเฉพาะเมื่อตั้งค่าแล้ว ถ้ายังไม่ตั้งค่าหรือเน็ตล่ม แอปทำงานในเครื่องเหมือนเดิม', 'เพิ่มสถานะ "☁️ Cloud" ในหน้าตั้งค่า และอนุญาตโดเมน Firebase ใน Content-Security-Policy'] },
""")
open(path, 'w', encoding='utf-8').write(s)
print('OK patched')
