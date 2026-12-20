p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
lines=s.split('\n')
idx=[i for i,l in enumerate(lines) if l.startswith('      const ovs = (st.ov || []).map((v, i) => `<div data-ov=')]
assert len(idx)==1
lines[idx[0]]="      const ovs = (st.ov || []).map((v, i) => storyOvHtml(v, i, o)).join('');"
s='\n'.join(lines)
helper = r"""    /* v2.243 ชั้นข้อความ/สติกเกอร์ตกแต่งได้: กรอบ เอฟเฟกต์ ฟอนต์ สี หมุน */
    const STORY_PAL = ['#ffffff', '#111827', '#fde047', '#f97316', '#ef4444', '#f472b6', '#a855f7', '#38bdf8', '#22d3ee', '#4ade80', '#84cc16', '#fb7185'];
    const STORY_FONTS = [['ปกติ', 'inherit'], ['เซอริฟ', 'Georgia,"Times New Roman",serif'], ['โค้ด', '"Courier New",monospace'], ['หนา', 'Impact,"Arial Black",sans-serif'], ['ลายมือ', '"Comic Sans MS","Chalkboard SE",cursive'], ['มน', 'ui-rounded,"Arial Rounded MT Bold",sans-serif']];
    const STORY_FRAMES = ['ไม่มี', 'เส้น', 'ป้ายสี', 'กล่องดำ', 'ขอบคู่', 'นีออน', 'ประ', 'ป้ายขาว'];
    const STORY_FX = ['ปกติ', 'ขอบดำ', 'นีออน', 'รุ้ง', 'กะพริบ', 'ลอย', '3D'];
    function storyOvHtml(v, i, o) {
      const c = String(v.c || '#fff'), fc = String(v.fc || c), f = Number(v.f || 0), fx = Number(v.fx || 0), ff = STORY_FONTS[Number(v.ff || 0)] || STORY_FONTS[0], r = Number(v.r || 0);
      let col = c, inner = 'font-family:' + ff[1] + ';';
      if (fx === 0) inner += 'text-shadow:0 2px 8px rgba(0,0,0,.55);';
      else if (fx === 1) inner += '-webkit-text-stroke:.07em #000;paint-order:stroke fill;';
      else if (fx === 2) { col = '#fff'; inner += 'text-shadow:0 0 .12em ' + c + ',0 0 .35em ' + c + ',0 0 .7em ' + c + ';'; }
      else if (fx === 3) { col = 'transparent'; inner += 'background:linear-gradient(90deg,#f43f5e,#f59e0b,#22c55e,#38bdf8,#a78bfa,#f43f5e);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;animation:rwStRb 3s linear infinite;'; }
      else if (fx === 4) inner += 'text-shadow:0 2px 8px rgba(0,0,0,.55);animation:rwStBl 1s ease-in-out infinite;';
      else if (fx === 5) inner += 'text-shadow:0 2px 8px rgba(0,0,0,.55);animation:rwStFl 2.4s ease-in-out infinite;';
      else if (fx === 6) inner += 'text-shadow:.04em .04em 0 #000,.08em .08em 0 ' + fc + ';';
      if (f === 1) inner += 'border:.07em solid ' + fc + ';border-radius:.3em;padding:.18em .5em;';
      else if (f === 2) inner += 'background:' + fc + ';border-radius:999px;padding:.15em .6em;' + (fx === 3 ? '' : 'text-shadow:none;');
      else if (f === 3) inner += 'background:rgba(0,0,0,.6);border-radius:.3em;padding:.18em .5em;';
      else if (f === 4) inner += 'border:.14em double ' + fc + ';border-radius:.2em;padding:.18em .5em;';
      else if (f === 5) inner += 'border:.06em solid ' + fc + ';border-radius:.3em;padding:.18em .5em;box-shadow:0 0 .4em ' + fc + ',inset 0 0 .4em ' + fc + ';';
      else if (f === 6) inner += 'border:.07em dashed ' + fc + ';border-radius:.3em;padding:.18em .5em;';
      else if (f === 7) { inner += 'background:#fff;border-radius:.2em;padding:.15em .5em;box-shadow:0 .08em .3em rgba(0,0,0,.4);'; if (fx !== 3) col = '#111827'; }
      const sel = o.sel === i ? 'outline:2px dashed rgba(255,255,255,.85);outline-offset:3px;border-radius:8px;' : '';
      return '<div data-ov="' + i + '" class="absolute ' + (o.edit ? 'cursor-move' : 'pointer-events-none') + '" style="left:' + v.x + '%;top:' + v.y + '%;transform:translate(-50%,-50%) rotate(' + r + 'deg);font-size:calc(var(--sw,360px)*' + v.s + ');color:' + col + ';font-weight:800;line-height:1.15;white-space:pre-wrap;text-align:center;max-width:92%;touch-action:none;' + sel + '"><div style="' + inner + 'display:inline-block;color:' + col + '">' + escapeHtml(v.v) + '</div></div>';
    }
"""
rep("    function storyFitWidth(stage) {", helper + "    function storyFitWidth(stage) {")
# editor state
rep("const SE = { media: null, file: null, dur: 0, start: 0, end: 60, ov: [], sel: -1, bg: 0, ci: 0 };","const SE = { media: null, file: null, dur: 0, start: 0, end: 60, ov: [], sel: -1, bg: 0, ci: 0, edit: -1, lt: 0, li: -1, pinch: false };")
rep("Object.assign(SE, { media: null, file: null, dur: 0, start: 0, end: 60, ov: [], sel: -1, bg: 0, ci: 0 });","Object.assign(SE, { media: null, file: null, dur: 0, start: 0, end: 60, ov: [], sel: -1, bg: 0, ci: 0, edit: -1, lt: 0, li: -1, pinch: false }); try { document.getElementById('rwSeStyle')?.classList.add('hidden'); } catch (e) {}")
# drag: skip when pinching; double tap edit
rep("const mv = (ev) => { moved = true;","const mv = (ev) => { if (SE.pinch) return; moved = true;")
rep("if (was !== i || !moved) seRender(); };","if (was !== i || !moved) seRender(); if (!moved && !SE.pinch) { const nw = Date.now(); if (SE.li === i && nw - SE.lt < 360) { SE.lt = 0; if (window.seStartEdit) window.seStartEdit(i); } else { SE.lt = nw; SE.li = i; } } if (window.seStyleSync) window.seStyleSync(); };")
rep("st.onpointerdown = (e) => { if (!e.target.closest('[data-ov]') && SE.sel !== -1) { SE.sel = -1; seRender(); } };","st.onpointerdown = (e) => { if (SE.pinch) return; if (!e.target.closest('[data-ov]') && SE.sel !== -1) { SE.sel = -1; seRender(); if (window.seStyleSync) window.seStyleSync(); } };")
# text add / edit
rep("""const t = ($('seTextInput').value || '').trim(); if (!t) return; SE.ov.push({ t: 'text', v: t, x: 50, y: 50, s: 0.08, c: STORY_COLORS[SE.ci % STORY_COLORS.length] }); SE.sel = SE.ov.length - 1; $('seTextInput').value = ''; $('seTextRow').classList.add('hidden'); seRender(); });""","""const t = ($('seTextInput').value || '').trim(); if (!t) return; if (SE.edit >= 0 && SE.ov[SE.edit]) { SE.ov[SE.edit].v = t; SE.sel = SE.edit; SE.edit = -1; $('seTextAdd').textContent = 'เพิ่ม'; } else { SE.ov.push({ t: 'text', v: t, x: 50, y: 50, s: 0.08, c: STORY_COLORS[SE.ci % STORY_COLORS.length], f: 0, fx: 0, ff: 0, r: 0 }); SE.sel = SE.ov.length - 1; } $('seTextInput').value = ''; $('seTextRow').classList.add('hidden'); seRender(); if (window.seStyleSync) window.seStyleSync(); });""")
rep("sr?.addEventListener('click', (e) => { const b = e.target.closest('[data-se-stk]'); if (!b) return; SE.ov.push({ t: 'sticker', v: b.dataset.seStk, x: 50, y: 50, s: 0.22, c: '#fff' }); SE.sel = SE.ov.length - 1; seRender(); });","sr?.addEventListener('click', (e) => { const b = e.target.closest('[data-se-stk]'); if (!b) return; SE.ov.push({ t: 'sticker', v: b.dataset.seStk, x: 50, y: 50, s: 0.22, c: '#fff', r: 0 }); SE.sel = SE.ov.length - 1; seRender(); if (window.seStyleSync) window.seStyleSync(); });")
# toolbar button
rep("""      <button type="button" id="seBtnBigger" class="px-3 py-2 rounded-full bg-white/15">A+</button>""","""      <button type="button" id="rwSeBtnStyle" class="px-3 py-2 rounded-full bg-fuchsia-600/80">✨ ตกแต่ง</button>
      <button type="button" id="seBtnBigger" class="px-3 py-2 rounded-full bg-white/15">A+</button>""")
rep("ov: JSON.stringify(st.ov || []).slice(0, 4000)","ov: (function () { const a = (st.ov || []).slice(); let j = JSON.stringify(a); while (j.length > 12000 && a.length) { a.pop(); j = JSON.stringify(a); } return j; })()")
mod = r"""    // ===== v2.243 Story: แผงตกแต่ง + บีบนิ้วย่อ/ขยาย/หมุน + ดับเบิลคลิกแก้ข้อความ + จัดชั้น =====
    (function () {
      const $ = function (id) { return document.getElementById(id); };
      function cur() { return SE.sel >= 0 ? SE.ov[SE.sel] : null; }
      function chips(key, arr, val) { return arr.map(function (n, i) { const nm = Array.isArray(n) ? n[0] : n; return '<button type="button" data-ss="' + key + '" data-i="' + i + '" style="flex:none;padding:6px 11px;border-radius:999px;font-size:11px;font-weight:700;background:' + (i === val ? '#c026d3' : 'rgba(255,255,255,.14)') + '">' + nm + '</button>'; }).join(''); }
      function sw(key, val) { return STORY_PAL.map(function (c) { return '<button type="button" data-ss="' + key + '" data-c="' + c + '" style="flex:none;width:26px;height:26px;border-radius:50%;background:' + c + ';border:2px solid ' + (String(val || '').toLowerCase() === c ? '#fff' : 'rgba(255,255,255,.25)') + '"></button>'; }).join('') + '<input type="color" data-ss="' + key + 'x" value="' + (/^#[0-9a-f]{6}$/i.test(val || '') ? val : '#ffffff') + '" style="flex:none;width:30px;height:26px;border:none;background:none;padding:0">'; }
      function panel() {
        let p = $('rwSeStyle'); const o = cur();
        if (!p) { p = document.createElement('div'); p.id = 'rwSeStyle'; p.className = 'hidden'; p.style.cssText = 'padding:8px 12px;max-height:34vh;overflow-y:auto;font-size:11px;background:rgba(0,0,0,.35)'; const row = $('seStickerRow'); row.parentNode.insertBefore(p, row.nextSibling); }
        if (!o) { p.innerHTML = '<div style="padding:8px;color:#cbd5e1">แตะข้อความหรือสติกเกอร์บนภาพก่อน แล้วตกแต่งได้เลย • บีบสองนิ้วเพื่อย่อ/ขยาย/หมุน • แตะสองครั้งเพื่อแก้ข้อความ</div>'; return; }
        const R = function (t, h) { return '<div style="margin-top:6px;color:#cbd5e1">' + t + '</div><div style="display:flex;gap:6px;overflow-x:auto;padding:3px 0;align-items:center">' + h + '</div>'; };
        const isT = o.t === 'text';
        p.innerHTML = (isT ? R('กรอบ', chips('f', STORY_FRAMES, Number(o.f || 0))) + R('เอฟเฟกต์', chips('fx', STORY_FX, Number(o.fx || 0))) + R('ฟอนต์', chips('ff', STORY_FONTS, Number(o.ff || 0))) + R('สีตัวอักษร / แสง', sw('c', o.c)) + R('สีกรอบ / พื้น', sw('fc', o.fc || o.c)) : R('เอฟเฟกต์', chips('fx', STORY_FX, Number(o.fx || 0))))
          + R('ขนาด', '<input type="range" data-ss="s" min="3" max="60" value="' + Math.round(o.s * 100) + '" style="flex:1">') + R('หมุน ' + Math.round(o.r || 0) + '°', '<input type="range" data-ss="r" min="-180" max="180" value="' + Math.round(o.r || 0) + '" style="flex:1"><button type="button" data-ss="r0" style="flex:none;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.14)">0°</button>')
          + R('ชั้น (เลเยอร์ ' + (SE.sel + 1) + '/' + SE.ov.length + ')', '<button type="button" data-ss="up" style="flex:none;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.14)">⬆ ขึ้นหน้า</button><button type="button" data-ss="down" style="flex:none;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.14)">⬇ ถอยหลัง</button><button type="button" data-ss="dup" style="flex:none;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.14)">📄 ทำซ้ำ</button>' + (isT ? '<button type="button" data-ss="edit" style="flex:none;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.14)">✏️ แก้ข้อความ</button>' : ''));
      }
      window.seStyleSync = function () { const p = $('rwSeStyle'); if (p && !p.classList.contains('hidden')) panel(); };
      window.seStartEdit = function (i) { const o = SE.ov[i]; if (!o || o.t !== 'text') return; SE.edit = i; SE.sel = i; const r = $('seTextRow'), inp = $('seTextInput'); r.classList.remove('hidden'); $('seStickerRow').classList.add('hidden'); inp.value = o.v; $('seTextAdd').textContent = 'บันทึก'; inp.focus(); try { inp.select(); } catch (e) {} seRender(); };
      $('rwSeBtnStyle')?.addEventListener('click', function () { panel(); $('rwSeStyle').classList.toggle('hidden'); });
      document.addEventListener('input', function (e) { const t = e.target; if (!t || !t.getAttribute) return; const k = t.getAttribute('data-ss'); if (!k) return; const o = cur(); if (!o) return; if (k === 's') { o.s = Math.max(0.03, Math.min(0.6, Number(t.value) / 100)); seRender(); } else if (k === 'r') { o.r = Number(t.value); seRender(); } else if (k === 'cx') { o.c = t.value; seRender(); panel(); } else if (k === 'fcx') { o.fc = t.value; seRender(); panel(); } });
      document.addEventListener('click', function (e) {
        const b = e.target.closest && e.target.closest('#rwSeStyle [data-ss]'); if (!b) return; const k = b.getAttribute('data-ss'); const o = cur(); if (!o) return;
        if (k === 'f' || k === 'fx' || k === 'ff') o[k] = Number(b.getAttribute('data-i')); else if (k === 'c' || k === 'fc') o[k] = b.getAttribute('data-c');
        else if (k === 'r0') o.r = 0; else if (k === 'up') { if (SE.sel < SE.ov.length - 1) { const x = SE.ov.splice(SE.sel, 1)[0]; SE.ov.splice(SE.sel + 1, 0, x); SE.sel++; } } else if (k === 'down') { if (SE.sel > 0) { const x = SE.ov.splice(SE.sel, 1)[0]; SE.ov.splice(SE.sel - 1, 0, x); SE.sel--; } }
        else if (k === 'dup') { const cp = JSON.parse(JSON.stringify(o)); cp.x = Math.min(90, o.x + 6); cp.y = Math.min(90, o.y + 6); SE.ov.push(cp); SE.sel = SE.ov.length - 1; } else if (k === 'edit') { window.seStartEdit(SE.sel); return; } else return;
        seRender(); panel();
      });
      const st0 = $('seStage'); if (!st0) return;
      const ps = new Map(); let p0 = null;
      function dd() { const a = Array.from(ps.values()); if (a.length < 2) return null; return { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1, a: Math.atan2(a[1].y - a[0].y, a[1].x - a[0].x) * 180 / Math.PI }; }
      st0.addEventListener('pointerdown', function (e) { ps.set(e.pointerId, { x: e.clientX, y: e.clientY }); const o = cur(); if (ps.size === 2 && o) { const g = dd(); p0 = { d: g.d, a: g.a, s: o.s, r: Number(o.r || 0) }; SE.pinch = true; } }, true);
      window.addEventListener('pointermove', function (e) {
        if (!ps.has(e.pointerId)) return; ps.set(e.pointerId, { x: e.clientX, y: e.clientY }); const o = cur(); if (!p0 || !o || ps.size < 2) return; const g = dd(); if (!g) return;
        o.s = Math.max(0.03, Math.min(0.6, p0.s * g.d / p0.d)); o.r = Math.round(p0.r + (g.a - p0.a));
        const el = st0.querySelector('[data-ov="' + SE.sel + '"]'); if (el) { el.style.fontSize = 'calc(var(--sw,360px)*' + o.s + ')'; el.style.transform = 'translate(-50%,-50%) rotate(' + o.r + 'deg)'; }
      }, { passive: true });
      function endp(e) { ps.delete(e.pointerId); if (ps.size < 2 && p0) { p0 = null; setTimeout(function () { SE.pinch = false; seRender(); window.seStyleSync(); }, 60); } }
      window.addEventListener('pointerup', endp); window.addEventListener('pointercancel', endp);
      st0.addEventListener('wheel', function (e) { const o = cur(); if (!o) return; e.preventDefault(); if (e.altKey) o.r = Math.round(Number(o.r || 0) + (e.deltaY > 0 ? 5 : -5)); else o.s = Math.max(0.03, Math.min(0.6, o.s * (e.deltaY < 0 ? 1.08 : 0.93))); seRender(); window.seStyleSync(); }, { passive: false });
      const css = document.createElement('style'); css.textContent = '@keyframes rwStBl{0%,100%{opacity:1}50%{opacity:.25}}@keyframes rwStFl{0%,100%{transform:translateY(0)}50%{transform:translateY(-.18em)}}@keyframes rwStRb{to{background-position:200% 0}}'; document.head.appendChild(css);
    })();
"""
rep("    // Story & Note Modal bindings", mod+"    // Story & Note Modal bindings")
rep("const APP_VERSION = '2.242.0';","const APP_VERSION = '2.243.0';")
rep("      { v: '2.242.0',","      { v: '2.243.0', date: '2026-12-20', how: ['Story: บีบสองนิ้วย่อ/ขยาย/หมุนข้อความและสติกเกอร์ได้ (คอมใช้ลูกกลิ้งเมาส์ ถ้ากด Alt = หมุน)', 'ปุ่ม ✨ ตกแต่ง: กรอบ 7 แบบ เอฟเฟกต์ (ขอบดำ นีออน รุ้ง กะพริบ ลอย 3D) ฟอนต์ สีตัวอักษร สีกรอบ ปรับขนาด/หมุน', 'แตะสองครั้ง/ดับเบิลคลิกที่ข้อความเพื่อแก้ไข', 'เพิ่มข้อความและสติกเกอร์ได้หลายชั้น จัดลำดับขึ้นหน้า/ถอยหลัง ทำซ้ำได้'], pub: ['ตกแต่งข้อความและสติกเกอร์ใน Story ได้เต็มที่'], items: ['ตกแต่งข้อความ Story ได้เต็มที่ บีบนิ้วย่อขยายได้ มีกรอบและเอฟเฟกต์'] },\n      { v: '2.242.0',")
open(p,'w',encoding='utf-8').write(s)
