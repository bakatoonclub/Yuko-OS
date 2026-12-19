"""v2.108.0 — ยศ (เจ้าของ/แอดมิน/ผู้ดูแล) + ✔️ แสดงข้างชื่อทุกจุดทั้งระบบ — python3 tools/patch_v2_108.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.107.0';", "const APP_VERSION = '2.108.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.108.0', date: '2026-12-20', items: ['ยศติดชื่อ: 👑 เจ้าของ (พี่แบงค์) / 🛡️ แอดมิน / 🔧 ผู้ดูแล และเครื่องหมาย ✔️ บัญชีทางการ แสดงข้างชื่อ \"ทุกจุดทั้งระบบ\" — ฟีด คอมเมนต์ แจ้งเตือน โปรไฟล์ Story แชท รายชื่อสมาชิก คนที่คุณอาจรู้จัก ฯลฯ'] },\n")
# ฟังก์ชันป้ายใหม่: ✔️ + ยศ
rep("""    function verifiedBadge(who) {
      try {
        const u = typeof who === 'string' ? (state.users || []).find(x => x.id === who) : who; if (!u) return '';
        const cu = window.YukoCloud && YukoCloud.user; const uid = u.cloudUid || (u.id === state.currentUserId && cu ? cu.uid : '');
        if (!uid || !window.YUKO_VERIFIED[uid]) return '';
        return ' <span class="yuko-vbadge inline-flex align-middle" title="บัญชีทางการ — ยืนยันตัวตนแล้ว" aria-label="บัญชีทางการ">""", """    window.YUKO_RANKS = window.YUKO_RANKS || {};
    const RANK_UI = { owner: ['👑 เจ้าของ', '#f59e0b', '#1c1203'], admin: ['🛡️ แอดมิน', '#f43f5e', '#fff'], moderator: ['🔧 ผู้ดูแล', '#8b5cf6', '#fff'] };
    function rankPill(uid, compact) {
      let r = window.YUKO_RANKS[uid]; if (!r && window.YUKO_VERIFIED[uid] && window.YUKO_VERIFIED[uid].label === 'เจ้าของระบบ') r = 'owner';
      const d = RANK_UI[r]; if (!d) return '';
      return ` <span class="yuko-rank" title="ยศ: ${d[0].replace(/^\\S+\\s/, '')}" style="display:inline-block;vertical-align:middle;font-size:9px;line-height:1;font-weight:800;padding:2px 6px;border-radius:999px;background:${d[1]};color:${d[2]};letter-spacing:.2px;white-space:nowrap">${compact ? d[0].split(' ')[0] : d[0]}</span>`;
    }
    function verifiedBadge(who, compact) {
      try {
        const u = typeof who === 'string' ? (state.users || []).find(x => x.id === who) : who; if (!u) return '';
        const cu = window.YukoCloud && YukoCloud.user; const uid = u.cloudUid || (u.id === state.currentUserId && cu ? cu.uid : '');
        if (!uid) return '';
        const rank = rankPill(uid, compact);
        if (!window.YUKO_VERIFIED[uid]) return rank;
        return ' <span class="yuko-vbadge inline-flex align-middle" title="บัญชีทางการ — ยืนยันตัวตนแล้ว" aria-label="บัญชีทางการ">""")
rep("""</svg></span>';
      } catch (e) { return ''; }
    }
    function verifiedBadgeUid(uid) { return (uid && window.YUKO_VERIFIED[uid]) ? verifiedBadge({ cloudUid: uid }) : ''; }""", """</svg></span>' + rank;
      } catch (e) { return ''; }
    }
    function verifiedBadgeUid(uid) { return uid ? verifiedBadge({ cloudUid: uid }) : ''; }
    // ติดป้ายให้ "ทุกชื่อที่กดดูโปรไฟล์ได้" อัตโนมัติ (ฟีด คอมเมนต์ แจ้งเตือน รายชื่อ ฯลฯ)
    (function initNameDecorator() {
      let t = 0;
      function run() {
        t = 0;
        document.querySelectorAll('[data-view-member]:not([data-vb])').forEach(el => {
          if (el.tagName === 'IMG' || el.tagName === 'BUTTON' || el.querySelector('img,svg,input,button')) { el.setAttribute('data-vb', '0'); return; }
          const txt = (el.textContent || '').trim(); if (!txt || txt.length > 60) { el.setAttribute('data-vb', '0'); return; }
          el.setAttribute('data-vb', '1');
          if (el.querySelector('.yuko-vbadge,.yuko-rank')) return;
          const b = verifiedBadge(el.getAttribute('data-view-member'), true); if (b) el.insertAdjacentHTML('beforeend', b);
        });
      }
      const sched = () => { if (!t) t = setTimeout(run, 180); };
      window.addEventListener('yukocloud:verified', () => { document.querySelectorAll('[data-vb]').forEach(e => e.removeAttribute('data-vb')); document.querySelectorAll('.yuko-vbadge,.yuko-rank').forEach(e => { if (e.closest('[data-view-member]')) e.remove(); }); sched(); });
      try { new MutationObserver(sched).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
      setTimeout(run, 500);
    })();""")
# ซิงก์ยศ: roles ของทีมงาน
rep("""          try { renderFeedPosts(); } catch (e) {} try { if (typeof renderRoster""", """          try { window.dispatchEvent(new Event('yukocloud:verified')); } catch (e) {}
          try { renderFeedPosts(); } catch (e) {} try { if (typeof renderRoster""")
rep("""      window.addEventListener('yukocloud:role', () => { try { const uid = myUid(); if (uid && C.myRole === 'owner'""", """      let rankUnsub = null; // v2.108.0 ยศของทีมงาน (เจ้าของ/แอดมิน/ผู้ดูแล) — อ่านเฉพาะบทบาทพิเศษ
      window.addEventListener('yukocloud:linked', () => {
        if (rankUnsub || !C.db) return;
        rankUnsub = C.db.collection('roles').where('role', 'in', ['owner', 'admin', 'moderator']).onSnapshot(sn => {
          const m = {}; sn.forEach(d => { const r = (d.data() || {}).role; if (r) m[d.id] = r; }); window.YUKO_RANKS = m;
          try { window.dispatchEvent(new Event('yukocloud:verified')); } catch (e) {} try { renderFeedPosts(); } catch (e) {}
        }, () => {});
      });
      window.addEventListener('yukocloud:role', () => { try { const uid = myUid(); if (uid && C.myRole === 'owner'""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
