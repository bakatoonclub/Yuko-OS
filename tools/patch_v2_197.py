p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# ---- terms section (before section 11)
sec='''        <div>
          <div class="font-bold text-sky-300 mb-0.5">10ก. ข้อมูลอุปกรณ์และประสิทธิภาพ (ขอความยินยอมแยกต่างหาก)</div>
          <p class="text-slate-300 mb-1"><b>เราเก็บอะไร:</b> ระบบปฏิบัติการและเวอร์ชัน รุ่น/โมเดลเครื่อง (เท่าที่เบราว์เซอร์เปิดเผย) ชนิดเบราว์เซอร์ จำนวนแกน CPU ขนาดหน่วยความจำ (RAM) โดยประมาณ ขนาดหน้าจอและความละเอียด ชื่อชิปกราฟิก ค่าความลื่น (เฟรมต่อวินาที) ชนิดการเชื่อมต่อเครือข่าย และระดับสเป็กที่ระบบประเมิน (ต่ำ/กลาง/สูง) <b>เราไม่เก็บ</b> ตำแหน่งที่อยู่ รายชื่อผู้ติดต่อ เนื้อหาข้อความ รูป หรือหมายเลขประจำเครื่อง (IMEI/Serial)</p>
          <p class="text-slate-300 mb-1"><b>เพื่ออะไร:</b> ปรับคุณภาพไลฟ์สด วิดีโอ รูปภาพ และแอนิเมชันให้เหมาะกับเครื่อง (ทั้ง Android และ iOS ทุกรุ่น สเป็กต่ำ กลาง สูง) ให้ภาพคมและเสถียรในเครื่องแรง และไม่กระตุกในเครื่องเก่า รวมถึงใช้เป็นสถิติรวมเพื่อพัฒนาและแก้บั๊กของระบบ</p>
          <p class="text-slate-300 mb-1"><b>ใครเห็น:</b> เก็บไว้ในฐานข้อมูลของเราและเจ้าของ/แอดมินเท่านั้นที่เห็น ไม่ขาย ไม่ส่งต่อให้บุคคลภายนอก ไม่ใช้โฆษณา เก็บเท่าที่จำเป็น และคุณลบ/ถอนความยินยอมได้ทุกเมื่อที่ เมนู › ข้อมูลเครื่องของฉัน (ข้อมูลที่เก็บบน Cloud จะถูกลบทันที)</p>
          <p class="text-emerald-300 mb-1"><b>ถ้ายินยอม คุณจะได้:</b> ไลฟ์สดและวิดีโอที่ปรับคุณภาพ/บิตเรตให้เหมาะกับเครื่องอัตโนมัติ (ภาพคมสุดเท่าที่เครื่องไหว) แอปลื่นขึ้นบนเครื่องสเป็กต่ำ และปุ่มเลือก 720p/1080p ที่ใช้งานได้เต็มที่</p>
          <p class="text-amber-300"><b>ถ้าไม่ยินยอม คุณจะเสีย:</b> สิทธิ์ใช้งานไลฟ์สด (เพราะต้องรู้ความแรงของเครื่องก่อนจึงจะไลฟ์ได้เสถียร) และการปรับประสิทธิภาพอัตโนมัติตามเครื่อง แอปจะใช้ค่ามาตรฐานปลอดภัยแทน ฟีเจอร์อื่นยังใช้ได้ตามปกติ</p>
        </div>

'''
i=s.index('        <div>\n          <div class="font-bold text-sky-300 mb-0.5">11. การระงับและลบบัญชี</div>')
s=s[:i]+sec+s[i:]
rep("const TERMS_VERSION = '2026-12-20.2';","const TERMS_VERSION = '2026-12-20.3';")
rep("      showToast('ยอมรับข้อตกลงการใช้งานและนโยบายความเป็นส่วนตัวแล้วค่ะ', 'success');\n    });","      showToast('ยอมรับข้อตกลงการใช้งานและนโยบายความเป็นส่วนตัวแล้วค่ะ', 'success');\n      setTimeout(() => { try { window.rwDevAsk && window.rwDevAsk(); } catch (e) {} }, 700);\n    });")
# ---- module (after cloud IIFEs)
mod=r'''    // ===== v2.197 ข้อมูลเครื่อง & ประสิทธิภาพ (ขอยินยอมชัดเจน → เก็บใน Cloud (devices/{uid}) → ปรับระบบตามสเป็ก) =====
    (function () {
      const VER = '2026-12-20.3'; const $ = (id) => document.getElementById(id);
      const meU = () => (state.users || []).find(x => x.id === state.currentUserId) || null;
      const get = (k) => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
      const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
      const IOS = { '320x568': 'iPhone SE (รุ่นแรก)/5s', '375x667': 'iPhone SE/6/7/8', '414x736': 'iPhone 6-8 Plus', '375x812': 'iPhone X/XS/11 Pro/12-13 mini', '414x896': 'iPhone XR/XS Max/11/11 Pro Max', '390x844': 'iPhone 12/13/14/12-13 Pro', '428x926': 'iPhone 12-14 Plus/Pro Max', '393x852': 'iPhone 14 Pro/15/15 Pro/16', '430x932': 'iPhone 14-16 Plus/Pro Max', '402x874': 'iPhone 16 Pro', '440x956': 'iPhone 16 Pro Max' };
      function sampleFps(ms) { return new Promise(res => { let n = 0; const t0 = performance.now(); const f = (t) => { n++; if (t - t0 < ms) requestAnimationFrame(f); else res(Math.round(n * 1000 / (t - t0))); }; requestAnimationFrame(f); }); }
      async function probe() {
        const ua = navigator.userAgent || ''; const w = Math.min(screen.width, screen.height), h = Math.max(screen.width, screen.height);
        const o = { os: /iPhone|iPad|iPod/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'อื่นๆ', cores: navigator.hardwareConcurrency || 0, mem: navigator.deviceMemory || 0, w: screen.width, h: screen.height, dpr: Math.round((window.devicePixelRatio || 1) * 100) / 100, gpu: '', model: '', osv: '', touch: navigator.maxTouchPoints || 0 };
        o.browser = /CriOS|Chrome/.test(ua) && !/Edg/.test(ua) ? 'Chrome' : /Edg/.test(ua) ? 'Edge' : /FxiOS|Firefox/.test(ua) ? 'Firefox' : /Safari/.test(ua) ? 'Safari' : 'อื่นๆ';
        const mv = /(?:iPhone OS|CPU OS|Android|Windows NT|Mac OS X) ([\d._]+)/.exec(ua); if (mv) o.osv = mv[1].replace(/_/g, '.');
        try { const hv = await navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion']); if (hv.model) o.model = hv.model; if (hv.platformVersion) o.osv = hv.platformVersion; } catch (e) {}
        if (!o.model && o.os === 'iOS') o.model = IOS[w + 'x' + h] || ('iPhone/iPad ' + w + '×' + h);
        try { const cv = document.createElement('canvas'); const gl = cv.getContext('webgl') || cv.getContext('experimental-webgl'); const ex = gl && gl.getExtension('WEBGL_debug_renderer_info'); if (ex) o.gpu = String(gl.getParameter(ex.UNMASKED_RENDERER_WEBGL) || '').slice(0, 80); } catch (e) {}
        try { const c = navigator.connection; if (c) { o.net = c.effectiveType || ''; o.dl = c.downlink || 0; } } catch (e) {}
        try { o.fps = await sampleFps(1200); } catch (e) { o.fps = 0; }
        let sc = 0;
        if (o.cores >= 8) sc += 2; else if (o.cores >= 6) sc += 1; else if (o.cores && o.cores <= 2) sc -= 2;
        if (o.mem >= 6) sc += 2; else if (o.mem >= 4) sc += 1; else if (o.mem && o.mem <= 2) sc -= 2;
        if (o.os === 'iOS') { if (h >= 844) sc += 2; else if (h >= 736) sc += 0; else sc -= 1; if (parseFloat(o.osv) >= 16) sc += 1; }
        const g = o.gpu.toLowerCase(); let m;
        if ((m = /adreno[^0-9]*([0-9]{3})/.exec(g))) { const n = +m[1]; sc += n >= 700 ? 2 : n >= 600 ? 0 : -1; } else if (/mali-g(7|9)/.test(g)) sc += 1; else if (/mali-(t|g3|g5)/.test(g)) sc -= 1;
        let tier = sc >= 3 ? 'high' : (sc <= -1 ? 'low' : 'mid');
        if (o.fps && o.fps < 24) tier = 'low'; else if (o.fps && o.fps < 45 && tier === 'high') tier = 'mid';
        if (o.os === 'iOS' && tier === 'low') tier = 'mid';
        o.tier = tier; o.ts = Date.now(); return o;
      }
      function applyLite() { try { document.documentElement.classList.toggle('rw-lite', !!(window.rwDev && window.rwDev.tier === 'low' && !window.rwDev.declined)); } catch (e) {} }
      (function () { const st = document.createElement('style'); st.textContent = '.rw-lite *{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}.rw-lite .animate-pulse,.rw-lite .animate-spin{animation-duration:2.4s!important}.rw-lite .glass{box-shadow:none!important}'; document.head.appendChild(st); })();
      function profile() { try { return JSON.parse(get('rw_dev_v1') || 'null'); } catch (e) { return null; } }
      function consented() { return get('rw_dev_ack') === '1' && get('rw_dev_ver') === VER; }
      async function sync(force) {
        try {
          const C = window.YukoCloud; const cu = meU(); const o = window.rwDev; if (!C || !C.ready || !C.user || !C.db || !cu || cu.cloudUid !== C.user.uid || !o || o.declined || !consented()) return false;
          if (!force && Date.now() - Number(get('rw_dev_sync') || 0) < 12 * 3600 * 1000) return false;
          const doc = { os: String(o.os || '').slice(0, 20), osv: String(o.osv || '').slice(0, 20), model: String(o.model || '').slice(0, 60), browser: String(o.browser || '').slice(0, 20), cores: +o.cores || 0, mem: +o.mem || 0, w: +o.w || 0, h: +o.h || 0, dpr: +o.dpr || 0, gpu: String(o.gpu || '').slice(0, 80), fps: +o.fps || 0, net: String(o.net || '').slice(0, 10), tier: o.tier || 'mid', ver: APP_VERSION, consentVer: VER, live: window.__rwLiveStat || null, at: Date.now() };
          await C.db.collection('devices').doc(C.user.uid).set(doc); set('rw_dev_sync', String(Date.now())); return true;
        } catch (e) { return false; }
      }
      async function refresh() { const o = await probe(); window.rwDev = o; set('rw_dev_v1', JSON.stringify(o)); applyLite(); sync(true); return o; }
      function sheet(html, onReady) {
        $('rwDevSheet')?.remove(); const d = document.createElement('div'); d.id = 'rwDevSheet'; d.style.cssText = 'position:fixed;inset:0;z-index:9650;background:rgba(0,0,0,.7);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center';
        d.innerHTML = '<div style="width:100%;max-width:460px;max-height:92vh;overflow:auto;background:#1c1d22;border:1px solid rgba(255,255,255,.1);border-radius:28px 28px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom));color:#fff">' + html + '</div>';
        document.body.appendChild(d); onReady && onReady(d); return d;
      }
      const li = (t) => '<li style="margin:3px 0">' + t + '</li>';
      function askHtml() {
        return '<div style="text-align:center;font-size:38px">📱</div><div style="text-align:center;font-weight:900;font-size:17px;margin:4px 0 10px">ขออนุญาตอ่านข้อมูลเครื่องของคุณ</div>'
          + '<div style="font-size:12.5px;line-height:1.65;color:#cbd5e1"><b style="color:#fff">ขออะไร:</b> ระบบปฏิบัติการ รุ่น/โมเดลเครื่อง เบราว์เซอร์ จำนวนแกน CPU ขนาด RAM โดยประมาณ ขนาดหน้าจอ ชื่อชิปกราฟิก ความลื่น (FPS) ชนิดเครือข่าย และระดับสเป็ก (ต่ำ/กลาง/สูง)<br><b style="color:#fff">เพื่ออะไร:</b> ปรับภาพไลฟ์/วิดีโอ/แอนิเมชันให้เหมาะกับเครื่องคุณ (Android และ iOS ทุกรุ่น) และเก็บเป็นสถิติรวมเพื่อพัฒนาระบบ<br><b style="color:#fff">ไม่เก็บ:</b> ตำแหน่ง รายชื่อติดต่อ เนื้อหาแชต รูป หรือเลขประจำเครื่อง<br><b style="color:#fff">ใครเห็น:</b> เจ้าของ/แอดมินเท่านั้น ไม่ขาย ไม่ส่งต่อ ลบ/ถอนได้ทุกเมื่อที่ เมนู › ข้อมูลเครื่องของฉัน</div>'
          + '<div style="margin-top:10px;padding:10px 12px;border-radius:14px;background:rgba(16,185,129,.12);font-size:12.5px;color:#a7f3d0"><b>ถ้ายินยอม ได้:</b><ul style="margin:4px 0 0 16px;list-style:disc">' + li('คุณภาพไลฟ์/วิดีโอปรับตามเครื่องอัตโนมัติ ภาพคมและเสถียร') + li('เลือก 720p / 1080p ได้เต็มที่') + li('แอปลื่นขึ้นบนเครื่องสเป็กต่ำ') + '</ul></div>'
          + '<div style="margin-top:8px;padding:10px 12px;border-radius:14px;background:rgba(245,158,11,.12);font-size:12.5px;color:#fde68a"><b>ถ้าไม่ยินยอม เสีย:</b><ul style="margin:4px 0 0 16px;list-style:disc">' + li('ใช้ไลฟ์สดไม่ได้ (ต้องรู้ความแรงเครื่องก่อน)') + li('ไม่มีการปรับประสิทธิภาพอัตโนมัติ ใช้ค่ามาตรฐานแทน') + '</ul>ฟีเจอร์อื่นใช้ได้ตามปกติ เปลี่ยนใจได้ภายหลัง</div>'
          + '<button id="rwDvY" style="width:100%;height:48px;margin-top:14px;border-radius:999px;background:#0866FF;font-weight:800;font-size:15px">ยินยอม</button><button id="rwDvN" style="width:100%;height:44px;margin-top:6px;border-radius:999px;color:#94a3b8;font-weight:600;font-size:14px">ไม่ยินยอม</button>';
      }
      function ask() {
        return new Promise(res => sheet(askHtml(), (d) => {
          d.querySelector('#rwDvY').onclick = async () => { d.remove(); set('rw_dev_ack', '1'); set('rw_dev_ver', VER); await refresh(); showToast('ขอบคุณค่ะ ปรับประสิทธิภาพตามเครื่องให้แล้ว ✨', 'success'); res(window.rwDev); };
          d.querySelector('#rwDvN').onclick = () => { d.remove(); set('rw_dev_ack', '0'); set('rw_dev_ver', VER); window.rwDev = { tier: 'mid', declined: true }; applyLite(); showToast('ไม่เป็นไรค่ะ ใช้ค่ามาตรฐานแทน (ไลฟ์สดจะใช้ไม่ได้จนกว่าจะยินยอม)', 'info'); res(window.rwDev); };
        }));
      }
      window.rwDevAsk = function () { if (get('rw_dev_ver') === VER && get('rw_dev_ack')) return Promise.resolve(window.rwDev); return ask(); };
      window.rwDevEnsure = async function () {
        if (get('rw_dev_ack') === '1' && get('rw_dev_ver') === VER) { if (!window.rwDev || window.rwDev.declined) { const p = profile(); if (p) window.rwDev = p; else await refresh(); } return window.rwDev; }
        if (get('rw_dev_ack') === '0' && get('rw_dev_ver') === VER) { window.rwDev = { tier: 'mid', declined: true }; return ask(); } // ถามอีกครั้งตอนจะใช้ฟีเจอร์ที่ต้องใช้ข้อมูลเครื่อง
        return ask();
      };
      async function withdraw() {
        set('rw_dev_ack', '0'); set('rw_dev_ver', VER); try { localStorage.removeItem('rw_dev_v1'); } catch (e) {} window.rwDev = { tier: 'mid', declined: true }; applyLite();
        try { const C = window.YukoCloud; if (C && C.ready && C.user && C.db) await C.db.collection('devices').doc(C.user.uid).delete(); } catch (e) {}
      }
      function panel() {
        const o = (window.rwDev && !window.rwDev.declined ? window.rwDev : profile()) || null; const on = consented();
        const row = (k, v) => v || v === 0 ? '<div style="display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06)"><span style="color:#94a3b8">' + k + '</span><b style="text-align:right">' + escapeHtml(String(v)) + '</b></div>' : '';
        const tn = { low: 'ต่ำ (ประหยัด)', mid: 'กลาง', high: 'สูง' };
        sheet('<div style="text-align:center;font-size:34px">📱</div><div style="text-align:center;font-weight:900;font-size:17px;margin:2px 0 4px">ข้อมูลเครื่องของฉัน</div><div style="text-align:center;font-size:12px;color:' + (on ? '#6ee7b7' : '#fcd34d') + ';margin-bottom:10px">' + (on ? '✅ ยินยอมแล้ว — กำลังปรับประสิทธิภาพตามเครื่อง' : '⛔ ยังไม่ยินยอม — ใช้ค่ามาตรฐาน / ไลฟ์สดใช้ไม่ได้') + '</div>'
          + (o && on ? '<div style="font-size:13px">' + row('ระบบ', (o.os || '') + ' ' + (o.osv || '')) + row('รุ่น/โมเดล', o.model) + row('เบราว์เซอร์', o.browser) + row('CPU (แกน)', o.cores) + row('RAM (GB โดยประมาณ)', o.mem) + row('หน้าจอ', o.w + '×' + o.h + ' @' + o.dpr + 'x') + row('กราฟิก', o.gpu) + row('ความลื่น (FPS)', o.fps) + row('เครือข่าย', o.net) + row('ระดับสเป็ก', tn[o.tier] || o.tier) + '</div>' : '<div style="font-size:12.5px;color:#cbd5e1;text-align:center">ยังไม่มีข้อมูลเครื่องที่เก็บไว้</div>')
          + '<div style="font-size:11px;color:#94a3b8;margin-top:10px;line-height:1.6">เห็นเฉพาะเจ้าของ/แอดมิน ไม่ขาย ไม่ส่งต่อ ไม่เก็บตำแหน่ง/รายชื่อ/เนื้อหาแชต รายละเอียดในข้อกำหนดข้อ 10ก.</div>'
          + (on ? '<button id="rwDpR" style="width:100%;height:44px;margin-top:12px;border-radius:999px;background:rgba(255,255,255,.08);font-weight:700;font-size:14px">🔄 ตรวจเครื่องใหม่ + ซิงก์</button><button id="rwDpW" style="width:100%;height:44px;margin-top:8px;border-radius:999px;border:1px solid rgba(251,113,133,.35);color:#fda4af;font-weight:700;font-size:14px">ถอนความยินยอม + ลบข้อมูลที่เก็บไว้</button>' : '<button id="rwDpY" style="width:100%;height:48px;margin-top:12px;border-radius:999px;background:#0866FF;font-weight:800;font-size:15px">ยินยอมให้อ่านข้อมูลเครื่อง</button>')
          + '<button id="rwDpX" style="width:100%;height:40px;margin-top:6px;color:#94a3b8;font-weight:600">ปิด</button>', (d) => {
            d.addEventListener('click', async (e) => { if (e.target === d || e.target.id === 'rwDpX') { d.remove(); return; }
              if (e.target.id === 'rwDpR') { e.target.textContent = 'กำลังตรวจ...'; await refresh(); d.remove(); panel(); }
              else if (e.target.id === 'rwDpW') { await withdraw(); d.remove(); showToast('ถอนความยินยอมและลบข้อมูลแล้วค่ะ', 'success'); }
              else if (e.target.id === 'rwDpY') { d.remove(); await ask(); } });
          });
      }
      window.rwDevPanel = panel;
      // ---- สถิติสเป็กเครื่องสำหรับแอดมิน + ตั้งค่าบิตเรตตามระดับ
      async function stats() {
        const C = window.YukoCloud; if (!C || !C.db || !['owner', 'admin'].includes(C.myRole)) { showToast('เฉพาะเจ้าของ/แอดมินค่ะ', 'warn'); return; }
        const d = sheet('<div style="text-align:center;font-weight:900;font-size:16px">📊 สเป็กเครื่องผู้ใช้</div><div id="rwDsB" style="font-size:12.5px;color:#cbd5e1;margin-top:10px">กำลังโหลด...</div>', (d0) => d0.addEventListener('click', (e) => { if (e.target === d0 || e.target.id === 'rwDsX') d0.remove(); }));
        try {
          const sn = await C.db.collection('devices').orderBy('at', 'desc').limit(500).get(); const rows = sn.docs.map(x => x.data()); const n = rows.length || 1;
          const cnt = (f) => { const m = {}; rows.forEach(r => { const k = f(r) || 'ไม่ทราบ'; m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
          const bar = (arr, lim) => arr.slice(0, lim || 6).map(([k, v]) => '<div style="display:flex;align-items:center;gap:8px;margin:3px 0"><span style="width:112px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + escapeHtml(k) + '</span><div style="flex:1;height:8px;border-radius:9px;background:rgba(255,255,255,.08)"><div style="height:8px;border-radius:9px;background:linear-gradient(90deg,#38bdf8,#a855f7);width:' + Math.round(v / n * 100) + '%"></div></div><b>' + v + '</b></div>').join('');
          const avg = (f) => Math.round(rows.reduce((a, r) => a + (+f(r) || 0), 0) / n * 10) / 10;
          const cfg = (await C.db.collection('config').doc('perf').get().catch(() => null)); const cf = (cfg && cfg.exists ? cfg.data() : {}) || {};
          const inp = (t, v) => '<label style="display:flex;justify-content:space-between;align-items:center;margin:5px 0">' + t + '<input data-pc="' + t + '" type="number" value="' + v + '" style="width:110px;height:34px;border-radius:10px;background:#0f1014;border:1px solid rgba(255,255,255,.15);color:#fff;text-align:right;padding:0 8px"></label>';
          $('rwDsB').innerHTML = '<b style="color:#fff">ผู้ที่ยินยอม ' + rows.length + ' เครื่อง</b> • เฉลี่ย CPU ' + avg(r => r.cores) + ' แกน • RAM ' + avg(r => r.mem) + ' GB • FPS ' + avg(r => r.fps)
            + '<div style="margin-top:10px;font-weight:700;color:#fff">ระบบ</div>' + bar(cnt(r => r.os)) + '<div style="margin-top:10px;font-weight:700;color:#fff">ระดับสเป็ก</div>' + bar(cnt(r => ({ low: 'ต่ำ', mid: 'กลาง', high: 'สูง' })[r.tier] || r.tier)) + '<div style="margin-top:10px;font-weight:700;color:#fff">รุ่นยอดนิยม</div>' + bar(cnt(r => r.model), 8) + '<div style="margin-top:10px;font-weight:700;color:#fff">เบราว์เซอร์</div>' + bar(cnt(r => r.browser), 4)
            + (C.myRole === 'owner' ? '<div style="margin-top:14px;padding:12px;border-radius:16px;background:rgba(255,255,255,.05)"><div style="font-weight:800;color:#fff;margin-bottom:4px">⚙️ บิตเรตไลฟ์ตามระดับ (kbps) — ใช้กับทุกเครื่อง</div>' + inp('low', Math.round(((cf.low || {}).br || 500000) / 1000)) + inp('mid', Math.round(((cf.mid || {}).br || 1100000) / 1000)) + inp('high', Math.round(((cf.high || {}).br || 2000000) / 1000)) + '<button id="rwDsS" style="width:100%;height:42px;margin-top:8px;border-radius:999px;background:#0866FF;font-weight:800">บันทึกค่า</button></div>' : '')
            + '<button id="rwDsX" style="width:100%;height:40px;margin-top:8px;color:#94a3b8;font-weight:600">ปิด</button>';
          const sb = $('rwDsS'); if (sb) sb.onclick = async () => { const g = (k) => Math.max(200, Math.min(8000, +d.querySelector('[data-pc="' + k + '"]').value || 0)) * 1000; try { await C.db.collection('config').doc('perf').set({ low: { br: g('low') }, mid: { br: g('mid') }, high: { br: g('high') }, updatedAt: Date.now() }); showToast('บันทึกแล้ว ผู้ใช้จะได้ค่าใหม่ในครั้งถัดไปที่เปิดแอป', 'success'); } catch (e) { showToast('บันทึกไม่ได้ (ต้องวาง Rules ใหม่)', 'warn'); } };
        } catch (e) { $('rwDsB').textContent = 'โหลดไม่ได้ — ต้องวาง Firestore Rules ใหม่ก่อนค่ะ'; try { rwErrCard('โหลดสถิติเครื่องไม่สำเร็จ', e); } catch (x) {} }
      }
      window.rwDevStats = stats;
      // ---- ค่าตั้งจากแอดมิน (config/perf) → ใช้กับ lvTier
      async function loadCfg() { try { const C = window.YukoCloud; if (!C || !C.ready || !C.user || !C.db || window.__rwCfgAt) return; window.__rwCfgAt = 1; const d = await C.db.collection('config').doc('perf').get(); if (d.exists) window.rwPerfCfg = d.data(); } catch (e) {} }
      // ---- เริ่มต้น
      const p0 = get('rw_dev_ack') === '1' && get('rw_dev_ver') === VER ? profile() : null; if (p0) window.rwDev = p0; applyLite();
      setInterval(() => { try { const C = window.YukoCloud; if (C && C.ready && C.user) { loadCfg(); if (consented()) sync(false); } } catch (e) {} }, 15000);
      setTimeout(() => { try { if (consented() && !profile()) refresh(); } catch (e) {} }, 4000);
    })();

'''
k=s.index("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
s=s[:k]+mod+s[k:]
# lvTier consumes remote cfg
rep("        return q ? Object.assign(t, q, { max: lvQSel() === '1080' ? Math.min(b.max, 3) : b.max }) : t;","        const rc = (window.rwPerfCfg || {})[(window.rwDev && window.rwDev.tier) || 'mid']; if (rc && rc.br) { t.br = rc.br; }\n        return q ? Object.assign(t, q, { max: lvQSel() === '1080' ? Math.min(b.max, 3) : b.max }, rc && rc.br ? { br: Math.max(rc.br, q.br) } : {}) : t;")
# live gate
rep("        if (!(await rwConsent('📷🎙️', 'ขอใช้กล้องและไมโครโฟน'","        try { await window.rwDevEnsure(); } catch (e) {}\n        if (window.rwDev && window.rwDev.declined) { showToast('ต้องยินยอมให้อ่านข้อมูลเครื่องก่อน จึงจะไลฟ์สดได้ (ตั้งค่าที่ เมนู › ข้อมูลเครื่องของฉัน)', 'warn'); return; }\n        if (!(await rwConsent('📷🎙️', 'ขอใช้กล้องและไมโครโฟน'")
# drawer rows + actions
rep('            <button type="button" data-ld-action="passkey"','            <button type="button" data-ld-action="mydevice" class="w-full text-left px-3 py-2.5 rounded-xl bg-[#242526] text-xs font-semibold text-slate-200">📱 ข้อมูลเครื่องของฉัน</button>\n            <button type="button" id="ldDevStatsRow" data-ld-action="devstats" class="hidden w-full text-left px-3 py-2.5 rounded-xl bg-[#242526] text-xs font-semibold text-slate-200">📊 สเป็กเครื่องผู้ใช้ (แอดมิน)</button>\n            <button type="button" data-ld-action="passkey"')
rep("        else if (act === 'update') checkForNewVersion(true);","        else if (act === 'mydevice') { setTimeout(() => window.rwDevPanel && window.rwDevPanel(), 80); }\n        else if (act === 'devstats') { setTimeout(() => window.rwDevStats && window.rwDevStats(), 80); }\n        else if (act === 'update') checkForNewVersion(true);")
rep("      updateFeedDriveBadge();\n      _ldShow(wrap, panel);","      updateFeedDriveBadge();\n      try { const C0 = window.YukoCloud; document.getElementById('ldDevStatsRow')?.classList.toggle('hidden', !(C0 && ['owner', 'admin'].includes(C0.myRole))); } catch (e) {}\n      _ldShow(wrap, panel);")
rep("const APP_VERSION = '2.196.0';","const APP_VERSION = '2.197.0';")
rep("      { v: '2.196.0',","      { v: '2.197.0', date: '2026-12-20', how: ['ดู/ถอน/ลบข้อมูลเครื่องได้ที่ เมนู › บัญชี & ความปลอดภัย › ข้อมูลเครื่องของฉัน', 'ข้อกำหนดฉบับใหม่ ข้อ 10ก. อธิบายว่าเก็บอะไร เพื่ออะไร ยินยอมได้อะไร ไม่ยินยอมเสียอะไร (ต้องกดยอมรับใหม่)'], pub: ['ขอความยินยอมอ่านข้อมูลเครื่อง (รุ่น CPU RAM หน้าจอ กราฟิก ความลื่น) อย่างชัดเจน พร้อมบอกว่ายินยอมได้อะไร / ไม่ยินยอมเสียอะไร และรวมในข้อกำหนดการใช้งาน', 'เก็บสเป็กเครื่องของผู้ที่ยินยอมในฐานข้อมูล (เห็นเฉพาะเจ้าของ/แอดมิน ลบได้ทุกเมื่อ) เพื่อปรับประสิทธิภาพให้เหมาะกับ Android/iOS ทุกรุ่น ทั้งสเป็กต่ำ กลาง สูง', 'เครื่องสเป็กต่ำเข้าโหมดประหยัด (ปิดเอฟเฟกต์เบลอ ลดแอนิเมชัน) ไลฟ์/คุณภาพปรับตามระดับและค่าที่แอดมินตั้ง', 'ไม่ยินยอม = ใช้ไลฟ์สดไม่ได้ ฟีเจอร์อื่นใช้ได้ตามปกติ'], items: ['TERMS_VERSION 2026-12-20.3 (10ก.), rwDevice module: probe+fps+iOS model map, sync → devices/{uid}, config/perf → lvTier, rw-lite, rwDevStats (admin)', 'rules: devices (owner write/delete, staff read), config (read signedIn, owner write)'] },\n      { v: '2.196.0',")
open(p,'w',encoding='utf-8').write(s)
# rules
r=open('firestore.rules',encoding='utf-8').read()
a="    match /adminLog/{id} {"
assert r.count(a)==1
r=r.replace(a,"""    // v2.197 ข้อมูลเครื่อง (ผู้ใช้ยินยอมแล้วเท่านั้น): เจ้าของลบ/เขียนเอกสารตัวเอง, เจ้าของระบบ/แอดมินอ่านได้
    match /devices/{uid} {
      allow read: if isOwner(uid) || ownerAcct() || canModerate();
      allow create, update: if isOwner(uid) && request.resource.size() < 4 && request.resource.data.keys().hasOnly(['os', 'osv', 'model', 'browser', 'cores', 'mem', 'w', 'h', 'dpr', 'gpu', 'fps', 'net', 'tier', 'ver', 'consentVer', 'live', 'at'])
        && request.resource.data.tier in ['low', 'mid', 'high'];
      allow delete: if isOwner(uid);
    }
    // ค่าปรับประสิทธิภาพที่เจ้าของระบบตั้ง (ทุกคนอ่านได้)
    match /config/{doc} {
      allow read: if signedIn();
      allow write: if ownerAcct();
    }
    match /adminLog/{id} {""")
open('firestore.rules','w',encoding='utf-8').write(r)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.196.0**","**v2.197.0**",1).rstrip('\n')+"\n- v2.197: ยินยอมข้อมูลเครื่องชัดเจน (ข้อกำหนด 10ก. v.3), devices/{uid} + config/perf, สถิติแอดมิน, โหมดประหยัด; ไม่ยินยอม=ไลฟ์ไม่ได้ — ต้องวาง Rules ใหม่\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
