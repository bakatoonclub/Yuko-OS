import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.178.0';","const APP_VERSION = '2.179.0';")

# --- helpers + inbox send/receive inside engage IIFE
rep("      const btn = 'px-2 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white text-[11px]';","""      const btn = 'px-2 py-1 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white text-[11px]';
      const RX = { like: '👍', love: '❤️', haha: '😂', wow: '😮', sad: '😢', angry: '😡' };
      // v2.179 กล่องแจ้งเตือนข้ามเครื่อง (inbox/{uid}/items): ผู้โต้ตอบเขียนลงกล่องของเจ้าของ แล้วเครื่องเจ้าของรับ → เด้งแจ้งเตือนในแอป
      async function sendInbox(toUid, t, text) {
        try {
          if (!toUid || toUid === uid() || !(C && C.ready && C.db && C.user)) return;
          const me0 = (state.users || []).find(x => x.id === state.currentUserId) || {};
          await C.db.collection('inbox').doc(toUid).collection('items').add({ from: uid(), fn: String(me0.displayName || me0.username || 'สมาชิก').slice(0, 80), t, text: String(text || '').slice(0, 140), ts: Date.now() });
        } catch (e) {}
      }
      window.yukoInboxSend = sendInbox;
      let inboxUid = '', inboxUn = null;
      const INBOX_T = { like: ['ถูกใจโพสต์ของคุณ', 'like'], comment: ['คอมเมนต์โพสต์ของคุณ', 'comment'], reply: ['ตอบกลับคอมเมนต์ของคุณ', 'comment'], react: ['แสดงความรู้สึกต่อคอมเมนต์ของคุณ', 'like'], mention: ['กล่าวถึงคุณในคอมเมนต์', 'tag'] };
      function startInbox() {
        const u = uid(); if (!u || inboxUid === u) return;
        if (inboxUn) { try { inboxUn(); } catch (e) {} }
        inboxUid = u; const t0 = Date.now() - 7 * 86400000;
        try {
          inboxUn = C.db.collection('inbox').doc(u).collection('items').orderBy('ts', 'asc').limit(40).onSnapshot(sn => {
            sn.docChanges().forEach(ch => {
              if (ch.type !== 'added') return; const x = ch.doc.data() || {};
              try {
                const meL = (state.users || []).find(y => y.id === state.currentUserId); const fu = (state.users || []).find(y => y.cloudUid === x.from); const m = INBOX_T[x.t];
                if (m && meL && Number(x.ts || 0) > t0 && typeof pushSystemNotification === 'function') {
                  const em = x.t === 'react' ? (RX[String(x.text || '').slice(0, 5)] || '') : '';
                  pushSystemNotification({ type: m[1], reaction: x.t === 'like' ? 'like' : undefined, toUserId: meL.id, fromId: fu ? fu.id : '', fromName: x.fn || 'สมาชิก', fromAvatar: (fu && fu.avatar) || '', title: `${x.fn || 'สมาชิก'} ${m[0]} ${em}`.trim(), body: x.t === 'react' ? '' : String(x.text || '') });
                }
              } catch (e) {}
              try { ch.doc.ref.delete(); } catch (e) {}
            });
          }, () => {});
        } catch (e) {}
      }
      setInterval(startInbox, 4000); setTimeout(startInbox, 2500);""")

# --- comment render: reactions + reply
rep("      function cmtHtml(d, ctx) {\n        const c = d.data(); const mine = c.authorUid === uid();","      function cmtHtml(d, ctx, st, isReply) {\n        const c = d.data(); const mine = c.authorUid === uid(); st = st || { reacts: {} };")
rep("""        return `<div class="yc-row flex items-start gap-2.5"><img src="${escapeHtml(__av)}" ${__cu ? `data-view-member="${__cu.id}"` : ''} class="w-8 h-8""","""        const __rc = (st.reacts && st.reacts[d.id]) || { counts: {}, mine: '' };
        const __tot = Object.values(__rc.counts).reduce((a, b) => a + b, 0);
        const __sum = Object.entries(__rc.counts).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3).map(e => RX[e[0]]).join('');
        const __root = c.parent || d.id;
        const __act = `<div class="flex items-center gap-3 mt-1 text-[11px] text-slate-400"><button type="button" data-eng="creact" data-cid="${d.id}" data-eu="${escapeHtml(c.authorUid || '')}" data-r="${__rc.mine || 'like'}" class="${__rc.mine ? 'text-sky-300 font-bold' : ''}">${__rc.mine ? RX[__rc.mine] + ' ' : '👍 '}ถูกใจ</button><button type="button" data-eng="cpick" data-cid="${d.id}">😊 รีแอค</button><button type="button" data-eng="creply" data-cid="${__root}" data-name="${escapeHtml(c.authorName || '')}" data-eu="${escapeHtml(c.authorUid || '')}">↩️ ตอบ</button>${__tot ? `<span class="ml-auto px-1.5 py-0.5 rounded-full bg-slate-700/70 text-slate-100">${__sum} ${__tot}</span>` : ''}</div><div data-cpick-row="${d.id}" class="hidden flex gap-1.5 mt-1">${Object.keys(RX).map(k => `<button type="button" data-eng="creact" data-cid="${d.id}" data-eu="${escapeHtml(c.authorUid || '')}" data-r="${k}" class="text-lg hover:scale-125 transition">${RX[k]}</button>`).join('')}</div>`;
        return `<div class="yc-row flex items-start gap-2.5 ${isReply ? 'ml-10' : ''}"><img src="${escapeHtml(__av)}" ${__cu ? `data-view-member="${__cu.id}"` : ''} class="${isReply ? 'w-7 h-7' : 'w-8 h-8'}""")
rep("""class="ml-2 text-slate-500 text-[10px]">🚩</button>` : ''}</div></div>`;""","""class="ml-2 text-slate-500 text-[10px]">🚩</button>` : ''}${__act}</div></div>`;""")

# --- toggleCmt: reply banner, reacts listener, grouped draw
rep("""box.innerHTML = '<div data-elist class="space-y-1.5"></div><div class="flex gap-1.5">""","""box.innerHTML = '<div data-elist class="space-y-1.5"></div><div data-ereply class="hidden text-[11px] text-sky-300 px-2 pt-1">↩️ กำลังตอบ <b data-ername></b> <button type="button" data-eng="ccancel" class="ml-1 text-slate-400">✕ ยกเลิก</button></div><div class="flex gap-1.5">""")
rep("""        const un = ref.collection('comments').orderBy('ts', 'asc').limit(50).onSnapshot(sn => { list.innerHTML = sn.docs.map(d => cmtHtml(d, ctx)).join('') || '<div class="text-[11px] text-slate-500">ยังไม่มีคอมเมนต์</div>'; const n = b.querySelector('[data-ecc]'); if (n) n.textContent = sn.size ? sn.size + ' ' : ''; }, () => {});
        open[key] = un;""","""        const st = { docs: [], reacts: {} };
        const draw = () => {
          const ids = new Set(st.docs.map(d => d.id)); const kids = {}; const tops = [];
          st.docs.forEach(d => { const pa = d.data().parent; if (pa && ids.has(pa)) (kids[pa] = kids[pa] || []).push(d); else tops.push(d); });
          let h = ''; tops.forEach(d => { h += cmtHtml(d, ctx, st, false); (kids[d.id] || []).forEach(k => { h += cmtHtml(k, ctx, st, true); }); });
          const keepOpen = [...list.querySelectorAll('[data-cpick-row]:not(.hidden)')].map(x => x.dataset.cpickRow);
          list.innerHTML = h || '<div class="text-[11px] text-slate-500">ยังไม่มีคอมเมนต์</div>';
          keepOpen.forEach(i => { const r = list.querySelector('[data-cpick-row="' + i + '"]'); if (r) r.classList.remove('hidden'); });
          const n = b.querySelector('[data-ecc]'); if (n) n.textContent = st.docs.length ? st.docs.length + ' ' : '';
        };
        const un1 = ref.collection('comments').orderBy('ts', 'asc').limit(80).onSnapshot(sn => { st.docs = sn.docs; draw(); }, () => {});
        const un2 = ref.collection('creacts').limit(1000).onSnapshot(sn => {
          const r = {}; sn.docs.forEach(d => { const i = d.id.lastIndexOf('_'); const cid = d.id.slice(0, i), u = d.id.slice(i + 1), e = (d.data() || {}).e; if (!RX[e]) return; const o = r[cid] = r[cid] || { counts: {}, mine: '' }; o.counts[e] = (o.counts[e] || 0) + 1; if (u === uid()) o.mine = e; });
          st.reacts = r; draw();
        }, () => {});
        open[key] = () => { try { un1(); } catch (e) {} try { un2(); } catch (e) {} };""")

# --- handlers
rep("""          else if (act === 'cmt') toggleCmt(b);""","""          else if (act === 'cmt') toggleCmt(b);
          else if (act === 'cpick') { const rw = bar0 && bar0.querySelector('[data-cpick-row="' + b.dataset.cid + '"]'); if (rw) rw.classList.toggle('hidden'); }
          else if (act === 'creact') {
            const a = anchor.dataset; const r = pref(a.ek, a.ep, a.eid).collection('creacts').doc(b.dataset.cid + '_' + uid()); const want = b.dataset.r || 'like';
            const cur = await r.get(); const had = cur.exists ? (cur.data() || {}).e : '';
            if (had === want) await r.delete(); else { await r.set({ e: want, ts: Date.now() }); if (!had) sendInbox(b.dataset.eu, 'react', want); }
            const rw = bar0 && bar0.querySelector('[data-cpick-row="' + b.dataset.cid + '"]'); if (rw) rw.classList.add('hidden');
          }
          else if (act === 'creply') { bar0.dataset.replyTo = b.dataset.cid; bar0.dataset.replyEu = b.dataset.eu || ''; const rb = bar0.querySelector('[data-ereply]'); if (rb) { rb.classList.remove('hidden'); rb.querySelector('[data-ername]').textContent = b.dataset.name || 'สมาชิก'; } const inp = bar0.querySelector('[data-ein]'); if (inp) { inp.placeholder = 'ตอบ ' + (b.dataset.name || '') + '…'; inp.focus(); } }
          else if (act === 'ccancel') { delete bar0.dataset.replyTo; delete bar0.dataset.replyEu; const rb = bar0.querySelector('[data-ereply]'); if (rb) rb.classList.add('hidden'); const inp = bar0.querySelector('[data-ein]'); if (inp) inp.placeholder = 'เขียนคอมเมนต์...'; }""")
# like -> inbox
rep("if (c.me) { await r.delete(); c.me = false; c.n = Math.max(0, c.n - 1); } else { await r.set({ at: Date.now() }); c.me = true; c.n++; }","if (c.me) { await r.delete(); c.me = false; c.n = Math.max(0, c.n - 1); } else { await r.set({ at: Date.now() }); c.me = true; c.n++; sendInbox(b.dataset.eu, 'like', ''); }")
# csend with parent + inbox + mention
rep("inp.value = ''; try { await pref(a.ek, a.ep, a.eid).collection('comments').add({ authorUid: uid(), authorName: me.displayName || me.username || '', ts: Date.now(), text: tx.slice(0, 500) }); } catch (e3) { inp.value = tx; throw e3; } }","""inp.value = ''; const rto = bar0.dataset.replyTo || '', rEu = bar0.dataset.replyEu || '';
              try { await pref(a.ek, a.ep, a.eid).collection('comments').add(Object.assign({ authorUid: uid(), authorName: me.displayName || me.username || '', ts: Date.now(), text: tx.slice(0, 500) }, rto ? { parent: rto } : {})); } catch (e3) { inp.value = tx; throw e3; }
              const sent = new Set();
              const postOwner = b.closest('[data-ebox]') && anchor.dataset.eu;
              if (rto && rEu) { sendInbox(rEu, 'reply', tx); sent.add(rEu); }
              if (postOwner && !sent.has(postOwner)) { sendInbox(postOwner, rto ? 'comment' : 'comment', tx); sent.add(postOwner); }
              (tx.match(/(^|\\s)@([a-zA-Z0-9_.]{2,30})/g) || []).forEach(m0 => { const un0 = m0.trim().slice(1).toLowerCase(); const tu = (state.users || []).find(x => String(x.username || '').toLowerCase() === un0 && x.cloudUid); if (tu && !sent.has(tu.cloudUid)) { sent.add(tu.cloudUid); sendInbox(tu.cloudUid, 'mention', tx); } });
              delete bar0.dataset.replyTo; delete bar0.dataset.replyEu; const rb0 = bar0.querySelector('[data-ereply]'); if (rb0) rb0.classList.add('hidden'); inp.placeholder = 'เขียนคอมเมนต์...'; }""")
a="    const APP_CHANGELOG = [\n"
s=s.replace(a,a+"      { v: '2.179.0', date: '2026-12-20', pub: ['กดถูกใจ/รีแอคอิโมจิให้คอมเมนต์ได้ และกดตอบกลับใต้คอมเมนต์ได้ (ตอบซ้อนเป็นเธรด)', 'แจ้งเตือนข้ามเครื่องทุกการโต้ตอบ: ถูกใจโพสต์ คอมเมนต์ ตอบกลับ รีแอค และกล่าวถึง @ — เด้งในแอปของเจ้าของทันที'], items: ['creacts/{cid_uid} + parent ใน comments','inbox/{uid}/items (Rules ใหม่) + startInbox','ต้องวาง Rules ใหม่'] },\n")
open(p,'w',encoding='utf-8').write(s)
