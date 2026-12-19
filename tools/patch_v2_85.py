"""v2.85.0 — บัญชีเดียวกันทุกเครื่อง (Firebase Auth + โปรไฟล์ + พื้นที่ส่วนตัว) — python3 tools/patch_v2_85.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

# CSP: Google popup ของ Firebase Auth โหลดสคริปต์จาก apis.google.com
rep("script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://apis.google.com https://cdn.tailwindcss.com")

# ---------- Cloud account sync module ----------
rep("""    setTimeout(() => { try { window.YukoCloud.init(); } catch (e) {} }, 1200);
""", """    setTimeout(() => { try { window.YukoCloud.init(); } catch (e) {} }, 1200);

    // v2.85.0 YukoCloud Accounts — บัญชีเดียวกันทุกเครื่อง
    // โปรไฟล์สาธารณะ: users/{uid} • พื้นที่ส่วนตัว: users/{uid}/private/workspace • จอง @username: usernames/{username}
    // หลักการ: อัปเดตในเครื่องก่อนเสมอ แล้วซิงก์เบื้องหลัง — Cloud ล่มแอปยังใช้ได้
    (function () {
      const C = window.YukoCloud;
      const SKIP_SETTING_KEYS = ['apiKey', 'userAvatar', 'aiAvatar', 'googleToken'];
      let syncTimer = null;
      let syncing = false;

      function localUserById(id) { return (state.users || []).find(x => x.id === id) || null; }
      function currentLocalUser() { return state.currentUserId ? localUserById(state.currentUserId) : null; }
      function smallStr(v, max) { return (typeof v === 'string' && v.length <= max) ? v : ''; }

      function profileFromLocal(u) {
        return {
          username: String(u.username || '').toLowerCase(),
          displayName: u.displayName || u.username || '',
          userCall: u.userCall || '',
          bio: smallStr(u.bio, 500),
          avatar: smallStr(u.avatar, 250000),
          nameUpdatedAt: Number(u.nameUpdatedAt || u.lastNameChangeTs || 0),
          createdAt: Number(u.createdAt || Date.now()),
          updatedAt: Date.now()
        };
      }

      function stripBig(arr, keepLast) {
        const list = Array.isArray(arr) ? arr.slice(-keepLast) : [];
        return JSON.parse(JSON.stringify(list, (k, v) => (typeof v === 'string' && v.startsWith('data:') && v.length > 2000) ? '' : v));
      }

      function workspaceFromLocal(localId) {
        const isActive = localId === state.currentUserId;
        const ws = isActive
          ? { memories: state.memories, tasks: state.tasks, chat: state.chat, continuity: state.continuity, settings: state.settings }
          : ((state.userSpaces || {})[localId] || {});
        const settings = {};
        Object.entries(ws.settings || {}).forEach(([k, v]) => {
          if (SKIP_SETTING_KEYS.includes(k)) return;
          if (typeof v === 'string' && v.length > 20000) return;
          settings[k] = v;
        });
        const out = {
          memories: stripBig(ws.memories, 400),
          tasks: stripBig(ws.tasks, 400),
          chat: stripBig(ws.chat, 80),
          continuity: ws.continuity ? JSON.parse(JSON.stringify(ws.continuity)) : null,
          settings,
          updatedAt: Date.now()
        };
        if (JSON.stringify(out).length > 900000) out.chat = out.chat.slice(-20); // เพดานเอกสาร Firestore 1MB
        if (JSON.stringify(out).length > 900000) out.memories = out.memories.slice(-150);
        return out;
      }

      function applyRemoteWorkspace(localId, ws) {
        if (!ws) return;
        if (!state.userSpaces || typeof state.userSpaces !== 'object') state.userSpaces = {};
        const prev = state.userSpaces[localId] || {};
        const keepApi = (prev.settings && prev.settings.apiKey) || (localId === state.currentUserId && state.settings && state.settings.apiKey) || '';
        const merged = {
          memories: Array.isArray(ws.memories) ? ws.memories : (prev.memories || []),
          tasks: Array.isArray(ws.tasks) ? ws.tasks : (prev.tasks || []),
          chat: Array.isArray(ws.chat) && ws.chat.length ? ws.chat : (prev.chat || []),
          continuity: ws.continuity || prev.continuity || null,
          chatTopicStats: prev.chatTopicStats || {},
          feedAffinities: prev.feedAffinities || {},
          settings: { ...DEFAULT_SETTINGS, ...(prev.settings || {}), ...(ws.settings || {}), apiKey: keepApi }
        };
        state.userSpaces[localId] = merged;
        if (localId === state.currentUserId) {
          state.memories = merged.memories;
          state.tasks = merged.tasks;
          state.chat = merged.chat;
          state.continuity = merged.continuity;
          state.settings = { ...DEFAULT_SETTINGS, ...merged.settings };
          try { renderMemories(); renderTasks(); renderChat(); syncSettingsForm(); } catch (e) {}
        }
      }

      function mergeById(a, b) {
        const map = new Map();
        [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])].forEach(it => {
          if (!it || !it.id) return;
          const ex = map.get(it.id);
          if (!ex || Number(it.updatedAt || it.ts || 0) >= Number(ex.updatedAt || ex.ts || 0)) map.set(it.id, it);
        });
        return Array.from(map.values());
      }

      function applyRemoteProfile(u, p) {
        if (!u || !p) return;
        const rTs = Number(p.nameUpdatedAt || 0);
        const lTs = Number(u.nameUpdatedAt || u.lastNameChangeTs || 0);
        if (p.displayName && rTs > lTs) {
          u.displayName = p.displayName;
          if (p.userCall) u.userCall = p.userCall;
          u.nameUpdatedAt = rTs;
          u.lastNameChangeTs = rTs;
          if (typeof savePermanentNameEntry === 'function') savePermanentNameEntry(u.id, u.displayName, u.userCall || u.displayName, rTs);
          if (u.id === state.currentUserId && state.settings) {
            state.settings.userName = u.displayName;
            state.settings.userCall = u.userCall || u.displayName;
            state.settings.nameUpdatedAt = rTs;
          }
        }
        if (p.avatar && !u.avatar) {
          u.avatar = p.avatar;
          if (u.id === state.currentUserId && state.settings && !state.settings.userAvatar) state.settings.userAvatar = p.avatar;
        }
        if (p.bio && !u.bio) u.bio = p.bio;
      }

      async function claimUsername(username, uid) {
        if (!username) return;
        try {
          const ref = C.db.collection('usernames').doc(username);
          const snap = await ref.get();
          if (!snap.exists) await ref.set({ uid, ts: Date.now() });
        } catch (e) {}
      }

      async function pushNow() {
        if (!C.ready || !C.user || syncing) return;
        const u = currentLocalUser();
        if (!u || u.cloudUid !== C.user.uid) return;
        syncing = true;
        try {
          const uid = C.user.uid;
          const ws = workspaceFromLocal(u.id);
          await C.db.collection('users').doc(uid).set(profileFromLocal(u), { merge: true });
          await C.db.collection('users').doc(uid).collection('private').doc('workspace').set(ws);
          u.cloudWsTs = ws.updatedAt;
          C.lastSyncAt = Date.now();
          C.lastSyncError = '';
        } catch (e) {
          C.lastSyncError = (e && (e.code || e.message)) || String(e);
        } finally {
          syncing = false;
        }
      }

      // ทุกครั้งที่ saveState() → รอ 4 วินาทีแล้วส่งขึ้น Cloud (ไม่บล็อก UI)
      C.scheduleSync = function () {
        if (!C.ready || !C.user) return;
        clearTimeout(syncTimer);
        syncTimer = setTimeout(pushNow, 4000);
      };
      C.pushNow = pushNow;

      // หลังผูกบัญชีสำเร็จ: ดึงของล่าสุดจาก Cloud หรือส่งของในเครื่องขึ้นไป
      async function reconcile(u, fbUser) {
        const uid = fbUser.uid;
        const firstLinkHere = u.cloudUid !== uid || !u.cloudLinkedAt;
        u.cloudUid = uid;
        if (!u.email && fbUser.email) u.email = fbUser.email;
        u.emailVerified = true;
        u.verified = true;
        const [pSnap, wSnap] = await Promise.all([
          C.db.collection('users').doc(uid).get(),
          C.db.collection('users').doc(uid).collection('private').doc('workspace').get()
        ]);
        if (pSnap.exists) applyRemoteProfile(u, pSnap.data());
        if (wSnap.exists) {
          const remote = wSnap.data();
          if (firstLinkHere) {
            const local = workspaceFromLocal(u.id);
            applyRemoteWorkspace(u.id, {
              ...remote,
              memories: mergeById(remote.memories, local.memories),
              tasks: mergeById(remote.tasks, local.tasks),
              chat: (local.chat || []).length > (remote.chat || []).length ? local.chat : remote.chat
            });
          } else if (Number(remote.updatedAt || 0) > Number(u.cloudWsTs || 0)) {
            applyRemoteWorkspace(u.id, remote);
          }
          u.cloudWsTs = Number(remote.updatedAt || 0);
        }
        u.cloudLinkedAt = u.cloudLinkedAt || Date.now();
        await claimUsername(String(u.username || '').toLowerCase(), uid);
        try { saveState(); } catch (e) {}
        await pushNow();
        try { window.dispatchEvent(new CustomEvent('yukocloud:linked', { detail: { localId: u.id, uid } })); } catch (e) {}
        return u;
      }

      // ล็อกอิน/สมัครในเครื่องสำเร็จ → ผูกกับบัญชี Cloud (สร้างให้ถ้ายังไม่มี) แบบเบื้องหลัง
      C.afterLocalLogin = async function (u, password) {
        try {
          if (!u || !u.email || !password) return null;
          await C.init();
          if (!C.ready) return null;
          const email = String(u.email).toLowerCase();
          let cred = null;
          if (C.auth.currentUser && C.auth.currentUser.email === email) cred = { user: C.auth.currentUser };
          if (!cred) {
            try { cred = await C.auth.signInWithEmailAndPassword(email, password); }
            catch (e1) {
              if (['auth/user-not-found', 'auth/invalid-credential', 'auth/invalid-login-credentials'].includes(e1.code)) {
                try { cred = await C.auth.createUserWithEmailAndPassword(email, password); }
                catch (e2) {
                  if (e2.code === 'auth/email-already-in-use') {
                    showToast('อีเมลนี้มีบัญชีบน Cloud แล้วแต่รหัสผ่านไม่ตรง — ใช้งานในเครื่องไปก่อน หรือเข้าสู่ระบบด้วยรหัสผ่านของบัญชี Cloud ค่ะ', 'warn');
                  }
                  return null;
                }
              } else { return null; }
            }
          }
          C.user = cred.user;
          return await reconcile(u, cred.user);
        } catch (e) {
          C.lastSyncError = (e && (e.code || e.message)) || String(e);
          return null;
        }
      };

      // เครื่องใหม่ที่ยังไม่มีบัญชีในเครื่อง → ล็อกอินด้วยอีเมล+รหัสผ่านบน Cloud แล้วสร้างบัญชีในเครื่องให้
      C.signInAndAdopt = async function (email, password, pwHash) {
        await C.init();
        if (!C.ready) return null;
        let cred;
        try { cred = await C.auth.signInWithEmailAndPassword(String(email).toLowerCase(), password); }
        catch (e) { return null; }
        C.user = cred.user;
        const uid = cred.user.uid;
        let profile = null;
        try { const ps = await C.db.collection('users').doc(uid).get(); profile = ps.exists ? ps.data() : null; } catch (e) {}
        const em = String(email).toLowerCase();
        let u = (state.users || []).find(x => x.cloudUid === uid) || (state.users || []).find(x => x.email && String(x.email).toLowerCase() === em);
        if (!u) {
          let uname = String((profile && profile.username) || em.split('@')[0]).toLowerCase().replace(/[^a-z0-9._-]/g, '') || ('user' + Date.now().toString(36));
          const base = uname;
          let i = 1;
          while ((state.users || []).some(x => String(x.username || '').toLowerCase() === uname)) uname = base + (i++);
          const isOwner = em === OWNER_EMAIL;
          u = {
            id: 'u_' + Date.now(),
            username: uname,
            displayName: (profile && profile.displayName) || uname,
            userCall: (profile && profile.userCall) || '',
            email: em,
            emailVerified: true,
            verified: true,
            role: isOwner ? 'admin' : 'member',
            isSuperAdmin: isOwner || undefined,
            pwHash,
            avatar: (profile && profile.avatar) || '',
            bio: (profile && profile.bio) || '',
            nameUpdatedAt: Number((profile && profile.nameUpdatedAt) || 0),
            createdAt: Number((profile && profile.createdAt) || Date.now()),
            perms: defaultPermsForRole(isOwner ? 'admin' : 'member')
          };
          state.users.push(u);
        } else {
          u.pwHash = pwHash;
        }
        u.cloudUid = uid;
        await reconcile(u, cred.user);
        return u;
      };

      // Google ผ่าน Firebase (ได้บัญชี Cloud ด้วย) — ถ้าเปิด popup ไม่ได้ ให้ผู้เรียกใช้วิธีเดิมแทน
      C.signInWithGooglePopup = async function () {
        await C.init();
        if (!C.ready) return null;
        const provider = new window.firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        const cred = await C.auth.signInWithPopup(provider);
        C.user = cred.user;
        return cred.user;
      };
      C.adoptFirebaseUser = async function (u, fbUser) { return reconcile(u, fbUser); };

      C.signOut = async function () {
        clearTimeout(syncTimer);
        try { await pushNow(); } catch (e) {}
        try { if (C.auth) await C.auth.signOut(); } catch (e) {}
        C.user = null;
      };
    })();
""")

# saveState → cloud sync (debounced)
rep("""      scheduleAutoDriveSync();
    }

    function showToast(msg, tone = 'info') {""",
"""      scheduleAutoDriveSync();
      try { if (window.YukoCloud && window.YukoCloud.scheduleSync) window.YukoCloud.scheduleSync(); } catch (e) {} // v2.85.0
    }

    function showToast(msg, tone = 'info') {""")

# Login: local first, then cloud fallback (new device) ; empty pwHash no longer accepts any password
rep("""      if (!u || (u.pwHash && u.pwHash !== h)) {
        loginGuard.fails += 1;""",
"""      let __localOk = Boolean(u && u.pwHash && u.pwHash === h); // v2.85.0: บัญชีไม่มีรหัสผ่าน (เช่นสมัครด้วย Google) ห้ามล็อกอินด้วยรหัสอะไรก็ได้
      if (!__localOk && window.YukoCloud && window.YukoCloud.getConfig()) {
        const __cloudEmail = un.includes('@') ? un : ((u && u.email) || '');
        if (__cloudEmail) {
          showAuthFeedback('กำลังตรวจสอบบัญชีบน Cloud...', 'ok');
          const __cu = await window.YukoCloud.signInAndAdopt(__cloudEmail, pw, h).catch(() => null);
          if (__cu) { u = __cu; __localOk = true; showAuthFeedback(''); }
        }
      }
      if (!__localOk) {
        if (!un.includes('@') && !u) showAuthFeedback('ไม่พบบัญชีในเครื่องนี้ — ถ้าสมัครจากเครื่องอื่น ให้เข้าสู่ระบบด้วย "อีเมล" แทน Username ค่ะ', 'warn');
        loginGuard.fails += 1;""")
rep("""      const u = state.users.find(x => String(x.username || '').toLowerCase() === un || (x.email && String(x.email).toLowerCase() === un));
      const h = await hashPassword(pw);""",
"""      let u = state.users.find(x => String(x.username || '').toLowerCase() === un || (x.email && String(x.email).toLowerCase() === un));
      const h = await hashPassword(pw);""")
rep("""          showAuthFeedback('Username/อีเมล หรือรหัสผ่านไม่ถูกต้องค่ะ', 'error');""",
"""          if (u || un.includes('@')) showAuthFeedback('Username/อีเมล หรือรหัสผ่านไม่ถูกต้องค่ะ', 'error');""")
rep("""      document.getElementById('authModal').classList.add('hidden');
      showToast(`ยินดีต้อนรับค่ะ ${u.displayName}!`, 'success');
    });""",
"""      document.getElementById('authModal').classList.add('hidden');
      showToast(`ยินดีต้อนรับค่ะ ${u.displayName}!`, 'success');
      if (window.YukoCloud && window.YukoCloud.afterLocalLogin) window.YukoCloud.afterLocalLogin(u, pw); // v2.85.0 เบื้องหลัง
    });""")

# Register → create cloud account in background
rep("""      showToast(`สมัครสมาชิกสำเร็จ ยินดีต้อนรับ ${displayName}!`, 'success');
    });""",
"""      showToast(`สมัครสมาชิกสำเร็จ ยินดีต้อนรับ ${displayName}!`, 'success');
      if (window.YukoCloud && window.YukoCloud.afterLocalLogin) window.YukoCloud.afterLocalLogin(newUser, password); // v2.85.0 เบื้องหลัง
    });""")

# Google: try Firebase popup first (gives a cloud account), else old GIS flow
rep("""    async function startGoogleAccountLogin(linkCurrentOpt) {
      const __linkCurrent = linkCurrentOpt === true;""",
"""    async function startGoogleAccountLogin(linkCurrentOpt) {
      const __linkCurrent = linkCurrentOpt === true;
      // v2.85.0: ใช้ Google ผ่าน Firebase ก่อน → ได้บัญชีเดียวกันทุกเครื่อง
      if (window.YukoCloud && window.YukoCloud.getConfig()) {
        let __fbUser = null;
        try { __fbUser = await window.YukoCloud.signInWithGooglePopup(); }
        catch (err) {
          if (err && (err.code === 'auth/popup-closed-by-user' || err.code === 'auth/cancelled-popup-request')) { showToast('ยกเลิกการเข้าสู่ระบบด้วย Google ค่ะ', 'info'); return; }
          __fbUser = null; // popup ถูกบล็อก/เน็ตมีปัญหา → ใช้วิธีเดิมด้านล่าง
        }
        if (__fbUser && __fbUser.email) {
          state.loggedOut = false;
          const resLink = linkOrLoginExternalAccount({
            provider: 'google',
            providerId: String((__fbUser.providerData && __fbUser.providerData[0] && __fbUser.providerData[0].uid) || __fbUser.uid),
            email: String(__fbUser.email).toLowerCase(),
            name: __fbUser.displayName || '',
            avatar: __fbUser.photoURL || '',
            linkCurrent: __linkCurrent
          });
          const __gu = (state.users || []).find(x => x.id === state.currentUserId);
          if (__gu) {
            if (typeof rememberCurrentDeviceForUser === 'function') rememberCurrentDeviceForUser(__gu);
            await window.YukoCloud.adoptFirebaseUser(__gu, __fbUser).catch(() => null);
          }
          saveState();
          document.getElementById('authModal')?.classList.add('hidden');
          try { updateStats(); renderHomeHub(); renderUsersTab(); renderChat(); renderAvatars(); } catch (e) {}
          if (typeof renderPeopleYouMayKnow === 'function') renderPeopleYouMayKnow();
          if (typeof renderFriendsChatTab === 'function') renderFriendsChatTab();
          if (typeof refreshAccountSecurityPanel === 'function') refreshAccountSecurityPanel();
          showToast(resLink.message, 'success');
          return;
        }
      }""")

# Logout → sign out of Firebase too
rep("""    function performUserLogout() {
      try { saveState(); } catch (e) {}""",
"""    function performUserLogout() {
      try { saveState(); } catch (e) {}
      try { if (window.YukoCloud && window.YukoCloud.signOut) window.YukoCloud.signOut(); } catch (e) {} // v2.85.0""")

rep("""    const APP_VERSION = '2.84.1';""", """    const APP_VERSION = '2.85.0';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.85.0', date: '2026-12-19', items: ['บัญชีเดียวกันทุกเครื่อง: สมัคร/ล็อกอินแล้วสร้างบัญชีบน Cloud ให้อัตโนมัติ ชื่อ รูป ความจำ งาน และแชทกับยูโกะตามไปทุกเครื่อง', 'เครื่องใหม่: เข้าสู่ระบบด้วย "อีเมล + รหัสผ่าน" ระบบดึงบัญชีจาก Cloud มาให้ทันที', 'บัญชีเดิมในเครื่องย้ายขึ้น Cloud อัตโนมัติเมื่อล็อกอินครั้งถัดไป (รวมความจำ/งานจากทุกเครื่อง)', 'เข้าสู่ระบบด้วย Google ผ่าน Firebase (ได้บัญชีเดียวกันทุกเครื่อง) ถ้าเปิดหน้าต่างไม่ได้จะใช้วิธีเดิม', 'แก้ช่องโหว่: บัญชีที่ไม่มีรหัสผ่าน (สมัครด้วย Google) เคยล็อกอินด้วยรหัสอะไรก็ได้ในเครื่องเดียวกัน', 'API Key ของ Gemini ไม่ถูกส่งขึ้น Cloud (เก็บเฉพาะในเครื่อง)'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('OK patched')
