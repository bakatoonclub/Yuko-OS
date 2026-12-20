import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.172.0';","const APP_VERSION = '2.173.0';")

# 1) local comment bubble: name + ✔️ + ยศ, modern bubble
old_start="          return `<div class=\"flex items-start gap-2\"><img src=\"${escapeHtml(cAv)}\""
i=s.index(old_start); j=s.index("\n",i)
new="""          const cBadge = cUser ? verifiedBadge(cUser, false) : '';
          const cMine = Boolean(cu && cUser && cUser.id === cu.id);
          return `<div class="yc-row flex items-start gap-2.5"><img src="${escapeHtml(cAv)}" ${cUser ? `data-view-member="${cUser.id}"` : ''} class="w-9 h-9 rounded-full object-cover bg-slate-900 shrink-0 cursor-pointer ring-2 ring-white/10" alt="" /><div class="min-w-0 max-w-full"><div class="yc-bubble rounded-[18px] rounded-tl-md bg-slate-800/80 px-3.5 py-2 text-[12.5px] border border-white/5 shadow-sm"><div class="flex items-center gap-1 flex-wrap leading-tight mb-0.5"><span ${cUser ? `data-view-member="${cUser.id}"` : ''} class="font-bold text-sky-300 cursor-pointer">${escapeHtml(c.author)}</span>${cBadge}${cMine ? '<span class="text-[9px] px-1.5 py-0.5 rounded-full bg-sky-500/20 text-sky-200 font-bold">คุณ</span>' : ''}</div>${cBody}${cImg}</div>${cT ? `<div class="text-[10px] text-slate-400 px-3 mt-0.5">${cT}</div>` : ''}</div></div>`;"""
s=s[:i]+new+s[j:]

# 2) local comment input row
rep("""              <button type="button" data-toggle-stk="${p.id}" class="px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm" title="ส่งสติ๊กเกอร์">😊</button>
              <button type="button" data-pick-cimg="${p.id}" class="px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm" title="แนบรูปในคอมเมนต์">📷</button>""","""              <button type="button" data-toggle-stk="${p.id}" class="w-9 h-9 shrink-0 rounded-full bg-slate-800 hover:bg-slate-700 text-base" title="ส่งสติ๊กเกอร์">😊</button>
              <button type="button" data-pick-cimg="${p.id}" class="w-9 h-9 shrink-0 rounded-full bg-slate-800 hover:bg-slate-700 text-base" title="แนบรูปในคอมเมนต์">📷</button>""")
rep("""class="flex-1 min-w-0 bg-slate-900/80 border border-slate-700/80 rounded-xl px-2.5 py-1.5 text-[11px] text-white outline-none focus:border-sky-400" />
              <button type="button" data-add-cmt="${p.id}" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 text-[11px] font-bold transition">ส่ง</button>""","""class="flex-1 min-w-0 h-9 bg-slate-800/80 border border-white/10 rounded-full px-4 text-[12.5px] text-white outline-none focus:border-sky-400" />
              <button type="button" data-add-cmt="${p.id}" class="h-9 px-4 shrink-0 rounded-full bg-sky-500 hover:bg-sky-400 text-white text-[12px] font-bold transition shadow">ส่ง</button>""")

# 3) cloud comments
rep("""        return `<div class="rounded-xl bg-slate-950/60 px-2.5 py-1.5 text-[12px]"><b class="text-white">${escapeHtml(c.authorName || 'สมาชิก')}</b> <span class="text-slate-200 whitespace-pre-wrap">${escapeHtml(c.text || '')}</span>""","""        const __cu = (state.users || []).find(u => u.cloudUid && u.cloudUid === c.authorUid) || (c.authorUid === uid() ? me() : null);
        const __av = (__cu && __cu.avatar) || makeInitialsAvatar(c.authorName || '?');
        let __bd = ''; try { __bd = verifiedBadgeUid(c.authorUid); } catch (e) {}
        return `<div class="yc-row flex items-start gap-2.5"><img src="${escapeHtml(__av)}" ${__cu ? `data-view-member="${__cu.id}"` : ''} class="w-8 h-8 rounded-full object-cover bg-slate-900 shrink-0 ring-2 ring-white/10" alt="" /><div class="min-w-0 flex-1 rounded-[18px] rounded-tl-md bg-slate-800/80 border border-white/5 px-3.5 py-2 text-[12.5px]"><div class="flex items-center gap-1 flex-wrap leading-tight mb-0.5"><b class="text-sky-300">${escapeHtml(c.authorName || 'สมาชิก')}</b>${__bd}${mine ? '<span class="text-[9px] px-1.5 py-0.5 rounded-full bg-sky-500/20 text-sky-200 font-bold">คุณ</span>' : ''}</div><span class="text-slate-200 whitespace-pre-wrap">${escapeHtml(c.text || '')}</span>""")
rep("""${!mine ? `<button type="button" data-eng="crep" data-cid="${d.id}" data-eu="${escapeHtml(c.authorUid || '')}" class="ml-2 text-slate-500 text-[10px]">🚩</button>` : ''}</div>`;""","""${!mine ? `<button type="button" data-eng="crep" data-cid="${d.id}" data-eu="${escapeHtml(c.authorUid || '')}" class="ml-2 text-slate-500 text-[10px]">🚩</button>` : ''}</div></div>`;""")
rep("""<input data-ein maxlength="500" placeholder="เขียนคอมเมนต์..." class="flex-1 rounded-xl bg-slate-950/70 border border-slate-700 px-3 py-1.5 text-white text-xs outline-none"><button type="button" data-eng="csend" class="px-3 rounded-xl bg-violet-500 text-white text-xs font-bold">ส่ง</button>""","""<input data-ein maxlength="500" placeholder="เขียนคอมเมนต์..." class="flex-1 h-9 rounded-full bg-slate-800/80 border border-white/10 px-4 text-white text-[12.5px] outline-none focus:border-sky-400"><button type="button" data-eng="csend" class="h-9 px-4 rounded-full bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold shadow">ส่ง</button>""")

# 4) notify role / permission changes on the receiving side
rep("        lastRole = role;\n        showBanLock(role === 'banned' ? C.__modInfo : null);","""        try { notifyRoleChange(uid, owner, role, perms, data); } catch (e) {}
        lastRole = role;
        showBanLock(role === 'banned' ? C.__modInfo : null);""")
rep("      function applyMyRole(data) {","""      // v2.173 ผู้ดูแลเปลี่ยนยศ/สิทธิ์ → แจ้งเตือนผู้ใช้คนนั้นว่าได้รับ/ถูกถอนอะไร (เทียบกับที่เคยเห็นล่าสุดในเครื่อง)
      function notifyRoleChange(uid, owner, role, perms, data) {
        if (!uid || owner) return;
        const key = 'yuko_role_seen_' + uid; let prev = null;
        try { prev = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
        const snap = { role, perms: {} }; PERMS.forEach(([k]) => { snap.perms[k] = !!perms[k]; });
        try { localStorage.setItem(key, JSON.stringify(snap)); } catch (e) {}
        if (!prev || !prev.perms) return;
        const lines = [];
        if (prev.role !== role) lines.push('ยศ: ' + ROLES[prev.role] + ' → ' + ROLES[role]);
        const gained = [], lost = [];
        PERMS.forEach(([k, label]) => { if (!!prev.perms[k] !== !!perms[k]) (perms[k] ? gained : lost).push(label); });
        if (gained.length) lines.push('✅ ได้รับสิทธิ์: ' + gained.join(', '));
        if (lost.length) lines.push('⛔ ถูกถอนสิทธิ์: ' + lost.join(', '));
        if (!lines.length) return;
        const by = data && data.updatedBy ? (state.users || []).find(u => u.cloudUid === data.updatedBy) : null;
        const who = by ? (by.displayName || by.username) : 'ผู้ดูแลระบบ';
        const cu = me(); if (!cu) return;
        pushSystemNotification({ type: 'role', toUserId: cu.id, fromId: by ? by.id : '', fromName: who, fromAvatar: by ? (by.avatar || '') : '', title: `${who} ปรับสิทธิ์/ยศของคุณ`, body: lines.join(' • ') });
        showToast('🎖️ ' + lines[0], 'info');
      }
      function applyMyRole(data) {""")
# notif badge + bar for type role
rep("live: ['🔴', 'bg-red-600'], chat: ['✉️', 'bg-sky-500'], call: ['📞', 'bg-emerald-600']","live: ['🔴', 'bg-red-600'], chat: ['✉️', 'bg-sky-500'], call: ['📞', 'bg-emerald-600'], role: ['🎖️', 'bg-amber-500']")
rep("system: 'border-l-4 border-violet-400',","system: 'border-l-4 border-violet-400', role: 'border-l-4 border-amber-400 bg-amber-500/10',")
a="    const APP_CHANGELOG = [\n"
s=s.replace(a,a+"      { v: '2.173.0', date: '2026-12-20', pub: ['คอมเมนต์สวยขึ้น: บับเบิลมนทันสมัย มีรูปโปรไฟล์ ✔️ บัญชีทางการ และป้ายยศ (เจ้าของ/แอดมิน/ผู้ดูแล) ข้างชื่อ', 'ช่องพิมพ์คอมเมนต์แบบแคปซูล ปุ่มส่งโค้งมน', 'ผู้ดูแลปรับยศ/ติ๊กสิทธิ์ให้ใคร คนนั้นจะได้แจ้งเตือนว่าได้รับหรือถูกถอนอะไร'], items: ['notifyRoleChange เทียบกับ yuko_role_seen_<uid>','แจ้งเตือน type role','cmtHtml/ commentsHtml เพิ่ม verifiedBadge'] },\n")
open(p,'w',encoding='utf-8').write(s)
