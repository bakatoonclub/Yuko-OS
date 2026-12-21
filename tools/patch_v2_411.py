p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("const APP_VERSION = '2.410.0';","const APP_VERSION = '2.411.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.411.0', date: '2026-12-22', pub: ['🔔 แก้แจ้งเตือนเดิมเด้งซ้ำทุกครั้งที่ปัดปิดแล้วเปิดแอปใหม่ (เช่น “คนเดิมเพิ่มเพื่อน/เริ่มติดตามคุณ”): ตอนนี้แต่ละแจ้งเตือนเด้งครั้งเดียวต่อเครื่อง จำไว้แม้ปิดแอป', '🧹 แจ้งเตือนจากกล่องข้ามเครื่องที่ลบไม่ทัน/ลบไม่สำเร็จ จะลองลบใหม่ และไม่เด้งซ้ำ'], dev: ['สาเหตุ 3 จุด: (1) inbox/{uid}/items โชว์แล้วลบด้วย ref.delete() แบบ fire-and-forget ไม่มีตัวจำ — ปิดแอปก่อนลบ/ลบล้มเหลวแล้วเปิดใหม่ (หน้าต่าง 7 วัน, 40 รายการ) เด้งทั้งเสียงและ push ซ้ำ; (2) checkPendingFriendRequestAlerts ใช้ window.__shownFrFallbackIds (หน่วยความจำ) → คำขอเพื่อนที่ยังไม่ตอบเด้งป๊อปอัปทุกครั้งที่เปิดแอป; (3) friendSync notify() อิง prev status ในเครื่อง — state ถูกรีเซ็ต/เครื่องใหม่ → แจ้งซ้ำ', 'แก้: rw_inb_seen_<uid> (id เอกสาร ≤300), rw_frfb_<userId> (คำขอที่เด้งแล้ว), rw_fnot_<uid> (otherUid:rel ที่แจ้งแล้ว); ลบ inbox ด้วย retry + ทำซ้ำตอนเริ่ม'], items: [] },\n")
# 1) inbox
rep("""          inboxUn = C.db.collection('inbox').doc(u).collection('items').orderBy('ts', 'asc').limit(40).onSnapshot(sn => {
            sn.docChanges().forEach(ch => {
              if (ch.type !== 'added') return; const x = ch.doc.data() || {};
              try {""","""          const SK = 'rw_inb_seen_' + u; let seenI = []; try { seenI = JSON.parse(localStorage.getItem(SK) || '[]') || []; } catch (e) { seenI = []; }
          const delRetry = (ref, n) => { try { ref.delete().catch(() => { if (n < 3) setTimeout(() => delRetry(ref, n + 1), 4000 * (n + 1)); }); } catch (e) {} };
          inboxUn = C.db.collection('inbox').doc(u).collection('items').orderBy('ts', 'asc').limit(40).onSnapshot(sn => {
            sn.docChanges().forEach(ch => {
              if (ch.type !== 'added') return; const x = ch.doc.data() || {};
              if (seenI.indexOf(ch.doc.id) >= 0) { delRetry(ch.doc.ref, 0); return; } /* v2.411 เคยโชว์แล้ว → ไม่เด้งซ้ำ แค่ลบทิ้ง */
              seenI.push(ch.doc.id); if (seenI.length > 300) seenI = seenI.slice(-300); try { localStorage.setItem(SK, JSON.stringify(seenI)); } catch (e) {}
              try {""")
rep("              try { window.__rwInboxBeep(x.t); } catch (e) {}\n              try { ch.doc.ref.delete(); } catch (e) {}","              try { window.__rwInboxBeep(x.t); } catch (e) {}\n              delRetry(ch.doc.ref, 0);")
# 2) friend fallback banner
rep("""      if (pendingId && !window.__shownFrFallbackIds?.has(pendingId)) {
        if (!window.__shownFrFallbackIds) window.__shownFrFallbackIds = new Set();
        window.__shownFrFallbackIds.add(pendingId);""","""      const __fbK = 'rw_frfb_' + cu.id; let __fbL = []; try { __fbL = JSON.parse(localStorage.getItem(__fbK) || '[]') || []; } catch (e) { __fbL = []; }
      if (pendingId && !window.__shownFrFallbackIds?.has(pendingId) && __fbL.indexOf(pendingId) < 0) {
        if (!window.__shownFrFallbackIds) window.__shownFrFallbackIds = new Set();
        window.__shownFrFallbackIds.add(pendingId); __fbL.push(pendingId); try { localStorage.setItem(__fbK, JSON.stringify(__fbL.slice(-100))); } catch (e) {}""")
# 3) friend sync notify dedupe
rep("          if (prev !== rel && (!initial || (seenAt && Number(d.updatedAt || d.createdAt || 0) > seenAt))) notify(cu, other, rel);",
"""          if (prev !== rel && (!initial || (seenAt && Number(d.updatedAt || d.createdAt || 0) > seenAt))) {
            const nk = 'rw_fnot_' + uid; let nl = []; try { nl = JSON.parse(localStorage.getItem(nk) || '[]') || []; } catch (e) { nl = []; } const tag = otherUid + ':' + rel + ':' + Number(d.updatedAt || d.createdAt || 0);
            if (nl.indexOf(tag) < 0) { nl.push(tag); try { localStorage.setItem(nk, JSON.stringify(nl.slice(-200))); } catch (e) {} notify(cu, other, rel); }
          }""")
open(p,'w',encoding='utf-8').write(s)
