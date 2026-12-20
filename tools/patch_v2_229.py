p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("owner: ['👑 เจ้าของ', '#f59e0b', '#1c1203']","owner: ['👑 ผู้ก่อตั้ง', '#f59e0b', '#1c1203']")
rep("roleEl.textContent = isOwner ? '👑 Owner / Super Admin' :","roleEl.textContent = isOwner ? '👑 ผู้ก่อตั้ง · Founder' :")
rep("${u.isSuperAdmin ? 'แอดมินสูงสุด (Super Admin)'","${u.isSuperAdmin ? 'ผู้ก่อตั้ง (Founder)'")
css = r"""
.rwc-w{position:relative;display:inline-flex;flex:none;overflow:visible}
.rwc-aura{position:absolute;inset:-12px;border-radius:50%;background:conic-gradient(from 0deg,#fbbf24,#f472b6,#a78bfa,#38bdf8,#fbbf24);filter:blur(14px);opacity:.55;animation:rwcSpin 7s linear infinite,rwcPulse 3s ease-in-out infinite;pointer-events:none;z-index:0}
@keyframes rwcSpin{to{transform:rotate(360deg)}}@keyframes rwcPulse{50%{opacity:.85;filter:blur(18px)}}
.rwc-w>img,#pfAvatarRingWrap>img{position:relative;z-index:1}
.rwc-crown{position:absolute;left:50%;top:0;z-index:5;width:var(--cw,70px);transform:translate(-50%,-68%) rotate(-9deg);cursor:pointer;touch-action:manipulation;filter:drop-shadow(0 4px 10px rgba(251,191,36,.7)) drop-shadow(0 0 14px rgba(244,114,182,.55));animation:rwcFloat 3.2s ease-in-out infinite;-webkit-tap-highlight-color:transparent}
.rwc-crown svg{display:block;width:100%;height:auto;pointer-events:none}
@keyframes rwcFloat{50%{transform:translate(-50%,-74%) rotate(-5deg)}}
.rwc-crown.bn{animation:rwcBounce .65s cubic-bezier(.3,1.6,.5,1)}
@keyframes rwcBounce{0%{transform:translate(-50%,-68%) rotate(-9deg) scale(1)}22%{transform:translate(-50%,-62%) rotate(-9deg) scale(1.35,.65)}48%{transform:translate(-50%,-92%) rotate(6deg) scale(.82,1.3)}72%{transform:translate(-50%,-66%) rotate(-12deg) scale(1.12,.93)}100%{transform:translate(-50%,-68%) rotate(-9deg) scale(1)}}
.rwc-crown.mg{animation:rwcMagic 1.4s ease-out}
@keyframes rwcMagic{0%{transform:translate(-50%,-68%) rotate(-9deg) scale(1);filter:drop-shadow(0 0 0 #fff)}20%{transform:translate(-50%,-100%) rotate(360deg) scale(1.5);filter:drop-shadow(0 0 30px #fff) drop-shadow(0 0 50px #f472b6)}60%{transform:translate(-50%,-85%) rotate(720deg) scale(1.3)}100%{transform:translate(-50%,-68%) rotate(711deg) scale(1)}}
.rwc-sp{position:absolute;z-index:6;pointer-events:none;color:#fde68a;text-shadow:0 0 8px #fbbf24;animation:rwcTw 2.4s ease-in-out infinite}
@keyframes rwcTw{0%,100%{opacity:0;transform:scale(.3) rotate(0)}50%{opacity:1;transform:scale(1) rotate(90deg)}}
.rwc-bs{position:absolute;left:50%;top:0;z-index:7;pointer-events:none;font-size:16px;animation:rwcBs 1.2s ease-out forwards}
@keyframes rwcBs{to{transform:translate(var(--x),var(--y)) scale(1.3) rotate(var(--r));opacity:0}}
.rw-founder{background:linear-gradient(110deg,#92400e,#fbbf24,#fff7d6,#fbbf24,#92400e)!important;background-size:250% 100%!important;color:#3b2100!important;border:1px solid rgba(255,235,160,.7)!important;font-weight:800!important;animation:rwcShine 3.4s linear infinite;box-shadow:0 0 14px rgba(251,191,36,.45)}
@keyframes rwcShine{to{background-position:-250% 0}}
@media(prefers-reduced-motion:reduce){.rwc-aura,.rwc-crown,.rwc-sp,.rw-founder{animation:none!important}}
"""
mod = r"""    // ===== v2.229 มงกุฎผู้ก่อตั้ง: ออร่าเวทมนตร์ + กดเด้งดึ๋งมีเสียง (กดครบ 5 ครั้ง = เสียงเสกเวทมนตร์) =====
    (function () {
      const st = document.createElement('style'); st.textContent = """ + "RWCSS" + r""";
      document.head.appendChild(st);
      const sv = document.createElement('div'); sv.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; sv.innerHTML = '<svg width="0" height="0"><defs><linearGradient id="rwCrG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#fbbf24"/><stop offset="1" stop-color="#b45309"/></linearGradient></defs></svg>'; document.body.appendChild(sv);
      const CROWN = '<svg viewBox="0 0 64 50" aria-hidden="true"><path d="M5 42 L1 12 L18 25 L32 3 L46 25 L63 12 L59 42 Z" fill="url(#rwCrG)" stroke="#92400e" stroke-width="1.6" stroke-linejoin="round"/><rect x="5" y="40" width="54" height="8" rx="3" fill="url(#rwCrG)" stroke="#92400e" stroke-width="1.6"/><circle cx="1.5" cy="12" r="3.4" fill="#f472b6" stroke="#fff" stroke-width=".8"/><circle cx="62.5" cy="12" r="3.4" fill="#60a5fa" stroke="#fff" stroke-width=".8"/><circle cx="32" cy="3.4" r="3.8" fill="#f472b6" stroke="#fff" stroke-width=".8"/><path d="M32 26 l5 6 -5 7 -5 -7 z" fill="#a78bfa" stroke="#fff" stroke-width=".8"/><circle cx="16" cy="44" r="1.9" fill="#fff"/><circle cx="32" cy="44" r="1.9" fill="#fff"/><circle cx="48" cy="44" r="1.9" fill="#fff"/></svg>';
      /* ---------- เสียง (สังเคราะห์ด้วย WebAudio ไม่ต้องใช้ไฟล์) ---------- */
      let ac = null, bus = null;
      function ctx() { try { if (!ac) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = new A(); const g = ac.createGain(); g.gain.value = 0.9; const d = ac.createDelay(); d.delayTime.value = 0.18; const fb = ac.createGain(); fb.gain.value = 0.35; const wet = ac.createGain(); wet.gain.value = 0.35; g.connect(ac.destination); g.connect(d); d.connect(fb); fb.connect(d); d.connect(wet); wet.connect(ac.destination); bus = g; } if (ac.state === 'suspended') ac.resume(); return ac; } catch (e) { return null; } }
      function tone(f, t, dur, type, vol, f2) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur * 0.6); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.05); }
      function boing(n) { if (!ctx()) return; const t = ac.currentTime, base = [523.25, 587.33, 659.25, 783.99][n % 4]; tone(base * 0.7, t, 0.28, 'sine', 0.22, base * 1.25); tone(base * 2, t + 0.02, 0.16, 'triangle', 0.08); tone(base * 3, t + 0.05, 0.12, 'sine', 0.05); }
      function magic() { if (!ctx()) return; const t = ac.currentTime, sc = [523.25, 659.25, 783.99, 987.77, 1174.66, 1318.51, 1567.98, 1975.53, 2349.32]; sc.forEach((f, i) => { tone(f, t + i * 0.075, 0.7, 'triangle', 0.16); tone(f * 2, t + i * 0.075 + 0.01, 0.5, 'sine', 0.06); }); for (let i = 0; i < 18; i++) tone(2400 + Math.random() * 2600, t + 0.1 + i * 0.055, 0.16, 'sine', 0.035); const e = t + 0.75; [523.25, 659.25, 783.99, 1046.5].forEach((f) => { const o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); o.type = 'sine'; o.frequency.value = f; l.frequency.value = 6; lg.gain.value = 5; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0.0001, e); g.gain.exponentialRampToValueAtTime(0.14, e + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, e + 1.6); o.connect(g); g.connect(bus); o.start(e); l.start(e); o.stop(e + 1.7); l.stop(e + 1.7); }); }
      /* ---------- มงกุฎ ---------- */
      let taps = 0, tapT = 0;
      function burst(host, n, wide) { for (let i = 0; i < n; i++) { const e = document.createElement('span'); e.className = 'rwc-bs'; e.textContent = ['✦', '✧', '⭐', '✨', '💫'][i % 5]; const a = Math.random() * Math.PI * 2, r = (wide ? 90 : 55) + Math.random() * 50; e.style.setProperty('--x', Math.cos(a) * r + 'px'); e.style.setProperty('--y', Math.sin(a) * r - 20 + 'px'); e.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg'); host.appendChild(e); setTimeout(() => e.remove(), 1300); } }
      function press(crown, host) {
        clearTimeout(tapT); taps++; tapT = setTimeout(() => { taps = 0; }, 2200);
        const five = taps >= 5; if (five) taps = 0;
        crown.classList.remove('bn', 'mg'); void crown.offsetWidth; crown.classList.add(five ? 'mg' : 'bn'); setTimeout(() => crown.classList.remove('bn', 'mg'), five ? 1450 : 700);
        if (five) { magic(); burst(host, 22, true); try { if (navigator.vibrate) navigator.vibrate([30, 40, 30, 40, 80]); } catch (e) {} try { showToast('✨ เวทมนตร์ของผู้ก่อตั้ง! ✨', 'success'); } catch (e) {} }
        else { boing(taps - 1); burst(host, 5, false); try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {} }
      }
      function decorate(img, on) {
        if (!img) return; let host = img.closest('#pfAvatarRingWrap') || (img.parentNode && img.parentNode.classList && img.parentNode.classList.contains('rwc-w') ? img.parentNode : null);
        if (!on) { if (host) host.querySelectorAll('.rwc-crown,.rwc-aura,.rwc-sp').forEach(e => e.remove()); return; }
        if (!host) { host = document.createElement('span'); host.className = 'rwc-w'; img.parentNode.insertBefore(host, img); host.appendChild(img); }
        if (host.querySelector('.rwc-crown')) return;
        const w = img.offsetWidth || img.getBoundingClientRect().width || 80;
        host.style.position = 'relative'; host.style.overflow = 'visible';
        const a = document.createElement('span'); a.className = 'rwc-aura'; host.insertBefore(a, host.firstChild);
        const c = document.createElement('span'); c.className = 'rwc-crown'; c.style.setProperty('--cw', Math.round(w * 0.66) + 'px'); c.innerHTML = CROWN; c.setAttribute('role', 'button'); c.setAttribute('aria-label', 'มงกุฎผู้ก่อตั้ง'); host.appendChild(c);
        [['8%', '-10%', 0], ['92%', '4%', .7], ['-6%', '40%', 1.3], ['104%', '52%', 1.9], ['14%', '96%', .4], ['84%', '98%', 1.1]].forEach(p => { const s2 = document.createElement('span'); s2.className = 'rwc-sp'; s2.textContent = '✦'; s2.style.cssText = 'left:' + p[0] + ';top:' + p[1] + ';font-size:' + (10 + Math.round(w / 14)) + 'px;animation-delay:' + p[2] + 's'; host.appendChild(s2); });
        c.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); press(c, host); });
      }
      function isOwnerUser(u) { try { if (!u) return false; const C = window.YukoCloud; const uid = u.cloudUid || (u.id === state.currentUserId && C && C.user ? C.user.uid : ''); if (uid && (window.YUKO_RANKS[uid] === 'owner' || (window.YUKO_VERIFIED[uid] && window.YUKO_VERIFIED[uid].label === 'เจ้าของระบบ'))) return true; return !!(u.isSuperAdmin || (u.email && String(u.email).toLowerCase() === OWNER_EMAIL)); } catch (e) { return false; } }
      function apply() {
        try {
          const cu = (state.users || []).find(x => x.id === state.currentUserId), own = isOwnerUser(cu);
          decorate(document.getElementById('pfTimelineAvatar'), own);
          const rb = document.getElementById('pfTimelineRoleBadge'); if (rb) rb.classList.toggle('rw-founder', own);
          const mp = document.getElementById('memberProfileModal'), tg = (typeof activeMemberProfileId !== 'undefined' && activeMemberProfileId) ? (state.users || []).find(x => x.id === activeMemberProfileId) : null;
          const mo = !!(tg && isOwnerUser(tg)); decorate(document.getElementById('mpAvatarImg'), mo);
          if (mp && !mo) { const h = document.getElementById('mpAvatarImg') && document.getElementById('mpAvatarImg').parentNode; if (h && h.classList.contains('rwc-w')) h.querySelectorAll('.rwc-crown,.rwc-aura,.rwc-sp').forEach(e => e.remove()); }
        } catch (e) {}
      }
      ['openMemberProfile', 'renderProfileTimeline'].forEach(fn => { const o = window[fn]; if (typeof o === 'function' && !o.__rwc) { const w = function () { const r = o.apply(this, arguments); setTimeout(apply, 60); return r; }; w.__rwc = 1; window[fn] = w; } });
      window.addEventListener('yukocloud:verified', () => setTimeout(apply, 100)); window.addEventListener('yukocloud:auth', () => setTimeout(apply, 400));
      setTimeout(apply, 800);
      window.rwCrown = { apply, magic, boing };
    })();
""".replace('"RWCSS"', repr(css))
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.228.0';","const APP_VERSION = '2.229.0';")
rep("      { v: '2.228.0',","      { v: '2.229.0', date: '2026-12-20', how: ['เปลี่ยนชื่อยศ Owner / Super Admin เป็น 👑 ผู้ก่อตั้ง · Founder (ป้ายสีทองมีแสงวิ่ง)', 'มงกุฎทองประดับอัญมณีที่รูปโปรไฟล์ของผู้ก่อตั้ง (โปรไฟล์ตัวเอง + เมื่อคนอื่นเปิดดู) มีออร่าไล่สีหมุนวน ประกายระยิบระยับ และมงกุฎลอยเบาๆ', 'กดมงกุฎ = เด้งดึ๋งพร้อมเสียง โน้ตสูงขึ้นทีละครั้ง มีประกายกระจาย', 'กดครบ 5 ครั้ง (ภายใน 2 วินาทีต่อครั้ง) = มงกุฎหมุนเหิน เสียงเสกเวทมนตร์ (อาร์เปจโจ + ประกาย + คอร์ดก้อง) และประกายระเบิด'], pub: ['ยศผู้ก่อตั้ง + มงกุฎเวทมนตร์'], items: ['rwCrown', 'rw-founder'] },\n      { v: '2.228.0',")
open(p,'w',encoding='utf-8').write(s)
