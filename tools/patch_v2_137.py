"""v2.137.0 แก้บั๊กสมัครแล้วเป็นแอดมิน + ปุ่มแชร์ = ลิงก์ล้วน"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.136.0';", "const APP_VERSION = '2.137.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.137.0', date: '2026-12-20', pub: ['ปุ่มแชร์ชวนเพื่อนเหลือลิงก์ธรรมดาลิงก์เดียว กดแล้วแชร์/คัดลอกได้ทันที', 'ปรับปรุงความปลอดภัยของบัญชีสมาชิกใหม่'], items: ['แก้บั๊กความปลอดภัย: สมัครใหม่ต้องเป็น member/guest เท่านั้น (ล็อกค่า role ฝั่ง client, ไม่เชื่อ URL/ฟอร์ม/คำเชิญที่ระบุ admin)', 'ถอดรหัสเริ่มต้น bank/1234 (บัญชีเริ่มต้นไม่มีรหัสที่เดาได้อีก)', 'ถอนสิทธิ์แอดมินของบัญชีที่ไม่ใช่เจ้าของและไม่เคยถูกแต่งตั้งโดยแอดมิน (adminGrantedBy) ทุกครั้งที่เปิดแอป', 'ปุ่มชวนเพื่อน (ฟีด/โปรไฟล์/เมนู) แชร์ลิงก์แอปตรงๆ ผ่านเมนูแชร์ของเครื่อง หรือคัดลอกลิงก์'] },\n")
# 1) register: clamp role
rep("      const matchedInv = (state.invites || []).find(i => i.email.toLowerCase() === email && (!i.code || i.code === vcode));",
    "      const matchedInv = (state.invites || []).find(i => i.email.toLowerCase() === email && (!i.code || i.code === vcode));\n      const safeRole = ['member', 'guest'].includes(matchedInv && matchedInv.role) ? matchedInv.role : (role === 'guest' ? 'guest' : 'member'); // v2.137: สมัครเองเป็น admin ไม่ได้")
rep("        role: matchedInv ? matchedInv.role : role,\n        pwHash: await hashPassword(password),", "        role: safeRole,\n        pwHash: await hashPassword(password),")
rep("        perms: defaultPermsForRole(matchedInv ? matchedInv.role : role)\n      };\n      state.users.push(newUser);", "        perms: defaultPermsForRole(safeRole)\n      };\n      state.users.push(newUser);")
# 2) default bank password
rep("        hashPassword('1234').then(h => { state.users[0].pwHash = h; saveState(); });",
    "        hashPassword('x' + Math.random().toString(36) + Date.now()).then(h => { state.users[0].pwHash = h; saveState(); }); // v2.137: ไม่มีรหัสเริ่มต้นที่เดาได้")
# 3) grant marker
rep("          if (pkey === 'isAdmin' && u.perms[pkey]) u.role = 'admin';",
    "          if (pkey === 'isAdmin' && u.perms[pkey]) { u.role = 'admin'; u.adminGrantedBy = (getCurrentUser() || {}).id || 'admin'; }")
# 4) sanitize on boot
rep("      mergeMemberRegistryIntoState();\n      deduplicateUsers();\n      applyPermanentNameCacheToUsers();",
"""      mergeMemberRegistryIntoState();
      deduplicateUsers();
      applyPermanentNameCacheToUsers();
      // v2.137: ถอนแอดมินปลอม (ไม่ใช่เจ้าของ และไม่เคยถูกแอดมินแต่งตั้ง) — ฝั่ง Cloud ยังคุมด้วย Rules อยู่แล้ว
      try {
        (state.users || []).forEach(u => {
          const owner = u.isSuperAdmin && (u.id === 'u_nakanochan' || u.id === 'u_bank') || u.id === 'u_nakanochan' || u.id === 'u_bank' || String(u.email || '').toLowerCase() === OWNER_EMAIL;
          if (owner) return;
          if ((u.role === 'admin' || u.isSuperAdmin || (u.perms && u.perms.isAdmin)) && !u.adminGrantedBy) {
            u.role = (u.role === 'guest') ? 'guest' : 'member'; u.isSuperAdmin = false; u.perms = defaultPermsForRole(u.role);
          }
        });
      } catch (e) {}""")
# 5) share = plain link
rep("    document.getElementById('btnPfInviteFriend')?.addEventListener('click', () => openShareAppModal('register'));\n    document.getElementById('btnShareAppFeed')?.addEventListener('click', () => openShareAppModal('register'));",
"""    // v2.137: แชร์ลิงก์ธรรมดาลิงก์เดียว (สมัคร/ล็อกอินที่หน้าแรกของแอป)
    window.quickShareApp = async function () {
      const url = BASE_PUBLIC_APP_URL;
      try { if (navigator.share) { await navigator.share({ title: 'Yuko OS', url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(url); showToast('คัดลอกลิงก์แล้ว ส่งให้เพื่อนได้เลยค่ะ', 'success'); }
      catch (e) { window.prompt('คัดลอกลิงก์นี้ส่งให้เพื่อน', url); }
    };
    document.getElementById('btnPfInviteFriend')?.addEventListener('click', () => window.quickShareApp());
    document.getElementById('btnShareAppFeed')?.addEventListener('click', () => window.quickShareApp());""")
rep("          const sm = document.getElementById('shareAppModal');\n          if (sm) sm.classList.remove('hidden');\n          else document.getElementById('btnShareAppFeed')?.click();",
    "          window.quickShareApp();")
open(path, 'w', encoding='utf-8').write(s)
