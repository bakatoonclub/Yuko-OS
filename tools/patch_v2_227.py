p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
mod = r"""    // ===== v2.227 แชทลอย (Chat Heads) แบบ Messenger: ฟองรูปเพื่อนลอยลากได้ + หน้าต่างแชทเล็กเด้งขึ้นมา =====
    (function () {
      const esc = (x) => escapeHtml(String(x == null ? '' : x)); const LS = 'rw_fl_b', LP = 'rw_fl_pos';
      const me = () => (state.users || []).find(x => x.id === state.currentUserId);
      const peerOf = (id) => (state.users || []).find(x => x.id === id);
      const avOf = (u) => (u && u.avatar) || (typeof makeInitialsAvatar === 'function' ? makeInitialsAvatar((u && (u.displayName || u.username)) || '?') : '');
      let list = []; try { list = JSON.parse(localStorage.getItem(LS) || '[]').filter(x => typeof x === 'string').slice(0, 4); } catch (e) {}
      let pos = { side: 'r', y: 0.55 }; try { const q = JSON.parse(localStorage.getItem(LP) || 'null'); if (q && (q.side === 'l' || q.side === 'r')) pos = { side: q.side, y: Math.min(.9, Math.max(.08, Number(q.y) || .55)) }; } catch (e) {}
      let openId = null, lastUnread = {}, previews = {}, drag = null;
      const save = () => { try { localStorage.setItem(LS, JSON.stringify(list)); localStorage.setItem(LP, JSON.stringify(pos)); } catch (e) {} };
      const st = document.createElement('style');
      st.textContent = '#rwFlWrap{position:fixed;z-index:9100;display:flex;flex-direction:column;gap:10px;align-items:flex-end;touch-action:none;will-change:transform}#rwFlWrap.l{align-items:flex-start}.rwfl-b{position:relative;width:54px;height:54px;border-radius:50%;flex:none;box-shadow:0 0 0 2px rgba(244,114,182,.75),0 10px 24px -6px rgba(0,0,0,.7);background:#111827;transition:transform .25s cubic-bezier(.34,1.56,.64,1);animation:rwflIn .45s cubic-bezier(.34,1.56,.64,1) both}.rwfl-b:active{transform:scale(.9)}.rwfl-b img{width:100%;height:100%;border-radius:50%;object-fit:cover;pointer-events:none}.rwfl-n{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;background:#ef4444;color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid #0b0d13;animation:rwflPulse 1.6s ease-in-out infinite}.rwfl-p{position:absolute;top:50%;transform:translateY(-50%);max-width:190px;padding:7px 12px;border-radius:16px;background:rgba(15,17,24,.92);border:1px solid rgba(255,255,255,.14);color:#f1f5f9;font-size:12px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none;animation:rwflIn .3s ease-out both}#rwFlWrap:not(.l) .rwfl-p{right:64px}#rwFlWrap.l .rwfl-p{left:64px}@keyframes rwflIn{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}@keyframes rwflPulse{50%{transform:scale(1.15)}}#rwFlPop{position:fixed;z-index:9110;width:min(94vw,370px);height:min(72dvh,500px);bottom:calc(88px + env(safe-area-inset-bottom));display:flex;flex-direction:column;border-radius:26px;overflow:hidden;background:linear-gradient(180deg,#151826,#0b0d13);border:1px solid rgba(255,255,255,.12);box-shadow:0 30px 80px -10px rgba(0,0,0,.85),0 0 0 1px rgba(244,114,182,.18);transform-origin:bottom right;animation:rwflPop .32s cubic-bezier(.2,.9,.25,1.1) both}#rwFlPop.l{transform-origin:bottom left}#rwFlPop.hidden{display:none}@keyframes rwflPop{from{opacity:0;transform:scale(.6) translateY(30px)}to{opacity:1;transform:none}}.rwfl-h{display:flex;align-items:center;gap:10px;padding:12px 12px 10px;border-bottom:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03)}.rwfl-hb{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.08);color:#e2e8f0;font-size:14px;flex:none;transition:transform .2s cubic-bezier(.34,1.56,.64,1)}.rwfl-hb:active{transform:scale(.85)}.rwfl-m{max-width:80%;padding:8px 12px;border-radius:18px;font-size:14px;line-height:1.5;word-break:break-word;white-space:pre-wrap;animation:lxIn .25s both}.rwfl-m.me{align-self:flex-end;background:linear-gradient(135deg,#f472b6,#a78bfa);color:#fff;border-bottom-right-radius:6px}.rwfl-m.you{align-self:flex-start;background:rgba(255,255,255,.09);color:#f1f5f9;border-bottom-left-radius:6px}.rwfl-t{font-size:10px;opacity:.6;margin-top:2px;text-align:right}';
      document.head.appendChild(st);
      const wrap = document.createElement('div'); wrap.id = 'rwFlWrap'; document.body.appendChild(wrap);
      const pop = document.createElement('div'); pop.id = 'rwFlPop'; pop.className = 'hidden'; document.body.appendChild(pop);
      pop.innerHTML = '<div class="rwfl-h"><img id="rwflAv" style="width:38px;height:38px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px rgba(244,114,182,.6)"><div style="flex:1;min-width:0"><div id="rwflNm" style="color:#fff;font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></div><div id="rwflSub" style="color:#94a3b8;font-size:11px"></div></div><button type="button" class="rwfl-hb" data-fl="full" aria-label="เปิดเต็มจอ">⤢</button><button type="button" class="rwfl-hb" data-fl="min" aria-label="ย่อ">–</button><button type="button" class="rwfl-hb" data-fl="close" aria-label="ปิด">✕</button></div><div id="rwflBody" style="flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:6px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch"></div><div style="display:flex;gap:8px;padding:10px;border-top:1px solid rgba(255,255,255,.08)"><input id="rwflIn" type="text" autocomplete="off" placeholder="พิมพ์ข้อความ..." style="flex:1;min-width:0;height:42px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:#fff;padding:0 16px;font-size:16px;outline:0"><button type="button" id="rwflSend" style="width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#f472b6,#a78bfa);color:#fff;font-size:16px;flex:none;transition:transform .2s cubic-bezier(.34,1.56,.64,1)">➤</button></div>';
      const $body = pop.querySelector('#rwflBody'), $in = pop.querySelector('#rwflIn');
      function layout() {
        const vh = window.innerHeight; wrap.className = pos.side === 'l' ? 'l' : ''; wrap.style.top = Math.round(vh * pos.y) + 'px'; wrap.style.left = pos.side === 'l' ? '8px' : ''; wrap.style.right = pos.side === 'r' ? '8px' : '';
        pop.className = (pos.side === 'l' ? 'l' : '') + (openId ? '' : ' hidden'); pop.style.left = pos.side === 'l' ? '8px' : ''; pop.style.right = pos.side === 'r' ? '8px' : '';
      }
      function drawBubbles() {
        const c = me(); const um = (state.dmUnread && typeof state.dmUnread === 'object') ? state.dmUnread : {};
        const show = c && !(document.getElementById('privateChatModal') && !document.getElementById('privateChatModal').classList.contains('hidden'));
        wrap.style.display = show && list.length ? 'flex' : 'none'; if (!show) return;
        list = list.filter(id => peerOf(id));
        wrap.innerHTML = list.map(id => { const u = peerOf(id), n = Number(um[id]) || 0, pv = previews[id]; return '<div class="rwfl-b" data-flb="' + esc(id) + '" title="' + esc(u.displayName || u.username) + '"><img src="' + esc(avOf(u)) + '" alt="">' + (n ? '<span class="rwfl-n">' + (n > 99 ? '99+' : n) + '</span>' : '') + (pv && !openId ? '<span class="rwfl-p">' + esc(pv) + '</span>' : '') + '</div>'; }).join('');
      }
      function msgs(id) { const c = me(); if (!c) return []; const arr = (state.directChats || {})[dmRoomKey(c.id, id)]; return Array.isArray(arr) ? arr.slice(-40) : []; }
      function drawPop() {
        if (!openId) return; const u = peerOf(openId), c = me(); if (!u || !c) return;
        pop.querySelector('#rwflAv').src = avOf(u); pop.querySelector('#rwflNm').textContent = u.displayName || u.username;
        let on = false; try { on = isUserOnline(u); } catch (e) {} pop.querySelector('#rwflSub').textContent = on ? '● ออนไลน์' : '@' + (u.username || '');
        const near = $body.scrollHeight - $body.scrollTop - $body.clientHeight < 80 || !$body.children.length;
        $body.innerHTML = msgs(openId).map(m => { const mine = m.from === c.id; const tm = new Date(m.ts || Date.now()).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }); let b = m.sticker ? '<span style="font-size:34px">' + esc(m.sticker) + '</span>' : (m.image ? '<img src="' + esc(m.image) + '" style="max-width:100%;max-height:160px;border-radius:12px;display:block">' : '') + (m.murl ? (m.mkind === 'image' ? '<img src="' + esc(m.murl) + '" style="max-width:100%;max-height:160px;border-radius:12px;display:block">' : '<span>' + (m.mkind === 'video' ? '🎬 วิดีโอ' : '🎤 ไฟล์เสียง') + '</span>') : '') + (m.text ? '<div>' + esc(m.text) + '</div>' : ''); return '<div class="rwfl-m ' + (mine ? 'me' : 'you') + '">' + b + '<div class="rwfl-t">' + tm + '</div></div>'; }).join('') || '<div style="margin:auto;color:#64748b;font-size:12px">ยังไม่มีข้อความ ทักทายเลย 👋</div>';
        if (near) $body.scrollTop = $body.scrollHeight;
      }
      function markRead(id) { if (state.dmUnread && state.dmUnread[id]) { delete state.dmUnread[id]; try { saveState(); } catch (e) {} lastUnread = Object.assign({}, state.dmUnread); try { updateDmUnreadBadge(); } catch (e) {} } }
      function addBubble(id) { if (!id || !peerOf(id)) return; list = [id].concat(list.filter(x => x !== id)).slice(0, 4); save(); }
      function openPop(id) { addBubble(id); openId = id; previews = {}; markRead(id); layout(); drawBubbles(); drawPop(); setTimeout(() => { try { $in.focus({ preventScroll: true }); } catch (e) {} }, 220); }
      function closePop() { openId = null; layout(); drawBubbles(); }
      async function send() {
        const t = $in.value.trim(); if (!t || !openId) return; const id = openId; $in.value = '';
        const prevPeer = activeDmPeerId, inp = document.getElementById('dmChatInput'), old = inp ? inp.value : '', pm = pendingDmMedia;
        try { activeDmPeerId = id; pendingDmMedia = null; if (inp) inp.value = t; await sendPrivateMessage(); } catch (e) { showToast('ส่งข้อความไม่สำเร็จ ลองใหม่อีกครั้งนะคะ', 'warn'); $in.value = t; }
        finally { if (inp) inp.value = old; activeDmPeerId = prevPeer; pendingDmMedia = pm; }
        drawPop(); try { if (navigator.vibrate) navigator.vibrate(6); } catch (e) {}
      }
      $in.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
      pop.addEventListener('click', (e) => {
        const b = e.target.closest && e.target.closest('button'); if (!b) return;
        if (b.id === 'rwflSend') return send();
        const a = b.dataset.fl, id = openId; if (!a || !id) return;
        if (a === 'min') return closePop();
        if (a === 'close') { list = list.filter(x => x !== id); save(); return closePop(); }
        if (a === 'full') { list = list.filter(x => x !== id); save(); closePop(); try { openPrivateChat(id); } catch (er) {} }
      });
      /* ลากฟอง: แตะ = เปิดแชท, ลาก = ย้าย แล้วดูดติดขอบซ้าย/ขวา */
      wrap.addEventListener('pointerdown', (e) => { const b = e.target.closest && e.target.closest('.rwfl-b'); if (!b) return; drag = { id: b.dataset.flb, x: e.clientX, y: e.clientY, moved: false, oy: wrap.getBoundingClientRect().top }; try { wrap.setPointerCapture(e.pointerId); } catch (er) {} });
      wrap.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) > 8) drag.moved = true; if (drag.moved) { wrap.style.transition = 'none'; wrap.style.top = Math.max(8, Math.min(window.innerHeight - 70, drag.oy + dy)) + 'px'; wrap.style.left = (e.clientX - 27) + 'px'; wrap.style.right = ''; } });
      wrap.addEventListener('pointerup', (e) => { if (!drag) return; const d = drag; drag = null; if (!d.moved) { return openId === d.id ? closePop() : openPop(d.id); } pos = { side: e.clientX < window.innerWidth / 2 ? 'l' : 'r', y: Math.min(.9, Math.max(.08, wrap.getBoundingClientRect().top / window.innerHeight)) }; save(); wrap.style.left = ''; wrap.style.right = ''; layout(); drawBubbles(); drawPop(); });
      wrap.addEventListener('pointercancel', () => { drag = null; layout(); });
      /* ฟองใหม่เมื่อมีข้อความเข้า (ตอนไม่ได้เปิดแชทกับคนนั้นอยู่) */
      function onUnread() {
        const um = (state.dmUnread && typeof state.dmUnread === 'object') ? state.dmUnread : {}; let ch = false;
        Object.keys(um).forEach(id => { const n = Number(um[id]) || 0; if (n > (Number(lastUnread[id]) || 0)) {
          if (openId === id) { markRead(id); ch = true; return; }
          if (!peerOf(id)) return; addBubble(id); ch = true; const arr = msgs(id), l = arr[arr.length - 1]; if (l && l.from !== (me() || {}).id) { previews[id] = l.sticker ? l.sticker : (l.text ? String(l.text).slice(0, 40) : '📷 ส่งรูปภาพ'); setTimeout(() => { delete previews[id]; drawBubbles(); }, 4500); }
        } });
        lastUnread = Object.assign({}, um); drawBubbles(); if (openId) drawPop();
      }
      const _u = window.updateDmUnreadBadge; if (typeof _u === 'function' && !_u.__rwfl) { const w = function () { const r = _u.apply(this, arguments); try { onUnread(); } catch (e) {} return r; }; w.__rwfl = 1; window.updateDmUnreadBadge = w; }
      const _r = window.renderPrivateChat; if (typeof _r === 'function' && !_r.__rwfl) { const w2 = function () { const r = _r.apply(this, arguments); try { if (openId) drawPop(); } catch (e) {} return r; }; w2.__rwfl = 1; window.renderPrivateChat = w2; }
      /* ปุ่ม "ย่อเป็นฟองลอย" ในหน้าแชทเต็ม */
      const cb = document.getElementById('btnCloseDmModal');
      if (cb && !document.getElementById('btnDmFloat')) { const b = document.createElement('button'); b.type = 'button'; b.id = 'btnDmFloat'; b.title = 'ย่อเป็นฟองลอย'; b.className = 'p-2 rounded-xl bg-fuchsia-500/20 hover:bg-fuchsia-500/30 border border-fuchsia-400/40 text-fuchsia-200 text-xs'; b.textContent = '🫧'; b.addEventListener('click', () => { const id = activeDmPeerId; if (!id) return; addBubble(id); cb.click(); setTimeout(() => { layout(); drawBubbles(); showToast('ย่อเป็นฟองลอยแล้วค่ะ แตะฟองเพื่อเปิดแชทเล็ก', 'success'); }, 120); }); cb.parentNode.insertBefore(b, cb); }
      new MutationObserver(drawBubbles).observe(document.getElementById('privateChatModal') || document.body, { attributes: true, attributeFilter: ['class'] });
      window.addEventListener('resize', layout);
      window.rwFloatChat = { open: openPop, add: addBubble };
      lastUnread = Object.assign({}, (state.dmUnread && typeof state.dmUnread === 'object') ? state.dmUnread : {}); layout(); drawBubbles();
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.226.1';","const APP_VERSION = '2.227.0';")
rep("      { v: '2.226.1',","      { v: '2.227.0', date: '2026-12-20', how: ['แชทลอยแบบ Messenger: ข้อความเข้า → ฟองรูปเพื่อนเด้งขึ้นพร้อมตัวเลขและพรีวิว 4 วินาที แตะฟอง → หน้าต่างแชทเล็กเด้งขึ้น พิมพ์ตอบได้ทันที', 'ลากฟองไปไหนก็ได้ ปล่อยแล้วดูดติดขอบซ้าย/ขวา จำตำแหน่งไว้', 'ปุ่ม ⤢ เปิดแชทเต็ม / – ย่อ / ✕ เอาฟองออก', 'ปุ่ม 🫧 ในหน้าแชทเต็ม = ย่อเป็นฟองลอย', 'ประสิทธิภาพ: วาดเฉพาะ 40 ข้อความล่าสุด ลากด้วย pointer events + ไม่วาดซ้ำถ้าไม่เปิดหน้าต่าง'], pub: ['แชทลอยแบบ Messenger'], items: ['rwFloatChat'] },\n      { v: '2.226.1',")
open(p,'w',encoding='utf-8').write(s)
