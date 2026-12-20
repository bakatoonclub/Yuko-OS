p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# feed: replace per-button gesture code
i=s.index("      box.querySelectorAll('[data-rxmain]').forEach(btn => {"); j=s.index("      box.querySelectorAll('[data-friend-act]')",i)
s=s[:i]+"""      box.querySelectorAll('[data-rxmain]').forEach(btn => {
        const pid = btn.dataset.rxmain;
        const cur = () => { const po = state.feedPosts.find(x => x.id === pid); const o = po && po.reactions || {}; const r = FEED_REACTIONS.find(r0 => (o[r0.k] || []).includes(myKey)); return r ? r.k : ''; };
        btn.addEventListener('pointerdown', (e) => window.rwRx.down(e, btn, { id: 'f' + pid, list: FEED_REACTIONS, cur, apply: (rk) => rxApply(pid, rk), anchor: () => document.querySelector('[data-rxmain="' + pid + '"]') }));
        btn.addEventListener('contextmenu', (e) => e.preventDefault());
        btn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rxApply(pid, cur() || 'like'); } });
      });
"""+s[j:]
rep("""style="-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:manipulation" class="px-3.5""","""style="-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:none" class="px-3.5""")
rep("""<span class="text-[10px] text-slate-500 ml-auto">กดค้างเลือกอารมณ์</span>`;""","""<span class="text-[10px] text-slate-500 ml-auto">แตะ 2 ครั้ง/กดค้าง = เลือกอารมณ์</span>`;""")
# core gesture in rwRx
rep("      window.rwRx = { fx, picker, snd };","""      // ท่าทาง: แตะ 1 = ไลก์/ยกเลิก • แตะ 2 ครั้งติด หรือ กดค้าง = เปิดตัวเลือกอารมณ์
      let lastTap = { id: '', t: 0 };
      function down(e, btn, ctx) {
        let lp = false, moved = false; const sx = e.clientX, sy = e.clientY;
        const open = () => { const a = (ctx.anchor && ctx.anchor()) || btn; picker(a, ctx.list, ctx.cur(), ctx.apply); };
        const tm = setTimeout(() => { lp = true; lastTap = { id: '', t: 0 }; try { navigator.vibrate && navigator.vibrate(15); } catch (x) {} open(); }, 420);
        const mv = (ev) => { if (Math.abs(ev.clientX - sx) > 12 || Math.abs(ev.clientY - sy) > 12) { moved = true; clearTimeout(tm); } };
        const end = (ev) => {
          clearTimeout(tm); btn.removeEventListener('pointermove', mv); btn.removeEventListener('pointerup', end); btn.removeEventListener('pointercancel', end);
          if (ev.type === 'pointercancel' || lp || moved) return;
          const now = Date.now();
          if (lastTap.id === ctx.id && now - lastTap.t < 380) { lastTap = { id: '', t: 0 }; open(); return; }
          lastTap = { id: ctx.id, t: now };
          const c = ctx.cur(); if (!c) fx(btn, '👍', false); ctx.apply(c || 'like');
        };
        btn.addEventListener('pointermove', mv); btn.addEventListener('pointerup', end); btn.addEventListener('pointercancel', end);
      }
      window.rwRx = { fx, picker, snd, down };""")
# picker: touch-action none on bar
rep(".rwRxP button{font-size:28px;",".rwRxP{touch-action:none}.rwRxP button{font-size:28px;")
# member profile
rep("      const btns = FEED_REACTIONS.map(r => { const a = Array.isArray(rx[r.k]) ? rx[r.k] : []; const on = a.includes(my); return `<button type=\"button\" data-mprx=\"${p.id}:${r.k}\"","      const mineR = FEED_REACTIONS.find(r => (Array.isArray(rx[r.k]) ? rx[r.k] : []).includes(my));\n      const btns = `<button type=\"button\" data-mprxmain=\"${p.id}\" style=\"-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:none\" class=\"px-3 py-1 rounded-full text-[12px] flex items-center gap-1 border ${mineR ? 'bg-sky-500/25 border-sky-400/50 text-white font-bold' : 'bg-slate-900/70 border-slate-800 text-slate-300'}\"><span class=\"text-base leading-none\">${mineR ? mineR.e : '👍'}</span><span>${mineR ? mineR.label : 'ไลก์'}</span></button>`;\n      const _old = FEED_REACTIONS.map(r => { const a = Array.isArray(rx[r.k]) ? rx[r.k] : []; const on = a.includes(my); return `<button type=\"button\" data-mprx=\"${p.id}:${r.k}\"")
rep("      box.addEventListener('click', async (e) => {\n        const cu = (state.users || []).find(x => x.id === state.currentUserId);\n        if (!cu) { showToast('กรุณาเข้าสู่ระบบก่อนค่ะ', 'warn'); return; }\n        const wr =","""      box.addEventListener('pointerdown', (e) => {
        const b = e.target.closest('[data-mprxmain]'); if (!b) return; const cu = (state.users || []).find(x => x.id === state.currentUserId);
        if (!cu) { showToast('กรุณาเข้าสู่ระบบก่อนค่ะ', 'warn'); return; }
        const pid = b.dataset.mprxmain;
        const cur = () => { const po = (state.feedPosts || []).find(x => x.id === pid); const o = po && po.reactions || {}; const r = FEED_REACTIONS.find(r0 => (o[r0.k] || []).includes(cu.id)); return r ? r.k : ''; };
        const apply = (rk) => { const po = (state.feedPosts || []).find(x => x.id === pid); if (!po) return; po.reactions = po.reactions || {}; if (!(po.reactions[rk] || []).includes(cu.id)) FEED_REACTIONS.forEach(r0 => { if (r0.k !== rk && Array.isArray(po.reactions[r0.k])) po.reactions[r0.k] = po.reactions[r0.k].filter(x => x !== cu.id); }); const t = document.createElement('button'); t.dataset.mprx = pid + ':' + rk; t.style.display = 'none'; box.appendChild(t); t.click(); t.remove(); };
        window.rwRx.down(e, b, { id: 'm' + pid, list: FEED_REACTIONS, cur, apply, anchor: () => box.querySelector('[data-mprxmain="' + pid + '"]') });
      });
      box.addEventListener('contextmenu', (e) => { if (e.target.closest('[data-mprxmain]')) e.preventDefault(); });
      box.addEventListener('click', async (e) => {
        const cu = (state.users || []).find(x => x.id === state.currentUserId);
        if (!cu) { showToast('กรุณาเข้าสู่ระบบก่อนค่ะ', 'warn'); return; }
        const wr =""")
rep("const APP_VERSION = '2.200.1';","const APP_VERSION = '2.201.0';")
rep("      { v: '2.200.1',","      { v: '2.201.0', date: '2026-12-20', how: ['ปุ่มไลก์: แตะ 1 ครั้ง = ไลก์ • แตะ 2 ครั้งติดกัน หรือ กดค้าง = เปิดตัวเลือกอารมณ์ แล้วแตะอีโมจิที่ต้องการ (หรือลากนิ้วไปปล่อยบนอีโมจิ)', 'หน้าโปรไฟล์สมาชิกใช้ปุ่มไลก์แบบเดียวกัน'], pub: ['แก้เลื่อนนิ้วเลือกอีโมจิไม่ได้บนมือถือ (เบราว์เซอร์แย่งท่าเลื่อนหน้าจอ) และเพิ่มแตะ 2 ครั้งเพื่อเลือกอารมณ์'], items: ['rwRx.down gesture core; touch-action:none; mpActions single like btn'] },\n      { v: '2.200.1',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.200.1**","**v2.201.0**",1).rstrip('\n')+"\n- v2.201: ไลก์ แตะ2ครั้ง/กดค้าง=เลือกอารมณ์ แก้ลากเลือกไม่ได้ (touch-action:none) + โปรไฟล์สมาชิกใช้ปุ่มเดียว\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
d=open('docs/LESSONS.md',encoding='utf-8').read().rstrip('\n')+"\n- ลากนิ้วเลือกบนมือถือ: ถ้าปุ่มไม่ตั้ง `touch-action:none` เบราว์เซอร์จะยึดท่าเลื่อนหน้าจอแล้วยิง pointercancel ทำให้ลากไม่ได้ — ต้องตั้งและมีทางเลือกสำรอง (แตะ 2 ครั้ง)\n"
open('docs/LESSONS.md','w',encoding='utf-8').write(d)
