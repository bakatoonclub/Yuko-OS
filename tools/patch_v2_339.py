import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.338.0';","const APP_VERSION = '2.339.0';")
rep("{ v: '2.338.0'", "{ v: '2.339.0', date: '2026-12-21', pub: ['💬 กล่องแชตส่วนตัวสวยขึ้น: เปิด/ปิดมีแอนิเมชันพร้อมเสียงเอฟเฟกต์ (เสียงเปิดกับเสียงปิดไม่เหมือนกัน) มีออร่าเรืองแสงอ่อนๆ ให้เด่นจากพื้นหลัง', '😍 กดค้างที่ข้อความ → เลือกอีโมจิรีแอคชันได้เยอะขึ้น (ตารางอีโมจิ ไม่ต้องพิมพ์เอง) มีเสียงตอนเปิดเมนู/รีแอค/ส่ง', '🟢🟡🔴 สถานะเพื่อนบนหัวแชตเป็นของจริง: เขียว = ออนไลน์ • เหลือง = เพิ่งออกจากแอปไม่นาน (ยังไม่หายไปไหนไกล) • แดง = ออฟไลน์ แสดง “ใช้งานล่าสุด …” และนับเวลาเดินต่อไปเรื่อยๆ'], dev: ['dmStatusDraw(): ใช้ u.lastSeen (users.ls) — <4นาที เขียว, 4–30นาที เหลือง, เกินนั้น แดง; setInterval 20s + rwSeenPull([peer]) ตอนเปิด; id #dmPeerStatus', 'rwSnd(kind) WebAudio: open/close/pop/react/send; capture listener บน #btnCloseDmModal เล่นอนิเมชันปิด 260ms ก่อนเรียก handler เดิม', 'CSS #privateChatModal>.glass-accent: rwDmIn/rwDmOut + aura box-shadow พัลส์ช้า (ปิดเมื่อ reduced-motion/low-spec)', 'rwDmSheet: ปุ่ม ＋ เปลี่ยนเป็นตารางอีโมจิ 48 ตัว แทน window.prompt'], items: [] },\n      { v: '2.338.0'")
rep('<div class="text-[10px] text-emerald-300">● ออนไลน์</div>','<div id="dmPeerStatus" class="text-[10px] text-slate-400">…</div>')
# open: draw status
rep("      document.getElementById('privateChatModal')?.classList.remove('hidden');\n      renderPrivateChat();\n    }",
"      document.getElementById('privateChatModal')?.classList.remove('hidden');\n      renderPrivateChat(); try { dmStatusStart(peer); } catch (e) {}\n    }")
# emoji grid
rep("if (em === '+') { em = (window.prompt('พิมพ์อีโมจิที่ต้องการ', '😍') || '').trim().slice(0, 4); if (!em) return; } d.remove(); rwDmReact(i, em); return; }",
"if (em === '+') { const EM = '😍 🥰 😘 😎 🤩 😭 😅 🤣 😆 😉 🥹 😴 🤔 🙄 😡 🤯 😱 🥳 🤗 😇 👏 🙏 💪 👌 ✌️ 🤝 👀 💀 🫶 💖 💔 💯 ✨ 🎉 🌈 🍀 🌸 🐱 🐶 🍕 🍜 ☕ 🎂 🚀 ⭐ 🌙 💤'.split(' '); const bx = d.firstElementChild; bx.innerHTML = '<div class=\"rw-em\" style=\"flex-wrap:wrap;max-width:300px;justify-content:center\">' + EM.map(x => '<button type=\"button\" data-e=\"' + x + '\">' + x + '</button>').join('') + '</div>'; try { rwSnd('pop'); } catch (x) {} return; } d.remove(); try { rwSnd('react'); } catch (x) {} rwDmReact(i, em); return; }")
rep("      document.body.appendChild(d);\n      d.addEventListener('click', (e) => {\n        const b = e.target.closest('button'); if (!b) { if (e.target === d) d.remove(); return; }",
    "      document.body.appendChild(d); try { rwSnd('pop'); } catch (x) {}\n      d.addEventListener('click', (e) => {\n        const b = e.target.closest('button'); if (!b) { if (e.target === d) d.remove(); return; }")
# helpers inserted before rwDmSheet
rep("    function rwDmSheet(i) {",
r"""    /* v2.339 เสียงเอฟเฟกต์แชต (สไตล์เดียวกัน คนละเสียง) + สถานะออนไลน์เขียว/เหลือง/แดง */
    let rwSndAc = null;
    function rwSnd(kind) {
      try {
        if (window.__rwMute) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; rwSndAc = rwSndAc || new AC(); if (rwSndAc.state === 'suspended') rwSndAc.resume(); const t = rwSndAc.currentTime;
        const P = { open: [[523, 0], [784, .07], [1047, .14]], close: [[880, 0], [587, .08], [392, .16]], pop: [[880, 0], [1175, .05]], react: [[660, 0], [990, .06], [1320, .12], [1760, .18]], send: [[698, 0], [1047, .06]] }[kind] || [[600, 0]];
        P.forEach(function (n) { const o = rwSndAc.createOscillator(), g = rwSndAc.createGain(); o.type = kind === 'close' ? 'sine' : 'triangle'; o.frequency.value = n[0]; g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(0.06, t + n[1] + .02); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + .24); o.connect(g); g.connect(rwSndAc.destination); o.start(t + n[1]); o.stop(t + n[1] + .26); });
      } catch (e) {}
    }
    let dmStT = 0;
    function dmStatusDraw() {
      const el = document.getElementById('dmPeerStatus'); const m = document.getElementById('privateChatModal'); if (!el || !m || m.classList.contains('hidden')) { clearInterval(dmStT); dmStT = 0; return; }
      const peer = (state.users || []).find(x => x.id === activeDmPeerId); if (!peer) return;
      const ls = Number(peer.lastSeen || 0); let col = '#f87171', txt = 'ออฟไลน์', cls = 'text-rose-300';
      if (peer.hideSeen) { col = '#94a3b8'; txt = 'ซ่อนสถานะ'; cls = 'text-slate-400'; }
      else if (ls > 0) {
        const ms = Date.now() - ls, mi = Math.floor(ms / 60000);
        if (ms < PRESENCE_FRESH_MS) { col = '#34d399'; txt = 'ออนไลน์'; cls = 'text-emerald-300'; }
        else if (ms < 30 * 60000) { col = '#fbbf24'; txt = 'เพิ่งออกจากแอป • ' + mi + ' นาทีที่แล้ว'; cls = 'text-amber-300'; }
        else { const h = Math.floor(mi / 60); txt = 'ใช้งานล่าสุด ' + (mi < 60 ? mi + ' นาทีที่แล้ว' : h < 24 ? h + ' ชั่วโมงที่แล้ว' : Math.floor(h / 24) + ' วันที่แล้ว'); }
      }
      el.className = 'text-[10px] ' + cls; el.innerHTML = '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;vertical-align:middle;background:' + col + ';box-shadow:0 0 7px ' + col + '"></span>' + txt;
    }
    function dmStatusStart(peer) { dmStatusDraw(); clearInterval(dmStT); dmStT = setInterval(dmStatusDraw, 20000); try { if (typeof rwSeenPull === 'function') rwSeenPull([peer]).then(dmStatusDraw).catch(function () {}); } catch (e) {} }
    (function () {
      if (document.getElementById('rwDmFx')) return; const c = document.createElement('style'); c.id = 'rwDmFx';
      c.textContent = '#privateChatModal:not(.hidden)>.glass-accent{animation:rwDmIn .42s cubic-bezier(.2,1.25,.3,1) both,rwDmAura 4.5s ease-in-out .5s infinite}#privateChatModal.rwOut>.glass-accent{animation:rwDmOut .26s ease-in both}'
        + '@keyframes rwDmIn{from{opacity:0;transform:translateY(40px) scale(.85);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}@keyframes rwDmOut{to{opacity:0;transform:translateY(30px) scale(.88);filter:blur(5px)}}'
        + '@keyframes rwDmAura{0%,100%{box-shadow:0 0 0 1px rgba(125,211,252,.25),0 0 22px rgba(56,189,248,.28),0 0 60px rgba(139,92,246,.18),0 25px 50px rgba(0,0,0,.5)}50%{box-shadow:0 0 0 1px rgba(196,181,253,.35),0 0 30px rgba(168,85,247,.34),0 0 76px rgba(56,189,248,.22),0 25px 50px rgba(0,0,0,.5)}}'
        + 'html.yuko-low-spec #privateChatModal>.glass-accent{animation:none!important}@media(prefers-reduced-motion:reduce){#privateChatModal>.glass-accent{animation:none!important}}';
      document.head.appendChild(c);
      const mo = document.getElementById('privateChatModal'); if (mo) new MutationObserver(function () { if (!mo.classList.contains('hidden') && !mo.__o) { mo.__o = 1; rwSnd('open'); } if (mo.classList.contains('hidden')) mo.__o = 0; }).observe(mo, { attributes: true, attributeFilter: ['class'] });
      const cb = document.getElementById('btnCloseDmModal'); if (cb) cb.addEventListener('click', function (e) { if (cb.__go) { cb.__go = 0; return; } e.stopImmediatePropagation(); e.preventDefault(); const m2 = document.getElementById('privateChatModal'); if (!m2 || m2.classList.contains('rwOut')) return; rwSnd('close'); m2.classList.add('rwOut'); setTimeout(function () { m2.classList.remove('rwOut'); cb.__go = 1; cb.click(); }, 270); }, true);
      const sb = document.getElementById('btnSendDm'); if (sb) sb.addEventListener('click', function () { const i = document.getElementById('dmChatInput'); if (i && i.value.trim()) rwSnd('send'); }, true);
    })();
    function rwDmSheet(i) {""")
open(path,'w',encoding='utf-8').write(s)
