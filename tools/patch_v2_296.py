p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("""      box.innerHTML = msgs.map((m, i) => {
        const mine = m.from === cu.id;
        // v2.203""","""      box.innerHTML = msgs.map((m, i) => {
        if (m.sys) return `<div style="text-align:center;margin:8px 0"><span style="display:inline-block;font-size:11px;color:#fda4af;background:rgba(244,63,94,.10);border:1px solid rgba(244,63,94,.25);padding:4px 12px;border-radius:999px">🗑 ${escapeHtml(m.text || 'ข้อความถูกลบ')} · ${new Date(m.ts || Date.now()).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}</span></div>`;
        const mine = m.from === cu.id;
        // v2.203""")
rep("""        const st = mine ? (m.readAt ? '✓✓ อ่านแล้ว' : (m.cid ? '✓ ส่งแล้ว' : '⏳')) : '';
        const meta = `<div class="text-[9px] opacity-70 mt-0.5 text-right">${m.edited ? 'แก้ไขแล้ว · ' : ''}${tm}${i === lastMine && st ? ' · ' + st : ''}</div>`;""","""        const rt = m.readAt ? new Date(m.readAt).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) : '';
        const st = mine ? (m.readAt ? '<span style="color:#7dd3fc;font-weight:700">✓✓ อ่านแล้ว' + (i === lastMine ? ' ' + rt : '') + '</span>' : (m.cid ? '✓ ส่งแล้ว' : '⏳')) : '';
        const more = mine ? ' <button type="button" data-dm-more="' + i + '" aria-label="ตัวเลือกข้อความ" style="margin-left:4px;padding:0 6px;border-radius:8px;background:rgba(255,255,255,.14);font-size:12px;line-height:16px;font-weight:900">⋯</button>' : '';
        const meta = `<div class="text-[9px] opacity-80 mt-0.5 text-right">${m.edited ? '✏️ แก้ไขแล้ว · ' : ''}${tm}${st ? ' · ' + st : ''}${more}</div>`;""")
rep("""    function rwDmBind(box) {
      let pt = 0, lt = 0, lp = 0;""","""    function rwDmBind(box) {
      let pt = 0, lt = 0, lp = 0;
      box.addEventListener('click', (e) => { const mb = e.target.closest && e.target.closest('[data-dm-more]'); if (!mb) return; e.stopImmediatePropagation(); e.preventDefault(); rwDmSheet(+mb.dataset.dmMore); });""")
rep("""const i = arr.findIndex(x => x.cid === rid); if (i >= 0) { arr.splice(i, 1); try { saveState(); renderPrivateChat(); } catch (e) {} } })""","""const i = arr.findIndex(x => x.cid === rid); if (i >= 0) { const gone = arr[i]; arr.splice(i, 1); if (gone.from !== cu.id) { const nm0 = peer.displayName || peer.username || 'คู่สนทนา'; arr.push({ sys: 'del', from: '', to: '', text: nm0 + ' ลบข้อความ' + (gone.text ? ' "' + String(gone.text).slice(0, 24) + '"' : ''), ts: Date.now() }); arr.sort((a, b) => (a.ts || 0) - (b.ts || 0)); try { if (typeof pushSystemNotification === 'function' && !(activeDmPeerId === peer.id && document.getElementById('privateChatModal') && !document.getElementById('privateChatModal').classList.contains('hidden'))) pushSystemNotification({ type: 'chat', toUserId: cu.id, fromId: peer.id, fromName: nm0, fromAvatar: peer.avatar || '', title: nm0, body: '🗑 ลบข้อความ', playSound: false }); } catch (e) {} } try { saveState(); renderPrivateChat(); } catch (e) {} } })""")
rep("const APP_VERSION = '2.295.0';","const APP_VERSION = '2.296.0';")
a="      { v: '2.295.0', date: '2026-12-21', how:"
rep(a,"      { v: '2.296.0', date: '2026-12-21', how: ['แชต: ขึ้น ✓/✓✓ อ่านแล้ว (พร้อมเวลา) ทุกข้อความของเรา • ปุ่ม ⋯ บนบับเบิลเปิดเมนู แก้ไข/ลบ/รีแอค ได้ทันที', 'เมื่อคู่สนทนาลบข้อความ จะขึ้นแถบ 🗑 \"ลบข้อความ\" ในแชตและแจ้งเตือน'], items: ['rwDmSheet จากปุ่ม data-dm-more', 'removed handler เพิ่ม sys entry'] },\n"+a)
open(p,'w',encoding='utf8').write(s)
