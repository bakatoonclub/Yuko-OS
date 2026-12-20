p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mod = """    // ===== v2.237 เรียนรู้ประสิทธิภาพเครื่องจากการใช้งานจริง (เก็บ/ใช้ในเครื่องนี้เท่านั้น ไม่ส่งข้อมูลใหม่ขึ้น Cloud) =====
    (function () {
      const LSg = function (k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
      const LSs = function (k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} };
      const P = { jank: 0, win: 0, long: 0, lite: LSg('rw_auto_lite') === '1', since: Number(LSg('rw_auto_lite_ts') || 0), samples: Number(LSg('rw_perf_n') || 0) };
      window.rwPerf = P;
      function enabled() { return window.rwFx ? window.rwFx.on('auto', true) : true; }
      function apply() {
        const on = P.lite && enabled();
        try { document.documentElement.classList.toggle('rw-lite', on || document.documentElement.classList.contains('rw-lite-dev')); } catch (e) {}
        try { window.dispatchEvent(new CustomEvent('rwperf', { detail: { lite: on } })); } catch (e) {}
      }
      /* 1) งานยาว (long task) ในเบราว์เซอร์ที่รองรับ */
      let longCnt = 0, longMs = 0;
      try { if (window.PerformanceObserver && PerformanceObserver.supportedEntryTypes && PerformanceObserver.supportedEntryTypes.indexOf('longtask') >= 0) { new PerformanceObserver(function (l) { l.getEntries().forEach(function (e) { longCnt++; longMs += e.duration; }); }).observe({ entryTypes: ['longtask'] }); } } catch (e) {}
      /* 2) วัดความกระตุกตอนเลื่อนจริง: หน้าต่าง 2.5 วิ หลังผู้ใช้เลื่อน นับเฟรมที่ช้ากว่า 50ms */
      let sampling = false, lastScroll = 0;
      function sample() {
        if (sampling || document.visibilityState !== 'visible') return; sampling = true;
        let prev = performance.now(), frames = 0, slow = 0; const t0 = prev, l0 = longMs;
        const f = function (t) {
          frames++; if (t - prev > 50) slow++; prev = t;
          if (t - t0 < 2500 && document.visibilityState === 'visible') requestAnimationFrame(f); else finish(t - t0, frames, slow, longMs - l0);
        };
        requestAnimationFrame(f);
      }
      function finish(dur, frames, slow, lms) {
        sampling = false; if (frames < 20) return;
        const ratio = slow / frames; P.win++; P.samples++; LSs('rw_perf_n', P.samples);
        P.jank = P.jank * 0.6 + ratio * 0.4; P.long = lms;
        const bad = ratio > 0.25 || (lms > 900 && ratio > 0.12);
        const good = ratio < 0.06 && lms < 250;
        let streak = Number(LSg('rw_perf_bad') || 0), gstreak = Number(LSg('rw_perf_good') || 0);
        if (bad) { streak++; gstreak = 0; } else if (good) { gstreak++; streak = Math.max(0, streak - 1); } else { gstreak = 0; }
        LSs('rw_perf_bad', streak); LSs('rw_perf_good', gstreak);
        if (!P.lite && streak >= 3) { P.lite = true; P.since = Date.now(); LSs('rw_auto_lite', '1'); LSs('rw_auto_lite_ts', P.since); apply(); try { showToast('เครื่องเริ่มกระตุก — ลดเอฟเฟกต์ให้อัตโนมัติแล้วค่ะ ⚡ (ปิดได้ที่เมนู 🎛️ ลูกเล่น)', 'info'); } catch (e) {} }
        else if (P.lite && gstreak >= 12 && Date.now() - P.since > 3 * 86400000) { P.lite = false; LSs('rw_auto_lite', '0'); LSs('rw_perf_bad', 0); apply(); }
      }
      let st = 0;
      window.addEventListener('scroll', function () { lastScroll = Date.now(); clearTimeout(st); st = setTimeout(function () { sample(); }, 120); }, { passive: true, capture: true });
      window.addEventListener('rwfx', apply);
      P.report = function () { return { lite: P.lite && enabled(), jankPct: Math.round(P.jank * 100), samples: P.samples, tier: (window.rwDev && window.rwDev.tier) || '', fps: (window.rwDev && window.rwDev.fps) || 0 }; };
      apply();
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
# panel: toggle + info
rep("        ['swipe', '👆 ปัดย้อนกลับ/ไปต่อ',","        ['auto', '⚡ ปรับประสิทธิภาพอัตโนมัติ', 'ถ้าเครื่องกระตุก ระบบลดเอฟเฟกต์ให้เอง และกลับมาเต็มเมื่อลื่นขึ้น (ใช้ข้อมูลในเครื่องนี้เท่านั้น ไม่ส่งออก)', true],\n        ['swipe', '👆 ปัดย้อนกลับ/ไปต่อ',")
rep("""            + '</div>';
        };
        draw(); document.body.appendChild(d);""","""            + (function () { const r = window.rwPerf && window.rwPerf.report ? window.rwPerf.report() : null; return r ? '<div style="margin-top:12px;font-size:11px;color:#94a3b8;text-align:center">เครื่องนี้: ' + (r.tier ? 'ระดับ ' + r.tier + ' • ' : '') + (r.fps ? r.fps + ' fps • ' : '') + 'ความกระตุกเฉลี่ย ' + r.jankPct + '% (' + r.samples + ' ครั้งที่วัด) • โหมดประหยัด: ' + (r.lite ? 'เปิดอยู่' : 'ปิด') + '</div>' : ''; })()
            + '</div>';
        };
        draw(); document.body.appendChild(d);""")
rep("const APP_VERSION = '2.236.2';","const APP_VERSION = '2.237.0';")
rep("      { v: '2.236.2',","      { v: '2.237.0', date: '2026-12-20', how: ['เรียนรู้ประสิทธิภาพเครื่องจากการใช้งานจริง: วัดความกระตุกตอนเลื่อนและงานยาวในเครื่องนี้ ถ้ากระตุกต่อเนื่องจะลดเอฟเฟกต์ให้เอง (โหมดประหยัด) และกลับมาเต็มเมื่อลื่นขึ้นแล้วอย่างน้อย 3 วัน', 'ข้อมูลที่วัดเก็บในเครื่องนี้เท่านั้น ไม่ส่งขึ้น Cloud เพิ่ม (ข้อมูลรุ่นเครื่องยังเป็นแบบขอยินยอมเหมือนเดิม) • ดูสถานะ/ปิดได้ที่ เมนู 🎛️ ลูกเล่น'], pub: ['เครื่องกระตุกจะลดเอฟเฟกต์ให้อัตโนมัติ'], items: ['แอปลื่นขึ้นบนเครื่องที่กระตุก: ปรับเอฟเฟกต์อัตโนมัติตามเครื่อง'] },\n      { v: '2.236.2',")
open(p,'w',encoding='utf-8').write(s)
