import subprocess,re
now=subprocess.run(['bash','-c','TZ=Asia/Bangkok date +%Y-%m-%dT%H:%M:%S+07:00'],capture_output=True,text=True).stdout.strip()
p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("      let alBusy = false;\n      async function autoLink() {","""      /* v2.437 ล็อกอิน Cloud คนละบัญชีกับโปรไฟล์ที่เปิดอยู่ → สลับไปโปรไฟล์ของบัญชีที่ล็อกอินจริง (ตัวตนยึดตาม Firebase) */
      let mmSince = 0, swBusy = false;
      C.useCloudAccount = async function () {
        if (swBusy || !C.ready || !C.user || !C.db || linked()) return false; swBusy = true;
        try {
          const cu = C.user, em = nEm(cu.email);
          let t = (state.users || []).find(x => x.cloudUid === cu.uid) || (em && (state.users || []).find(x => !x.cloudUid && nEm(x.email) === em));
          if (!t) { const d = await C.db.collection('users').doc(cu.uid).get(); const x = d.exists ? d.data() : {};
            t = { id: 'u_c_' + cu.uid, cloudUid: cu.uid, username: x.username || 'member_' + cu.uid.slice(0, 8), displayName: x.displayName || cu.displayName || 'สมาชิก', avatar: x.avatar || cu.photoURL || '', email: cu.email || '', emailVerified: !!cu.emailVerified, verified: !!cu.emailVerified, role: 'member', perms: defaultPermsForRole('member'), createdAt: Date.now(), friends: [] };
            state.users.push(t); }
          if (C.user !== cu) return false;
          state.loggedOut = false; switchActiveWorkspace(t.id); await C.adoptFirebaseUser(t, cu); saveState();
          try { window.dispatchEvent(new Event('yukocloud:linked')); } catch (e) {}
          try { sessionStorage.setItem('rw_cloud_switched', '1'); } catch (e) {}
          setTimeout(() => location.reload(), 400); return true;
        } catch (e) { C.lastSyncError = (e && (e.code || e.message)) || String(e); return false; } finally { swBusy = false; }
      };
      function mismatchNow() { const u = me(); return Boolean(C.ready && C.user && C.user.email && u && !linked() && !state.loggedOut && nEm(u.email) !== nEm(C.user.email)); }
      function watchMismatch() {
        const modal = document.getElementById('authModal');
        if (!mismatchNow() || (modal && !modal.classList.contains('hidden')) || document.hidden) { mmSince = 0; return; }
        if (!mmSince) { mmSince = Date.now(); return; }
        let did = false; try { did = sessionStorage.getItem('rw_cloud_switched') === '1'; } catch (e) {}
        if (Date.now() - mmSince >= 8000 && !did) C.useCloudAccount();
      }
      setInterval(watchMismatch, 4000);
      let alBusy = false;
      async function autoLink() {""")
rep("""<button type="button" id="btnCloudRelogin\"""","""<button type="button" id="btnCloudUse" class="h-9 px-3 rounded-xl bg-sky-600 text-white text-xs font-bold">ใช้บัญชี Cloud ที่ล็อกอินอยู่</button><button type="button" id="btnCloudRelogin\"""")
rep("            d.querySelector('#btnCloudRelogin').addEventListener('click'","            d.querySelector('#btnCloudUse').addEventListener('click', async () => { msg('กำลังสลับ…'); if (!(await C.useCloudAccount())) msg('สลับไม่ได้' + (C.lastSyncError ? ' (' + C.lastSyncError + ')' : ' — ล็อกอิน Cloud ก่อน')); });\n            d.querySelector('#btnCloudRelogin').addEventListener('click'")
rep("const APP_VERSION = '2.436.0';","const APP_VERSION = '2.437.0';")
row="      { v: '2.437.0', date: '"+now[:10]+"', at: '"+now+"', pub: ['☁️ แก้ “บัญชีนี้ยังไม่ซิงก์ข้ามเครื่อง / ล็อกอิน Cloud คนละบัญชี”: แอปจะสลับไปโปรไฟล์ของบัญชีที่ล็อกอินอยู่จริงให้เองภายในไม่กี่วินาที (หรือกดปุ่ม “ใช้บัญชี Cloud ที่ล็อกอินอยู่” ในตั้งค่า) ข้อมูลโปรไฟล์เดิมในเครื่องไม่ถูกลบ'], dev: ['cloudLink: C.useCloudAccount() หาโปรไฟล์ตาม cloudUid/อีเมล ไม่มีก็สร้างจาก users/{uid} → switchActiveWorkspace + adopt + reload; watchMismatch สลับอัตโนมัติเมื่อไม่ตรงต่อเนื่อง ≥8 วิ, หน้าล็อกอินปิดอยู่, ครั้งเดียวต่อ session (กันวน)'], items: [] },\n"
m=re.search(r"\n\s*const APP_CHANGELOG = \[\n",s); assert m
s=s[:m.end()]+row+s[m.end():]
open(p,'w',encoding='utf-8').write(s)
