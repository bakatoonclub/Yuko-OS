/* v2.409 หน้าสนับสนุนใหม่ (P11): หรูหราเต็มจอ • ปุ่มหลักไป Easy Donate (ezdn.app/nakanochan) • แจ้งโดเนทแล้วแนบหลักฐาน → คิวตรวจเดิมของเจ้าของ (donations) → อนุมัติแล้วได้ป้าย 💎 Supporter ตามระบบเดิม
   พร้อมเพย์ยังใช้ได้เป็นช่องทางสำรอง (ซ่อนในหัวข้อพับ) ถ้าเจ้าของตั้งเลขไว้ */
(function () {
  if (window.rwDonate2) return;
  const LINK = 'https://ezdn.app/nakanochan';
  const E = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  function chord(notes, gap) { try { if (window.__rwMute) return; const ac = window.rwAudio && window.rwAudio(); if (!ac) return; if (ac.state === 'suspended') ac.resume().catch(function () {}); const t0 = ac.currentTime + .02; notes.forEach(function (f, i) { const o = ac.createOscillator(), g = ac.createGain(), t = t0 + i * (gap || .09); o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.09, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .9); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 1); }); } catch (e) {} }
  const css = document.createElement('style'); css.id = 'rwDon2Css';
  css.textContent = '#rwDon2{position:fixed;inset:0;z-index:9660;overflow-y:auto;overscroll-behavior:contain;color:#fff;background:radial-gradient(120% 80% at 50% -10%,#4c1d95 0%,#1e1036 38%,#0b0614 75%);opacity:0;transition:opacity .4s}#rwDon2.on{opacity:1}'
    + '#rwDon2 .pt{position:fixed;inset:0;pointer-events:none;overflow:hidden}#rwDon2 .pt i{position:absolute;bottom:-10px;width:6px;height:6px;border-radius:50%;background:radial-gradient(circle,#fff7cc,#fbbf24 60%,transparent 70%);filter:drop-shadow(0 0 6px #fbbf24);animation:rwDnUp linear infinite}@keyframes rwDnUp{0%{transform:translateY(0) scale(.6);opacity:0}10%{opacity:1}100%{transform:translateY(-110vh) scale(1.2);opacity:0}}'
    + '#rwDon2 .in{position:relative;max-width:560px;margin:0 auto;padding:calc(18px + env(safe-area-inset-top)) 18px calc(30px + env(safe-area-inset-bottom))}'
    + '#rwDon2 .x{position:fixed;top:calc(12px + env(safe-area-inset-top));right:12px;z-index:2;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:18px;font-weight:800}'
    + '#rwDon2 .gem{width:132px;height:132px;margin:26px auto 6px;position:relative;perspective:600px}#rwDon2 .gem b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:96px;animation:rwDnSpin 6s linear infinite;filter:drop-shadow(0 0 22px rgba(167,139,250,.9)) drop-shadow(0 0 40px rgba(251,191,36,.45))}@keyframes rwDnSpin{to{transform:rotateY(360deg)}}'
    + '#rwDon2 .gem::before{content:"";position:absolute;inset:-26px;border-radius:50%;background:conic-gradient(from 0deg,#fbbf24,#f472b6,#a78bfa,#38bdf8,#fbbf24);filter:blur(26px);opacity:.55;animation:rwDnSpin 8s linear infinite}'
    + '#rwDon2 .crown{text-align:center;font-size:30px;margin-bottom:-6px;animation:rwDnBob 2.4s ease-in-out infinite}@keyframes rwDnBob{50%{transform:translateY(-6px)}}'
    + '#rwDon2 h2{text-align:center;font-size:30px;font-weight:900;letter-spacing:.01em;line-height:1.15;background:linear-gradient(90deg,#fde68a,#fbbf24,#fff7cc,#f59e0b,#fde68a);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rwDnSh 3.5s linear infinite}@keyframes rwDnSh{to{background-position:200% 0}}'
    + '#rwDon2 .sub{text-align:center;font-size:13.5px;color:#e9d5ff;margin:8px 6px 18px;line-height:1.65}'
    + '#rwDon2 .go{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:62px;border-radius:999px;font-size:18px;font-weight:900;color:#1c1203;background:linear-gradient(135deg,#fde68a,#fbbf24 45%,#f59e0b);filter:drop-shadow(0 10px 24px rgba(251,191,36,.45));overflow:hidden;transition:transform .2s}#rwDon2 .go:active{transform:scale(.97)}'
    + '#rwDon2 .go::after{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-20deg);animation:rwDnGl 2.6s ease-in-out infinite}@keyframes rwDnGl{0%{left:-60%}60%,100%{left:130%}}'
    + '#rwDon2 .ez{text-align:center;font-size:11.5px;color:#c4b5fd;margin-top:8px}'
    + '#rwDon2 .card{margin-top:16px;padding:16px;border-radius:24px;background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(251,191,36,.28);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}'
    + '#rwDon2 .card h3{font-size:14px;font-weight:900;color:#fde68a;margin-bottom:10px}#rwDon2 .pk{display:flex;gap:10px;align-items:flex-start;padding:7px 0;font-size:13px;color:#f5f3ff;line-height:1.5}#rwDon2 .pk span{font-size:20px;line-height:1}'
    + '#rwDon2 .hof{display:flex;flex-wrap:wrap;gap:8px}#rwDon2 .hof b{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;font-size:12.5px;background:linear-gradient(135deg,rgba(251,191,36,.25),rgba(167,139,250,.25));border:1px solid rgba(251,191,36,.4)}'
    + '#rwDon2 input[type=number]{width:100%;height:46px;border-radius:14px;padding:0 14px;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.18);color:#fff;font-size:15px;outline:none}'
    + '#rwDon2 .fl{display:flex;align-items:center;gap:10px;margin-top:10px;padding:12px;border-radius:14px;border:1px dashed rgba(251,191,36,.5);font-size:12.5px;color:#fde68a;cursor:pointer}#rwDon2 .fl input{display:none}'
    + '#rwDon2 .snd{width:100%;height:48px;margin-top:12px;border-radius:999px;font-weight:900;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff}#rwDon2 .snd:disabled{opacity:.6}'
    + '#rwDon2 details{margin-top:14px;font-size:12.5px;color:#cbd5e1}#rwDon2 summary{cursor:pointer;color:#a5b4fc;font-weight:700}#rwDon2 .mine{margin-top:12px;font-size:12px;color:#cbd5e1;line-height:1.7}'
    + '#rwDon2 .burst{position:fixed;pointer-events:none;z-index:9670;font-size:20px;will-change:transform,opacity}'
    + '@media (prefers-reduced-motion:reduce){#rwDon2 *{animation:none!important}}html.rw-lite #rwDon2 .pt{display:none}';
  document.head.appendChild(css);
  function burst(x, y) { const em = ['💎', '✨', '🌟', '💛', '👑', '✨']; for (let i = 0; i < 14; i++) { const p = document.createElement('span'); p.className = 'burst'; p.textContent = em[i % em.length]; document.body.appendChild(p); const a = Math.PI * 2 * i / 14, d = 70 + Math.random() * 90; try { p.animate([{ transform: 'translate(' + (x - 10) + 'px,' + (y - 10) + 'px) scale(.4)', opacity: 1 }, { transform: 'translate(' + (x - 10 + Math.cos(a) * d) + 'px,' + (y - 10 + Math.sin(a) * d) + 'px) scale(1.2) rotate(' + (Math.random() * 200 - 100) + 'deg)', opacity: 0 }], { duration: 900 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.3,1)', fill: 'forwards' }).onfinish = function () { p.remove(); }; } catch (e) { p.remove(); } } }
  function names() { const m = window.RW_SUPPORT || {}, out = []; const now = Date.now(); Object.keys(m).forEach(function (uid) { const s = m[uid]; if (!s || (s.until && s.until < now)) return; const u = ((typeof state !== 'undefined' && state.users) || []).find(function (x) { return x.cloudUid === uid; }); out.push({ n: u ? (u.displayName || u.username) : '', since: s.since || 0 }); }); return out.filter(function (x) { return x.n; }).sort(function (a, b) { return a.since - b.since; }).slice(0, 30); }
  async function open() {
    const C = window.YukoCloud; let cfg = null; try { if (C && C.db && C.user) { const d = await C.db.collection('config').doc('donate').get(); cfg = d.exists ? d.data() : null; } } catch (e) {}
    document.getElementById('rwDon2') && document.getElementById('rwDon2').remove();
    const el = document.createElement('div'); el.id = 'rwDon2'; el.setAttribute('role', 'dialog');
    let pt = ''; for (let i = 0; i < 26; i++) pt += '<i style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-duration:' + (6 + Math.random() * 8).toFixed(1) + 's;animation-delay:-' + (Math.random() * 10).toFixed(1) + 's;transform:scale(' + (0.5 + Math.random()).toFixed(2) + ')"></i>';
    const hof = names(); const sup = window.rwIsSupporter && window.rwIsSupporter();
    const perks = cfg && cfg.perks ? '<div class="pk" style="white-space:pre-wrap"><span>🎁</span><div>' + E(cfg.perks) + '</div></div>' : '';
    el.innerHTML = '<div class="pt">' + pt + '</div><button type="button" class="x" data-dn="x" aria-label="ปิด">✕</button><div class="in">'
      + '<div class="crown">👑</div><div class="gem"><b>💎</b></div><h2>สนับสนุน RealWorld</h2>'
      + '<div class="sub">ทุกการสนับสนุนช่วยให้เราเปิดเซิร์ฟเวอร์ ทำฟีเจอร์ใหม่ และดูแลชุมชนต่อไปได้<br>ขอบคุณจากใจทีม RealWorld 💜</div>'
      + (sup ? '<div class="card" style="text-align:center;border-color:rgba(251,191,36,.7)"><div style="font-size:26px">💎</div><div style="font-weight:900;color:#fde68a">คุณเป็น Supporter แล้ว ขอบคุณมากค่ะ!</div></div>' : '')
      + '<button type="button" class="go" data-dn="go"><span style="font-size:22px">💎</span>สนับสนุนเรา</button><div class="ez">เปิดหน้า Easy Donate (ezdn.app/nakanochan) ในแท็บใหม่ • เลือกยอดได้อิสระ</div>'
      + '<div class="card"><h3>✨ สิ่งที่ผู้สนับสนุนจะได้</h3>' + perks
      + '<div class="pk"><span>💎</span><div><b>ป้าย Supporter</b> ข้างชื่อทุกที่ในแอป มีประกายทอง</div></div>'
      + '<div class="pk"><span>🧪</span><div><b>Early Access</b> ได้ลองฟีเจอร์ใหม่ก่อนใคร (เร็วๆ นี้)</div></div>'
      + '<div class="pk"><span>🏆</span><div><b>Hall of Fame</b> ชื่อขึ้นในหน้านี้ให้ทุกคนเห็น</div></div>'
      + '<div class="pk"><span>🎉</span><div>ประกาศขอบคุณพร้อมเอฟเฟกต์ให้ทุกคนที่ออนไลน์เห็น</div></div>'
      + '<div class="pk"><span>🎁</span><div>สิทธิ์พิเศษอื่นๆ ทยอยเพิ่ม</div></div></div>'
      + (hof.length ? '<div class="card"><h3>🏆 Hall of Fame</h3><div class="hof">' + hof.map(function (x) { return '<b>💎 ' + E(x.n) + '</b>'; }).join('') + '</div></div>' : '')
      + '<div class="card"><h3>📨 โดเนทแล้ว? แจ้งเพื่อรับป้าย Supporter</h3><div style="font-size:12px;color:#ddd6fe;margin-bottom:10px;line-height:1.6">ใส่ยอดที่โดเนท และแนบภาพหน้าจอยืนยันจาก Easy Donate ทีมงานจะตรวจแล้วให้ป้ายภายใน 24 ชม.</div>'
      + '<input type="number" min="1" max="100000" inputmode="numeric" placeholder="ยอดที่โดเนท (บาท)" data-dn="amt"><label class="fl"><input type="file" accept="image/*" data-dn="file"><span style="font-size:22px">📎</span><span data-dn="fn">แตะเพื่อแนบภาพหน้าจอยืนยัน</span></label>'
      + '<button type="button" class="snd" data-dn="send">✨ ส่งแจ้งโดเนท</button><div class="mine" data-dn="mine"></div></div>'
      + '</div>';
    document.body.appendChild(el); requestAnimationFrame(function () { el.classList.add('on'); }); sfx('up'); chord([523, 659, 784, 1047, 1319], .08);
    el.addEventListener('change', function (e) { const f = e.target.getAttribute && e.target.getAttribute('data-dn') === 'file' && e.target.files[0]; if (f) el.querySelector('[data-dn="fn"]').textContent = '✅ ' + f.name.slice(0, 28); });
    el.addEventListener('click', async function (e) {
      const b = e.target.closest('[data-dn]'); if (!b) return; const k = b.getAttribute('data-dn');
      if (k === 'x') { el.classList.remove('on'); sfx('down'); setTimeout(function () { el.remove(); }, 380); return; }
      if (k === 'go') { const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); chord([784, 988, 1175, 1568], .07); try { window.open(LINK, '_blank', 'noopener'); } catch (er) { location.href = LINK; } return; }
      if (k === 'pp') { el.remove(); window.__rwDonOld && window.__rwDonOld(); return; }
      if (k === 'send') {
        const a = Number(el.querySelector('[data-dn="amt"]').value), f = el.querySelector('[data-dn="file"]').files[0];
        if (!(a >= 1 && a <= 100000)) { showToast('ใส่ยอดที่โดเนทก่อนนะคะ', 'warn'); return; } if (!f) { showToast('แนบภาพหน้าจอยืนยันจาก Easy Donate ก่อนนะคะ', 'warn'); return; }
        b.disabled = true; b.textContent = 'กำลังส่ง…';
        try {
          const C2 = window.YukoCloud; if (!C2 || !C2.user || !C2.db) throw new Error('ยังไม่เชื่อม Cloud');
          const buf = await f.arrayBuffer(); const h = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', buf))).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
          const cp = await compressImageToMedia(f, 1000, 0.72, 300000); const uid = C2.user.uid, now = Date.now(); const cu0 = (state.users || []).find(function (x) { return x.id === state.currentUserId; });
          const bt = C2.db.batch(); bt.set(C2.db.collection('slips').doc(h), { uid: uid, ts: now });
          bt.set(C2.db.collection('donations').doc(uid + '_' + now), { uid: uid, amount: a, slip: cp.dataUrl, status: 'pending', ts: now, hash: h, name: String((cu0 && (cu0.displayName || cu0.username)) || '').slice(0, 60) });
          await bt.commit(); window.dispatchEvent(new Event('rwdonsent')); /* v2.603 เริ่มฟังผลตรวจ (เดิมหน้านี้ไม่ได้แจ้ง จึงไม่เคยได้รางวัลหลังอนุมัติ) */ const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top); chord([659, 784, 988, 1319, 1568], .07);
          showToast('ส่งแล้วค่ะ ทีมงานตรวจแล้วจะได้คอยน์ตามยอดบาท พร้อมป้ายผู้สนับสนุนทันที ขอบคุณมาก!', 'success'); b.textContent = '✅ ส่งแล้ว'; loadMine(el);
        } catch (er) { b.disabled = false; b.textContent = '✨ ส่งแจ้งโดเนท'; showToast(/permission|PERMISSION/.test(String(er && (er.code || er.message))) ? 'ส่งไม่ได้: ภาพนี้อาจเคยใช้แจ้งแล้ว หรือยังไม่ได้ล็อกอิน Cloud' : 'ส่งไม่สำเร็จ ลองใหม่อีกครั้งนะคะ', 'warn'); }
      }
    });
    loadMine(el);
  }
  async function loadMine(el) {
    try { const C = window.YukoCloud; if (!C || !C.user || !C.db) return; const sn = await C.db.collection('donations').where('uid', '==', C.user.uid).limit(20).get(); const rows = sn.docs.map(function (x) { return x.data(); }).sort(function (a, b) { return b.ts - a.ts; }); const st = { pending: '⏳ รอตรวจ', approved: '✅ ผ่านแล้ว', rejected: '❌ ไม่ผ่าน' };
      const m = el.querySelector('[data-dn="mine"]'); if (m && rows.length) m.innerHTML = '<b style="color:#fde68a">รายการของฉัน</b><br>' + rows.slice(0, 6).map(function (r) { return '฿' + Number(r.amount || 0).toLocaleString() + ' • ' + (st[r.status] || r.status) + ' • ' + new Date(r.ts).toLocaleDateString('th-TH') + (r.status === 'approved' ? ' • +' + Math.floor(r.amount || 0).toLocaleString() + ' คอยน์' : r.status === 'rejected' && r.note ? '<br><span style="color:#ffd9a8">' + E(r.note) + '</span>' : ''); }).join('<br>'); } catch (e) {}
  }
  function hook() { if (!window.rwDonate || window.rwDonate.open === open) return; if (!window.__rwDonOld) window.__rwDonOld = window.rwDonate.open; window.rwDonate.open = open; }
  hook(); setTimeout(hook, 1500); setTimeout(hook, 5000);
  window.rwDonate2 = { open: open, link: LINK };
})();
