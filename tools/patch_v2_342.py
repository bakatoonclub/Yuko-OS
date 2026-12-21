import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.341.0';","const APP_VERSION = '2.342.0';")
rep("{ v: '2.341.0'", "{ v: '2.342.0', date: '2026-12-21', pub: ['↩️ ปัดตอบกลับในแชต (เฉพาะมือถือ): ใช้นิ้วปัดข้อความไปทางขวาเพื่อตอบกลับประโยคนั้น จะมีกล่องอ้างอิงข้อความเหนือช่องพิมพ์ และผู้รับเห็นว่าตอบข้อความไหน', '🤒🩹 หน้าจอน้องแสดงสถานะชัดขึ้น: ถ้าป่วยหรือบาดเจ็บ จะมีไอคอน 🤒/🩹/🤕/🚑 ติดที่ตัวน้อง ออร่าเปลี่ยนเป็นโทนแดง และชื่ออารมณ์ในหน้าสถานะบอกอาการด้วย', '⚡ แชตลื่นขึ้นบนทุกเครื่อง: ข้อความที่อยู่นอกจอไม่ต้องคำนวณภาพ (content-visibility) เลื่อนดูแชตยาวๆ ไม่กระตุก'], dev: ['rwDmBind: pointer touch only (pointerType===touch) horizontal drag translateX ≤70px, release ≥56px → rwDmReply(i); ยกเลิก long-press เมื่อขยับ','window.__dmReplyTo={k:msg,t,n} → sendPrivateMessage ref; dmSend รับ k=msg; แถบ #dmReplyBar','#rwPet .stb + data-inj; statusHtml label; CSS [data-dm-msg] touch-action:pan-y + content-visibility:auto'], items: [] },\n      { v: '2.341.0'")
# dmSend ref kind
rep("body.ref = { k: rf.k === 'note' ? 'note' : 'story',","body.ref = { k: rf.k === 'note' ? 'note' : rf.k === 'msg' ? 'msg' : 'story',")
# message gets ref
rep("        driveFileId: driveFileId || undefined,\n        ts: Date.now()","        driveFileId: driveFileId || undefined,\n        ref: window.__dmReplyTo || undefined,\n        ts: Date.now()")
rep("      pendingDmMedia = null;\n      document.getElementById('dmImgPreview')?.classList.add('hidden');\n      const dmIn = document.getElementById('dmImgInput');\n      if (dmIn) dmIn.value = '';\n      document.getElementById('dmStickerBar')?.classList.add('hidden');\n      saveState();",
    "      pendingDmMedia = null; try { rwDmReplyClear(); } catch (e) {}\n      document.getElementById('dmImgPreview')?.classList.add('hidden');\n      const dmIn = document.getElementById('dmImgInput');\n      if (dmIn) dmIn.value = '';\n      document.getElementById('dmStickerBar')?.classList.add('hidden');\n      saveState();")
# reply functions + swipe
rep("    function rwDmBind(box) {\n      let pt = 0, lt = 0, lp = 0;",
"""    /* v2.342 ปัดตอบกลับ (มือถือเท่านั้น) */
    function rwDmReplyClear() { window.__dmReplyTo = null; document.getElementById('dmReplyBar')?.remove(); }
    function rwDmReply(i) {
      const r = rwDmMsgAt(i); if (!r || !r.m || r.m.sys) return; const m = r.m, mine = m.from === r.cu.id; const peer = (state.users || []).find(x => x.id === activeDmPeerId);
      const t = String(m.text || (m.sticker ? 'สติ๊กเกอร์ ' + m.sticker : m.image || m.murl ? '📷 สื่อ' : '')).replace(/\\s+/g, ' ').slice(0, 110); if (!t) return;
      window.__dmReplyTo = { k: 'msg', t: (mine ? 'คุณ' : (peer && (peer.displayName || peer.username)) || 'เพื่อน') + ': ' + t, v: 0 };
      const inp = document.getElementById('dmChatInput'); if (!inp) return; document.getElementById('dmReplyBar')?.remove();
      const b = document.createElement('div'); b.id = 'dmReplyBar'; b.style.cssText = 'display:flex;align-items:center;gap:8px;padding:6px 12px;border-top:1px solid rgba(255,255,255,.08);background:rgba(99,102,241,.14);font-size:12px;color:#c7d2fe;animation:rwRpIn .25s ease-out';
      b.innerHTML = '<span style="color:#a5b4fc">↩️</span><span style="flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></span><button type="button" style="color:#94a3b8;padding:2px 8px;font-size:14px">✕</button>';
      b.children[1].textContent = window.__dmReplyTo.t; b.children[2].addEventListener('click', rwDmReplyClear);
      const comp = inp.parentElement; comp.parentElement.insertBefore(b, comp); try { rwSnd('pop'); } catch (e) {} try { inp.focus({ preventScroll: true }); } catch (e) {}
    }
    (function () { if (document.getElementById('rwRpCss')) return; const c = document.createElement('style'); c.id = 'rwRpCss'; c.textContent = '@keyframes rwRpIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}#dmMessagesList [data-dm-msg],#rwflBody [data-dm-msg]{touch-action:pan-y;content-visibility:auto;contain-intrinsic-size:auto 44px}#dmMessagesList{contain:layout paint;overscroll-behavior:contain}'; document.head.appendChild(c); })();
    function rwDmBind(box) {
      let pt = 0, lt = 0, lp = 0;
      /* ปัดข้อความไปขวา = ตอบกลับ (เฉพาะนิ้วบนมือถือ) */
      let sw = null;
      box.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch') return; const b = e.target.closest('[data-dm-msg]'); if (!b || e.target.closest('a,audio,video,input')) return; sw = { b, i: +b.dataset.dmMsg, x: e.clientX, y: e.clientY, on: false, dx: 0 }; });
      box.addEventListener('pointermove', (e) => { if (!sw || e.pointerType !== 'touch') return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y; if (!sw.on) { if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { sw = null; return; } if (dx > 14 && dx > Math.abs(dy) * 1.4) { sw.on = true; clearTimeout(pt); } else return; } sw.dx = Math.max(0, Math.min(70, dx)); sw.b.style.transition = 'none'; sw.b.style.transform = 'translateX(' + sw.dx + 'px)'; if (sw.dx >= 56 && !sw.hit) { sw.hit = 1; try { navigator.vibrate && navigator.vibrate(10); } catch (x) {} } }, { passive: true });
      const swEnd = (e) => { if (!sw) return; const s0 = sw; sw = null; if (!s0.on) return; s0.b.style.transition = 'transform .25s cubic-bezier(.2,1.4,.4,1)'; s0.b.style.transform = ''; lp = 1; setTimeout(() => { lp = 0; }, 80); if (s0.dx >= 56) rwDmReply(s0.i); };
      box.addEventListener('pointerup', swEnd); box.addEventListener('pointercancel', swEnd);""")
# pet badge
rep("        + '#rwPet .au{position:absolute;left:50%;top:44%;","        + '#rwPet .stb{position:absolute;right:-6px;top:-8px;font-size:20px;line-height:1;z-index:4;filter:drop-shadow(0 2px 5px rgba(0,0,0,.6));animation:rwpFl 2.6s ease-in-out infinite;pointer-events:none}#rwPet[data-inj]{--gl:248,113,113}#rwPet[data-inj] svg{filter:saturate(.8) drop-shadow(0 6px 10px rgba(var(--gl),.6))}'\n        + '#rwPet .au{position:absolute;left:50%;top:44%;")
rep("        if (!el || !S) return; const m = mood(); if (m !== curMood) { curMood = m; el.setAttribute('data-m', m); }",
"""        if (!el || !S) return; const m = mood(); if (m !== curMood) { curMood = m; el.setAttribute('data-m', m); }
        try { const il = injLv(); if (il) el.setAttribute('data-inj', il); else el.removeAttribute('data-inj'); let sb = el.querySelector('.stb'); if (!sb) { sb = document.createElement('span'); sb.className = 'stb'; el.appendChild(sb); } const ic = (S.sick ? '🤒' : '') + (il ? (il >= 3 ? '🚑' : il >= 2 ? '🤕' : '🩹') : ''); if (sb.textContent !== ic) sb.textContent = ic; sb.style.display = ic ? '' : 'none'; } catch (e) {}""")
rep("escapeHtml(LABEL[md] || '') + (S.naughty ? ' • ซนอยู่' : '')","escapeHtml(LABEL[md] || '') + (S.naughty ? ' • ซนอยู่' : '') + (S.sick ? ' • ติดสถานะป่วย 🤒' : '') + (injLv() ? ' • ' + injName(injLv()) : '')")
open(path,'w',encoding='utf-8').write(s)
