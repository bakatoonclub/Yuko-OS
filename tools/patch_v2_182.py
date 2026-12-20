import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.181.0';","const APP_VERSION = '2.182.0';")
rep("      { v: '2.181.0',","      { v: '2.182.0', date: '2026-12-20', pub: ['หน้า \"เพื่อน & สมาชิก\" ดีไซน์ใหม่: บอกจำนวนเพื่อนร่วมกันและวันที่เป็นสมาชิก ไม่โชว์ username', 'ปุ่ม เพิ่มเพื่อน / ลบ — กดลบแล้วคนนั้นจะไม่โผล่ให้เห็นอีก'], items: ['renderAllMembersModal: การ์ดใหม่ (เพื่อนร่วม N คน • สมาชิกตั้งแต่ ...), ปุ่ม ✕ ใส่ state.dismissedPymkIds (ใช้ร่วมกับ คนที่คุณอาจรู้จัก)','ค้นด้วย @username ยังได้ แต่ไม่แสดง'] },\n      { v: '2.181.0',")
# filter dismissed (unless friends / pending)
rep("""      const others = (state.users || []).filter(u => (!cu || u.id !== cu.id) && !isLegacyOwnerPlaceholder(u) && !isSameOwnerAccount(cu, u));
      const nowTs = Date.now();

      // Update filter tab badges""","""      const amDis = Array.isArray(state.dismissedPymkIds) ? state.dismissedPymkIds : [];
      const others = (state.users || []).filter(u => (!cu || u.id !== cu.id) && !isLegacyOwnerPlaceholder(u) && !isSameOwnerAccount(cu, u) && !(amDis.includes(u.id) && (!cu || getFriendStatus(cu, u.id) === 'none')));
      const nowTs = Date.now();

      // Update filter tab badges""")
a=s.index("      listEl.innerHTML = matched.map(({ u, isNew, emailMatched }) => {")
b=s.index("      listEl.querySelectorAll('[data-am-act]').forEach(btn => {")
new='''      const amMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
      listEl.innerHTML = matched.map(({ u, isNew, emailMatched }) => {
        const fst = cu ? getFriendStatus(cu, u.id) : 'none';
        const avatar = u.avatar || makeInitialsAvatar(u.displayName || u.username);
        const mine = (cu && Array.isArray(cu.friends)) ? cu.friends : [];
        const mutual = (Array.isArray(u.friends) ? u.friends : []).filter(id => mine.includes(id) && id !== (cu && cu.id)).length;
        let since = '';
        if (u.createdAt && u.id !== 'u_bank' && u.id !== 'u_nakanochan') {
          const d = new Date(u.createdAt); const days = Math.floor((nowTs - u.createdAt) / 86400000);
          since = days < 1 ? 'เพิ่งเข้าร่วมวันนี้' : (days < 30 ? `เข้าร่วม ${days} วันที่แล้ว` : `สมาชิกตั้งแต่ ${amMonths[d.getMonth()]} ${d.getFullYear() + 543}`);
        }
        const sub = [`<span class="text-sky-300">👥 เพื่อนร่วมกัน ${mutual} คน</span>`, since ? `<span>${since}</span>` : ''].filter(Boolean).join('<span class="mx-1 opacity-40">•</span>');
        const mail = emailMatched ? `<div class="text-[10px] text-amber-200 truncate">${escapeHtml(u.email)}</div>` : '';
        const btn = 'h-9 px-3.5 rounded-full text-[11px] font-bold transition active:scale-95 ';
        let actBtn = `<button type="button" data-am-act="add:${u.id}" class="${btn}bg-gradient-to-r from-[#0866FF] to-indigo-500 text-white shadow-lg shadow-blue-900/40">+ เพิ่มเพื่อน</button><button type="button" data-am-dismiss="${u.id}" title="ไม่สนใจ ลบออกจากรายการ" class="${btn}bg-white/10 hover:bg-rose-500/30 text-slate-300">ลบ</button>`;
        if (fst === 'friends') actBtn = `<button type="button" data-am-dm="${u.id}" class="${btn}bg-emerald-500/20 border border-emerald-400/40 text-emerald-200">💬 แชท</button>`;
        else if (fst === 'sent') actBtn = `<button type="button" data-am-act="cancel:${u.id}" class="${btn}bg-amber-500/15 border border-amber-400/35 text-amber-200">รอตอบรับ</button>`;
        else if (fst === 'received') actBtn = `<button type="button" data-am-act="accept:${u.id}" class="${btn}bg-sky-500 text-slate-950">ยืนยัน</button><button type="button" data-am-dismiss="${u.id}" class="${btn}bg-white/10 text-slate-300">ลบ</button>`;
        return `
          <div data-am-profile="${u.id}" class="p-3 rounded-3xl bg-gradient-to-br from-[#1d1e20] to-[#18191a] hover:from-[#26272a] border border-white/5 cursor-pointer transition space-y-2.5">
            <div class="flex items-center gap-3">
              <img src="${escapeHtml(avatar)}" data-view-member="${u.id}" alt="" class="w-14 h-14 rounded-full object-cover bg-slate-900 shrink-0 ring-2 ring-white/10" />
              <div class="min-w-0 flex-1">
                <div class="text-sm font-extrabold text-white truncate">${escapeHtml(u.displayName || u.username)}${isNew ? ' <span class="ml-1 align-middle text-[9px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">NEW</span>' : ''}</div>
                <div class="text-[10.5px] text-slate-400 flex flex-wrap items-center mt-0.5">${sub}</div>${mail}
              </div>
            </div>
            <div class="flex items-center justify-end gap-2" onclick="event.stopPropagation()">${actBtn}</div>
          </div>
        `;
      }).join('');
      listEl.querySelectorAll('[data-am-dismiss]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!Array.isArray(state.dismissedPymkIds)) state.dismissedPymkIds = [];
          if (!state.dismissedPymkIds.includes(btn.dataset.amDismiss)) state.dismissedPymkIds.push(btn.dataset.amDismiss);
          saveState();
          renderAllMembersModal();
          try { renderPeopleYouMayKnow(); } catch (e) {}
        });
      });
'''
s=s[:a]+new+s[b:]
open(p,'w',encoding='utf-8').write(s)
