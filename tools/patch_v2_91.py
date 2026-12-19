"""v2.91.0 — แชตส่วนตัวข้ามเครื่องผ่าน Cloud + แจ้งเตือนพร้อมเสียง — python3 tools/patch_v2_91.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

rep("const APP_VERSION = '2.90.8';", "const APP_VERSION = '2.91.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.91.0', date: '2026-12-20', items: ['แชตส่วนตัวกับเพื่อนส่งข้ามเครื่องได้แล้ว (เก็บผ่าน Cloud) ข้อความเข้าใหม่เด้งแจ้งเตือน มีเสียงและสั่น ตัวเลขแดงที่เมนูแชต ข้อความที่มาตอนปิดแอปจะแจ้งตอนเปิดแอป', 'ต้องอัปเดตกฎ Firestore (firestore.rules) อีกครั้งเพื่อเปิดใช้แชต'] },\n")

# ส่ง: ใส่ cid + ส่งขึ้น Cloud
rep("""      state.directChats[key].push({
        from: cu.id,
        to: activeDmPeerId,
        text: txt,
        sticker: stickerStr || undefined,
        image: pendingDmMedia ? pendingDmMedia.dataUrl : undefined,
        driveFileId: driveFileId || undefined,
        ts: Date.now()
      });""",
"""      const __dmMsg = {
        from: cu.id,
        to: activeDmPeerId,
        text: txt,
        sticker: stickerStr || undefined,
        image: pendingDmMedia ? pendingDmMedia.dataUrl : undefined,
        driveFileId: driveFileId || undefined,
        ts: Date.now()
      };
      try { if (window.YukoCloud && window.YukoCloud.dmSend) window.YukoCloud.dmSend(activeDmPeerId, __dmMsg); } catch (e) {} // v2.91 ส่งขึ้น Cloud (ใส่ cid ให้)
      state.directChats[key].push(__dmMsg);""")

# Cloud: ตัวฟัง + ส่ง
rep("""      C.stopFriendSync = function () {
        if (unsub) { try { unsub(); } catch (e) {} }
        unsub = null; listenUid = ''; firstSnap = true;
      };""",
"""      C.stopFriendSync = function () {
        if (unsub) { try { unsub(); } catch (e) {} }
        unsub = null; listenUid = ''; firstSnap = true;
        Object.keys(dmSubs).forEach(k => { try { dmSubs[k](); } catch (e) {} delete dmSubs[k]; });
      };

      // ===== v2.91 แชตส่วนตัวข้ามเครื่อง: chats/{uidเล็ก_uidใหญ่}/messages/{id} =====
      const dmSubs = {};
      function dmSeenGet(uid, pid) { try { return Number((JSON.parse(localStorage.getItem('yuko_dm_seen_' + uid) || '{}'))[pid] || 0); } catch (e) { return 0; } }
      function dmSeenSet(uid, pid, ts) { try { const o = JSON.parse(localStorage.getItem('yuko_dm_seen_' + uid) || '{}'); if (ts > (o[pid] || 0)) { o[pid] = ts; localStorage.setItem('yuko_dm_seen_' + uid, JSON.stringify(o)); } } catch (e) {} }
      C.dmSend = function (peerLocalId, msg) {
        const uid = myUid(); const peer = (state.users || []).find(x => x.id === peerLocalId);
        if (!uid || !peer || !peer.cloudUid || !C.db) return false;
        const pid = pairId(uid, peer.cloudUid);
        const ref = C.db.collection('chats').doc(pid).collection('messages').doc();
        msg.cid = ref.id;
        const body = { users: [uid, peer.cloudUid].sort(), from: uid, to: peer.cloudUid, text: String(msg.text || '').slice(0, 2000), ts: msg.ts || Date.now() };
        if (msg.sticker) body.sticker = String(msg.sticker).slice(0, 16);
        if (msg.image && String(msg.image).length < 600000) body.image = msg.image;
        ref.set(body).catch(e => { msg.failed = true; fsErr(e); });
        return true;
      };
      function dmListen(uid, other) {
        const pid = pairId(uid, other.cloudUid);
        if (dmSubs[pid]) return;
        dmSeenGet(uid, pid) || dmSeenSet(uid, pid, Date.now() - 1000); // ครั้งแรกบนเครื่องนี้: ไม่แจ้งเตือนของเก่า
        let first = true;
        dmSubs[pid] = C.db.collection('chats').doc(pid).collection('messages').orderBy('ts', 'desc').limit(60).onSnapshot(snap => {
          const cu = me(); if (!cu || cu.cloudUid !== uid) return;
          const peer = (state.users || []).find(x => x.cloudUid === other.cloudUid) || other;
          const key = dmRoomKey(cu.id, peer.id);
          if (!state.directChats || typeof state.directChats !== 'object') state.directChats = {};
          const arr = state.directChats[key] = Array.isArray(state.directChats[key]) ? state.directChats[key] : [];
          const seen = dmSeenGet(uid, pid);
          let added = 0, newIn = [], maxTs = seen;
          const docs = []; snap.forEach(d => docs.push(d)); docs.reverse();
          for (const d of docs) {
            const m = d.data() || {};
            if (arr.some(x => x.cid === d.id)) continue;
            const mine = m.from === uid;
            if (mine) { // ข้อความเราเองที่ส่งไว้ก่อนมี cid (เครื่องนี้) ให้จับคู่ด้วยเวลา
              const dup = arr.find(x => !x.cid && x.from === cu.id && x.ts === m.ts); if (dup) { dup.cid = d.id; continue; }
            }
            arr.push({ from: mine ? cu.id : peer.id, to: mine ? peer.id : cu.id, text: m.text || '', sticker: m.sticker || undefined, image: m.image || undefined, ts: m.ts || Date.now(), cid: d.id });
            added++;
            if (!mine && Number(m.ts || 0) > seen) newIn.push(m);
            maxTs = Math.max(maxTs, Number(m.ts || 0));
          }
          if (!added) { first = false; return; }
          arr.sort((a, b) => (a.ts || 0) - (b.ts || 0));
          if (arr.length > 500) arr.splice(0, arr.length - 500);
          dmSeenSet(uid, pid, maxTs);
          if (newIn.length) {
            const last = newIn[newIn.length - 1];
            const open = (typeof activeDmPeerId !== 'undefined' && activeDmPeerId === peer.id && document.getElementById('privateChatModal') && !document.getElementById('privateChatModal').classList.contains('hidden') && !document.hidden);
            if (open) { try { if (typeof playNotifBeep === 'function') playNotifBeep(); } catch (e) {} }
            else {
              if (!state.dmUnread || typeof state.dmUnread !== 'object') state.dmUnread = {};
              state.dmUnread[peer.id] = (Number(state.dmUnread[peer.id]) || 0) + newIn.length;
              const nm = peer.displayName || peer.username;
              const txt = last.sticker ? last.sticker : (last.text || (last.image ? '📷 ส่งรูปภาพ' : 'ข้อความใหม่'));
              if (typeof pushSystemNotification === 'function') pushSystemNotification({ type: 'chat', toUserId: cu.id, fromId: peer.id, fromName: nm, fromAvatar: peer.avatar || '', title: newIn.length > 1 ? `${nm} ส่งข้อความ ${newIn.length} ข้อความ` : `${nm}`, body: txt, playSound: true });
            }
          }
          try { saveState(); } catch (e) {}
          ['updateDmUnreadBadge', 'renderPrivateChat', 'renderFriendsChatTab'].forEach(fn => { try { if (typeof window[fn] === 'function') window[fn](); } catch (e) {} });
          first = false;
        }, fsErr);
      }
      C.dmSyncFriends = function () { // เรียกหลังซิงก์เพื่อน: ฟังแชตของทุกคนที่เป็นเพื่อนกันแล้ว
        const uid = myUid(); const cu = me(); if (!uid || !cu) return;
        const friendUids = [];
        (state.users || []).forEach(u => { if (u.cloudUid && Array.isArray(cu.friends) && cu.friends.includes(u.id)) friendUids.push(u); });
        const want = new Set(friendUids.map(u => pairId(uid, u.cloudUid)));
        Object.keys(dmSubs).forEach(k => { if (!want.has(k)) { try { dmSubs[k](); } catch (e) {} delete dmSubs[k]; } });
        friendUids.forEach(u => dmListen(uid, u));
      };""")

# หลังซิงก์เพื่อนทุกครั้ง → ตั้งตัวฟังแชต
rep("""        try { localStorage.setItem(seenKey, String(Date.now())); } catch (e) {}
        if (changed) rerender();""",
"""        try { localStorage.setItem(seenKey, String(Date.now())); } catch (e) {}
        if (changed) rerender();
        try { C.dmSyncFriends(); } catch (e) {} // v2.91""")
open(path, 'w', encoding='utf-8').write(s)

# rules
r = open('firestore.rules', encoding='utf-8').read()
old = "    match /adminLog/{id} {"
assert r.count(old) == 1
r = r.replace(old, """    // v2.91 แชตส่วนตัว: เฉพาะสองคนในห้อง (pid = uidเล็ก_uidใหญ่) และต้องเป็นเพื่อนที่ยอมรับแล้ว
    match /chats/{pid}/messages/{mid} {
      allow read: if signedIn() && request.auth.uid in pid.split('_');
      allow create: if signedIn() && inc().from == request.auth.uid && inc().to is string && inc().to != inc().from
        && pid == (inc().from < inc().to ? inc().from + '_' + inc().to : inc().to + '_' + inc().from)
        && inc().users.size() == 2 && inc().from in inc().users && inc().to in inc().users
        && (!('text' in inc()) || inc().text.size() <= 2000)
        && exists(/databases/$(database)/documents/friendships/$(pid))
        && get(/databases/$(database)/documents/friendships/$(pid)).data.status == 'accepted';
      allow update: if false;
      allow delete: if signedIn() && resource.data.from == request.auth.uid;
    }
    match /adminLog/{id} {""")
open('firestore.rules', 'w', encoding='utf-8').write(r)
print('ok')
