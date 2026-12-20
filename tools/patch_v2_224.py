p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
mod = r"""    // ===== v2.224 ดูรูปเต็มจอ: กรอบเรืองแสงชิดรูป + แถบเจ้าของรูป (เพิ่มเพื่อน / แชทเมื่อเป็นเพื่อนแล้วเท่านั้น) =====
    (function () {
      const m = document.getElementById('photoLightboxModal'), img = document.getElementById('lightboxImg'); if (!m || !img) return;
      const st = document.createElement('style');
      st.textContent = '#lightboxImg{max-width:96vw!important;max-height:calc(100dvh - 190px)!important;border-radius:24px!important;box-shadow:0 0 0 2px rgba(244,114,182,.55),0 0 46px rgba(244,114,182,.28),0 0 90px rgba(167,139,250,.2),0 22px 60px rgba(0,0,0,.6)!important;animation:lbGlow 3.2s ease-in-out infinite alternate}@keyframes lbGlow{to{box-shadow:0 0 0 2px rgba(167,139,250,.65),0 0 56px rgba(167,139,250,.35),0 0 100px rgba(244,114,182,.22),0 22px 60px rgba(0,0,0,.6)}}#lbOwner{position:absolute;left:12px;right:12px;bottom:max(env(safe-area-inset-bottom),14px);z-index:11;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 10px;border-radius:999px;background:rgba(15,17,24,.72);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.14);animation:lbOwIn .4s cubic-bezier(.2,.9,.25,1.1) both}.hidden#lbOwner{display:none}@keyframes lbOwIn{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:1;transform:none}}.lbo-b{flex:none;height:38px;padding:0 16px;border-radius:999px;font-size:13px;font-weight:800;color:#fff;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);transition:transform .2s cubic-bezier(.34,1.56,.64,1)}.lbo-b:active{transform:scale(.9)}.lbo-b.pri{background:linear-gradient(135deg,#f472b6,#a78bfa);border:0;box-shadow:0 8px 20px -8px rgba(244,114,182,.8)}';
      document.head.appendChild(st);
      const bar = document.createElement('div'); bar.id = 'lbOwner'; bar.className = 'hidden'; m.appendChild(bar);
      const me = () => (state.users || []).find(x => x.id === state.currentUserId);
      function ownerFor(src) {
        const mp = document.getElementById('memberProfileModal');
        if (mp && !mp.classList.contains('hidden') && typeof activeMemberProfileId !== 'undefined' && activeMemberProfileId) return activeMemberProfileId;
        try { const hs = lbHolders(src); const o = hs.length && hs[0].owner; if (o && o.authorId) return o.authorId; } catch (e) {}
        return null;
      }
      function draw() {
        const src = (typeof lbCurSrc === 'function') ? lbCurSrc() : ''; const id = ownerFor(src), c = me(), u = id && (state.users || []).find(x => x.id === id);
        const info = document.getElementById('lightboxInfo');
        if (!u || !c || u.id === c.id || m.classList.contains('hidden')) { bar.classList.add('hidden'); if (info) info.style.bottom = ''; return; }
        const f = getFriendStatus(c, u.id);
        const av = u.avatar || (typeof makeInitialsAvatar === 'function' ? makeInitialsAvatar(u.displayName || u.username) : '');
        const btn = f === 'friends' ? '<button type="button" class="lbo-b pri" data-lbo="chat">💬 แชท</button>' : (f === 'sent' ? '<button type="button" class="lbo-b" data-lbo="cancel">⏳ รอตอบรับ</button>' : (f === 'received' ? '<button type="button" class="lbo-b pri" data-lbo="accept">✅ ยอมรับเพื่อน</button>' : '<button type="button" class="lbo-b pri" data-lbo="add">➕ เพิ่มเพื่อน</button>'));
        bar.innerHTML = '<img src="' + escapeHtml(av) + '" data-lbo="prof" style="width:40px;height:40px;border-radius:50%;object-fit:cover;flex:none;box-shadow:0 0 0 2px rgba(244,114,182,.6);cursor:pointer"><div data-lbo="prof" style="flex:1;min-width:0;cursor:pointer"><div style="color:#fff;font-weight:800;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + escapeHtml(u.displayName || u.username) + '</div><div style="color:#94a3b8;font-size:11px">@' + escapeHtml(u.username || '') + '</div></div>' + btn + '<button type="button" class="lbo-b" data-lbo="prof">โปรไฟล์</button>';
        bar.dataset.uid = u.id; bar.classList.remove('hidden'); if (info) info.style.bottom = '78px';
      }
      bar.addEventListener('click', (e) => {
        const t = e.target.closest && e.target.closest('[data-lbo]'); if (!t) return; e.stopPropagation(); const id = bar.dataset.uid; if (!id) return; const a = t.dataset.lbo;
        const closeLb = () => { try { document.getElementById('btnCloseLightbox').click(); } catch (er) {} };
        if (a === 'prof') { closeLb(); setTimeout(() => { try { openMemberProfile(id); } catch (er) {} }, 80); return; }
        if (a === 'chat') { closeLb(); try { document.getElementById('memberProfileModal')?.classList.add('hidden'); } catch (er) {} setTimeout(() => { try { openPrivateChat(id); } catch (er) {} }, 80); return; }
        try { performFriendAction(a, id); } catch (er) {} draw();
        try { if (typeof activeMemberProfileId !== 'undefined' && activeMemberProfileId === id) openMemberProfile(id, true); } catch (er) {}
      });
      new MutationObserver(() => setTimeout(draw, 30)).observe(img, { attributes: true, attributeFilter: ['src'] });
      new MutationObserver(() => { if (m.classList.contains('hidden')) bar.classList.add('hidden'); else setTimeout(draw, 40); }).observe(m, { attributes: true, attributeFilter: ['class'] });
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.223.0';","const APP_VERSION = '2.224.0';")
rep("      { v: '2.223.0',","      { v: '2.224.0', date: '2026-12-20', how: ['ดูรูปเต็มจอ: รูปขยายชิดกรอบมากขึ้น พร้อมกรอบเรืองแสงชมพู-ม่วงที่เคลื่อนไหวเบาๆ', 'แถบเจ้าของรูปด้านล่าง: รูป/ชื่อ/@username + ปุ่ม โปรไฟล์', 'ยังไม่เป็นเพื่อน → มีเฉพาะปุ่ม ➕ เพิ่มเพื่อน (ไม่มีปุ่มแชท) / ส่งคำขอแล้ว → รอตอบรับ / เขาขอมา → ยอมรับเพื่อน / เป็นเพื่อนแล้ว → ปุ่ม 💬 แชท'], pub: ['ดูรูปแล้วเพิ่มเพื่อน/แชทได้ทันที'], items: ['lbOwner'] },\n      { v: '2.223.0',")
open(p,'w',encoding='utf-8').write(s)
