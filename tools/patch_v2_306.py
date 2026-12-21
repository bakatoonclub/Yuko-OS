p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.305.0';","const APP_VERSION = '2.306.0';")
rep("APP_CHANGELOG = [\n","APP_CHANGELOG = [\n      { v: '2.306.0', date: '2026-12-21', pub: ['แตะรูปหรือวิดีโอในคอมเมนต์ → เด้งเป็นป๊อปอัปใหญ่ มีลูกเล่นและแอนิเมชันสุ่มทุกครั้ง', 'ในป๊อปอัปแตะรูป/ชื่อคนคอมเมนต์เพื่อเข้าไทม์ไลน์เขาได้เลย', 'แตะรูปโปรไฟล์/ชื่อในคอมเมนต์ของกลุ่มและเพจ เข้าโปรไฟล์ได้แล้ว'], dev: ['module rwMediaPop: capture click บน .yc-img/.yc-vid ใน .yc-list,[data-elist] → #rwMp (5 แอนิเมชันเข้า/4 ออก สุ่ม, อนุภาค, rw-lite ลดเอฟเฟกต์)', 'delegated [data-elist] [data-view-member] → openMemberProfile'], items: [] },\n")
mod = r"""    // ===== v2.306 รูป/วิดีโอในคอมเมนต์ → ป๊อปอัปไดนามิก + กดโปรไฟล์ในคอมเมนต์กลุ่ม/เพจ =====
    (function () {
      if (!document.getElementById('rwMpCss')) { const st = document.createElement('style'); st.id = 'rwMpCss'; st.textContent =
        '.yc-img,.yc-vid{cursor:zoom-in}'
        + '#rwMp{position:fixed;inset:0;z-index:9650;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;background:rgba(5,7,12,.78);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);animation:rwMpBg .3s both}'
        + '@keyframes rwMpBg{from{opacity:0}to{opacity:1}}#rwMp.out{animation:rwMpBgO .5s both}@keyframes rwMpBgO{to{opacity:0}}'
        + '#rwMp .au{position:absolute;width:min(92vw,420px);height:min(70dvh,520px);border-radius:36px;background:conic-gradient(from 0deg,#f472b6,#a78bfa,#38bdf8,#34d399,#fbbf24,#f472b6);filter:blur(26px);opacity:.55;animation:rwMpSp 6s linear infinite;pointer-events:none}@keyframes rwMpSp{to{rotate:360deg}}'
        + '#rwMp .cd{position:relative;max-width:min(94vw,460px);border-radius:26px;overflow:hidden;background:#0b0d13;border:1px solid rgba(255,255,255,.2);box-shadow:0 30px 80px -10px rgba(0,0,0,.9)}'
        + '#rwMp .cd img,#rwMp .cd video{display:block;max-width:100%;max-height:min(70dvh,560px);margin:0 auto;background:#000;object-fit:contain}'
        + '#rwMp .who{display:flex;align-items:center;gap:9px;padding:10px 14px;background:rgba(255,255,255,.05);color:#f1f5f9;font-size:13px;font-weight:800}#rwMp .who img{width:30px;height:30px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px rgba(244,114,182,.7)}#rwMp .who span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwMp .who em{font-style:normal;font-size:11px;color:#f9a8d4;font-weight:700}'
        + '#rwMp .x{position:absolute;top:calc(14px + env(safe-area-inset-top));right:16px;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;font-size:18px;z-index:2}'
        + '#rwMp .cd.i1{animation:rwMpI1 .75s both}#rwMp .cd.i2{animation:rwMpI2 .8s both}#rwMp .cd.i3{animation:rwMpI3 .8s both}#rwMp .cd.i4{animation:rwMpI4 .75s both}#rwMp .cd.i5{animation:rwMpI5 .8s both}'
        + '@keyframes rwMpI1{0%{opacity:0;transform:scale(.2) rotate(-25deg)}60%{opacity:1;transform:scale(1.07) rotate(4deg)}80%{transform:scale(.97)}100%{transform:none}}'
        + '@keyframes rwMpI2{0%{opacity:0;transform:perspective(900px) rotateY(-90deg) scale(.7)}65%{opacity:1;transform:perspective(900px) rotateY(12deg) scale(1.03)}100%{transform:none}}'
        + '@keyframes rwMpI3{0%{opacity:0;transform:translateY(-300px) rotate(-6deg)}55%{opacity:1;transform:translateY(16px)}72%{transform:translateY(-10px)}88%{transform:translateY(4px)}100%{transform:none}}'
        + '@keyframes rwMpI4{0%{opacity:0;filter:blur(16px);transform:translateX(160px) skewX(-18deg) scale(.8)}60%{opacity:1;filter:blur(0);transform:translateX(-10px) skewX(5deg)}100%{transform:none}}'
        + '@keyframes rwMpI5{0%{opacity:0;transform:translateY(160px) scale(.5)}55%{opacity:1;transform:translateY(-18px) scale(1.06)}100%{transform:none}}'
        + '#rwMp .cd.o1{animation:rwMpO1 .5s ease-in both}#rwMp .cd.o2{animation:rwMpO2 .5s ease-in both}#rwMp .cd.o3{animation:rwMpO3 .5s ease-in both}#rwMp .cd.o4{animation:rwMpO4 .5s ease-in both}'
        + '@keyframes rwMpO1{to{opacity:0;transform:scale(0) rotate(200deg)}}@keyframes rwMpO2{to{opacity:0;transform:translateY(-240px) scale(.8);filter:blur(8px)}}@keyframes rwMpO3{to{opacity:0;transform:translateY(240px) rotate(10deg) scale(.7)}}@keyframes rwMpO4{to{opacity:0;transform:perspective(900px) rotateX(80deg) scale(.6)}}'
        + '.rwMpP{position:fixed;z-index:9651;pointer-events:none;font-size:16px;animation:rwMpP 1.2s ease-out forwards}@keyframes rwMpP{0%{transform:translate(0,0) scale(.3);opacity:0}20%{opacity:1}100%{transform:translate(var(--bx),var(--by)) scale(1) rotate(var(--br));opacity:0}}'
        + 'html.rw-lite #rwMp .au,html.rw-lite #rwMp{backdrop-filter:none}@media(prefers-reduced-motion:reduce){#rwMp,#rwMp *{animation-duration:.01s!important}}';
        document.head.appendChild(st); }
      const rnd = function (a) { return a[Math.floor(Math.random() * a.length)]; };
      function openPop(el) {
        try {
          document.getElementById('rwMp')?.remove();
          const row = el.closest('.yc-row'); const av = row && row.querySelector('img[data-view-member]'); const nm = row && row.querySelector('span[data-view-member], .font-bold');
          const uid = av ? av.getAttribute('data-view-member') : (nm ? nm.getAttribute('data-view-member') : '');
          const isV = el.tagName === 'VIDEO'; const src = el.currentSrc || el.src || el.getAttribute('src') || '';
          const d = document.createElement('div'); d.id = 'rwMp';
          const who = row ? '<div class="who">' + (av ? '<img data-rwmp-u="' + (uid || '') + '" src="' + String(av.src).replace(/"/g, '%22') + '" alt="">' : '') + '<span data-rwmp-u="' + (uid || '') + '">' + String((nm && nm.textContent) || 'ผู้ใช้').replace(/[<>&]/g, '') + '</span>' + (uid ? '<em data-rwmp-u="' + uid + '">ดูไทม์ไลน์ ›</em>' : '') + '</div>' : '';
          d.innerHTML = '<i class="au"></i><button type="button" class="x" data-rwmp-x>✕</button><div class="cd ' + rnd(['i1', 'i2', 'i3', 'i4', 'i5']) + '">' + (isV ? '<video src="' + src.replace(/"/g, '%22') + '" controls autoplay playsinline></video>' : '<img src="' + src.replace(/"/g, '%22') + '" alt="">') + who + '</div>';
          document.body.appendChild(d);
          try { const sf = window.rwMagic && window.rwMagic.sfx; sf && (sf.up || sf.tap) && (sf.up || sf.tap)(); } catch (e) {}
          const lite = document.documentElement.classList.contains('rw-lite'), n = lite ? 5 : 12, cx = innerWidth / 2, cy = innerHeight / 2;
          for (let k = 0; k < n; k++) { const e = document.createElement('span'); e.className = 'rwMpP'; e.textContent = rnd(['✨', '⭐', '💫', '💖']); const a = Math.random() * Math.PI * 2, r = 120 + Math.random() * 140; e.style.left = cx + 'px'; e.style.top = cy + 'px'; e.style.setProperty('--bx', Math.cos(a) * r + 'px'); e.style.setProperty('--by', Math.sin(a) * r + 'px'); e.style.setProperty('--br', (Math.random() * 360 - 180) + 'deg'); document.body.appendChild(e); setTimeout(function () { e.remove(); }, 1300); }
          let gone = false; const bye = function (then) { if (gone) return; gone = true; const c = d.querySelector('.cd'); c.className = 'cd ' + rnd(['o1', 'o2', 'o3', 'o4']); d.classList.add('out'); try { const v = d.querySelector('video'); v && v.pause(); } catch (e) {} setTimeout(function () { d.remove(); if (then) then(); }, 520); };
          d.addEventListener('click', function (e) {
            const u = e.target.closest('[data-rwmp-u]');
            if (u && u.getAttribute('data-rwmp-u')) { const id = u.getAttribute('data-rwmp-u'); bye(function () { try { openMemberProfile(id); } catch (x) {} }); return; }
            if (e.target.closest('video') || (e.target.closest('.cd') && !e.target.closest('[data-rwmp-x]') && e.target.tagName !== 'IMG')) return;
            bye();
          });
          document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { bye(); document.removeEventListener('keydown', esc); } });
        } catch (e) {}
      }
      window.rwMediaPop = openPop;
      document.addEventListener('click', function (e) {
        const t = e.target; if (!t || !t.closest) return;
        const m = t.closest('.yc-img,.yc-vid'); if (m && !m.closest('#rwMp') && m.closest('.yc-list,[data-elist]')) { e.preventDefault(); e.stopPropagation(); openPop(m); return; }
        const v = t.closest('[data-elist] [data-view-member]'); if (v) { e.stopPropagation(); try { openMemberProfile(v.getAttribute('data-view-member')); } catch (x) {} }
      }, true);
    })();
"""
rep("    // ===== v2.294 กันจอดำของวิดีโอ/รูปในไทม์ไลน์", mod + "    // ===== v2.294 กันจอดำของวิดีโอ/รูปในไทม์ไลน์")
open(p,'w',encoding='utf8').write(s)
