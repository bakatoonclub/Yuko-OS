p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# 1) single main button
i=s.index("        const reactionsHtml = FEED_REACTIONS.map(r => {"); j=s.index("        }).join('');",i)+len("        }).join('');")
new='''        const reactionsHtml = (() => {
          const mine = FEED_REACTIONS.find(r => (Array.isArray(rxMap[r.k]) ? rxMap[r.k] : []).includes(myKey));
          const tot = FEED_REACTIONS.reduce((a, r) => a + (Array.isArray(rxMap[r.k]) ? rxMap[r.k].length : 0), 0);
          const top = FEED_REACTIONS.filter(r => (rxMap[r.k] || []).length).sort((a, b) => rxMap[b.k].length - rxMap[a.k].length).slice(0, 3).map(r => r.e).join('');
          return `<button type="button" data-rxmain="${p.id}" style="-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation" class="px-3.5 py-1.5 rounded-full text-[12px] flex items-center gap-1.5 border transition active:scale-95 ${mine ? 'bg-sky-500/25 border-sky-400/50 text-white font-bold' : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600'}"><span class="text-base leading-none">${mine ? mine.e : '👍'}</span><span>${mine ? mine.label : 'ไลก์'}</span></button>${tot ? `<span class="text-[11px] text-slate-400 ml-1">${top} ${tot}</span>` : ''}<span class="text-[10px] text-slate-500 ml-auto">กดค้างเพื่อเลือกอารมณ์</span>`;
        })();'''
s=s[:i]+new+s[j:]
# 2) handler -> function
rep("""      box.querySelectorAll('[data-rx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [pid, rk] = btn.dataset.rx.split(':');
          const post = state.feedPosts.find(x => x.id === pid);
          if (!post) return;
          if (!post.reactions) post.reactions = {};
          if (!Array.isArray(post.reactions[rk])) post.reactions[rk] = [];
          const idx""","""      const rxApply = (pid, rk) => {
        {
          const post = state.feedPosts.find(x => x.id === pid);
          if (!post) return;
          if (!post.reactions) post.reactions = {};
          if (!Array.isArray(post.reactions[rk])) post.reactions[rk] = [];
          if (!post.reactions[rk].includes(myKey)) FEED_REACTIONS.forEach(r0 => { if (r0.k !== rk && Array.isArray(post.reactions[r0.k])) post.reactions[r0.k] = post.reactions[r0.k].filter(x => x !== myKey); });
          const idx""")
rep("""    updateDmUnreadBadge();
        });
      });
      box.querySelectorAll('[data-friend-act]').forEach(btn => {""","""    updateDmUnreadBadge();
        }
      };
      box.querySelectorAll('[data-rxmain]').forEach(btn => {
        const pid = btn.dataset.rxmain; let tm = null, lp = false, sx = 0, sy = 0;
        const cur = () => { const po = state.feedPosts.find(x => x.id === pid); const o = po && po.reactions || {}; const r = FEED_REACTIONS.find(r0 => (o[r0.k] || []).includes(myKey)); return r ? r.k : ''; };
        const cancel = () => { clearTimeout(tm); tm = null; };
        btn.addEventListener('pointerdown', (e) => { lp = false; sx = e.clientX; sy = e.clientY; cancel(); tm = setTimeout(() => { lp = true; try { navigator.vibrate && navigator.vibrate(15); } catch (x) {} window.rwRx.picker(btn, FEED_REACTIONS, cur(), (rk) => rxApply(pid, rk)); }, 420); });
        btn.addEventListener('pointermove', (e) => { if (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10) cancel(); });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => btn.addEventListener(ev, cancel));
        btn.addEventListener('contextmenu', (e) => e.preventDefault());
        btn.addEventListener('click', (e) => { if (lp) { lp = false; e.preventDefault(); return; } const c = cur(); const rk = c || 'like'; if (!c) window.rwRx.fx(btn, '👍', false); rxApply(pid, rk); });
      });
      box.querySelectorAll('[data-friend-act]').forEach(btn => {""")
# 3) module
mod=r'''    // ===== v2.198 ไลก์ปุ่มเดียว + กดค้างเลือกอารมณ์ พร้อมเวทมนตร์/เสียง =====
    (function () {
      let ac = null;
      function tone(f, t0, d, v, type) { try { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = ac || new AC(); if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine'; o.frequency.value = f; const t = ac.currentTime + t0; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + 0.05); } catch (e) {} }
      const snd = {
        pop: () => { tone(660, 0, 0.12, 0.1); tone(990, 0.07, 0.16, 0.09); },
        open: () => { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.055, 0.28, 0.09, 'triangle')); tone(2093, 0.3, 0.4, 0.04); },
        pick: () => { [784, 1047, 1568].forEach((f, i) => tone(f, i * 0.05, 0.3, 0.1, 'triangle')); }
      };
      if (!document.getElementById('rwRxCss')) { const st = document.createElement('style'); st.id = 'rwRxCss'; st.textContent = '@keyframes rwRxIn{0%{opacity:0;transform:translateY(14px) scale(.4)}70%{transform:translateY(-4px) scale(1.18)}100%{opacity:1;transform:none}}@keyframes rwRxSp{0%{opacity:1;transform:translate(0,0) scale(1) rotate(0)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.2) rotate(240deg)}}@keyframes rwRxFloat{0%{opacity:0;transform:translateY(0) scale(.4)}20%{opacity:1}100%{opacity:0;transform:translateY(-90px) scale(1.7)}}@keyframes rwRxGlow{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(2.4)}}.rwRxP{position:fixed;z-index:9700;display:flex;gap:2px;padding:6px 8px;border-radius:999px;background:rgba(28,29,34,.92);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.14);box-shadow:0 10px 40px rgba(88,101,242,.45),0 0 0 1px rgba(168,85,247,.25)}.rwRxP button{font-size:28px;width:42px;height:42px;border-radius:50%;line-height:1;opacity:0;animation:rwRxIn .45s cubic-bezier(.2,1.4,.4,1) forwards;transition:transform .15s}.rwRxP button:active,.rwRxP button.hv{transform:scale(1.45) translateY(-8px)}.rwRxP button.on{background:rgba(56,189,248,.25)}'; document.head.appendChild(st); }
      function fx(el, emo, big) {
        try {
          const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; const lite = document.documentElement.classList.contains('rw-lite');
          const g = document.createElement('div'); g.style.cssText = 'position:fixed;left:' + (cx - 40) + 'px;top:' + (cy - 40) + 'px;width:80px;height:80px;border-radius:50%;pointer-events:none;z-index:9710;background:radial-gradient(circle,rgba(168,85,247,.55),rgba(56,189,248,.3) 50%,transparent 70%);animation:rwRxGlow .7s ease-out forwards'; document.body.appendChild(g); setTimeout(() => g.remove(), 750);
          const n = lite ? 6 : (big ? 22 : 12), cols = ['#fde68a', '#f9a8d4', '#a5b4fc', '#7dd3fc', '#fff'];
          for (let i = 0; i < n; i++) { const d = document.createElement('div'); const a = Math.random() * 6.283, dist = 40 + Math.random() * (big ? 90 : 60); d.textContent = Math.random() < .5 ? '✦' : '✧'; d.style.cssText = 'position:fixed;left:' + cx + 'px;top:' + cy + 'px;pointer-events:none;z-index:9710;font-size:' + (10 + Math.random() * 14) + 'px;color:' + cols[i % cols.length] + ';text-shadow:0 0 8px currentColor;--dx:' + Math.cos(a) * dist + 'px;--dy:' + Math.sin(a) * dist + 'px;animation:rwRxSp ' + (.6 + Math.random() * .5) + 's ease-out forwards'; document.body.appendChild(d); setTimeout(() => d.remove(), 1200); }
          const f = document.createElement('div'); f.textContent = emo; f.style.cssText = 'position:fixed;left:' + (cx - 16) + 'px;top:' + (cy - 20) + 'px;font-size:32px;pointer-events:none;z-index:9711;animation:rwRxFloat .95s ease-out forwards'; document.body.appendChild(f); setTimeout(() => f.remove(), 1000);
          (big ? snd.pick : snd.pop)(); try { navigator.vibrate && navigator.vibrate(big ? [10, 30, 10] : 8); } catch (e) {}
        } catch (e) {}
      }
      function picker(btn, list, cur, onPick) {
        document.querySelectorAll('.rwRxP,.rwRxBg').forEach(x => x.remove());
        const bg = document.createElement('div'); bg.className = 'rwRxBg'; bg.style.cssText = 'position:fixed;inset:0;z-index:9690;background:rgba(0,0,0,.25)'; document.body.appendChild(bg);
        const bar = document.createElement('div'); bar.className = 'rwRxP'; bar.innerHTML = list.map((r, i) => '<button type="button" data-k="' + r.k + '" title="' + r.label + '" class="' + (r.k === cur ? 'on' : '') + '" style="animation-delay:' + (i * 45) + 'ms">' + r.e + '</button>').join('');
        document.body.appendChild(bar);
        const r = btn.getBoundingClientRect(), w = bar.offsetWidth; bar.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px'; bar.style.top = Math.max(8, r.top - 62) + 'px';
        fx(btn, '✨', true); snd.open();
        const close = () => { bar.remove(); bg.remove(); };
        const pick = (b) => { if (!b) return; const k = b.dataset.k; const emo = (list.find(x => x.k === k) || {}).e || '👍'; close(); fx(b, emo, true); onPick(k); };
        bar.addEventListener('click', (e) => pick(e.target.closest('button')));
        // ปล่อยนิ้วบนอีโมจิ = เลือก (ลากไปเลือกได้)
        const under = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); return el && el.closest && el.closest('.rwRxP button'); };
        let hv = null; const mv = (e) => { const b = under(e); if (b !== hv) { hv && hv.classList.remove('hv'); hv = b; hv && hv.classList.add('hv'); } };
        const up = (e) => { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); const b = under(e); if (b) pick(b); };
        document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
        bg.addEventListener('pointerdown', (e) => { e.preventDefault(); close(); }); 
      }
      window.rwRx = { fx, picker, snd };
    })();

'''
k=s.index("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
s=s[:k]+mod+s[k:]
rep("const APP_VERSION = '2.197.0';","const APP_VERSION = '2.198.0';")
rep("      { v: '2.197.0',","      { v: '2.198.0', date: '2026-12-20', how: ['แตะ 1 ครั้งที่ปุ่ม ไลก์ ใต้โพสต์ = กดไลก์ แตะซ้ำ = ยกเลิก', 'กดค้างที่ปุ่มไลก์ = มีอีโมจิเด้งขึ้นมาให้เลือก (ปล่อยนิ้วบนอีโมจิเพื่อเลือกได้เลย)'], pub: ['ปุ่มรีแอคชันรวมเหลือปุ่มเดียวให้เรียบง่าย', 'กดค้างเลือกอารมณ์ได้ พร้อมเอฟเฟกต์ประกายเวทมนตร์และเสียงแบบน่ารัก'], items: ['rwRx module: fx/picker/snd; data-rxmain + rxApply (1 คน 1 รีแอค)'] },\n      { v: '2.197.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.197.0**","**v2.198.0**",1).rstrip('\n')+"\n- v2.198: ปุ่มไลก์ปุ่มเดียว แตะ=ไลก์ กดค้าง=เลือกอารมณ์ + เวทมนตร์/เสียง (rwRx)\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
