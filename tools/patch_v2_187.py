import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.186.0';","const APP_VERSION = '2.187.0';")
rep("      { v: '2.186.0',","      { v: '2.187.0', date: '2026-12-20', how: ['ตอนไลฟ์: แตะหน้าจอสองครั้งเพื่อสลับกล้องหน้า/หลัง','ปุ่มด้านขวาบนเลือกเลนส์ (0.5× / 1× / 2×…) ตามที่เครื่องมี','ครั้งแรกที่ไลฟ์ ระบบขออนุญาตตรวจรุ่นเครื่องครั้งเดียวจบ'], pub: ['ไลฟ์สด: แตะสองทีสลับกล้องหน้า/หลัง และเลือกเลนส์/ซูมตามสเป็กเครื่อง (ถ้าเครื่องรองรับ)','ปรับคุณภาพไลฟ์อัตโนมัติตามเครื่อง: สเป็กต่ำ/กลาง/สูง (ความละเอียด เฟรมเรต บิตเรต จำนวนผู้ชม)','ขออนุญาตตรวจรุ่นเครื่องครั้งเดียว บอกชัดว่าอ่านอะไร เก็บในเครื่องเท่านั้น'], items: ['rwDevProfile: userAgentData high-entropy (model/platformVersion), cores, deviceMemory, WebGL renderer, จอ/DPR → tier low|mid|high เก็บ localStorage rw_dev_v1 (ack ครั้งเดียว rw_dev_ack)','lvLensInit: enumerateDevices + track.getCapabilities().zoom; lvRestartCam แทน lvFlip; double-tap host = flip','sender.setParameters maxBitrate ตาม tier; lvMax() ตาม tier'] },\n      { v: '2.186.0',")
# html: lens box + tier text
rep('          <div class="rw-setup rw-hostonly absolute left-0 right-0 px-5 space-y-3"','          <div id="rwLiveLens" class="rw-hostonly absolute right-3 flex flex-col gap-2 items-end" style="top:calc(max(env(safe-area-inset-top),12px) + 56px)"></div>\n          <div class="rw-setup rw-hostonly absolute left-0 right-0 px-5 space-y-3"')
rep('<div class="text-[10px] text-center text-slate-300 leading-relaxed">ผู้ชมเชื่อมต่อตรงกับเครื่องคุณ (สูงสุด ${LV_MAX} คนพร้อมกัน) • ห้ามเนื้อหาผิดกฎหมาย/อนาจาร ตามข้อกำหนด RealWorld</div>','<div id="rwLiveTierTx" class="text-[11px] text-center text-sky-200 font-semibold"></div>\n            <div class="text-[10px] text-center text-slate-300 leading-relaxed">ผู้ชมเชื่อมต่อตรงกับเครื่องคุณ • ห้ามเนื้อหาผิดกฎหมาย/อนาจาร ตามข้อกำหนด RealWorld • แตะจอสองครั้งเพื่อสลับกล้อง</div>')
# max
rep("      const LV_MAX = 8;\n","      const LV_MAX = 8;\n      const LV_TIER = { low: { w: 480, h: 854, fps: 20, br: 500000, max: 3, nm: 'ระดับประหยัด 480p' }, mid: { w: 720, h: 1280, fps: 30, br: 1100000, max: 4, nm: 'ระดับกลาง 720p' }, high: { w: 1080, h: 1920, fps: 30, br: 2000000, max: 5, nm: 'ระดับสูง 1080p' } };\n      const lvTier = () => LV_TIER[(window.rwDev && window.rwDev.tier) || 'mid'] || LV_TIER.mid;\n      const lvMax = () => Math.min(LV_MAX, lvTier().max);\n")
rep("Object.keys(LV.pcs).length >= LV_MAX) { ch.doc.ref.update","Object.keys(LV.pcs).length >= lvMax()) { ch.doc.ref.update")
# media
rep("        LV.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: LV.facing, width: { ideal: 720 }, height: { ideal: 1280 } }, audio: { echoCancellation: true, noiseSuppression: true } });","        const T = lvTier();\n        const vc = { width: { ideal: T.w }, height: { ideal: T.h }, frameRate: { ideal: T.fps, max: T.fps } };\n        if (LV.devId) vc.deviceId = { exact: LV.devId }; else vc.facingMode = LV.facing;\n        LV.stream = await navigator.mediaDevices.getUserMedia({ video: vc, audio: { echoCancellation: true, noiseSuppression: true } });")
# flip refactor
a=s.index("      async function lvFlip() {"); b=s.index("      function lvShow(host) {")
new='''      async function lvRestartCam() {
        if (!LV.host) return;
        try {
          const old = LV.stream; await lvMedia();
          const nv = LV.stream.getVideoTracks()[0];
          Object.values(LV.pcs).forEach(pc => { pc.getSenders().forEach(x => { if (x.track && x.track.kind === 'video') x.replaceTrack(nv).catch(() => {}); }); });
          if (LV.rec) { LV.recOk = false; try { LV.rec.stop(); } catch (e) {} LV.rec = null; }
          if (old) old.getTracks().forEach(x => x.stop());
          lvLensInit();
        } catch (e) { showToast('สลับกล้อง/เลนส์ไม่ได้ค่ะ', 'warn'); }
      }
      async function lvFlip() {
        if (!LV.host) return;
        const prev = LV.facing, prevDev = LV.devId;
        LV.facing = LV.facing === 'user' ? 'environment' : 'user'; LV.devId = '';
        try { await lvRestartCam(); } catch (e) { LV.facing = prev; LV.devId = prevDev; }
      }
      async function lvLensInit() {
        const box = lvQ('rwLiveLens'); if (!box) return; box.innerHTML = '';
        const tr = LV.stream && LV.stream.getVideoTracks()[0]; if (!tr) return;
        let devs = []; try { devs = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput'); } catch (e) {}
        const set = tr.getSettings ? tr.getSettings() : {}; const curId = set.deviceId || '';
        const isFrontLbl = (l) => /front|user|facetime|หน้า/i.test(l), isBackLbl = (l) => /back|rear|environment|หลัง/i.test(l);
        const wantBack = LV.facing !== 'user';
        let side = devs.filter(d => { const l = d.label || ''; return wantBack ? !isFrontLbl(l) : !isBackLbl(l); });
        const cls = (d, i) => { const l = (d.label || '').toLowerCase(); if (/ultra|0\\.5|wide-angle|มุมกว้างพิเศษ/.test(l) && !/telephoto/.test(l)) return { z: 0.5, t: '0.5×' }; if (/tele|zoom|2x|3x|5x/.test(l)) return { z: 3, t: 'Tele' }; if (/dual|triple/.test(l)) return { z: 1, t: '1×' }; return { z: 1, t: i === 0 ? '1×' : 'เลนส์ ' + (i + 1) }; };
        const chips = [];
        if (side.length > 1) side.map((d, i) => ({ d, c: cls(d, i) })).sort((x, y) => x.c.z - y.c.z).forEach(o => chips.push({ t: o.c.t, dev: o.d.deviceId, on: o.d.deviceId === curId }));
        let caps = {}; try { caps = tr.getCapabilities ? tr.getCapabilities() : {}; } catch (e) {}
        if (caps.zoom && caps.zoom.max > caps.zoom.min) { [0.5, 1, 2, 3, 5, 10].filter(z => z >= caps.zoom.min - 0.01 && z <= caps.zoom.max + 0.01).forEach(z => chips.push({ t: z + '×', zoom: z, on: false })); }
        box.innerHTML = chips.map((c, i) => `<button type="button" data-lens="${i}" class="rw-live-btn" style="height:36px;min-width:46px;font-size:12px;${c.on ? 'background:#facc15;color:#000' : ''}">${c.t}</button>`).join('');
        box.onclick = async (e) => {
          const bt = e.target.closest('[data-lens]'); if (!bt) return; const c = chips[+bt.dataset.lens];
          if (c.zoom) { try { await tr.applyConstraints({ advanced: [{ zoom: c.zoom }] }); box.querySelectorAll('[data-lens]').forEach(x => { const cc = chips[+x.dataset.lens]; if (cc.zoom) { x.style.background = cc.zoom === c.zoom ? '#facc15' : ''; x.style.color = cc.zoom === c.zoom ? '#000' : ''; } }); } catch (er) { showToast('เครื่องนี้ซูมแบบนี้ไม่ได้ค่ะ', 'info'); } return; }
          if (c.dev) { LV.devId = c.dev; await lvRestartCam(); }
        };
      }
      // ===== โปรไฟล์เครื่อง: ขออนุญาตครั้งเดียว แล้วจำไว้ =====
      async function rwDevProbe() {
        const ua = navigator.userAgent || ''; const o = { os: /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'macOS' : 'อื่นๆ', cores: navigator.hardwareConcurrency || 0, mem: navigator.deviceMemory || 0, w: screen.width, h: screen.height, dpr: window.devicePixelRatio || 1, model: '', osv: '', gpu: '' };
        try { const h = await navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion']); o.model = h.model || ''; o.osv = h.platformVersion || ''; } catch (e) {}
        try { const cv = document.createElement('canvas'); const gl = cv.getContext('webgl') || cv.getContext('experimental-webgl'); const ex = gl && gl.getExtension('WEBGL_debug_renderer_info'); if (ex) o.gpu = String(gl.getParameter(ex.UNMASKED_RENDERER_WEBGL) || ''); } catch (e) {}
        let sc = 0; const mx = Math.max(o.w, o.h);
        if (o.cores >= 8) sc += 2; else if (o.cores >= 6) sc += 1; else if (o.cores && o.cores <= 2) sc -= 2;
        if (o.mem >= 6) sc += 2; else if (o.mem >= 4) sc += 1; else if (o.mem && o.mem <= 2) sc -= 2;
        if (o.os === 'iOS') { if (mx >= 844) sc += 2; else if (mx >= 736) sc += 0; else sc -= 1; }
        const g = o.gpu.toLowerCase(); let m;
        if ((m = /adreno[^0-9]*([0-9]{3})/.exec(g))) { const n = +m[1]; sc += n >= 700 ? 2 : n >= 600 ? 0 : -1; }
        else if (/mali-g(7|9)/.test(g)) sc += 1; else if (/mali-(t|g3|g5)/.test(g)) sc -= 1; else if (/apple gpu/.test(g) && o.os !== 'iOS') sc += 1;
        o.tier = sc >= 3 ? 'high' : (sc <= -1 ? 'low' : 'mid'); o.ts = Date.now(); return o;
      }
      window.rwDevEnsure = function () {
        return new Promise((resolve) => {
          try { const c = localStorage.getItem('rw_dev_v1'); if (c) { window.rwDev = JSON.parse(c); return resolve(window.rwDev); } } catch (e) {}
          let ack = ''; try { ack = localStorage.getItem('rw_dev_ack') || ''; } catch (e) {}
          const fin = async (yes) => { try { localStorage.setItem('rw_dev_ack', yes ? '1' : '0'); } catch (e) {} if (yes) { window.rwDev = await rwDevProbe(); try { localStorage.setItem('rw_dev_v1', JSON.stringify(window.rwDev)); } catch (e) {} } else window.rwDev = { tier: 'mid', os: '', declined: true }; resolve(window.rwDev); };
          if (ack === '0') { window.rwDev = { tier: 'mid', declined: true }; return resolve(window.rwDev); }
          if (ack === '1') { rwDevProbe().then(o => { window.rwDev = o; try { localStorage.setItem('rw_dev_v1', JSON.stringify(o)); } catch (e) {} resolve(o); }); return; }
          const w = document.createElement('div'); w.style.cssText = 'position:fixed;inset:0;z-index:9700;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:18px';
          w.innerHTML = '<div style="max-width:340px;width:100%;background:#1e293b;border:1px solid rgba(125,170,255,.35);border-radius:22px;padding:18px;color:#fff"><div style="font-size:30px;text-align:center">📱</div><div style="font-weight:900;font-size:16px;text-align:center;margin:4px 0 8px">ขออนุญาตตรวจรุ่นเครื่อง (ครั้งเดียว)</div><div style="font-size:12px;color:#cbd5e1;line-height:1.7"><b>อ่านอะไร:</b> ระบบปฏิบัติการ รุ่นมือถือ (ถ้าเบราว์เซอร์ให้ข้อมูล) จำนวนแกนซีพียู แรม ขนาดจอ และชิปกราฟิก<br><b>ใช้ทำอะไร:</b> ปรับคุณภาพกล้อง/ไลฟ์ให้ลื่นพอดีกับเครื่องคุณ (เครื่องต่ำ-กลาง-สูง) และเลือกเลนส์ที่เครื่องมี<br><b>เก็บที่ไหน:</b> ในเครื่องคุณเท่านั้น ไม่ส่งออก และจะไม่ถามซ้ำอีก<br><span style="color:#94a3b8">* กล้อง/ไมค์เป็นสิทธิ์ของเบราว์เซอร์ ซึ่งเบราว์เซอร์อาจถามเองตามระบบ</span></div><div style="display:flex;gap:8px;margin-top:14px"><button id="rwDevNo" style="flex:1;height:42px;border-radius:14px;background:rgba(255,255,255,.12);font-size:13px">ไม่ต้อง</button><button id="rwDevYes" style="flex:1.4;height:42px;border-radius:14px;background:linear-gradient(90deg,#0ea5e9,#8b5cf6);font-weight:800;font-size:13px">อนุญาต</button></div></div>';
          document.body.appendChild(w);
          w.querySelector('#rwDevYes').onclick = () => { w.remove(); fin(true); }; w.querySelector('#rwDevNo').onclick = () => { w.remove(); fin(false); };
        });
      };
'''
s=s[:a]+new+s[b:]
# host open: ensure dev profile before media; show tier text; lens init
rep("        lvQ('rwLiveWaitTx').textContent = 'กำลังเปิดกล้อง...';\n        try { await lvMedia(); lvQ('rwLiveWait').classList.add('hidden'); }","        lvQ('rwLiveWaitTx').textContent = 'กำลังเปิดกล้อง...';\n        try { await window.rwDevEnsure(); } catch (e) {}\n        try { await lvMedia(); lvQ('rwLiveWait').classList.add('hidden'); lvLensInit(); const T = lvTier(), dv = window.rwDev || {}; lvQ('rwLiveTierTx').textContent = '📱 ' + (dv.model || dv.os || 'เครื่องของคุณ') + ' • ' + T.nm + ' • ผู้ชมสูงสุด ' + lvMax() + ' คน'; }")
# tap: host double tap flips
rep("      function lvTap(x, y) {\n        if (!LV.live && LV.host) return;","      function lvTap(x, y) {\n        if (LV.host) { const n = Date.now(); if (n - (LV.lastTap || 0) < 320) { LV.lastTap = 0; lvFlip(); } else LV.lastTap = n; return; }")
# bitrate
rep("        LV.stream.getTracks().forEach(t => pc.addTrack(t, LV.stream));\n        pc.onicecandidate = (e) => { if (e.candidate) sref","        LV.stream.getTracks().forEach(t => pc.addTrack(t, LV.stream));\n        try { pc.getSenders().forEach(sn => { if (sn.track && sn.track.kind === 'video') { const pr = sn.getParameters(); if (!pr.encodings || !pr.encodings.length) pr.encodings = [{}]; pr.encodings[0].maxBitrate = lvTier().br; pr.degradationPreference = 'maintain-framerate'; sn.setParameters(pr).catch(() => {}); } }); } catch (e) {}\n        pc.onicecandidate = (e) => { if (e.candidate) sref")
open(p,'w',encoding='utf-8').write(s)
