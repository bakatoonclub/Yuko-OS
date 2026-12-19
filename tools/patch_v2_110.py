"""v2.110.0 — Admin Panel: ระงับกี่วัน / แบน / ปลดโทษ + เหตุผล + บันทึก + บังคับที่ Rules — python3 tools/patch_v2_110.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.109.0';", "const APP_VERSION = '2.110.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.110.0', date: '2026-12-20', items: ['แผงแอดมิน: ปุ่ม ⚖️ ลงโทษ — ระงับ 1/3/7/14/30 วัน หรือไม่กำหนด, แบนถาวร, ปลดโทษ พร้อมเหตุผล (ผู้ถูกลงโทษเห็นเหตุผลและวันครบกำหนด) และบันทึกใน Log', 'การระงับหมดอายุอัตโนมัติเมื่อครบวัน • บัญชีที่ถูกแบนจะถูกล็อกหน้าจอและโพสต์/ข้อความหายจากเครื่องคนอื่น', 'บังคับที่ Firestore Rules จริง: คนถูกระงับ/แบนเขียนโพสต์ แชท กลุ่ม เพจ Story ข้อเสนอไม่ได้ แม้ปลอมแอป', 'ต้องอัปเดต Firestore Rules'] },\n")
rep("suspended: '⛔ ถูกระงับ' };", "suspended: '⛔ ถูกระงับ', banned: '🚫 ถูกแบน' };")
rep("const BLOCKED_WHEN_SUSPENDED = [", "const BLOCKED_WHEN_SUSPENDED = [")
rep("        if (role === 'suspended') { BLOCKED_WHEN_SUSPENDED.forEach(k => { base[k] = false; }); }", "        if (role === 'suspended' || role === 'banned') { BLOCKED_WHEN_SUSPENDED.forEach(k => { base[k] = false; }); }")
rep("        if (role === 'suspended') BLOCKED_WHEN_SUSPENDED.forEach(k => { perms[k] = false; });", "        if (role === 'suspended' || role === 'banned') BLOCKED_WHEN_SUSPENDED.forEach(k => { perms[k] = false; });")
# canSetRole
rep("""        if (C.myRole === 'admin') return ['moderator', 'member', 'suspended'].includes(targetRole) && ['moderator', 'member', 'suspended'].includes(newRole);""", """        if (C.myRole === 'admin') return ['moderator', 'member', 'suspended', 'banned'].includes(targetRole) && ['moderator', 'member', 'suspended', 'banned'].includes(newRole);""")
# applyMyRole: หมดอายุ + แบน
rep("      function applyMyRole(data) {", """      function applyMyRole(data) {
        if (data && data.role === 'suspended' && Number(data.suspendedUntil || 0) > 0) { // ระงับแบบมีกำหนด: หมดอายุแล้ว = กลับเป็นสมาชิก
          const left = Number(data.suspendedUntil) - Date.now();
          if (left <= 0) data = null; else { clearTimeout(C.__susTimer); C.__susTimer = setTimeout(() => applyMyRole(C.__lastRoleData || null), Math.min(left + 1500, 2147000000)); }
        }
        C.__lastRoleData = data;
        C.__modInfo = data && ['suspended', 'banned'].includes(data.role) ? { role: data.role, until: Number(data.suspendedUntil || 0), reason: String(data.reason || '') } : null;""")
rep("""          if (role === 'suspended') showToast('บัญชีของคุณถูกระงับชั่วคราว""", """          if (role === 'suspended' && C.__modInfo) showToast('บัญชีของคุณถูกระงับ' + (C.__modInfo.until ? ' ถึง ' + new Date(C.__modInfo.until).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }) : ' (ไม่กำหนด)') + (C.__modInfo.reason ? ' — เหตุผล: ' + C.__modInfo.reason : '') + ' • โพสต์ แชท ไลฟ์ไม่ได้', 'warn');
          else if (role === 'suspended') showToast('บัญชีของคุณถูกระงับชั่วคราว""")
rep("""        lastRole = role;
        updateAdminButtons();""", """        lastRole = role;
        showBanLock(role === 'banned' ? C.__modInfo : null);
        updateAdminButtons();""")
rep("      function applyMyRole(data) {\n        if (data && data.role === 'suspended'", """      function showBanLock(info) { // บัญชีถูกแบน: ล็อกหน้าจอ + ปุ่มออกจากระบบ
        let el = document.getElementById('banLock');
        if (!info) { if (el) el.remove(); return; }
        if (!el) { el = document.createElement('div'); el.id = 'banLock'; el.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#020617;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center'; document.body.appendChild(el); }
        el.innerHTML = `<div style="max-width:420px;color:#e2e8f0"><div style="font-size:56px">🚫</div><div style="font-size:20px;font-weight:800;margin:8px 0">บัญชีของคุณถูกแบน</div><div style="font-size:14px;color:#94a3b8">${info.reason ? 'เหตุผล: ' + escapeHtml(info.reason) : 'ฝ่าฝืนข้อกำหนดการใช้งาน'}</div><div style="font-size:12px;color:#64748b;margin:10px 0 18px">หากเห็นว่าเป็นความเข้าใจผิด โปรดติดต่อทีมงาน</div><button id="banLockOut" style="padding:10px 20px;border-radius:12px;background:#334155;color:#fff;font-weight:700">ออกจากระบบ</button></div>`;
        el.querySelector('#banLockOut').onclick = () => { try { C.signOut(); } catch (e) {} };
      }
      function applyMyRole(data) {
        if (data && data.role === 'suspended'""")
# roster ฟิลด์
rep("mustRenameAt: Number(r.mustRenameAt || 0), renamedAt: Number(p.renamedAt || 0) });", "mustRenameAt: Number(r.mustRenameAt || 0), renamedAt: Number(p.renamedAt || 0), suspendedUntil: Number(r.suspendedUntil || 0), modReason: String(r.reason || '') });")
# ปุ่มลงโทษ + สถานะในการ์ด
rep("""          const isVer = Boolean((window.YUKO_VERIFIED || {})[r.uid]);""", """          const susActive = r.role === 'suspended' && (!r.suspendedUntil || r.suspendedUntil > Date.now());
          const modLine = (r.role === 'banned' || r.role === 'suspended') ? `<div class="mt-2 rounded-lg ${r.role === 'banned' ? 'bg-rose-500/15 border-rose-500/40' : 'bg-amber-500/15 border-amber-500/40'} border px-2.5 py-1.5 text-[11px] text-slate-200">${r.role === 'banned' ? '🚫 ถูกแบนถาวร' : (r.suspendedUntil ? (susActive ? '⛔ ระงับถึง ' + admFmt(r.suspendedUntil) : '⌛ ระงับหมดอายุแล้วเมื่อ ' + admFmt(r.suspendedUntil)) : '⛔ ระงับ (ไม่กำหนดวัน)')}${r.modReason ? '<br>เหตุผล: ' + escapeHtml(r.modReason) : ''}</div>` : '';
          const modBtn = (r.uid !== mine && r.role !== 'owner' && (canSetRole(r.role, 'suspended', r.uid) || canSetRole(r.role, 'banned', r.uid) || canSetRole(r.role, 'member', r.uid))) ? `<button type="button" data-adm-mod="${escapeHtml(r.uid)}" class="mt-2 w-full h-9 rounded-lg bg-rose-500/15 border border-rose-400/40 text-rose-200 text-[12px] font-semibold">⚖️ ลงโทษ / ระงับ / แบน / ปลดโทษ</button>` : '';
          const isVer = Boolean((window.YUKO_VERIFIED || {})[r.uid]);""")
rep("${permBox}${verifyBtn}${renameBtn}</div>`;", "${modLine}${permBox}${verifyBtn}${modBtn}${renameBtn}</div>`;")
# dropdown เลือก suspended/banned → เปิดหน้าลงโทษ
rep("""          if (!window.confirm(`ตั้ง ${r.displayName} เป็น ${ROLES[t.value]} ใช่ไหมคะ?`)) { t.value = r.role; return; }""", """          if (['suspended', 'banned'].includes(t.value)) { const keep = r.role; t.value = keep; openModDlg(r); return; }
          if (!window.confirm(`ตั้ง ${r.displayName} เป็น ${ROLES[t.value]} ใช่ไหมคะ?`)) { t.value = r.role; return; }""")
rep("""        const vb = ev.target && ev.target.closest ? ev.target.closest('[data-adm-verify]') : null;""", """        const mb = ev.target && ev.target.closest ? ev.target.closest('[data-adm-mod]') : null;
        if (mb) { const rm = roster.find(x => x.uid === mb.dataset.admMod); if (rm) openModDlg(rm); return; }
        const vb = ev.target && ev.target.closest ? ev.target.closest('[data-adm-verify]') : null;""")
# ฟังก์ชัน dialog + บันทึก
rep("      async function saveRole(uid, role, perms) {", """      // v2.110.0 หน้าลงโทษ
      function openModDlg(r) {
        let dlg = document.getElementById('modDlg'); if (dlg) dlg.remove();
        const canSus = canSetRole(r.role, 'suspended', r.uid), canBan = canSetRole(r.role, 'banned', r.uid), canClear = (r.role === 'suspended' || r.role === 'banned') && canSetRole(r.role, 'member', r.uid);
        const opts = [];
        if (canSus) [[1, 'ระงับ 1 วัน'], [3, 'ระงับ 3 วัน'], [7, 'ระงับ 7 วัน'], [14, 'ระงับ 14 วัน'], [30, 'ระงับ 30 วัน'], [-1, 'ระงับ ไม่กำหนดวัน']].forEach(([d, l]) => opts.push([String(d), '⛔ ' + l]));
        if (canBan) opts.push(['ban', '🚫 แบนถาวร']);
        if (canClear) opts.push(['clear', '✅ ปลดโทษ (กลับเป็นสมาชิก)']);
        if (!opts.length) { showToast('คุณไม่มีสิทธิ์ลงโทษบัญชีนี้ค่ะ', 'warn'); return; }
        dlg = document.createElement('div'); dlg.id = 'modDlg'; dlg.style.cssText = 'position:fixed;inset:0;z-index:9300;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:16px';
        dlg.innerHTML = `<div class="w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-700 p-4 space-y-3"><div class="text-white font-bold text-sm">⚖️ ลงโทษ: ${escapeHtml(r.displayName)} <span class="text-slate-400 font-normal">@${escapeHtml(r.username)}</span></div>
          <select id="modAct" class="w-full rounded-xl bg-slate-800 border border-slate-600 px-3 py-2 text-white text-sm">${opts.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>
          <input id="modReason" maxlength="200" placeholder="เหตุผล (ผู้ถูกลงโทษจะเห็น)" class="w-full rounded-xl bg-slate-800 border border-slate-600 px-3 py-2 text-white text-sm outline-none">
          <div class="text-[11px] text-slate-400">การลงโทษถูกบังคับที่ระบบหลังบ้านจริง และบันทึกชื่อผู้ลงโทษใน Log</div>
          <div class="flex gap-2"><button id="modCancel" class="flex-1 py-2 rounded-xl bg-slate-800 text-slate-200 text-sm">ยกเลิก</button><button id="modOk" class="flex-1 py-2 rounded-xl bg-rose-500 text-white text-sm font-bold">ยืนยัน</button></div></div>`;
        document.body.appendChild(dlg);
        dlg.querySelector('#modCancel').onclick = () => dlg.remove();
        dlg.querySelector('#modOk').onclick = async () => {
          const act = dlg.querySelector('#modAct').value; const reason = dlg.querySelector('#modReason').value.trim().slice(0, 200);
          if (act !== 'clear' && !reason) { showToast('กรุณาใส่เหตุผลด้วยค่ะ', 'warn'); return; }
          dlg.remove();
          if (act === 'clear') return saveModeration(r.uid, 'member', 0, reason || 'ปลดโทษ');
          if (act === 'ban') { if (!window.confirm(`แบน ${r.displayName} ถาวร ใช่ไหมคะ?`)) return; return saveModeration(r.uid, 'banned', 0, reason); }
          const d = Number(act); saveModeration(r.uid, 'suspended', d > 0 ? Date.now() + d * 86400000 : 0, reason);
        };
      }
      async function saveModeration(uid, role, until, reason) {
        const r = roster.find(x => x.uid === uid); if (!r) return;
        const doc = { role, username: r.username, displayName: r.displayName, updatedBy: myUid(), updatedAt: Date.now() };
        if (role === 'suspended' || role === 'banned') { doc.suspendedUntil = until || 0; doc.reason = reason || ''; doc.punishedAt = Date.now(); }
        try {
          await C.db.collection('roles').doc(uid).set(doc);
          const by = me(); const what = role === 'banned' ? 'แบนถาวร' : role === 'suspended' ? (until ? 'ระงับถึง ' + new Date(until).toLocaleString('th-TH') : 'ระงับไม่กำหนดวัน') : 'ปลดโทษ';
          await C.db.collection('adminLog').add({ by: myUid(), byName: (by && by.displayName) || '', target: uid, targetName: r.displayName, role, action: 'moderate', detail: what + (reason ? ' — ' + reason : ''), perms: null, ts: Date.now() }).catch(() => {});
          r.role = role; r.suspendedUntil = doc.suspendedUntil || 0; r.modReason = doc.reason || ''; r.perms = { ...defaultCloudPerms(role) };
          showToast(`${what}: ${r.displayName}`, 'success');
        } catch (e) { showToast('ทำรายการไม่สำเร็จ: ไม่มีสิทธิ์ หรือเน็ตหลุดค่ะ', 'warn'); }
        renderRoster(); loadAdminLog();
      }
      async function saveRole(uid, role, perms) {""")
rep("rows.push(x.action === 'rename'\n", "rows.push(x.action === 'moderate'\n            ? `<div>${new Date(x.ts).toLocaleString('th-TH')} • <b class=\"text-slate-200\">${escapeHtml(x.byName || '')}</b> ⚖️ <b class=\"text-slate-200\">${escapeHtml(x.targetName || '')}</b>: ${escapeHtml(x.detail || '')}</div>`\n            : x.action === 'rename'\n")
# ซ่อนเนื้อหาผู้ถูกแบนจากเครื่องคนอื่น
rep("""      let rankUnsub = null;""", """      let banUnsub = null; // v2.110.0 บัญชีที่ถูกแบน: ซ่อนโพสต์/Story ออกจากเครื่องเรา
      window.addEventListener('yukocloud:linked', () => {
        if (banUnsub || !C.db) return;
        banUnsub = C.db.collection('roles').where('role', '==', 'banned').onSnapshot(sn => {
          const b = {}; sn.forEach(d => { b[d.id] = true; }); window.YUKO_BANNED = b;
          const ids = new Set((state.users || []).filter(u => u.cloudUid && b[u.cloudUid] && u.cloudUid !== myUid()).map(u => u.id));
          if (ids.size) { const n0 = (state.feedPosts || []).length + (state.stories || []).length; state.feedPosts = (state.feedPosts || []).filter(p => !ids.has(p.authorId)); state.stories = (state.stories || []).filter(x => !ids.has(x.authorId)); if (n0 !== state.feedPosts.length + state.stories.length) { try { saveState(); renderFeedPosts(); renderStoriesAndNotes(); } catch (e) {} } }
        }, () => {});
      });
      let rankUnsub = null;""")
rep("        const m = d.data() || {}; const uid = myUid(); const cu = me();\n        if (!uid || !cu || !m.authorUid || m.authorUid === uid) return false;", "        const m = d.data() || {}; const uid = myUid(); const cu = me();\n        if (!uid || !cu || !m.authorUid || m.authorUid === uid) return false;\n        if (window.YUKO_BANNED && window.YUKO_BANNED[m.authorUid]) return false;")
open(path, 'w', encoding='utf-8').write(s); print('ok')
