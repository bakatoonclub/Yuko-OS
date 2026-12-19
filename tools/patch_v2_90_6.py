"""v2.90.6 — แก้การเพิ่มเพื่อนข้ามเครื่องไม่ซิงก์: เขียน friendships ตรงโดยไม่ต้องอ่านก่อน (กฎ Firestore ตรวจสิทธิ์เอง) — python3 tools/patch_v2_90_6.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

rep("""        const ref = C.db.collection('friendships').doc(pairId(uid, t));
        let cur = null;
        try { const s = await ref.get(); cur = s.exists ? s.data() : null; } catch (e) { cur = null; }
        try {
          if (action === 'add') {
            if (!cur) await ref.set({ users: [uid, t], from: uid, to: t, status: 'pending', createdAt: Date.now(), updatedAt: Date.now() });
            else if (cur.status === 'pending' && cur.to === uid) await ref.update({ status: 'accepted', updatedAt: Date.now() });
          } else if (action === 'accept') {
            if (cur && cur.status === 'pending' && cur.to === uid) await ref.update({ status: 'accepted', updatedAt: Date.now() });
          } else if (action === 'cancel' || action === 'decline' || action === 'unfriend') {
            if (cur) await ref.delete();
          }
          return true;
        } catch (e) { fsErr(e); return false; }""",
"""        const ref = C.db.collection('friendships').doc(pairId(uid, t));
        // v2.90.6 ไม่อ่านก่อนเขียนแล้ว (เดิมอ่านล้มเหลว/ช้า → กดยอมรับแล้วไม่ซิงก์เลย) กฎ Firestore ตรวจสิทธิ์ให้เอง
        const acceptNow = () => ref.update({ status: 'accepted', updatedAt: Date.now() });
        try {
          if (action === 'add') {
            try { await ref.set({ users: [uid, t], from: uid, to: t, status: 'pending', createdAt: Date.now(), updatedAt: Date.now() }); }
            catch (e) { // มีคำขอค้างจากอีกฝั่งอยู่แล้ว → ยอมรับให้เลย
              await acceptNow();
            }
          } else if (action === 'accept') {
            await acceptNow();
          } else if (action === 'cancel' || action === 'decline' || action === 'unfriend') {
            await ref.delete();
          }
          C.lastFriendError = '';
          return true;
        } catch (e) { fsErr(e); return false; }""")

rep("""    const APP_VERSION = '2.90.5';""", """    const APP_VERSION = '2.90.6';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.90.6', date: '2026-12-20', items: ['แก้การเพิ่มเพื่อนไม่ซิงก์ข้ามเครื่อง: กดยอมรับ/เพิ่มเพื่อนจะเขียนไปยัง Cloud ทันที (เดิมต้องอ่านข้อมูลก่อนซึ่งบางครั้งล้มเหลวเงียบๆ ทำให้อีกฝั่งยังเห็นว่าค้างอยู่)'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.90.6')
