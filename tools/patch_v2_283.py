p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.282.0';","const APP_VERSION = '2.283.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.283.0', date: '2026-12-21', how: ['ทุกคนดูสถานะ \"ใช้งานล่าสุด\" ของสมาชิกได้ ทั้งในหน้าโปรไฟล์และการ์ดแนะนำคนที่คุณอาจรู้จัก (จุดเขียว = ออนไลน์ • ถ้าเจ้าตัวซ่อนสถานะจะไม่แสดง)'], pub: ['แสดงเวลาใช้งานล่าสุดของสมาชิกในโปรไฟล์และการ์ดแนะนำเพื่อน'], items: ['แสดงเวลาใช้งานล่าสุดในโปรไฟล์และการ์ดแนะนำเพื่อน'] },\n")
MOD = r"""    // ===== v2.283 ใช้งานล่าสุด: ดึง users/{uid}.ls ของคนที่ไม่ใช่เพื่อนด้วย (แคช 2 นาที) =====
    const rwSeenAt = {};
    function rwSeenHtml(u) {
      if (!u || u.id === state.currentUserId) return '';
      if (u.hideSeen) return '';
      if (!u._seenOk && !Number(u.lastSeen || 0)) return '';
      const on = isUserOnline(u);
      return '<span class="inline-block w-1.5 h-1.5 rounded-full align-middle mr-1 ' + (on ? 'bg-emerald-400 shadow-[0_0_6px_#34d399]' : 'bg-slate-500') + '"></span><span class="' + (on ? 'text-emerald-300' : '') + '">' + escapeHtml(lastSeenText(u)) + '</span>';
    }
    async function rwSeenPull(users, cb) {
      try {
        const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db)) return;
        const now = Date.now(), need = [];
        (users || []).forEach(function (u) { if (u && u.cloudUid && u.id !== state.currentUserId && !(rwSeenAt[u.cloudUid] > now - 120000) && !need.includes(u)) need.push(u); });
        const part = need.slice(0, 60);
        for (let i = 0; i < part.length; i += 10) {
          const chunk = part.slice(i, i + 10); chunk.forEach(function (u) { rwSeenAt[u.cloudUid] = now; });
          let snap = null;
          try { snap = await C.db.collection('users').where(firebase.firestore.FieldPath.documentId(), 'in', chunk.map(function (u) { return u.cloudUid; })).get(); } catch (e) { continue; }
          snap.forEach(function (d) {
            const u = chunk.find(function (x) { return x.cloudUid === d.id; }); if (!u) return;
            const m = d.data() || {}, l0 = Number(m.ls || 0), hide = l0 < 0;
            u.lastSeen = hide ? 0 : l0; u.hideSeen = hide; u._seenOk = true;
          });
        }
        if (cb) cb();
      } catch (e) {}
    }
    window.rwSeen = { html: rwSeenHtml, pull: rwSeenPull };
    function rwSeenFillPymk() {
      document.querySelectorAll('[data-seen]').forEach(function (el) { const u = (state.users || []).find(function (x) { return x.id === el.getAttribute('data-seen'); }); el.innerHTML = rwSeenHtml(u); });
    }
    function rwSeenMp(target) {
      let el = document.getElementById('mpSeen');
      if (!el) { const j = document.getElementById('mpJoined') || document.getElementById('mpUsername'); if (!j) return; el = document.createElement('div'); el.id = 'mpSeen'; el.className = 'text-[11px] text-slate-400 mt-0.5'; j.insertAdjacentElement('afterend', el); }
      const draw = function () { if (activeMemberProfileId === target.id) el.innerHTML = rwSeenHtml(target); };
      draw(); rwSeenPull([target], draw);
    }

"""
rep("    function updateMyOnlineUi() {\n", MOD+"    function updateMyOnlineUi() {\n")
rep("""<div class="text-[11px] text-slate-400 truncate flex items-center gap-1">${mutualDots}<span>${reasonTxt}</span></div>
              </div>""","""<div class="text-[11px] text-slate-400 truncate flex items-center gap-1">${mutualDots}<span>${reasonTxt}</span></div>
                <div data-seen="${u.id}" class="text-[10px] text-slate-500 truncate min-h-[14px]">${rwSeenHtml(u)}</div>
              </div>""")
rep("      try { window.rwMpExtra && window.rwMpExtra(target, cu); } catch (e) {}\n","      try { window.rwMpExtra && window.rwMpExtra(target, cu); } catch (e) {}\n      try { rwSeenMp(target); } catch (e) {}\n")
rep("      box.querySelectorAll('[data-pymk-act]').forEach(btn => {\n","      try { rwSeenPull(rankedOthers.map(x => x.u), rwSeenFillPymk); } catch (e) {}\n      box.querySelectorAll('[data-pymk-act]').forEach(btn => {\n")
open(p,'w',encoding='utf-8').write(s)
