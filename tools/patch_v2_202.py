p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# ---- 1) chat list: default all, sort unread>online>latest
rep("    let fcFilterMode = 'online';","    let fcFilterMode = 'all';")
rep("      const shown = fcFilterMode === 'online' ? onlineUsers : candidates;","""      const lastTsOf = (u) => { const m = (cu && state.directChats && state.directChats[dmRoomKey(cu.id, u.id)]) || []; const l = m[m.length - 1]; return l ? Number(l.ts || l.t || l.time || 0) : 0; };
      const shown = (fcFilterMode === 'online' ? onlineUsers : candidates.slice()).sort((a, b) => ((Number((state.dmUnread || {})[b.id]) || 0) > 0) - ((Number((state.dmUnread || {})[a.id]) || 0) > 0) || (isUserOnline(b) - isUserOnline(a)) || (lastTsOf(b) - lastTsOf(a)) || String(a.displayName || '').localeCompare(String(b.displayName || '')));""")
# ---- 2) test account
rep("    function verifiedBadge(who, compact) {","""    window.rwIsTestName = (n) => /nakano\\s*tester/i.test(String(n || ''));
    function verifiedBadge(who, compact) {
      try { const u0 = typeof who === 'string' ? (state.users || []).find(x => x.id === who) : who; const tp = (u0 && window.rwIsTestName(u0.displayName)) ? ' <span class="inline-flex align-middle px-1.5 py-px rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[9px] font-bold" title="บัญชีสำหรับทดสอบระบบเท่านั้น">🧪 TEST</span>' : ''; return verifiedBadge0(who, compact) + tp; } catch (e) { return ''; }
    }
    function verifiedBadge0(who, compact) {""")
rep("      function canSetRole(targetRole, newRole, targetUid) {\n        if (targetUid === myUid()) return false;","      function canSetRole(targetRole, newRole, targetUid) {\n        if (targetUid === myUid()) return false;\n        if (roster.some(x => x.uid === targetUid && window.rwIsTestName(x.displayName))) return false; // บัญชีทดสอบ: ห้ามทุกคนดำเนินการ")
rep("      const canEditPerms = (targetRole, targetUid) => targetUid !== myUid() && targetRole !== 'owner'","      const canEditPerms = (targetRole, targetUid) => !roster.some(x => x.uid === targetUid && window.rwIsTestName(x.displayName)) && targetUid !== myUid() && targetRole !== 'owner'")
rep("const verifyBtn = (C.myRole === 'owner' && r.uid !== mine) ?","const verifyBtn = (C.myRole === 'owner' && r.uid !== mine && !window.rwIsTestName(r.displayName)) ?")
rep("const renameBtn = (r.uid !== mine && r.role !== 'owner' &&","const renameBtn = (!window.rwIsTestName(r.displayName) && r.uid !== mine && r.role !== 'owner' &&")
rep("const tags = (lookalike ?","const tags = (window.rwIsTestName(r.displayName) ? '<span class=\"inline-block mt-1 mr-1 px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 text-[10px]\">🧪 บัญชีทดสอบ — ห้ามดำเนินการกับบัญชีนี้</span>' : '') + (lookalike ?")
rep("${isAdmin && u.id !== 'u_bank' && !u.isSuperAdmin && String(u.email || '').toLowerCase() !== OWNER_EMAIL ? `<button data-suspend-user","${isAdmin && u.id !== 'u_bank' && !u.isSuperAdmin && !window.rwIsTestName(u.displayName) && String(u.email || '').toLowerCase() !== OWNER_EMAIL ? `<button data-suspend-user")
rep("${isAdmin && u.id !== 'u_bank' && !u.isSuperAdmin && String(u.email || '').toLowerCase() !== OWNER_EMAIL ? `<button data-del-user","${isAdmin && u.id !== 'u_bank' && !u.isSuperAdmin && !window.rwIsTestName(u.displayName) && String(u.email || '').toLowerCase() !== OWNER_EMAIL ? `<button data-del-user")
rep("          const target = state.users.find(x => x.id === btn.dataset.suspendUser);\n          if (!target) return;","          const target = state.users.find(x => x.id === btn.dataset.suspendUser);\n          if (!target) return;\n          if (window.rwIsTestName(target.displayName)) { showToast('บัญชีทดสอบ ห้ามดำเนินการค่ะ', 'warn'); return; }")
rep("          const target = state.users.find(x => x.id === btn.dataset.delUser);\n          if (!target) return;","          const target = state.users.find(x => x.id === btn.dataset.delUser);\n          if (!target) return;\n          if (window.rwIsTestName(target.displayName)) { showToast('บัญชีทดสอบ ห้ามดำเนินการค่ะ', 'warn'); return; }")
# ---- 3) update guard
rep("      if (Date.now() - (window.__yukoLastKey || 0) < 10000) items.push('กำลังพิมพ์อยู่');\n      } catch (e) {}\n      return items;","""      if (Date.now() - (window.__yukoLastKey || 0) < 10000) items.push('กำลังพิมพ์อยู่');
      } catch (e) {}
      // v2.202 สตอรี่/กล้อง/แชต/ช่องพิมพ์ใด ๆ ที่เปิดอยู่และมีข้อความค้าง = ห้ามรีโหลดทับ
      try {
        const se = document.getElementById('storyEditorModal'); if (se && !se.classList.contains('hidden')) items.push('กำลังทำสตอรี่/ถ่ายคลิป');
        const dm = (document.getElementById('dmChatInput')?.value || '').trim(); if (dm) items.push('ข้อความแชตส่วนตัวที่พิมพ์ค้าง');
        const lv = document.getElementById('rwLiveVid'); if (lv && lv.srcObject && lv.offsetParent) items.push('กำลังไลฟ์/เปิดกล้อง');
        if (Array.from(document.querySelectorAll('textarea,input[type=text]')).some(el => el.offsetParent && String(el.value || '').trim() && !/search|q$|filter/i.test(el.id || '') && !el.closest('#authScreen'))) items.push('มีข้อความที่ยังพิมพ์ไม่เสร็จ');
        if (document.querySelector('video[src^="blob:"],img[src^="blob:"]') && document.querySelector('[id*="Preview"]:not(.hidden)')) items.push('มีรูป/คลิปที่ยังไม่ได้ส่ง');
      } catch (e) {}
      return items;""")
rep("    async function reloadLatestVersion() {","""    async function reloadLatestVersion(ev) {
      // v2.202 กดอัปเดตเอง แต่ยังมีงานค้าง → ถามก่อน ไม่รีโหลดทับเงียบ ๆ
      try { if (ev && ev.type === 'click') { const w = getActiveWorkItems().filter(x => x !== 'กำลังพิมพ์อยู่'); if (w.length && !window.confirm('ยังมีงานที่ไม่เสร็จ:\\n• ' + w.join('\\n• ') + '\\n\\nอัปเดตตอนนี้อาจทำให้ข้อความ/คลิปที่ค้างอยู่หาย\\nกด "ตกลง" เพื่ออัปเดตเลย หรือ "ยกเลิก" เพื่อทำต่อให้เสร็จก่อน')) return; } } catch (e) {}""")
rep("const APP_VERSION = '2.201.0';","const APP_VERSION = '2.202.0';")
rep("      { v: '2.201.0',","      { v: '2.202.0', date: '2026-12-20', how: ['แชตกับเพื่อน: เริ่มแชตได้ทันที โชว์เพื่อนทุกคน เรียง ยังไม่อ่าน › ออนไลน์ › แชตล่าสุด', 'กดอัปเดตเอง ถ้ามีข้อความ/สตอรี่/คลิปค้างอยู่ ระบบจะเตือนก่อน'], pub: ['รายการแชตเรียงเพื่อนที่ออนไลน์และแชตล่าสุดขึ้นบนสุด', 'อัปเดตเวอร์ชันอย่างปลอดภัยขึ้น ไม่รีโหลดทับตอนกำลังพิมพ์แคปชัน ทำสตอรี่ หรือถ่ายคลิป', 'บัญชีทดสอบ (Nakano TESTER) มีป้าย 🧪 TEST และปิดปุ่มจัดการสำหรับแอดมิน/เจ้าของ'], items: ['rwIsTestName guard (roster/users tab), getActiveWorkItems +story/dm/live/inputs, reloadLatestVersion confirm'] },\n      { v: '2.201.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.201.0**","**v2.202.0**",1).rstrip('\n')+"\n- v2.202: แชตเพื่อนเรียงตามออนไลน์/ล่าสุด, บัญชี Nakano TESTER ป้องกัน (ฝั่งแอปเท่านั้น ยังไม่มีใน Rules), อัปเดตไม่ทับงานค้าง\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
