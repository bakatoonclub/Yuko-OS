"""v2.168.0 ฟีด: โพสต์ใหม่ที่ยังไม่เคยเห็นจากทุกคนขึ้นก่อน (สดใหม่ที่สุดก่อน) พอไม่เหลือโพสต์ใหม่ค่อยเรียงตามความชอบ (เวลาหยุดดู)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.167.0';", "const APP_VERSION = '2.168.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.168.0', date: '2026-12-20', pub: ['ฟีดขึ้นโพสต์ใหม่ล่าสุดของทุกคนที่คุณยังไม่เคยเห็นก่อน (เน้นสดใหม่) พอดูครบแล้วค่อยเรียงตามสิ่งที่คุณหยุดดูบ่อย (คลิป/โพสต์/คนโพสต์)'], items: ['sortFeedByAffinity: _fresh = ยังไม่เคยเห็นตอนเปิดแอป (seenAtStart) และอายุ ≤72 ชม. → เรียงตามเวลาใหม่→เก่า ก่อนทุกกลุ่ม; โพสต์ของตัวเอง ≤6 ชม. ก็ขึ้นบน', 'ส่วนที่เหลือ: เพื่อน/ที่ติดตามก่อน แล้วเรียงด้วยคะแนน (ความสดใหม่ + ความชอบจาก dwell time)', 'บันทึกที่เห็นแล้ว: localStorage yuko_seen_posts_v1_<user> (≤800 รายการ) — ใช้เรียงตอนเปิดแอปครั้งถัดไป ไม่ทำให้ฟีดกระโดดระหว่างเลื่อน'] },\n")
rep("""      const now = Date.now();
      return posts.map(p => {
        const ageHours = Math.max(0, (now - (p.ts || now)) / 3600000);""", """      const now = Date.now();
      const seen0 = (window.yukoSeenAtStart ? window.yukoSeenAtStart() : null) || new Set();
      return posts.map(p => {
        const ageHours = Math.max(0, (now - (p.ts || now)) / 3600000);""")
rep("""        if (isFriendOrMine) {
          boost += 1000;""", """        if (isFriendOrMine) {
          boost += 1000;
          try { const ib0 = window.yukoInterest && window.yukoInterest.boost(p); if (ib0 && ib0.score > 0 && !isMine) boost += ib0.score; } catch (e) {}""")
rep("""        return { ...p, _rankScore: recencyScore + boost, _affinityReason: reason, _feedTier: isFriendOrMine ? 'friend' : 'discovery' };
      }).sort((a, b) => ((a._feedTier === 'friend' ? 0 : 1) - (b._feedTier === 'friend' ? 0 : 1)) || (a._feedTier === 'friend' ? (Number(b.ts || 0) - Number(a.ts || 0)) : 0) || (b._rankScore - a._rankScore) || (Number(b.ts || 0) - Number(a.ts || 0))); // v2.91""", """        const fresh = isMine ? ageHours <= 6 : (!seen0.has(p.id) && ageHours <= 72);
        if (fresh && !isMine) reason = '🆕 ใหม่' + (reason ? ' • ' + reason : '');
        return { ...p, _rankScore: recencyScore + boost, _affinityReason: reason, _feedTier: isFriendOrMine ? 'friend' : 'discovery', _fresh: fresh };
      }).sort((a, b) => ((b._fresh ? 1 : 0) - (a._fresh ? 1 : 0)) || ((a._fresh && b._fresh) ? (Number(b.ts || 0) - Number(a.ts || 0)) : 0) || ((a._feedTier === 'friend' ? 0 : 1) - (b._feedTier === 'friend' ? 0 : 1)) || (b._rankScore - a._rankScore) || (Number(b.ts || 0) - Number(a.ts || 0))); // v2.168 สดใหม่ก่อน แล้วค่อยตามความชอบ""")
# seen tracking inside interest engine
rep("""      window.yukoInterest = { learn, boost,""", """      // v2.168 โพสต์ที่เห็นแล้ว (ใช้ตอนเปิดแอปครั้งถัดไป — ภายในเซสชันเดียวไม่ขยับลำดับ)
      const seenKey = () => 'yuko_seen_posts_v1_' + (state.currentUserId || 'guest');
      let seenStart = null, seenStartFor = '';
      window.yukoSeenAtStart = () => { const k = seenKey(); if (seenStart && seenStartFor === k) return seenStart; seenStartFor = k; try { seenStart = new Set(JSON.parse(localStorage.getItem(k) || '[]')); } catch (e) { seenStart = new Set(); } return seenStart; };
      function markSeen(pid) { try { const k = seenKey(); let a = []; try { a = JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) {} if (a.includes(pid)) return; a.push(pid); if (a.length > 800) a = a.slice(-800); localStorage.setItem(k, JSON.stringify(a)); } catch (e) {} }
      window.yukoInterest = { learn, boost,""")
rep("""if (p) learn(p, sec); };""", """if (pid && sec >= 1) markSeen(pid); if (p) learn(p, sec); };""")
open(path, 'w', encoding='utf-8').write(s)
