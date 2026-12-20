import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("'ปุ่มไลฟ์เดิม (VDO.Ninja) ถูกดักไปใช้ระบบใหม่; โค้ดเก่ายังอยู่แต่ไม่ถูกเรียก'] },","'ปุ่มไลฟ์เดิม (VDO.Ninja) ถูกดักไปใช้ระบบใหม่; โค้ดเก่ายังอยู่แต่ไม่ถูกเรียก','คนที่คุณอาจรู้จัก: ไม่แสดงคนที่เป็นเพื่อนแล้ว; ปุ่ม เพิ่มเพื่อน/ติดตาม ตามที่อีกฝ่ายตั้ง (friendAdd everyone|fof → field fa บน users doc); performFriendAction add ตรวจ fof','ติดต่อผู้พัฒนา: ปุ่มหลักส่งในแอป (feedback collection) ไม่ผ่านอีเมล','โลโก้ RealWorld ฟอนต์โค้งมน (ui-rounded + stroke โค้ง)'] },")
rep("pub: ['ไลฟ์สดผ่านระบบของเราเอง","pub: ['โลโก้ RealWorld ตัวอักษรโค้งมนใหม่','ติดต่อผู้พัฒนาส่งในแอปได้โดยตรง ไม่ต้องผ่านอีเมล','คนที่คุณอาจรู้จัก: ไม่ขึ้นคนที่เป็นเพื่อนแล้ว มีปุ่มเพิ่มเพื่อนหรือติดตามตามที่เจ้าตัวตั้งไว้ (ตั้งได้ที่ ความเป็นส่วนตัวของฟีด)','ไลฟ์สดผ่านระบบของเราเอง")
# logo rounded
rep('.rw-logo { font-family: "Avenir Next","Montserrat","Poppins","SF Pro Display","Segoe UI","Roboto","Inter",system-ui,sans-serif !important; font-weight: 900 !important; letter-spacing: -0.035em; color: #fff !important; text-shadow: 0 2px 14px rgba(125,170,255,.45); line-height: 1.05; }','.rw-logo { font-family: ui-rounded,"SF Pro Rounded","Hiragino Maru Gothic ProN","Nunito","Varela Round","Arial Rounded MT Bold","Quicksand","Avenir Next","Segoe UI","Roboto",system-ui,sans-serif !important; font-weight: 900 !important; letter-spacing: -0.02em; color: #fff !important; -webkit-text-stroke: 0.04em #fff; paint-order: stroke fill; stroke-linejoin: round; text-shadow: 0 2px 14px rgba(125,170,255,.5); line-height: 1.05; }')
# cloud field
rep("          nameLower: String(u.displayName || u.username || '').trim().toLowerCase().slice(0, 80), // v2.90.4 ใช้ค้นหาเพื่อน","          fa: u.friendAdd === 'fof' ? 'f' : 'e', // v2.185 ใครเพิ่มเพื่อนได้\n          nameLower: String(u.displayName || u.username || '').trim().toLowerCase().slice(0, 80), // v2.90.4 ใช้ค้นหาเพื่อน")
rep("      function applyRemoteProfile(u, p) {\n        if (!u || !p) return;","      function applyRemoteProfile(u, p) {\n        if (!u || !p) return;\n        if (p.fa && u.id !== state.currentUserId) u.friendAdd = p.fa === 'f' ? 'fof' : 'everyone';")
# privacy modal
rep('''        <label class="flex items-center justify-between gap-3 rounded-xl bg-slate-900/80 border border-slate-800 p-3 cursor-pointer">
          <div>
            <div class="font-bold text-white">ซ่อนยอดผู้ติดตามของฉัน</div>''','''        <div class="rounded-xl bg-slate-900/80 border border-slate-800 p-3 space-y-1.5">
          <div class="font-bold text-white">ใครเพิ่มฉันเป็นเพื่อนได้</div>
          <select id="selFriendAdd" class="w-full rounded-lg bg-slate-800 border border-slate-600 px-2.5 py-2 text-white text-xs"><option value="everyone">🌍 ทุกคน</option><option value="fof">👥 เฉพาะเพื่อนของเพื่อน (คนอื่นกดติดตามได้)</option></select>
        </div>
        <label class="flex items-center justify-between gap-3 rounded-xl bg-slate-900/80 border border-slate-800 p-3 cursor-pointer">
          <div>
            <div class="font-bold text-white">ซ่อนยอดผู้ติดตามของฉัน</div>''')
rep("      if (c2) c2.checked = Boolean(state.privacy.hideFollowCounts);\n","      if (c2) c2.checked = Boolean(state.privacy.hideFollowCounts);\n      { const cuF = (state.users || []).find(x => x.id === state.currentUserId); const sf = document.getElementById('selFriendAdd'); if (sf) sf.value = (cuF && cuF.friendAdd === 'fof') ? 'fof' : 'everyone'; }\n")
rep("      state.privacy.hideFollowCounts = Boolean(document.getElementById('chkHideFollowCounts')?.checked);\n      saveState();","      state.privacy.hideFollowCounts = Boolean(document.getElementById('chkHideFollowCounts')?.checked);\n      { const cuF = (state.users || []).find(x => x.id === state.currentUserId); const sf = document.getElementById('selFriendAdd'); if (cuF && sf) cuF.friendAdd = sf.value === 'fof' ? 'fof' : 'everyone'; }\n      saveState();")
# enforcement
rep("      if (action === 'add') {\n        if (!cu.friends.includes(targetId) && !cu.friendRequestsSent.includes(targetId)) {","      if (action === 'add') {\n        if (target.friendAdd === 'fof' && !(Array.isArray(target.friends) ? target.friends : []).some(f => (cu.friends || []).includes(f))) { showToast('คนนี้รับเพื่อนเฉพาะเพื่อนของเพื่อน — กดติดตามแทนได้ค่ะ', 'info'); return; }\n        if (!cu.friends.includes(targetId) && !cu.friendRequestsSent.includes(targetId)) {")
# PYMK
rep("      let others = (state.users || []).filter(u => (!cu || u.id !== cu.id) && !isLegacyOwnerPlaceholder(u) && !isSameOwnerAccount(cu, u) && !dismissedIds.includes(u.id));\n      const matchMap","      let others = (state.users || []).filter(u => (!cu || u.id !== cu.id) && !isLegacyOwnerPlaceholder(u) && !isSameOwnerAccount(cu, u) && !dismissedIds.includes(u.id) && (qClean || !cu || getFriendStatus(cu, u.id) !== 'friends'));\n      const matchMap")
rep("        let btnHtml = `<button type=\"button\" data-pymk-act=\"add:${u.id}\" class=\"flex-1 py-2 px-3 rounded-lg bg-[#0866FF] hover:bg-[#0956d6] text-white text-xs font-bold transition\">👤+ เพิ่มเพื่อน</button>`;","        const canAddF = !(u.friendAdd === 'fof' && mutualCount === 0);\n        const isFol = (typeof getMyFollowingIds === 'function') && getMyFollowingIds().includes(u.id);\n        let btnHtml = canAddF ? `<button type=\"button\" data-pymk-act=\"add:${u.id}\" class=\"flex-1 py-2 px-3 rounded-lg bg-[#0866FF] hover:bg-[#0956d6] text-white text-xs font-bold transition\">👤+ เพิ่มเพื่อน</button>` : `<button type=\"button\" data-pymk-follow=\"${u.id}\" class=\"flex-1 py-2 px-3 rounded-lg ${isFol ? 'bg-slate-600' : 'bg-violet-500 hover:bg-violet-400'} text-white text-xs font-bold transition\">${isFol ? '✓ ติดตามแล้ว' : '⭐ ติดตาม'}</button>`;")
rep("      box.querySelectorAll('[data-pymk-dm]').forEach(btn => {","      box.querySelectorAll('[data-pymk-follow]').forEach(btn => {\n        btn.addEventListener('click', (e) => { e.stopPropagation(); if (typeof toggleFollowUser === 'function') toggleFollowUser(btn.dataset.pymkFollow); renderPeopleYouMayKnow(); });\n      });\n      box.querySelectorAll('[data-pymk-dm]').forEach(btn => {")
# feedback in-app
rep('<span>บันทึก &amp; ส่งทางอีเมลหาพี่แบงค์</span>','<span>ส่งถึงผู้พัฒนาในแอป (ไม่ต้องใช้อีเมล)</span>')
rep("""      saveFeedbackLocal(cat, sender, msg);
      const subject = `[RealWorld v${APP_VERSION}] ${cat}`;
      window.location.href = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      document.getElementById('fbMessage').value = '';
      showToast('บันทึกไว้แล้ว และกำลังเปิดแอปอีเมลเพื่อส่งให้พี่แบงค์ค่ะ', 'success');""","""      saveFeedbackLocal(cat, sender, msg);
      const C0 = window.YukoCloud; const cu0 = (state.users || []).find(x => x.id === state.currentUserId);
      if (C0 && C0.ready && C0.user && C0.db && cu0 && cu0.cloudUid === C0.user.uid) {
        const ua = navigator.userAgent || ''; const dev = /iPad/.test(ua) ? 'iPad' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : 'อื่นๆ';
        const txt = ((sender ? '[' + sender + '] ' : '') + msg).slice(0, 1500).padEnd(5, ' ');
        C0.db.collection('feedback').add({ uid: C0.user.uid, type: cat.indexOf('ฟีเจอร์') >= 0 ? 'feature' : (cat.indexOf('บั๊ก') >= 0 ? 'bug' : 'other'), text: txt, ver: APP_VERSION, device: dev + ' ' + screen.width + 'x' + screen.height, at: Date.now(), status: 'new', note: '' })
          .then(() => { document.getElementById('fbMessage').value = ''; showToast('ส่งถึงผู้พัฒนาในแอปแล้วค่ะ ขอบคุณมาก 💙', 'success'); })
          .catch(() => showToast('ส่งไม่สำเร็จ ลองใหม่อีกครั้งนะคะ', 'warn'));
      } else {
        showToast('ต้องเข้าสู่ระบบบัญชี Cloud ก่อนถึงจะส่งในแอปได้ค่ะ (บันทึกไว้ในเครื่องแล้ว)', 'warn');
      }""")
rep('ส่งตรงถึงผู้พัฒนา (RealWorld v<span id="fbVerLabel">2.9.0</span>)','ส่งตรงถึงผู้พัฒนาในแอป (RealWorld v<span id="fbVerLabel">2.9.0</span>)')
open(p,'w',encoding='utf-8').write(s)
