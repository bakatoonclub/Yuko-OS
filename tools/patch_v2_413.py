p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
import subprocess
now=subprocess.run(['bash','-c','TZ=Asia/Bangkok date +%Y-%m-%dT%H:%M:%S+07:00'],capture_output=True,text=True).stdout.strip()
rep("const APP_VERSION = '2.412.0';","const APP_VERSION = '2.413.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.413.0', date: '"+now[:10]+"', at: '"+now+"', pub: ['🔔 แจ้งเตือนที่อ่านแล้ว ไม่เด้งซ้ำบนเครื่องอื่นของบัญชีเดียวกันแล้ว (มือถือ ↔ iPad ↔ คอม): เปิดดูแจ้งเตือนเครื่องไหน เครื่องอื่นก็ถือว่าอ่านแล้ว • ป๊อปอัปคำขอเป็นเพื่อน / เป็นเพื่อนกันแล้ว / ได้รับยศ / มีคนติดตาม เด้งครั้งเดียวต่อบัญชี ไม่ใช่ครั้งเดียวต่อเครื่อง'], dev: ['window.rwSeen: users/{uid}/private/seen {k:[คีย์ที่เห็นแล้ว ≤400], r:readAt} (กฎเดิม private อนุญาตเจ้าของ) — once(key, fn) รอโหลดจาก Cloud ก่อน ถ้าเคยเห็นแล้วไม่เรียก fn; readAll() ตั้ง r=now → เครื่องอื่น mark read รายการที่ ts ≤ r ตอนโหลด/ทุก 60 วิ', 'ใช้กับ: inbox (i:docId), friendSync notify (fn:otherUid:rel:updatedAt), ป๊อปอัปคำขอเพื่อน (fr:cloudUid), notifyRoleChange (role:role:updatedAt), เปิดแท็บแจ้งเตือน/อ่านทั้งหมด → readAll'], items: [] },\n")
rep("    function myNotifArr() {","""    /* v2.413 ตัวจำ “เห็นแล้ว/อ่านแล้ว” ข้ามเครื่องของบัญชีเดียวกัน */
    window.rwSeen = (function () {
      let keys = new Set(), readAt = 0, uid = '', loaded = false, ldP = null, t = 0; const pend = []; let dirtyR = false;
      const C = function () { const c = window.YukoCloud; return c && c.ready && c.user && c.db ? c : null; };
      const ref = function (c) { return c.db.collection('users').doc(c.user.uid).collection('private').doc('seen'); };
      function applyRead() { try { if (!readAt) return; let ch = false; myNotifArr().forEach(function (n) { if (n && !n.read && Number(n.ts || 0) <= readAt) { n.read = true; ch = true; } }); if (ch) { saveState(); updateNotifBadge(); } } catch (e) {} }
      function load(force) {
        const c = C(); if (!c) return Promise.resolve(false);
        if (uid !== c.user.uid) { uid = c.user.uid; keys = new Set(); readAt = 0; loaded = false; ldP = null; }
        if (ldP && !force) return ldP;
        ldP = ref(c).get().then(function (d) { const x = d.exists ? d.data() : {}; (Array.isArray(x.k) ? x.k : []).forEach(function (k) { keys.add(k); }); readAt = Math.max(readAt, Number(x.r || 0)); loaded = true; applyRead(); if (Array.isArray(x.k) && x.k.length > 500) { ref(c).set({ k: x.k.slice(-400), r: readAt }, { merge: true }).catch(function () {}); } return true; }).catch(function () { loaded = true; return false; });
        return ldP;
      }
      function flush() { clearTimeout(t); t = setTimeout(function () { const c = C(); if (!c || (!pend.length && !dirtyR)) return; const add = pend.splice(0); const up = {}; if (dirtyR) up.r = readAt; dirtyR = false; if (add.length) up.k = window.firebase.firestore.FieldValue.arrayUnion.apply(null, add); ref(c).set(up, { merge: true }).catch(function () { add.forEach(function (k) { pend.push(k); }); }); }, 1200); }
      function add(k) { if (!k || keys.has(k)) return; keys.add(k); pend.push(String(k).slice(0, 120)); flush(); }
      function once(k, fn) { load().then(function () { if (keys.has(k)) return; add(k); try { fn(); } catch (e) {} }); }
      function readAll() { readAt = Date.now(); dirtyR = true; flush(); }
      setInterval(function () { if (C() && document.visibilityState === 'visible') load(true); }, 60000);
      window.addEventListener('yukocloud:auth', function () { setTimeout(function () { load(); }, 300); });
      return { load: load, has: function (k) { return keys.has(k); }, add: add, once: once, readAll: readAll, isLoaded: function () { return loaded; } };
    })();
    function myNotifArr() {""")
rep("      arr.forEach(n => { if (n) n.read = true; });\n      state.notifSeenReq","      arr.forEach(n => { if (n) n.read = true; }); try { window.rwSeen.readAll(); } catch (e) {}\n      state.notifSeenReq")
rep("      myNotifArr().forEach(n => { if (n) n.read = true; });\n      saveState();\n      updateNotifBadge();","      myNotifArr().forEach(n => { if (n) n.read = true; }); try { window.rwSeen.readAll(); } catch (e) {}\n      saveState();\n      updateNotifBadge();")
# inbox: wrap notification + beep in once
rep("""              try {
                const meL = (state.users || []).find(y => y.id === state.currentUserId); const fu = (state.users || []).find(y => y.cloudUid === x.from); const m = INBOX_T[x.t];""","""              const __doc = ch.doc; window.rwSeen.once('i:' + __doc.id, () => {
              try {
                const meL = (state.users || []).find(y => y.id === state.currentUserId); const fu = (state.users || []).find(y => y.cloudUid === x.from); const m = INBOX_T[x.t];""")
rep("              try { window.__rwInboxBeep(x.t); } catch (e) {}\n              delRetry(ch.doc.ref, 0);","              try { window.__rwInboxBeep(x.t); } catch (e) {}\n              });\n              delRetry(ch.doc.ref, 0);")
# friend sync
rep("            if (nl.indexOf(tag) < 0) { nl.push(tag); try { localStorage.setItem(nk, JSON.stringify(nl.slice(-200))); } catch (e) {} notify(cu, other, rel); }",
    "            if (nl.indexOf(tag) < 0) { nl.push(tag); try { localStorage.setItem(nk, JSON.stringify(nl.slice(-200))); } catch (e) {} window.rwSeen.once('fn:' + tag, () => notify(cu, other, rel)); }")
# fallback banner
rep("        const fu = (state.users || []).find(u => u.id === pendingId);\n        if (fu) showFriendRequestAlertPopup(fu, 'request');",
    "        const fu = (state.users || []).find(u => u.id === pendingId);\n        if (fu) window.rwSeen.once('fr:' + (fu.cloudUid || fu.id), () => showFriendRequestAlertPopup(fu, 'request'));")
# role popup
rep("        const cu = me(); if (!cu) return;\n        pushSystemNotification({ type: 'role',","        const cu = me(); if (!cu) return;\n        window.rwSeen.once('role:' + role + ':' + Number((data && data.updatedAt) || 0) + ':' + gained.length + lost.length, () => {\n        pushSystemNotification({ type: 'role',")
rep("        try { if (prev.role !== role && !['member', 'suspended', 'banned'].includes(role)) rankPopup(role, who); } catch (e) {}","        try { if (prev.role !== role && !['member', 'suspended', 'banned'].includes(role)) rankPopup(role, who); } catch (e) {}\n        });")
open(p,'w',encoding='utf-8').write(s)
