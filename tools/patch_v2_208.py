p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)

# 1) banner + about card in member profile
rep('      <div id="mpStatsRow" class=','      <div id="mpReqBanner" class="hidden mx-5 mb-3 rounded-2xl p-3 shrink-0" style="background:linear-gradient(135deg,rgba(16,185,129,.22),rgba(14,165,233,.18));border:1px solid rgba(52,211,153,.45)"></div>\n      <div id="mpAbout" class="hidden mx-5 mb-3 rounded-2xl p-3 shrink-0 text-xs text-slate-200 space-y-1.5" style="background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)"></div>\n      <div id="mpStatsRow" class=')
rep("frBtn.textContent = fst === 'friends' ? '✓ เพื่อน' : (fst === 'sent' ? 'รอตอบรับ' : (fst === 'received' ? 'ยืนยันเพื่อน' : '+ เพิ่มเพื่อน'));",
"frBtn.textContent = fst === 'friends' ? '✓ เพื่อน' : (fst === 'sent' ? 'รอตอบรับ' : (fst === 'received' ? '✅ ยอมรับเพื่อน' : '+ เพิ่มเพื่อน'));\n          frBtn.className = fst === 'received' ? 'px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition rw-jelly' : 'px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold transition';")
rep("        if (cBtn) cBtn.classList.remove('hidden');\n      }\n","        if (cBtn) cBtn.classList.remove('hidden');\n      }\n      try { window.rwMpExtra && window.rwMpExtra(target, cu); } catch (e) {}\n")

mod = r"""    // ===== v2.208 โปรไฟล์: ปุ่มรับเพื่อน + การ์ดข้อมูลสมาชิกใหม่ + เช็กลิสต์โปรไฟล์ของฉัน + แผงจัดการผู้ใช้ย้อนกลับได้ =====
    window.rwMpExtra = function (t, cu) {
      const bn = document.getElementById('mpReqBanner'), ab = document.getElementById('mpAbout');
      const me = cu && t && cu.id === t.id; const nm = escapeHtml(t.displayName || t.username || 'เขา');
      if (bn) {
        const fst = (cu && !me) ? getFriendStatus(cu, t.id) : 'none';
        if (fst === 'received') {
          bn.classList.remove('hidden');
          bn.innerHTML = '<div class="text-sm font-bold text-white">🤝 ' + nm + ' ขอเป็นเพื่อนกับคุณ</div><div class="text-[11px] text-emerald-100/80 mt-0.5">กดยอมรับเพื่อเป็นเพื่อนกันและแชตได้ทันที</div><div class="flex gap-2 mt-2.5"><button type="button" data-mpreq="accept" class="flex-1 py-2.5 rounded-xl bg-emerald-500 text-slate-950 text-sm font-bold rw-jelly">✅ ยอมรับ</button><button type="button" data-mpreq="decline" class="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-sm font-bold">ลบคำขอ</button></div>';
        } else if (fst === 'sent') {
          bn.classList.remove('hidden');
          bn.innerHTML = '<div class="text-xs text-emerald-100">⏳ ส่งคำขอเป็นเพื่อนถึง ' + nm + ' แล้ว รอเขากดยอมรับค่ะ</div>';
        } else { bn.classList.add('hidden'); bn.innerHTML = ''; }
      }
      if (ab) {
        const bio = String(t.bio || '').trim(), likes = String(t.likes || '').trim(), work = String(t.work || '').trim();
        const hasAv = !!(t.avatar && !/^data:image\/svg/.test(t.avatar)), hasCv = !!t.coverPhoto;
        const joined = yukoJoinedText(t);
        if (!bio && !likes && !work && !hasAv && !hasCv) {
          ab.classList.remove('hidden');
          ab.innerHTML = '<div class="text-sm font-bold text-white">🌱 สมาชิกใหม่ของ RealWorld</div><div class="text-slate-300">' + nm + ' เพิ่งเข้ามา ยังไม่ได้ตั้งรูปและข้อมูลส่วนตัว' + (me ? '' : ' — ทักทายเป็นคนแรกได้เลย 👋') + '</div>' + (joined ? '<div class="text-[11px] text-slate-400">' + escapeHtml(joined) + '</div>' : '');
        } else if (bio || likes || work) {
          ab.classList.remove('hidden');
          ab.innerHTML = (bio ? '<div class="text-sm text-white whitespace-pre-wrap">' + escapeHtml(bio) + '</div>' : '') + (work ? '<div>💼 ' + escapeHtml(work) + '</div>' : '') + (likes ? '<div>❤️ ชอบ: ' + escapeHtml(likes) + '</div>' : '');
        } else { ab.classList.add('hidden'); ab.innerHTML = ''; }
      }
    };
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-mpreq]'); if (!b) return;
      const id = activeMemberProfileId; if (!id) return;
      performFriendAction(b.dataset.mpreq === 'accept' ? 'accept' : 'decline', id);
      openMemberProfile(id, true);
    });
    window.rwProfComplete = function () {
      try {
        const host = document.getElementById('pfCompleteCard'); if (!host) return;
        const cu = (state.users || []).find(x => x.id === state.currentUserId);
        if (!cu) { host.classList.add('hidden'); return; }
        const dk = 'rw_pc_dis_' + cu.id; let dis = 0; try { dis = Number(localStorage.getItem(dk) || 0); } catch (e) {}
        const av = cu.avatar || (state.settings && state.settings.userAvatar) || '', cv = cu.coverPhoto || (state.settings && state.settings.userCover) || '';
        const items = [
          { ok: !!(av && !/^data:image\/svg/.test(av)), t: '📸 รูปโปรไฟล์', a: 'av' },
          { ok: !!cv, t: '🖼️ รูปปก', a: 'cv' },
          { ok: !!String(cu.bio || '').trim(), t: '✍️ แนะนำตัวสั้นๆ', a: 'info' },
          { ok: !!(String(cu.likes || '').trim() || String(cu.work || '').trim()), t: '❤️ สิ่งที่ชอบ/งาน', a: 'info' }
        ];
        const done = items.filter(i => i.ok).length;
        if (done === items.length || (dis && Date.now() - dis < 86400000)) { host.classList.add('hidden'); host.innerHTML = ''; return; }
        const pct = Math.round(done / items.length * 100);
        host.classList.remove('hidden');
        host.innerHTML = '<div class="rounded-2xl p-3.5" style="background:linear-gradient(135deg,rgba(99,102,241,.22),rgba(236,72,153,.16));border:1px solid rgba(165,180,252,.35)"><div class="flex items-start justify-between gap-2"><div><div class="text-sm font-bold text-white">✨ ทำโปรไฟล์ให้น่ารู้จัก</div><div class="text-[11px] text-slate-300 mt-0.5">คนที่มีรูปและข้อมูลครบ จะมีเพื่อนมาทักเยอะกว่า</div></div><button type="button" data-pcx="dis" class="text-slate-400 text-xs px-1">ไว้ทีหลัง</button></div><div class="h-2 rounded-full bg-white/10 mt-2.5 overflow-hidden"><div style="width:' + pct + '%;height:100%;background:linear-gradient(90deg,#60a5fa,#f472b6)"></div></div><div class="flex flex-wrap gap-1.5 mt-2.5">' + items.map(i => '<button type="button" data-pcx="' + i.a + '" class="px-3 py-1.5 rounded-full text-xs font-bold rw-jelly ' + (i.ok ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30' : 'bg-white text-slate-900') + '">' + (i.ok ? '✓ ' : '+ ') + i.t + '</button>').join('') + '</div></div>';
      } catch (e) {}
    };
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-pcx]'); if (!b) return; const a = b.dataset.pcx;
      if (a === 'av') document.getElementById('pfAvatarInput')?.click();
      else if (a === 'cv') document.getElementById('pfCoverInput')?.click();
      else if (a === 'info') { if (typeof openProfileModal === 'function') openProfileModal(); }
      else if (a === 'dis') { const cu = (state.users || []).find(x => x.id === state.currentUserId); try { if (cu) localStorage.setItem('rw_pc_dis_' + cu.id, String(Date.now())); } catch (er) {} window.rwProfComplete(); }
    });
    // แผงจัดการผู้ใช้: ปุ่ม ✕ / แตะพื้นหลัง / ปุ่มย้อนกลับของเครื่อง / Esc ปิดได้ และปิดแล้วกลับมาหน้าโปรไฟล์คนนั้น
    (function () {
      const m = document.getElementById('cloudAdminModal'); if (!m || !window.MutationObserver) return;
      let pushed = false;
      const closeIt = () => m.classList.add('hidden');
      new MutationObserver(() => {
        const vis = !m.classList.contains('hidden');
        if (vis && !pushed) { pushed = true; try { history.pushState({ adm: 1 }, ''); } catch (e) {} }
        else if (!vis) {
          if (pushed) { pushed = false; try { if (history.state && history.state.adm) history.back(); } catch (e) {} }
          const back = window.__rwAdmFrom; window.__rwAdmFrom = null;
          if (back) setTimeout(() => { try { openMemberProfile(back); } catch (e) {} }, 350);
        }
      }).observe(m, { attributes: true, attributeFilter: ['class'] });
      window.addEventListener('popstate', () => { if (pushed && !m.classList.contains('hidden')) { pushed = false; closeIt(); } });
      m.addEventListener('click', (e) => { if (e.target === m) closeIt(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !m.classList.contains('hidden')) closeIt(); });
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]

# 2) manage button: delay open so history.back() of profile finishes first, remember who to return to
rep("""      document.getElementById('memberProfileModal')?.classList.add('hidden');
      try { const _C = window.YukoCloud; Promise.resolve(_C.openAdminPanel()).then(() => window.yukoAdminFocus && window.yukoAdminFocus(mb.dataset.name || '')); } catch (er) {}""",
"""      window.__rwAdmFrom = activeMemberProfileId;
      document.getElementById('memberProfileModal')?.classList.add('hidden');
      setTimeout(() => { try { const _C = window.YukoCloud; Promise.resolve(_C.openAdminPanel()).then(() => window.yukoAdminFocus && window.yukoAdminFocus(mb.dataset.name || '')); } catch (er) {} }, 300);""")

# 3) own profile card slot + trigger
rep('          <div id="pfMyStories" class="hidden mt-4 px-3"></div>','          <div id="pfCompleteCard" class="hidden mt-4 px-3"></div>\n          <div id="pfMyStories" class="hidden mt-4 px-3"></div>')
rep("    function rwProfRing() {\n      try { rwMyStories(); } catch (e) {}","    function rwProfRing() {\n      try { rwMyStories(); } catch (e) {}\n      try { window.rwProfComplete && window.rwProfComplete(); } catch (e) {}")

rep("const APP_VERSION = '2.207.0';","const APP_VERSION = '2.208.0';")
rep("      { v: '2.207.0',","      { v: '2.208.0', date: '2026-12-20', how: ['เปิดโปรไฟล์คนที่ขอเป็นเพื่อนเรา → มีกล่องเขียวขึ้นมาให้กด ยอมรับ หรือ ลบคำขอ ทันที', 'โปรไฟล์สมาชิกใหม่ที่ยังว่าง → โชว์การ์ดสมาชิกใหม่ ส่วนคนที่ใส่ข้อมูลแล้วโชว์ไบโอ/งาน/สิ่งที่ชอบ', 'หน้าโปรไฟล์ของฉัน → การ์ดเช็กลิสต์ชวนอัปรูปโปรไฟล์ รูปปก ไบโอ (กดทีละข้อได้ ปิดไว้ทีหลังได้)', 'แผงจัดการผู้ใช้ปิดได้ด้วย ✕ แตะพื้นหลัง ปุ่มย้อนกลับของเครื่อง และปิดแล้วกลับหน้าโปรไฟล์คนเดิม'], pub: ['รับเพื่อนจากหน้าโปรไฟล์ได้ง่ายขึ้น และชวนสมาชิกใหม่ตกแต่งโปรไฟล์'], items: ['rwMpExtra #mpReqBanner #mpAbout', 'rwProfComplete #pfCompleteCard', 'cloudAdminModal history/backdrop/Esc + __rwAdmFrom'] },\n      { v: '2.207.0',")
open(p,'w',encoding='utf-8').write(s)
