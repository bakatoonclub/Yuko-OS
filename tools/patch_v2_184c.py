import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("'renderChangelogModal: แยกหมวด","'แก้ปุ่ม ✕ โปรไฟล์ไม่ยอมออก: openMemberProfile(skip) ไม่เปิดซ้ำเมื่อปิดอยู่ + ล้าง activeMemberProfileId ทุกทางที่ปิด','ข้อกำหนด: ยอมรับแล้วปุ่มหาย (แสดงสถานะ ✅) จนกว่าเวอร์ชันข้อกำหนดเปลี่ยน; ไม่ยอมรับ = ล็อกฟีเจอร์โพสต์/คอมเมนต์/แชต/เพิ่มเพื่อน/ไลฟ์ (ไม่ออกจากระบบ)','renderChangelogModal: แยกหมวด")
# profile fix
rep("      const target = (state.users || []).find(u => u.id === memberId);\n      if (!target) { showToast('ไม่พบข้อมูลโปรไฟล์นี้ค่ะ', 'warn'); return; }\n      activeMemberProfileId = memberId;","      if (skipCount && document.getElementById('memberProfileModal')?.classList.contains('hidden')) return;\n      const target = (state.users || []).find(u => u.id === memberId);\n      if (!target) { showToast('ไม่พบข้อมูลโปรไฟล์นี้ค่ะ', 'warn'); return; }\n      activeMemberProfileId = memberId;")
rep("        const vis = !m.classList.contains('hidden');\n        if (vis && !pushed)","        const vis = !m.classList.contains('hidden');\n        if (!vis) activeMemberProfileId = null;\n        if (vis && !pushed)")
rep('<button type="button" id="btnCloseMemberProfile" style="top:max(env(safe-area-inset-top),12px)" class="absolute right-3 w-10 h-10','<button type="button" id="btnCloseMemberProfile" style="top:max(env(safe-area-inset-top),12px);z-index:30;touch-action:manipulation" class="absolute right-3 w-11 h-11')
# footer
rep('<button type="button" id="btnDeclineTerms" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition">ปิดไว้ก่อน</button>','<span id="termsAccStatus" class="hidden mr-auto text-[11px] text-emerald-300 font-semibold"></span><button type="button" id="btnTermsOk" class="hidden px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold transition">ปิด</button><button type="button" id="btnDeclineTerms" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition">ไว้ก่อน</button>')
rep("""    function openTermsModal() {
      document.getElementById('termsModal')?.classList.remove('hidden');""","""    function rwTermsAccepted() { try { return (localStorage.getItem('yuko_terms_ver') || '') === TERMS_VERSION; } catch (e) { return false; } }
    window.rwTermsAccepted = rwTermsAccepted;
    function openTermsModal() {
      const acc = rwTermsAccepted();
      const sh = (id, v) => { const el = document.getElementById(id); if (el) el.classList.toggle('hidden', !v); };
      sh('btnAcceptTerms', !acc); sh('btnDeclineTerms', !acc); sh('btnTermsOk', acc); sh('termsAccStatus', acc);
      if (acc) { const st = document.getElementById('termsAccStatus'); let t = ''; try { t = new Date(Number(localStorage.getItem(TERMS_KEY)) || Date.now()).toLocaleDateString('th-TH', { dateStyle: 'medium' }); } catch (e) {} if (st) st.textContent = '✅ ยอมรับฉบับนี้แล้ว ' + t; }
      document.getElementById('termsModal')?.classList.remove('hidden');""")
rep("    document.getElementById('btnCloseTermsModal')?.addEventListener('click', closeTermsModal);","    document.getElementById('btnCloseTermsModal')?.addEventListener('click', closeTermsModal);\n    document.getElementById('btnTermsOk')?.addEventListener('click', closeTermsModal);")
# decline: no forced logout
a=s.index("      if (window.__rwTermsMust) {"); b=s.index("      closeTermsModal();",a)
s=s[:a]+s[b:]
rep("showToast('สามารถเปิดอ่านข้อตกลงอีกครั้งได้ใน ตั้งค่า → บัญชี & ความปลอดภัย ค่ะ', 'info');","showToast('ยังไม่ยอมรับข้อกำหนด: ฟีเจอร์โพสต์ คอมเมนต์ แชต เพิ่มเพื่อน และไลฟ์จะถูกปิดไว้ก่อนค่ะ', 'warn');")
rep("      window.__rwTermsMust = false; const tm0 = document.getElementById('termsModal'); if (tm0) tm0.style.zIndex = '';","      const tm0 = document.getElementById('termsModal'); if (tm0) tm0.style.zIndex = '';")
# registration records acceptance
rep("      e.preventDefault();\n      const displayName = document.getElementById('regDisplayName').value.trim();","      e.preventDefault();\n      try { if (document.getElementById('regAcceptTerms')?.checked) { localStorage.setItem(TERMS_KEY, String(Date.now())); localStorage.setItem('yuko_terms_ver', TERMS_VERSION); } } catch (er) {}\n      const displayName = document.getElementById('regDisplayName').value.trim();")
# gate rewrite
a=s.index("    // v2.184 บังคับยอมรับข้อกำหนดฉบับล่าสุด"); b=s.index("    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน")
gate='''    // v2.184 แจ้งให้ทุกคนยอมรับข้อกำหนดฉบับล่าสุด (เด้งครั้งเดียวต่อรอบการใช้งาน) — ถ้ายังไม่ยอมรับ ล็อกเฉพาะฟีเจอร์เสี่ยง ไม่ออกจากระบบ
    (function rwTermsGate() {
      const LOCK = '#btnPublishFeedPost,[data-add-cmt],[data-am-act^="add:"],#btnMpFriend,#btnMpChat,#btnOpenLiveStream,#btnLivePrimaryStart,#btnOpenVdoPush,#btnStartLiveCam,[data-pymk-add],[data-pymk-friend]';
      const loggedIn = () => { const cu = (state.users || []).find(x => x.id === state.currentUserId); return !!cu && !state.loggedOut; };
      function need() {
        if (!loggedIn() || window.rwTermsAccepted()) return false;
        showToast('ต้องกดยอมรับข้อกำหนดการใช้บริการก่อนใช้ฟีเจอร์นี้ค่ะ', 'warn');
        openTermsModal(); const m = document.getElementById('termsModal'); if (m) m.style.zIndex = '9400';
        return true;
      }
      window.rwNeedTerms = need;
      document.addEventListener('click', (e) => { const t = e.target && e.target.closest && e.target.closest(LOCK); if (t && need()) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); } }, true);
      document.addEventListener('keydown', (e) => { if (e.key !== 'Enter') return; const id = (e.target && e.target.id) || ''; if ((/^cmt_in_/.test(id) || id === 'dmChatInput' || id === 'liveChatInput') && need()) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); } }, true);
      document.addEventListener('submit', (e) => { const f = e.target; if (f && f.querySelector && f.querySelector('#dmChatInput,#liveChatInput') && need()) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); } }, true);
      setTimeout(() => { try { if (loggedIn() && !window.rwTermsAccepted() && !sessionStorage.getItem('rw_terms_asked')) { sessionStorage.setItem('rw_terms_asked', '1'); openTermsModal(); const m = document.getElementById('termsModal'); if (m) m.style.zIndex = '9400'; } } catch (er) {} }, 6000);
    })();
'''
s=s[:a]+gate+s[b:]
open(p,'w',encoding='utf-8').write(s)
