/* v2.490 สตูดิโอจัดรูป Story: ลาก/บีบ/หมุนอิสระ หลายรูป กรอบ มุมโค้ง ฟิลเตอร์ พื้นหลัง → รวมเป็นภาพเดียว — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwStu) return; window.__rwStu = 1;
  var $ = function (id) { return document.getElementById(id); };
  var BGS = [['#0b0b12'], ['#ffffff'], ['#7c3aed', '#db2777'], ['#0ea5e9', '#22c55e'], ['#f59e0b', '#ef4444'], ['#1e293b', '#4c1d95'], ['#fbcfe8', '#bfdbfe'], ['blur']];
  var COLS = ['#ffffff', '#111111', '#f472b6', '#a78bfa', '#22d3ee', '#fde047', '#fb923c', '#4ade80'];
  var FR = [['none', 'ไม่มีกรอบ'], ['line', 'ขอบสี'], ['polaroid', 'โพลารอยด์'], ['circle', 'วงกลม']];
  /* [ชื่อ, ความสว่าง, คอนทราสต์, ความสด, ซีเปีย, ขาวดำ] */
  var FL = [['ปกติ', 1, 1, 1, 0, 0], ['สดใส', 1.06, 1.08, 1.35, 0, 0], ['อุ่น', 1.03, 1, 1.1, .35, 0], ['ฟุ้ง', 1.14, .88, .95, .08, 0], ['ฟิล์ม', .98, 1.14, .82, .22, 0], ['ขาวดำ', 1.02, 1.12, 1, 0, 1]];
  var css1 = function (f) { return 'brightness(' + f[1] + ') contrast(' + f[2] + ') saturate(' + f[3] + ') sepia(' + f[4] + ') grayscale(' + f[5] + ')'; };
  var layers = [], sel = -1, bg = 2, out = '';
  function loadImg(src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); }
  async function addFile(f) {
    if (!/^image\//.test(f.type)) return showToast('สตูดิโอรับเฉพาะรูปภาพค่ะ', 'warn');
    if (layers.length >= 8) return showToast('ใส่ได้สูงสุด 8 รูป', 'warn');
    var c = await compressImageToMedia(f, 1280, 0.86), img = await loadImg(c.dataUrl), first = !layers.length;
    var cover = Math.max(1, (16 / 9) / (img.height / img.width));
    layers.push({ img: img, x: 50 + (first ? 0 : (layers.length % 3 - 1) * 8), y: 50 + (first ? 0 : (layers.length % 4 - 2) * 6), w: first ? cover : 0.62, r: 0, fr: first ? 'none' : 'line', col: '#ffffff', rad: first ? 0 : 8, fl: 0, sh: !first });
    sel = layers.length - 1;
  }
  var stage = function () { return document.querySelector('#rwStu .stage'); };
  var geo = function (l, W) { var w = l.w * W, h = w * l.img.height / l.img.width; if (l.fr === 'circle') h = w = Math.min(w, h); var b = l.fr === 'line' ? W * 0.012 : l.fr === 'polaroid' ? w * 0.05 : 0, foot = l.fr === 'polaroid' ? w * 0.18 : 0; return { w: w, h: h, b: b, foot: foot, rad: l.fr === 'circle' ? w / 2 + b : Math.min(w, h) * l.rad / 100 }; };
  function place(el, l, W) {
    var g = geo(l, W), fc = l.fr === 'polaroid' ? '#fff' : l.col;
    el.style.cssText = 'left:' + l.x + '%;top:' + l.y + '%;width:' + (g.w + g.b * 2) + 'px;height:' + (g.h + g.b * 2 + g.foot) + 'px;padding:' + g.b + 'px ' + g.b + 'px ' + (g.b + g.foot) + 'px;background:' + (l.fr === 'line' || l.fr === 'polaroid' ? fc : 'transparent') + ';border-radius:' + (g.rad ? g.rad + g.b : 0) + 'px;transform:translate(-50%,-50%) rotate(' + l.r + 'deg);box-shadow:' + (l.sh ? '0 ' + W * 0.02 + 'px ' + W * 0.06 + 'px rgba(0,0,0,.45)' : 'none');
    var im = el.firstChild; im.style.filter = css1(FL[l.fl]); im.style.borderRadius = g.rad + 'px';
  }
  function bgCss() { var b = BGS[bg]; if (b[0] === 'blur') return layers[0] ? '#111' : '#222'; return b[1] ? 'linear-gradient(160deg,' + b[0] + ',' + b[1] + ')' : b[0]; }
  function render() {
    var s = stage(); if (!s) return; var W = s.clientWidth;
    s.style.background = bgCss(); s.innerHTML = '';
    if (BGS[bg][0] === 'blur' && layers[0]) { var bl = document.createElement('img'); bl.className = 'blur'; bl.src = layers[0].img.src; s.appendChild(bl); }
    layers.forEach(function (l, i) { var d = document.createElement('div'); d.className = 'ly' + (i === sel ? ' on' : ''); d.dataset.i = i; var im = document.createElement('img'); im.src = l.img.src; im.draggable = false; d.appendChild(im); place(d, l, W); s.appendChild(d); });
    if (!layers.length) s.insertAdjacentHTML('beforeend', '<button type="button" class="empty" data-a="add">➕ แตะเพื่อเพิ่มรูป</button>');
    tools();
  }
  function tools() {
    var t = document.querySelector('#rwStu .opt'); if (!t) return; var l = layers[sel];
    var row = function (name, inner) { return '<div class="row"><span>' + name + '</span><div>' + inner + '</div></div>'; };
    var h = row('พื้นหลัง', BGS.map(function (b, i) { return '<button type="button" class="sw' + (bg === i ? ' on' : '') + '" data-bg="' + i + '" style="background:' + (b[0] === 'blur' ? '#555' : b[1] ? 'linear-gradient(160deg,' + b[0] + ',' + b[1] + ')' : b[0]) + '">' + (b[0] === 'blur' ? '🌫️' : '') + '</button>'; }).join(''));
    if (l) {
      h += row('กรอบ', FR.map(function (f) { return '<button type="button" class="chip' + (l.fr === f[0] ? ' on' : '') + '" data-fr="' + f[0] + '">' + f[1] + '</button>'; }).join(''));
      if (l.fr === 'line') h += row('สีกรอบ', COLS.map(function (c) { return '<button type="button" class="sw' + (l.col === c ? ' on' : '') + '" data-col="' + c + '" style="background:' + c + '"></button>'; }).join(''));
      h += row('ฟิลเตอร์', FL.map(function (f, i) { return '<button type="button" class="chip' + (l.fl === i ? ' on' : '') + '" data-fl="' + i + '">' + f[0] + '</button>'; }).join(''));
      h += row('มุมโค้ง', '<input type="range" data-k="rad" min="0" max="50" value="' + l.rad + '">') + row('ขนาด', '<input type="range" data-k="w" min="10" max="300" value="' + Math.round(l.w * 100) + '">') + row('หมุน', '<input type="range" data-k="r" min="-180" max="180" value="' + Math.round(l.r) + '">');
      h += row('จัดการ', '<button type="button" class="chip" data-a="front">⬆ หน้าสุด</button><button type="button" class="chip" data-a="back">⬇ หลังสุด</button><button type="button" class="chip" data-a="full">⛶ เต็มจอ</button><button type="button" class="chip" data-a="center">◎ กึ่งกลาง</button><button type="button" class="chip' + (l.sh ? ' on' : '') + '" data-a="sh">เงา</button><button type="button" class="chip bad" data-a="del">🗑 ลบ</button>');
    } else h += '<p>แตะรูปเพื่อปรับ • ลากเพื่อย้าย • บีบสองนิ้วเพื่อยืดและหมุน</p>';
    t.innerHTML = h;
  }
  /* วาดภาพจริง 1080×1920 ตามตำแหน่งบนจอ */
  function rr(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function filtered(l, w, h) {
    var f = FL[l.fl], c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
    var g = c.getContext('2d'), iw = l.img.width, ih = l.img.height, k = Math.max(c.width / iw, c.height / ih);
    g.drawImage(l.img, (c.width - iw * k) / 2, (c.height - ih * k) / 2, iw * k, ih * k);
    if (!l.fl) return c;
    var d = g.getImageData(0, 0, c.width, c.height), p = d.data, br = f[1], ct = f[2], sa = f[3], se = f[4], gy = f[5];
    for (var i = 0; i < p.length; i += 4) {
      var R = p[i] * br, G = p[i + 1] * br, B = p[i + 2] * br;
      R = (R - 127.5) * ct + 127.5; G = (G - 127.5) * ct + 127.5; B = (B - 127.5) * ct + 127.5;
      var L = .2126 * R + .7152 * G + .0722 * B; R = L + (R - L) * sa; G = L + (G - L) * sa; B = L + (B - L) * sa;
      if (se) { var sr = .393 * R + .769 * G + .189 * B, sg = .349 * R + .686 * G + .168 * B, sb = .272 * R + .534 * G + .131 * B; R += (sr - R) * se; G += (sg - G) * se; B += (sb - B) * se; }
      if (gy) { L = .2126 * R + .7152 * G + .0722 * B; R += (L - R) * gy; G += (L - G) * gy; B += (L - B) * gy; }
      p[i] = R; p[i + 1] = G; p[i + 2] = B;
    }
    g.putImageData(d, 0, 0); return c;
  }
  async function bake() {
    var W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H; var g = c.getContext('2d'), b = BGS[bg];
    if (b[1]) { var gr = g.createLinearGradient(0, 0, W * .5, H); gr.addColorStop(0, b[0]); gr.addColorStop(1, b[1]); g.fillStyle = gr; } else g.fillStyle = b[0] === 'blur' ? '#111' : b[0];
    g.fillRect(0, 0, W, H);
    if (b[0] === 'blur' && layers[0]) { var sm = document.createElement('canvas'); sm.width = 27; sm.height = 48; var sg = sm.getContext('2d'), im = layers[0].img, k = Math.max(27 / im.width, 48 / im.height); sg.drawImage(im, (27 - im.width * k) / 2, (48 - im.height * k) / 2, im.width * k, im.height * k); g.imageSmoothingQuality = 'high'; g.drawImage(sm, -40, -70, W + 80, H + 140); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 0, W, H); }
    layers.forEach(function (l) {
      var m = geo(l, W), bw = m.w + m.b * 2, bh = m.h + m.b * 2 + m.foot, x = -bw / 2, y = -bh / 2;
      g.save(); g.translate(l.x / 100 * W, l.y / 100 * H); g.rotate(l.r * Math.PI / 180);
      if (l.sh) { g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = W * .06; g.shadowOffsetY = W * .02; }
      if (l.fr === 'line' || l.fr === 'polaroid') { g.fillStyle = l.fr === 'polaroid' ? '#fff' : l.col; rr(g, x, y, bw, bh, m.rad ? m.rad + m.b : 0); g.fill(); g.shadowColor = 'transparent'; }
      else if (l.sh) { g.fillStyle = '#000'; rr(g, x, y, bw, bh, m.rad); g.fill(); g.shadowColor = 'transparent'; }
      rr(g, x + m.b, y + m.b, m.w, m.h, m.rad); g.clip(); g.drawImage(filtered(l, m.w, m.h), x + m.b, y + m.b, m.w, m.h); g.restore();
    });
    var blob = await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.92); });
    return compressImageToMedia(new File([blob], 'story.jpg', { type: 'image/jpeg' }), 1920, 0.76);
  }
  function close() { var e = $('rwStu'); if (e) e.remove(); }
  async function open() {
    if (SE.media && SE.media.type === 'video') return showToast('สตูดิโอจัดรูปใช้กับรูปภาพค่ะ วิดีโอใส่ข้อความและสติกเกอร์ได้เหมือนเดิม', 'info');
    close();
    if (!SE.media || SE.media.src !== out) { layers = []; sel = -1; bg = 2; if (SE.media && SE.media.src) { try { var img = await loadImg(SE.media.src); layers.push({ img: img, x: 50, y: 50, w: Math.max(1, (16 / 9) / (img.height / img.width)), r: 0, fr: 'none', col: '#ffffff', rad: 0, fl: 0, sh: false }); sel = 0; } catch (e) {} } }
    var el = document.createElement('div'); el.id = 'rwStu';
    el.innerHTML = '<div class="hd"><button type="button" data-a="x">✕</button><b>🧩 สตูดิโอจัดรูป</b><button type="button" data-a="add">➕ รูป</button><button type="button" data-a="ok" class="pri">เสร็จ</button></div><div class="mid"><div class="stage"></div></div><div class="opt"></div><input type="file" accept="image/*" multiple hidden>';
    document.body.appendChild(el);
    var s = stage(), file = el.querySelector('input[type=file]');
    file.addEventListener('change', async function () { var fs = Array.prototype.slice.call(file.files || []); file.value = ''; for (var i = 0; i < fs.length; i++) { try { await addFile(fs[i]); } catch (e) { showToast('อ่านรูปไม่สำเร็จค่ะ', 'warn'); } } render(); });
    el.addEventListener('input', function (e) { var k = e.target.getAttribute('data-k'), l = layers[sel]; if (!k || !l) return; l[k] = k === 'w' ? e.target.value / 100 : Number(e.target.value); var d = s.querySelector('.ly[data-i="' + sel + '"]'); if (d) place(d, l, s.clientWidth); });
    el.addEventListener('click', async function (e) {
      var b = e.target.closest('button'); if (!b) return; var a = b.dataset.a, l = layers[sel];
      if (b.dataset.bg) { bg = Number(b.dataset.bg); return render(); }
      if (b.dataset.fr && l) { l.fr = b.dataset.fr; if (l.fr !== 'none' && l.w > 0.95) l.w = 0.82; return render(); }
      if (b.dataset.col && l) { l.col = b.dataset.col; return render(); }
      if (b.dataset.fl && l) { l.fl = Number(b.dataset.fl); return render(); }
      if (a === 'x') return close();
      if (a === 'add') return file.click();
      if (a === 'ok') {
        if (!layers.length) return close();
        b.disabled = true; b.textContent = 'กำลังรวม…';
        try { var c = await bake(); out = c.dataUrl; SE.media = { type: 'image', src: c.dataUrl }; SE.file = null; seTrimUi(); close(); seRender(); } catch (er) { b.disabled = false; b.textContent = 'เสร็จ'; showToast('รวมภาพไม่สำเร็จ ลองลดจำนวนรูปค่ะ', 'warn'); }
        return;
      }
      if (!l) return;
      if (a === 'del') { layers.splice(sel, 1); sel = -1; }
      else if (a === 'front') { layers.push(layers.splice(sel, 1)[0]); sel = layers.length - 1; }
      else if (a === 'back') { layers.unshift(layers.splice(sel, 1)[0]); sel = 0; }
      else if (a === 'full') { l.w = Math.max(1, (16 / 9) / (l.img.height / l.img.width)); l.x = 50; l.y = 50; l.r = 0; l.fr = 'none'; l.rad = 0; l.sh = false; }
      else if (a === 'center') { l.x = 50; l.y = 50; l.r = 0; }
      else if (a === 'sh') l.sh = !l.sh;
      render();
    });
    /* ท่าทาง: 1 นิ้วลาก • 2 นิ้วยืด+หมุน (เส้นนำกึ่งกลางช่วยจัดให้ตรง) */
    var pts = new Map(), base = null;
    var snap = function () {
      var l = layers[sel], a = Array.from(pts.values()); if (!l || !a.length) { base = null; return; }
      var cx = a.reduce(function (t, p) { return t + p.x; }, 0) / a.length, cy = a.reduce(function (t, p) { return t + p.y; }, 0) / a.length;
      base = { n: a.length, cx: cx, cy: cy, x: l.x, y: l.y, w: l.w, r: l.r, d: a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1 : 0, a: a.length > 1 ? Math.atan2(a[1].y - a[0].y, a[1].x - a[0].x) : 0 };
    };
    s.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.empty')) return; e.preventDefault();
      var hit = e.target.closest('.ly');
      if (!pts.size) { var i = hit ? Number(hit.dataset.i) : -1; if (i !== sel) { sel = i; s.querySelectorAll('.ly').forEach(function (n) { n.classList.toggle('on', Number(n.dataset.i) === i); }); tools(); } }
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { s.setPointerCapture(e.pointerId); } catch (er) {} snap();
    });
    s.addEventListener('pointermove', function (e) {
      if (!pts.has(e.pointerId) || !base) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); var l = layers[sel]; if (!l) return;
      var a = Array.from(pts.values()); if (a.length !== base.n) return snap();
      var r = s.getBoundingClientRect(), cx = a.reduce(function (t, p) { return t + p.x; }, 0) / a.length, cy = a.reduce(function (t, p) { return t + p.y; }, 0) / a.length;
      var x = base.x + (cx - base.cx) / r.width * 100, y = base.y + (cy - base.cy) / r.height * 100;
      s.classList.toggle('gx', Math.abs(x - 50) < 1.6); s.classList.toggle('gy', Math.abs(y - 50) < 1.2);
      l.x = Math.abs(x - 50) < 1.6 ? 50 : Math.max(-20, Math.min(120, x)); l.y = Math.abs(y - 50) < 1.2 ? 50 : Math.max(-20, Math.min(120, y));
      if (a.length > 1) { l.w = Math.max(0.1, Math.min(4, base.w * (Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) / base.d))); var rot = base.r + (Math.atan2(a[1].y - a[0].y, a[1].x - a[0].x) - base.a) * 180 / Math.PI; l.r = Math.abs(rot % 90) < 3 || Math.abs(rot % 90) > 87 ? Math.round(rot / 90) * 90 : rot; }
      var d = s.querySelector('.ly[data-i="' + sel + '"]'); if (d) place(d, l, s.clientWidth);
    });
    var up = function (e) { if (!pts.delete(e.pointerId)) return; snap(); if (!pts.size) { s.classList.remove('gx', 'gy'); tools(); } };
    s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
    s.addEventListener('wheel', function (e) { var l = layers[sel]; if (!l) return; e.preventDefault(); l.w = Math.max(0.1, Math.min(4, l.w * (e.deltaY < 0 ? 1.06 : 0.94))); render(); }, { passive: false });
    requestAnimationFrame(render);
  }
  window.rwStoryStudio = open;
  var ref = $('seBtnPick');
  if (ref && !$('seBtnStudio')) { var btn = document.createElement('button'); btn.type = 'button'; btn.id = 'seBtnStudio'; btn.className = ref.className; btn.textContent = '🧩 จัดรูป'; btn.addEventListener('click', open); ref.insertAdjacentElement('afterend', btn); }
  var css = document.createElement('style'); css.id = 'rwStuCss';
  css.textContent = '#rwStu{position:fixed;inset:0;z-index:9700;background:#07060c;color:#fff;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top)}#rwStu .hd{display:flex;align-items:center;gap:7px;padding:8px 10px}#rwStu .hd b{flex:1;font-size:14px}#rwStu .hd button{min-height:36px;padding:0 13px;border-radius:99px;background:rgba(255,255,255,.12);font-size:12px;font-weight:800}#rwStu .hd .pri{background:linear-gradient(135deg,#8b5cf6,#ec4899)}' +
    '#rwStu .mid{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:4px}#rwStu .stage{position:relative;height:100%;aspect-ratio:9/16;max-width:100%;overflow:hidden;border-radius:18px;touch-action:none;user-select:none;-webkit-user-select:none}#rwStu .stage .blur{position:absolute;inset:-8%;width:116%;height:116%;object-fit:cover;filter:blur(22px) brightness(.75);pointer-events:none}#rwStu .ly{position:absolute;box-sizing:border-box;touch-action:none}#rwStu .ly img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-touch-callout:none}#rwStu .ly.on{outline:2px dashed #22d3ee;outline-offset:3px}' +
    '#rwStu .stage.gx::after,#rwStu .stage.gy::before{content:"";position:absolute;background:#fde047;z-index:5}#rwStu .stage.gx::after{left:50%;top:0;bottom:0;width:1.5px}#rwStu .stage.gy::before{top:50%;left:0;right:0;height:1.5px}#rwStu .empty{position:absolute;inset:0;margin:auto;width:170px;height:48px;border-radius:99px;background:rgba(0,0,0,.55);font-weight:800}' +
    '#rwStu .opt{flex:none;max-height:32dvh;overflow-y:auto;padding:6px 10px max(env(safe-area-inset-bottom),10px);background:#110f1c;font-size:11px}#rwStu .opt p{color:#94a3b8;text-align:center;padding:6px}#rwStu .row{display:flex;align-items:center;gap:8px;margin-top:5px}#rwStu .row>span{flex:none;width:52px;color:#c4b5fd;font-weight:900}#rwStu .row>div{flex:1;display:flex;gap:5px;overflow-x:auto;align-items:center;padding:2px 0}#rwStu .chip{flex:none;padding:0 11px;min-height:30px;border-radius:99px;background:rgba(255,255,255,.1);font-size:11px;font-weight:800;white-space:nowrap}#rwStu .chip.on{background:#22d3ee;color:#04222b}#rwStu .chip.bad{background:#7f1d1d}#rwStu .sw{flex:none;width:28px;height:28px;min-width:0!important;min-height:0!important;padding:0!important;border-radius:99px;border:2px solid rgba(255,255,255,.3)}#rwStu .sw.on{border-color:#22d3ee;box-shadow:0 0 0 2px #22d3ee}#rwStu input[type=range]{flex:1;-webkit-appearance:auto!important;appearance:auto!important;accent-color:#a78bfa}' +
    /* เปิด Story อยู่ → ปุ่มลอยไม่บัง */
    'body:has(#storyViewerModal:not(.hidden),#storyEditorModal:not(.hidden),#rwStu) :is(#rwFcBtn,#rwWcOrb,#rwQOrb,#rwEvBub,#rwPet,#rwPetBub){visibility:hidden!important}';
  document.head.appendChild(css);
})();
