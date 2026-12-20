p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep("""        const vc = { width: { ideal: T.w }, height: { ideal: T.h }, frameRate: { ideal: T.fps, max: T.fps } };""","""        // v2.188.1 ไม่บังคับ 16:9 (ทำให้ครอป/ซูมเข้า) → ขออัตราส่วนเดียวกับเซนเซอร์ 4:3 ตามแนวจอ
        const por = (window.innerHeight || 1) >= (window.innerWidth || 1);
        const vc = { width: { ideal: por ? Math.round(T.h * 4 / 3 * 0.75) : Math.round(T.h * 4 / 3) }, height: { ideal: por ? Math.round(T.h * 4 / 3) : T.h }, aspectRatio: { ideal: por ? 3 / 4 : 4 / 3 }, frameRate: { ideal: T.fps, max: T.fps } };""")
rep("""        LV.stream.getAudioTracks().forEach(x => { x.enabled = LV.mic; }); LV.stream.getVideoTracks().forEach(x => { x.enabled = LV.cam; });
      }""","""        LV.stream.getAudioTracks().forEach(x => { x.enabled = LV.mic; }); LV.stream.getVideoTracks().forEach(x => { x.enabled = LV.cam; });
        try { // รีเซ็ตซูมให้เป็นกว้างสุดที่ไม่ครอป (บางเครื่องเริ่มที่ซูมเข้า)
          const tr0 = LV.stream.getVideoTracks()[0]; const cp = tr0.getCapabilities ? tr0.getCapabilities() : {};
          if (cp.zoom && cp.zoom.min != null) await tr0.applyConstraints({ advanced: [{ zoom: Math.max(cp.zoom.min, Math.min(1, cp.zoom.max)) }] });
        } catch (e) {}
      }""")
rep("""id="rwLiveVid" autoplay playsinline muted class="absolute inset-0 w-full h-full object-cover bg-slate-950">""","""id="rwLiveVid" autoplay playsinline muted class="absolute inset-0 w-full h-full object-contain bg-black">""")
rep("""        } catch (e) { showToast('สลับกล้อง/เลนส์ไม่ได้ค่ะ', 'warn'); }""","""        } catch (e) { showToast('สลับกล้อง/เลนส์ไม่ได้ค่ะ', 'warn'); try { rwLvReport('สลับกล้อง/เลนส์ไลฟ์ไม่ได้', e); } catch (x) {} }""")
rep("      async function lvLensInit() {","""      function rwLvReport(msg, e) { // v2.188.1 รายงานบั๊กกล้องไลฟ์ พร้อมรุ่นเครื่อง/ค่ากล้องจริง
        try {
          const tr = LV.stream && LV.stream.getVideoTracks()[0]; const st = tr && tr.getSettings ? tr.getSettings() : {}; const d = window.rwDev || {};
          const info = ' | เครื่อง: ' + [d.os, d.model, d.tier].filter(Boolean).join(' ') + ' | กล้องจริง: ' + (st.width || '?') + 'x' + (st.height || '?') + '@' + (st.frameRate || '?') + ' zoom=' + (st.zoom || '-') + ' facing=' + LV.facing;
          const er = (e && e.name ? e : new Error(String(e && e.message || e || msg))); try { er.message = (er.message || '') + info; } catch (x) {}
          if (typeof window.rwErrCard === 'function') window.rwErrCard(msg, er);
        } catch (x) {}
      }
      async function lvLensInit() {""")
rep("const APP_VERSION = '2.188.0';","const APP_VERSION = '2.188.1';")
rep("      { v: '2.188.0',","      { v: '2.188.1', date: '2026-12-20', how: ['ไลฟ์: ภาพจะไม่ถูกครอป/ซูมเข้าแล้ว ถ้ายังกว้างไม่พอเลือกเลนส์ 0.5× ได้'], pub: ['แก้กล้องไลฟ์ซูม/ครอปเกินทั้งกล้องหน้าและหลัง ใช้อัตราส่วนตามเซนเซอร์จริงของเครื่อง และรีเซ็ตซูมเริ่มต้น', 'ถ้ากล้องไลฟ์ผิดพลาด จะมีการ์ดให้กดส่งรายงานพร้อมรุ่นเครื่องถึงแอดมินทันที'], items: ['lvMedia: aspectRatio ideal 3:4/4:3 แทน 16:9 บังคับ, applyConstraints zoom=min(1,max), video object-contain', 'rwLvReport → rwErrCard พร้อม rwDev + track.getSettings'] },\n      { v: '2.188.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.188.0**","**v2.188.1**",1).rstrip('\n')+"\n- v2.188.1: แก้กล้องไลฟ์ครอป/ซูมเกิน (aspectRatio ตามเซนเซอร์, รีเซ็ตซูม, object-contain) + รายงานบั๊กกล้องพร้อมรุ่นเครื่อง\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
