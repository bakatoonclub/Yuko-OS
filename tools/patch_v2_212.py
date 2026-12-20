p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
mod = r"""    // ===== v2.212 วัดความถี่จอจริง (60/90/120Hz) → ปรับแอปตามเครื่อง + เดารุ่น iPhone ให้แม่นขึ้นด้วยตัวเลข Hz =====
    (function () {
      let best = 0; try { best = Number(localStorage.getItem('rw_hz') || 0); } catch (e) {}
      const snap = (v) => { const a = [24, 30, 48, 60, 72, 90, 120, 144, 165]; let b = a[0]; a.forEach(x => { if (Math.abs(x - v) < Math.abs(b - v)) b = x; }); return b; };
      function apply(hz) {
        const h = document.documentElement; if (!h || !hz) return;
        h.dataset.hz = String(hz); h.classList.toggle('rw-hz120', hz >= 100); h.classList.toggle('rw-lowfps', hz <= 36);
      }
      window.rwHzMeasure = function (force) {
        return new Promise(res => {
          if (document.visibilityState !== 'visible') { res(window.RW_HZ || best || 0); return; }
          const dts = []; let last = 0, n = 0;
          const f = (t) => { if (last) dts.push(t - last); last = t; if (++n < 90) requestAnimationFrame(f); else {
            dts.sort((a, b) => a - b); const med = dts[Math.floor(dts.length / 2)] || 16.7; const hz = snap(1000 / med);
            // เฟรมที่ช้าเพราะแอปทำงานหนักจะทำให้ค่าต่ำเกินจริง → ใช้ค่าสูงสุดที่เคยวัดได้ (ยกเว้นตอนสั่งวัดใหม่หลังเปิดโหมดประหยัดไฟ)
            window.RW_HZ = force ? Math.max(hz, 0) : Math.max(window.RW_HZ || 0, hz); best = Math.max(best, window.RW_HZ);
            try { localStorage.setItem('rw_hz', String(window.RW_HZ)); } catch (e) {} apply(window.RW_HZ); res(window.RW_HZ); } };
          requestAnimationFrame(f);
        });
      };
      if (best) apply(best);
      setTimeout(() => window.rwHzMeasure(), 4000); setTimeout(() => window.rwHzMeasure(), 15000);
      let vt = 0; document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { clearTimeout(vt); vt = setTimeout(() => window.rwHzMeasure(true), 1500); } });
      window.rwModelByHz = function (base, hz) {
        const P = hz >= 100;
        const M = {
          'iPhone 14 Pro/15/15 Pro/16': P ? 'iPhone 14 Pro / 15 Pro (จอ 120Hz)' : 'iPhone 15 / 16 (จอ 60Hz) หรือ 14 Pro ที่ถูกจำกัดเฟรม',
          'iPhone 14-16 Plus/Pro Max': P ? 'iPhone 14 Pro Max / 15 Pro Max (จอ 120Hz)' : 'iPhone 14/15/16 Plus (จอ 60Hz) หรือ Pro Max ที่ถูกจำกัดเฟรม',
          'iPhone 12/13/14/12-13 Pro': P ? 'iPhone 13 Pro (จอ 120Hz)' : 'iPhone 12 / 13 / 14 / 12 Pro (จอ 60Hz)',
          'iPhone 12-14 Plus/Pro Max': P ? 'iPhone 13 Pro Max (จอ 120Hz)' : 'iPhone 12 Pro Max / 14 Plus (จอ 60Hz)',
          'iPhone 16 Pro': 'iPhone 16 Pro (จอ 120Hz)', 'iPhone 16 Pro Max': 'iPhone 16 Pro Max (จอ 120Hz)'
        };
        return M[base] || base;
      };
      const st = document.createElement('style');
      st.textContent = '.rw-hz120 .rw-jelly{transition-duration:.12s!important}.rw-hz120 .rw-off-rib{will-change:auto}.rw-lowfps .rw-official::after,.rw-lowfps .animate-pulse,.rw-lowfps .animate-spin{animation:none!important}.rw-lowfps #lbAmbImg{filter:blur(24px) saturate(1.3)!important}';
      document.head.appendChild(st);
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
# probe: use measured Hz + refine model
rep("        try { o.fps = await sampleFps(1200); } catch (e) { o.fps = 0; }",
    "        try { o.fps = (window.rwHzMeasure ? await window.rwHzMeasure(true) : 0) || await sampleFps(1200); } catch (e) { o.fps = 0; }\n        try { if (o.os === 'iOS' && window.rwModelByHz && IOS[w + '/' + 'x'] === undefined && IOS[w + 'x' + h] && o.model === IOS[w + 'x' + h]) o.model = window.rwModelByHz(o.model, o.fps); } catch (e) {}")
rep("        if (o.fps && o.fps < 24) tier = 'low';","        if (o.os === 'iOS' && o.fps >= 100 && tier === 'mid') tier = 'high';\n        if (o.fps && o.fps < 24) tier = 'low';")
# panel row
rep("row('เบราว์เซอร์', o.browser)","row('เบราว์เซอร์', o.browser) + row('ความถี่จอ (วัดจริง)', (o.fps ? o.fps + ' Hz' : '')) + (o.os === 'iOS' && o.fps && o.fps <= 36 ? '<div style=\"margin:8px 0;padding:8px 10px;border-radius:12px;background:rgba(245,158,11,.14);color:#fde68a;font-size:12px\">⚡ จอถูกจำกัดเหลือ ' + o.fps + 'Hz — น่าจะเปิด <b>โหมดพลังงานต่ำ</b> อยู่ ปิดที่ ตั้งค่า › แบตเตอรี่ เพื่อให้ลื่นขึ้น</div>' : (o.os === \"iOS\" && o.fps === 60 && /Pro/.test(String(o.model || '')) ? '<div style=\"margin:8px 0;padding:8px 10px;border-radius:12px;background:rgba(56,189,248,.12);color:#bae6fd;font-size:12px\">💡 ถ้าเป็นรุ่น Pro แต่ได้ 60Hz ลองปิด ตั้งค่า › การเข้าถึง › การเคลื่อนไหว › จำกัดอัตราเฟรม</div>' : ''))")
rep("const APP_VERSION = '2.211.0';","const APP_VERSION = '2.212.0';")
rep("      { v: '2.211.0',","      { v: '2.212.0', date: '2026-12-20', how: ['วัดความถี่จอจริงของเครื่อง (60/90/120Hz) จากการวาดเฟรมจริง — ไม่ต้องเดาจากรุ่น ไม่ส่งข้อมูลออกนอกเครื่องถ้าไม่ยินยอม', 'iPhone: ใช้ตัวเลข Hz ช่วยแยกรุ่น Pro (120Hz) กับรุ่นธรรมดาที่หน้าจอขนาดเท่ากัน', 'เครื่อง 120Hz ได้อนิเมชันปุ่มที่ตอบไวขึ้น; เครื่องที่เฟรมตก (โหมดประหยัดพลังงาน) ปิดอนิเมชันตกแต่งอัตโนมัติ และมีคำแนะนำในหน้าข้อมูลเครื่องของฉัน'], pub: ['แอปปรับตัวตามความลื่นของจอแต่ละเครื่อง'], items: ['rwHzMeasure / rwModelByHz / html[data-hz]'] },\n      { v: '2.211.0',")
open(p,'w',encoding='utf-8').write(s)
