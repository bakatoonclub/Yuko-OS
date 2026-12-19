"""v2.90.4 — ค้นหาเพื่อนบน Cloud ด้วยชื่อ (ขึ้นต้น/ทั้งคำ) และ @username — python3 tools/patch_v2_90_4.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

rep("""          renamedAt: Number(u.renamedAt || 0), // v2.88.3""", """          renamedAt: Number(u.renamedAt || 0), // v2.88.3
          nameLower: String(u.displayName || u.username || '').trim().toLowerCase().slice(0, 80), // v2.90.4 ใช้ค้นหาเพื่อน
          nameKeys: Array.from(new Set(String(u.displayName || '').toLowerCase().split(/\\s+/).filter(Boolean).concat([String(u.username || '').toLowerCase()]).filter(Boolean))).slice(0, 8),""")

rep("""      C.findByUsername = async function (un) {""", """      // v2.90.4 ค้นหาคนบน Cloud: ชื่อขึ้นต้นด้วย / ตรงทั้งคำ (ชื่อหรือนามสกุล) / @username ขึ้นต้นด้วย
      C.searchPeople = async function (raw) {
        const q = String(raw || '').trim().toLowerCase().replace(/^@/, '');
        const me = myUid();
        if (!me || q.length < 2 || !C.db) return [];
        const col = C.db.collection('users');
        const end = q + '\\uf8ff';
        const runs = [
          col.where('nameLower', '>=', q).where('nameLower', '<=', end).limit(10).get(),
          col.where('username', '>=', q).where('username', '<=', end).limit(10).get(),
          col.where('nameKeys', 'array-contains', q).limit(10).get()
        ];
        const uids = [];
        for (const r of await Promise.allSettled(runs)) {
          if (r.status !== 'fulfilled') { fsErr(r.reason); continue; }
          r.value.forEach(d => { if (d.id !== me && !uids.includes(d.id)) uids.push(d.id); });
        }
        const out = [];
        for (const uid of uids.slice(0, 12)) { try { out.push(await localUserForUid(uid, true)); } catch (e) {} }
        return out;
      };
      C.findByUsername = async function (un) {""")

rep("""      const q = String(document.getElementById('pymkSearchInput')?.value || '').trim().toLowerCase().replace(/^@/, '');
      if (!/^[a-z0-9._]{3,20}$/.test(q) || !window.YukoCloud || !window.YukoCloud.findByUsername) return;
      __pymkCloudT = setTimeout(async () => {
        try {
          const before = (state.users || []).length;
          const u = await window.YukoCloud.findByUsername(q);
          const cur = String(document.getElementById('pymkSearchInput')?.value || '').trim().toLowerCase().replace(/^@/, '');
          if (u && cur === q) {""", """      const q = String(document.getElementById('pymkSearchInput')?.value || '').trim().toLowerCase().replace(/^@/, '');
      if (q.length < 2 || !window.YukoCloud || !window.YukoCloud.searchPeople) return;
      __pymkCloudT = setTimeout(async () => {
        try {
          const before = (state.users || []).length;
          const found = await window.YukoCloud.searchPeople(q); // v2.90.4 ชื่อ/นามสกุล/@username
          const cur = String(document.getElementById('pymkSearchInput')?.value || '').trim().toLowerCase().replace(/^@/, '');
          if (found.length && cur === q) {""")

# same for "see all members" modal search
rep("""    document.getElementById('allMembersSearchInput')?.addEventListener('input', renderAllMembersModal);""",
"""    document.getElementById('allMembersSearchInput')?.addEventListener('input', renderAllMembersModal);
    let __amCloudT = 0; // v2.90.4
    document.getElementById('allMembersSearchInput')?.addEventListener('input', () => {
      clearTimeout(__amCloudT);
      const q = String(document.getElementById('allMembersSearchInput')?.value || '').trim();
      if (q.length < 2 || !window.YukoCloud || !window.YukoCloud.searchPeople) return;
      __amCloudT = setTimeout(async () => {
        try {
          const found = await window.YukoCloud.searchPeople(q);
          if (found.length && String(document.getElementById('allMembersSearchInput')?.value || '').trim() === q) { try { saveState(); } catch (e) {} renderAllMembersModal(); }
        } catch (e) {}
      }, 600);
    });""")

rep("""    const APP_VERSION = '2.90.3';""", """    const APP_VERSION = '2.90.4';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.90.4', date: '2026-12-20', items: ['ช่องค้นหาเพื่อนค้นจาก Cloud ได้แล้ว: พิมพ์ชื่อ (ขึ้นต้นของชื่อ หรือชื่อ/นามสกุลเต็มคำ) หรือ @username อย่างน้อย 2 ตัวอักษร จะเจอสมาชิกทุกคนในระบบแม้อยู่คนละเครื่อง (สมาชิกที่ยังไม่อัปเดตแอปค้นได้ด้วย @username)'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.90.4')
