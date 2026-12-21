p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.330.0';","const APP_VERSION = '2.331.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.331.0', date: '2026-12-21', pub: ['✨ ของขวัญจากพี่แบงค์ตื่นตาตื่นใจขึ้น: กล่องของขวัญเรืองแสงลอยกลางจอ มีออร่าเวทมนตร์และประกายวนรอบ พร้อมข้อความที่พี่ส่งมา แตะกล่องแล้วระเบิดเป็นพุประกายสวยงามพร้อมเสียงกระดิ่งเวทมนตร์ ก่อนเผยของรางวัลที่ได้'], dev: ['rwGift.giftReveal(g, text): overlay .rwGx (aura conic หมุน, orbit sparkle, float), แตะ → shake → flash+shockwave+พุอนุภาค ~44 ชิ้น (CSS vars, สองจังหวะพุ่ง/ตก) + WebAudio chime arpeggio + noise sparkle; prefers-reduced-motion ลดอนุภาค; ของรางวัลถูกใส่กระเป๋าไปก่อนแล้ว (ไม่ผูกกับการแตะ)'], items: [] },
""")
lines=s.split('\n')
idx=[i for i,l in enumerate(lines) if "window.rwMagic.open({ title: '🎁 ของขวัญจากพี่แบงค์!'" in l]
assert len(idx)==1
lines[idx[0]]="            try { giftReveal(g, describe(g)); } catch (e) { try { showToast('🎁 ได้รับของขวัญจากพี่แบงค์: ' + describe(g)); } catch (x) {} }"
s='\n'.join(lines)
fx = r'''
      /* v2.331 เปิดของขวัญแบบเวทมนตร์ */
      function giftSnd(kind) {
        try {
          const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const ctx = giftSnd.c || (giftSnd.c = new AC()); if (ctx.state === 'suspended') ctx.resume().catch(function () {}); const t0 = ctx.currentTime;
          const tone = function (f, t, d, v, ty) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = ty || 'sine'; o.frequency.setValueAtTime(f, t0 + t); g.gain.setValueAtTime(0.0001, t0 + t); g.gain.exponentialRampToValueAtTime(v, t0 + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + d); o.connect(g); g.connect(ctx.destination); o.start(t0 + t); o.stop(t0 + t + d + 0.05); };
          if (kind === 'appear') { tone(392, 0, .5, .08, 'triangle'); tone(587, .12, .6, .07, 'triangle'); tone(784, .26, .8, .06, 'triangle'); return; }
          if (kind === 'tap') { tone(180, 0, .25, .18, 'sine'); tone(90, 0, .3, .2, 'sine'); return; }
          [523, 659, 784, 1047, 1319, 1568].forEach(function (f, i) { tone(f, i * .07, .9 - i * .06, .11, 'triangle'); tone(f * 2, i * .07 + .02, .5, .04, 'sine'); });
          tone(130, 0, .5, .22, 'sine');
          const n = ctx.createBufferSource(), b = ctx.createBuffer(1, ctx.sampleRate * .5, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
          n.buffer = b; const gg = ctx.createGain(); gg.gain.value = .12; const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 5000; n.connect(hp); hp.connect(gg); gg.connect(ctx.destination); n.start(t0);
        } catch (e) {}
      }
      function giftReveal(g, text) {
        if (!document.getElementById('rwGxCss')) {
          const c = document.createElement('style'); c.id = 'rwGxCss';
          c.textContent = '.rwGx{position:fixed;inset:0;z-index:9950;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 42%,rgba(124,58,237,.55),rgba(2,6,23,.92) 62%);backdrop-filter:blur(5px);animation:rwGxIn .5s ease both;overflow:hidden;color:#fff;text-align:center;padding:20px}'
            + '@keyframes rwGxIn{from{opacity:0}to{opacity:1}}@keyframes rwGxOut{to{opacity:0;transform:scale(1.05)}}.rwGx.out{animation:rwGxOut .35s ease both}'
            + '.rwGx .bx{position:relative;width:150px;height:150px;display:flex;align-items:center;justify-content:center;font-size:96px;cursor:pointer;animation:rwGxFl 2.6s ease-in-out infinite;-webkit-tap-highlight-color:transparent;user-select:none}'
            + '@keyframes rwGxFl{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-14px) rotate(3deg)}}'
            + '.rwGx .bx::before{content:"";position:absolute;inset:-46px;border-radius:50%;background:conic-gradient(from 0deg,#fde047,#f472b6,#a78bfa,#38bdf8,#34d399,#fde047);filter:blur(22px);opacity:.75;animation:rwGxSp 5s linear infinite;z-index:-1}'
            + '@keyframes rwGxSp{to{transform:rotate(360deg)}}'
            + '.rwGx .or{position:absolute;inset:-34px;animation:rwGxSp 6s linear infinite;pointer-events:none}.rwGx .or i{position:absolute;left:50%;top:50%;font-style:normal;font-size:18px;transform:rotate(var(--a)) translateY(-104px);filter:drop-shadow(0 0 8px #fde68a)}'
            + '.rwGx .cap{margin-top:34px;max-width:min(380px,88vw);padding:14px 18px;border-radius:20px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.3);box-shadow:0 0 30px rgba(244,114,182,.4);font-size:16px;font-weight:700;line-height:1.5;animation:rwGxUp .7s .3s ease both}'
            + '.rwGx .cap b{display:block;font-size:13px;color:#fbcfe8;margin-bottom:4px;letter-spacing:.3px}.rwGx .cap span{background:linear-gradient(90deg,#fff,#fde68a,#f9a8d4,#fff);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rwGxSh 3s linear infinite}'
            + '@keyframes rwGxSh{to{background-position:-200% 0}}@keyframes rwGxUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}'
            + '.rwGx .hint{margin-top:18px;font-size:13px;color:#e9d5ff;animation:rwGxHt 1.4s ease-in-out infinite}@keyframes rwGxHt{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:1;transform:scale(1.06)}}'
            + '.rwGx .bx.sk{animation:rwGxSk .5s ease both}@keyframes rwGxSk{0%{transform:scale(1)}20%{transform:scale(1.12) rotate(-8deg)}40%{transform:scale(1.18) rotate(8deg)}60%{transform:scale(1.22) rotate(-6deg)}80%{transform:scale(1.3) rotate(5deg)}100%{transform:scale(1.4);filter:brightness(2.4)}}'
            + '.rwGx .fl{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;animation:rwGxFlash .7s ease-out both}@keyframes rwGxFlash{0%{opacity:.95}100%{opacity:0}}'
            + '.rwGx .sw{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px;border-radius:50%;border:3px solid rgba(255,255,255,.9);pointer-events:none;animation:rwGxSw 1s ease-out both}@keyframes rwGxSw{from{transform:scale(.2);opacity:1}to{transform:scale(16);opacity:0}}'
            + '.rwGx .pt{position:absolute;left:50%;top:50%;pointer-events:none;font-size:var(--sz,20px);animation:rwGxPt var(--du,1.6s) cubic-bezier(.15,.7,.3,1) both}'
            + '@keyframes rwGxPt{0%{transform:translate(-50%,-50%) scale(.3);opacity:1}45%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1.15);opacity:1}100%{transform:translate(calc(-50% + var(--dx) * 1.25),calc(-50% + var(--dy) + 240px)) scale(.6) rotate(var(--rt));opacity:0}}'
            + '.rwGx .rv{animation:rwGxRv .8s cubic-bezier(.2,1.5,.4,1) both}@keyframes rwGxRv{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:none}}'
            + '.rwGx .rv .big{font-size:30px;font-weight:900;background:linear-gradient(90deg,#fde047,#f472b6,#a78bfa);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 14px rgba(253,224,71,.6))}'
            + '.rwGx .ok{margin-top:22px;padding:12px 34px;border-radius:999px;font-weight:800;font-size:15px;background:linear-gradient(90deg,#f472b6,#a78bfa);box-shadow:0 8px 26px rgba(167,139,250,.5)}'
            + '@media (prefers-reduced-motion:reduce){.rwGx .bx,.rwGx .bx::before,.rwGx .or,.rwGx .hint{animation:none!important}}';
          document.head.appendChild(c);
        }
        document.getElementById('rwGx')?.remove();
        const w = document.createElement('div'); w.id = 'rwGx'; w.className = 'rwGx';
        const orb = [0, 60, 120, 180, 240, 300].map(function (a, i) { return '<i style="--a:' + a + 'deg">' + ['✨', '⭐', '💫', '🌟', '✨', '💖'][i] + '</i>'; }).join('');
        w.innerHTML = '<div class="bx" id="rwGxB"><span class="or">' + orb + '</span>🎁</div><div class="cap"><b>💌 ของขวัญจากพี่แบงค์</b><span>' + (g.note ? esc(g.note) : 'มีของขวัญมาให้คุณโดยเฉพาะ ✨') + '</span></div><div class="hint" id="rwGxH">แตะกล่องเพื่อเปิดของขวัญ</div>';
        document.body.appendChild(w); giftSnd('appear'); try { navigator.vibrate && navigator.vibrate(40); } catch (e) {}
        let opened = false; const close = function () { w.classList.add('out'); setTimeout(function () { w.remove(); }, 380); };
        w.addEventListener('click', function (e) {
          if (opened) { if (e.target.closest('.ok') || e.target === w) close(); return; }
          if (!e.target.closest('#rwGxB')) return; opened = true; const bx = document.getElementById('rwGxB'); bx.classList.add('sk'); giftSnd('tap'); try { navigator.vibrate && navigator.vibrate([30, 40, 30]); } catch (x) {}
          setTimeout(function () {
            giftSnd('boom'); try { navigator.vibrate && navigator.vibrate([60, 30, 90]); } catch (x) {}
            const rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, n = rm ? 12 : 44, em = ['✨', '⭐', '💫', '🌟', '💖', '🎉', '🪄', '🔮', '🪙', '🌸'];
            const f = document.createElement('div'); f.className = 'fl'; w.appendChild(f); for (let k = 0; k < 2; k++) { const s2 = document.createElement('div'); s2.className = 'sw'; s2.style.animationDelay = (k * .18) + 's'; w.appendChild(s2); }
            for (let i = 0; i < n; i++) { const p = document.createElement('span'); p.className = 'pt'; p.textContent = em[i % em.length]; const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, r = 130 + Math.random() * 260; p.style.setProperty('--dx', Math.cos(a) * r + 'px'); p.style.setProperty('--dy', Math.sin(a) * r * 1.1 + 'px'); p.style.setProperty('--rt', (Math.random() * 540 - 270) + 'deg'); p.style.setProperty('--sz', (14 + Math.random() * 22) + 'px'); p.style.setProperty('--du', (1.3 + Math.random() * 1.1) + 's'); p.style.animationDelay = (Math.random() * .12) + 's'; w.appendChild(p); }
            bx.style.visibility = 'hidden'; const h = document.getElementById('rwGxH'); if (h) h.remove();
            const rv = document.createElement('div'); rv.className = 'rv'; rv.innerHTML = '<div style="font-size:15px;color:#fbcfe8">คุณได้รับ</div><div class="big">' + esc(text) + '</div><div style="margin-top:8px;font-size:12px;color:#c4b5fd">เข้ากระเป๋าสัตว์เลี้ยงแล้ว</div><button type="button" class="ok">ขอบคุณค่ะ 💖</button>';
            bx.parentNode.insertBefore(rv, bx); setTimeout(function () { try { bx.remove(); } catch (x) {} }, 100);
          }, 520);
        });
      }
'''
rep("      async function handle(docSnap, ref) {", fx + "      async function handle(docSnap, ref) {")
open(p,'w',encoding='utf8').write(s)
