p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
mod = r"""    // ===== v2.239.1 ยามเฝ้าพื้นที่เก็บข้อมูล: ย่อรูป data: ใหญ่ในเครื่องอัตโนมัติก่อนเต็ม + แจ้งเฉพาะเมื่อแก้ไม่ได้จริง =====
    (function () {
      const LIMIT = 3200000, BIG = 60000; let busy = false, lastRun = 0;
      function usage() { let n = 0; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); n += k.length + (localStorage.getItem(k) || '').length; } } catch (e) {} return n; }
      function topKeys() { const a = []; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); a.push([k, (localStorage.getItem(k) || '').length]); } } catch (e) {} return a.sort(function (x, y) { return y[1] - x[1]; }).slice(0, 3); }
      function collect(o, out, depth) {
        if (!o || typeof o !== 'object' || depth > 8) return;
        const ks = Object.keys(o);
        for (let i = 0; i < ks.length; i++) { const v = o[ks[i]]; if (typeof v === 'string') { if (v.length > BIG && v.indexOf('data:image/') === 0) out.push([o, ks[i]]); } else if (v && typeof v === 'object') collect(v, out, depth + 1); }
      }
      function shrink(src, max, q) {
        return new Promise(function (res) {
          const im = new Image(); im.onload = function () {
            try { const sc = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)); const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * sc)); c.height = Math.max(1, Math.round(im.naturalHeight * sc)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', q)); } catch (e) { res(''); }
          }; im.onerror = function () { res(''); }; im.src = src;
        });
      }
      async function run(force) {
        if (busy) return; if (!force && Date.now() - lastRun < 60000) return;
        busy = true; lastRun = Date.now(); window.__rwGuardBusy = true;
        try {
          const before = usage(); if (!force && before < LIMIT) return;
          const refs = []; collect(state, refs, 0);
          refs.sort(function (a, b) { return String(b[0][b[1]]).length - String(a[0][a[1]]).length; });
          let saved = 0, i = 0;
          for (; i < refs.length; i++) {
            const o = refs[i][0], k = refs[i][1], v = o[k]; if (typeof v !== 'string' || v.length <= BIG) continue;
            const lvl = saved < 400000 ? [1000, 0.72] : [720, 0.6];
            const nv = await shrink(v, lvl[0], lvl[1]);
            if (nv && nv.length < v.length * 0.85) { saved += v.length - nv.length; o[k] = nv; }
            if (i % 5 === 4) await new Promise(function (r) { setTimeout(r, 30); });
          }
          try { saveState(); } catch (e) {}
          const after = usage();
          if (after > 4300000) { const t = topKeys(); showToast('พื้นที่ในเครื่องยังแน่น (' + Math.round(after / 10000) / 100 + ' MB) ตัวที่ใหญ่สุด: ' + (t[0] ? t[0][0] : '-') + ' — สำรอง JSON แล้วลบแชท/รูปเก่าได้ที่ ตั้งค่า', 'warn'); }
          else if (force && saved > 0) showToast('ย่อรูปในเครื่องให้แล้ว ประหยัด ' + Math.round(saved / 1024) + ' KB ✨', 'success');
        } catch (e) {} finally { busy = false; window.__rwGuardBusy = false; }
      }
      window.rwStorageGuard = run; window.rwStorageUsage = usage;
      const sv = saveState; let tm = 0;
      saveState = function () { const r = sv.apply(this, arguments); clearTimeout(tm); tm = setTimeout(function () { run(false); }, 5000); return r; };
      setTimeout(function () { run(false); }, 8000);
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
rep("if (typeof showToast === 'function' && !(window.YukoCloud && window.YukoCloud.user)) showToast(__ok","try { if (window.rwStorageGuard) setTimeout(function () { window.rwStorageGuard(true); }, 200); } catch (e3) {}\n        if (typeof showToast === 'function' && !window.rwStorageGuard && !(window.YukoCloud && window.YukoCloud.user)) showToast(__ok")
rep("const APP_VERSION = '2.239.0';","const APP_VERSION = '2.239.1';")
rep("      { v: '2.239.0',","      { v: '2.239.1', date: '2026-12-20', how: ['ระบบย่อรูปที่ค้างในเครื่องอัตโนมัติก่อนพื้นที่เต็ม ไม่เด้งเตือนพื้นที่เต็มกวนอีก', 'ถ้าแก้เองไม่ได้จริง จะบอกชัดว่าอะไรใหญ่สุด'], pub: ['กันพื้นที่เก็บข้อมูลในเครื่องเต็ม'], items: ['กันพื้นที่เก็บข้อมูลในเครื่องเต็ม ย่อรูปใหญ่ให้อัตโนมัติ'] },\n      { v: '2.239.0',")
open(p,'w',encoding='utf-8').write(s)
