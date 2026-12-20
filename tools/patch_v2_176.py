import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.175.0';","const APP_VERSION = '2.176.0';")
# --- comment badge duplicate fix: badge inside name span, compact rank
rep("const cBadge = cUser ? verifiedBadge(cUser, false) : '';","const cBadge = cUser ? verifiedBadge(cUser, true) : '';")
rep("""class="font-bold text-sky-300 cursor-pointer">${escapeHtml(c.author)}</span>${cBadge}${cMine""","""class="font-bold text-sky-300 cursor-pointer">${escapeHtml(c.author)}${cBadge}</span>${cMine""")
rep("try { __bd = verifiedBadgeUid(c.authorUid); } catch (e) {}","try { __bd = c.authorUid ? verifiedBadge({ cloudUid: c.authorUid }, true) : ''; } catch (e) {}")
# --- presence helpers
rep("""    function isUserOnline(u) {
      if (!u) return false;
      if (u.id === state.currentUserId) return Boolean(state.myOnline);
      return u.isOnline !== false; // Default online for local accounts unless toggled offline
    }""","""    // v2.176 สถานะออนไลน์จริง: อิงเวลาใช้งานล่าสุดจาก Cloud (users/{uid}.ls) — ไม่มีสัญญาณเกิน 4 นาที = ออฟไลน์
    const PRESENCE_FRESH_MS = 240000;
    function isUserOnline(u) {
      if (!u) return false;
      if (u.id === state.currentUserId) return Boolean(state.myOnline);
      if (u.hideSeen) return false;
      const ls = Number(u.lastSeen || 0);
      return ls > 0 && (Date.now() - ls) < PRESENCE_FRESH_MS;
    }
    function lastSeenText(u) {
      if (!u) return 'ออฟไลน์';
      if (u.id === state.currentUserId) return state.myOnline ? 'ออนไลน์' : 'ซ่อนสถานะ';
      if (isUserOnline(u)) return 'ออนไลน์';
      const ls = Number(u.lastSeen || 0);
      if (!ls || u.hideSeen) return 'ออฟไลน์';
      const m = Math.floor((Date.now() - ls) / 60000);
      if (m < 1) return 'ใช้งานเมื่อสักครู่';
      if (m < 60) return `ใช้งานเมื่อ ${m} นาทีที่แล้ว`;
      const h = Math.floor(m / 60); if (h < 24) return `ใช้งานเมื่อ ${h} ชั่วโมงที่แล้ว`;
      return `ใช้งานเมื่อ ${Math.floor(h / 24)} วันที่แล้ว`;
    }""")
rep("""      const target = (state.users || []).find(x => x.id === uid);
      if (!target) return;
      target.isOnline = !(target.isOnline !== false);""","""      const target = (state.users || []).find(x => x.id === uid);
      if (!target || target.id !== state.currentUserId) return; // v2.176 สถานะคนอื่นมาจากของจริง แก้เองไม่ได้
      target.isOnline = !(target.isOnline !== false);""")
rep("""${on ? '<span class="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">ออนไลน์</span>' : '<span class="text-[9px] text-slate-500">ออฟไลน์</span>'}""","""${on ? '<span class="text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">ออนไลน์</span>' : `<span class="text-[9px] text-slate-400">${escapeHtml(lastSeenText(u))}</span>`}""")
# --- heartbeat + friends presence fetch (after friends IIFE, before YukoCloud Link)
rep("    // v2.88.1 YukoCloud Link — บัญชีที่ล็อกอินในเครื่องแต่ยังไม่ผูก Cloud","""    // v2.176 YukoCloud Presence — ส่งสัญญาณ "ใช้งานล่าสุด" ทุก 90 วินาทีตอนเปิดแอป + อ่านของเพื่อนทุก 60 วินาที
    (function () {
      const C = window.YukoCloud; if (!C) return;
      const meU = () => (state.users || []).find(x => x.id === state.currentUserId) || null;
      let lastPull = 0;
      async function beat() {
        try {
          if (!(C.ready && C.user && C.db)) return;
          const u = meU(); if (!u || u.cloudUid !== C.user.uid) return;
          await C.db.collection('users').doc(C.user.uid).set({ ls: Date.now(), lsHide: state.myOnline === false }, { merge: true });
        } catch (e) {}
      }
      async function pull() {
        try {
          if (!(C.ready && C.user && C.db)) return;
          const cu = meU(); if (!cu) return;
          const ids = [];
          (cu.friends || []).forEach(fid => { const f = (state.users || []).find(x => x.id === fid); if (f && f.cloudUid && !ids.includes(f.cloudUid)) ids.push(f.cloudUid); });
          const ids2 = ids.slice(0, 80); let changed = false; lastPull = Date.now();
          for (let i = 0; i < ids2.length; i += 10) {
            const chunk = ids2.slice(i, i + 10);
            let snap = null;
            try { snap = await C.db.collection('users').where(firebase.firestore.FieldPath.documentId(), 'in', chunk).get(); } catch (e) { continue; }
            snap.forEach(d => {
              const f = (state.users || []).find(x => x.cloudUid === d.id); if (!f) return;
              const m = d.data() || {}; const ls = Number(m.ls || 0), hide = Boolean(m.lsHide);
              if (f.lastSeen !== ls || f.hideSeen !== hide) { f.lastSeen = ls; f.hideSeen = hide; changed = true; }
            });
          }
          if (changed) { try { saveState(); } catch (e) {} }
          redraw();
        } catch (e) {}
      }
      function redraw() {
        try { if (typeof renderFriendsChatTab === 'function') renderFriendsChatTab(); } catch (e) {}
        try { if (typeof renderStoriesAndNotes === 'function') renderStoriesAndNotes(); } catch (e) {}
      }
      C.presenceBeat = beat; C.presencePull = pull;
      const vis = () => document.visibilityState === 'visible';
      setInterval(() => { if (vis()) beat(); }, 90000);
      setInterval(() => { if (vis()) pull(); else redraw(); }, 60000);
      document.addEventListener('visibilitychange', () => { if (vis()) { beat(); pull(); } else beat(); });
      window.addEventListener('pagehide', () => { beat(); });
      window.addEventListener('online', () => { beat(); pull(); });
      setTimeout(() => { beat(); pull(); }, 4000);
      window.addEventListener('yukocloud:role', () => setTimeout(() => { beat(); pull(); }, 1500));
    })();

    // v2.88.1 YukoCloud Link — บัญชีที่ล็อกอินในเครื่องแต่ยังไม่ผูก Cloud""")
a="    const APP_CHANGELOG = [\n"
s=s.replace(a,a+"      { v: '2.176.0', date: '2026-12-20', pub: ['สถานะออนไลน์เป็นของจริง: เพื่อนที่ไม่ได้ใช้งานจะขึ้น ออฟไลน์ หรือ ใช้งานเมื่อกี่นาที/ชั่วโมง/วันที่แล้ว', 'ใครซ่อนสถานะไว้จะขึ้นออฟไลน์เสมอ', 'แก้ ✔️ และยศในคอมเมนต์ที่ขึ้นซ้ำ (แสดงแบบย่ออันเดียว)'], items: ['users/{uid}.ls/lsHide heartbeat 90 วิ + pull เพื่อน 60 วิ','isUserOnline/lastSeenText','คอมเมนต์ใช้ verifiedBadge compact ในชื่อเดียว'] },\n")
open(p,'w',encoding='utf-8').write(s)
