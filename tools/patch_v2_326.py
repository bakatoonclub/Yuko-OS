p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.325.0';","const APP_VERSION = '2.326.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.326.0', date: '2026-12-21', pub: ['📤 อัปโหลดคลิป/Story เสถียรขึ้น: แก้ขึ้น "Invalid Signature" ตอนอัปโหลดคลิปใหญ่ (ขอลายเซ็นใหม่ทุกครั้ง + ลองซ้ำอัตโนมัติ)', '👥 Story/คลิปที่อัปโหลดเสร็จจะถูกส่งให้เพื่อนครบทุกคน แม้ตอนนั้นระบบกำลังทำงานอื่นอยู่ (เดิมอาจพลาดและเพื่อนไม่เห็น) และตรวจซ้ำให้อัตโนมัติทุก 90 วินาที', '🔒 ขณะอัปโหลด Story/คลิปขึ้นข้อความ "อย่าเพิ่งปิดหน้าจอ" พร้อมหลอด % และกันจอดับระหว่างอัปโหลด'], dev: ['cldSign cache TTL 40 นาที→90 วิ; vidUploadOnce ห่อ retry 1 ครั้งเมื่อ error /signature|stale|timestamp/ (ล้าง __cldSig + __cldSignOff); C.mirrorStories: ถ้าเรียกซ้อนตอน busy ตั้ง __mirrAgain แล้วรันซ้ำหลังจบ + setInterval 90s (sig ข้ามที่เขียนแล้ว); cldPill: navigator.wakeLock screen เมื่อมี pill / ปล่อยเมื่อ pill หาย; label Story เพิ่ม (อย่าเพิ่งปิดหน้าจอ)'], items: [] },
""")
rep("if (c && Date.now() - c.at < 40 * 60000) return c.f;","if (c && Date.now() - c.at < 90000) return c.f;")
rep("    async function vidUploadOnce(blob, onp, key) {","""    async function vidUploadOnce(blob, onp, key) {
      try { return await vidUploadOnce0(blob, onp, key); }
      catch (e) { if (/signature|stale|timestamp/i.test(String(e && e.message))) { try { Object.keys(__cldSig).forEach(function (k) { delete __cldSig[k]; }); window.__cldSignOff = 0; } catch (x) {} return vidUploadOnce0(blob, onp, key); } throw e; }
    }
    async function vidUploadOnce0(blob, onp, key) {""")
rep("        const uid = myUid(); const cu = me(); if (!uid || !cu || !C.db || C.__mirrStories) return;\n        C.__mirrStories = true;","        const uid = myUid(); const cu = me(); if (!uid || !cu || !C.db) return; if (C.__mirrStories) { C.__mirrAgain = true; return; }\n        C.__mirrStories = true;")
rep("        } finally { C.__mirrStories = false; }\n      };","        } finally { C.__mirrStories = false; if (C.__mirrAgain) { C.__mirrAgain = false; setTimeout(function () { try { C.mirrorStories(); } catch (e) {} }, 800); } }\n      };\n      setInterval(function () { try { if (document.visibilityState === 'visible') C.mirrorStories(); } catch (e) {} }, 90000);")
rep("    function cldPill(txt) {\n      let el = document.getElementById('vidUpPill');","""    let __wl = null;
    function cldPill(txt) {
      try { if (txt) { if (!__wl && navigator.wakeLock && navigator.wakeLock.request) { navigator.wakeLock.request('screen').then(function (l) { __wl = l; l.addEventListener('release', function () { __wl = null; }); }).catch(function () {}); } } else if (__wl) { __wl.release().catch(function () {}); __wl = null; } } catch (e) {}
      let el = document.getElementById('vidUpPill');""")
rep("cldPill('⬆️ Story วิดีโอขึ้น Cloud ' + p + '%')","cldPill('⬆️ Story วิดีโอขึ้น Cloud (อย่าเพิ่งปิดหน้าจอ) ' + p + '%')",)
open(p,'w',encoding='utf8').write(s)
