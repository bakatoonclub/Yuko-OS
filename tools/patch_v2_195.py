p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# ---- render
a=s.index("      box.innerHTML = msgs.map(m => {\n        const mine = m.from === cu.id;")
b=s.index("      }).join('');\n      box.querySelectorAll('[data-lightbox-src]')")+len("      }).join('');\n")
new=r'''      const myU = (window.YukoCloud && window.YukoCloud.user && window.YukoCloud.user.uid) || '';
      const prevN = Number(box.dataset.n || 0); box.dataset.n = String(msgs.length);
      let lastMine = -1; msgs.forEach((m, i) => { if (m.from === cu.id) lastMine = i; });
      box.innerHTML = msgs.map((m, i) => {
        const mine = m.from === cu.id;
        const body = m.sticker
          ? `<div class="text-4xl leading-none py-0.5">${escapeHtml(m.sticker)}</div>`
          : `${m.text ? `<div class="whitespace-pre-wrap break-words">${escapeHtml(m.text)}</div>` : ''}${m.image ? `<img src="${m.image}" data-lightbox-src="${m.image}" class="rounded-xl max-h-48 object-contain mt-1 border border-white/15 cursor-zoom-in" />` : ''}${dmMediaHtml(m)}`;
        const rxs = m.rx && typeof m.rx === 'object' ? Object.values(m.rx).filter(Boolean) : [];
        const rxHtml = rxs.length ? `<div class="rw-rx ${mine ? 'justify-end' : 'justify-start'}"><span>${rxs.map(escapeHtml).join('')}${rxs.length > 1 ? ' ' + rxs.length : ''}</span></div>` : '';
        const tm = new Date(m.ts || Date.now()).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
        const st = mine ? (m.readAt ? '✓✓ อ่านแล้ว' : (m.cid ? '✓ ส่งแล้ว' : '⏳')) : '';
        const meta = `<div class="text-[9px] opacity-70 mt-0.5 text-right">${m.edited ? 'แก้ไขแล้ว · ' : ''}${tm}${i === lastMine && st ? ' · ' + st : ''}</div>`;
        const isNew = i >= prevN && prevN > 0;
        return `
          <div class="flex ${mine ? 'justify-end' : 'justify-start'} ${isNew ? 'rw-pop' : ''}">
            <div class="max-w-[78%]">
              <div data-dm-msg="${i}" class="rw-bub rounded-2xl px-3 py-2 ${m.sticker ? 'bg-transparent' : (mine ? 'rw-bub-me text-white rounded-br-md' : 'rw-bub-you text-slate-100 rounded-bl-md')}">
                ${body}${m.sticker ? '' : meta}
              </div>${rxHtml}
            </div>
          </div>
        `;
      }).join('');
'''
s=s[:a]+new+s[b:]
rep("      box.querySelectorAll('[data-dm-del]').forEach(b => b.addEventListener('click', () => dmDeleteMsg(b.dataset.dmCid, Number(b.dataset.dmTs))));\n      box.scrollTop = box.scrollHeight;","      if (!box.__rwBound) { box.__rwBound = 1; rwDmBind(box); }\n      box.scrollTop = box.scrollHeight;\n      try { rwDmMarkRead(); } catch (e) {}")
# ---- ui logic (global) inserted before renderPrivateChat's dmDeleteMsg
js=r'''    // v2.195 แชตส่วนตัวแบบใหม่: เด้งดึ๋ง, ดับเบิลแตะ ❤️, กดค้าง = รีแอค/แก้ไข/คัดลอก/ลบ, อ่านแล้ว
    (function () {
      if (document.getElementById('rwChatCss')) return;
      const st = document.createElement('style'); st.id = 'rwChatCss';
      st.textContent = '.rw-bub{position:relative;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;box-shadow:0 2px 10px rgba(0,0,0,.18);transition:transform .15s}.rw-bub:active{transform:scale(.97)}.rw-bub-me{background:linear-gradient(135deg,#38bdf8,#0866FF 60%,#6d5df6)}.rw-bub-you{background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.08)}@keyframes rwPop{0%{transform:scale(.6) translateY(14px);opacity:0}60%{transform:scale(1.07) translateY(-2px);opacity:1}100%{transform:scale(1) translateY(0)}}.rw-pop{animation:rwPop .42s cubic-bezier(.3,1.5,.5,1);transform-origin:50% 100%}.rw-rx{display:flex;margin-top:-6px;padding:0 8px;position:relative;z-index:2}.rw-rx span{background:#1f2430;border:1px solid rgba(255,255,255,.15);border-radius:999px;padding:1px 7px;font-size:12px;box-shadow:0 2px 6px rgba(0,0,0,.35)}@keyframes rwHeart{0%{transform:translate(-50%,-50%) scale(.2);opacity:0}30%{transform:translate(-50%,-60%) scale(1.5);opacity:1}100%{transform:translate(-50%,-130%) scale(1);opacity:0}}.rw-heart{position:fixed;z-index:9500;font-size:44px;pointer-events:none;animation:rwHeart .9s ease-out forwards}#rwDmSheet{position:fixed;inset:0;z-index:9450;background:rgba(0,0,0,.45);backdrop-filter:blur(4px);display:flex;align-items:flex-end;justify-content:center}#rwDmSheet>div{width:100%;max-width:440px;background:#1f2024;border-radius:26px 26px 0 0;padding:14px 14px calc(18px + env(safe-area-inset-bottom));border:1px solid rgba(255,255,255,.08)}#rwDmSheet .rw-em{display:flex;justify-content:space-between;background:rgba(255,255,255,.06);border-radius:999px;padding:6px 10px;margin-bottom:10px}#rwDmSheet .rw-em button{font-size:26px;transition:transform .15s}#rwDmSheet .rw-em button:active{transform:scale(1.4)}#rwDmSheet .rw-act{display:block;width:100%;text-align:left;padding:13px 14px;border-radius:14px;color:#e5e7eb;font-size:14px;font-weight:600}#rwDmSheet .rw-act:active{background:rgba(255,255,255,.08)}';
      document.head.appendChild(st);
    })();
    function rwDmMsgAt(i) { const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || !activeDmPeerId) return null; const arr = (state.directChats && state.directChats[dmRoomKey(cu.id, activeDmPeerId)]) || []; return { m: arr[i], arr, cu }; }
    async function rwDmReact(i, emoji) {
      try {
        const r = rwDmMsgAt(i); if (!r || !r.m) return; const m = r.m; const C = window.YukoCloud; const my = (C && C.user && C.user.uid) || r.cu.id;
        const rx = Object.assign({}, m.rx || {}); if (rx[my] === emoji) delete rx[my]; else rx[my] = emoji; m.rx = rx; saveState(); renderPrivateChat();
        if (m.cid && C && C.dmUpdate) { const ok = await C.dmUpdate(activeDmPeerId, m.cid, { rx }); if (!ok) showToast('ส่งรีแอคชันไม่สำเร็จ (ต้องอัปเดต Rules)', 'warn'); }
      } catch (e) { try { rwErrCard('รีแอคชันแชตไม่สำเร็จ', e); } catch (x) {} }
    }
    async function rwDmEdit(i) {
      try {
        const r = rwDmMsgAt(i); if (!r || !r.m || r.m.from !== r.cu.id || r.m.sticker) return; const m = r.m;
        const nt = window.prompt('แก้ไขข้อความ', m.text || ''); if (nt == null) return; const t = nt.trim(); if (!t || t === m.text) return;
        const C = window.YukoCloud; if (m.cid && C && C.dmUpdate) { const ok = await C.dmUpdate(activeDmPeerId, m.cid, { text: t.slice(0, 2000), edited: true }); if (!ok) { showToast('แก้ไขไม่สำเร็จ (ต้องอัปเดต Rules)', 'warn'); return; } }
        m.text = t.slice(0, 2000); m.edited = true; saveState(); renderPrivateChat();
      } catch (e) { try { rwErrCard('แก้ไขข้อความไม่สำเร็จ', e); } catch (x) {} }
    }
    function rwDmSheet(i) {
      const r = rwDmMsgAt(i); if (!r || !r.m) return; const m = r.m, mine = m.from === r.cu.id;
      document.getElementById('rwDmSheet')?.remove(); const d = document.createElement('div'); d.id = 'rwDmSheet';
      d.innerHTML = '<div><div class="rw-em">' + ['❤️', '😂', '😮', '😢', '👍', '🔥'].map(e => '<button type="button" data-e="' + e + '">' + e + '</button>').join('') + '<button type="button" data-e="+" style="font-size:20px;color:#94a3b8">＋</button></div>'
        + (m.text ? '<button type="button" class="rw-act" data-a="copy">📋 คัดลอกข้อความ</button>' : '')
        + (mine && !m.sticker && m.text ? '<button type="button" class="rw-act" data-a="edit">✏️ แก้ไข</button>' : '')
        + (mine ? '<button type="button" class="rw-act" data-a="del" style="color:#fda4af">🗑 ลบข้อความ</button>' : '') + '</div>';
      document.body.appendChild(d);
      d.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) { if (e.target === d) d.remove(); return; }
        if (b.dataset.e) { let em = b.dataset.e; if (em === '+') { em = (window.prompt('พิมพ์อีโมจิที่ต้องการ', '😍') || '').trim().slice(0, 4); if (!em) return; } d.remove(); rwDmReact(i, em); return; }
        d.remove(); const a = b.dataset.a;
        if (a === 'copy') { try { navigator.clipboard.writeText(m.text || ''); showToast('คัดลอกแล้ว', 'success'); } catch (x) {} }
        else if (a === 'edit') rwDmEdit(i); else if (a === 'del') dmDeleteMsg(m.cid || '', m.ts);
      });
    }
    function rwDmBind(box) {
      let pt = 0, lt = 0, lp = 0;
      box.addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-dm-msg]'); if (!b || e.target.closest('img,video,a,audio')) return; const i = +b.dataset.dmMsg; lp = 0; clearTimeout(pt); pt = setTimeout(() => { lp = 1; try { navigator.vibrate && navigator.vibrate(12); } catch (x) {} rwDmSheet(i); }, 480); });
      ['pointerup', 'pointercancel', 'pointermove', 'scroll'].forEach(ev => box.addEventListener(ev, () => clearTimeout(pt), { passive: true }));
      box.addEventListener('click', (e) => {
        const b = e.target.closest('[data-dm-msg]'); if (!b || e.target.closest('img,video,a,audio')) return; if (lp) { lp = 0; return; }
        const n = Date.now(), i = +b.dataset.dmMsg; if (n - lt < 330 && lt) { lt = 0; const h = document.createElement('div'); h.className = 'rw-heart'; h.textContent = '❤️'; const q = b.getBoundingClientRect(); h.style.left = (e.clientX || q.left + q.width / 2) + 'px'; h.style.top = (e.clientY || q.top) + 'px'; document.body.appendChild(h); setTimeout(() => h.remove(), 950); rwDmReact(i, '❤️'); } else lt = n;
      });
    }
    function rwDmMarkRead() {
      const C = window.YukoCloud; if (!C || !C.dmUpdate || !activeDmPeerId) return; const m0 = document.getElementById('privateChatModal'); if (!m0 || m0.classList.contains('hidden')) return;
      const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu) return; const arr = (state.directChats && state.directChats[dmRoomKey(cu.id, activeDmPeerId)]) || [];
      const un = arr.filter(m => m.from !== cu.id && m.cid && !m.readAt).slice(-15); if (!un.length) return;
      const now = Date.now(); un.forEach(m => { m.readAt = now; C.dmUpdate(activeDmPeerId, m.cid, { readAt: now }); });
    }
'''
k=s.index("    async function dmDeleteMsg(cid, ts) {")
s=s[:k]+js+s[k:]
# ---- cloud: dmUpdate + listener modifications + include fields on add
rep("      C.dmDelete = async function (peerLocalId, cid, hasFile) {","""      C.dmUpdate = async function (peerLocalId, cid, fields) {
        try { const uid = myUid(); const peer = (state.users || []).find(x => x.id === peerLocalId); if (!uid || !peer || !peer.cloudUid || !C.db || !cid) return false; await C.db.collection('chats').doc(pairId(uid, peer.cloudUid)).collection('messages').doc(cid).update(fields); return true; } catch (e) { return false; }
      };
      C.dmDelete = async function (peerLocalId, cid, hasFile) {""")
rep("mpid: m.mpid || undefined, ts: m.ts || Date.now(), cid: d.id });","mpid: m.mpid || undefined, ts: m.ts || Date.now(), cid: d.id, rx: m.rx || undefined, edited: m.edited || undefined, readAt: m.readAt || undefined });")
rep("          const seen = dmSeenGet(uid, pid);\n          let added = 0, newIn = [], maxTs = seen;","""          try { let chg = 0; snap.docChanges().forEach(ch => { if (ch.type !== 'modified') return; const x = arr.find(y => y.cid === ch.doc.id); if (!x) return; const dd = ch.doc.data() || {}; x.rx = dd.rx || undefined; x.edited = dd.edited || undefined; x.readAt = dd.readAt || undefined; if (typeof dd.text === 'string') x.text = dd.text; chg++; }); if (chg) { try { saveState(); } catch (e) {} if (typeof renderPrivateChat === 'function') renderPrivateChat(); } } catch (e) {}
          const seen = dmSeenGet(uid, pid);
          let added = 0, newIn = [], maxTs = seen;""")
# ---- rules
r=open('firestore.rules',encoding='utf-8').read()
a="      allow update: if false;\n      allow delete: if signedIn() && resource.data.from == request.auth.uid;\n    }"
assert r.count(a)==1
r=r.replace(a,"""      allow update: if signedIn() && request.auth.uid in pid.split('_') && (
        (resource.data.from == request.auth.uid && inc().diff(resource.data).affectedKeys().hasOnly(['text', 'edited']) && inc().text is string && inc().text.size() <= 2000)
        || (inc().diff(resource.data).affectedKeys().hasOnly(['rx']) && inc().rx is map && inc().rx.size() <= 2 && inc().rx.keys().hasOnly(pid.split('_')))
        || (resource.data.to == request.auth.uid && inc().diff(resource.data).affectedKeys().hasOnly(['readAt']) && inc().readAt is int));
      allow delete: if signedIn() && resource.data.from == request.auth.uid;
    }""")
open('firestore.rules','w',encoding='utf-8').write(r)
rep("const APP_VERSION = '2.194.0';","const APP_VERSION = '2.195.0';")
rep("      { v: '2.194.0',","      { v: '2.195.0', date: '2026-12-20', how: ['แชต: ดับเบิลแตะข้อความ = ส่ง ❤️', 'กดค้างที่ข้อความ = เลือกรีแอคชัน (กด ＋ เลือกอีโมจิเอง) / คัดลอก / แก้ไข / ลบ', 'ข้อความของเราที่อีกฝั่งเปิดอ่านแล้วจะขึ้น ✓✓ อ่านแล้ว'], pub: ['แชตส่วนตัวหน้าตาใหม่: ฟองข้อความเด้งดึ๋งตอนส่ง/รับ สีไล่เฉด', 'รีแอคชันข้อความ ดับเบิลแตะ ❤️ และเลือกอีโมจิเอง', 'แก้ไขข้อความ (มีป้าย แก้ไขแล้ว) และสถานะ ส่งแล้ว / อ่านแล้ว'], items: ['rules chats update: ผู้ส่งแก้ text/edited, ผู้ร่วมห้อง rx, ผู้รับ readAt', 'C.dmUpdate + modified listener; rwDmBind/rwDmSheet/rwDmReact/rwDmEdit/rwDmMarkRead'] },\n      { v: '2.194.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.194.0**","**v2.195.0**",1).rstrip('\n')+"\n- v2.195: แชตใหม่ (เด้ง/รีแอค/แก้ไข/อ่านแล้ว) — ต้องวาง Rules ใหม่ (chats update)\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
