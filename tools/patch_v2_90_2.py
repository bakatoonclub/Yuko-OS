"""v2.90.2 — แจ้งเตือนเพื่อนที่เกิดขึ้นตอนปิดแอป (เทียบกับเวลาที่เห็นล่าสุด) — python3 tools/patch_v2_90_2.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("""        const initial = firstSnap;
        firstSnap = false;
        let changed = false;""", """        const initial = firstSnap;
        firstSnap = false;
        let changed = false;
        // v2.90.2 คำขอ/การตอบรับที่เกิดตอนปิดแอป → แจ้งเตือนตอนเปิดแอปครั้งถัดไป (ยกเว้นการซิงก์ครั้งแรกสุดของเครื่องนี้)
        const seenKey = 'yuko_fr_seen_' + uid;
        const seenAt = Number(localStorage.getItem(seenKey) || 0);""")
rep("""          if (!initial && prev !== rel) notify(cu, other, rel);
        }
        if (changed) rerender();""", """          if (prev !== rel && (!initial || (seenAt && Number(d.updatedAt || d.createdAt || 0) > seenAt))) notify(cu, other, rel);
        }
        try { localStorage.setItem(seenKey, String(Date.now())); } catch (e) {}
        if (changed) rerender();""")
rep("""    const APP_VERSION = '2.90.1';""", """    const APP_VERSION = '2.90.2';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.90.2', date: '2026-12-20', items: ['แก้บั๊กแจ้งเตือนเพื่อน: ถ้ามีคนส่งคำขอหรือตอบรับเป็นเพื่อนตอนเราปิดแอปอยู่ เปิดแอปครั้งถัดไปจะมีแจ้งเตือน + เสียง + ตัวเลขแดงขึ้นทันที (เดิมแจ้งเฉพาะตอนเปิดแอปค้างไว้)'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.90.2')
