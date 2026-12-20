"""v2.121.0 — ไลก์/คอมเมนต์/รายงานโพสต์ในกลุ่มและเพจ"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.120.0';", "const APP_VERSION = '2.121.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.121.0', date: '2026-12-20', pub: ['โพสต์ในกลุ่มและเพจกดถูกใจ คอมเมนต์ และรายงานได้แล้ว'], items: ['โพสต์ในกลุ่ม/เพจ: ปุ่ม ❤️ ถูกใจ (likes/{uid}), 💬 คอมเมนต์ (comments, ลบของตัวเอง/แอดมินลบได้) และ 🚩 รายงาน (เข้ากล่อง Admin) • ต้องวาง Firestore Rules ชุดใหม่'] },\n")
ENG = r"""    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====
    (function () {
      const C = window.YukoCloud; const open = {}; const cache = {};
      const uid = () => (C && C.ready && C.user) ? C.user.uid : '';
      const pref = (k, par, id) => C.db.collection(k === 'g' ? 'groups' : 'pages').doc(par).collection('posts').doc(id);
      const btn = 'px-2 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white text-[11px]';
      function bar(k, par, p, canDel) {
        const a = `data-ek="${k}" data-ep="${escapeHtml(par)}" data-eid="${escapeHtml(p.id)}" data-eu="${escapeHtml(p.authorUid || '')}"`;
        return `<div class="flex items-center gap-1.5 mt-2" data-ebar="${escapeHtml(p.id)}"><button type="button" data-eng="like" ${a} class="${btn}">🤍 <span data-ecnt>0</span></button><button type="button" data-eng="cmt" ${a} class="${btn}">💬 <span data-ecc></span>คอมเมนต์</button>${(p.authorUid && p.authorUid !== uid()) ? `<button type="button" data-eng="rep" ${a} class="${btn} hover:text-amber-300">🚩</button>` : ''}</div><div data-ebox="${escapeHtml(p.id)}" class="hidden mt-2 space-y-1.5"></div>`;
      }
      async function hydrate(root) {
        if (!uid() || !root) return;
        const bars = [...root.querySelectorAll('[data-ebar]')].slice(0, 20);
        for (const b of bars) {
          const l = b.querySelector('[data-eng="like"]'); if (!l) continue; const key = l.dataset.ek + l.dataset.ep + l.dataset.eid;
          let c = cache[key]; if (!c || Date.now() - c.t > 30000) {
            try { const sn = await pref(l.dataset.ek, l.dataset.ep, l.dataset.eid).collection('likes').limit(200).get(); c = cache[key] = { t: Date.now(), n: sn.size, me: sn.docs.some(d => d.id === uid()) }; } catch (e) { continue; }
          }
          paint(l, c);
        }
      }
      function paint(l, c) { l.firstChild.textContent = c.me ? '❤️ ' : '🤍 '; l.querySelector('[data-ecnt]').textContent = c.n; l.classList.toggle('text-rose-300', !!c.me); }
      function cmtHtml(d, ctx) {
        const c = d.data(); const mine = c.authorUid === uid();
        return `<div class="rounded-xl bg-slate-950/60 px-2.5 py-1.5 text-[12px]"><b class="text-white">${escapeHtml(c.authorName || 'สมาชิก')}</b> <span class="text-slate-200 whitespace-pre-wrap">${escapeHtml(c.text || '')}</span>${(mine || ctx.admin) ? `<button type="button" data-eng="cdel" data-cid="${d.id}" class="ml-2 text-rose-300 text-[10px]">ลบ</button>` : ''}${!mine ? `<button type="button" data-eng="crep" data-cid="${d.id}" data-eu="${escapeHtml(c.authorUid || '')}" class="ml-2 text-slate-500 text-[10px]">🚩</button>` : ''}</div>`;
      }
      function toggleCmt(b) {
        const id = b.dataset.eid; const box = b.closest('[data-ebar]').nextElementSibling; const key = b.dataset.ek + b.dataset.ep + id;
        if (open[key]) { open[key](); delete open[key]; box.classList.add('hidden'); return; }
        box.classList.remove('hidden'); box.innerHTML = '<div data-elist class="space-y-1.5"></div><div class="flex gap-1.5"><input data-ein maxlength="500" placeholder="เขียนคอมเมนต์..." class="flex-1 rounded-xl bg-slate-950/70 border border-slate-700 px-3 py-1.5 text-white text-xs outline-none"><button type="button" data-eng="csend" class="px-3 rounded-xl bg-violet-500 text-white text-xs font-bold">ส่ง</button></div>';
        const list = box.querySelector('[data-elist]'); const ref = pref(b.dataset.ek, b.dataset.ep, id);
        const ctx = { admin: !!(window.yukoEngageAdmin && window.yukoEngageAdmin(b.dataset.ek, b.dataset.ep)) };
        const un = ref.collection('comments').orderBy('ts', 'asc').limit(50).onSnapshot(sn => { list.innerHTML = sn.docs.map(d => cmtHtml(d, ctx)).join('') || '<div class="text-[11px] text-slate-500">ยังไม่มีคอมเมนต์</div>'; const n = b.querySelector('[data-ecc]'); if (n) n.textContent = sn.size ? sn.size + ' ' : ''; }, () => {});
        open[key] = un;
      }
      document.addEventListener('click', async (e) => {
        const t = e.target; if (!t.closest) return; const b = t.closest('[data-eng]'); if (!b) return; e.preventDefault(); e.stopPropagation();
        if (!uid()) { showToast('ต้องเข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn'); return; }
        const act = b.dataset.eng; const bar0 = b.closest('[data-ebox]'); const anchor = bar0 ? bar0.previousElementSibling.querySelector('[data-eng="cmt"]') : b;
        try {
          if (act === 'like') { const key = b.dataset.ek + b.dataset.ep + b.dataset.eid; const c = cache[key] || { n: 0, me: false, t: Date.now() }; const r = pref(b.dataset.ek, b.dataset.ep, b.dataset.eid).collection('likes').doc(uid());
            if (c.me) { await r.delete(); c.me = false; c.n = Math.max(0, c.n - 1); } else { await r.set({ at: Date.now() }); c.me = true; c.n++; } c.t = Date.now(); cache[key] = c; paint(b, c); }
          else if (act === 'cmt') toggleCmt(b);
          else if (act === 'rep') { window.openReport && window.openReport({ type: 'gpost', id: (b.dataset.ek === 'g' ? 'groups/' : 'pages/') + b.dataset.ep + '/posts/' + b.dataset.eid, uid: b.dataset.eu, label: 'โพสต์ใน' + (b.dataset.ek === 'g' ? 'กลุ่ม' : 'เพจ') }); }
          else if (act === 'csend') { const inp = bar0.querySelector('[data-ein]'); const tx = (inp.value || '').trim(); if (!tx) return; const a = anchor.dataset; const me = (state.users || []).find(x => x.id === state.currentUserId) || {};
            await pref(a.ek, a.ep, a.eid).collection('comments').add({ authorUid: uid(), authorName: me.displayName || me.username || '', ts: Date.now(), text: tx.slice(0, 500) }); inp.value = ''; }
          else if (act === 'cdel') { if (!await yukoConfirm('ลบคอมเมนต์นี้?', 'ลบ', true)) return; const a = anchor.dataset; await pref(a.ek, a.ep, a.eid).collection('comments').doc(b.dataset.cid).delete(); }
          else if (act === 'crep') { const a = anchor.dataset; window.openReport && window.openReport({ type: 'gcomment', id: (a.ek === 'g' ? 'groups/' : 'pages/') + a.ep + '/posts/' + a.eid + '/comments/' + b.dataset.cid, uid: b.dataset.eu, label: 'คอมเมนต์' }); }
        } catch (er) { showToast('ทำรายการไม่สำเร็จ: ' + ((er && er.code) || 'ผิดพลาด'), 'warn'); }
      }, true);
      window.yukoEngage = { bar, hydrate };
    })();

    // ===== v2.102.0 เพจ =====
"""
rep("    // ===== v2.102.0 เพจ =====\n", ENG)
# group posts: add bar + hydrate
rep("""${p.msrc ? `<img src="${escapeHtml(safeSrc(p.msrc))}" data-lb-group="grp" class="rounded-xl mt-2 max-h-96 object-contain">` : ''}</div>`).join('') ||""",
    """${p.msrc ? `<img src="${escapeHtml(safeSrc(p.msrc))}" data-lb-group="grp" class="rounded-xl mt-2 max-h-96 object-contain">` : ''}${window.yukoEngage ? window.yukoEngage.bar('g', g.id, p) : ''}</div>`).join('') ||""")
rep("""${p.msrc ? `<img src="${escapeHtml(safeSrc(p.msrc))}" data-lb-group="pgp" class="rounded-xl mt-2 max-h-96 object-contain">` : ''}</div>`).join('') || '<div class="text-center text-slate-500 text-sm py-6">ยังไม่มีโพสต์</div>';""",
    """${p.msrc ? `<img src="${escapeHtml(safeSrc(p.msrc))}" data-lb-group="pgp" class="rounded-xl mt-2 max-h-96 object-contain">` : ''}${window.yukoEngage ? window.yukoEngage.bar('p', g.id, p) : ''}</div>`).join('') || '<div class="text-center text-slate-500 text-sm py-6">ยังไม่มีโพสต์</div>';
        if (window.yukoEngage) window.yukoEngage.hydrate(box);""")
rep("""(G.cur.memberUids || []).includes(uid) ? '<div class="text-center text-slate-500 text-sm py-6">ยังไม่มีโพสต์ — เป็นคนแรกเลย!</div>' : '');""",
    """(G.cur.memberUids || []).includes(uid) ? '<div class="text-center text-slate-500 text-sm py-6">ยังไม่มีโพสต์ — เป็นคนแรกเลย!</div>' : '');
        if (window.yukoEngage) window.yukoEngage.hydrate(box);""")
# admin check for comment delete
rep("      window.yukoEngage = { bar, hydrate };", "      window.yukoEngage = { bar, hydrate };\n      window.yukoEngageAdmin = (k, par) => { try { const x = (window.__engAdm || {})[k + par]; return !!x; } catch (e) { return false; } };")
# set admin flags when drawing
rep("const box = $('grPosts'); if (!box) return; const g = G.cur; const uid = myUid(); const isAdm = (g.adminUids || []).includes(uid);",
    "const box = $('grPosts'); if (!box) return; const g = G.cur; const uid = myUid(); const isAdm = (g.adminUids || []).includes(uid); (window.__engAdm = window.__engAdm || {})['g' + g.id] = isAdm;")
rep("const box = $('pgPosts'); if (!box) return; const g = P.cur; const isAdm = (g.adminUids || []).includes(myUid());",
    "const box = $('pgPosts'); if (!box) return; const g = P.cur; const isAdm = (g.adminUids || []).includes(myUid()); (window.__engAdm = window.__engAdm || {})['p' + g.id] = isAdm;")
open(path, 'w', encoding='utf-8').write(s)
