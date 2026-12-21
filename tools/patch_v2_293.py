p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.292.0';","const APP_VERSION = '2.293.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.293.0', date: '2026-12-21', how: ['รูปในคอมเมนต์: จัดเป็นการ์ดกรอบโค้งตามสัดส่วนภาพ (แนวนอนพอดี • แนวตั้ง/สกรีนช็อตอยู่กลางกรอบพื้นหลังเบลอ • สี่เหลี่ยมจัตุรัสเต็มกรอบ) ไม่ยืดไม่เบี้ยว', 'กดโปรไฟล์จากคอมเมนต์: ของตัวเองไปหน้าโปรไฟล์จริงของเรา ของคนอื่นใช้การ์ดโพสต์ชุดเดียวกับฟีด/ไทม์ไลน์จริง (ข้อมูลและหน้าตาเหมือนกัน) ไม่ใช่รายการย่อแบบเก่า', 'อัปเดตเวอร์ชันสำเร็จ: ป๊อปอัปขนาดกำลังดี บอกเวอร์ชันและสิ่งใหม่ มีออร่า เข้า-ออกแบบสุ่ม 4 แบบ พร้อมเสียงเวทมนตร์ต่างกัน'], pub: ['รูปคอมเมนต์เป็นการ์ดพอดีภาพ โปรไฟล์จากคอมเมนต์ตรงกับไทม์ไลน์จริง ป๊อปอัปอัปเดตสวยขึ้น'], items: ['จัดรูปคอมเมนต์ตามสัดส่วน โปรไฟล์จากคอมเมนต์ใช้การ์ดโพสต์จริง ป๊อปอัปอัปเดตมีแอนิเมชัน'] },\n")

# ---- member profile: real feed cards
rep("        if (opt.mine) return Boolean(cu && (p.authorId === cu.id || p.authorHandle === cu.username));\n","        if (opt.mine) return Boolean(cu && (p.authorId === cu.id || p.authorHandle === cu.username));\n        if (opt.author) return p.authorId === opt.author && canViewerSeePost(p, cu);\n")
i=s.index("      const pList = document.getElementById('mpPostsList');\n      if (pList) {\n        pList.innerHTML = posts.length")
j=s.index("      try { if (pList && window.yukoEngage) window.yukoEngage.hydrate(pList); } catch (e) {}")
s=s[:i]+"""      const pList = document.getElementById('mpPostsList');
      if (pList) {
        /* v2.293 ใช้การ์ดโพสต์ชุดเดียวกับฟีด/ไทม์ไลน์จริง */
        pList.style.letterSpacing = 'normal'; pList.classList.add('space-y-3');
        if (posts.length) { try { _renderFeedPostsImpl({ box: pList, author: target.id }); } catch (e) { pList.innerHTML = '<div class="text-xs text-slate-400 text-center py-4">โหลดโพสต์ไม่สำเร็จ ลองเปิดใหม่อีกครั้งนะคะ</div>'; } }
        else pList.innerHTML = '<div class="text-xs text-slate-400 text-center py-4">ยังไม่มีโพสต์ที่มองเห็นได้ค่ะ (อาจตั้งเป็นเฉพาะเพื่อนหรือส่วนตัว)</div>';
      }
"""+s[j:]
# self profile -> real profile tab
rep("      if (skipCount && document.getElementById('memberProfileModal')?.classList.contains('hidden')) return;\n      const target = (state.users || []).find(u => u.id === memberId);",
    "      if (skipCount && document.getElementById('memberProfileModal')?.classList.contains('hidden')) return;\n      if (!skipCount && memberId && memberId === state.currentUserId) { try { document.getElementById('memberProfileModal')?.classList.add('hidden'); switchTab('profile'); switchPfSubtab('posts'); renderProfileTimeline(); window.scrollTo(0, 0); return; } catch (e) {} }\n      const target = (state.users || []).find(u => u.id === memberId);")

# ---- comment image frames + update popup module
MOD = r"""    // ===== v2.293 รูปในคอมเมนต์เป็นการ์ดตามสัดส่วน + ป๊อปอัปอัปเดตสำเร็จแบบเวทมนตร์ =====
    (function () {
      if (!document.getElementById('rwCfCss')) { const st = document.createElement('style'); st.id = 'rwCfCss'; st.textContent =
        '.yc-fr{display:block;position:relative;margin-top:6px;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.16);box-shadow:0 8px 20px rgba(0,0,0,.4);width:var(--w,200px);height:var(--h,170px);max-width:100%;background:#0b1220;animation:rwCfIn .4s cubic-bezier(.3,1.5,.5,1) both}@keyframes rwCfIn{from{opacity:0;transform:scale(.88)}}'
        + '.yc-fr .bg{position:absolute;inset:-12px;background-size:cover;background-position:center;filter:blur(14px) saturate(1.3);opacity:.55;transform:scale(1.15)}'
        + '.yc-fr img.yc-img{position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;border-radius:0;box-shadow:none;background:transparent;object-fit:var(--fit,contain);cursor:zoom-in}';
        document.head.appendChild(st); }
      function frame(img) {
        if (!img || img.dataset.rwFr || !img.parentNode || (img.parentNode.classList && img.parentNode.classList.contains('yc-fr'))) return;
        const go = function () {
          if (img.dataset.rwFr) return; const w = img.naturalWidth, h = img.naturalHeight; if (!w || !h) return; img.dataset.rwFr = '1';
          const ar = w / h; let fw, fh, fit;
          if (ar >= 1.2) { fw = 240; fh = Math.max(110, Math.min(180, Math.round(240 / ar))); fit = fh * ar >= 240 * .9 ? 'cover' : 'contain'; }
          else if (ar <= 0.82) { fw = 210; fh = 230; fit = 'contain'; }
          else { fw = 190; fh = 190; fit = 'cover'; }
          const fr = document.createElement('span'); fr.className = 'yc-fr'; fr.style.setProperty('--w', fw + 'px'); fr.style.setProperty('--h', fh + 'px'); fr.style.setProperty('--fit', fit);
          const bg = document.createElement('i'); bg.className = 'bg'; try { bg.style.backgroundImage = 'url("' + String(img.currentSrc || img.src).replace(/"/g, '%22') + '")'; } catch (e) {}
          img.parentNode.insertBefore(fr, img); fr.appendChild(bg); fr.appendChild(img);
        };
        if (img.complete && img.naturalWidth) go(); else img.addEventListener('load', go, { once: true });
      }
      function scan(root) { try { (root && root.querySelectorAll ? root.querySelectorAll('img.yc-img') : []).forEach(frame); if (root && root.matches && root.matches('img.yc-img')) frame(root); } catch (e) {} }
      if (window.MutationObserver) { let q = 0; new MutationObserver(function (ml) { if (q) return; q = 1; requestAnimationFrame(function () { q = 0; scan(document.body); }); }).observe(document.body, { childList: true, subtree: true }); }
      scan(document.body);

      /* ----- ป๊อปอัปอัปเดตสำเร็จ ----- */
      if (!document.getElementById('rwUvCss')) { const st = document.createElement('style'); st.id = 'rwUvCss'; st.textContent =
        '#rwUv{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom));z-index:9460;width:min(88vw,320px);translate:-50% 0;touch-action:manipulation}'
        + '#rwUv .au{position:absolute;inset:-10px;border-radius:30px;background:conic-gradient(from 0deg,var(--uc,#34d399),#38bdf8,#a78bfa,#f472b6,var(--uc,#34d399));filter:blur(16px);opacity:.7;animation:rwUvSp 4s linear infinite;pointer-events:none}@keyframes rwUvSp{to{rotate:360deg}}'
        + '#rwUv .cd{position:relative;padding:14px 16px 12px;border-radius:22px;background:linear-gradient(165deg,rgba(30,41,90,.97),rgba(15,23,42,.98));border:1px solid rgba(165,243,252,.45);color:#fff;box-shadow:0 14px 40px rgba(0,0,0,.55);text-align:center}'
        + '#rwUv .em{font-size:34px;line-height:1;display:inline-block;animation:rwUvEm 1.3s ease-in-out infinite}@keyframes rwUvEm{50%{transform:translateY(-4px) rotate(8deg) scale(1.12)}}'
        + '#rwUv b{display:block;margin-top:4px;font-size:15.5px;font-weight:900;background:linear-gradient(90deg,#86efac,#a5f3fc,#f9a8d4);-webkit-background-clip:text;background-clip:text;color:transparent}'
        + '#rwUv .vv{display:inline-block;margin-top:5px;padding:3px 11px;border-radius:99px;background:rgba(255,255,255,.1);font:700 12px ui-monospace,monospace;color:#bae6fd}'
        + '#rwUv p{margin:7px 0 0;font-size:12px;line-height:1.5;color:#cbd5e1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}'
        + '#rwUv .bt{margin-top:9px;font-size:11.5px;font-weight:800;color:#fde68a;padding:5px 12px;border-radius:99px;background:rgba(251,191,36,.15);border:1px solid rgba(251,191,36,.4)}'
        + '#rwUv.i1{animation:rwUvI1 .85s both}#rwUv.i2{animation:rwUvI2 .8s both}#rwUv.i3{animation:rwUvI3 .85s both}#rwUv.i4{animation:rwUvI4 .8s both}'
        + '@keyframes rwUvI1{0%{opacity:0;transform:translateY(120px) scale(.7)}55%{opacity:1;transform:translateY(-14px) scale(1.06)}75%{transform:translateY(5px) scale(.98)}100%{transform:none}}'
        + '@keyframes rwUvI2{0%{opacity:0;transform:scale(0) rotate(-200deg)}60%{opacity:1;transform:scale(1.15) rotate(12deg)}80%{transform:scale(.95) rotate(-4deg)}100%{transform:none}}'
        + '@keyframes rwUvI3{0%{opacity:0;transform:translateY(-260px) rotate(8deg)}55%{opacity:1;transform:translateY(10px)}72%{transform:translateY(-8px)}88%{transform:translateY(3px)}100%{transform:none}}'
        + '@keyframes rwUvI4{0%{opacity:0;filter:blur(14px);transform:translateX(-120px) skewX(20deg) scale(.8)}60%{opacity:1;filter:blur(0);transform:translateX(10px) skewX(-6deg) scale(1.04)}100%{transform:none}}'
        + '#rwUv.o1{animation:rwUvO1 .55s cubic-bezier(.6,-0.4,.7,1) both}#rwUv.o2{animation:rwUvO2 .6s ease-in both}#rwUv.o3{animation:rwUvO3 .55s ease-in both}#rwUv.o4{animation:rwUvO4 .6s ease-out both}'
        + '@keyframes rwUvO1{40%{transform:scale(1.12) rotate(-4deg)}100%{transform:scale(0) rotate(300deg);opacity:0}}@keyframes rwUvO2{100%{transform:translateY(-220px) scale(.8);opacity:0;filter:blur(8px)}}@keyframes rwUvO3{100%{transform:translateY(160px) scale(.6) rotate(10deg);opacity:0}}@keyframes rwUvO4{100%{transform:scale(1.7);opacity:0;filter:blur(18px)}}'
        + '.rwUvP{position:fixed;z-index:9461;pointer-events:none;font-size:15px;animation:rwUvP 1.2s ease-out forwards}@keyframes rwUvP{0%{transform:translate(0,0) scale(.3);opacity:0}20%{opacity:1}100%{transform:translate(var(--bx),var(--by)) scale(1) rotate(var(--br));opacity:0}}'
        + 'html.rw-lite #rwUv .au{display:none}@media(prefers-reduced-motion:reduce){#rwUv *,#rwUv{animation-duration:.01s!important}}';
        document.head.appendChild(st); }
      const rnd = function (a) { return a[Math.floor(Math.random() * a.length)]; };
      window.rwUpdPop = function (v, from) {
        try {
          document.getElementById('rwUv')?.remove(); const ch = (typeof APP_CHANGELOG !== 'undefined' && APP_CHANGELOG[0]) || {};
          let note = ''; try { note = String((ch.pub && ch.pub[0]) || (ch.how && ch.how[0]) || (ch.items && ch.items[0]) || '').slice(0, 120); } catch (e) {}
          const sf = (window.rwMagic && window.rwMagic.sfx) || null; const sound = function (f) { try { f && f(); } catch (e) {} };
          const d = document.createElement('div'); d.id = 'rwUv'; d.className = rnd(['i1', 'i2', 'i3', 'i4']); d.style.setProperty('--uc', rnd(['#34d399', '#38bdf8', '#f472b6', '#fbbf24']));
          d.innerHTML = '<i class="au"></i><div class="cd"><div class="em">' + rnd(['🎉', '✨', '🚀', '🪄', '🌟']) + '</div><b>อัปเดตสำเร็จแล้ว!</b><div class="vv">' + (from ? 'v' + String(from).replace(/^v/, '') + ' → ' : '') + 'v' + String(v).replace(/^v/, '') + '</div>' + (note ? '<p>' + escapeHtml(note) + '</p>' : '') + '<div class="bt" data-uv="log">✨ ดูว่ามีอะไรใหม่</div></div>';
          document.body.appendChild(d);
          if (sf) sound(rnd([sf.up, sf.tap, function () { sf.bloop(); setTimeout(sf.up, 140); }]));
          const lite = document.documentElement.classList.contains('rw-lite'), n = lite ? 6 : 14, cx = window.innerWidth / 2, cy = window.innerHeight - 160;
          for (let k = 0; k < n; k++) { const e = document.createElement('span'); e.className = 'rwUvP'; e.textContent = rnd(['✨', '⭐', '💫']); const a = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5, r = 80 + Math.random() * 110; e.style.left = cx + 'px'; e.style.top = cy + 'px'; e.style.setProperty('--bx', Math.cos(a) * r + 'px'); e.style.setProperty('--by', Math.sin(a) * r + 'px'); e.style.setProperty('--br', (Math.random() * 360 - 180) + 'deg'); e.style.animationDelay = (250 + k * 30) + 'ms'; document.body.appendChild(e); setTimeout(function () { e.remove(); }, 1800); }
          let gone = false, tm = 0; const bye = function () { if (gone) return; gone = true; clearTimeout(tm); d.classList.remove('i1', 'i2', 'i3', 'i4'); d.classList.add(rnd(['o1', 'o2', 'o3', 'o4'])); if (sf) sound(rnd(sf.down)); setTimeout(function () { d.remove(); }, 700); };
          d.addEventListener('click', function (e) { if (e.target.closest('[data-uv="log"]')) { bye(); try { openChangelogModal(from || ''); } catch (x) {} } else bye(); });
          tm = setTimeout(bye, 6500);
        } catch (e) {}
      };
    })();
"""
rep("    // v2.187.2 ผู้ใช้ทั่วไป: ป๊อบอัพเล็กด้านล่างบอกเวอร์ชันใหม่","    "+MOD.lstrip()+"    // v2.187.2 ผู้ใช้ทั่วไป: ป๊อบอัพเล็กด้านล่างบอกเวอร์ชันใหม่")
# remove old rwUpdPop definition conflict: keep function but delegate
rep("    function rwUpdPop(v) {\n      try {\n        document.getElementById('rwUpdPop')?.remove();","    function rwUpdPop(v, from) {\n      if (window.rwUpdPop) { window.rwUpdPop(v, from); return; }\n      try {\n        document.getElementById('rwUpdPop')?.remove();")
rep("            if (adm) openChangelogModal(lastV);\n            else if (lastV) rwUpdPop(APP_VERSION);","            if (lastV) rwUpdPop(APP_VERSION, lastV);\n            else if (adm) openChangelogModal(lastV);")
open(p,'w',encoding='utf-8').write(s)
