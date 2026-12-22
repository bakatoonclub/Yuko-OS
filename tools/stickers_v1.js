/* v2.525 คลังสติกเกอร์/มีมของฉัน: เพิ่มรูปเอง ใช้ตอบคอมเมนต์และแชตส่วนตัว เก็บสติกเกอร์ของเพื่อนเข้าคลังได้
   เก็บใน state.settings.stickers (ซิงก์ตามบัญชี) • สติกเกอร์ = ลิงก์ Cloudinary ต่อท้าย #stk (ไม่ต้องเปลี่ยนกฎ) */
(function () {
  if (window.__rwStk) return; window.__rwStk = 1;
  var $ = function (id) { return document.getElementById(id); };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/image\/upload\/[A-Za-z0-9_,:.\/-]+$/, MAX = 100, el = null, target = null, edit = false, busy = false;
  var css = document.createElement('style'); css.id = 'rwStkCss';
  css.textContent = '#rwStk{position:fixed;inset:0;z-index:9700;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.55)}#rwStk .sh{width:100%;max-width:560px;height:min(78dvh,680px);display:flex;flex-direction:column;padding:14px 14px max(env(safe-area-inset-bottom),14px);border-radius:30px 30px 0 0;background:radial-gradient(380px 200px at 0 0,rgba(139,92,246,.32),transparent 70%),radial-gradient(380px 200px at 100% 0,rgba(236,72,153,.22),transparent 70%),#131026;border:1px solid rgba(196,181,253,.4);color:#fff;animation:rwStkUp .3s cubic-bezier(.2,1.2,.4,1)}@keyframes rwStkUp{from{transform:translateY(40px);opacity:0}}@media(min-width:768px){#rwStk{align-items:center}#rwStk .sh{border-radius:30px;max-width:760px;height:min(80dvh,760px)}}'
    + '#rwStk .hd{display:flex;align-items:center;gap:8px;flex:none}#rwStk .hd b{flex:1;min-width:0;font-size:18px}#rwStk .hd b small{display:block;font-size:12px;font-weight:600;color:#c4b5fd}#rwStk .hd button{min-width:42px;min-height:42px;padding:0 13px;border-radius:99px;font-size:13.5px;font-weight:800;background:rgba(255,255,255,.1)}#rwStk .gr{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:10px;margin-top:10px;padding:3px 3px 10px;align-content:start;grid-auto-rows:max-content}@media(min-width:768px){#rwStk .gr{grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}}'
    + '#rwStk .it.pk{outline:3px solid #a78bfa}#rwStk .pn{position:absolute;right:4px;top:4px;width:22px;height:22px;border-radius:50%;background:#8b5cf6;color:#fff;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center}#rwStk .pgo{position:sticky;bottom:0;width:100%;min-height:48px;margin-top:10px;border-radius:16px;font-size:14px;font-weight:900;color:#fff;background:linear-gradient(135deg,#6366f1,#ec4899)}'
    + '#rwStk .it{position:relative;display:flex;flex-direction:column;min-width:0;border-radius:20px;background:linear-gradient(160deg,rgba(255,255,255,.12),rgba(255,255,255,.04));border:1px solid rgba(255,255,255,.12);padding:5px;overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;transition:scale .15s,border-color .15s;contain:layout paint}#rwStk .first .it{animation:rwStkPop .3s cubic-bezier(.2,1.6,.4,1) backwards}#rwStk .it.hd2{scale:.94;border-color:#f0abfc}@media(hover:hover){#rwStk .it:hover{border-color:#a78bfa}}@keyframes rwStkPop{from{scale:.6;opacity:0}}#rwStk .it .im{display:block;width:100%;aspect-ratio:1;border-radius:15px;overflow:hidden;background:rgba(0,0,0,.22)}#rwStk .it img{display:block;width:100%;height:100%;object-fit:contain;pointer-events:none}#rwStk .it u{position:absolute;right:5px;top:5px;z-index:3;width:32px;height:32px;border-radius:50%;background:#ef4444;text-decoration:none;font-size:14px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.5)}#rwStk .add{align-items:center;justify-content:center;min-height:118px;font-size:30px;border:2px dashed rgba(196,181,253,.6)}#rwStk .add small{font-size:12.5px;font-weight:800}#rwStk .em{grid-column:1/-1;text-align:center;font-size:13.5px;line-height:1.6;color:#c0cbe0;padding:14px}'
    + '#rwStk .kw{display:block;padding:5px 4px 3px;font-size:12px;font-weight:700;color:#e9e5ff;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwStk .kw.w{color:#fde68a}#rwStk .ok{display:block;margin-top:3px;min-height:36px;line-height:36px;border-radius:12px;background:linear-gradient(135deg,#10b981,#06b6d4);font-size:13px;font-weight:900;text-align:center}#rwStk .tip{flex:none;margin-top:8px;text-align:center;font-size:12px;color:#c4b5fd}#rwStk .sq{flex:none;width:100%;box-sizing:border-box;margin-top:10px;padding:11px 15px;border-radius:99px;font-size:16px;color:#fff;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.18)}'
    + '#rwStkZ{position:fixed;inset:0;z-index:9790;display:flex;align-items:center;justify-content:center;pointer-events:none;background:rgba(2,6,23,0);transition:background .2s}#rwStkZ.on{background:rgba(2,6,23,.72)}#rwStkZ .c{display:flex;flex-direction:column;align-items:center;gap:12px;transform:translate(var(--x),var(--y)) scale(var(--s));opacity:.4;transition:transform .26s cubic-bezier(.2,1.25,.4,1),opacity .16s;will-change:transform}#rwStkZ.on .c{transform:none;opacity:1}#rwStkZ img{width:min(82vw,460px);height:min(62vh,460px);object-fit:contain;filter:drop-shadow(0 18px 40px rgba(0,0,0,.6))}#rwStkZ p{padding:7px 16px;border-radius:99px;font-size:14.5px;font-weight:800;color:#fff;background:rgba(30,27,75,.92)}'
    + '#rwMemeF{position:fixed;inset:0;z-index:9780;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(2,6,23,.78);color:#fff}#rwMemeF .sh{width:100%;max-width:400px;max-height:90dvh;overflow-y:auto;padding:18px;border-radius:30px;background:linear-gradient(170deg,#2a1d5c,#120f26);border:1px solid rgba(196,181,253,.45);animation:rwStkUp .3s}#rwMemeF b{font-size:18px}#rwMemeF img{display:block;margin:12px auto;max-width:100%;height:170px;object-fit:contain;border-radius:20px}#rwMemeF label{display:block;margin-top:10px;font-size:13.5px;font-weight:800;color:#ddd6fe}#rwMemeF input[type=text]{width:100%;box-sizing:border-box;margin-top:6px;padding:12px 14px;border-radius:16px;font-size:16px;color:#fff;background:#0d0b18;border:1px solid rgba(255,255,255,.2)}#rwMemeF .sd{display:flex;gap:8px;align-items:center;margin-top:6px}#rwMemeF .sd span{flex:1;min-width:0;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#d9d6f5}#rwMemeF .fx{display:flex;gap:7px;overflow-x:auto;margin-top:7px;padding:3px;scrollbar-width:none}#rwMemeF .fx button{flex:none}#rwMemeF .fx .on{background:#7c3aed!important;box-shadow:0 0 0 2px #ddd6fe}#rwMemeF button{min-height:44px;padding:0 15px;border-radius:99px;font-size:14px;font-weight:800;background:rgba(255,255,255,.12)}#rwMemeF .ac{display:flex;gap:8px;margin-top:18px}#rwMemeF .ac button{flex:1}#rwMemeF .go{background:linear-gradient(135deg,#8b5cf6,#ec4899)}#rwMemeF button:disabled{opacity:.45}'
    + 'img[src*="#stk"]{max-width:120px!important;max-height:120px!important;border:0!important;background:none!important;object-fit:contain}'
    + '#rwStk .tb{display:flex;gap:6px;margin-top:8px;flex:none}#rwStk .tb button{flex:1;min-height:44px;border-radius:99px;font-size:14px;font-weight:800;background:rgba(255,255,255,.08)}#rwStk .tb button.a{background:linear-gradient(135deg,#8b5cf6,#ec4899)}#rwMemeSug{position:fixed;z-index:9690;display:flex;gap:6px;max-width:min(292px,calc(100vw - 16px));overflow-x:auto;padding:6px;border-radius:18px;background:#1b1533;border:1px solid rgba(196,181,253,.5);box-shadow:0 10px 30px rgba(0,0,0,.5)}#rwMemeSug button{flex:none;width:64px;height:64px;border-radius:12px;background:rgba(255,255,255,.06)}#rwMemeSug img{width:100%;height:100%;object-fit:contain;max-width:none!important;max-height:none!important}'
    + '.rwStkBtn{flex:none;width:36px;height:36px;border-radius:50%;background:rgba(51,65,85,.8);font-size:16px}@media(prefers-reduced-motion:reduce){#rwStk *{animation:none!important}}';
  document.head.appendChild(css);
  function lib() { if (!state.settings) state.settings = {}; if (!Array.isArray(state.settings.stickers)) state.settings.stickers = []; return state.settings.stickers; }
  function save() { try { saveState(); } catch (e) {} }
  function keep(url) {
    var u = String(url || '').replace('#stk', ''); if (!OK.test(u)) return false; var L = lib(), i = L.indexOf(u); if (i >= 0) L.splice(i, 1);
    else if (L.length >= MAX) { showToast('คลังเต็มแล้ว (' + MAX + ' รูป) ลบบางรูปก่อนนะ', 'warn'); return false; }
    L.unshift(u); save(); return true;
  }
  var unHold = null;
  function close() { if (unHold) unHold(); unHold = null; if (el) el.remove(); el = null; }
  /* ---------- v2.531 คลังมีมกลาง (แอดมิน/ผู้ดูแลเพิ่มพร้อมคำสำคัญ) ---------- */
  var tab = 'mine', memes = null, memesT = 0, memesBusy = false;
  try { var mc = JSON.parse(localStorage.getItem('rw_memes') || 'null'); if (mc) memes = mc.rows; } catch (e) {}
  var staff = function () { var C = window.YukoCloud; return !!(C && /^(owner|admin|moderator)$/.test(C.myRole || '')); };
  async function loadMemes(force) {
    var C = window.YukoCloud; if (!C || !C.ready || !C.db || !C.user || memesBusy || (!force && Date.now() - memesT < 10 * 60000)) return; memesBusy = true;
    try { var own = C.myRole === 'owner', col = C.db.collection('memes'), q = await (own ? col.limit(300).get() : window.rwPack.get('memes', function () { return col.where('status', '==', 'live').limit(300); })); var docs = q.docs.slice();
      if (!own && staff()) { try { (await col.where('by', '==', C.user.uid).limit(100).get()).docs.forEach(function (d) { if (!docs.some(function (x) { return x.id === d.id; })) docs.push(d); }); } catch (e) {} }
      if (own) q.docs.forEach(function (d) { if (!d.data().status) d.ref.update({ status: 'live' }).catch(function () {}); });
      memes = docs.map(function (d) { var v = d.data(); return { id: d.id, u: v.url, k: v.keys || [], s: v.snd || '', fx: v.fx || '', ts: v.ts || 0, p: v.status === 'pending', b: v.by || '' }; }).filter(function (x) { return OK.test(x.u || ''); }).sort(function (a, b) { return b.ts - a.ts; }); memesT = Date.now(); localStorage.setItem('rw_memes', JSON.stringify({ rows: memes })); } catch (e) { memesT = Date.now() - 8 * 60000; }
    memesBusy = false; draw();
  }
  var key = function (v) { return String(v || '').toLowerCase().replace(/\s+/g, ''); };
  function match(text) { var t = key(text); if (!t || !memes) return []; return memes.filter(function (x) { return !x.p && x.k.some(function (k) { k = key(k); return k.length >= 2 && t.indexOf(k) >= 0; }); }).slice(0, 8); }
  var sug = null, sugT = 0;
  function hideSug() { if (sug) sug.remove(); sug = null; }
  var isBox = function (i) { return !!(i && i.matches && i.matches('#dmChatInput,[id^="cmt_in_"],[data-ein],#rwWc .tx')); };
  function suggest(inp) {
    var list = match(inp.value); if (!list.length) return hideSug();
    var t = inp.id === 'dmChatInput' ? { dm: true } : inp.hasAttribute('data-ein') ? { ein: inp } : inp.closest('#rwWc') ? { fn: function (u) { if (window.rwWcSendPic) window.rwWcSendPic(u); } } : { pid: inp.id.replace(/^cmt_in_/, '').replace(/_reels$/, '') };
    hideSug(); sug = document.createElement('div'); sug.id = 'rwMemeSug';
    sug.innerHTML = list.map(function (x) { return '<button type="button" data-u="' + escapeHtml(x.u) + '"><img src="' + escapeHtml(x.u) + '" alt="มีม">' + (x.s ? '🔊' : '') + '</button>'; }).join('');
    var r = inp.getBoundingClientRect(); sug.style.left = Math.max(8, Math.min(r.left, innerWidth - 300)) + 'px'; sug.style.top = Math.max(8, r.top - 82) + 'px';
    sug.addEventListener('pointerdown', function (e) { e.preventDefault(); });
    sug.addEventListener('click', function (e) { var b = e.target.closest('[data-u]'); if (!b) return; var u = b.dataset.u; hideSug(); inp.value = ''; target = t; use(u); });
    document.body.appendChild(sug);
  }
  document.addEventListener('input', function (e) { var i = e.target; if (!isBox(i)) return; loadMemes(); clearTimeout(sugT); sugT = setTimeout(function () { suggest(i); }, 180); }, true);
  document.addEventListener('focusout', function () { setTimeout(function () { var a = document.activeElement; if (!isBox(a)) hideSug(); }, 250); }, true);
  window.addEventListener('scroll', hideSug, true);
  var sq = '', fresh = true;
  function draw() {
    if (!el) return; var C = window.YukoCloud, own = !!(C && C.myRole === 'owner'), sys = tab === 'sys', L = lib().filter(function (u) { return OK.test(u); }), q = key(sq);
    var all = sys ? (memes || []).slice().sort(function (a, b) { return (b.p ? 1 : 0) - (a.p ? 1 : 0); }) : L.map(function (u) { return { u: u }; }), items = sys && q ? all.filter(function (x) { return x.k.some(function (w) { return key(w).indexOf(q) >= 0; }); }) : all, wait = sys ? all.filter(function (x) { return x.p; }).length : 0;
    el.querySelector('.hd b').innerHTML = (sys ? '😂 คลังมีมของระบบ' : '🖼️ สติกเกอร์ของฉัน') + '<small>' + (sys ? all.length + ' มีม' + (wait ? ' • 🟡 รออนุมัติ ' + wait : '') : L.length + '/' + MAX + ' รูป') + '</small>';
    el.querySelector('.tb').innerHTML = '<button type="button" data-s="tab" data-t="mine" class="' + (sys ? '' : 'a') + '">ของฉัน</button><button type="button" data-s="tab" data-t="sys" class="' + (sys ? 'a' : '') + '">คลังมีมของระบบ</button>'; el.querySelector('.sq').hidden = !sys || all.length < 7; el.querySelector('.sq').style.display = !sys || all.length < 7 ? 'none' : '';
    var canAdd = !sys || !!(C && C.user), g = el.querySelector('.gr'); /* v2.544 ทุกคนส่งมีมเข้าคลังกลางได้ เจ้าของอนุมัติก่อน */
    var h = (canAdd ? '<button type="button" class="it add" data-s="add">' + (busy ? '⏳<small>กำลังอัป…</small>' : '＋<small>' + (sys ? 'เพิ่มมีมระบบ' : 'เพิ่มรูปมีม') + '</small>') + '</button>' : '')
      + items.map(function (x, i) { return '<div role="button" tabindex="0" class="it" data-s="use" data-u="' + escapeHtml(x.u) + '" data-id="' + escapeHtml(x.id || '') + '" style="animation-delay:' + Math.min(i, 14) * 20 + 'ms"><span class="im"><img src="' + escapeHtml(x.u) + '" alt="สติกเกอร์" loading="lazy" decoding="async" draggable="false"></span>' + (sys && (x.s || (edit && own)) ? '<span class="sn" data-sn="' + escapeHtml(x.id) + '" role="button" aria-label="' + (x.s && !edit ? 'ฟังเสียง' : 'ใส่เสียง') + '">' + (x.s ? '🔊' : '＋🔊') + '</span>' : '') + (x.k ? '<span class="kw' + (x.p ? ' w' : '') + '">' + (x.p && !own ? '🟡 รออนุมัติ' : escapeHtml(x.k.join(', '))) + '</span>' : '') + (x.p && own ? '<span class="ok" role="button" data-ok="' + escapeHtml(x.id) + '">✓ อนุมัติ</span>' : '') + (edit && (!sys || staff()) ? '<u>✕</u>' : '') + '</div>'; }).join('')
      + (items.length ? '' : '<div class="em">' + (sys ? (q ? 'ไม่พบมีมที่ตรงกับคำนี้' : 'ยังไม่มีมีมในคลังระบบ') : 'ยังไม่มีสติกเกอร์ กด ＋ เพื่อเพิ่มรูปมีมของคุณ<br>หรือแตะสติกเกอร์ของเพื่อนค้างไว้เพื่อเก็บ') + '</div>');
    if (g.__h !== h) { var st = g.scrollTop; g.classList.toggle('first', fresh); g.innerHTML = h; g.__h = h; g.scrollTop = st; if (items.length) fresh = false; } /* ข้อมูลเดิม = ไม่วาดซ้ำ รูปไม่กระพริบ */
    var ed = el.querySelector('[data-s="edit"]'); ed.textContent = edit ? '✓ เสร็จ' : '⚙️ จัดการ'; ed.hidden = sys ? !staff() : !L.length; mark();
  }
  /* ---------- v2.548 กดค้าง = ขยายดู (มีเสียงก็เล่น) ปล่อยมือ = กลับที่เดิม ---------- */
  var zAt = 0;
  function zoom(b) {
    var im = b.querySelector('img'); if (!im) return null; var r = im.getBoundingClientRect(), m = (memes || []).find(function (x) { return x.u === b.dataset.u; }), z = document.createElement('div'); z.id = 'rwStkZ';
    z.style.setProperty('--x', r.left + r.width / 2 - innerWidth / 2 + 'px'); z.style.setProperty('--y', r.top + r.height / 2 - innerHeight / 2 + 'px'); z.style.setProperty('--s', Math.max(.12, r.width / Math.min(innerWidth * .82, 460)));
    var c = document.createElement('div'); c.className = 'c'; var i = document.createElement('img'); i.src = im.currentSrc || im.src; i.alt = ''; c.appendChild(i); if (tab === 'sys' && m && m.k.length) { var t = document.createElement('p'); t.textContent = (m.s ? '🔊 ' : '') + m.k.join(', '); c.appendChild(t); }
    var fz = window.rwStickers.fx(b.dataset.u); if (fz) i.className = 'rwMv lo rwMv-' + fz; z.appendChild(c); document.body.appendChild(z); if (fz) setTimeout(function () { if (z.isConnected) window.rwMemeBrain.burst(i, fz); }, 260); void z.offsetWidth; z.classList.add('on'); b.classList.add('hd2'); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} if (tab === 'sys' && m && m.s && window.rwMemeSnd) window.rwMemeSnd.play(m.s);
    return function () { zAt = Date.now(); z.classList.remove('on'); b.classList.remove('hd2'); if (window.rwMemeSnd && window.rwMemeSnd.stop) window.rwMemeSnd.stop(); setTimeout(function () { z.remove(); }, 270); };
  }
  function holds(g) {
    var tm = 0, back = null, x = 0, y = 0;
    g.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    g.addEventListener('touchmove', function (e) { if (back) e.preventDefault(); }, { passive: false });
    g.addEventListener('pointerdown', function (e) { var b = e.target.closest('.it[data-u]'); if (!b || e.button > 0 || e.target.closest('[data-ok],[data-sn],u')) return; x = e.clientX; y = e.clientY; clearTimeout(tm); tm = setTimeout(function () { back = zoom(b); }, 280); });
    g.addEventListener('pointermove', function (e) { if (!back && Math.hypot(e.clientX - x, e.clientY - y) > 9) clearTimeout(tm); });
    var up = function () { clearTimeout(tm); if (back) { back(); back = null; } }; ['pointerup', 'pointercancel'].forEach(function (k) { window.addEventListener(k, up, true); }); window.addEventListener('blur', up);
    return function () { up(); ['pointerup', 'pointercancel'].forEach(function (k) { window.removeEventListener(k, up, true); }); window.removeEventListener('blur', up); };
  }
  /* ---------- v2.548 ฟอร์มมีม: เดิมถามด้วย prompt/confirm แล้วค่อยเปิดหน้าเลือกไฟล์ iPhone ไม่ยอมเปิดให้ โค้ดเลยค้างรอและมีมหายเงียบ • ตอนนี้ปุ่มเลือกเสียงกดเองจริง ---------- */
  function memeForm(o) {
    var d = document.createElement('div'), C = window.YukoCloud, isOwn = C.myRole === 'owner', snd = null, src = o.file ? URL.createObjectURL(o.file) : o.meme.u, pv = null, pvU = '', off = o.meme ? o.meme.s : '', sending = false; d.id = 'rwMemeF'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'มีม');
    d.innerHTML = '<div class="sh"><b>' + (o.meme ? '✏️ แก้ไขมีม' : '😂 เพิ่มมีมเข้าคลังระบบ') + '</b><img alt="ตัวอย่างมีม"><label>คำสำคัญ (คั่นด้วย , )<input type="text" maxlength="200" placeholder="555, ขำ, ตลก"></label><label>ท่าขยับ</label><div class="fx"></div><label>เสียง (ไม่บังคับ ใช้ 12 วินาทีแรก)</label><div class="sd"><span></span><button type="button" data-m="play" aria-label="ฟังเสียง" hidden>▶</button><button type="button" data-m="snd"></button><button type="button" data-m="rm" aria-label="เอาเสียงออก" hidden>✕</button></div><input type="file" accept="audio/*,.mp3,.m4a,.wav,.aac,.ogg,.opus,.caf,video/mp4,video/quicktime" hidden><div class="ac"><button type="button" data-m="x">ยกเลิก</button><button type="button" data-m="go" class="go">' + (o.meme ? 'บันทึก' : isOwn ? 'เพิ่มเข้าคลัง' : 'ส่งให้อนุมัติ') + '</button></div></div>';
    document.body.appendChild(d); d.querySelector('img').src = src; var kw = d.querySelector('input[type=text]'), fi = d.querySelector('input[type=file]'), go = d.querySelector('[data-m=go]'), btn = function (k) { return d.querySelector('[data-m=' + k + ']'); }; if (o.meme) kw.value = o.meme.k.join(', ');
    var B = window.rwMemeBrain, fx = (o.meme && o.meme.fx) || '', own = !!fx, fb = d.querySelector('.fx'), im = d.querySelector('img'); var fxP = function () { fb.innerHTML = B.FX.map(function (f) { return '<button type="button" data-m="fx" data-k="' + f[0] + '" class="' + (fx === f[0] ? 'on' : '') + '">' + f[1] + '</button>'; }).join(''); im.className = fx ? 'rwMv lo rwMv-' + fx : ''; };
    var guess = function () { if (own) return; var g = B.feel(kw.value) || 'bounce'; if (g !== fx) { fx = g; fxP(); } }; kw.addEventListener('input', guess); if (own) fxP(); else guess(); /* เดาท่าจากคำสำคัญ กดเปลี่ยนได้ */
    var paint = function () { d.querySelector('.sd span').textContent = snd ? '🔊 ' + snd.name : off ? '🔊 มีเสียงอยู่แล้ว' : 'ยังไม่มีเสียง'; btn('snd').textContent = snd || off ? 'เปลี่ยน' : '＋ เลือกไฟล์เสียง'; btn('play').hidden = !(snd || off); btn('rm').hidden = !snd; }; paint();
    var end = function () { if (pv) pv.pause(); if (pvU) URL.revokeObjectURL(pvU); if (o.file) URL.revokeObjectURL(src); d.remove(); };
    fi.addEventListener('change', function () { var f = fi.files && fi.files[0]; fi.value = ''; if (!f) return; if (f.size > 20 * 1048576) return showToast('ไฟล์เสียงใหญ่เกิน 20MB', 'warn'); snd = f; paint(); });
    d.addEventListener('click', async function (e) {
      var b = e.target.closest('[data-m]'); if (!b || sending) return; var m = b.dataset.m;
      if (m === 'x') return end(); if (m === 'fx') { own = true; fx = b.dataset.k; fxP(); return B.burst(im, fx); } if (m === 'snd') return fi.click(); if (m === 'rm') { snd = null; return paint(); }
      if (m === 'play') { if (!pv) { pv = new Audio(); pv.__rwK = 'fx'; } if (!pv.paused) return pv.pause(); if (snd) { if (pvU) URL.revokeObjectURL(pvU); pvU = URL.createObjectURL(snd); } pv.src = snd ? pvU : off; pv.play().catch(function () { showToast('เปิดไฟล์เสียงนี้ไม่ได้ ลองไฟล์อื่น', 'warn'); }); return; }
      var words = kw.value.split(/[,，]/).map(function (x) { return x.trim().slice(0, 30); }).filter(Boolean).slice(0, 12); if (!words.length) { kw.focus(); return showToast('ใส่คำสำคัญอย่างน้อย 1 คำ', 'warn'); }
      sending = true; go.disabled = true; var say = function (t) { go.textContent = t; };
      try {
        var su = off; if (snd) { say('กำลังอัปเสียง…'); su = await upSound(snd); }
        if (o.meme) { say('กำลังบันทึก…'); await C.db.collection('memes').doc(o.meme.id).update(Object.assign({ keys: words }, fx ? { fx: fx } : {}, su ? { snd: su } : {})); showToast('บันทึกมีมแล้ว', 'success'); }
        else { say('กำลังอัปรูป…'); var u = await upload(o.file); if (!u) throw new Error('อัปรูปไม่สำเร็จ'); await C.db.collection('memes').add(Object.assign({ url: u, keys: words, by: C.user.uid, ts: Date.now(), status: isOwn ? 'live' : 'pending' }, fx ? { fx: fx } : {}, su ? { snd: su } : {})); showToast(isOwn ? 'เพิ่มเข้าคลังมีมแล้ว' : 'ส่งแล้ว รอเจ้าของอนุมัติค่ะ', 'success'); }
        end(); loadMemes(true);
      } catch (er) { sending = false; go.disabled = false; say('ลองอีกครั้ง'); showToast(er && er.code === 'permission-denied' ? 'ยังไม่มีสิทธิ์ หรือต้องวางกฎ Firestore ใหม่' : (er && er.message) || 'บันทึกไม่สำเร็จ', 'warn'); }
    });
  }
  /* v2.553 ลบต้องยืนยันทุกครั้ง เห็นรูปที่จะลบ */
  function sureDel(u, sys) {
    return new Promise(function (ok) {
      var d = document.createElement('div'); d.id = 'rwMemeF'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-label', 'ยืนยันการลบ'); d.innerHTML = '<div class="sh" style="text-align:center"><b>ลบ' + (sys ? 'มีมนี้ออกจากคลังระบบ' : 'สติกเกอร์นี้') + '?</b><img alt="รูปที่จะลบ"><p style="font-size:14px;color:#ddd6fe">' + (sys ? 'ทุกคนจะใช้มีมนี้ไม่ได้อีก และกู้คืนไม่ได้' : 'ลบแล้วต้องเพิ่มรูปใหม่เอง') + '</p><div class="ac"><button type="button" data-y="0">ไม่ลบ</button><button type="button" data-y="1" style="background:#dc2626">ลบเลย</button></div></div>';
      d.querySelector('img').src = u; document.body.appendChild(d); d.addEventListener('click', function (e) { var b = e.target.closest('[data-y]'); if (!b && e.target !== d) return; d.remove(); ok(!!b && b.dataset.y === '1'); }); d.querySelector('[data-y="0"]').focus();
    });
  }
  async function upSound(f) {
    var fd = new FormData(); fd.append('file', f); fd.append('upload_preset', CLD_PRESET); fd.append('folder', 'yuko/voice/' + window.YukoCloud.user.uid);
    var j = null; try { var r = await fetch('https://api.cloudinary.com/v1_1/v2kacv7m/video/upload', { method: 'POST', body: fd }); j = await r.json(); } catch (e) { throw new Error('อัปเสียงไม่สำเร็จ เช็กอินเทอร์เน็ตแล้วลองใหม่'); }
    if (!j || !j.public_id) throw new Error('ไฟล์นี้ใช้เป็นเสียงไม่ได้ ลอง MP3 หรือ M4A'); return 'https://res.cloudinary.com/v2kacv7m/video/upload/' + (j.duration > 12 ? 'du_12/' : '') + 'f_mp3,br_192k/' + j.public_id + '.mp3';
  }
  function open(t, startTab) {
    target = t; picks = []; if (startTab) { tab = startTab; if (startTab === 'sys') loadMemes(true); } edit = false; sq = ''; fresh = true; close(); el = document.createElement('div'); el.id = 'rwStk';
    el.innerHTML = '<div class="sh"><div class="hd"><b>🖼️ สติกเกอร์ของฉัน</b><button type="button" data-s="edit"></button><button type="button" data-s="x">✕</button></div><div class="tb"></div><input type="search" class="sq" placeholder="ค้นหาจากคำสำคัญ"><div class="gr"></div><div class="tip">แตะเพื่อส่ง • กดค้างเพื่อขยายดู</div><input type="file" accept="image/*" multiple hidden></div>';
    document.body.appendChild(el); draw(); unHold = holds(el.querySelector('.gr')); el.querySelector('.sq').addEventListener('input', function (e) { sq = e.target.value; draw(); });
    el.querySelector('input[type=file]').addEventListener('change', async function (e) {
      var files = Array.prototype.slice.call(e.target.files || []).slice(0, 10); e.target.value = ''; if (!files.length) return;
      if (!(window.YukoCloud && window.YukoCloud.user && window.rwCmtUploadMedia)) return showToast('เข้าสู่ระบบ Cloud ก่อนจึงจะเพิ่มสติกเกอร์ได้ค่ะ', 'warn');
      if (tab === 'sys') return memeForm({ file: files[0] });
      busy = true; draw();
      for (var i = 0; i < files.length; i++) { var u = await upload(files[i]); if (!u) break; keep(u); draw(); }
      busy = false; draw();
    });
    el.addEventListener('click', function (e) {
      if (Date.now() - zAt < 500) { e.stopPropagation(); return; } if (e.target === el) return close();
      var okb = e.target.closest('[data-ok]'); if (okb) { e.stopPropagation(); window.YukoCloud.db.collection('memes').doc(okb.dataset.ok).update({ status: 'live' }).then(function () { var mm = (memes || []).find(function (x) { return x.id === okb.dataset.ok; }); if (mm && window.rwTellTeam) window.rwTellTeam(mm.b, '🎉 มีมของคุณผ่านแล้ว ทุกคนใช้ได้เลย'); loadMemes(true); }).catch(function () { showToast('อนุมัติไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่)', 'warn'); }); return; }
      var sn = e.target.closest('[data-sn]'); if (sn) { e.stopPropagation(); var mx = (memes || []).find(function (x) { return x.id === sn.dataset.sn; }); if (!mx) return; if (!edit && mx.s) return window.rwMemeSnd.play(mx.s, sn); if (window.YukoCloud.myRole !== 'owner') return showToast('ใส่เสียงให้มีมเดิมได้เฉพาะเจ้าของค่ะ', 'info'); return memeForm({ meme: mx }); }
      var b = e.target.closest('[data-s]'); if (!b) return; var k = b.dataset.s;
      if (k === 'tab') { tab = b.dataset.t; edit = false; draw(); if (tab === 'sys') loadMemes(true); return; }
      if (edit && tab === 'sys' && k === 'use' && staff()) { var id = b.dataset.id, mo = (memes || []).find(function (x) { return x.id === id; }); if (!e.target.closest('u')) { if (window.YukoCloud.myRole === 'owner' && mo) memeForm({ meme: mo }); return; } sureDel(b.dataset.u, true).then(function (y) { if (y) window.YukoCloud.db.collection('memes').doc(id).delete().then(function () { loadMemes(true); }).catch(function () { showToast('ลบไม่สำเร็จ', 'warn'); }); }); return; }
      if (k === 'x') close(); else if (k === 'edit') { edit = !edit; draw(); } else if (k === 'add') { if (!busy) el.querySelector('input[type=file]').click(); }
      else if (edit) { sureDel(b.dataset.u, false).then(function (y) { if (!y) return; var L = lib(), i = L.indexOf(b.dataset.u); if (i >= 0) L.splice(i, 1); save(); draw(); }); }
      else if (k === 'sendpk') { var us = picks.map(function (p) { return p.u; }); picks = []; close(); use(us); }
      else if (target && (target.dm || target.fn)) { var url = b.dataset.u; close(); use(url); }
      else if (target) pick(b);
    });
  }
  /* GIF/PNG/WebP ส่งไฟล์เดิม (ภาพขยับ + พื้นใสไม่หาย) • อื่น ๆ บีบก่อน */
  async function upload(f) {
    if (!/^image\/(gif|png|webp)$/.test(f.type || '') || f.size > 5 * 1048576) return window.rwCmtUploadMedia({ kind: 'image', file: f, max: 480 });
    try {
      var fd = new FormData(); fd.append('file', f); fd.append('upload_preset', CLD_PRESET); fd.append('folder', 'yuko/cmt/' + window.YukoCloud.user.uid);
      var r = await fetch('https://api.cloudinary.com/v1_1/v2kacv7m/image/upload', { method: 'POST', body: fd }), j = await r.json();
      if (!r.ok || !j.public_id) throw new Error((j.error && j.error.message) || 'ลองใหม่');
      return 'https://res.cloudinary.com/v2kacv7m/image/upload/w_320,c_limit,q_auto,f_auto,fl_animated/' + j.public_id;
    } catch (e) { showToast('เพิ่มสติกเกอร์ไม่สำเร็จ: ' + ((e && e.message) || 'ลองใหม่'), 'warn'); return ''; }
  }
  /* v2.544 คอมเมนต์: แนวตั้งได้ 3 รูปเรียงแถว • แนวนอนรูปเดียว */
  var picks = [];
  function mark() {
    if (!el) return; el.querySelectorAll('.it[data-u]').forEach(function (b) { var i = picks.findIndex(function (p) { return p.u === b.dataset.u; }), n = b.querySelector('.pn'); b.classList.toggle('pk', i >= 0); if (n) n.remove(); if (i >= 0) b.insertAdjacentHTML('beforeend', '<span class="pn">' + (i + 1) + '</span>'); });
    var g = el.querySelector('.pgo'); if (!picks.length) { if (g) g.remove(); return; } if (!g) { g = document.createElement('button'); g.type = 'button'; g.className = 'pgo'; g.setAttribute('data-s', 'sendpk'); el.querySelector('.sh').appendChild(g); }
    g.textContent = '➤ ส่ง ' + picks.length + ' รูป' + (picks[0].w ? ' (แนวนอนส่งได้รูปเดียว)' : ' • เลือกได้สูงสุด 3');
  }
  function pick(b) {
    var u = b.dataset.u, i = picks.findIndex(function (p) { return p.u === u; }), im = b.querySelector('img'), wide = !!im && im.naturalWidth > im.naturalHeight * 1.1;
    if (i >= 0) picks.splice(i, 1); else if (wide || (picks[0] && picks[0].w)) picks = [{ u: u, w: wide }]; else if (picks.length >= 3) return showToast('เลือกได้สูงสุด 3 รูปค่ะ', 'info'); else picks.push({ u: u, w: false });
    mark();
  }
  function use(url) {
    if (!target) return; url = [].concat(url).join('#stk ');
    var had = target.ein ? target.ein.value : (((window.rwPostBox(target.pid || '') || document).querySelector('input[id^="cmt_in_"]') || {}).value || '');
    if (!target.dm && !target.fn && had.trim().length + url.length + 12 > 500) return showToast('ข้อความยาวเกินไป ลดข้อความหรือจำนวนรูปนะคะ', 'warn');
    if (target.fn) { var fn = target.fn; return url.split(/\s+/).filter(Boolean).forEach(function (u, i) { setTimeout(function () { fn(u.replace('#stk', '')); }, i * 1300); }); } /* v2.575 หลายรูป = ส่งทีละข้อความ เว้นจังหวะตามกฎกันส่งรัว */
    if (target.dm) return sendDm(url + '#stk');
    if (target.ein) { var ei = target.ein, eb = ei.isConnected && ei.parentNode.querySelector('[data-eng="csend"]'); if (!eb) return; ei.value = (ei.value.trim() ? ei.value.trim() + ' ' : '') + url + '#stk'; eb.click(); return; }
    var art = window.rwPostBox(target.pid); if (!art) return;
    var inp = art.querySelector('input[id^="cmt_in_"]'), go = art.querySelector('[data-add-cmt]'); if (!inp || !go) return;
    inp.value = (inp.value.trim() ? inp.value.trim() + ' ' : '') + url + '#stk'; go.click();
  }
  function sendDm(url) {
    var peer = typeof activeDmPeerId !== 'undefined' ? activeDmPeerId : ''; var cu = (state.users || []).find(function (x) { return x.id === state.currentUserId; }); if (!peer || !cu) return;
    var key = dmRoomKey(cu.id, peer); if (!state.directChats || typeof state.directChats !== 'object') state.directChats = {}; if (!Array.isArray(state.directChats[key])) state.directChats[key] = [];
    /* v2.575 เลือกหลายรูป = หนึ่งข้อความต่อรูป (เดิมต่อลิงก์รวมกัน รูปเสีย) */
    String(url).split(/\s+/).filter(Boolean).slice(0, 3).forEach(function (u, i) { var msg = { from: cu.id, to: peer, text: '', murl: u, mkind: 'image', ts: Date.now() + i }; try { if (window.YukoCloud && window.YukoCloud.dmSend) window.YukoCloud.dmSend(peer, msg); } catch (e) {} state.directChats[key].push(msg); });
    save(); try { renderPrivateChat(); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var eb = e.target.closest && e.target.closest('[data-stk-ein]'); if (eb) { e.preventDefault(); e.stopPropagation(); return open({ ein: eb.parentNode.querySelector('[data-ein]') }); }
    var b = e.target.closest && e.target.closest('[data-stk-lib],#btnDmStk'); if (!b) return; e.preventDefault(); e.stopPropagation();
    open(b.id === 'btnDmStk' ? { dm: true } : { pid: b.getAttribute('data-stk-lib') });
  }, true);
  /* แตะสติกเกอร์ของเพื่อนค้างไว้ = เก็บเข้าคลัง */
  var t = 0;
  document.addEventListener('pointerdown', function (e) {
    var i = e.target; if (!i || i.tagName !== 'IMG' || i.closest('#rwStk') || !(i.classList.contains('stk') || (i.getAttribute('src') || '').indexOf('#stk') > 0)) return;
    var x = e.clientX, y = e.clientY;
    var stop = function (ev) { if (ev && ev.type === 'pointermove' && Math.hypot(ev.clientX - x, ev.clientY - y) < 10) return; clearTimeout(t); ['pointerup', 'pointercancel', 'pointermove'].forEach(function (n) { document.removeEventListener(n, stop, true); }); };
    ['pointerup', 'pointercancel', 'pointermove'].forEach(function (n) { document.addEventListener(n, stop, true); });
    t = setTimeout(function () { stop(); if (keep(i.getAttribute('src'))) showToast('เก็บสติกเกอร์เข้าคลังแล้ว 🖼️', 'success'); }, 550);
  }, true);
  var dm = $('btnSendDm');
  if (dm && !$('btnDmStk')) { var b = document.createElement('button'); b.type = 'button'; b.id = 'btnDmStk'; b.className = 'rwStkBtn'; b.title = 'สติกเกอร์ของฉัน'; b.textContent = '🖼️'; dm.parentNode.insertBefore(b, dm); }
  setTimeout(loadMemes, 7000);
  window.rwStickers = { all: function () { loadMemes(); return (memes || []).filter(function (x) { return !x.p; }); }, fx: function (u) { var x = (memes || []).find(function (m) { return m.u === u; }); return x ? x.fx || (window.rwMemeBrain ? window.rwMemeBrain.feel(x.k.join(' ')) : '') : ''; }, open: open, keep: keep, match: match, sound: function (u) { var x = (memes || []).find(function (m) { return m.u === u && m.s; }); return x ? x.s : ''; } };
})();
