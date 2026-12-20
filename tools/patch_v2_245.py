p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
mod = r"""    // ===== v2.245 เดสก์ท็อป: ไม่มีเคอร์เซอร์แว่นขยาย + ชี้แล้วเด้ง/ออร่า + กดแล้วเด้ง/คลื่น/เสียง (ปิดได้ด้วยปุ่มลำโพง) =====
    (function () {
      const INT = 'button,a[href],[data-lightbox-src],[role=button],summary,label[for],.cursor-pointer,img.rounded-full,[data-ov-open],[data-mp]';
      const CSS0 = '.cursor-zoom-in,[data-lightbox-src],[style*="zoom-in"],[style*="zoom-out"],.cursor-zoom-out{cursor:pointer!important}';
      const CSS = 'html.rw-hfx :is(' + INT + '):not(input):not(textarea):not(.rw-nofx):not(.nav-btn){transition:scale .22s cubic-bezier(.3,1.7,.5,1),translate .22s cubic-bezier(.3,1.7,.5,1),filter .2s,box-shadow .25s}'
        + 'html.rw-hfx :is(' + INT + '):not(input):not(textarea):not(.rw-nofx):not(.nav-btn):not(.glass):not(.glass-accent):hover{scale:1.045;translate:0 -2px;filter:drop-shadow(0 0 9px rgba(125,211,252,.55)) brightness(1.1)}'
        + 'html.rw-hfx :is(.glass,.glass-accent).cursor-pointer:hover,html.rw-hfx .nav-btn:hover{scale:1.012;filter:drop-shadow(0 0 10px rgba(125,211,252,.35)) brightness(1.06)}'
        + 'html.rw-hfx .nav-btn{transition:scale .2s,filter .2s,background .2s}'
        + 'html.rw-hfx img.rounded-full:hover,html.rw-hfx [id*=vatar]:hover,html.rw-hfx [id*=Cover]:hover,html.rw-hfx [id*=cover]:hover{box-shadow:0 0 0 3px rgba(125,211,252,.65),0 0 26px rgba(168,85,247,.6)!important}'
        + 'html.rw-hfx [id*=Cover]:hover,html.rw-hfx [id*=cover]:hover{filter:brightness(1.1) saturate(1.15)}'
        + 'html.rw-hfx .rwpopA{animation:rwPopA .42s cubic-bezier(.3,1.6,.5,1)}'
        + '@keyframes rwPopA{0%{scale:1}28%{scale:.9}62%{scale:1.08}100%{scale:1}}'
        + '.rwrp{position:fixed;z-index:99999;pointer-events:none;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:2px solid rgba(125,211,252,.9);background:radial-gradient(circle,rgba(168,85,247,.35),transparent 70%);box-shadow:0 0 14px rgba(125,211,252,.8);animation:rwRp .55s ease-out forwards}'
        + '@keyframes rwRp{to{transform:scale(6);opacity:0}}'
        + '.rwsk{position:fixed;z-index:99999;pointer-events:none;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:#fff;box-shadow:0 0 8px #7dd3fc,0 0 14px #a855f7;animation:rwSk .55s ease-out forwards}'
        + '@keyframes rwSk{to{translate:var(--dx) var(--dy);opacity:0;scale:.3}}'
        + 'html.rw-lite .rwsk{display:none}'
        + '#rwSpk{position:relative;display:none;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:10px;padding:9px 12px;border-radius:14px;font-size:12px;font-weight:700;color:#e2e8f0;background:linear-gradient(135deg,rgba(30,41,75,.8),rgba(15,23,42,.8));border:1px solid rgba(148,163,184,.25);transition:box-shadow .25s,border-color .25s}'
        + 'html.rw-hfx #rwSpk{display:flex}#rwSpk:hover{border-color:rgba(125,211,252,.6);box-shadow:0 0 16px rgba(125,211,252,.35)}#rwSpk.off{color:#94a3b8}';
      let ac = null, lastSnd = 0;
      function mouseOk() { return !!(window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches); }
      function on() { return mouseOk() && window.rwFx && window.rwFx.on('hfx', true); }
      function snd() { return window.rwFx && window.rwFx.on('hsnd', true); }
      function apply() { document.documentElement.classList.toggle('rw-hfx', on()); spk(); }
      function pop(f) {
        if (!snd()) return; const now = Date.now(); if (now - lastSnd < 70) return; lastSnd = now;
        try { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = ac || new AC(); if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
          o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.9, t + 0.09); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.11, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.18); } catch (e) {}
      }
      function burst(x, y) {
        if (document.documentElement.classList.contains('rw-lite')) return;
        const r = document.createElement('i'); r.className = 'rwrp'; r.style.left = x + 'px'; r.style.top = y + 'px'; document.body.appendChild(r); setTimeout(function () { r.remove(); }, 600);
        for (let i = 0; i < 6; i++) { const a = Math.PI * 2 * i / 6 + Math.random() * 0.5, d = 26 + Math.random() * 22; const k = document.createElement('i'); k.className = 'rwsk'; k.style.left = x + 'px'; k.style.top = y + 'px'; k.style.setProperty('--dx', Math.cos(a) * d + 'px'); k.style.setProperty('--dy', Math.sin(a) * d + 'px'); document.body.appendChild(k); setTimeout(function () { k.remove(); }, 600); }
      }
      function spk() {
        const as = document.querySelector('aside'); let b = document.getElementById('rwSpk');
        if (!as) return; if (!b) { b = document.createElement('button'); b.id = 'rwSpk'; b.type = 'button'; b.className = 'rw-nofx'; b.addEventListener('click', function () { window.rwFx.set('hsnd', !snd()); spk(); if (snd()) pop(520); }); as.appendChild(b); }
        const s0 = snd(); b.classList.toggle('off', !s0); b.innerHTML = '<span style="font-size:17px">' + (s0 ? '🔊' : '🔇') + '</span><span>เสียงเอฟเฟกต์ ' + (s0 ? 'เปิด' : 'ปิด') + '</span>';
      }
      const st = document.createElement('style'); st.id = 'rwHfxCss'; st.textContent = CSS0 + CSS; document.head.appendChild(st);
      document.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || e.button !== 0 || !on()) return;
        const t = e.target && e.target.closest ? e.target.closest(INT) : null; if (!t || t.closest('.rw-nofx') || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
        burst(e.clientX, e.clientY); pop(t.tagName === 'IMG' ? 330 : 420 + Math.random() * 60);
        const rc = t.getBoundingClientRect(); if (rc.width * rc.height < 70000) { t.classList.remove('rwpopA'); void t.offsetWidth; t.classList.add('rwpopA'); setTimeout(function () { t.classList.remove('rwpopA'); }, 450); }
      }, true);
      window.addEventListener('rwfx', apply); setTimeout(apply, 600); setInterval(spk, 4000);
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
rep("        ['pet', '🐾 สัตว์เลี้ยงมาสคอต',","        ['hfx', '🖱️ เอฟเฟกต์ชี้/กดบนคอม', 'ชี้แล้วเด้งมีออร่า กดแล้วเด้งมีคลื่นและประกาย', true],\n        ['hsnd', '🔊 เสียงตอนกด (คอม)', 'เสียงป๊อปเบาๆ เปิด/ปิดได้ที่ปุ่มลำโพงเมนูซ้ายด้วย', true],\n        ['pet', '🐾 สัตว์เลี้ยงมาสคอต',")
rep("const APP_VERSION = '2.244.0';","const APP_VERSION = '2.245.0';")
rep("      { v: '2.244.0',","      { v: '2.245.0', date: '2026-12-20', how: ['คอม: เอาเคอร์เซอร์แว่นขยายออกทั้งหมด ใช้มือชี้แทน', 'เอาเมาส์ชี้ปุ่ม/รูป/โปรไฟล์/รูปปก: เด้งขึ้น มีออร่าเรืองแสง', 'กดแล้วเด้ง มีคลื่นและประกายแสง พร้อมเสียงป๊อปเบาๆ', 'ปุ่มลำโพงที่เมนูซ้ายเปิด/ปิดเสียงได้ และปิดเอฟเฟกต์ทั้งหมดได้ที่ ลูกเล่น & ธีม'], pub: ['เอฟเฟกต์เมาส์บนคอมครบ ไม่มีเคอร์เซอร์แว่นขยาย'], items: ['คอมชี้แล้วเด้งมีออร่า กดแล้วมีเสียง ไม่มีเคอร์เซอร์แว่นขยายแล้ว'] },\n      { v: '2.244.0',")
open(p,'w',encoding='utf-8').write(s)
