      // ===== v2.185 ไลฟ์สดผ่านระบบของเรา: lives/{hostUid} + chat + sig (WebRTC เจ้าของไลฟ์ → ผู้ชมโดยตรง) =====
      const LV_MAX = 8;
      const LV = { open: false, host: false, hid: '', hdoc: null, stream: null, pcs: {}, unsubs: [], rec: null, chunks: [], recOk: true, hbT: 0, joinTs: 0, tapN: 0, tapT: 0, mic: true, cam: true, facing: 'user', pc: null, rIce: [], live: false, stripUn: null, lastStrip: [], vTmr: 0, started: 0 };
      const LV_STK = ['🥰', '😍', '🤩', '🎉', '💖', '🌹', '🦄', '👑', '🔥', '💯', '🍀', '🎈', '🧸', '🍓', '🐱', '✨'];
      const LV_RE = ['❤️', '🔥', '😂', '👏', '😮', '😭'];
      const lvQ = (id) => document.getElementById(id);
      const lvEsc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
      const lvRef = (hid) => C.db.collection('lives').doc(hid);
      function lvStyle() {
        if (lvQ('rwLiveCss')) return;
        const st = document.createElement('style'); st.id = 'rwLiveCss';
        st.textContent = `
        @keyframes rwFloat{0%{transform:translate(0,0) scale(.5);opacity:0}12%{opacity:1;transform:translate(0,-30px) scale(1.15)}100%{transform:translate(var(--dx),-300px) scale(1.5) rotate(var(--rot));opacity:0}}
        @keyframes rwPop{0%{transform:translate(-50%,0) scale(0);opacity:0}25%{transform:translate(-50%,-30px) scale(1.5);opacity:1}60%{transform:translate(-50%,-70px) scale(1.2);opacity:1}100%{transform:translate(-50%,-190px) scale(1.7);opacity:0}}
        @keyframes rwIn{from{transform:translateY(14px);opacity:0}to{transform:none;opacity:1}}
        @keyframes rwPulse{0%,100%{box-shadow:0 0 0 0 rgba(244,63,94,.6)}50%{box-shadow:0 0 0 10px rgba(244,63,94,0)}}
        .rw-fx{position:absolute;font-size:32px;pointer-events:none;animation:rwFloat 1.8s ease-out forwards;will-change:transform,opacity;filter:drop-shadow(0 2px 6px rgba(0,0,0,.4))}
        .rw-stk{position:absolute;left:50%;bottom:32%;text-align:center;pointer-events:none;animation:rwPop 2.3s ease-out forwards;font-size:74px;line-height:1;filter:drop-shadow(0 6px 14px rgba(0,0,0,.5))}
        .rw-stk small{display:block;font-size:12px;font-weight:800;color:#fff;margin-top:4px;text-shadow:0 1px 6px #000}
        .rw-msg{animation:rwIn .25s ease-out;background:rgba(0,0,0,.38);backdrop-filter:blur(6px);border-radius:16px;padding:5px 10px;font-size:13px;line-height:1.35;max-width:88%;width:fit-content;color:#fff;word-break:break-word}
        .rw-msg b{color:#7dd3fc;margin-right:5px}.rw-msg.sys{background:rgba(255,255,255,.14);color:#e2e8f0;font-size:11px}
        .rw-live-btn{height:44px;min-width:44px;border-radius:999px;background:rgba(255,255,255,.16);backdrop-filter:blur(8px);color:#fff;font-weight:800;font-size:18px;display:inline-flex;align-items:center;justify-content:center;padding:0 12px;transition:transform .12s}
        .rw-live-btn:active{transform:scale(.88)}
        #rwLiveGo{animation:rwPulse 1.6s infinite}
        #rwLive.rw-viewer .rw-hostonly{display:none!important}#rwLive:not(.rw-viewer) .rw-vieweronly{display:none!important}
        #rwLive:not(.rw-on) .rw-onlive{display:none!important}#rwLive.rw-on .rw-setup{display:none!important}
        .rw-strip-card{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:8px 12px 8px 8px;border-radius:999px;background:linear-gradient(135deg,rgba(244,63,94,.28),rgba(168,85,247,.28));border:1px solid rgba(244,63,94,.5);color:#fff;font-size:12px;font-weight:700}`;
        document.head.appendChild(st);
      }
      function lvBuild() {
        if (lvQ('rwLive')) return;
        lvStyle();
        const d = document.createElement('div'); d.id = 'rwLive'; d.className = 'hidden fixed inset-0 bg-black text-white select-none'; d.style.cssText = 'z-index:9150;touch-action:manipulation';
        d.innerHTML = `
          <video id="rwLiveVid" autoplay playsinline muted class="absolute inset-0 w-full h-full object-cover bg-slate-950"></video>
          <div class="absolute inset-0 pointer-events-none" style="background:linear-gradient(180deg,rgba(0,0,0,.55),transparent 28%,transparent 55%,rgba(0,0,0,.78))"></div>
          <div id="rwLiveWait" class="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-8 pointer-events-none"><div class="text-5xl animate-pulse">📡</div><div id="rwLiveWaitTx" class="text-sm text-slate-300">กำลังเชื่อมต่อ...</div></div>
          <div id="rwLiveTap" class="absolute inset-0"></div>
          <div id="rwLiveFx" class="absolute inset-0 overflow-hidden pointer-events-none"></div>
          <div class="absolute left-0 right-0 flex items-center gap-2 px-3" style="top:max(env(safe-area-inset-top),12px)">
            <div class="flex items-center gap-2 rounded-full bg-black/40 backdrop-blur px-2.5 py-1.5 min-w-0">
              <span id="rwLiveAv" class="w-8 h-8 rounded-full bg-gradient-to-br from-fuchsia-500 to-rose-500 flex items-center justify-center text-sm font-black shrink-0">R</span>
              <div class="min-w-0"><div id="rwLiveHost" class="text-[13px] font-extrabold truncate max-w-[34vw]">ไลฟ์สด</div><div id="rwLiveTitle" class="text-[10px] text-slate-300 truncate max-w-[34vw]"></div></div>
            </div>
            <span id="rwLiveBadge" class="rw-onlive px-2.5 py-1 rounded-full bg-rose-600 text-[11px] font-black tracking-wider">● LIVE</span>
            <span id="rwLiveCnt" class="rw-onlive px-2.5 py-1 rounded-full bg-black/45 text-[11px] font-bold">👁 0</span>
            <button type="button" id="rwLiveClose" class="ml-auto w-10 h-10 rounded-full bg-black/45 text-lg font-bold">✕</button>
          </div>
          <div class="rw-setup rw-hostonly absolute left-0 right-0 px-5 space-y-3" style="bottom:max(env(safe-area-inset-bottom),20px)">
            <div class="text-center text-lg font-black">📹 เตรียมไลฟ์สด</div>
            <input id="rwLiveTitleIn" maxlength="60" placeholder="ตั้งชื่อไลฟ์ (ไม่ใส่ก็ได้)" class="w-full h-12 rounded-2xl bg-white/15 backdrop-blur px-4 text-sm text-white placeholder-slate-300 outline-none border border-white/20">
            <div class="flex items-center justify-center gap-3">
              <button type="button" id="rwLiveFlip" class="rw-live-btn">🔄</button>
              <button type="button" id="rwLiveMic" class="rw-live-btn">🎙️</button>
              <button type="button" id="rwLiveCamB" class="rw-live-btn">📷</button>
            </div>
            <button type="button" id="rwLiveGo" class="w-full h-14 rounded-full bg-gradient-to-r from-rose-500 to-fuchsia-600 text-white text-lg font-black tracking-wide">🔴 เริ่มไลฟ์สด</button>
            <div class="text-[10px] text-center text-slate-300 leading-relaxed">ผู้ชมเชื่อมต่อตรงกับเครื่องคุณ (สูงสุด ${LV_MAX} คนพร้อมกัน) • ห้ามเนื้อหาผิดกฎหมาย/อนาจาร ตามข้อกำหนด RealWorld</div>
          </div>
          <div class="rw-onlive absolute left-0 right-0 px-3 space-y-2" style="bottom:max(env(safe-area-inset-bottom),10px)">
            <div id="rwLiveChat" class="space-y-1 overflow-hidden flex flex-col justify-end" style="max-height:34vh;-webkit-mask-image:linear-gradient(to bottom,transparent,#000 30%)"></div>
            <div id="rwLiveTray" class="hidden grid grid-cols-8 gap-1 rounded-2xl bg-black/55 backdrop-blur p-2"></div>
            <div class="flex items-center gap-2">
              <input id="rwLiveIn" maxlength="150" placeholder="พิมพ์คอมเมนต์..." class="flex-1 min-w-0 h-11 rounded-full bg-white/15 backdrop-blur px-4 text-[14px] text-white placeholder-slate-300 outline-none border border-white/20">
              <button type="button" id="rwLiveSend" class="rw-live-btn" style="background:#0ea5e9">➤</button>
              <button type="button" id="rwLiveStk" class="rw-live-btn">🎁</button>
              <button type="button" id="rwLiveHeart" class="rw-live-btn" style="background:linear-gradient(135deg,#f43f5e,#ec4899);font-size:22px">❤️</button>
            </div>
            <div id="rwLiveRe" class="flex items-center justify-center gap-2"></div>
            <div class="rw-hostonly flex items-center justify-center gap-3 pt-1">
              <button type="button" id="rwLiveFlip2" class="rw-live-btn">🔄</button>
              <button type="button" id="rwLiveMic2" class="rw-live-btn">🎙️</button>
              <button type="button" id="rwLiveCam2" class="rw-live-btn">📷</button>
              <button type="button" id="rwLiveStop" class="h-11 px-6 rounded-full bg-rose-600 text-white font-black text-sm">⏹ หยุดไลฟ์</button>
            </div>
          </div>`;
        document.body.appendChild(d);
        lvQ('rwLiveTray').innerHTML = LV_STK.map(s => `<button type="button" data-lvstk="${s}" class="text-2xl h-10 rounded-xl active:scale-75 transition">${s}</button>`).join('');
        lvQ('rwLiveRe').innerHTML = LV_RE.map(s => `<button type="button" data-lvre="${s}" class="w-11 h-11 rounded-full bg-black/35 backdrop-blur text-xl active:scale-75 transition">${s}</button>`).join('');
        d.addEventListener('click', lvClick);
        lvQ('rwLiveTap').addEventListener('pointerdown', (e) => { lvTap(e.clientX, e.clientY); });
        lvQ('rwLiveIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); lvSendText(); } });
      }
      function lvFx(em, x, y, big) {
        const fx = lvQ('rwLiveFx'); if (!fx) return;
        if (big) { const s = document.createElement('div'); s.className = 'rw-stk'; s.innerHTML = lvEsc(em) + (big === true ? '' : '<small>' + lvEsc(big) + '</small>'); fx.appendChild(s); setTimeout(() => s.remove(), 2400); return; }
        const e = document.createElement('div'); e.className = 'rw-fx'; e.textContent = em;
        const W = fx.clientWidth || 360, H = fx.clientHeight || 640;
        e.style.left = Math.max(8, Math.min(W - 40, (x == null ? W - 60 - Math.random() * 30 : x - 16))) + 'px';
        e.style.top = Math.max(60, Math.min(H - 60, (y == null ? H - 120 : y - 16))) + 'px';
        e.style.setProperty('--dx', (Math.random() * 90 - 45) + 'px'); e.style.setProperty('--rot', (Math.random() * 50 - 25) + 'deg');
        fx.appendChild(e); setTimeout(() => e.remove(), 1900);
        while (fx.childElementCount > 70) fx.firstChild.remove();
      }
      function lvTap(x, y) {
        if (!LV.live && LV.host) return;
        lvFx('❤️', x, y); LV.tapN++;
        try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
        if (!LV.tapT) LV.tapT = setTimeout(() => { const n = LV.tapN; LV.tapN = 0; LV.tapT = 0; if (n > 0) lvPost('react', '❤️', n); }, 800);
      }
      function lvName() { const u = me(); return String((u && (u.displayName || u.username)) || 'ผู้ชม').slice(0, 40); }
      function lvPost(t, text, n) {
        if (!LV.hid || !C.db) return;
        if (window.rwNeedTerms && window.rwNeedTerms()) return;
        const uid = myUid(); if (!uid) return;
        const body = { from: uid, fn: lvName(), t, text: String(text).slice(0, 150), ts: Date.now() };
        if (n) body.n = Math.min(n, 30);
        lvRef(LV.hid).collection('chat').add(body).catch(fsErr);
      }
      function lvSendText() { const i = lvQ('rwLiveIn'); const v = (i.value || '').trim(); if (!v) return; i.value = ''; lvPost('msg', v); }
      function lvAddMsg(d, recent) {
        const box = lvQ('rwLiveChat'); if (!box) return;
        const uid = myUid();
        if (d.t === 'react') { if (d.from !== uid && recent) { const n = Math.min(d.n || 1, 8); for (let i = 0; i < n; i++) setTimeout(() => lvFx(d.text || '❤️'), i * 110); } return; }
        if (d.t === 'sticker') { if (d.from !== uid && recent) lvFx(d.text, null, null, d.fn || true); }
        const el = document.createElement('div'); el.className = 'rw-msg' + (d.t === 'join' ? ' sys' : '');
        el.innerHTML = d.t === 'join' ? '👋 ' + lvEsc(d.fn) + ' เข้าร่วมไลฟ์' : '<b>' + lvEsc(d.fn) + '</b>' + (d.t === 'sticker' ? '<span style="font-size:22px">' + lvEsc(d.text) + '</span>' : lvEsc(d.text));
        box.appendChild(el); while (box.childElementCount > 7) box.firstChild.remove();
      }
      function lvClick(e) {
        const t = e.target.closest('button'); if (!t) return;
        const id = t.id;
        if (t.dataset.lvstk) { lvQ('rwLiveTray').classList.add('hidden'); lvFx(t.dataset.lvstk, null, null, lvName()); lvPost('sticker', t.dataset.lvstk); return; }
        if (t.dataset.lvre) { lvFx(t.dataset.lvre, null, null); lvPost('react', t.dataset.lvre, 1); return; }
        if (id === 'rwLiveClose') { LV.host && LV.live ? lvAskStop() : lvClose(); }
        else if (id === 'rwLiveGo') lvGoLive();
        else if (id === 'rwLiveStop') lvAskStop();
        else if (id === 'rwLiveSend') lvSendText();
        else if (id === 'rwLiveStk') lvQ('rwLiveTray').classList.toggle('hidden');
        else if (id === 'rwLiveHeart') { const r = t.getBoundingClientRect(); for (let i = 0; i < 3; i++) setTimeout(() => lvTap(r.left + r.width / 2 + (Math.random() * 30 - 15), r.top - 6), i * 70); }
        else if (id === 'rwLiveFlip' || id === 'rwLiveFlip2') lvFlip();
        else if (id === 'rwLiveMic' || id === 'rwLiveMic2') { LV.mic = !LV.mic; (LV.stream ? LV.stream.getAudioTracks() : []).forEach(x => { x.enabled = LV.mic; }); ['rwLiveMic', 'rwLiveMic2'].forEach(k => { const b = lvQ(k); if (b) { b.textContent = LV.mic ? '🎙️' : '🔇'; b.style.opacity = LV.mic ? 1 : .55; } }); }
        else if (id === 'rwLiveCamB' || id === 'rwLiveCam2') { LV.cam = !LV.cam; (LV.stream ? LV.stream.getVideoTracks() : []).forEach(x => { x.enabled = LV.cam; }); ['rwLiveCamB', 'rwLiveCam2'].forEach(k => { const b = lvQ(k); if (b) { b.textContent = LV.cam ? '📷' : '🚫'; b.style.opacity = LV.cam ? 1 : .55; } }); }
        else if (id === 'rwLiveRetry') lvJoin(LV.hid, true);
      }
      async function lvMedia() {
        if (LV.stream) { LV.stream.getTracks().forEach(x => x.stop()); LV.stream = null; }
        LV.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: LV.facing, width: { ideal: 720 }, height: { ideal: 1280 } }, audio: { echoCancellation: true, noiseSuppression: true } });
        const v = lvQ('rwLiveVid'); v.srcObject = LV.stream; v.muted = true; v.style.transform = LV.facing === 'user' ? 'scaleX(-1)' : ''; v.play().catch(() => {});
        LV.stream.getAudioTracks().forEach(x => { x.enabled = LV.mic; }); LV.stream.getVideoTracks().forEach(x => { x.enabled = LV.cam; });
      }
      async function lvFlip() {
        if (!LV.host) return;
        LV.facing = LV.facing === 'user' ? 'environment' : 'user';
        try {
          const old = LV.stream; await lvMedia();
          const nv = LV.stream.getVideoTracks()[0];
          Object.values(LV.pcs).forEach(pc => { pc.getSenders().forEach(s => { if (s.track && s.track.kind === 'video') s.replaceTrack(nv).catch(() => {}); }); });
          if (LV.rec) { LV.recOk = false; try { LV.rec.stop(); } catch (e) {} LV.rec = null; }
          if (old) old.getTracks().forEach(x => x.stop());
        } catch (e) { showToast('สลับกล้องไม่ได้ค่ะ', 'warn'); LV.facing = LV.facing === 'user' ? 'environment' : 'user'; }
      }
      function lvShow(host) {
        lvBuild(); const d = lvQ('rwLive');
        d.classList.remove('hidden'); d.classList.toggle('rw-viewer', !host); d.classList.remove('rw-on');
        LV.open = true; LV.host = host; LV.joinTs = Date.now(); LV.live = false;
        lvQ('rwLiveChat').innerHTML = ''; lvQ('rwLiveFx').innerHTML = ''; lvQ('rwLiveTray').classList.add('hidden');
        lvQ('rwLiveWait').classList.toggle('hidden', false);
      }
      function lvTeardown() {
        LV.unsubs.splice(0).forEach(f => { try { f(); } catch (e) {} });
        Object.values(LV.pcs).forEach(pc => { try { pc.close(); } catch (e) {} }); LV.pcs = {};
        if (LV.pc) { try { LV.pc.close(); } catch (e) {} LV.pc = null; }
        if (LV.stream) { LV.stream.getTracks().forEach(x => x.stop()); LV.stream = null; }
        clearInterval(LV.hbT); clearTimeout(LV.vTmr); LV.rIce = [];
        const v = lvQ('rwLiveVid'); if (v) { v.srcObject = null; }
      }
      function lvClose() {
        const wasViewer = !LV.host && LV.hid; const hid = LV.hid; const uid = myUid();
        if (wasViewer && uid && C.db) { try { lvRef(hid).collection('sig').doc(uid).delete().catch(() => {}); } catch (e) {} }
        lvTeardown(); LV.open = false; LV.hid = ''; LV.live = false;
        lvQ('rwLive')?.classList.add('hidden');
      }
      // ---------- เจ้าของไลฟ์ ----------
      C.liveOpenHost = async function () {
        const uid = myUid();
        if (!uid || !C.db) { showToast('ต้องเข้าสู่ระบบบัญชี Cloud ก่อนถึงจะไลฟ์ได้ค่ะ', 'warn'); return; }
        if (typeof RTCPeerConnection === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { showToast('เบราว์เซอร์นี้ไม่รองรับการไลฟ์สดค่ะ (ลอง Safari/Chrome เวอร์ชันล่าสุด)', 'warn'); return; }
        if (LV.open) return;
        lvShow(true); LV.hid = uid;
        lvQ('rwLiveHost').textContent = lvName(); lvQ('rwLiveAv').textContent = lvName().slice(0, 1).toUpperCase(); lvQ('rwLiveTitle').textContent = 'เตรียมไลฟ์';
        lvQ('rwLiveWaitTx').textContent = 'กำลังเปิดกล้อง...';
        try { await lvMedia(); lvQ('rwLiveWait').classList.add('hidden'); }
        catch (e) { lvClose(); showToast('เปิดกล้อง/ไมค์ไม่ได้ — อนุญาตสิทธิ์ในเบราว์เซอร์ก่อนค่ะ', 'warn'); }
      };
      async function lvGoLive() {
        const uid = myUid(); if (!uid || !LV.stream) return;
        if (window.rwNeedTerms && window.rwNeedTerms()) return;
        const title = (lvQ('rwLiveTitleIn').value || '').trim().slice(0, 60);
        try { await lvRef(uid).set({ host: uid, name: lvName(), title, status: 'live', startedAt: Date.now(), hb: Date.now(), viewers: 0 }); }
        catch (e) { fsErr(e); showToast('เริ่มไลฟ์ไม่ได้ — ต้องอัปเดต Firestore Rules (lives) ก่อนค่ะ', 'warn'); return; }
        LV.live = true; LV.started = Date.now(); LV.joinTs = Date.now();
        lvQ('rwLive').classList.add('rw-on'); lvQ('rwLiveTitle').textContent = title || 'กำลังไลฟ์'; lvQ('rwLiveCnt').textContent = '👁 0';
        lvQ('rwLiveIn').placeholder = 'คุยกับผู้ชม...';
        // บันทึกคลิปไว้ให้เจ้าของโพสต์ย้อนหลังได้
        try { LV.chunks = []; LV.recOk = true; LV.rec = new MediaRecorder(LV.stream); LV.rec.ondataavailable = (e) => { if (e.data && e.data.size) LV.chunks.push(e.data); }; LV.rec.start(3000); } catch (e) { LV.rec = null; LV.recOk = false; }
        LV.unsubs.push(lvRef(uid).collection('sig').onSnapshot(snap => {
          snap.docChanges().forEach(ch => {
            const vid = ch.doc.id, d = ch.doc.data() || {};
            if (ch.type === 'removed') { lvHostDrop(vid); return; }
            if (d.want) { const cur = LV.pcs[vid]; if (cur && cur.__ts === d.ts) return; if (!cur && Object.keys(LV.pcs).length >= LV_MAX) { ch.doc.ref.update({ want: false, full: true }).catch(() => {}); return; } lvHostOffer(vid, d.ts); }
            else if (d.answer && LV.pcs[vid] && !LV.pcs[vid].remoteDescription) LV.pcs[vid].setRemoteDescription(d.answer).then(() => lvFlush(LV.pcs[vid])).catch(() => {});
          });
        }, fsErr));
        LV.unsubs.push(lvChatListen(uid));
        LV.hbT = setInterval(() => { const n = Object.values(LV.pcs).filter(p => p.connectionState === 'connected').length; lvQ('rwLiveCnt').textContent = '👁 ' + n; lvRef(uid).update({ hb: Date.now(), viewers: n }).catch(() => {}); }, 10000);
        try { window.__lvHostNote && window.__lvHostNote(); } catch (e) {}
      }
      function lvFlush(pc) { const q = pc.__rq || []; pc.__rq = []; q.forEach(c => { try { pc.addIceCandidate(c).catch(() => {}); } catch (e) {} }); }
      function lvHostDrop(vid) { const pc = LV.pcs[vid]; if (pc) { try { pc.close(); } catch (e) {} delete LV.pcs[vid]; } if (pc && pc.__un) pc.__un(); }
      async function lvHostOffer(vid, ts) {
        const uid = myUid(); lvHostDrop(vid);
        const pc = new RTCPeerConnection(ICE_CFG); pc.__ts = ts; pc.__rq = []; LV.pcs[vid] = pc;
        const sref = lvRef(uid).collection('sig').doc(vid);
        LV.stream.getTracks().forEach(t => pc.addTrack(t, LV.stream));
        pc.onicecandidate = (e) => { if (e.candidate) sref.collection('ice').add({ from: uid, c: JSON.stringify(e.candidate), ts: Date.now() }).catch(() => {}); };
        pc.onconnectionstatechange = () => { if (pc.connectionState === 'failed') { lvHostDrop(vid); } };
        pc.__un = sref.collection('ice').onSnapshot(s => s.docChanges().forEach(ch => { if (ch.type !== 'added') return; const d = ch.doc.data(); if (d.from === uid) return; let c; try { c = JSON.parse(d.c); } catch (e) { return; } if (pc.remoteDescription) pc.addIceCandidate(c).catch(() => {}); else pc.__rq.push(c); }), () => {});
        try { const off = await pc.createOffer(); await pc.setLocalDescription(off); await sref.update({ offer: { type: off.type, sdp: off.sdp }, want: false, answer: null }); } catch (e) { fsErr(e); lvHostDrop(vid); }
      }
      function lvAskStop() {
        const go = () => lvStopHost();
        if (typeof yukoConfirm === 'function') yukoConfirm('หยุดไลฟ์สดตอนนี้เลยไหมคะ?', 'หยุดไลฟ์', true).then(ok => { if (ok) go(); }); else go();
      }
      async function lvStopHost() {
        const uid = myUid(); const rec = LV.rec; const dur = Date.now() - LV.started;
        let blob = null;
        if (rec && LV.recOk) { blob = await new Promise(res => { rec.onstop = () => res(LV.chunks.length ? new Blob(LV.chunks, { type: LV.chunks[0].type || 'video/webm' }) : null); try { rec.stop(); } catch (e) { res(null); } }); }
        LV.rec = null;
        try { await lvRef(uid).update({ status: 'ended', hb: Date.now() }); } catch (e) {}
        try { const cs = await lvRef(uid).collection('chat').limit(300).get(); const b = C.db.batch(); cs.forEach(x => b.delete(x.ref)); await b.commit(); } catch (e) {}
        try { const ss = await lvRef(uid).collection('sig').get(); ss.forEach(x => x.ref.delete().catch(() => {})); } catch (e) {}
        lvClose();
        showToast('จบไลฟ์แล้วค่ะ 🎉 (ไลฟ์นาน ' + Math.max(1, Math.round(dur / 60000)) + ' นาที)', 'success');
        if (blob && blob.size > 50000 && dur > 15000 && typeof yukoConfirm === 'function') {
          yukoConfirm('บันทึกคลิปไลฟ์นี้ไว้โพสต์ลงฟีดไหมคะ?', 'เตรียมโพสต์').then(ok => {
            if (!ok) return;
            try {
              const url = URL.createObjectURL(blob);
              pendingFeedMedia = { type: 'video', src: url, blob, mime: blob.type, name: 'rw_live_' + Date.now() + '.webm', compressed: false, sizeBytes: blob.size };
              const inn = document.getElementById('feedMediaPreviewInner'); if (inn) inn.innerHTML = '<video src="' + url + '" controls playsinline class="max-h-56 rounded-lg"></video>';
              const mt = document.getElementById('feedMediaMeta'); if (mt) mt.textContent = 'คลิปไลฟ์ ' + (blob.size / 1048576).toFixed(1) + ' MB • กด "โพสต์" เพื่อแชร์ลงฟีด';
              document.getElementById('feedMediaPreview')?.classList.remove('hidden');
              if (typeof switchTab === 'function') switchTab('home');
            } catch (e) {}
          });
        }
      }
      // ---------- แชท / รีแอค ----------
      function lvChatListen(hid) {
        return lvRef(hid).collection('chat').orderBy('ts').limitToLast(60).onSnapshot(snap => {
          snap.docChanges().forEach(ch => { if (ch.type !== 'added') return; const d = ch.doc.data(); lvAddMsg(d, (d.ts || 0) >= LV.joinTs - 2500); });
        }, fsErr);
      }
      // ---------- ผู้ชม ----------
      async function lvJoin(hid, retry) {
        const uid = myUid();
        if (!uid || !C.db) { showToast('ต้องเข้าสู่ระบบบัญชี Cloud ก่อนถึงจะดูไลฟ์ได้ค่ะ', 'warn'); return; }
        if (hid === uid) return;
        if (!retry) { if (LV.open) return; lvShow(false); LV.hid = hid; }
        lvTeardownPeer();
        lvQ('rwLiveWait').classList.remove('hidden'); lvQ('rwLiveWaitTx').textContent = 'กำลังเชื่อมต่อวิดีโอ...';
        const hd = await lvRef(hid).get().catch(() => null); const h = hd && hd.exists ? hd.data() : null;
        if (!h || h.status !== 'live') { lvClose(); showToast('ไลฟ์นี้จบไปแล้วค่ะ', 'info'); return; }
        lvQ('rwLiveHost').textContent = h.name || 'ไลฟ์สด'; lvQ('rwLiveAv').textContent = String(h.name || 'R').slice(0, 1).toUpperCase(); lvQ('rwLiveTitle').textContent = h.title || '';
        lvQ('rwLive').classList.add('rw-on'); lvQ('rwLiveCnt').textContent = '👁 ' + (h.viewers || 0);
        LV.live = true;
        if (!retry) {
          LV.unsubs.push(lvRef(hid).onSnapshot(s => { const d = s.data(); if (!d) return; lvQ('rwLiveCnt').textContent = '👁 ' + (d.viewers || 0); if (d.status === 'ended') { showToast('เจ้าของไลฟ์จบการถ่ายทอดแล้วค่ะ', 'info'); lvClose(); } }, () => {}));
          LV.unsubs.push(lvChatListen(hid)); setTimeout(() => lvPost('join', 'join'), 600);
        }
        const sref = lvRef(hid).collection('sig').doc(uid);
        const pc = new RTCPeerConnection(ICE_CFG); LV.pc = pc; LV.rIce = [];
        pc.ontrack = (e) => {
          const v = lvQ('rwLiveVid'); v.srcObject = e.streams[0]; v.style.transform = ''; v.muted = false;
          v.play().then(() => {}).catch(() => { v.muted = true; v.play().catch(() => {}); showToast('แตะหน้าจอเพื่อเปิดเสียงค่ะ', 'info'); });
          lvQ('rwLiveWait').classList.add('hidden'); clearTimeout(LV.vTmr);
        };
        pc.onicecandidate = (e) => { if (e.candidate) sref.collection('ice').add({ from: uid, c: JSON.stringify(e.candidate), ts: Date.now() }).catch(() => {}); };
        LV.unsubs.push(sref.collection('ice').onSnapshot(s => s.docChanges().forEach(ch => { if (ch.type !== 'added') return; const d = ch.doc.data(); if (d.from === uid) return; let c; try { c = JSON.parse(d.c); } catch (e) { return; } if (pc.remoteDescription) pc.addIceCandidate(c).catch(() => {}); else LV.rIce.push(c); }), () => {}));
        LV.unsubs.push(sref.onSnapshot(async s => {
          const d = s.data(); if (!d) return;
          if (d.full) { lvQ('rwLiveWaitTx').textContent = 'ห้องไลฟ์เต็มแล้ว (ดูวิดีโอไม่ได้) — ยังคอมเมนต์/ส่งรีแอคได้ค่ะ'; return; }
          if (d.offer && !pc.remoteDescription) {
            try { await pc.setRemoteDescription(d.offer); LV.rIce.splice(0).forEach(c => pc.addIceCandidate(c).catch(() => {})); const ans = await pc.createAnswer(); await pc.setLocalDescription(ans); await sref.update({ answer: { type: ans.type, sdp: ans.sdp } }); } catch (e) { fsErr(e); }
          }
        }, fsErr));
        try { await sref.set({ want: true, ts: Date.now(), offer: null, answer: null, full: false }); } catch (e) { fsErr(e); lvClose(); showToast('เข้าไลฟ์ไม่ได้ — ต้องอัปเดต Firestore Rules (lives) ก่อนค่ะ', 'warn'); return; }
        LV.vTmr = setTimeout(() => {
          if (!LV.open || LV.host) return; const v = lvQ('rwLiveVid'); if (v && v.srcObject) return;
          lvQ('rwLiveWaitTx').innerHTML = 'เชื่อมต่อวิดีโอไม่สำเร็จ (เครือข่ายอาจบล็อกการเชื่อมต่อตรง)<br><button type="button" id="rwLiveRetry" class="mt-2 px-4 py-2 rounded-full bg-sky-500 text-slate-950 font-bold pointer-events-auto">ลองใหม่</button><div class="text-[11px] mt-2 text-slate-400">ยังคอมเมนต์ได้ตามปกติ</div>';
        }, 20000);
      }
      function lvTeardownPeer() { clearTimeout(LV.vTmr); if (LV.pc) { try { LV.pc.close(); } catch (e) {} LV.pc = null; } }
      C.liveJoin = (hid) => lvJoin(hid, false);
      // ---------- แถบ "กำลังไลฟ์" บนฟีด ----------
      function lvStripRender() {
        const list = document.getElementById('feedPostsList'); if (!list || !list.parentNode) return;
        let s = lvQ('rwLiveStrip');
        const now = Date.now(), uid = myUid();
        const items = LV.lastStrip.filter(x => now - (x.hb || 0) < 120000 && x.host !== uid);
        if (!items.length) { if (s) s.remove(); return; }
        lvStyle();
        if (!s) { s = document.createElement('div'); s.id = 'rwLiveStrip'; s.className = 'flex gap-2 overflow-x-auto no-scrollbar pb-2'; list.parentNode.insertBefore(s, list); s.addEventListener('click', (e) => { const b = e.target.closest('[data-lv-join]'); if (b) { if (window.rwNeedTerms && window.rwNeedTerms()) return; lvJoin(b.dataset.lvJoin, false); } }); }
        s.innerHTML = items.map(x => `<button type="button" data-lv-join="${lvEsc(x.host)}" class="rw-strip-card"><span style="width:30px;height:30px;border-radius:999px;background:linear-gradient(135deg,#f43f5e,#a855f7);display:inline-flex;align-items:center;justify-content:center;font-weight:900">${lvEsc(String(x.name || 'R').slice(0, 1).toUpperCase())}</span><span style="text-align:left"><span style="display:block">${lvEsc(x.name || 'ไลฟ์สด')}</span><span style="display:block;font-size:10px;color:#fecdd3">🔴 LIVE • 👁 ${x.viewers || 0}${x.title ? ' • ' + lvEsc(x.title) : ''}</span></span></button>`).join('');
      }
      setInterval(() => {
        try {
          if (!(C.ready && C.user && C.db)) return;
          if (!LV.stripUn) LV.stripUn = C.db.collection('lives').where('status', '==', 'live').onSnapshot(s => { LV.lastStrip = s.docs.map(d => d.data()); lvStripRender(); }, () => {});
          else lvStripRender();
        } catch (e) {}
      }, 5000);
      document.addEventListener('click', (e) => {
        const b = e.target && e.target.closest && e.target.closest('#btnOpenLiveStream,#btnOpenVdoPush,#btnLivePrimaryStart');
        if (b) { e.preventDefault(); e.stopImmediatePropagation(); if (myUid()) C.liveOpenHost(); else showToast('ต้องเข้าสู่ระบบบัญชี Cloud ก่อนถึงจะไลฟ์ได้ค่ะ', 'warn'); }
      }, true);
