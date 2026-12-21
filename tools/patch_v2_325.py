p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.324.0';","const APP_VERSION = '2.325.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.325.0', date: '2026-12-21', pub: ['🐾 น้องจำเจ้าของได้แล้ว: คุยกับน้องจะรู้ชื่อและข้อมูลโปรไฟล์ของเรา (ชื่อ งาน ที่อยู่ สิ่งที่ชอบ ฯลฯ) ไม่ถามว่าเราเป็นใคร ส่วนความสนิท/ความอ้อนยังขึ้นกับการเอาใจใส่ (ให้อาหาร เล่น คุย) เหมือนเดิม', '💬 แก้แชทส่งแล้วข้อความยังค้างในช่องพิมพ์ (บางส่วน/ทั้งหมด) และข้อความเบิ้ลส่งซ้ำ: ช่องแชททุกแบบไม่ถูกระบบกู้ข้อความค้างดึงข้อความเก่ากลับมาอีก, กด Enter ระหว่างพิมพ์ไทยด้วยตัวเลือกคำ (IME) จะไม่ส่งก่อนพิมพ์เสร็จ, กดส่งรัวๆ ระหว่างอัปโหลดไฟล์ไม่ส่งซ้ำ'], dev: ['aiReply sys: เพิ่ม ownerCard() (displayName/@username/about.bio,work,location,birthday,gender/likes) + กติกา "คนที่คุยคือเจ้าของเสมอ รู้จักชื่อดี ไม่ต้องถามชื่อ"', 'rwDrafts: ข้าม id แชท (dmChatInput, liveChatInput, cmt_in_*, mpc_*, rwPetIn, chatInput, aiInput, rwLiveIn, svReplyInput, rwNrIn) ทั้ง snap/restore + ลบ draft เดิมของ id เหล่านี้ — สาเหตุ: focusin บนช่องว่างหลังส่ง → restore() ดึงข้อความที่ snap ไว้ ≤4 วิก่อนส่งกลับมา', 'capture keydown: Enter ขณะ isComposing/keyCode 229 ในช่องแชท → stopImmediatePropagation (ไม่ preventDefault ให้ IME commit ปกติ); sendPrivateMessage ห่อ lock กันซ้อนระหว่าง await อัปโหลด'], items: [] },
""")
rep("\\nสิ่งที่รู้เกี่ยวกับเจ้าของ: ' + ((S.mem && S.mem.facts.length) ? S.mem.facts.join('; ') : 'ยังไม่รู้อะไรเลย (ลองถามให้รู้จักมากขึ้น)')",
    "\\nคนที่คุยกับคุณตอนนี้คือเจ้าของของคุณเสมอ: ' + ownerCard() + ' — คุณรู้จักชื่อและเรื่องของเจ้าของดี ห้ามถามว่าเจ้าของเป็นใครหรือชื่ออะไร ส่วนความสนิท/ความอ้อนให้เป็นไปตามระดับความสนิทด้านบน (มาจากการเอาใจใส่ ให้อาหาร เล่น คุย)\\nสิ่งที่เจ้าของเคยเล่า: ' + ((S.mem && S.mem.facts.length) ? S.mem.facts.join('; ') : '(ยังไม่มี ลองชวนคุยให้รู้จักมากขึ้น)')")
rep("      let petBusy = false;\n      async function aiReply(","""      let petBusy = false;
      function ownerCard() {
        try {
          const u = getCurrentUser() || {}, a = u.about || {}, out = [];
          out.push('ชื่อ ' + String(u.displayName || u.username || 'เจ้าของ').slice(0, 40)); if (u.username) out.push('@' + String(u.username).slice(0, 30));
          [['bio', 'แนะนำตัว'], ['work', 'งาน/การเรียน'], ['location', 'อยู่ที่'], ['birthday', 'วันเกิด'], ['gender', 'เพศ']].forEach(function (k) { const v = a[k[0]] || u[k[0]]; if (v && typeof v === 'string') out.push(k[1] + ' ' + v.slice(0, 80)); });
          if (u.likes && typeof u.likes === 'string') out.push('ชอบ ' + u.likes.slice(0, 80)); return out.join(' • ');
        } catch (e) { return 'ชื่อ ' + (uname() || 'เจ้าของ'); }
      }
      async function aiReply(""")
rep("const m = mood(); const owner = uname() || 'เจ้าของ'; const l = lvl();","const m = mood(); const owner = (function () { try { const u = getCurrentUser(); return String((u && (u.displayName || u.username)) || '') || 'เจ้าของ'; } catch (e) { return 'เจ้าของ'; } })(); const l = lvl();")
# drafts
rep("      const KEY = 'rw_drafts_v2', SKIP = /pass|otp|code|pin|search|query|^q$|filter|email|token|secret|phone/i;",
    "      const KEY = 'rw_drafts_v2', SKIP = /pass|otp|code|pin|search|query|^q$|filter|email|token|secret|phone|^(dmChatInput|liveChatInput|rwPetIn|chatInput|aiInput|rwLiveIn|svReplyInput|rwNrIn)$|^cmt_in_|^mpc_/i;\n      try { const o0 = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; let c0 = 0; Object.keys(o0).forEach(function (k) { if (SKIP.test(k.split('@')[0])) { delete o0[k]; c0 = 1; } }); if (c0) localStorage.setItem(KEY, JSON.stringify(o0)); } catch (e) {}")
mod = r'''
    // ===== v2.325 แชท: กัน Enter ระหว่างพิมพ์ด้วย IME ส่งก่อนเวลา + กันส่งซ้ำระหว่างอัปโหลด =====
    (function () {
      const CH = /^(dmChatInput|liveChatInput|rwPetIn|chatInput|aiInput|rwLiveIn|svReplyInput|rwNrIn)$|^cmt_in_|^mpc_/;
      document.addEventListener('keydown', function (e) { if (e.key !== 'Enter' && e.keyCode !== 229) return; if (!(e.isComposing || e.keyCode === 229)) return; const id = (e.target && e.target.id) || ''; if (CH.test(id)) e.stopImmediatePropagation(); }, true);
      try {
        if (typeof sendPrivateMessage === 'function' && !sendPrivateMessage.__lk) {
          const o = sendPrivateMessage; let busy = false;
          sendPrivateMessage = async function () { if (busy) return; busy = true; try { return await o.apply(this, arguments); } finally { busy = false; } };
          sendPrivateMessage.__lk = 1;
        }
      } catch (e) {}
    })();
'''
rep("    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก", mod + "    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก")
open(p,'w',encoding='utf8').write(s)
