p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# 1 rwSendReply with ref
rep("    function rwSendReply(peerId, quote, text) {","    function rwSendReply(peerId, quote, text, ref) {")
rep("const msg = { from: cu.id, to: peerId, text: '↩️ ' + quote + '\\n' + text, ts: Date.now() };","const msg = ref ? { from: cu.id, to: peerId, text, ref, ts: Date.now() } : { from: cu.id, to: peerId, text: '↩️ ' + quote + '\\n' + text, ts: Date.now() };")
# helper: make ref
rep("    function rwSvReplyInit(st) {","""    function rwThumb(src, w, h) {
      return new Promise((res) => { try { const im = new Image(); im.onload = () => { try { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const sc = Math.max(w / im.naturalWidth, h / im.naturalHeight); const dw = im.naturalWidth * sc, dh = im.naturalHeight * sc; cv.getContext('2d').drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh); res(cv.toDataURL('image/jpeg', 0.6)); } catch (e) { res(''); } }; im.onerror = () => res(''); im.src = src; setTimeout(() => res(''), 4000); } catch (e) { res(''); } });
    }
    async function rwMakeRef(kind, obj) {
      try {
        const r = { k: kind, t: String((obj && obj.text) || '').slice(0, 120), th: '', v: 0 };
        const m = obj && obj.media;
        if (kind === 'story' && m && m.src) {
          const src = String(m.src);
          if (m.type === 'video') { r.v = 1; if (/^https:\\/\\/res\\.cloudinary\\.com\\/v2kacv7m\\/video\\/upload\\//.test(src)) r.th = src.replace('/video/upload/', '/video/upload/so_0,w_160,h_200,c_fill,f_jpg/').replace(/\\.(mp4|mov|webm|m4v)(\\?.*)?$/i, '.jpg'); }
          else if (/^data:image\\//.test(src) || /^https:\\/\\//.test(src)) r.th = await rwThumb(src, 96, 120);
          if (r.th && r.th.length > 20000) r.th = '';
        }
        return r;
      } catch (e) { return null; }
    }
    window.rwMakeRef = rwMakeRef;
    function rwSvReplyInit(st) {""")
rep("inp.dataset.q = 'ตอบ Story'; }","inp.dataset.q = 'ตอบ Story'; inp._st = st; }")
rep("      const go = () => { const i = document.getElementById('svReplyInput'); if (!i || !i.value.trim()) return; if (rwSendReply(i.dataset.peer, i.dataset.q || 'ตอบ Story', i.value)) { i.value = ''; i.blur(); } };","      const go = async () => { const i = document.getElementById('svReplyInput'); if (!i || !i.value.trim()) return; const txt = i.value; const ref = i._st ? await rwMakeRef('story', i._st) : null; if (rwSendReply(i.dataset.peer, i.dataset.q || 'ตอบ Story', txt, ref)) { i.value = ''; i.blur(); } };")
rep("      const go = () => { if (rwSendReply(peerId, 'ตอบโน้ต: ' + nt, d.querySelector('#rwNrIn').value)) close(); };","      const go = async () => { const txt = d.querySelector('#rwNrIn').value; const ref = note ? { k: 'note', t: String(note.text || '').slice(0, 120), th: '', v: 0 } : null; if (rwSendReply(peerId, 'ตอบโน้ต: ' + nt, txt, ref)) close(); };")
# 2 dmSend
rep("        if (msg.sticker) body.sticker = String(msg.sticker).slice(0, 16);","        if (msg.sticker) body.sticker = String(msg.sticker).slice(0, 16);\n        if (msg.ref && typeof msg.ref === 'object') { const rf = msg.ref; body.ref = { k: rf.k === 'note' ? 'note' : 'story', t: String(rf.t || '').slice(0, 120), v: rf.v ? 1 : 0 }; if (rf.th && String(rf.th).length < 20000 && /^(data:image\\/jpeg;base64,|https:\\/\\/res\\.cloudinary\\.com\\/)/.test(String(rf.th))) body.ref.th = String(rf.th); }")
# 3 listener
rep("cid: d.id, rx: m.rx || undefined, edited: m.edited || undefined, readAt: m.readAt || undefined });","cid: d.id, rx: m.rx || undefined, edited: m.edited || undefined, readAt: m.readAt || undefined, ref: (m.ref && typeof m.ref === 'object') ? m.ref : undefined });")
# 4 render
rep("""        const body = m.sticker
          ? `<div class="text-4xl leading-none py-0.5">${escapeHtml(m.sticker)}</div>`""","""        // v2.203 การ์ดอ้างอิง Story/โน้ต (ใหม่ = m.ref, ข้อความเก่า = บรรทัดแรกขึ้นต้น ↩️)
        let refCard = '', mText = m.text || '';
        try {
          let rf = m.ref;
          if (!rf && /^↩️ /.test(mText) && mText.indexOf('\\n') > 0) { const nl = mText.indexOf('\\n'); const q = mText.slice(3, nl); mText = mText.slice(nl + 1); rf = { k: /โน้ต/.test(q) ? 'note' : (/Story/i.test(q) ? 'story' : 'other'), t: q.replace(/^ตอบโน้ต:\\s*/, ''), th: '', v: 0, legacy: 1 }; }
          if (rf) {
            const ownerName = mine ? (peer.displayName || peer.username) : 'คุณ'; const label = rf.k === 'note' ? '💭 โน้ต' : (rf.k === 'story' ? '📖 Story' : '↩️ ข้อความ');
            const th = rf.th && /^(data:image\\/jpeg;base64,|https:\\/\\/res\\.cloudinary\\.com\\/)/.test(rf.th) ? rf.th : '';
            refCard = `<div style="display:flex;gap:8px;align-items:stretch;margin:-2px -4px 6px;padding:6px;border-radius:14px;background:rgba(0,0,0,.28);border-left:3px solid ${rf.k === 'note' ? '#38bdf8' : '#e879f9'}">${th ? `<div style="position:relative;width:44px;height:56px;border-radius:9px;overflow:hidden;flex:none;background:#111"><img src="${escapeHtml(th)}" style="width:100%;height:100%;object-fit:cover" onerror="this.parentNode.style.display='none'">${rf.v ? '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:16px;text-shadow:0 1px 4px #000">▶</div>' : ''}</div>` : (rf.k === 'story' ? '<div style="width:44px;height:56px;border-radius:9px;flex:none;background:linear-gradient(135deg,#a855f7,#ec4899);display:flex;align-items:center;justify-content:center;font-size:18px">📖</div>' : '')}<div style="min-width:0;flex:1"><div style="font-size:10px;font-weight:700;opacity:.8">${label} ของ${escapeHtml(ownerName)}</div><div style="font-size:12px;opacity:.9;overflow:hidden;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;word-break:break-word">${rf.t ? escapeHtml(rf.t) : (rf.v ? '🎬 วิดีโอ' : (th ? '🖼️ รูปภาพ' : ''))}</div></div></div>`;
          }
        } catch (e) {}
        const body = m.sticker
          ? `<div class="text-4xl leading-none py-0.5">${escapeHtml(m.sticker)}</div>`""")
rep("          : `${m.text ? `<div class=\"whitespace-pre-wrap break-words\">${escapeHtml(m.text)}</div>` : ''}${m.image","          : `${refCard}${mText ? `<div class=\"whitespace-pre-wrap break-words\">${escapeHtml(mText)}</div>` : ''}${m.image")
rep("const APP_VERSION = '2.202.1';","const APP_VERSION = '2.203.0';")
rep("      { v: '2.202.1',","      { v: '2.203.0', date: '2026-12-20', how: ['ตอบกลับ Story หรือโน้ต → ในแชตจะมีการ์ดอ้างอิง (รูป/คลิปย่อ + ข้อความ) อยู่เหนือข้อความตอบกลับ'], pub: ['แชตที่ตอบกลับ Story/โน้ตมีการ์ดอ้างอิงสวยๆ ไม่งงว่ามาจากไหน'], items: ['ref {k,t,th,v} ใน dmSend/dmListen + rwMakeRef/rwThumb + refCard (รองรับข้อความเก่า ↩️)'] },\n      { v: '2.202.1',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.202.1**","**v2.203.0**",1).rstrip('\n')+"\n- v2.203: การ์ดอ้างอิง Story/โน้ตในแชตตอบกลับ (ref)\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
