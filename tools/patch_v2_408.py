p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("const APP_VERSION = '2.407.0';","const APP_VERSION = '2.408.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.408.0', date: '2026-12-22', pub: ['🎖️ แก้ยศไม่ตรงกันในแต่ละหน้า: ตอนนี้ทุกที่ (ฟีด คอมเมนต์ โปรไฟล์ตัวเอง/คนอื่น หน้าจัดการสมาชิก ป้ายยศกดดูได้) อ่านยศจากที่เดียวกันบน Cloud และใช้ชื่อ ไอคอน สีชุดเดียวกัน — ตั้งยศให้ใครแล้วเห็นตรงกันทุกหน้า ทุกเครื่อง ภายในไม่กี่วินาที', '🔄 ยศของคนอื่นโหลดทันทีที่ล็อกอิน Cloud (เดิมรอให้บัญชีซิงก์ก่อน เครื่องที่ยังไม่ซิงก์จึงไม่เห็นยศใคร)'], dev: ['window.rwRankOf(uid) แหล่งเดียว: ตัวเอง = YukoCloud.myRole, คนอื่น = YUKO_RANKS (roles onSnapshot) + owner จาก verified; rwRankLabel(uid); rankPill ใช้ rwRankOf', 'roles listener เริ่มตอน yukocloud:auth/linked/ทันทีถ้ามี C.user (เดิม linked เท่านั้น) + re-render โปรไฟล์/หน้าจัดการ; pfTimelineRoleBadge, myStaff (ป้ายกดดู), currentUserRoleBadge/mobileRoleLabel, รายชื่อผู้ใช้เก่า ใช้ยศ Cloud แทน u.role ในเครื่อง (legacy local role ไม่ใช่ยศแล้ว)', 'ชื่อยศรวมชุดเดียว: moderator 🧹 ผู้ดูแล (เดิม 🔧/🧹 ปนกัน), owner = 👑 ผู้ก่อตั้ง; STAFF สี/ชื่ออิง RANK_UI ครบ 6 ยศ'], items: [] },\n")
rep("moderator: ['🔧 ผู้ดูแล', '#8b5cf6', '#fff']","moderator: ['🧹 ผู้ดูแล', '#8b5cf6', '#fff']")
rep("    function rankPill(uid, compact) {\n      let r = window.YUKO_RANKS[uid]; if (!r && window.YUKO_VERIFIED[uid] && window.YUKO_VERIFIED[uid].label === 'เจ้าของระบบ') r = 'owner';",
"""    window.RW_RANK_UI = RANK_UI;
    window.rwRankOf = function (uid) { try { if (!uid) return ''; const C = window.YukoCloud; if (C && C.user && C.user.uid === uid && C.myRole && RANK_UI[C.myRole]) return C.myRole; let r = (window.YUKO_RANKS || {})[uid]; if (!r && window.YUKO_VERIFIED && window.YUKO_VERIFIED[uid] && window.YUKO_VERIFIED[uid].label === 'เจ้าของระบบ') r = 'owner'; return RANK_UI[r] ? r : ''; } catch (e) { return ''; } };
    window.rwRankLabel = function (uid) { const r = window.rwRankOf(uid); return r ? RANK_UI[r][0] : ''; };
    function rankPill(uid, compact) {
      let r = window.rwRankOf(uid);""")
rep("""      let rankUnsub = null; // v2.108.0 ยศของทีมงาน (เจ้าของ/แอดมิน/ผู้ดูแล) — อ่านเฉพาะบทบาทพิเศษ
      window.addEventListener('yukocloud:linked', () => {
        if (rankUnsub || !C.db) return;""","""      let rankUnsub = null; // v2.108.0 ยศของทีมงาน — v2.408 เริ่มทันทีที่ล็อกอิน Cloud (ไม่ต้องรอซิงก์)
      const startRanks = () => {
        if (rankUnsub || !C.db || !C.user) return;""")
rep("""          const m = {}; sn.forEach(d => { const r = (d.data() || {}).role; if (r) m[d.id] = r; }); window.YUKO_RANKS = m;
          try { window.dispatchEvent(new Event('yukocloud:verified')); } catch (e) {} try { renderFeedPosts(); } catch (e) {}
        }, () => {});
      });""","""          const m = {}; sn.forEach(d => { const r = (d.data() || {}).role; if (r) m[d.id] = r; }); window.YUKO_RANKS = m;
          try { window.dispatchEvent(new Event('yukocloud:verified')); } catch (e) {} try { renderFeedPosts(); } catch (e) {}
          ['renderProfileTimeline', 'renderUsersTab', 'renderMenuHub'].forEach(fn => { try { if (typeof window[fn] === 'function') window[fn](); } catch (e) {} });
          try { if (typeof renderRoster === 'function' && !document.getElementById('cloudAdminModal').classList.contains('hidden')) renderRoster(); } catch (e) {}
        }, () => { rankUnsub = null; });
      };
      ['yukocloud:linked', 'yukocloud:auth', 'yukocloud:role'].forEach(ev => window.addEventListener(ev, () => setTimeout(startRanks, 30)));
      setTimeout(startRanks, 1500); { let n = 0; const iv = setInterval(() => { if (rankUnsub || ++n > 40) { clearInterval(iv); return; } startRanks(); }, 3000); }""")
rep("          roleEl.textContent = isOwner ? '👑 ผู้ก่อตั้ง · Founder' : (cu.role === 'admin' ? 'Admin' : 'Member');",
    "          const __C = window.YukoCloud; const __r = window.rwRankOf ? window.rwRankOf((__C && __C.user && __C.user.uid) || cu.cloudUid) : ''; roleEl.textContent = (isOwner || __r === 'owner') ? '👑 ผู้ก่อตั้ง · Founder' : (__r && window.RW_RANK_UI ? window.RW_RANK_UI[__r][0] : '👤 สมาชิก');")
rep("      document.getElementById('mobileRoleLabel').textContent = !cur ? 'เข้าสู่ระบบ' : (cur.role === 'admin' ? 'Admin' : cur.role === 'guest' ? 'Guest' : 'Member');",
    "      const __rl = cur && window.rwRankLabel ? window.rwRankLabel(cur.cloudUid || (window.YukoCloud && window.YukoCloud.user && window.YukoCloud.user.uid)) : '';\n      document.getElementById('mobileRoleLabel').textContent = !cur ? 'เข้าสู่ระบบ' : (__rl || (cur.role === 'guest' ? 'Guest' : 'สมาชิก'));")
rep("      document.getElementById('currentUserRoleBadge').textContent = cur ? (ROLE_LABELS[cur.role] || cur.role) : 'ผู้เยี่ยมชม';",
    "      document.getElementById('currentUserRoleBadge').textContent = cur ? (__rl || (cur.isSuperAdmin ? '👑 ผู้ก่อตั้ง' : '👤 สมาชิก')) : 'ผู้เยี่ยมชม';")
rep("<div class=\"text-[11px] text-sky-300 mt-0.5\">${u.isSuperAdmin ? 'ผู้ก่อตั้ง (Founder)' : (ROLE_LABELS[u.role] || u.role)}",
    "<div class=\"text-[11px] text-sky-300 mt-0.5\">${u.isSuperAdmin ? '👑 ผู้ก่อตั้ง' : ((window.rwRankLabel && window.rwRankLabel(u.cloudUid)) || '👤 สมาชิก')}")
# STAFF/myStaff → ครบ 6 ยศจาก RANK_UI
rep("const r = (C && C.myRole) || (cu && cu.role); return r === 'admin' ? STAFF[1] : (r === 'moderator' ? STAFF[2] : null); } catch (e) { return null; } }",
    "const r = window.rwRankOf ? window.rwRankOf(C && C.user && C.user.uid) : ''; if (r === 'owner') return STAFF[0]; if (r === 'admin') return STAFF[1]; if (r === 'moderator') return STAFF[2]; const X = { manager: ['📋', 'ผู้จัดการ', '#38bdf8', '#6366f1', 'ดูแลการ์ดไอเท็มและตลาด'], streamer: ['🎥', 'สตรีมเมอร์', '#f87171', '#f97316', 'ไลฟ์สดและสร้างคอนเทนต์'], vtuber: ['🎭', 'วีทูปเบอร์', '#c084fc', '#22d3ee', 'วีทูปเบอร์ประจำ RealWorld'] }[r]; return X ? { k: r, ic: X[0], n: X[1], c: X[2], c2: X[3], d: X[4] } : null; } catch (e) { return null; } }")
open(p,'w',encoding='utf-8').write(s)
