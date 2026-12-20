import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.177.0';","const APP_VERSION = '2.178.0';")

# ---------- สาย/ด้อม list: dedupe + add
rep("""      { id: 'cosplay', n: '🎭 คอสเพลย์', kw: ['คอสเพลย์', 'cosplay', 'คอสเพล', 'cos '] },\n""","")
rep("""      { id: 'movie', n: '🎬 หนัง/ซีรีส์', kw: ['หนัง', 'ซีรีส์', 'ซีรีย์', 'netflix', 'ภาพยนตร์'] }
    ];""","""      { id: 'movie', n: '🎬 หนัง/ซีรีส์', kw: ['หนัง', 'ซีรีส์', 'ซีรีย์', 'netflix', 'ภาพยนตร์'] },
      { id: 'vtuber', n: '📺 Vtuber/สตรีมเมอร์', kw: ['vtuber', 'วีทูบเบอร์', 'สตรีมเมอร์', 'ทวิช', 'twitch'] },
      { id: 'bl', n: '💞 ซีรีส์วาย/ด้อมคู่จิ้น', kw: ['ซีรีส์วาย', 'ซีรีย์วาย', 'คู่จิ้น', 'ชิป', 'bl '] },
      { id: 'fashion', n: '👗 แฟชั่น/ความงาม', kw: ['แฟชั่น', 'แต่งหน้า', 'เครื่องสำอาง', 'เสื้อผ้า', 'สกินแคร์'] },
      { id: 'book', n: '📚 นิยาย/หนังสือ', kw: ['นิยาย', 'หนังสือ', 'อ่านหนังสือ', 'นักเขียน'] },
      { id: 'meme', n: '😂 มีม/ตลก', kw: ['มีม', 'meme', 'ตลก', 'ฮา'] }
    ];
    // v2.178 chips สาย/ด้อม ใช้ซ้ำ (สมัคร / ตั้งค่า / ตอนโพสต์)
    function saiChipsHtml(selected, attr) { return SAI_LIST.map(x => `<button type="button" ${attr}="${x.id}" class="px-2.5 py-1 rounded-full text-[11px] border ${selected.includes(x.id) ? 'bg-sky-500/30 border-sky-400/60 text-white font-bold' : 'bg-slate-900/70 border-slate-700 text-slate-300'}">${x.n}</button>`).join(''); }
    function saiLabel(id) { const x = SAI_LIST.find(y => y.id === id); return x ? x.n : id; }
    // v2.178 จำกัดเนื้อหา 18+ ตามอายุที่ระบุตอนสมัคร (state.settings.dobSignup ล็อกครั้งเดียว แก้ภายหลังไม่ได้)
    function viewerIsAdult(cu) {
      try {
        cu = cu || (state.users || []).find(x => x.id === state.currentUserId); if (!cu) return false;
        if (cu.isSuperAdmin || String(cu.email || '').toLowerCase() === OWNER_EMAIL) return true;
        const bd = state.settings && state.settings.dobSignup;
        return Boolean(bd) && yukoAgeFromBirthday(bd) >= 18;
      } catch (e) { return false; }
    }
    window.__adultOk = window.__adultOk || new Set();
    function adultGate(p, cu, html) {
      if (!p || !p.adult || (cu && p.authorId === cu.id) || window.__adultOk.has(p.id)) return html;
      return `<div class="rounded-2xl border border-rose-400/40 bg-rose-500/10 p-5 text-center"><div class="text-3xl">🔞</div><div class="text-sm font-bold text-rose-200 mt-1">เนื้อหาสำหรับผู้ใหญ่ (18+)</div><div class="text-[11px] text-slate-300 mt-1">ผู้โพสต์ระบุว่าอาจมีภาพเปลือย/โป๊/รุนแรง</div><button type="button" data-adult-reveal="${p.id}" class="mt-3 px-4 py-2 rounded-full bg-rose-500 text-white text-xs font-bold">ฉันอายุ 18 ปีขึ้นไป แตะเพื่อดู</button></div>`;
    }
    document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-adult-reveal]'); if (!b) return; window.__adultOk.add(b.dataset.adultReveal); try { renderFeedPosts(); } catch (er) {} });""")
# picker in profile uses helper too
rep("""      box.innerHTML = SAI_LIST.map(x => `<button type="button" data-sai="${x.id}" class="px-2.5 py-1 rounded-full text-[11px] border ${mine.includes(x.id) ? 'bg-sky""","""      box.innerHTML = SAI_LIST.map(x => `<button type="button" data-sai="${x.id}" class="px-2.5 py-1 rounded-full text-[11px] border ${mine.includes(x.id) ? 'bg-sky""")
# ---------- canViewerSeePost
rep("""      const priv = p.privacy || 'public';
      const isAdmin = Boolean(cu && (cu.isSuperAdmin""","""      const priv = p.privacy || 'public';
      if (p.adult && !(cu && p.authorId === cu.id) && !viewerIsAdult(cu)) return false; // v2.178 ผู้ใช้อายุต่ำกว่า 18/ไม่ทราบอายุ ไม่เห็นโพสต์ 18+
      const isAdmin = Boolean(cu && (cu.isSuperAdmin""")
# ---------- render gate + chips
rep("            ${mediaHtml}${audioHtmlOf(p)}\n","            ${adultGate(p, cu, mediaHtml + audioHtmlOf(p))}\n")
rep("""${timeStr} • ${p.tag === 'ขายของ' ?""","""${timeStr} • ${p.adult ? '<span class="px-1.5 py-0.5 rounded-full bg-rose-500 text-white font-extrabold mr-1">🔞 18+</span>' : ''}${(Array.isArray(p.sai) ? p.sai.slice(0, 3) : []).map(i => '<span class="px-1.5 py-0.5 rounded-full bg-violet-500/20 text-violet-200 mr-1">' + escapeHtml(saiLabel(i)) + '</span>').join('')}${p.tag === 'ขายของ' ?""")
# ---------- composer UI
rep("""                <label id="feedMemeWrap" class="hidden""","""                <button type="button" id="btnFeedSai" class="h-9 px-3 rounded-xl bg-slate-800 hover:bg-violet-500/20 border border-slate-600/70 text-violet-200 text-[11px] font-semibold inline-flex items-center gap-1 transition"><span>🏷️</span><span id="feedSaiLabel">สาย/ด้อม</span></button>
                <label id="feedAdultWrap" class="hidden h-9 px-3 rounded-xl bg-rose-500/15 border border-rose-400/40 text-rose-200 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"><input id="feedAdultChk" type="checkbox" class="accent-rose-500"><span>🔞 เนื้อหา 18+</span></label>
                <label id="feedMemeWrap" class="hidden""")
rep("""                <select id="feedComposerPrivacy" class="h-9""","""                <div id="feedSaiPanel" class="hidden basis-full flex flex-wrap gap-1.5 p-2 rounded-xl bg-slate-900/70 border border-slate-700"></div>
                <select id="feedComposerPrivacy" class="h-9""")
# publish: sai + adult
rep("""        text: txt,
        location: (typeof activeFeedCheckin !== 'undefined' && activeFeedCheckin) ? activeFeedCheckin : '',""","""        text: txt,
        sai: (window.__feedSai || []).slice(0, 3),
        adult: Boolean(document.getElementById('feedAdultChk')?.checked && viewerIsAdult()),
        location: (typeof activeFeedCheckin !== 'undefined' && activeFeedCheckin) ? activeFeedCheckin : '',""")
rep("      try { notifyMentions(txt, postId); } catch (e) {}\n      if (pendingFeedAudio &&","      try { notifyMentions(txt, postId); } catch (e) {}\n      try { window.__feedSai = []; const ac = document.getElementById('feedAdultChk'); if (ac) ac.checked = false; if (window.yukoSaiComposerSync) window.yukoSaiComposerSync(); } catch (e) {}\n      if (pendingFeedAudio &&")
# composer wiring + signup chips + migration
rep("    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน + เอฟเฟกต์โผล่ของการ์ด","""    // v2.178 composer: เลือกสาย/ด้อมของโพสต์ + ช่อง 18+ (เฉพาะผู้ใหญ่) ; สมัคร: เลือกสาย ; ย้ายอายุเดิมเป็น dobSignup
    (function saiAndAdultUi() {
      window.__feedSai = window.__feedSai || [];
      function sync() {
        const pn = document.getElementById('feedSaiPanel'), lb = document.getElementById('feedSaiLabel');
        if (pn) pn.innerHTML = saiChipsHtml(window.__feedSai, 'data-fsai');
        if (lb) lb.textContent = window.__feedSai.length ? ('สาย: ' + window.__feedSai.map(i => saiLabel(i).replace(/^\\S+\\s/, '')).slice(0, 2).join(', ')) : 'สาย/ด้อม';
        const aw = document.getElementById('feedAdultWrap'); if (aw) aw.classList.toggle('hidden', !viewerIsAdult());
      }
      window.yukoSaiComposerSync = sync;
      document.addEventListener('click', (e) => {
        const t = e.target; if (!t || !t.closest) return;
        if (t.closest('#btnFeedSai')) { const pn = document.getElementById('feedSaiPanel'); if (pn) { sync(); pn.classList.toggle('hidden'); } return; }
        const b = t.closest('[data-fsai]'); if (b) { const a = window.__feedSai, i = a.indexOf(b.dataset.fsai); if (i >= 0) a.splice(i, 1); else if (a.length < 3) a.push(b.dataset.fsai); else showToast('เลือกได้สูงสุด 3 สาย', 'warn'); sync(); return; }
        const r = t.closest('[data-rsai]'); if (r) { const a = window.__regSai = window.__regSai || [], i = a.indexOf(r.dataset.rsai); if (i >= 0) a.splice(i, 1); else a.push(r.dataset.rsai); const bx = document.getElementById('regSaiBox'); if (bx) bx.innerHTML = saiChipsHtml(a, 'data-rsai'); }
      });
      setInterval(() => { const aw = document.getElementById('feedAdultWrap'); if (aw) aw.classList.toggle('hidden', !viewerIsAdult()); }, 1500);
      function migrate() { try { const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || !state.settings || state.settings.dobSignup) return; const bd = cu.about && cu.about.birthday; if (bd && yukoAgeFromBirthday(bd) >= 0) { state.settings.dobSignup = bd; saveState(); } } catch (e) {} }
      setInterval(migrate, 4000); setTimeout(migrate, 1200);
      setTimeout(() => { const bx = document.getElementById('regSaiBox'); if (bx) bx.innerHTML = saiChipsHtml([], 'data-rsai'); }, 800);
      sync();
    })();
    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน + เอฟเฟกต์โผล่ของการ์ด""")
# signup UI field + save
rep("""            <input id="regWork" type="text" maxlength="80\"""","""            <div class="mb-2"><label class="block text-xs text-slate-300 mb-1">สาย / ด้อมที่สนใจ (เลือกได้หลายอัน ภายหลังแก้ไขได้ในโปรไฟล์)</label><div id="regSaiBox" class="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto"></div></div>
            <input id="regWork" type="text" maxlength="80\"""")
rep("try { state.settings = state.settings || {}; state.settings.userAge = String(regAge); } catch (e) {}","try { state.settings = state.settings || {}; state.settings.userAge = String(regAge); state.settings.dobSignup = regBirthday; state.settings.userSai = (window.__regSai || []).slice(0, 8); window.__regSai = []; } catch (e) {}")
rep("try { state.settings = state.settings || {}; state.settings.userAge = String(a); } catch (e) {}","try { state.settings = state.settings || {}; state.settings.userAge = String(a); if (!state.settings.dobSignup) state.settings.dobSignup = bd; } catch (e) {}")
# mirror + import
rep("mtype: p.media ? String(p.media.type || '') : '', msrc: img, vurl,","mtype: p.media ? String(p.media.type || '') : '', msrc: img, vurl, ...(p.adult ? { adult: true } : {}), ...((Array.isArray(p.sai) && p.sai.length) ? { sai: p.sai.slice(0, 3) } : {}),")
rep("const sig = [priv, p.text, p.location, p.tag,","const sig = [priv, p.adult ? 1 : 0, (p.sai || []).join(','), p.text, p.location, p.tag,")
rep("        if (window.YUKO_BANNED && window.YUKO_BANNED[m.authorUid]) return false;\n        let u = (state.users","        if (window.YUKO_BANNED && window.YUKO_BANNED[m.authorUid]) return false;\n        if (m.adult === true && !viewerIsAdult()) return false; // v2.178\n        let u = (state.users")
rep("text: m.text || '', location: m.location || '', taggedUsers: [], media, ts:","text: m.text || '', location: m.location || '', taggedUsers: [], adult: m.adult === true, sai: Array.isArray(m.sai) ? m.sai.filter(x => typeof x === 'string' && /^[a-z]{2,12}$/.test(x)).slice(0, 3) : [], media, ts:")
a="    const APP_CHANGELOG = [\n"
s=s.replace(a,a+"      { v: '2.178.0', date: '2026-12-20', pub: ['จำกัดเนื้อหา 18+: ผู้โพสต์ติ๊ก 🔞 เนื้อหา 18+ ได้ (เฉพาะผู้ที่อายุ 18 ขึ้นไปจากวันเกิดตอนสมัคร) คนอายุต่ำกว่า 18 หรือไม่ทราบอายุจะไม่เห็นโพสต์นั้นเลย ผู้ใหญ่ต้องกดยืนยันก่อนดู', 'เลือก สาย/ด้อม ได้ตั้งแต่สมัคร และเลือกสายของโพสต์ตอนโพสต์ (สูงสุด 3) แก้สายของตัวเองได้ในโปรไฟล์'], items: ['viewerIsAdult/adultGate/settings.dobSignup ล็อก','mirror adult/sai ไปกับโพสต์ + importPostDoc กรอง','SAI_LIST เพิ่ม vtuber/bl/fashion/book/meme + saiChipsHtml'] },\n")
open(p,'w',encoding='utf-8').write(s)
