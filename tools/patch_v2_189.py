import re
p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# tiers: add short side s + quality override
rep("const lvTier = () => LV_TIER[(window.rwDev && window.rwDev.tier) || 'mid'] || LV_TIER.mid;","""const LV_Q = { '720': { s: 720, fps: 30, br: 2500000, nm: 'HD 720p' }, '1080': { s: 1080, fps: 30, br: 5000000, nm: 'Full HD 1080p' } };
      const lvQSel = () => { try { return localStorage.getItem('rw_live_q') || 'auto'; } catch (e) { return 'auto'; } };
      const lvTier = () => {
        const b = LV_TIER[(window.rwDev && window.rwDev.tier) || 'mid'] || LV_TIER.mid; const q = LV_Q[lvQSel()];
        const t = Object.assign({}, b, { s: Math.min(b.w, b.h) });
        return q ? Object.assign(t, q, { max: lvQSel() === '1080' ? Math.min(b.max, 3) : b.max }) : t;
      };""")
rep("""        const por = (window.innerHeight || 1) >= (window.innerWidth || 1);
        const vc = { width: { ideal: por ? Math.round(T.h * 4 / 3 * 0.75) : Math.round(T.h * 4 / 3) }, height: { ideal: por ? Math.round(T.h * 4 / 3) : T.h }, aspectRatio: { ideal: por ? 3 / 4 : 4 / 3 }, frameRate: { ideal: T.fps, max: T.fps } };""","""        const por = (window.innerHeight || 1) >= (window.innerWidth || 1); const S0 = T.s || 720, L0 = Math.round(S0 * 4 / 3);
        const vc = { width: { ideal: por ? S0 : L0 }, height: { ideal: por ? L0 : S0 }, aspectRatio: { ideal: por ? 3 / 4 : 4 / 3 }, frameRate: { ideal: T.fps, max: T.fps } };""")
# encoder params
rep("pr.encodings[0].maxBitrate = lvTier().br; pr.degradationPreference = 'maintain-framerate';","pr.encodings[0].maxBitrate = lvTier().br; pr.encodings[0].maxFramerate = lvTier().fps; pr.degradationPreference = 'balanced';")
# UI chips
rep("""            <div class="flex items-center justify-center gap-3">
              <button type="button" id="rwLiveFlip" class="rw-live-btn">🔄</button>""","""            <div id="rwLiveQ" class="flex items-center justify-center gap-2 text-[12px] font-bold">
              <span class="text-slate-300">คุณภาพ</span>
              <button type="button" data-lq="auto" class="rw-live-btn" style="height:34px;min-width:64px;font-size:12px">อัตโนมัติ</button>
              <button type="button" data-lq="720" class="rw-live-btn" style="height:34px;min-width:54px;font-size:12px">720p</button>
              <button type="button" data-lq="1080" class="rw-live-btn" style="height:34px;min-width:60px;font-size:12px">1080p</button>
            </div>
            <div class="flex items-center justify-center gap-3">
              <button type="button" id="rwLiveFlip" class="rw-live-btn">🔄</button>""")
# handlers + adaptive monitor, inserted before lvLensInit
rep("      async function lvLensInit() {","""      function lvQPaint() { const q = lvQSel(); document.querySelectorAll('#rwLiveQ [data-lq]').forEach(b => { const on = b.dataset.lq === q; b.style.background = on ? '#facc15' : ''; b.style.color = on ? '#000' : ''; }); }
      document.getElementById('rwLiveQ')?.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-lq]'); if (!b) return;
        try { localStorage.setItem('rw_live_q', b.dataset.lq); } catch (x) {} lvQPaint();
        const T = lvTier(); const tx = lvQ('rwLiveTierTx'); if (tx) tx.textContent = '🎞️ ' + T.nm + ' • ' + T.fps + 'fps • ~' + (T.br / 1e6).toFixed(1) + ' Mbps • ดูพร้อมกันได้ ' + Math.min(LV_MAX, T.max) + ' คน';
        if (LV.host && LV.stream) await lvRestartCam();
      });
      lvQPaint();
      // ปรับคุณภาพอัตโนมัติให้ภาพเสถียร: ถ้าเครื่อง/เน็ตไม่ไหวให้ลดความละเอียดเป็นขั้น แล้วค่อยกลับเมื่อลื่น
      setInterval(async () => {
        if (!LV.open || !LV.host || !LV.live) return;
        for (const pc of Object.values(LV.pcs)) {
          try {
            const sn = pc.getSenders().find(x => x.track && x.track.kind === 'video'); if (!sn) continue;
            const st = await pc.getStats(); let why = 'none'; st.forEach(r => { if (r.type === 'outbound-rtp' && r.kind === 'video') why = r.qualityLimitationReason || 'none'; });
            const pr = sn.getParameters(); if (!pr.encodings || !pr.encodings.length) continue; const e0 = pr.encodings[0]; let sc = e0.scaleResolutionDownBy || 1;
            pc.__bad = (why === 'cpu' || why === 'bandwidth') ? (pc.__bad || 0) + 1 : 0; pc.__ok = why === 'none' ? (pc.__ok || 0) + 1 : 0;
            if (pc.__bad >= 2 && sc < 2) { sc = Math.min(2, +(sc + 0.34).toFixed(2)); e0.scaleResolutionDownBy = sc; pc.__bad = 0; await sn.setParameters(pr); }
            else if (pc.__ok >= 6 && sc > 1) { sc = Math.max(1, +(sc - 0.34).toFixed(2)); e0.scaleResolutionDownBy = sc; pc.__ok = 0; await sn.setParameters(pr); }
          } catch (e) {}
        }
      }, 4000);
      async function lvLensInit() {""")
# iOS: floor tier mid
rep("o.tier = sc >= 3 ? 'high' : (sc <= -1 ? 'low' : 'mid');","o.tier = sc >= 3 ? 'high' : (sc <= -1 ? 'low' : 'mid'); if (o.os === 'iOS' && o.tier === 'low') o.tier = 'mid'; /* v2.189 iPhone ทุกรุ่นเข้ารหัสวิดีโอด้วยฮาร์ดแวร์ ได้อย่างน้อย 720p */")
rep("const APP_VERSION = '2.188.2';","const APP_VERSION = '2.189.0';")
rep("      { v: '2.188.2',","      { v: '2.189.0', date: '2026-12-20', how: ['ก่อนเริ่มไลฟ์เลือกคุณภาพ: อัตโนมัติ / 720p / 1080p (เครื่องแรง iPhone เลือก 1080p ได้)', 'ถ้าเน็ตหรือเครื่องไม่ไหว ระบบลดความละเอียดให้เองเพื่อให้ภาพไม่กระตุก แล้วคืนความคมเมื่อลื่น'], pub: ['ไลฟ์สดเลือก 720p และ 1080p ได้ พร้อมบิตเรตสูงขึ้นให้ภาพคม (720p 2.5 Mbps, 1080p 5 Mbps)', 'ภาพเสถียรขึ้น: ปรับความละเอียดอัตโนมัติตามเครื่องและเน็ต, iPhone ทุกรุ่นได้อย่างน้อย 720p', 'ขนาดภาพจากกล้องคำนวณจากด้านสั้น 720/1080 ตามอัตราส่วนเซนเซอร์ ไม่ครอป'], items: ['LV_Q + lvQSel (localStorage rw_live_q), lvMedia ใช้ T.s, maxFramerate + degradationPreference balanced', 'ตัวเฝ้า getStats ทุก 4 วินาที: qualityLimitationReason cpu/bandwidth → scaleResolutionDownBy ขั้น 0.34 สูงสุด 2'] },\n      { v: '2.188.2',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.188.2**","**v2.189.0**",1).rstrip('\n')+"\n- v2.189: ไลฟ์เลือก อัตโนมัติ/720p/1080p, บิตเรตสูงขึ้น, ลดความละเอียดอัตโนมัติเมื่อกระตุก, iOS อย่างน้อย mid\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
