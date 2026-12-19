"""v2.90.8 — ค้นหาคนไม่เจอ + เปิดโปรไฟล์เพื่อนไม่ขึ้นข้อมูลล่าสุด — python3 tools/patch_v2_90_8.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

rep("const APP_VERSION = '2.90.7';", "const APP_VERSION = '2.90.8';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.90.8', date: '2026-12-20', items: ['แก้ค้นหาเพื่อนไม่เจอ: ค้นได้ทั้งชื่อ นามสกุล และ @username แม้บัญชีเก่า (เดิมบัญชีที่ยังไม่เคยซิงก์ใหม่จะหาด้วยชื่อไม่เจอ) และบัญชีของคุณจะถูกอัปเดตให้ค้นเจออัตโนมัติ', 'แก้เปิดโปรไฟล์เพื่อนแล้วข้อมูลไม่ขึ้น: ดึงรูป ปก ชื่อ และไบโอล่าสุดจาก Cloud ทุกครั้งที่เปิด'] },\n")

# 1) ค้นหา: เพิ่ม fallback สแกนสมาชิกล่าสุด 200 คน กรองฝั่งเครื่อง (รองรับโปรไฟล์เก่าที่ไม่มี nameLower)
rep("""        const uids = [];
        for (const r of await Promise.allSettled(runs)) {
          if (r.status !== 'fulfilled') { fsErr(r.reason); continue; }
          r.value.forEach(d => { if (d.id !== me && !uids.includes(d.id)) uids.push(d.id); });
        }""",
"""        const uids = [];
        for (const r of await Promise.allSettled(runs)) {
          if (r.status !== 'fulfilled') { fsErr(r.reason); continue; }
          r.value.forEach(d => { if (d.id !== me && !uids.includes(d.id)) uids.push(d.id); });
        }
        if (uids.length < 12) { // v2.90.8 โปรไฟล์เก่าไม่มี nameLower → สแกนสมาชิกล่าสุดแล้วกรองในเครื่อง (ค้นกลางคำได้ด้วย)
          try {
            const snap = await col.orderBy('updatedAt', 'desc').limit(200).get();
            snap.forEach(d => {
              if (d.id === me || uids.includes(d.id)) return;
              const p = d.data() || {};
              const hay = [p.displayName, p.userCall, p.username, p.nameLower].map(x => String(x || '').toLowerCase()).join(' ');
              if (hay.includes(q)) uids.push(d.id);
            });
          } catch (e) { fsErr(e); }
        }""")

# 2) ดันโปรไฟล์ตัวเองขึ้นครั้งหนึ่งหลังล็อกอิน ให้มี nameLower/nameKeys
rep("""        if (pulledUid !== uid) { pulledUid = uid; reconcile(u, C.user).catch(() => {}); }
        if (profUid === uid) return;""",
"""        if (pulledUid !== uid) { pulledUid = uid; reconcile(u, C.user).catch(() => {}); setTimeout(() => { try { pushNow(); } catch (e) {} }, 6000); } // v2.90.8 อัปเดตคีย์ค้นหาให้บัญชีเก่า
        if (profUid === uid) return;""")

# 3) เปิดโปรไฟล์: ดึงข้อมูลล่าสุดจาก Cloud แล้ววาดใหม่
rep("""      document.getElementById('memberProfileModal')?.classList.remove('hidden');
      if (!skipCount && typeof renderFeedPosts === 'function') renderFeedPosts();
    }
""",
"""      document.getElementById('memberProfileModal')?.classList.remove('hidden');
      if (!skipCount && typeof renderFeedPosts === 'function') renderFeedPosts();
      // v2.90.8 ดึงรูป/ปก/ชื่อ/ไบโอล่าสุดจาก Cloud แล้ววาดซ้ำ (ครั้งเดียวต่อการเปิด)
      if (target.cloudUid && window.YukoCloud && window.YukoCloud.userForUid && !openMemberProfile.__busy) {
        openMemberProfile.__busy = true;
        window.YukoCloud.userForUid(target.cloudUid).then(() => {
          openMemberProfile.__busy = false;
          if (activeMemberProfileId === memberId) { try { saveState(); } catch (e) {} openMemberProfile(memberId, true); }
        }).catch(() => { openMemberProfile.__busy = false; });
      }
    }
""")
open(path, 'w', encoding='utf-8').write(s)
print('ok')
