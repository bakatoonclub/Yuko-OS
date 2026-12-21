p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.291.0';","const APP_VERSION = '2.292.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.292.0', date: '2026-12-21', how: ['แถบอัปโหลดใหม่: การ์ดมีออร่า หลอดไล่สีเรืองแสงยืดหยุ่นเด้งดึ๋ง ตัวเลขเปอร์เซ็นต์เด้งทุกครั้งที่ขยับ • แตะอัปโหลดใหม่/ต่อ ก็ขึ้นทันที', 'อัปโหลดวิดีโอสำเร็จ: หลอดเต็มแล้วระเบิดแตกเป็นเศษประกายพร้อมเสียงเวทมนตร์ แล้วมีข้อความกลางจอเด้งดึ๋ง \"อัปโหลดสำเร็จ! วิดีโอของคุณถูกเผยแพร่สู่สาธารณะแล้ว\" (แตะปิดได้ ปิดเองใน 3 วิ)'], pub: ['แถบอัปโหลดวิดีโอสวยขึ้น หลอดระเบิดเมื่อสำเร็จพร้อมข้อความกลางจอ'], items: ['แถบอัปโหลดใหม่ + เอฟเฟกต์ระเบิดเมื่อวิดีโอเผยแพร่สำเร็จ'] },\n")
i=s.index("    function cldPill(txt) {"); j=s.index("    function rwUpDone() {")
NEW = r"""    function rwUp2Css() {
      if (document.getElementById('rwUp2Css')) return; const st = document.createElement('style'); st.id = 'rwUp2Css';
      st.textContent = '#vidUpPill.rw-up2{position:fixed;left:50%;z-index:9450;width:min(90vw,350px);transform:translateX(-50%);animation:rwUpIn .7s both}@keyframes rwUpIn{0%{opacity:0;transform:translate(-50%,-30px) scale(.6)}55%{opacity:1;transform:translate(-50%,6px) scale(1.07)}78%{transform:translate(-50%,-2px) scale(.97)}100%{transform:translate(-50%,0) scale(1)}}'
        + '#vidUpPill .au{position:absolute;inset:-8px;border-radius:26px;background:conic-gradient(from 0deg,#38bdf8,#a78bfa,#f472b6,#facc15,#34d399,#38bdf8);filter:blur(14px);opacity:.6;animation:rwUpSp 4s linear infinite;pointer-events:none}@keyframes rwUpSp{to{rotate:360deg}}'
        + '#vidUpPill .cd{position:relative;padding:11px 14px 13px;border-radius:20px;background:linear-gradient(165deg,rgba(35,31,80,.96),rgba(15,23,42,.97));border:1px solid rgba(196,181,253,.45);color:#fff;box-shadow:0 12px 34px rgba(0,0,0,.5)}'
        + '#vidUpPill .hd{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:800}#vidUpPill .ic{display:inline-block;animation:rwUpBob 1.1s ease-in-out infinite}@keyframes rwUpBob{50%{transform:translateY(-3px) scale(1.15)}}#vidUpPill .lb{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
        + '#vidUpPill .pc{font-size:19px;font-weight:900;color:#fde68a;min-width:48px;text-align:right}#vidUpPill .pc.pop{animation:rwUpPop .45s cubic-bezier(.3,1.7,.5,1)}@keyframes rwUpPop{0%{transform:scale(1.5)}100%{transform:scale(1)}}'
        + '#vidUpPill .tr{position:relative;height:14px;margin-top:9px;border-radius:99px;background:rgba(255,255,255,.12);overflow:visible}#vidUpPill .fl{position:relative;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#38bdf8,#a78bfa,#f472b6,#facc15);background-size:200% 100%;animation:rwUpFl 2.2s linear infinite;transition:width .55s cubic-bezier(.34,1.7,.55,1);box-shadow:0 0 14px rgba(167,139,250,.9)}@keyframes rwUpFl{to{background-position:-200% 0}}'
        + '#vidUpPill .fl::after{content:"";position:absolute;right:-5px;top:50%;width:18px;height:18px;margin-top:-9px;border-radius:50%;background:radial-gradient(circle,#fff 0,#fde68a 45%,transparent 70%);box-shadow:0 0 16px #fde68a;animation:rwUpHd .8s ease-in-out infinite}@keyframes rwUpHd{50%{scale:1.35}}'
        + '#vidUpPill .fl.ind{width:100%!important;opacity:.75;animation:rwUpFl 1.2s linear infinite}#vidUpPill.boom{animation:rwUpBoom .42s cubic-bezier(.5,-0.4,.7,1) both}@keyframes rwUpBoom{0%{transform:translate(-50%,0) scale(1)}35%{transform:translate(-50%,0) scale(1.18)}100%{transform:translate(-50%,-10px) scale(.2);opacity:0}}'
        + '.rwUpFr{position:fixed;z-index:9462;pointer-events:none;border-radius:4px;animation:rwUpFr .95s cubic-bezier(.2,.8,.3,1) forwards}@keyframes rwUpFr{0%{transform:translate(0,0) rotate(0) scale(1);opacity:1}100%{transform:translate(var(--bx),var(--by)) rotate(var(--br)) scale(.2);opacity:0}}'
        + '#rwUpOk{position:fixed;inset:0;z-index:9470;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(2,6,23,.45);backdrop-filter:blur(3px);animation:rwUpFade .25s both}@keyframes rwUpFade{from{opacity:0}}#rwUpOk.out{animation:rwUpFadeO .45s both}@keyframes rwUpFadeO{to{opacity:0}}'
        + '#rwUpOk .box{position:relative;width:min(86vw,330px);text-align:center;animation:rwUpSpr .85s both}#rwUpOk.out .box{animation:rwUpBye .45s cubic-bezier(.6,-0.5,.7,1) both}@keyframes rwUpSpr{0%{transform:scale(0) rotate(-12deg)}45%{transform:scale(1.22) rotate(4deg)}65%{transform:scale(.92) rotate(-2deg)}82%{transform:scale(1.06)}100%{transform:scale(1)}}@keyframes rwUpBye{to{transform:scale(0) rotate(14deg);opacity:0}}'
        + '#rwUpOk .au{position:absolute;inset:-18px;border-radius:40px;background:conic-gradient(from 0deg,#a78bfa,#f472b6,#fde047,#34d399,#38bdf8,#a78bfa);filter:blur(20px);opacity:.8;animation:rwUpSp 3.5s linear infinite}'
        + '#rwUpOk .cd{position:relative;padding:26px 20px 22px;border-radius:28px;background:linear-gradient(165deg,rgba(35,31,80,.98),rgba(15,23,42,.98));border:1px solid rgba(196,181,253,.55);color:#fff;box-shadow:0 20px 60px rgba(0,0,0,.6)}'
        + '#rwUpOk .em{font-size:58px;line-height:1;display:inline-block;animation:rwUpEm 1.2s ease-in-out infinite}@keyframes rwUpEm{0%,100%{transform:translateY(0) rotate(-6deg) scale(1)}50%{transform:translateY(-8px) rotate(6deg) scale(1.15)}}'
        + '#rwUpOk b{display:block;margin-top:8px;font-size:20px;font-weight:900;background:linear-gradient(90deg,#fde68a,#f9a8d4,#a5f3fc);-webkit-background-clip:text;background-clip:text;color:transparent}#rwUpOk p{margin:6px 0 0;font-size:13.5px;line-height:1.55;color:#e0e7ff}'
        + '.rwUpSp{position:fixed;z-index:9471;pointer-events:none;font-size:18px;animation:rwUpSpk 1.3s ease-out forwards}@keyframes rwUpSpk{0%{transform:translate(0,0) scale(.3) rotate(0);opacity:0}15%{opacity:1}100%{transform:translate(var(--bx),var(--by)) scale(1.1) rotate(var(--br));opacity:0}}'
        + 'html.rw-lite #vidUpPill .au,html.rw-lite #rwUpOk .au{display:none}@media(prefers-reduced-motion:reduce){#vidUpPill .au,#vidUpPill .ic,#rwUpOk .au,#rwUpOk .em,#vidUpPill .fl{animation:none}}';
      document.head.appendChild(st);
    }
    function cldPill(txt) {
      let el = document.getElementById('vidUpPill');
      if (!txt) { el && el.remove(); return; }
      rwUpCss(); rwUp2Css();
      const m = /(\d{1,3})\s*%/.exec(txt); const pct = m ? Math.min(100, +m[1]) : null; const label = txt.replace(/\s*\d{1,3}\s*%/, '').replace(/\s*\(ครั้งที่/, ' (ครั้งที่').trim();
      const em = /^(\S+)\s+(.*)$/.exec(label); const ic = em && !/[A-Za-z0-9ก-๙]/.test(em[1]) ? em[1] : '⬆️', lb = em && ic === em[1] ? em[2] : label;
      if (!el) { el = document.createElement('div'); el.id = 'vidUpPill'; el.className = 'rw-up2'; el.style.top = 'max(env(safe-area-inset-top),12px)'; el.innerHTML = '<i class="au"></i><div class="cd"><div class="hd"><span class="ic"></span><span class="lb"></span><span class="pc"></span></div><div class="tr"><div class="fl"></div></div></div>'; document.body.appendChild(el); try { window.rwMagic && window.rwMagic.sfx.tap(); } catch (e) {} }
      el.querySelector('.ic').textContent = ic; el.querySelector('.lb').textContent = lb;
      const pc = el.querySelector('.pc'); const t = pct == null ? '' : pct + '%'; if (pc.textContent !== t) { pc.textContent = t; if (t) { pc.classList.remove('pop'); void pc.offsetWidth; pc.classList.add('pop'); } }
      const fl = el.querySelector('.fl'); fl.classList.toggle('ind', pct == null); if (pct != null) fl.style.width = Math.max(4, pct) + '%';
    }
    function rwUpBoom(kind) {
      rwUp2Css(); const lite = document.documentElement.classList.contains('rw-lite'); const pill = document.getElementById('vidUpPill');
      const msg = kind === 'story' ? ['อัปโหลดสำเร็จ!', 'Story วิดีโอของคุณถูกเผยแพร่แล้ว'] : ['อัปโหลดสำเร็จ!', 'วิดีโอของคุณถูกเผยแพร่สู่สาธารณะแล้ว'];
      const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx[n](); } catch (e) {} };
      const show = function () {
        document.getElementById('rwUpOk')?.remove(); const w = document.createElement('div'); w.id = 'rwUpOk';
        w.innerHTML = '<div class="box"><i class="au"></i><div class="cd"><div class="em">🎉</div><b>' + msg[0] + '</b><p>' + msg[1] + '</p></div></div>'; document.body.appendChild(w); sfx('up');
        const cx = window.innerWidth / 2, cy = window.innerHeight / 2, em = ['✨', '⭐', '💫', '🌟', '🎊'], n = lite ? 10 : 22;
        for (let i = 0; i < n; i++) { const d = document.createElement('span'); d.className = 'rwUpSp'; d.textContent = em[i % em.length]; const a = Math.PI * 2 * i / n + Math.random() * .4, r = 110 + Math.random() * 120; d.style.left = cx + 'px'; d.style.top = cy + 'px'; d.style.setProperty('--bx', Math.cos(a) * r + 'px'); d.style.setProperty('--by', Math.sin(a) * r + 'px'); d.style.setProperty('--br', (Math.random() * 360 - 180) + 'deg'); d.style.animationDelay = (i * 25) + 'ms'; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 1700); }
        let gone = false; const bye = function () { if (gone) return; gone = true; w.classList.add('out'); sfx('bloop'); setTimeout(function () { w.remove(); }, 500); };
        w.addEventListener('click', bye); setTimeout(bye, 3200);
        try { if (navigator.vibrate) navigator.vibrate([20, 40, 30]); } catch (e) {}
      };
      if (!pill) { show(); return; }
      const fl = pill.querySelector('.fl'), tr = pill.querySelector('.tr'); fl.classList.remove('ind'); fl.style.width = '100%'; pill.querySelector('.pc').textContent = '100%'; pill.querySelector('.ic').textContent = '✅'; pill.querySelector('.lb').textContent = 'เสร็จแล้ว!'; sfx('bloop');
      setTimeout(function () {
        const r = tr.getBoundingClientRect(), N = lite ? 12 : 28, cols = ['#38bdf8', '#a78bfa', '#f472b6', '#facc15', '#34d399'];
        for (let i = 0; i < N; i++) { const f = document.createElement('div'); f.className = 'rwUpFr'; const w = r.width / N; f.style.cssText += 'left:' + (r.left + i * w) + 'px;top:' + r.top + 'px;width:' + (w + 1) + 'px;height:' + r.height + 'px;background:' + cols[i % cols.length] + ';box-shadow:0 0 8px ' + cols[i % cols.length]; const a = -Math.PI / 2 + (i / N - .5) * Math.PI * 1.6 + (Math.random() - .5) * .5, d = 70 + Math.random() * 150; f.style.setProperty('--bx', Math.cos(a) * d + 'px'); f.style.setProperty('--by', Math.sin(a) * d + 40 + 'px'); f.style.setProperty('--br', (Math.random() * 720 - 360) + 'deg'); document.body.appendChild(f); setTimeout(function () { f.remove(); }, 1100); }
        pill.classList.add('boom'); sfx('down' in window.rwMagic.sfx ? 'bloop' : 'bloop'); setTimeout(function () { pill.remove(); }, 430); setTimeout(show, 260);
      }, 650);
    }
"""
s=s[:i]+NEW+s[j:]
rep("    function rwUpDone() {\n","    function rwUpDone(kind) {\n      if (kind === 'video' || kind === 'story') { rwUpBoom(kind); return; }\n")
rep("cldPill(''); if (ok) rwUpDone(); else showToast(","if (ok) rwUpDone('video'); else cldPill(''); if (!ok) showToast(")
open(p,'w',encoding='utf-8').write(s)
