import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.168.0';","const APP_VERSION = '2.169.0';")
# 1) extend work items
rep("""      if (lsm && !lsm.classList.contains('hidden')) items.push('ไลฟ์สดที่กำลังออกอากาศ');
      return items;""","""      if (lsm && !lsm.classList.contains('hidden')) items.push('ไลฟ์สดที่กำลังออกอากาศ');
      // v2.169.0 สื่อที่แนบรอโพสต์ / อัปโหลดคลิปค้าง / ฟอร์มลงผลงานคอสเพลย์ / ช่องพิมพ์ที่กำลังโฟกัส
      try {
        try { if (pendingFeedMedia) items.push('รูป/คลิปที่แนบรอโพสต์'); } catch (e) {}
        try { if (pendingFeedAudio) items.push('เพลงที่แนบรอโพสต์'); } catch (e) {}
        try { if (__vidUp.size) items.push('คลิปที่กำลังอัปโหลด'); } catch (e) {}
        const cw = ['cpWTitle', 'cpWChar', 'cpWText'].some(id => (document.getElementById(id)?.value || '').trim());
        const cth = document.getElementById('wThumbs');
        if (cw || (cth && cth.children.length)) items.push('ฟอร์มลงผลงานคอสเพลย์');
        const ae = document.activeElement;
        if (ae && (ae.tagName === 'TEXTAREA' || (ae.tagName === 'INPUT' && /^(text|search|email|url|tel|password)?$/i.test(ae.type || ''))) && String(ae.value || '').trim() && !/search|q$/i.test(ae.id || '')) items.push('ช่องที่กำลังพิมพ์');
        if (Date.now() - (window.__yukoLastKey || 0) < 10000) items.push('กำลังพิมพ์อยู่');
      } catch (e) {}
      return items;""")
# 2) auto apply
rep("""    function showUpdateNotification(latest, note, forcePopup = false) {
      const activeItems = getActiveWorkItems();""","""    // v2.169.0 อัปเดตอัตโนมัติ: รีโหลดเองเฉพาะตอน "ว่าง" จริง ๆ — ถ้ากำลังพิมพ์/แนบ/อัปโหลดอยู่จะรอ ไม่ทำข้อมูลหาย
    document.addEventListener('keydown', () => { window.__yukoLastKey = Date.now(); }, true);
    document.addEventListener('input', () => { window.__yukoLastKey = Date.now(); }, true);
    function tryAutoUpdate(why) {
      try {
        const f = (state && state.settings && state.settings.features) || {};
        if (f.autoUpdateCheck === false || f.autoApplyUpdate === false) return false;
        if (!detectedNewVersion || compareVersions(detectedNewVersion, APP_VERSION) <= 0) return false;
        if (!/^https?:/i.test(location.protocol)) return false;
        if (getActiveWorkItems().length) return false;
        const tgt = localStorage.getItem('yuko_updating_to_v'), ts = Number(localStorage.getItem('yuko_updating_ts') || 0);
        if (tgt && compareVersions(detectedNewVersion, tgt) <= 0 && Date.now() - ts < 5 * 60 * 1000) return false; // กันลูปรีโหลดซ้ำ
        if (window.__yukoAutoUpd) return false;
        window.__yukoAutoUpd = true;
        saveDraftBackup(true);
        showToast(`กำลังอัปเดตเป็น v${detectedNewVersion}…`, 'info');
        setTimeout(() => {
          if (getActiveWorkItems().length) { window.__yukoAutoUpd = false; return; } // เพิ่งเริ่มพิมพ์ → ยกเลิก
          reloadLatestVersion();
        }, 1500);
        return true;
      } catch (e) { return false; }
    }
    window.yukoTryAutoUpdate = tryAutoUpdate;
    setInterval(() => { if (detectedNewVersion) tryAutoUpdate('idle'); }, 15000);
    document.addEventListener('visibilitychange', () => { if (detectedNewVersion && document.visibilityState === 'hidden') tryAutoUpdate('hidden'); });

    function showUpdateNotification(latest, note, forcePopup = false) {
      const activeItems = getActiveWorkItems();
      if (!activeItems.length && tryAutoUpdate('found')) return;""")
open(p,'w',encoding='utf-8').write(s)
