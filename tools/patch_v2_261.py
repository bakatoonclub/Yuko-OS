p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mod = r"""      /* ===== v2.261 น้องของเจ้าของโปรไฟล์ออกมาวิ่งเล่น/ทุบการ์ด ตามอารมณ์ ===== */
      const PL = { key: '', el: null, host: null, timers: [], d: null };
      const TAUNT = ['เข้ามาสิ! 😠', 'ท้าต่อยมั้ย? 👊', 'มองอะไร! 💢', 'มาเลย ไม่กลัว!', 'หึ! ใครจะมาลองดี?', 'ฮึ่ม~ ระวังตัวไว้นะ'];
      const JOY = ['เย้ๆ! 🎉', 'วันนี้อารมณ์ดีสุดๆ ✨', 'มาเล่นกันเถอะ 💖', 'ดีใจจังที่มาหา~', 'ตึ๊งๆ ๆ 🎵'];
      const SADL = ['หิวจัง… 🥺', 'ใครมีขนมมั้ย', 'ท้องร้องแล้วนะ', 'เจ้าของลืมฉันรึเปล่า…'];
      const SULK = ['ฮึ! งอนอยู่นะ 😒', 'ไม่คุยด้วยหรอก', 'หึ… อย่ามายุ่ง'];
      function plCss() {
        if (document.getElementById('rwPlCss')) return; const c = document.createElement('style'); c.id = 'rwPlCss';
        c.textContent = '#rwPl{position:fixed;left:0;top:0;z-index:99990;pointer-events:none;width:56px;height:64px;transition:transform 1.15s cubic-bezier(.45,.1,.3,1);will-change:transform}#rwPl .in{position:absolute;left:0;top:0;transform-origin:0 0;scale:.6;width:92px;height:104px;transition:translate .12s,rotate .12s}#rwPl .rwpv{position:relative!important;left:auto!important;top:auto!important;bottom:auto!important;right:auto!important}#rwPl.hop .in{animation:rwPlHop .5s ease-out}#rwPl.lunge .in{translate:var(--lx,16px) -4px;rotate:8deg}#rwPl .bb{position:absolute;left:50%;bottom:62px;translate:-50% 0;white-space:nowrap;padding:5px 9px;border-radius:12px;background:rgba(15,23,42,.95);border:1px solid rgba(165,180,252,.5);color:#fff;font-size:11.5px;font-weight:700;animation:rwpIn .25s both}#rwPl .bb.an{border-color:rgba(248,113,113,.8);color:#fecaca}'
          + '@keyframes rwPlHop{0%{translate:0 0}40%{translate:0 -22px}100%{translate:0 0}}@keyframes rwHitR{0%{translate:0 0;rotate:0deg}15%{translate:-9px 3px;rotate:-1.6deg}35%{translate:8px -3px;rotate:1.3deg}55%{translate:-5px 2px;rotate:-.8deg}75%{translate:3px 0;rotate:.4deg}100%{translate:0 0;rotate:0deg}}@keyframes rwHitG{0%,100%{box-shadow:0 0 0 rgba(239,68,68,0)}30%{box-shadow:0 0 0 2px rgba(239,68,68,.9),0 0 28px rgba(239,68,68,.75)}}@keyframes rwJoyK{0%{translate:0 0;scale:1}25%{translate:0 -7px;scale:1.03}50%{translate:0 0;scale:.99}75%{translate:0 -4px;scale:1.02}100%{translate:0 0;scale:1}}@keyframes rwJoyG{0%,100%{box-shadow:0 0 0 rgba(251,191,36,0)}40%{box-shadow:0 0 0 2px rgba(251,191,36,.9),0 0 26px rgba(251,191,36,.7)}}'
          + '.rwHit{animation:rwHitR .5s both,rwHitG .5s both}.rwJoyK{animation:rwJoyK .7s both,rwJoyG .7s both}@keyframes rwPlP{to{transform:translate(var(--px),var(--py)) scale(.4);opacity:0}}.rwPlP{position:fixed;z-index:99991;pointer-events:none;font-size:18px;animation:rwPlP .9s ease-out forwards}@media(prefers-reduced-motion:reduce){.rwHit,.rwJoyK{animation:none}#rwPl{transition:none}}';
        document.head.appendChild(c);
      }
      function plStop() { PL.timers.forEach(clearTimeout); PL.timers = []; if (PL.el) PL.el.remove(); PL.el = null; PL.key = ''; PL.host = null; }
      function plT(fn, ms) { const t = setTimeout(function () { if (PL.el) fn(); }, ms); PL.timers.push(t); }
      function plBurst(host, em, n) { try { if (document.documentElement.classList.contains('rw-lite')) n = Math.min(n, 3); const r = host.getBoundingClientRect(); for (let i = 0; i < n; i++) { const e = document.createElement('span'); e.className = 'rwPlP'; e.textContent = em[i % em.length]; e.style.left = (r.left + Math.random() * r.width) + 'px'; e.style.top = (r.top + Math.random() * r.height * .6) + 'px'; e.style.setProperty('--px', ((Math.random() - .5) * 60) + 'px'); e.style.setProperty('--py', (-30 - Math.random() * 50) + 'px'); document.body.appendChild(e); setTimeout(function () { e.remove(); }, 950); } } catch (e) {} }
      function plSay(t, an) { if (!PL.el) return; const o = PL.el.querySelector('.bb'); if (o) o.remove(); const b = document.createElement('div'); b.className = 'bb' + (an ? ' an' : ''); b.textContent = t; PL.el.appendChild(b); plT(function () { b.remove(); }, 2600); }
      function plGo(x, y) { if (!PL.el) return; PL.el.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)'; }
      function plHit(host, cls) { host.classList.remove('rwHit', 'rwJoyK'); void host.offsetWidth; host.classList.add(cls); setTimeout(function () { host.classList.remove(cls); }, 800); }
      function plStep() {
        if (!PL.el || !PL.host || !PL.host.isConnected) { plStop(); return; }
        const h = PL.host, r = h.getBoundingClientRect(); if (r.width < 30 || r.bottom < 0 || r.top > innerHeight) { plT(plStep, 1500); return; }
        const m = PL.d && PL.d.m || 'ok', W = innerWidth, H = innerHeight; const cl = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
        const below = cl(r.bottom + 6, 10, H - 80), onTop = cl(r.top - 52, 8, H - 80); const rx = function () { return cl(r.left + Math.random() * (r.width - 40), 4, W - 60); };
        const angry = m === 'angry' || m === 'sulk' && Math.random() < .5;
        if (angry) {
          const left = Math.random() < .5, ex = left ? r.left - 46 : r.right - 10; PL.el.style.setProperty('--lx', left ? '16px' : '-16px'); plGo(cl(ex, 2, W - 56), cl(r.top + r.height * .35, 8, H - 80)); plT(function () { plSay(TAUNT[Math.floor(Math.random() * TAUNT.length)], 1); beep(200, 140); }, 1200);
          for (let i = 0; i < 3; i++) plT(function () { PL.el.classList.add('lunge'); plT(function () { PL.el.classList.remove('lunge'); }, 140); setTimeout(function () { if (!PL.el) return; plHit(h, 'rwHit'); plBurst(h, ['💢', '💥', '😠'], 4); beep(110, 60); try { navigator.vibrate && navigator.vibrate(18); } catch (e) {} }, 100); }, 2000 + i * 650);
          plT(plStep, 5200 + Math.random() * 1500); return;
        }
        if (m === 'joy' || m === 'happy') {
          plGo(rx(), onTop); plT(function () { PL.el.classList.add('hop'); plT(function () { PL.el.classList.remove('hop'); }, 520); beep(660, 880); }, 1250);
          plT(function () { plSay(JOY[Math.floor(Math.random() * JOY.length)]); plHit(h, 'rwJoyK'); plBurst(h, ['✨', '💖', '⭐', '🎵'], 6); beep(520, 1040); }, 1900);
          plT(function () { plHit(h, 'rwJoyK'); plBurst(h, ['💛', '✨'], 4); beep(700, 900); }, 2900);
          plT(plStep, 4600 + Math.random() * 1500); return;
        }
        if (m === 'sad' || m === 'sulk') { plGo(rx(), below); plT(function () { plSay((m === 'sad' ? SADL : SULK)[Math.floor(Math.random() * 3)]); }, 1300); plT(plStep, 5000 + Math.random() * 2000); return; }
        if (m === 'sleep' || m === 'sick') { plGo(cl(r.left + 10, 4, W - 60), below); plT(function () { plSay(m === 'sleep' ? 'Zzz… 💤' : 'แค็กๆ… ไม่สบาย 🤒'); }, 1300); plT(plStep, 6500); return; }
        plGo(rx(), Math.random() < .5 ? below : onTop); plT(function () { PL.el.classList.add('hop'); plT(function () { PL.el.classList.remove('hop'); }, 520); beep(560, 700); }, 1250); plT(plStep, 3200 + Math.random() * 2200);
      }
      async function plStart(host, cloudUid, key) {
        try {
          if (PL.key === key) return; plStop(); PL.key = key; const me0 = window.YukoCloud && window.YukoCloud.user; if (!me0 || me0.uid === cloudUid) { PL.key = key; return; }
          if (!(window.rwFx && window.rwFx.on('pet', true))) return;
          let d; try { d = await fetchPet(cloudUid); } catch (e) { d = null; } if (!d || PL.key !== key) return;
          ensureCss(); plCss(); PL.d = d; PL.host = host; const mk = LABEL[d.m] ? d.m : 'ok'; const w = document.createElement('div'); w.id = 'rwPl';
          w.innerHTML = '<div class="in"><div class="rwpv on" data-m="' + mk + '" style="width:92px;height:104px"><div class="au"></div><div class="rg"></div><div class="bed"></div><span class="pp"></span><span class="pp"></span><span class="pp"></span><div class="bd">' + SVG + '</div></div></div>';
          const r = host.getBoundingClientRect(); w.style.transform = 'translate(' + Math.round(Math.max(4, r.left)) + 'px,' + Math.round(Math.min(innerHeight - 80, r.bottom + 6)) + 'px)'; document.body.appendChild(w); PL.el = w;
          plT(function () { plSay('สวัสดี! ฉันชื่อ ' + String(d.name || '').slice(0, 12) + ' 👋'); }, 500); plT(plStep, 1800);
        } catch (e) {}
      }
      function plScan() {
        try {
          if (document.hidden) return; const lb = document.getElementById('lbOwner'); let host = null, uidApp = '';
          if (lb && !lb.classList.contains('hidden') && lb.dataset.uid) { host = lb; uidApp = lb.dataset.uid; }
          else { const mm = document.getElementById('memberProfileModal'); if (mm && !mm.classList.contains('hidden') && typeof activeMemberProfileId !== 'undefined' && activeMemberProfileId) { const av = document.getElementById('mpAvatarImg'); host = av && av.parentElement; uidApp = activeMemberProfileId; } }
          if (!host || !uidApp) { if (PL.el || PL.key) plStop(); return; }
          const u = (state.users || []).find(function (x) { return x.id === uidApp; }); if (!u || !u.cloudUid) { if (PL.el) plStop(); return; }
          plStart(host, u.cloudUid, u.cloudUid + (host.id || 'p'));
        } catch (e) {}
      }
      setInterval(plScan, 800);
"""
anchor="      setTimeout(function () {\n        try {\n          if (window.rwPetMarket && !window.rwPetMarket.__q)"
rep(anchor, mod+anchor)
s=s.replace("const APP_VERSION = '2.260.2';","const APP_VERSION = '2.261.0';")
k="      { v: '2.260.2',"; assert s.count(k)==1
s=s.replace(k,"      { v: '2.261.0', date: '2026-12-20', how: ['เปิดโปรไฟล์หรือการ์ดของเพื่อน แล้วน้องของเขาจะออกมาวิ่งเล่นตามอารมณ์: อารมณ์ดีจะกระโดดเขย่าการ์ดด้วยความดีใจ อารมณ์ไม่ดีจะวิ่งมาท้าและทุบการ์ดจนสะเทือน พร้อมเอฟเฟกต์และเสียง'], pub: ['น้องของเจ้าของโปรไฟล์วิ่งเล่นบนการ์ดตามอารมณ์'], items: ['เปิดโปรไฟล์เพื่อนแล้วน้องของเขาจะออกมาวิ่งเล่นและเขย่าการ์ดตามอารมณ์'] },\n"+k)
open(p,'w',encoding='utf-8').write(s)
