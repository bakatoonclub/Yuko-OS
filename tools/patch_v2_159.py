"""v2.159.0 เจ้าของคนเดียวรับแจ้งเตือนรายงาน/การแบน-ระงับโดยแอดมินคนอื่น; ปลดแบนได้เฉพาะเจ้าของ"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.158.0';", "const APP_VERSION = '2.159.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.159.0', date: '2026-12-20', pub: ['เจ้าของได้แจ้งเตือน (พร้อมเสียง) เมื่อมีคนถูกรายงาน หรือแอดมินคนอื่นแบน/ระงับ/ปลดโทษสมาชิก', 'การปลดแบนทำได้เฉพาะเจ้าของ'], items: ['แจ้งเตือนรายงาน (feedback type=report) เฉพาะเจ้าของ แอดมินยังได้แจ้งเตือนข้อเสนอ/บั๊กตามเดิม', 'ตัวเฝ้า adminLog action=moderate ของคนอื่น → แจ้งเตือนเจ้าของ (dedupe ใน localStorage)', 'canSetRole: เปลี่ยนจาก banned เป็นอย่างอื่นได้เฉพาะ owner (ฝั่งแอป; Rules ยังไม่ได้เปลี่ยน)'] },\n")
# A: report notifications owner-only
rep("""            const fresh = sn.docs.filter(d => !seen.includes(d.id));
            if (!fresh.length) return;
            fresh.forEach(d => seen.push(d.id)); seen = seen.slice(-300);""", """            const fresh = sn.docs.filter(d => !seen.includes(d.id));
            if (!fresh.length) return;
            fresh.forEach(d => seen.push(d.id)); seen = seen.slice(-300);
            if (C.myRole !== 'owner') { for (let i = fresh.length - 1; i >= 0; i--) { if ((fresh[i].data() || {}).type === 'report') fresh.splice(i, 1); } if (!fresh.length) { try { localStorage.setItem(seenKey(uid), JSON.stringify(seen)); } catch (e) {} return; } }""")
# B: owner watcher on adminLog moderation by others
rep("""      setInterval(() => {
        const want = (C.ready && C.user && ['owner', 'admin'].includes(C.myRole)) ? C.user.uid : '';
        if (want === started) return;""", """      // v2.159: เจ้าของคนเดียวได้แจ้งเตือนเมื่อแอดมิน/ผู้ดูแลคนอื่นแบน-ระงับ-ปลดโทษสมาชิก
      let ownStarted = '', ownUnsub = null;
      function startOwnerLog(uid) {
        ownStarted = uid; const key = 'yuko_own_log_seen_' + uid; let raw = null; try { raw = localStorage.getItem(key); } catch (e) {}
        let seen = raw ? (JSON.parse(raw) || []) : null; let first = !raw;
        try {
          ownUnsub = C.db.collection('adminLog').orderBy('ts', 'desc').limit(30).onSnapshot(sn => {
            if (first && seen === null) { seen = sn.docs.map(d => d.id); try { localStorage.setItem(key, JSON.stringify(seen)); } catch (e) {} first = false; return; }
            const fresh = sn.docs.filter(d => !seen.includes(d.id));
            if (!fresh.length) return;
            fresh.forEach(d => seen.push(d.id)); seen = seen.slice(-300);
            try { localStorage.setItem(key, JSON.stringify(seen)); } catch (e) {}
            const mods = fresh.map(d => d.data() || {}).filter(x => x.action === 'moderate' && x.by !== uid).sort((a, b) => (a.ts || 0) - (b.ts || 0));
            if (mods.length > 3) { pushSystemNotification({ type: 'system', fromId: '__adminlog', fromName: 'ทีมงาน', title: '🔨 แอดมินลงโทษสมาชิก ' + mods.length + ' รายการ', body: 'ดูรายละเอียดที่ แผงแอดมิน Cloud > บันทึก' }); return; }
            mods.forEach(x => pushSystemNotification({ type: 'system', fromId: '__adminlog', fromName: 'ทีมงาน', title: '🔨 ' + (x.byName || 'แอดมิน') + ' ลงโทษ ' + (x.targetName || 'สมาชิก'), body: String(x.detail || '').slice(0, 140) }));
          }, () => {});
        } catch (e) {}
      }
      setInterval(() => {
        const wantO = (C.ready && C.user && C.myRole === 'owner') ? C.user.uid : '';
        if (wantO !== ownStarted) { if (ownUnsub) { try { ownUnsub(); } catch (e) {} ownUnsub = null; } ownStarted = ''; if (wantO) startOwnerLog(wantO); }
      }, 4000);
      setInterval(() => {
        const want = (C.ready && C.user && ['owner', 'admin'].includes(C.myRole)) ? C.user.uid : '';
        if (want === started) return;""")
# C: unban only owner
rep("""        if (C.myRole === 'owner') return true;
        if (C.myRole === 'admin') return ['moderator'""", """        if (C.myRole === 'owner') return true;
        if (targetRole === 'banned' && newRole !== 'banned') return false; // v2.159 ปลดแบนได้เฉพาะเจ้าของ
        if (C.myRole === 'admin') return ['moderator'""")
open(path, 'w', encoding='utf-8').write(s)
