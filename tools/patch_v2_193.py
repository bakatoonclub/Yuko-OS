p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# 1) lens: dedupe, only stable presets, smooth zoom
rep("if (side.length > 1) side.map((d, i) => ({ d, c: cls(d, i) })).sort((x, y) => x.c.z - y.c.z).forEach(o => chips.push({ t: o.c.t, dev: o.d.deviceId, on: o.d.deviceId === curId }));","if (side.length > 1) { const seen = new Set(); side.map((d, i) => ({ d, c: cls(d, i) })).sort((x, y) => x.c.z - y.c.z).forEach(o => { if (seen.has(o.c.t) || chips.length >= 3) return; seen.add(o.c.t); chips.push({ t: o.c.t, dev: o.d.deviceId, on: o.d.deviceId === curId }); }); }")
rep("[0.5, 1, 2, 3, 5, 10].filter(z => z >= caps.zoom.min - 0.01","[1, 2, 3].filter(z => z >= caps.zoom.min - 0.01")
rep("await tr.applyConstraints({ advanced: [{ zoom: c.zoom }] });","await lvSmoothZoom(tr, c.zoom);")
rep("      async function lvLensInit() {","""      // ซูมแบบสมูท: เลื่อนค่า zoom ทีละเฟรม (ใช้ได้เมื่อเครื่อง/เบราว์เซอร์เปิดให้ควบคุมซูม — Android Chrome; iOS Safari ไม่เปิดให้)
      function lvZoomCaps(tr) { try { const c = tr && tr.getCapabilities ? tr.getCapabilities() : {}; return c.zoom && c.zoom.max > c.zoom.min ? c.zoom : null; } catch (e) { return null; } }
      function lvSmoothZoom(tr, to) {
        return new Promise(res => {
          const zc = lvZoomCaps(tr); if (!zc) return res(false);
          to = Math.max(zc.min, Math.min(zc.max, to)); const from = (tr.getSettings && tr.getSettings().zoom) || zc.min; const t0 = performance.now(), D = 280;
          const step = (n) => { const k = Math.min(1, (n - t0) / D), e = 1 - Math.pow(1 - k, 3); tr.applyConstraints({ advanced: [{ zoom: from + (to - from) * e }] }).catch(() => {}); if (k < 1) requestAnimationFrame(step); else { LV.zoom = to; res(true); } };
          requestAnimationFrame(step);
        });
      }
      (function lvPinch() {
        let d0 = 0, z0 = 1, raf = 0, tz = 1;
        const tapEl = () => document.getElementById('rwLiveTap');
        const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
        document.addEventListener('touchstart', (e) => { if (!LV.host || !e.target || e.target.id !== 'rwLiveTap' || e.touches.length !== 2) return; const tr = LV.stream && LV.stream.getVideoTracks()[0]; if (!lvZoomCaps(tr)) return; d0 = dist(e.touches); z0 = (tr.getSettings().zoom) || 1; tz = z0; }, { passive: true });
        document.addEventListener('touchmove', (e) => {
          if (!d0 || e.touches.length !== 2) return; const tr = LV.stream && LV.stream.getVideoTracks()[0]; const zc = lvZoomCaps(tr); if (!zc) return;
          tz = Math.max(zc.min, Math.min(Math.min(zc.max, 8), z0 * dist(e.touches) / d0));
          if (!raf) raf = requestAnimationFrame(() => { raf = 0; tr.applyConstraints({ advanced: [{ zoom: tz }] }).catch(() => {}); });
        }, { passive: true });
        document.addEventListener('touchend', () => { d0 = 0; }, { passive: true });
      })();
      async function lvLensInit() {""")
# 2) keep recording across camera switch (segments), pick longest at the end
rep("          if (LV.rec) { LV.recOk = false; try { LV.rec.stop(); } catch (e) {} LV.rec = null; }\n          if (old) old.getTracks().forEach(x => x.stop());","""          if (LV.rec && LV.live) { // เก็บส่วนที่อัดไว้ แล้วเริ่มอัดต่อด้วยกล้องใหม่
            const oldRec = LV.rec; const part = LV.chunks.slice(); LV.chunks = [];
            await new Promise(r => { oldRec.onstop = r; try { oldRec.stop(); } catch (e) { r(); } });
            const done = LV.chunks.length ? LV.chunks.slice() : part; LV.segs = (LV.segs || []).concat([new Blob(part.concat(LV.chunks), { type: (part[0] || done[0] || {}).type || 'video/webm' })]); LV.chunks = [];
            try { LV.rec = new MediaRecorder(LV.stream); LV.rec.ondataavailable = (e) => { if (e.data && e.data.size) LV.chunks.push(e.data); }; LV.rec.start(3000); LV.recOk = true; } catch (e) { LV.rec = null; }
          } else if (LV.rec) { LV.recOk = false; try { LV.rec.stop(); } catch (e) {} LV.rec = null; }
          if (old) old.getTracks().forEach(x => x.stop());""")
rep("        let blob = null;\n        if (rec && LV.recOk) {","        let blob = null; const segs = LV.segs || []; LV.segs = [];\n        if (rec && LV.recOk) {")
rep("        LV.rec = null;\n        try { await lvRef(uid).update({ status: 'ended'","        LV.rec = null; { const all = segs.concat(blob ? [blob] : []); blob = all.sort((a, b) => b.size - a.size)[0] || null; }\n        try { await lvRef(uid).update({ status: 'ended'")
# 3) auto-post replay
rep("""          yukoConfirm('บันทึกคลิปไลฟ์นี้ไว้โพสต์ลงฟีดไหมคะ?', 'เตรียมโพสต์').then(ok => {""","""          yukoConfirm('บันทึกไลฟ์นี้ไว้ดูย้อนหลังไหมคะ? จะโพสต์ลงฟีดและไทม์ไลน์ให้เลย', 'บันทึกย้อนหลัง').then(ok => {""")
rep("""              document.getElementById('feedMediaPreview')?.classList.remove('hidden');
              if (typeof switchTab === 'function') switchTab('home');""","""              document.getElementById('feedMediaPreview')?.classList.remove('hidden');
              if (typeof switchTab === 'function') switchTab('home');
              const ci = document.getElementById('feedComposerInput'); if (ci && !ci.value.trim()) ci.value = '🔴 ไลฟ์สดย้อนหลัง' + (LV.lastTitle ? ': ' + LV.lastTitle : '');
              setTimeout(() => document.getElementById('btnPublishFeedPost')?.click(), 400);""")
rep("        const title = (lvQ('rwLiveTitleIn').value || '').trim().slice(0, 60);\n","        const title = (lvQ('rwLiveTitleIn').value || '').trim().slice(0, 60); LV.lastTitle = title; LV.segs = [];\n")
# 4) consent every time before camera/mic
rep("        if (LV.open) return;\n        lvShow(true); LV.hid = uid;","""        if (LV.open) return;
        if (!(await rwConsent('📷🎙️', 'ขอใช้กล้องและไมโครโฟน', 'เพื่อถ่ายทอดภาพและเสียงของคุณให้เพื่อนและผู้ติดตามดูแบบสดในแอป RealWorld ภาพจะส่งตรงถึงผู้ดูเท่านั้น และอาจถูกบันทึกไว้เพื่อให้คุณโพสต์ดูย้อนหลังได้ หากไม่ยินยอมจะไม่สามารถไลฟ์สดได้ (ปิดเมื่อไหร่ก็ได้โดยหยุดไลฟ์)'))) { showToast('ไม่ได้ให้สิทธิ์ จึงยังไลฟ์สดไม่ได้ค่ะ', 'info'); return; }
        lvShow(true); LV.hid = uid;""")
rep("      C.liveOpenHost = async function () {","""      // ขอความยินยอมทุกครั้งก่อนเข้าถึงอุปกรณ์: บอกว่าขออะไร เพื่ออะไร ไม่ยินยอม = ใช้ฟีเจอร์นั้นไม่ได้
      window.rwConsent = function (icon, title, why) {
        return new Promise(res => {
          document.getElementById('rwConsent')?.remove(); const d = document.createElement('div'); d.id = 'rwConsent';
          d.style.cssText = 'position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.65);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center';
          d.innerHTML = '<div style="width:100%;max-width:440px;background:#1f2024;border:1px solid rgba(255,255,255,.1);border-radius:28px 28px 0 0;padding:22px 20px calc(22px + env(safe-area-inset-bottom));color:#fff;text-align:center"><div style="font-size:40px">' + icon + '</div><div style="font-size:17px;font-weight:800;margin-top:6px">' + title + '</div><div style="font-size:13px;color:#cbd5e1;line-height:1.6;margin:10px 4px 16px">' + why + '</div><button id="rwCsY" style="width:100%;height:48px;border-radius:999px;background:#0866FF;color:#fff;font-weight:800;font-size:15px">ยินยอม</button><button id="rwCsN" style="width:100%;height:44px;margin-top:8px;border-radius:999px;color:#94a3b8;font-weight:600;font-size:14px">ไม่ยินยอม</button></div>';
          document.body.appendChild(d); const fin = (v) => { d.remove(); res(v); };
          d.querySelector('#rwCsY').onclick = () => fin(true); d.querySelector('#rwCsN').onclick = () => fin(false);
        });
      };
      C.liveOpenHost = async function () {""")
# 5) live badge on timeline & member profile
js=r'''    // v2.193 ป้าย "กำลังไลฟ์" บนไทม์ไลน์ตัวเอง/โปรไฟล์คนอื่น
    setInterval(() => {
      try {
        const C = window.YukoCloud; if (!C || !C.ready) return; const lives = (C.__liveList && C.__liveList()) || [];
        const now = Date.now(); const act = lives.filter(x => now - (x.hb || 0) < 120000);
        const mk = (id, afterEl, uidHost, mine) => {
          let el = document.getElementById(id); const on = act.find(x => x.host === uidHost);
          if (!on) { if (el) el.remove(); return; }
          if (!el) { el = document.createElement('button'); el.type = 'button'; el.id = id; el.className = 'mt-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-rose-600 to-fuchsia-600 text-white text-[11px] font-extrabold shadow-lg animate-pulse'; afterEl.insertAdjacentElement('afterend', el); el.addEventListener('click', () => { if (mine) return; try { C.liveJoin(uidHost); } catch (e) {} }); }
          el.textContent = mine ? '🔴 คุณกำลังไลฟ์สดอยู่' : '🔴 กำลังไลฟ์สด — แตะเพื่อเข้าดู';
        };
        const cu = (state.users || []).find(x => x.id === state.currentUserId);
        const ring = document.getElementById('pfAvatarRingWrap'); if (ring && cu && cu.cloudUid) mk('pfLiveChip', document.getElementById('pfStoryChip') || ring, cu.cloudUid, true);
        const mm = document.getElementById('memberProfileModal');
        if (mm && !mm.classList.contains('hidden') && typeof activeMemberProfileId !== 'undefined' && activeMemberProfileId) { const t = (state.users || []).find(x => x.id === activeMemberProfileId); const an = document.getElementById('mpJoined') || document.getElementById('mpUsername'); if (t && t.cloudUid && an) mk('mpLiveChip', an, t.cloudUid, false); }
        else document.getElementById('mpLiveChip')?.remove();
      } catch (e) {}
    }, 3000);
'''
k=s.index("    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน")
s=s[:k]+js+s[k:]
rep("      C.liveJoin = (hid) => lvJoin(hid, false);","      C.liveJoin = (hid) => lvJoin(hid, false);\n      C.__liveList = () => LV.lastStrip || [];")
rep("const APP_VERSION = '2.192.0';","const APP_VERSION = '2.193.0';")
rep("      { v: '2.192.0',","      { v: '2.193.0', date: '2026-12-20', how: ['ไลฟ์: บีบสองนิ้วบนจอเพื่อซูมแบบสมูท (Android) หรือกดปุ่ม 1×/2×/3×', 'ก่อนเปิดกล้อง/ไมค์ จะมีหน้าต่างอธิบายว่าขอเพื่ออะไร ทุกครั้ง กด ยินยอม จึงไลฟ์ได้', 'จบไลฟ์ กด บันทึกย้อนหลัง คลิปจะโพสต์ลงฟีดและไทม์ไลน์ให้เอง'], pub: ['ป้าย 🔴 กำลังไลฟ์สด ขึ้นที่ไทม์ไลน์ของผู้ไลฟ์และโปรไฟล์ให้คนอื่นแตะเข้าดูได้ทันที (นอกจากแถบบนฟีด)', 'ปุ่มเลนส์เหลือเฉพาะที่เสถียร (สูงสุด 3) และซูมแบบสมูท', 'ขอความยินยอมก่อนเข้าถึงกล้อง/ไมค์ทุกครั้ง พร้อมบอกเหตุผล ไม่ยินยอมก็ไลฟ์ไม่ได้', 'บันทึกไลฟ์ย้อนหลังอัตโนมัติ แม้สลับกล้องกลางไลฟ์ (เก็บช่วงที่ยาวที่สุด)'], items: ['rwConsent, lvSmoothZoom, lvPinch, LV.segs, rwLiveChip(pfLiveChip/mpLiveChip), auto publish replay'] },\n      { v: '2.192.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.192.0**","**v2.193.0**",1).rstrip('\n')+"\n- v2.193: ไลฟ์: ป้ายกำลังไลฟ์บนไทม์ไลน์/โปรไฟล์, เลนส์เสถียร+ซูมสมูท(บีบนิ้ว), ขอยินยอมก่อนเข้ากล้อง/ไมค์ทุกครั้ง, บันทึกย้อนหลังโพสต์ให้เอง\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
