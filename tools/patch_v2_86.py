"""v2.86.0 — เพื่อนข้ามเครื่อง: QR สองฝั่ง + คำขอเป็นเพื่อน realtime (Firestore friendships) — python3 tools/patch_v2_86.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

# ---------- Friends module (หลัง Accounts IIFE) ----------
rep("""        C.user = null;
      };
    })();

    // v2.69.0 Auto-learn""", r"""        C.user = null;
      };
    })();

    // v2.86.0 YukoCloud Friends — เพื่อนข้ามเครื่อง: friendships/{uidเล็ก_uidใหญ่} {users, from, to, status pending|accepted, qr?}
    // QR มีรหัสลับ (ct) ของเจ้าของ QR เก็บที่ users/{uid}/private/qr → คนสแกนสร้าง "accepted" ได้ทันที (กฎตรวจรหัส)
    // ไม่มีรหัส (พิมพ์ @username / กดแอด) → pending รอยืนยัน • เครื่องในเครื่องเป็นสำเนา Cloud คือความจริง
    (function () {
      const C = window.YukoCloud;
      if (!C) return;
      let unsub = null, listenUid = '', firstSnap = true, queue = Promise.resolve();
      const pairId = (a, b) => (a < b ? a + '_' + b : b + '_' + a);
      const me = () => (state.users || []).find(x => x.id === state.currentUserId) || null;
      const myUid = () => { const u = me(); return (C.ready && C.user && u && u.cloudUid === C.user.uid) ? C.user.uid : ''; };
      const fsErr = (e) => { C.lastFriendError = (e && (e.code || e.message)) || String(e); };
      function randToken() { const a = new Uint8Array(16); crypto.getRandomValues(a); return Array.from(a, b => b.toString(16).padStart(2, '0')).join(''); }

      C.ensureQrToken = function () {
        const u = me();
        const uid = myUid();
        if (!u || !uid) return '';
        if (!u.qrToken) u.qrToken = randToken();
        if (u.qrTokenSaved !== u.qrToken) {
          const tok = u.qrToken;
          C.db.collection('users').doc(uid).collection('private').doc('qr').set({ token: tok, updatedAt: Date.now() })
            .then(() => { u.qrTokenSaved = tok; try { saveState(); } catch (e) {} }).catch(fsErr);
        }
        return u.qrToken;
      };

      C.lookupUsername = async function (un) {
        if (!myUid() || !un) return '';
        try { const s = await C.db.collection('usernames').doc(String(un).toLowerCase()).get(); return s.exists ? String(s.data().uid || '') : ''; }
        catch (e) { return ''; }
      };

      function refreshFromProfile(u, p) {
        if (!u || !p) return;
        const rTs = Number(p.nameUpdatedAt || 0);
        if (p.displayName && (rTs >= Number(u.nameUpdatedAt || 0) || !u.displayName)) {
          u.displayName = p.displayName;
          u.userCall = p.userCall || p.displayName;
          u.nameUpdatedAt = rTs;
          if (typeof savePermanentNameEntry === 'function') savePermanentNameEntry(u.id, u.displayName, u.userCall, rTs || Date.now());
        }
        if (p.avatar) u.avatar = p.avatar;
        if (typeof p.bio === 'string') u.bio = p.bio;
      }

      async function localUserForUid(uid, refresh) {
        let u = (state.users || []).find(x => x.cloudUid === uid);
        if (u && !refresh) return u;
        let p = null;
        try { const s = await C.db.collection('users').doc(uid).get(); p = s.exists ? s.data() : null; } catch (e) {}
        if (!u) {
          const un = String((p && p.username) || ('user_' + uid.slice(0, 6))).toLowerCase();
          u = (state.users || []).find(x => !x.cloudUid && x.id !== state.currentUserId && String(x.username || '').toLowerCase() === un);
          if (!u) {
            u = { id: 'u_c_' + uid, username: un, displayName: (p && p.displayName) || un, userCall: (p && p.userCall) || '', bio: '', avatar: '', role: 'member', createdAt: Number((p && p.createdAt) || Date.now()), friends: [], friendRequestsSent: [], friendRequestsReceived: [], perms: defaultPermsForRole('member') };
            state.users.push(u);
          }
          u.cloudUid = uid;
        }
        refreshFromProfile(u, p);
        return u;
      }

      function setRel(cu, other, rel) {
        ensureFriendArrays(cu); ensureFriendArrays(other);
        const rm = (arr, id) => arr.filter(x => x !== id);
        ['friends', 'friendRequestsSent', 'friendRequestsReceived'].forEach(k => { cu[k] = rm(cu[k], other.id); other[k] = rm(other[k], cu.id); });
        if (rel === 'friends') { cu.friends.push(other.id); other.friends.push(cu.id); }
        else if (rel === 'sent') { cu.friendRequestsSent.push(other.id); other.friendRequestsReceived.push(cu.id); }
        else if (rel === 'received') { cu.friendRequestsReceived.push(other.id); other.friendRequestsSent.push(cu.id); }
      }

      function notify(cu, other, rel) {
        if (typeof pushSystemNotification !== 'function') return;
        const name = other.displayName || other.username;
        if (rel === 'received') pushSystemNotification({ type: 'friend', toUserId: cu.id, fromId: other.id, fromName: name, fromAvatar: other.avatar || '', title: `${name} ส่งคำขอเป็นเพื่อน`, body: `@${other.username} — แตะเพื่อยืนยันได้ทันที`, playSound: true });
        else if (rel === 'friends') pushSystemNotification({ type: 'friend', toUserId: cu.id, fromId: other.id, fromName: name, fromAvatar: other.avatar || '', title: `เป็นเพื่อนกับ ${name} แล้ว 🎉`, body: `@${other.username}`, playSound: true });
      }

      function rerender() {
        try { saveState(); } catch (e) {}
        if (typeof saveMemberRegistry === 'function') saveMemberRegistry();
        ['updateNotifBadge', 'renderNotificationsTab', 'renderAllMembersModal', 'renderFeedPosts', 'renderProfileTimeline', 'renderPeopleYouMayKnow', 'renderFriendsChatTab'].forEach(fn => {
          try { if (typeof window[fn] === 'function') window[fn](); } catch (e) {}
        });
      }

      async function onSnap(snap) {
        const cu = me();
        const uid = myUid();
        if (!cu || !uid || uid !== listenUid) return;
        const initial = firstSnap;
        firstSnap = false;
        let changed = false;
        for (const ch of snap.docChanges()) {
          const d = ch.doc.data() || {};
          const otherUid = (d.users || []).find(x => x !== uid);
          if (!otherUid) continue;
          if (ch.type === 'removed') {
            const other = (state.users || []).find(x => x.cloudUid === otherUid);
            if (other) { setRel(cu, other, 'none'); changed = true; }
            continue;
          }
          const other = await localUserForUid(otherUid, ch.type === 'added');
          const rel = d.status === 'accepted' ? 'friends' : (d.from === uid ? 'sent' : 'received');
          const prev = getFriendStatus(cu, other.id);
          setRel(cu, other, rel);
          changed = true;
          if (!initial && prev !== rel) notify(cu, other, rel);
        }
        if (changed) rerender();
        C.friendSyncAt = Date.now();
      }

      C.startFriendSync = async function () {
        const uid = myUid();
        if (!uid || listenUid === uid) return;
        C.stopFriendSync();
        listenUid = uid;
        firstSnap = true;
        try {
          const q = await C.db.collection('users').doc(uid).collection('private').doc('qr').get();
          const u = me();
          if (u && q.exists && q.data().token) { u.qrToken = q.data().token; u.qrTokenSaved = u.qrToken; }
        } catch (e) {}
        C.ensureQrToken();
        if (listenUid !== uid) return;
        unsub = C.db.collection('friendships').where('users', 'array-contains', uid).onSnapshot(
          snap => { queue = queue.then(() => onSnap(snap)).catch(fsErr); },
          fsErr
        );
      };
      C.stopFriendSync = function () {
        if (unsub) { try { unsub(); } catch (e) {} }
        unsub = null; listenUid = ''; firstSnap = true;
      };
      window.addEventListener('yukocloud:linked', () => { C.startFriendSync(); });
      window.addEventListener('yukocloud:auth', () => { if (C.user) C.startFriendSync(); else C.stopFriendSync(); });
      const __signOut = C.signOut;
      C.signOut = async function () { C.stopFriendSync(); return __signOut.apply(this, arguments); };

      // สะท้อนการกดปุ่มเพื่อนในเครื่องขึ้น Cloud (เรียกจาก performFriendAction)
      C.mirrorFriendAction = async function (action, target) {
        const uid = myUid();
        if (!uid || !target) return false;
        if (!target.cloudUid && action === 'add' && target.username) {
          const f = await C.lookupUsername(target.username);
          if (f && f !== uid) { target.cloudUid = f; try { saveState(); } catch (e) {} }
        }
        if (!target.cloudUid || target.cloudUid === uid) return false;
        const t = target.cloudUid;
        const ref = C.db.collection('friendships').doc(pairId(uid, t));
        let cur = null;
        try { const s = await ref.get(); cur = s.exists ? s.data() : null; } catch (e) { cur = null; }
        try {
          if (action === 'add') {
            if (!cur) await ref.set({ users: [uid, t], from: uid, to: t, status: 'pending', createdAt: Date.now(), updatedAt: Date.now() });
            else if (cur.status === 'pending' && cur.to === uid) await ref.update({ status: 'accepted', updatedAt: Date.now() });
          } else if (action === 'accept') {
            if (cur && cur.status === 'pending' && cur.to === uid) await ref.update({ status: 'accepted', updatedAt: Date.now() });
          } else if (action === 'cancel' || action === 'decline' || action === 'unfriend') {
            if (cur) await ref.delete();
          }
          return true;
        } catch (e) { fsErr(e); return false; }
      };

      // สแกน QR ที่มีรหัสลับ → เป็นเพื่อนกันทั้งสองฝั่งทันที (ไม่มีรหัส/ไม่ผ่าน → ส่งคำขอแทน)
      C.friendViaQr = async function (target, token) {
        const uid = myUid();
        if (!uid || !target || !target.cloudUid || target.cloudUid === uid) return false;
        if (!token) return C.mirrorFriendAction('add', target);
        const t = target.cloudUid;
        const ref = C.db.collection('friendships').doc(pairId(uid, t));
        const doc = () => ({ users: [uid, t], from: uid, to: t, status: 'accepted', qr: String(token), createdAt: Date.now(), updatedAt: Date.now() });
        try { await ref.set(doc()); return true; } catch (e) {}
        try { await ref.delete(); } catch (e) {}
        try { await ref.set(doc()); return true; } catch (e) { fsErr(e); }
        return C.mirrorFriendAction('add', target);
      };
    })();

    // v2.69.0 Auto-learn""")

# ---------- QR: ใส่ uid Cloud + รหัสลับ ----------
rep("""        uid: cu.id
      });
      if (cu.bio) params.set('bio', String(cu.bio).slice(0, 80));""", """        uid: cu.id
      });
      if (cu.cloudUid && window.YukoCloud && window.YukoCloud.ensureQrToken) { // v2.86.0 เพื่อนสองฝั่งผ่าน Cloud
        params.set('cu', cu.cloudUid);
        const __ct = window.YukoCloud.ensureQrToken();
        if (__ct) params.set('ct', __ct);
      }
      if (cu.bio) params.set('bio', String(cu.bio).slice(0, 80));""")

rep("""      let un = '', name = '', uid = '', bio = '', avUrl = '';
      const isUrl = /^https?:/i.test(txt);""", """      let un = '', name = '', uid = '', bio = '', avUrl = '', cuid = '', ctok = '';
      const isUrl = /^https?:/i.test(txt);""")
rep("""          avUrl = (u.searchParams.get('av') || '').trim();
        } else {""", """          avUrl = (u.searchParams.get('av') || '').trim();
          cuid = (u.searchParams.get('cu') || '').trim(); // v2.86.0
          ctok = (u.searchParams.get('ct') || '').trim();
        } else {""")
rep("""      let target = state.users.find(x => (uid && x.id === uid) || String(x.username || '').toLowerCase() === lowerUn);""",
    """      let target = state.users.find(x => (cuid && x.cloudUid === cuid) || (uid && x.id === uid) || String(x.username || '').toLowerCase() === lowerUn);""")
rep("""      ensureFriendArrays(cu);
      ensureFriendArrays(target);
      // สแกน QR ต่อหน้า = ยินยอมทั้งสองฝ่าย จึงเป็นเพื่อนกันทันที""", """      if (cuid && target.id !== cu.id && cuid !== cu.cloudUid) target.cloudUid = cuid; // v2.86.0
      ensureFriendArrays(cu);
      ensureFriendArrays(target);
      // สแกน QR ต่อหน้า = ยินยอมทั้งสองฝ่าย จึงเป็นเพื่อนกันทันที""")
rep("""      deduplicateUsers();
      saveState();
      if (typeof saveMemberRegistry === 'function') saveMemberRegistry();
      if (!already && typeof pushSystemNotification === 'function') {""", """      deduplicateUsers();
      saveState();
      if (typeof saveMemberRegistry === 'function') saveMemberRegistry();
      try { // v2.86.0 ให้อีกฝั่งเห็นด้วย (Cloud) — QR มีรหัส = เพื่อนทันที, @username = ส่งคำขอ
        if (window.YukoCloud && window.YukoCloud.friendViaQr) {
          if (target.cloudUid) window.YukoCloud.friendViaQr(target, ctok);
          else window.YukoCloud.mirrorFriendAction('add', target);
        }
      } catch (e) {}
      if (!already && typeof pushSystemNotification === 'function') {""")

# ---------- ปุ่มเพื่อน → Cloud ----------
rep("""        showToast('เลิกเป็นเพื่อนแล้วค่ะ', 'info');
      }
      saveState();""", """        showToast('เลิกเป็นเพื่อนแล้วค่ะ', 'info');
      }
      try { if (window.YukoCloud && window.YukoCloud.mirrorFriendAction) window.YukoCloud.mirrorFriendAction(action, target); } catch (e) {} // v2.86.0
      saveState();""")

rep("""    const APP_VERSION = '2.85.0';""", """    const APP_VERSION = '2.86.0';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.86.0', date: '2026-12-19', items: ['เพื่อนข้ามเครื่องจริง: สแกน QR ครั้งเดียว เป็นเพื่อนกันทั้งสองฝั่งทันที (อีกเครื่องเห็นเองภายในไม่กี่วินาที)', 'กดแอดเพื่อน / พิมพ์ @username → ส่งคำขอเป็นเพื่อนผ่าน Cloud อีกฝ่ายได้แจ้งเตือนแบบ realtime กดยืนยัน/ปฏิเสธได้', 'ยกเลิกคำขอ / เลิกเป็นเพื่อน อัปเดตทั้งสองฝั่ง', 'QR มีรหัสลับประจำบัญชี กันคนอื่นปลอมเป็นเพื่อนโดยไม่ได้สแกนจริง'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.86.0')
