"""v2.107.0 — เครื่องหมายบัญชีทางการ ✔️ (เจ้าของระบบมอบให้ใครก็ได้ / กันแอบอ้างชื่อ) — python3 tools/patch_v2_107.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.106.0';", "const APP_VERSION = '2.107.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.107.0', date: '2026-12-20', items: ['เครื่องหมายบัญชีทางการ ✔️ (ยืนยันตัวตนจริง): พี่แบงค์ (เจ้าของระบบ) ได้อัตโนมัติ และมอบ/ถอนให้ใครก็ได้จากแผงจัดการผู้ใช้ — แสดงข้างชื่อในฟีด โปรไฟล์ Story แชท และแผงแอดมิน', 'กันแอบอ้าง: ชื่อของบัญชีทางการถูกสงวน คนอื่นตั้งชื่อเดียวกันไม่ได้ และแผงแอดมินเตือนชื่อที่เหมือน', 'ต้องอัปเดต Firestore Rules (ส่วน verified)'] },\n")
rep("    // v2.106.0 กรอง src ที่มาจากผู้ใช้อื่น", """    // v2.107.0 บัญชีทางการ ✔️ (ข้อมูลจากคอลเลกชัน verified ที่เจ้าของระบบเท่านั้นเขียนได้)
    window.YUKO_VERIFIED = window.YUKO_VERIFIED || {};
    function verifiedBadge(who) {
      try {
        const u = typeof who === 'string' ? (state.users || []).find(x => x.id === who) : who; if (!u) return '';
        const cu = window.YukoCloud && YukoCloud.user; const uid = u.cloudUid || (u.id === state.currentUserId && cu ? cu.uid : '');
        if (!uid || !window.YUKO_VERIFIED[uid]) return '';
        return ' <span class="yuko-vbadge inline-flex align-middle" title="บัญชีทางการ — ยืนยันตัวตนแล้ว" aria-label="บัญชีทางการ"><svg viewBox="0 0 24 24" width="15" height="15"><path fill="#1d9bf0" d="M12 1.5l2.6 1.8 3.1-.2 1.2 2.9 2.7 1.6-.5 3.1 1.5 2.7-1.9 2.5.1 3.1-3 1-1.8 2.6-3-1L9 23.5l-1.8-2.6-3-1 .1-3.1L2.4 14.3l1.5-2.7-.5-3.1L6.1 6.9l1.2-2.9 3.1.2z"/><path d="M8 12.3l2.7 2.7 5.3-5.6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
      } catch (e) { return ''; }
    }
    function verifiedBadgeUid(uid) { return (uid && window.YUKO_VERIFIED[uid]) ? verifiedBadge({ cloudUid: uid }) : ''; }
    function setNameWithBadge(id, name, who) { const el = document.getElementById(id); if (el) el.innerHTML = escapeHtml(name || '') + verifiedBadge(who); }
    // v2.106.0 กรอง src ที่มาจากผู้ใช้อื่น""")
# แสดงผล
rep("""class="font-bold text-xs sm:text-sm text-white truncate cursor-pointer hover:text-sky-300 transition">${escapeHtml(p.authorName || 'ผู้มาเยือน')}</span>""", """class="font-bold text-xs sm:text-sm text-white truncate cursor-pointer hover:text-sky-300 transition">${escapeHtml(p.authorName || 'ผู้มาเยือน')}${verifiedBadge(p.authorId)}</span>""")
rep("document.getElementById('mpDisplayName').textContent = target.displayName || target.username;", "setNameWithBadge('mpDisplayName', target.displayName || target.username, target);")
rep("document.getElementById('svAuthorName').textContent = (u && u.displayName) || s.authorName || 'เพื่อน';", "setNameWithBadge('svAuthorName', (u && u.displayName) || s.authorName || 'เพื่อน', u || s.authorId);")
rep("document.getElementById('dmPeerName').textContent = peer.displayName || peer.username;", "setNameWithBadge('dmPeerName', peer.displayName || peer.username, peer);")
rep("""<b data-view-member="${p.authorUid}" class="text-white">${escapeHtml(p.authorName || nameOf(p.authorUid))}</b>""", """<b data-view-member="${p.authorUid}" class="text-white">${escapeHtml(p.authorName || nameOf(p.authorUid))}${verifiedBadgeUid(p.authorUid)}</b>""")
rep("""<div class="text-sm font-semibold text-white truncate">${escapeHtml(r.displayName)}</div>""", """<div class="text-sm font-semibold text-white truncate">${escapeHtml(r.displayName)}${verifiedBadgeUid(r.uid)}</div>""")
# กันแอบอ้าง
rep("""        return RESERVED_NAME_PARTS.some(w => dn.includes(w)) || RESERVED_USERNAMES.includes(un) || /^nakano/.test(un);""", """        const vs = Object.entries(window.YUKO_VERIFIED || {}).filter(([k]) => k !== myUid()).map(([, v]) => String((v && v.name) || '').toLowerCase().replace(/\\s+/g, ' ').trim()).filter(Boolean);
        return RESERVED_NAME_PARTS.some(w => dn.includes(w)) || RESERVED_USERNAMES.includes(un) || /^nakano/.test(un) || vs.some(n => dn === n || (n.length >= 4 && dn.replace(/[\\s._-]/g, '') === n.replace(/[\\s._-]/g, '')));""")
rep("""const lookalike = r.role !== 'owner' && C.isReservedName(r.displayName, r.username);""", """const lookalike = r.role !== 'owner' && !(window.YUKO_VERIFIED || {})[r.uid] && C.isReservedName(r.displayName, r.username);""")
# ซิงก์ + ปุ่มมอบ
rep("""      window.addEventListener('yukocloud:linked', () => { C.startRoleSync(); });
""", """      window.addEventListener('yukocloud:linked', () => { C.startRoleSync(); });
      let verUnsub = null; // v2.107.0 โหลดรายชื่อบัญชีทางการ
      window.addEventListener('yukocloud:linked', () => {
        if (verUnsub || !C.db) return;
        verUnsub = C.db.collection('verified').onSnapshot(sn => {
          const m = {}; sn.forEach(d => { m[d.id] = d.data() || {}; }); window.YUKO_VERIFIED = m; C.verified = m;
          const uid = myUid(); if (uid && C.myRole === 'owner' && !m[uid]) { const u = me(); C.db.collection('verified').doc(uid).set({ by: uid, at: Date.now(), label: 'เจ้าของระบบ', name: String((u && (u.displayName || u.username)) || '') }).catch(() => {}); }
          try { renderFeedPosts(); } catch (e) {} try { if (typeof renderRoster === 'function' && !document.getElementById('cloudAdminModal').classList.contains('hidden')) renderRoster(); } catch (e) {}
        }, () => {});
      });
      window.addEventListener('yukocloud:role', () => { try { const uid = myUid(); if (uid && C.myRole === 'owner' && C.verified && !C.verified[uid]) { const u = me(); C.db.collection('verified').doc(uid).set({ by: uid, at: Date.now(), label: 'เจ้าของระบบ', name: String((u && (u.displayName || u.username)) || '') }).catch(() => {}); } } catch (e) {} });
""")
rep("${permBox}${renameBtn}</div>`;", "${permBox}${verifyBtn}${renameBtn}</div>`;")
rep("          const lookalike = r.role !== 'owner'", """          const isVer = Boolean((window.YUKO_VERIFIED || {})[r.uid]);
          const verifyBtn = (C.myRole === 'owner' && r.uid !== mine) ? `<button type="button" data-adm-verify="${escapeHtml(r.uid)}" class="mt-2 w-full h-9 rounded-lg ${isVer ? 'bg-slate-900 border border-slate-600 text-slate-300' : 'bg-sky-500/20 border border-sky-400/50 text-sky-200'} text-[12px] font-semibold">${isVer ? '✖️ ถอนเครื่องหมายบัญชีทางการ' : '✔️ ให้เครื่องหมายบัญชีทางการ (ยืนยันตัวตนจริง)'}</button>` : '';
          const lookalike = r.role !== 'owner'""")
rep("""        const rb = ev.target && ev.target.closest ? ev.target.closest('[data-adm-permreset]') : null;""", """        const vb = ev.target && ev.target.closest ? ev.target.closest('[data-adm-verify]') : null;
        if (vb && C.myRole === 'owner') {
          const r1 = roster.find(x => x.uid === vb.dataset.admVerify); if (!r1) return; const on = Boolean((window.YUKO_VERIFIED || {})[r1.uid]);
          if (!window.confirm(on ? `ถอนเครื่องหมายบัญชีทางการของ ${r1.displayName} ใช่ไหมคะ?` : `ให้เครื่องหมายบัญชีทางการแก่ ${r1.displayName} (@${r1.username}) — ยืนยันว่าเป็นตัวจริงใช่ไหมคะ?`)) return;
          try { if (on) await C.db.collection('verified').doc(r1.uid).delete(); else await C.db.collection('verified').doc(r1.uid).set({ by: myUid(), at: Date.now(), label: 'บัญชีทางการ', name: String(r1.displayName || '') }); showToast(on ? 'ถอนเครื่องหมายแล้วค่ะ' : 'ให้เครื่องหมายบัญชีทางการแล้วค่ะ ✔️', 'success'); } catch (e) { showToast('ทำรายการไม่สำเร็จ (ต้องเป็นเจ้าของระบบ)', 'warn'); }
          return;
        }
        const rb = ev.target && ev.target.closest ? ev.target.closest('[data-adm-permreset]') : null;""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
