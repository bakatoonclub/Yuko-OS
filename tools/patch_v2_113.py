"""v2.113.0 — แอดมิน/เจ้าของ: รายงาน/ข้อเสนอใหม่เด้งที่กระดิ่ง"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.112.0';", "const APP_VERSION = '2.113.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.113.0', date: '2026-12-20', items: ['แอดมิน/เจ้าของ: เมื่อมีคนกดรายงาน/เสนอฟีเจอร์/แจ้งบั๊กใหม่ จะเด้งที่กระดิ่ง 🔔 (แตะเพื่อเปิดกล่อง 📬)'] },\n")
# click handler
rep("          if (tp === 'system') { if (typeof openChangelogModal", "          if (fid === '__feedback') { document.getElementById('btnAdminFeedback')?.click(); }\n          else if (tp === 'system') { if (typeof openChangelogModal")
# watcher
rep("    // ===== v2.112.0 ข้อมูลของฉัน (ส่งออก/ลบบัญชี) + รายงาน =====\n", """    // ===== v2.113.0 แจ้งเตือนแอดมินเมื่อมีรายงาน/ข้อเสนอใหม่ =====
    (function () {
      const C = window.YukoCloud; if (!C) return;
      const T = { feature: '💡 ข้อเสนอฟีเจอร์', bug: '🐞 แจ้งบั๊ก', other: '💬 ข้อความถึงทีมงาน', report: '🚩 มีรายงานใหม่' };
      let started = '', unsub = null;
      function seenKey(uid) { return 'yuko_fb_seen_' + uid; }
      function start(uid) {
        started = uid; let seen = []; try { seen = JSON.parse(localStorage.getItem(seenKey(uid)) || '[]'); } catch (e) {}
        try {
          unsub = C.db.collection('feedback').where('status', '==', 'new').limit(50).onSnapshot(sn => {
            const fresh = sn.docs.filter(d => !seen.includes(d.id));
            if (!fresh.length) return;
            fresh.forEach(d => seen.push(d.id)); seen = seen.slice(-300);
            try { localStorage.setItem(seenKey(uid), JSON.stringify(seen)); } catch (e) {}
            if (fresh.length > 3) { pushSystemNotification({ type: 'system', fromId: '__feedback', fromName: 'ทีมงาน', title: '📬 มีรายงาน/ข้อเสนอใหม่ ' + fresh.length + ' รายการ', body: 'แตะเพื่อเปิดกล่องข้อเสนอ/รายงาน' }); return; }
            fresh.forEach(d => { const x = d.data(); pushSystemNotification({ type: 'system', fromId: '__feedback', fromName: 'ทีมงาน', title: T[x.type] || '📬 ใหม่', body: String(x.text || '').slice(0, 120) }); });
          }, () => {});
        } catch (e) {}
      }
      setInterval(() => {
        const want = (C.ready && C.user && ['owner', 'admin'].includes(C.myRole)) ? C.user.uid : '';
        if (want === started) return;
        if (unsub) { try { unsub(); } catch (e) {} unsub = null; }
        started = '';
        if (want) start(want);
      }, 4000);
    })();

    // ===== v2.112.0 ข้อมูลของฉัน (ส่งออก/ลบบัญชี) + รายงาน =====
""")
open(path, 'w', encoding='utf-8').write(s)
