"""v2.88.1 — แก้: คนละเครื่องอีเมลเดียวกันแต่ชื่อ/รูปไม่ตรง (บัญชีไม่ได้ผูก Cloud) + ซิงก์รูปโปรไฟล์/ปก/คำแนะนำตัว — python3 tools/patch_v2_88_1.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

# ---------- HTML: กล่องซิงก์บัญชี (ตั้งค่า) + แถบเตือน (เมนู) ----------
rep("""          <div id="cloudAdminBox" class="hidden mb-3 flex flex-wrap gap-2">""", """          <div id="cloudLinkBox" class="hidden mb-3 p-3 rounded-2xl border border-amber-400/40 bg-amber-500/10 space-y-2">
            <p class="text-sm font-semibold text-amber-200">⚠️ บัญชีนี้ยังไม่ซิงก์ข้ามเครื่อง</p>
            <p class="text-[12px] text-slate-300">ชื่อ รูป เพื่อน และข้อมูลจะไม่ตรงกับเครื่องอื่นจนกว่าจะยืนยันกับบัญชี Cloud (<span id="cloudLinkEmail"></span>) ครั้งเดียว</p>
            <input id="cloudLinkPassword" type="password" autocomplete="current-password" placeholder="รหัสผ่านที่ใช้บนเครื่องอื่น" class="w-full h-11 px-3 rounded-xl bg-slate-900 border border-slate-600 text-base text-white outline-none focus:border-sky-400">
            <div class="flex flex-wrap gap-2">
              <button type="button" id="btnCloudLinkPw" class="h-10 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold">☁️ ซิงก์ด้วยรหัสผ่าน</button>
              <button type="button" id="btnCloudLinkGoogle" class="h-10 px-4 rounded-xl bg-white hover:bg-slate-100 text-slate-900 text-sm font-semibold">G ซิงก์ด้วย Google</button>
              <button type="button" id="btnCloudLinkReset" class="h-10 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs">ลืมรหัสผ่าน Cloud</button>
            </div>
            <p id="cloudLinkMsg" class="text-[12px] text-slate-300"></p>
          </div>
          <div id="cloudAdminBox" class="hidden mb-3 flex flex-wrap gap-2">""")
rep("""        <div class="flex items-center justify-between mb-3"><h2 class="text-2xl font-extrabold text-white">เมนู</h2></div>""", """        <div class="flex items-center justify-between mb-3"><h2 class="text-2xl font-extrabold text-white">เมนู</h2></div>
        <button type="button" id="menuCloudWarn" class="hidden w-full mb-3 p-3 rounded-2xl border border-amber-400/40 bg-amber-500/10 text-left text-sm text-amber-100">⚠️ บัญชีนี้ยังไม่ซิงก์ข้ามเครื่อง — แตะเพื่อยืนยันครั้งเดียว แล้วชื่อ รูป และเพื่อนจะตรงกันทุกเครื่อง</button>""")

# ---------- โปรไฟล์: รูป/ปก/คำแนะนำตัว มีเวลาแก้ไข ใหม่กว่าชนะ ----------
rep("""          avatar: smallStr(u.avatar, 250000),""", """          avatar: smallStr(u.avatar || ((u.id === state.currentUserId && state.settings && state.settings.userAvatar) || ''), 250000),
          avatarUpdatedAt: Number(u.avatarUpdatedAt || 0), // v2.88.1
          cover: smallStr(u.coverPhoto || ((u.id === state.currentUserId && state.settings && state.settings.userCover) || ''), 300000),
          coverUpdatedAt: Number(u.coverUpdatedAt || 0),
          bioUpdatedAt: Number(u.bioUpdatedAt || 0),""")
rep("""        if (p.avatar && !u.avatar) {
          u.avatar = p.avatar;
          if (u.id === state.currentUserId && state.settings && !state.settings.userAvatar) state.settings.userAvatar = p.avatar;
        }
        if (p.bio && !u.bio) u.bio = p.bio;""", """        // v2.88.1 รูปโปรไฟล์ / ปก / คำแนะนำตัว: ค่าที่แก้ล่าสุดชนะ (เท่ากัน = Cloud ชนะ)
        const isCur = u.id === state.currentUserId;
        const fpv = (v) => (v ? v.length + ':' + String(v).slice(-48) : '');
        u._fp = u._fp || {};
        const curAv = u.avatar || (isCur && state.settings && state.settings.userAvatar) || '';
        if (p.avatar && p.avatar !== curAv && Number(p.avatarUpdatedAt || 0) >= Number(u.avatarUpdatedAt || 0)) {
          u.avatar = p.avatar; u.avatarUpdatedAt = Number(p.avatarUpdatedAt || 0); u._fp.av = fpv(p.avatar);
          if (isCur && state.settings) state.settings.userAvatar = p.avatar;
        }
        const curCv = u.coverPhoto || (isCur && state.settings && state.settings.userCover) || '';
        if (p.cover && p.cover !== curCv && Number(p.coverUpdatedAt || 0) >= Number(u.coverUpdatedAt || 0)) {
          u.coverPhoto = p.cover; u.coverUpdatedAt = Number(p.coverUpdatedAt || 0); u._fp.cv = fpv(p.cover);
          if (isCur && state.settings) state.settings.userCover = p.cover;
        }
        const rBio = Number(p.bioUpdatedAt || 0);
        if (typeof p.bio === 'string' && p.bio !== (u.bio || '') && ((p.bio && rBio >= Number(u.bioUpdatedAt || 0)) || rBio > Number(u.bioUpdatedAt || 0))) {
          u.bio = p.bio; u.bioUpdatedAt = rBio; u._fp.bio = fpv(p.bio);
        }""")
rep("""        if (u.id === state.currentUserId) {
          try { if (typeof syncSettingsForm === 'function') syncSettingsForm(); } catch (e) {}
          try { if (typeof renderProfileTimeline === 'function') renderProfileTimeline(); } catch (e) {}
        }""", """        if (u.id === state.currentUserId) {
          ['syncSettingsForm', 'renderAvatars', 'applyUserAvatarFrame', 'renderProfileTimeline', 'renderProfileFacebookExtras'].forEach(fn => {
            try { if (typeof window[fn] === 'function') window[fn](); } catch (e) {}
          });
        }""")
# บันทึกเวลาเมื่อค่าเปลี่ยนในเครื่องนี้ (ก่อนส่งขึ้น Cloud)
rep("""          const uid = C.user.uid;
          const ws = workspaceFromLocal(u.id);""", """          const uid = C.user.uid;
          stampProfileChanges(u); // v2.88.1
          const ws = workspaceFromLocal(u.id);""")
rep("""      function profileFromLocal(u) {""", """      function stampProfileChanges(u) {
        const isCur = u.id === state.currentUserId;
        const fpv = (v) => (v ? v.length + ':' + String(v).slice(-48) : '');
        const vals = { av: u.avatar || (isCur && state.settings && state.settings.userAvatar) || '', cv: u.coverPhoto || (isCur && state.settings && state.settings.userCover) || '', bio: u.bio || '' };
        const tsKey = { av: 'avatarUpdatedAt', cv: 'coverUpdatedAt', bio: 'bioUpdatedAt' };
        u._fp = u._fp || {};
        Object.keys(vals).forEach(k => {
          const f = fpv(vals[k]);
          if (u._fp[k] === undefined) { u._fp[k] = f; return; }
          if (u._fp[k] !== f) { u._fp[k] = f; u[tsKey[k]] = Date.now(); }
        });
      }

      function profileFromLocal(u) {""")
rep("""          const before = cu.displayName + '|' + (cu.userCall || '');
          applyRemoteProfile(cu, snap.data());
          if (before !== cu.displayName + '|' + (cu.userCall || '')) {""", """          const sig = () => [cu.displayName, cu.userCall, (cu.avatar || '').length, (cu.coverPhoto || '').length, cu.bio].join('|');
          const before = sig();
          applyRemoteProfile(cu, snap.data());
          if (before !== sig()) {""")
# เพื่อน: รับรูปปกด้วย
rep("""        if (p.avatar) u.avatar = p.avatar;
        if (typeof p.bio === 'string') u.bio = p.bio;""", """        if (p.avatar) u.avatar = p.avatar;
        if (p.cover) u.coverPhoto = p.cover;
        if (typeof p.bio === 'string') u.bio = p.bio;""")
rep("""showToast('อีเมลนี้มีบัญชีบน Cloud แล้วแต่รหัสผ่านไม่ตรง — ใช้งานในเครื่องไปก่อน หรือเข้าสู่ระบบด้วยรหัสผ่านของบัญชี Cloud ค่ะ', 'warn');""",
    """showToast('บัญชีนี้ยังไม่ซิงก์ข้ามเครื่อง (รหัสไม่ตรงกับ Cloud) — ไปที่ เมนู หรือ ตั้งค่า → ⚠️ ซิงก์บัญชีนี้ ค่ะ', 'warn');""")

# ---------- โมดูลซิงก์บัญชีที่ยังไม่ผูก ----------
rep("""    // v2.87.0 YukoCloud Admin""", r"""    // v2.88.1 YukoCloud Link — บัญชีที่ล็อกอินในเครื่องแต่ยังไม่ผูก Cloud (ล็อกอินค้างก่อน v2.85 / รหัสไม่ตรง / เคยเข้าด้วย Google)
    (function () {
      const C = window.YukoCloud;
      if (!C) return;
      const me = () => (state.users || []).find(x => x.id === state.currentUserId) || null;
      const linked = () => { const u = me(); return Boolean(u && C.user && u.cloudUid === C.user.uid); };
      const msg = (t) => { const el = document.getElementById('cloudLinkMsg'); if (el) el.textContent = t; };
      const mask = (em) => String(em || '').replace(/^(.{2}).*(@.*)$/, '$1•••$2');
      C.isLinked = linked;
      C.refreshLinkUi = function () {
        const u = me();
        const need = Boolean(C.ready && u && u.email && !linked());
        document.getElementById('cloudLinkBox')?.classList.toggle('hidden', !need);
        document.getElementById('menuCloudWarn')?.classList.toggle('hidden', !need);
        const em = document.getElementById('cloudLinkEmail');
        if (em && u) em.textContent = mask(u.email);
        const g = document.getElementById('btnCloudLinkGoogle');
        if (g && u) g.classList.toggle('hidden', !/@(gmail|googlemail)\.com$/i.test(u.email || ''));
        const lbl = document.getElementById('cloudStatusLabel');
        if (lbl && C.ready && u) lbl.textContent = linked() ? `☁️ Cloud: ซิงก์บัญชีแล้ว (${mask(u.email || u.username)}) — ข้อมูลตรงกันทุกเครื่อง` : (u.email ? '⚠️ Cloud: บัญชีนี้ยังไม่ซิงก์ข้ามเครื่อง' : '☁️ Cloud: เชื่อมต่อแล้ว (บัญชีนี้ไม่มีอีเมล จึงใช้ได้เฉพาะเครื่องนี้)');
      };
      async function adopt(fbUser) {
        const u = me();
        C.user = fbUser;
        await C.adoptFirebaseUser(u, fbUser);
        C.refreshLinkUi();
        ['renderMenuHub', 'renderProfileTimeline', 'renderAvatars'].forEach(fn => { try { if (typeof window[fn] === 'function') window[fn](); } catch (e) {} });
        showToast('ซิงก์บัญชีแล้ว ✓ ชื่อ รูป และเพื่อนจะตรงกันทุกเครื่อง', 'success');
      }
      async function autoLink() {
        const u = me();
        if (C.ready && C.user && u && u.email && !linked() && String(C.user.email || '').toLowerCase() === String(u.email).toLowerCase()) {
          try { await C.adoptFirebaseUser(u, C.user); } catch (e) {}
        }
        C.refreshLinkUi();
      }
      ['yukocloud:auth', 'yukocloud:linked', 'yukocloud:status'].forEach(ev => window.addEventListener(ev, () => { setTimeout(autoLink, 50); }));
      document.addEventListener('click', (ev) => { if (ev.target && ev.target.closest && ev.target.closest('[data-tab]')) setTimeout(C.refreshLinkUi, 60); }, true);
      document.getElementById('menuCloudWarn')?.addEventListener('click', () => { switchTab('settings'); setTimeout(() => document.getElementById('cloudLinkBox')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120); });

      document.getElementById('btnCloudLinkPw')?.addEventListener('click', async () => {
        const u = me();
        const pw = String(document.getElementById('cloudLinkPassword')?.value || '');
        if (!u || !u.email) return;
        if (pw.length < 6) { msg('กรอกรหัสผ่าน (อย่างน้อย 6 ตัว)'); return; }
        msg('กำลังซิงก์...');
        await C.init();
        if (!C.ready) { msg('เชื่อมต่อ Cloud ไม่ได้ ลองใหม่เมื่อมีเน็ต'); return; }
        const email = String(u.email).toLowerCase();
        let cred = null;
        try { cred = await C.auth.signInWithEmailAndPassword(email, pw); }
        catch (e1) {
          try { cred = await C.auth.createUserWithEmailAndPassword(email, pw); }
          catch (e2) {
            msg(e2.code === 'auth/email-already-in-use'
              ? 'รหัสผ่านไม่ตรงกับบัญชี Cloud — ถ้าเครื่องอื่นเข้าด้วย Google ให้กด "ซิงก์ด้วย Google" หรือกด "ลืมรหัสผ่าน Cloud"'
              : 'ซิงก์ไม่สำเร็จ: ' + (e2.code || e2.message));
            return;
          }
        }
        try { u.pwHash = await hashPassword(pw); } catch (e) {}
        document.getElementById('cloudLinkPassword').value = '';
        msg('');
        await adopt(cred.user);
      });
      document.getElementById('btnCloudLinkGoogle')?.addEventListener('click', async () => {
        const u = me();
        if (!u || !u.email) return;
        try {
          const fbUser = await C.signInWithGooglePopup();
          if (!fbUser) { msg('เชื่อมต่อ Cloud ไม่ได้'); return; }
          if (String(fbUser.email || '').toLowerCase() !== String(u.email).toLowerCase()) {
            await C.auth.signOut(); C.user = null;
            msg(`บัญชี Google ที่เลือก (${mask(fbUser.email)}) ไม่ตรงกับอีเมลของบัญชีนี้`);
            return;
          }
          msg('');
          await adopt(fbUser);
        } catch (e) {
          if (e && /popup-closed|cancelled-popup/.test(e.code || '')) return;
          msg('เข้าสู่ระบบด้วย Google ไม่สำเร็จ: ' + ((e && (e.code || e.message)) || ''));
        }
      });
      document.getElementById('btnCloudLinkReset')?.addEventListener('click', async () => {
        const u = me();
        if (!u || !u.email) return;
        try { await C.init(); await C.auth.sendPasswordResetEmail(String(u.email).toLowerCase()); msg(`ส่งลิงก์ตั้งรหัสผ่านใหม่ไปที่ ${mask(u.email)} แล้ว — ตั้งเสร็จกลับมากรอกรหัสใหม่ที่นี่`); }
        catch (e) { msg('ส่งลิงก์ไม่สำเร็จ: ' + ((e && (e.code || e.message)) || '')); }
      });
    })();

    // v2.87.0 YukoCloud Admin""")
rep("""      document.querySelector('[data-menu-go="admin"]')?.classList.toggle('hidden', !isAdmin);""", """      document.querySelector('[data-menu-go="admin"]')?.classList.toggle('hidden', !isAdmin);
      try { if (C && C.refreshLinkUi) C.refreshLinkUi(); } catch (e) {}""")

rep("""const SKIP_SETTING_KEYS = ['apiKey', 'userAvatar', 'aiAvatar', 'googleToken'];""", """const SKIP_SETTING_KEYS = ['apiKey', 'userAvatar', 'aiAvatar', 'googleToken', 'userCover']; // v2.88.1 รูปปกไปทางโปรไฟล์ (มีเวลาแก้ไข)""")
rep("""          stampProfileChanges(u); // v2.88.1
          const ws = workspaceFromLocal(u.id);""", """          stampProfileChanges(u); // v2.88.1
          try { const rp = await C.db.collection('users').doc(uid).get(); if (rp.exists) applyRemoteProfile(u, rp.data()); } catch (e) {} // v2.88.1 ไม่เขียนทับของใหม่กว่าจากเครื่องอื่น
          const ws = workspaceFromLocal(u.id);""")
rep("""        if (!C.ready || !C.user || syncing) return;
        const u = currentLocalUser();""", """        if (!C.ready || !C.user) return;
        if (syncing) { pushAgain = true; return; } // v2.88.1 ไม่ทิ้งการซิงก์ที่มาระหว่างกำลังส่ง
        const u = currentLocalUser();""")
rep("""        } finally {
          syncing = false;
        }
      }""", """        } finally {
          syncing = false;
          if (pushAgain) { pushAgain = false; setTimeout(pushNow, 300); }
        }
      }""")
rep("""      let syncing = false;
""", """      let syncing = false;
      let pushAgain = false;
""")
rep("""      function applyRemoteProfile(u, p) {
        if (!u || !p) return;""", """      function applyRemoteProfile(u, p) {
        if (!u || !p) return;
        stampProfileChanges(u); // v2.88.1 บันทึกเวลาการแก้ในเครื่องก่อนเทียบ ไม่ให้ของเก่าบน Cloud ทับ""")
rep("""    const APP_VERSION = '2.88.0';""", """    const APP_VERSION = '2.88.1';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.88.1', date: '2026-12-19', items: ['แก้บั๊ก: ใช้อีเมลเดียวกันคนละเครื่อง (เช่น iPhone กับ iPad) แต่ชื่อ/รูป/เพื่อนไม่ตรงกัน — สาเหตุคือเครื่องนั้นยังไม่ได้ผูกกับบัญชี Cloud (ล็อกอินค้างจากเวอร์ชันเก่า / รหัสผ่านไม่ตรง / เครื่องอื่นเข้าด้วย Google)', 'เพิ่มแถบ "⚠️ บัญชีนี้ยังไม่ซิงก์ข้ามเครื่อง" ในเมนูและตั้งค่า: ยืนยันด้วยรหัสผ่าน หรือ Google ครั้งเดียว + ปุ่มลืมรหัสผ่าน Cloud', 'รูปโปรไฟล์ รูปปก และคำแนะนำตัว ซิงก์ข้ามเครื่องแล้ว (อันที่แก้ล่าสุดชนะ)', 'สถานะ Cloud ในตั้งค่าบอกชัดว่าบัญชีซิงก์แล้วหรือยัง'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.88.1')
