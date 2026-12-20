p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
mod = r"""    // ===== v2.239 เดสก์ท็อป: แผงข้างซ้าย/ขวา + แสงตามเมาส์ + การ์ดลอย + คีย์ลัด (เปิดเมื่อจอกว้าง + ใช้เมาส์ + toggle desk) =====
    (function () {
      const CSS = '#rwDL,#rwDR{position:fixed;top:84px;width:var(--rwdw,260px);max-height:calc(100vh - 110px);overflow:auto;z-index:20;display:none;flex-direction:column;gap:12px;scrollbar-width:none}'
        + '#rwDL::-webkit-scrollbar,#rwDR::-webkit-scrollbar{display:none}'
        + 'body.rw-deskon #rwDL,body.rw-deskon #rwDR{display:flex}'
        + '.rwdc{position:relative;border-radius:20px;padding:14px;background:linear-gradient(160deg,rgba(30,41,75,.72),rgba(15,23,42,.72));border:1px solid rgba(148,163,184,.2);box-shadow:0 10px 30px rgba(0,0,0,.35);backdrop-filter:blur(10px);overflow:hidden;transition:transform .25s,border-color .25s,box-shadow .25s;animation:rwdIn .5s both}'
        + '.rwdc:hover{transform:translateY(-3px);border-color:rgba(125,211,252,.5);box-shadow:0 16px 40px rgba(14,165,233,.18)}'
        + '.rwdc::before{content:"";position:absolute;inset:0;background:radial-gradient(240px circle at var(--mx,50%) var(--my,0%),rgba(125,211,252,.16),transparent 60%);opacity:0;transition:opacity .25s;pointer-events:none}'
        + '.rwdc:hover::before{opacity:1}'
        + '.rwdc h4{font-size:11px;font-weight:700;color:#93c5fd;letter-spacing:.04em;margin-bottom:8px}'
        + '.rwdbtn{display:flex;align-items:center;gap:8px;width:100%;padding:9px 11px;border-radius:12px;background:rgba(255,255,255,.05);color:#e2e8f0;font-size:12.5px;font-weight:600;text-align:left;transition:background .2s,transform .2s}'
        + '.rwdbtn:hover{background:rgba(56,189,248,.22);transform:translateX(3px)}'
        + '.rwdbtn+.rwdbtn{margin-top:6px}'
        + '.rwdk{display:inline-block;min-width:20px;padding:1px 6px;margin-right:6px;border-radius:6px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);font-size:10.5px;color:#fff;text-align:center}'
        + '@keyframes rwdIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}'
        + '@keyframes rwdFloat{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(40px,-30px,0)}}'
        + '#rwDAura{position:fixed;inset:0;pointer-events:none;z-index:0;display:none;overflow:hidden}'
        + 'body.rw-deskon #rwDAura{display:block}'
        + '#rwDAura i{position:absolute;width:42vw;height:42vw;border-radius:50%;filter:blur(90px);opacity:.22;animation:rwdFloat 18s ease-in-out infinite}'
        + 'body.rw-deskon .glass,body.rw-deskon .glass-accent{transition:transform .25s,box-shadow .25s,border-color .25s}'
        + 'body.rw-deskon #tab-home .glass:hover,body.rw-deskon #tab-home .glass-accent:hover{transform:translateY(-2px);box-shadow:0 14px 34px rgba(14,165,233,.14)}'
        + '#rwDGlow{position:fixed;left:0;top:0;width:360px;height:360px;margin:-180px 0 0 -180px;border-radius:50%;background:radial-gradient(circle,rgba(56,189,248,.10),transparent 65%);pointer-events:none;z-index:1;display:none;will-change:transform}'
        + 'body.rw-deskon #rwDGlow{display:block}'
        + 'html.rw-lite #rwDAura i,html.rw-lite .rwdc{animation:none!important}'
        + '@media (prefers-reduced-motion:reduce){#rwDAura i,.rwdc{animation:none!important}}';
      let on = false, built = false, clockT = 0;
      function mk() {
        if (built) return; built = true;
        const st = document.createElement('style'); st.id = 'rwDeskCss'; st.textContent = CSS; document.head.appendChild(st);
        const aura = document.createElement('div'); aura.id = 'rwDAura'; aura.innerHTML = '<i style="left:-8vw;top:-10vw;background:#0ea5e9"></i><i style="right:-10vw;top:20vh;background:#8b5cf6;animation-delay:-6s"></i><i style="left:30vw;bottom:-18vw;background:#ec4899;animation-delay:-11s;opacity:.14"></i>'; document.body.appendChild(aura);
        const gl = document.createElement('div'); gl.id = 'rwDGlow'; document.body.appendChild(gl);
        const L = document.createElement('div'); L.id = 'rwDL';
        L.innerHTML = '<div class="rwdc"><div id="rwDClock" style="font-size:34px;font-weight:800;color:#fff;line-height:1"></div><div id="rwDDate" style="font-size:12px;color:#a8b3c7;margin-top:4px"></div><div id="rwDHi" style="font-size:13px;color:#7dd3fc;margin-top:8px;font-weight:700"></div></div>'
          + '<div class="rwdc"><h4>⚡ ทางลัด</h4>'
          + '<button type="button" class="rwdbtn" data-dk="post">✍️ เขียนโพสต์</button>'
          + '<button type="button" class="rwdbtn" data-dk="story">📸 เพิ่ม Story</button>'
          + '<button type="button" class="rwdbtn" data-dk="chat">💬 แชทเพื่อน</button>'
          + '<button type="button" class="rwdbtn" data-dk="profile">👤 โปรไฟล์ของฉัน</button>'
          + '<button type="button" class="rwdbtn" data-dk="menu">☰ เมนูทั้งหมด</button></div>';
        const R = document.createElement('div'); R.id = 'rwDR';
        R.innerHTML = '<div class="rwdc" style="background:linear-gradient(160deg,rgba(88,101,242,.5),rgba(30,27,75,.75))"><h4 style="color:#c7d2fe">💜 ห้อง Discord ทางการ</h4><div style="font-size:12px;color:#e0e7ff;line-height:1.5">คุยกับชุมชน แจ้งปัญหา ขอฟีเจอร์ใหม่</div><button type="button" class="rwdbtn" data-dk="discord" style="margin-top:10px;background:#5865f2;justify-content:center">เข้าห้อง Discord</button></div>'
          + '<div class="rwdc"><h4>⌨️ คีย์ลัด</h4><div style="font-size:12px;color:#cbd5e1;line-height:2"><span class="rwdk">N</span>เขียนโพสต์<br><span class="rwdk">/</span>ค้นหาเพื่อน<br><span class="rwdk">1</span>หน้าแรก <span class="rwdk">2</span>แชท <span class="rwdk">3</span>โปรไฟล์ <span class="rwdk">4</span>เมนู<br><span class="rwdk">Alt</span>+<span class="rwdk">←</span><span class="rwdk">→</span> ย้อน/ไปหน้า<br><span class="rwdk">Esc</span>ปิดหน้าต่าง</div></div>'
          + '<div class="rwdc"><h4>🎛️ ลูกเล่น</h4><button type="button" class="rwdbtn" data-dk="fx">ตั้งค่าเอฟเฟกต์ & ธีม</button><div id="rwDVer" style="font-size:10.5px;color:#64748b;margin-top:8px"></div></div>';
        document.body.appendChild(L); document.body.appendChild(R);
        function act(k) {
          if (k === 'post') { switchTab('home'); setTimeout(function () { const t = document.getElementById('feedComposerInput'); if (t) { t.scrollIntoView({ block: 'center', behavior: 'smooth' }); t.focus(); } }, 120); }
          else if (k === 'story') { switchTab('home'); setTimeout(function () { const b = document.getElementById('btnOpenCreateStory'); if (b) b.click(); }, 120); }
          else if (k === 'chat') switchTab('friends-chat'); else if (k === 'profile') switchTab('profile'); else if (k === 'menu') switchTab('menu');
          else if (k === 'discord') { if (window.rwOpenDiscord) window.rwOpenDiscord(); } else if (k === 'fx') { if (window.rwFxOpen) window.rwFxOpen(); }
        }
        document.addEventListener('click', function (e) { const b = e.target.closest && e.target.closest('[data-dk]'); if (b) act(b.getAttribute('data-dk')); });
        document.addEventListener('mousemove', function (e) {
          const g = document.getElementById('rwDGlow'); if (g && on) g.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0)';
          const c = e.target.closest && e.target.closest('.rwdc'); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
        }, { passive: true });
        document.addEventListener('keydown', function (e) {
          if (!on || e.ctrlKey || e.metaKey || e.altKey) return;
          const t = e.target, tg = t && t.tagName; if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT' || (t && t.isContentEditable)) return;
          if (document.querySelector('.fixed.inset-0:not(.hidden)') && !document.getElementById('tab-home').offsetParent) return;
          const k = e.key;
          if (k === 'n' || k === 'N') { e.preventDefault(); act('post'); } else if (k === '/') { e.preventDefault(); switchTab('home'); setTimeout(function () { const i = document.querySelector('#tab-home input[placeholder*="ค้นหา"]'); if (i) { i.scrollIntoView({ block: 'center' }); i.focus(); } }, 120); }
          else if (k === '1') switchTab('home'); else if (k === '2') switchTab('friends-chat'); else if (k === '3') switchTab('profile'); else if (k === '4') switchTab('menu');
        });
      }
      function tick() {
        const n = new Date(), c = document.getElementById('rwDClock'); if (!c) return;
        c.textContent = String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0');
        const D = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
        document.getElementById('rwDDate').textContent = 'วัน' + D[n.getDay()] + 'ที่ ' + n.getDate() + '/' + (n.getMonth() + 1) + '/' + (n.getFullYear() + 543);
        const h = n.getHours(); let nm = ''; try { const cu = getCurrentUser(); nm = cu && (cu.name || cu.displayName) || ''; } catch (e) {}
        document.getElementById('rwDHi').textContent = (h < 5 ? 'ดึกแล้วนะ 🌙' : h < 12 ? 'อรุณสวัสดิ์ ☀️' : h < 17 ? 'สวัสดียามบ่าย 🌤️' : h < 20 ? 'สวัสดียามเย็น 🌇' : 'สวัสดีตอนค่ำ 🌃') + (nm ? ' ' + String(nm).split(' ')[0] : '');
        const v = document.getElementById('rwDVer'); if (v) v.textContent = 'RealWorld v' + APP_VERSION;
      }
      function place() {
        const L = document.getElementById('rwDL'), R = document.getElementById('rwDR'), th = document.getElementById('tab-home');
        const vis = on && th && !th.classList.contains('hidden');
        if (!vis) { document.body.classList.remove('rw-deskon'); return; }
        const r = th.getBoundingClientRect(); const aside = document.querySelector('aside'); const ax = aside ? aside.getBoundingClientRect().right : 0;
        const room = Math.min(r.left - ax, window.innerWidth - r.right) - 36; const w = Math.max(0, Math.min(300, room));
        if (w < 210) { document.body.classList.remove('rw-deskon'); return; }
        document.body.classList.add('rw-deskon'); L.style.setProperty('--rwdw', w + 'px'); R.style.setProperty('--rwdw', w + 'px');
        L.style.left = Math.max(ax + 18, r.left - w - 18) + 'px'; R.style.left = (r.right + 18) + 'px';
      }
      function eval0() {
        const ok = window.matchMedia && window.matchMedia('(min-width:1400px) and (hover:hover) and (pointer:fine)').matches && window.rwFx && window.rwFx.on('desk', true);
        on = !!ok; if (on) { mk(); tick(); clearInterval(clockT); clockT = setInterval(tick, 20000); } else clearInterval(clockT);
        place();
      }
      window.addEventListener('resize', function () { clearTimeout(eval0.t); eval0.t = setTimeout(eval0, 150); });
      window.addEventListener('rwfx', eval0);
      const sw1 = switchTab; switchTab = function (t) { const r = sw1.apply(this, arguments); setTimeout(place, 60); return r; };
      setTimeout(eval0, 900); setInterval(place, 3000);
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
rep("const APP_VERSION = '2.238.0';","const APP_VERSION = '2.239.0';")
rep("      { v: '2.238.0',","      { v: '2.239.0', date: '2026-12-20', how: ['หน้าคอมจอกว้าง: เพิ่มแผงข้างซ้าย (นาฬิกา ทางลัด) และขวา (Discord คีย์ลัด) ไม่โล่งอีกต่อไป', 'แสงตามเมาส์ การ์ดลอยเมื่อชี้ ฉากหลังออโรร่าเคลื่อนไหว', 'คีย์ลัด: N เขียนโพสต์ / ค้นหา 1-4 สลับหน้า', 'ปิดได้ที่ ลูกเล่น & ธีม › เอฟเฟกต์เต็มสุดบนคอม'], pub: ['หน้าคอมมีแผงข้างและเอฟเฟกต์ใหม่'], items: ['หน้าคอมจอกว้างมีแผงทางลัด เอฟเฟกต์แสงตามเมาส์ และคีย์ลัดใหม่'] },\n      { v: '2.238.0',")
open(p,'w',encoding='utf-8').write(s)
