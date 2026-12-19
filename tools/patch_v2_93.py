"""v2.93.0 — โทรเสียง/วิดีโอคอลจริงระหว่างเพื่อน (WebRTC + สัญญาณผ่าน Firestore) — python3 tools/patch_v2_93.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

rep("const APP_VERSION = '2.92.0';", "const APP_VERSION = '2.93.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.93.0', date: '2026-12-20', items: ['โทรเสียงและวิดีโอคอลหาเพื่อนได้จริงในแอป (ต่อกันตรงผ่าน WebRTC): สายเรียกเข้าขึ้นหน้าจอเต็มพร้อมเสียงเรียกและสั่น มีปุ่มรับ/วางสาย ปิดไมค์ ปิดกล้อง และตัวจับเวลา ไม่ต้องพึ่งเว็บภายนอก', 'สายที่ไม่ได้รับขึ้นในแจ้งเตือน', 'ต้อง Publish กฎ Firestore อีกครั้ง (เพิ่มส่วน calls)'] },\n")

# ---------- หน้าจอโทร ----------
rep("""  <!-- Bottom Sheet: Profile Avatar Action Menu""",
"""  <!-- v2.93.0 หน้าจอโทร/วิดีโอคอล -->
  <div id="callOverlay" class="hidden fixed inset-0 z-[9700] bg-slate-950 flex flex-col">
    <video id="callRemoteVideo" autoplay playsinline class="absolute inset-0 w-full h-full object-cover bg-slate-950"></video>
    <div class="relative z-10 flex flex-col items-center text-white" style="padding-top:max(env(safe-area-inset-top),40px)">
      <img id="callPeerAvatar" src="" alt="" class="w-28 h-28 rounded-full object-cover border-2 border-white/40 bg-slate-800" />
      <div id="callPeerName" class="mt-3 text-xl font-extrabold drop-shadow"></div>
      <div id="callStatus" class="text-sm text-white/85 mt-1 drop-shadow"></div>
    </div>
    <video id="callLocalVideo" muted autoplay playsinline class="hidden absolute z-10 right-3 w-24 h-36 object-cover rounded-xl border border-white/50 bg-slate-800" style="top:max(env(safe-area-inset-top),14px)"></video>
    <div class="relative z-10 mt-auto flex items-center justify-center gap-4" style="padding-bottom:max(env(safe-area-inset-bottom),32px)">
      <button type="button" id="callBtnMute" class="hidden w-14 h-14 rounded-full bg-white/20 border border-white/40 text-white text-xl">🎤</button>
      <button type="button" id="callBtnCam" class="hidden w-14 h-14 rounded-full bg-white/20 border border-white/40 text-white text-xl">📷</button>
      <button type="button" id="callBtnDecline" class="hidden w-16 h-16 rounded-full bg-rose-600 text-white text-2xl shadow-lg">✕</button>
      <button type="button" id="callBtnEnd" class="hidden w-16 h-16 rounded-full bg-rose-600 text-white text-2xl shadow-lg">📞</button>
      <button type="button" id="callBtnAccept" class="hidden w-16 h-16 rounded-full bg-emerald-500 text-white text-2xl shadow-lg">📞</button>
    </div>
  </div>

  <!-- Bottom Sheet: Profile Avatar Action Menu""")

# ---------- ตรรกะโทร ----------
rep("""      // ===== v2.91.1 โพสต์บน Cloud:""",
"""      // ===== v2.93.0 โทรเสียง/วิดีโอคอล: calls/{id} + calls/{id}/ice/{auto} (WebRTC) =====
      const CALL = { id: '', pc: null, stream: null, unsubs: [], role: '', peer: null, type: 'video', iceQ: [], rIce: [], docReady: false, ring: null, tmr: null, t0: 0, tick: null, incomingListen: null, seenRing: {} };
      const ICE_CFG = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }] };
      const $c = (id) => document.getElementById(id);
      function callShow(mode) { // incoming | calling | active
        const o = $c('callOverlay'); if (!o) return;
        o.classList.remove('hidden');
        const vis = (id, on) => $c(id) && $c(id).classList.toggle('hidden', !on);
        vis('callBtnAccept', mode === 'incoming'); vis('callBtnDecline', mode === 'incoming');
        vis('callBtnEnd', mode !== 'incoming'); vis('callBtnMute', mode === 'active'); vis('callBtnCam', mode === 'active' && CALL.type === 'video');
        if ($c('callPeerName') && CALL.peer) $c('callPeerName').textContent = CALL.peer.displayName || CALL.peer.username;
        if ($c('callPeerAvatar') && CALL.peer) $c('callPeerAvatar').src = CALL.peer.avatar || (typeof makeInitialsAvatar === 'function' ? makeInitialsAvatar(CALL.peer.displayName || CALL.peer.username) : '');
      }
      function callStatus(t) { if ($c('callStatus')) $c('callStatus').textContent = t; }
      function ringStart() { ringStop(); const f = () => { try { if (typeof playFriendReqChime === 'function') playFriendReqChime(); } catch (e) {} try { if (navigator.vibrate) navigator.vibrate([400, 200, 400]); } catch (e) {} }; f(); CALL.ring = setInterval(f, 2600); }
      function ringStop() { if (CALL.ring) { clearInterval(CALL.ring); CALL.ring = null; } try { if (navigator.vibrate) navigator.vibrate(0); } catch (e) {} }
      function callCleanup() {
        ringStop(); clearTimeout(CALL.tmr); clearInterval(CALL.tick);
        CALL.unsubs.forEach(f => { try { f(); } catch (e) {} }); CALL.unsubs = [];
        if (CALL.stream) { CALL.stream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} }); }
        if (CALL.pc) { try { CALL.pc.close(); } catch (e) {} }
        CALL.pc = null; CALL.stream = null; CALL.id = ''; CALL.role = ''; CALL.iceQ = []; CALL.rIce = []; CALL.docReady = false;
        ['callRemoteVideo', 'callLocalVideo'].forEach(id => { const v = $c(id); if (v) { v.srcObject = null; } });
        $c('callLocalVideo') && $c('callLocalVideo').classList.add('hidden');
        $c('callOverlay') && $c('callOverlay').classList.add('hidden');
      }
      async function callMedia(type) {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof RTCPeerConnection === 'undefined') throw new Error('unsupported');
        return navigator.mediaDevices.getUserMedia({ audio: true, video: type === 'video' ? { facingMode: 'user' } : false });
      }
      function callMakePc(ref, uid) {
        const pc = new RTCPeerConnection(ICE_CFG); CALL.pc = pc;
        CALL.stream.getTracks().forEach(t => pc.addTrack(t, CALL.stream));
        pc.ontrack = (e) => { const v = $c('callRemoteVideo'); if (v && e.streams[0]) { v.srcObject = e.streams[0]; v.play && v.play().catch(() => {}); } };
        pc.onicecandidate = (e) => { if (!e.candidate) return; const c = JSON.stringify(e.candidate); if (!CALL.docReady) CALL.iceQ.push(c); else ref.collection('ice').add({ from: uid, c, ts: Date.now() }).catch(() => {}); };
        pc.onconnectionstatechange = () => {
          if (pc.connectionState === 'connected') { ringStop(); clearTimeout(CALL.tmr); CALL.t0 = Date.now(); callShow('active'); clearInterval(CALL.tick); CALL.tick = setInterval(() => { const sec = Math.floor((Date.now() - CALL.t0) / 1000); callStatus(String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0')); }, 500); }
          else if (pc.connectionState === 'failed') { showToast('เชื่อมต่อสายไม่ได้ (เครือข่ายอาจบล็อก) ลองใหม่อีกครั้งค่ะ', 'warn'); C.callEnd(); }
        };
        return pc;
      }
      function callListenIce(ref, uid) {
        CALL.unsubs.push(ref.collection('ice').onSnapshot(snap => {
          snap.docChanges().forEach(ch => {
            if (ch.type !== 'added') return; const d = ch.doc.data() || {}; if (d.from === uid) return;
            let cand; try { cand = JSON.parse(d.c); } catch (e) { return; }
            if (CALL.pc && CALL.pc.remoteDescription) CALL.pc.addIceCandidate(cand).catch(() => {}); else CALL.rIce.push(cand);
          });
        }, fsErr));
      }
      function callFlushRemote() { const q = CALL.rIce; CALL.rIce = []; q.forEach(c => { try { CALL.pc.addIceCandidate(c).catch(() => {}); } catch (e) {} }); }
      C.callBusy = () => Boolean(CALL.id);
      // คืน true = จัดการแล้ว (เริ่มสายผ่าน Cloud) / false = ใช้ไม่ได้ ให้ใช้วิธีสำรอง
      C.callStart = async function (peerLocalId, type) {
        const uid = myUid(), cu = me(); const peer = (state.users || []).find(x => x.id === peerLocalId);
        if (!uid || !cu || !peer || !peer.cloudUid || !C.db || typeof RTCPeerConnection === 'undefined' || !navigator.mediaDevices) return false;
        if (CALL.id) { showToast('กำลังอยู่ในสายค่ะ', 'warn'); return true; }
        CALL.peer = peer; CALL.type = type === 'voice' ? 'voice' : 'video'; CALL.role = 'caller';
        const ref = C.db.collection('calls').doc(); CALL.id = ref.id;
        callShow('calling'); callStatus('กำลังเรียก...');
        try { CALL.stream = await callMedia(CALL.type); } catch (e) { callCleanup(); showToast('เปิดไมค์/กล้องไม่ได้ — อนุญาตสิทธิ์ในเบราว์เซอร์ก่อนค่ะ', 'warn'); return true; }
        if (CALL.type === 'video') { const lv = $c('callLocalVideo'); if (lv) { lv.srcObject = CALL.stream; lv.classList.remove('hidden'); } }
        const pc = callMakePc(ref, uid);
        try {
          const offer = await pc.createOffer(); await pc.setLocalDescription(offer);
          await ref.set({ users: [uid, peer.cloudUid].sort(), caller: uid, callee: peer.cloudUid, type: CALL.type, status: 'ringing', offer: { type: offer.type, sdp: offer.sdp }, ts: Date.now() });
        } catch (e) { fsErr(e); callCleanup(); showToast('เริ่มสายไม่ได้ (ต้องเป็นเพื่อนกันและกฎ Firestore ต้องอัปเดตแล้ว)', 'warn'); return true; }
        CALL.docReady = true; CALL.iceQ.splice(0).forEach(c => ref.collection('ice').add({ from: uid, c, ts: Date.now() }).catch(() => {}));
        callListenIce(ref, uid);
        CALL.unsubs.push(ref.onSnapshot(async snap => {
          const d = snap.data(); if (!d || CALL.id !== ref.id) return;
          if (d.answer && CALL.pc && !CALL.pc.remoteDescription) { try { await CALL.pc.setRemoteDescription(d.answer); callFlushRemote(); callStatus('กำลังเชื่อมต่อ...'); } catch (e) {} }
          if (['declined', 'ended', 'missed'].includes(d.status)) { if (d.status === 'declined') showToast('อีกฝ่ายปฏิเสธสาย', 'info'); callCleanup(); }
        }, fsErr));
        ringStart(); // เสียงรอสายฝั่งผู้โทร
        CALL.tmr = setTimeout(() => { if (CALL.id === ref.id && CALL.pc && !CALL.pc.remoteDescription) { ref.update({ status: 'missed' }).catch(() => {}); showToast('ไม่มีคนรับสาย', 'info'); callCleanup(); } }, 45000);
        return true;
      };
      C.callAnswer = async function () {
        const inc = CALL.incoming; const uid = myUid(); if (!inc || !uid) return;
        ringStop(); CALL.incoming = null;
        const ref = C.db.collection('calls').doc(inc.id); CALL.id = inc.id; CALL.role = 'callee'; CALL.type = inc.type; CALL.peer = inc.peer;
        callShow('calling'); callStatus('กำลังเชื่อมต่อ...');
        try { CALL.stream = await callMedia(CALL.type); } catch (e) { ref.update({ status: 'declined' }).catch(() => {}); callCleanup(); showToast('เปิดไมค์/กล้องไม่ได้ — อนุญาตสิทธิ์ก่อนค่ะ', 'warn'); return; }
        if (CALL.type === 'video') { const lv = $c('callLocalVideo'); if (lv) { lv.srcObject = CALL.stream; lv.classList.remove('hidden'); } }
        try {
          const snap = await ref.get(); const d = snap.data();
          if (!d || d.status !== 'ringing') { callCleanup(); showToast('สายนี้สิ้นสุดแล้ว', 'info'); return; }
          const pc = callMakePc(ref, uid); CALL.docReady = true;
          callListenIce(ref, uid);
          await pc.setRemoteDescription(d.offer); callFlushRemote();
          const ans = await pc.createAnswer(); await pc.setLocalDescription(ans);
          await ref.update({ answer: { type: ans.type, sdp: ans.sdp }, status: 'accepted', answeredAt: Date.now() });
          CALL.unsubs.push(ref.onSnapshot(s2 => { const x = s2.data(); if (x && ['ended', 'declined', 'missed'].includes(x.status)) callCleanup(); }, fsErr));
        } catch (e) { fsErr(e); callCleanup(); showToast('รับสายไม่สำเร็จค่ะ', 'warn'); }
      };
      C.callDecline = function () {
        const inc = CALL.incoming; if (!inc) return; CALL.incoming = null; ringStop();
        try { C.db.collection('calls').doc(inc.id).update({ status: 'declined' }).catch(() => {}); } catch (e) {}
        callCleanup();
      };
      C.callEnd = function () {
        if (CALL.incoming) return C.callDecline();
        const id = CALL.id; if (id) { try { C.db.collection('calls').doc(id).update({ status: 'ended', endedAt: Date.now() }).catch(() => {}); } catch (e) {} }
        callCleanup();
      };
      function callListenIncoming(uid) {
        if (CALL.incomingListen) return;
        CALL.incomingListen = C.db.collection('calls').where('users', 'array-contains', uid).where('status', '==', 'ringing').onSnapshot(snap => {
          snap.docChanges().forEach(ch => {
            const d = ch.doc.data() || {}; if (d.callee !== uid) return;
            if (ch.type === 'added') {
              if (Date.now() - Number(d.ts || 0) > 45000 || CALL.seenRing[ch.doc.id]) return;
              CALL.seenRing[ch.doc.id] = 1;
              if (CALL.id || CALL.incoming) { C.db.collection('calls').doc(ch.doc.id).update({ status: 'declined' }).catch(() => {}); return; }
              const peer = (state.users || []).find(x => x.cloudUid === d.caller);
              (peer ? Promise.resolve(peer) : localUserForUid(d.caller, false)).then(p => {
                if (!p || CALL.id || CALL.incoming) return;
                CALL.incoming = { id: ch.doc.id, peer: p, type: d.type === 'voice' ? 'voice' : 'video' }; CALL.peer = p; CALL.type = CALL.incoming.type;
                callShow('incoming'); callStatus(CALL.type === 'voice' ? 'โทรเสียงเข้า...' : 'วิดีโอคอลเข้า...'); ringStart();
                try { if (typeof Notification !== 'undefined' && Notification.permission === 'granted' && document.hidden) new Notification((p.displayName || p.username) + ' กำลังโทรหาคุณ', { body: CALL.type === 'voice' ? 'โทรเสียง' : 'วิดีโอคอล', icon: p.avatar || undefined }); } catch (e) {}
              }).catch(() => {});
            } else if (ch.type === 'removed' && CALL.incoming && CALL.incoming.id === ch.doc.id) { // ผู้โทรวางก่อนรับ → สายที่ไม่ได้รับ
              const p = CALL.incoming.peer; CALL.incoming = null; callCleanup();
              if (typeof pushSystemNotification === 'function') pushSystemNotification({ type: 'call', toUserId: (me() || {}).id, fromId: p.id, fromName: p.displayName || p.username, fromAvatar: p.avatar || '', title: 'สายที่ไม่ได้รับ', body: (p.displayName || p.username) + ' โทรหาคุณ', playSound: false });
            }
          });
        }, fsErr);
      }
      window.addEventListener('DOMContentLoaded', () => {});
      $c('callBtnAccept') && $c('callBtnAccept').addEventListener('click', () => C.callAnswer());
      $c('callBtnDecline') && $c('callBtnDecline').addEventListener('click', () => C.callDecline());
      $c('callBtnEnd') && $c('callBtnEnd').addEventListener('click', () => C.callEnd());
      $c('callBtnMute') && $c('callBtnMute').addEventListener('click', (e) => { if (!CALL.stream) return; const t = CALL.stream.getAudioTracks()[0]; if (t) { t.enabled = !t.enabled; e.currentTarget.textContent = t.enabled ? '🎤' : '🔇'; e.currentTarget.classList.toggle('bg-rose-600', !t.enabled); } });
      $c('callBtnCam') && $c('callBtnCam').addEventListener('click', (e) => { if (!CALL.stream) return; const t = CALL.stream.getVideoTracks()[0]; if (t) { t.enabled = !t.enabled; e.currentTarget.textContent = t.enabled ? '📷' : '🚫'; e.currentTarget.classList.toggle('bg-rose-600', !t.enabled); } });

      // ===== v2.91.1 โพสต์บน Cloud:""")
rep("""        try { C.stopPostSync(); } catch (e) {}
      };""", """        try { C.stopPostSync(); } catch (e) {}
        if (CALL.incomingListen) { try { CALL.incomingListen(); } catch (e) {} CALL.incomingListen = null; }
        if (CALL.id || CALL.incoming) { try { callCleanup(); } catch (e) {} CALL.incoming = null; }
      };""")
rep("""        try { C.startPostSync(); } catch (e) {} // v2.91.1
""", """        try { C.startPostSync(); } catch (e) {} // v2.91.1
        try { callListenIncoming(uid); } catch (e) {} // v2.93.0
""")

# ปุ่มโทรในแชต: ใช้ WebRTC ก่อน ถ้าไม่ได้ค่อยใช้วิธีเดิม
rep("""      const room = 'yuko_dm_' + dmRoomKey(cu.id, activeDmPeerId).slice(0, 24);
      const wrap = document.getElementById('dmCallWrap');""",
"""      try { // v2.93.0 โทรจริงผ่าน WebRTC (ต้องล็อกอิน Cloud ทั้งสองฝั่ง)
        if (window.YukoCloud && window.YukoCloud.callStart) {
          const pr = window.YukoCloud.callStart(activeDmPeerId, mode);
          pr.then(handled => { if (!handled) startDmCallFallback(mode, cu); });
          return;
        }
      } catch (e) {}
      startDmCallFallback(mode, cu);
    }
    function startDmCallFallback(mode, cu) {
      const room = 'yuko_dm_' + dmRoomKey(cu.id, activeDmPeerId).slice(0, 24);
      const wrap = document.getElementById('dmCallWrap');""")
open(path, 'w', encoding='utf-8').write(s)

r = open('firestore.rules', encoding='utf-8').read()
old = "    match /adminLog/{id} {"
assert r.count(old) == 1
r = r.replace(old, """    // v2.93.0 โทร/วิดีโอคอล (สัญญาณ WebRTC): เฉพาะสองคน และต้องเป็นเพื่อนที่ยอมรับแล้ว
    match /calls/{cid} {
      allow read: if signedIn() && request.auth.uid in resource.data.users;
      allow create: if signedIn() && inc().caller == request.auth.uid && inc().callee is string && inc().callee != inc().caller
        && inc().users.size() == 2 && inc().caller in inc().users && inc().callee in inc().users && inc().status == 'ringing'
        && exists(/databases/$(database)/documents/friendships/$(inc().caller < inc().callee ? inc().caller + '_' + inc().callee : inc().callee + '_' + inc().caller))
        && get(/databases/$(database)/documents/friendships/$(inc().caller < inc().callee ? inc().caller + '_' + inc().callee : inc().callee + '_' + inc().caller)).data.status == 'accepted';
      allow update: if signedIn() && request.auth.uid in resource.data.users && inc().users == resource.data.users;
      allow delete: if false;
      match /ice/{iid} {
        allow read: if signedIn() && request.auth.uid in get(/databases/$(database)/documents/calls/$(cid)).data.users;
        allow create: if signedIn() && inc().from == request.auth.uid && request.auth.uid in get(/databases/$(database)/documents/calls/$(cid)).data.users;
      }
    }
    match /adminLog/{id} {""")
open('firestore.rules', 'w', encoding='utf-8').write(r)
print('ok')
