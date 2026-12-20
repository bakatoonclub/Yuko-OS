p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# 1) bell excludes chat
rep("      const unreadApp = items.filter(n => n && !n.read && (!n.toUserId || (cu && n.toUserId === cu.id))).length;","      const unreadApp = items.filter(n => n && n.type !== 'chat' && !n.read && (!n.toUserId || (cu && n.toUserId === cu.id))).length;")
rep("        .filter(n => n && (!n.toUserId || (cu && n.toUserId === cu.id)));\n\n      document.querySelectorAll('.nf-ftab')","        .filter(n => n && n.type !== 'chat' && (!n.toUserId || (cu && n.toUserId === cu.id)));\n\n      document.querySelectorAll('.nf-ftab')")
# 2) missed call wording + callback buttons
rep("title: 'สายที่ไม่ได้รับ', body: (p.displayName || p.username) + ' โทรหาคุณ', playSound: false });","title: 'คุณพลาดสาย', body: (p.displayName || p.username) + ' โทรหาคุณ' + (CALL.incomingType === 'voice' ? ' (เสียง)' : ''), playSound: false });")
rep("""              <div class="text-[11px] mt-1 ${n.read ? 'text-slate-400' : 'text-[#66b2ff] font-semibold'}">${tStr}</div>""","""              <div class="text-[11px] mt-1 ${n.read ? 'text-slate-400' : 'text-[#66b2ff] font-semibold'}">${tStr}</div>
              ${n.type === 'call' && n.fromId ? `<div class="flex gap-2 mt-2" onclick="event.stopPropagation()"><button type="button" data-nf-callback="${n.fromId}|voice" class="px-3 py-1.5 rounded-full bg-emerald-500 text-white text-[11px] font-bold active:scale-95">📞 โทรกลับ</button><button type="button" data-nf-callback="${n.fromId}|video" class="px-3 py-1.5 rounded-full bg-sky-500 text-white text-[11px] font-bold active:scale-95">🎥 วิดีโอ</button><button type="button" data-nf-callback="${n.fromId}|chat" class="px-3 py-1.5 rounded-full bg-white/10 text-white text-[11px] font-semibold active:scale-95">💬 แชต</button></div>` : ''}""")
rep("      listEl.querySelectorAll('[data-nf-read]').forEach(el => {","""      listEl.querySelectorAll('[data-nf-callback]').forEach(b => b.addEventListener('click', (ev) => {
        ev.stopPropagation(); const [pid, kind] = b.dataset.nfCallback.split('|'); const C0 = window.YukoCloud;
        try { if (kind === 'chat') { openPrivateChat(pid); return; } if (C0 && C0.callStart) C0.callStart(pid, kind); else showToast('ยังโทรไม่ได้ (ยังไม่เชื่อม Cloud)', 'warn'); } catch (e) { try { rwErrCard('โทรกลับไม่สำเร็จ', e); } catch (x) {} }
      }));
      listEl.querySelectorAll('[data-nf-read]').forEach(el => {""")
# 3) incoming call screen
rep("""  <div id="callOverlay" class="hidden fixed inset-0 z-[9700] bg-slate-950 flex flex-col">""","""  <style id="rwCallCss">
    #callOverlay{background:radial-gradient(120% 80% at 50% 0%,#2a2670 0%,#12122b 55%,#07070f 100%)}
    #callBg{position:absolute;inset:-30px;width:calc(100% + 60px);height:calc(100% + 60px);object-fit:cover;filter:blur(46px) saturate(1.4) brightness(.55);opacity:.9;pointer-events:none}
    #callOverlay.rw-ring #callPeerAvatar{box-shadow:0 0 0 0 rgba(255,255,255,.45);animation:rwCallPulse 1.6s ease-out infinite}
    @keyframes rwCallPulse{0%{box-shadow:0 0 0 0 rgba(255,255,255,.45),0 0 0 0 rgba(125,170,255,.35)}70%{box-shadow:0 0 0 26px rgba(255,255,255,0),0 0 0 52px rgba(125,170,255,0)}100%{box-shadow:0 0 0 0 rgba(255,255,255,0)}}
    #callOverlay.rw-ring #callBtnAccept{animation:rwCallShake 1.2s ease-in-out infinite}
    @keyframes rwCallShake{0%,60%,100%{transform:rotate(0)}10%{transform:rotate(-14deg)}20%{transform:rotate(14deg)}30%{transform:rotate(-10deg)}40%{transform:rotate(10deg)}50%{transform:rotate(-4deg)}}
    #callBtnAccept,#callBtnDecline,#callBtnEnd{width:70px!important;height:70px!important;box-shadow:0 10px 30px rgba(0,0,0,.45)}
    #callPeerAvatar{width:136px!important;height:136px!important;border:3px solid rgba(255,255,255,.5)!important}
    #callPeerName{font-size:26px!important}
    #callBtnMute,#callBtnCam{backdrop-filter:blur(8px)}
  </style>
  <div id="callOverlay" class="hidden fixed inset-0 z-[9700] bg-slate-950 flex flex-col">
    <img id="callBg" src="" alt="" />""")
rep("        if ($c('callPeerName') && CALL.peer) $c('callPeerName').textContent = CALL.peer.displayName || CALL.peer.username;","        o.classList.toggle('rw-ring', mode === 'incoming' || mode === 'calling'); CALL.incomingType = CALL.type;\n        if ($c('callPeerName') && CALL.peer) $c('callPeerName').textContent = CALL.peer.displayName || CALL.peer.username;")
rep("        if ($c('callPeerAvatar') && CALL.peer) $c('callPeerAvatar').src =","        if ($c('callBg') && CALL.peer) $c('callBg').src = CALL.peer.avatar || '';\n        if ($c('callPeerAvatar') && CALL.peer) $c('callPeerAvatar').src =")
rep("const APP_VERSION = '2.193.1';","const APP_VERSION = '2.194.0';")
rep("      { v: '2.193.1',","      { v: '2.194.0', date: '2026-12-20', how: ['กระดิ่ง 🔔 = ทุกอย่างยกเว้นแชต, ข้อความแชตดูที่แท็บแชต', 'ถ้าพลาดสาย ที่กระดิ่งมี คุณพลาดสาย พร้อมปุ่ม โทรกลับ / วิดีโอ / แชต'], pub: ['แยกแจ้งเตือน: ข้อความแชตไม่ปนในกระดิ่งอีก ไปอยู่ที่แท็บแชตเท่านั้น', 'แจ้งเตือน คุณพลาดสาย พร้อมโทรกลับได้ทันที', 'หน้าจอสายเรียกเข้าใหม่: พื้นหลังเบลอจากรูปผู้โทร วงคลื่นเต้นที่รูป ปุ่มรับสั่นเรียกความสนใจ'], items: ['updateNotifBadge/renderNotificationsTab กรอง type chat; data-nf-callback → C.callStart; rwCallCss + callBg + rw-ring'] },\n      { v: '2.193.1',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.193.1**","**v2.194.0**",1).rstrip('\n')+"\n- v2.194: กระดิ่งไม่รวมแชต; คุณพลาดสาย+โทรกลับ; หน้าสายเรียกเข้าใหม่\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
