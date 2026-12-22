/* v2.490 สตูดิโอจัดรูป Story: ลาก/บีบ/หมุนอิสระ หลายรูป กรอบ มุมโค้ง ฟิลเตอร์ พื้นหลัง → รวมเป็นภาพเดียว — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwStu) return; window.__rwStu = 1;
  var $ = function (id) { return document.getElementById(id); };
  var BGS = [['#0b0b12'], ['#ffffff'], ['#7c3aed', '#db2777'], ['#0ea5e9', '#22c55e'], ['#f59e0b', '#ef4444'], ['#1e293b', '#4c1d95'], ['#fbcfe8', '#bfdbfe'], ['blur']];
  var COLS = ['#ffffff', '#111111', '#f472b6', '#a78bfa', '#22d3ee', '#fde047', '#fb923c', '#4ade80'];
  var FR = [['none', 'ไม่มีกรอบ'], ['line', 'ขอบสี'], ['polaroid', 'โพลารอยด์']];
  /* v2.553 ทรงรูป: แตะรูปที่เลือกอยู่เพื่อสลับทรง • เลื่อน/ซูมรูปข้างในกรอบได้ */
  var SH = [['rect', '🖼️ ตามรูป'], ['round', '▢ โค้งมน'], ['sq', '⬜ สี่เหลี่ยม'], ['circle', '⚪ วงกลม'], ['tri', '🔺 สามเหลี่ยม'], ['heart', '💗 หัวใจ'], ['star', '⭐ ดาว']], pan = false;
  var POLY = { tri: [[.5, 0], [1, 1], [0, 1]], star: [], heart: [] };
  (function () { for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .23 : .5; POLY.star.push([.5 + Math.cos(a) * r, .52 + Math.sin(a) * r]); } for (var t = 0; t < 44; t++) { var u = t / 44 * Math.PI * 2, x = 16 * Math.pow(Math.sin(u), 3), y = 13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u); POLY.heart.push([.5 + x / 33, .46 - y / 33]); } })();
  var shp = function (l) { return l.shp || 'rect'; };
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
  var geo = function (l, W) { var w = l.w * W, h = w * l.img.height / l.img.width; var sq = shp(l) !== 'rect' && shp(l) !== 'round'; if (sq) h = w = Math.min(w, h); var b = POLY[shp(l)] ? 0 : l.fr === 'line' ? W * 0.012 : l.fr === 'polaroid' ? w * 0.05 : 0, foot = l.fr === 'polaroid' && !POLY[shp(l)] ? w * 0.18 : 0; return { w: w, h: h, b: b, foot: foot, rad: shp(l) === 'circle' ? w / 2 : shp(l) === 'round' ? Math.min(w, h) * Math.max(l.rad, 16) / 100 : Math.min(w, h) * l.rad / 100 }; };
  /* ตำแหน่งรูปในกรอบ: ox,oy 0-1 (.5 = กลาง), z ซูม • ใช้สูตรเดียวกันทั้งตอนแสดงและตอนรวมภาพ */
  function box(l, w, h) { var k = Math.max(w / l.img.width, h / l.img.height) * (l.z || 1), W = l.img.width * k, H = l.img.height * k; return { x: (w - W) * (l.ox == null ? .5 : l.ox), y: (h - H) * (l.oy == null ? .5 : l.oy), w: W, h: H }; }
  function place(el, l, W) {
    var g = geo(l, W), fc = l.fr === 'polaroid' ? '#fff' : l.col;
    el.style.cssText = 'left:' + l.x + '%;top:' + l.y + '%;width:' + (g.w + g.b * 2) + 'px;height:' + (g.h + g.b * 2 + g.foot) + 'px;padding:' + g.b + 'px ' + g.b + 'px ' + (g.b + g.foot) + 'px;background:' + (g.b && (l.fr === 'line' || l.fr === 'polaroid') ? fc : 'transparent') + ';border-radius:' + (g.rad ? g.rad + g.b : 0) + 'px;transform:translate(-50%,-50%) rotate(' + l.r + 'deg);box-shadow:' + (l.sh && !POLY[shp(l)] ? '0 ' + W * 0.02 + 'px ' + W * 0.06 + 'px rgba(0,0,0,.45)' : 'none');
    var cl = el.firstChild, im = cl.firstChild, P = POLY[shp(l)], z = l.z || 1; cl.style.cssText = 'display:block;width:100%;height:100%;overflow:hidden;border-radius:' + g.rad + 'px;' + (P ? 'clip-path:polygon(' + P.map(function (p) { return (p[0] * 100).toFixed(1) + '% ' + (p[1] * 100).toFixed(1) + '%'; }).join(',') + ')' : ''); im.style.filter = css1(FL[l.fl]); var bx = box(l, g.w, g.h); im.style.cssText += ';position:absolute;max-width:none;object-fit:fill;left:' + (g.b + bx.x) + 'px;top:' + (g.b + bx.y) + 'px;width:' + bx.w + 'px;height:' + bx.h + 'px'; cl.style.position = 'relative'; im.style.left = bx.x + 'px'; im.style.top = bx.y + 'px';
  }
  function bgCss() { var b = BGS[bg]; if (b[0] === 'blur') return layers[0] ? '#111' : '#222'; return b[1] ? 'linear-gradient(160deg,' + b[0] + ',' + b[1] + ')' : b[0]; }
  function render() {
    var s = stage(); if (!s) return; var W = s.clientWidth;
    s.style.background = bgCss(); s.innerHTML = '';
    if (BGS[bg][0] === 'blur' && layers[0]) { var bl = document.createElement('img'); bl.className = 'blur'; bl.src = layers[0].img.src; s.appendChild(bl); }
    layers.forEach(function (l, i) { var d = document.createElement('div'); d.className = 'ly' + (i === sel ? ' on' : ''); d.dataset.i = i; var im = document.createElement('img'); im.src = l.img.src; im.draggable = false; var cl = document.createElement('span'); cl.appendChild(im); d.appendChild(cl); place(d, l, W); s.appendChild(d); });
    if (!layers.length) s.insertAdjacentHTML('beforeend', '<button type="button" class="empty" data-a="add">➕ แตะเพื่อเพิ่มรูป</button>');
    tools();
  }
  function tools() {
    var t = document.querySelector('#rwStu .opt'); if (!t) return; var l = layers[sel];
    var row = function (name, inner) { return '<div class="row"><span>' + name + '</span><div>' + inner + '</div></div>'; };
    var h = row('พื้นหลัง', BGS.map(function (b, i) { return '<button type="button" class="sw' + (bg === i ? ' on' : '') + '" data-bg="' + i + '" style="background:' + (b[0] === 'blur' ? '#555' : b[1] ? 'linear-gradient(160deg,' + b[0] + ',' + b[1] + ')' : b[0]) + '">' + (b[0] === 'blur' ? '🌫️' : '') + '</button>'; }).join(''));
    if (l) {
      h += row('ทรงรูป', SH.map(function (f) { return '<button type="button" class="chip' + (shp(l) === f[0] ? ' on' : '') + '" data-shp="' + f[0] + '">' + f[1] + '</button>'; }).join('')) + row('ในกรอบ', '<button type="button" class="chip' + (pan ? ' on' : '') + '" data-a="pan">' + (pan ? '✓ กำลังเลื่อนรูปในกรอบ' : '✋ เลื่อนรูปในกรอบ') + '</button><input type="range" data-k="z" min="100" max="400" value="' + Math.round((l.z || 1) * 100) + '" aria-label="ซูมรูปในกรอบ"><button type="button" class="chip" data-a="pan0">◎ กลาง</button>');
      if (!POLY[shp(l)]) h += row('กรอบ', FR.map(function (f) { return '<button type="button" class="chip' + (l.fr === f[0] ? ' on' : '') + '" data-fr="' + f[0] + '">' + f[1] + '</button>'; }).join(''));
      if (l.fr === 'line' && !POLY[shp(l)]) h += row('สีกรอบ', COLS.map(function (c) { return '<button type="button" class="sw' + (l.col === c ? ' on' : '') + '" data-col="' + c + '" style="background:' + c + '"></button>'; }).join(''));
      h += row('ฟิลเตอร์', FL.map(function (f, i) { return '<button type="button" class="chip' + (l.fl === i ? ' on' : '') + '" data-fl="' + i + '">' + f[0] + '</button>'; }).join(''));
      h += row('มุมโค้ง', '<input type="range" data-k="rad" min="0" max="50" value="' + l.rad + '">') + row('ขนาด', '<input type="range" data-k="w" min="10" max="300" value="' + Math.round(l.w * 100) + '">') + row('หมุน', '<input type="range" data-k="r" min="-180" max="180" value="' + Math.round(l.r) + '">');
      h += row('จัดการ', '<button type="button" class="chip" data-a="front">⬆ หน้าสุด</button><button type="button" class="chip" data-a="back">⬇ หลังสุด</button><button type="button" class="chip" data-a="full">⛶ เต็มจอ</button><button type="button" class="chip" data-a="center">◎ กึ่งกลาง</button><button type="button" class="chip' + (l.sh ? ' on' : '') + '" data-a="sh">เงา</button><button type="button" class="chip bad" data-a="del">🗑 ลบ</button>');
    } else h += '<p>แตะรูปซ้ำเพื่อสลับทรง • ลากเพื่อย้าย • บีบสองนิ้วเพื่อยืดและหมุน</p>';
    t.innerHTML = h;
  }
  /* วาดภาพจริง 1080×1920 ตามตำแหน่งบนจอ */
  function rr(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function filtered(l, w, h) {
    var f = FL[l.fl], c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
    var g = c.getContext('2d'), B0 = box(l, c.width, c.height);
    g.drawImage(l.img, B0.x, B0.y, B0.w, B0.h);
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
      var P = POLY[shp(l)], path = function () { if (!P) return rr(g, x + m.b, y + m.b, m.w, m.h, m.rad); g.beginPath(); P.forEach(function (p, i) { g[i ? 'lineTo' : 'moveTo'](x + p[0] * m.w, y + p[1] * m.h); }); g.closePath(); };
      if (l.sh) { g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = W * .06; g.shadowOffsetY = W * .02; }
      if (P) { if (l.sh) { g.fillStyle = '#000'; path(); g.fill(); g.shadowColor = 'transparent'; } }
      else if (l.fr === 'line' || l.fr === 'polaroid') { g.fillStyle = l.fr === 'polaroid' ? '#fff' : l.col; rr(g, x, y, bw, bh, m.rad ? m.rad + m.b : 0); g.fill(); g.shadowColor = 'transparent'; }
      else if (l.sh) { g.fillStyle = '#000'; rr(g, x, y, bw, bh, m.rad); g.fill(); g.shadowColor = 'transparent'; }
      path(); g.clip(); g.drawImage(filtered(l, m.w, m.h), x + m.b, y + m.b, m.w, m.h); g.restore();
    });
    var blob = await new Promise(function (ok) { c.toBlob(ok, 'image/jpeg', 0.92); });
    return compressImageToMedia(new File([blob], 'story.jpg', { type: 'image/jpeg' }), 1920, 0.76);
  }
  function c01(v) { return Math.max(0, Math.min(1, v)); }
  function shape(l, k) { l.shp = k; if (k !== 'rect' && l.w > .9) l.w = .78; }
  function close() { pan = false; var e = $('rwStu'); if (e) e.remove(); }
  async function open() {
    if (SE.media && SE.media.type === 'video') return showToast('สตูดิโอจัดรูปใช้กับรูปภาพค่ะ วิดีโอใส่ข้อความและสติกเกอร์ได้เหมือนเดิม', 'info');
    close();
    if (!SE.media || SE.media.src !== out) { layers = []; sel = -1; bg = 2; if (SE.media && SE.media.src) { try { var img = await loadImg(SE.media.src); layers.push({ img: img, x: 50, y: 50, w: Math.max(1, (16 / 9) / (img.height / img.width)), r: 0, fr: 'none', col: '#ffffff', rad: 0, fl: 0, sh: false }); sel = 0; } catch (e) {} } }
    var el = document.createElement('div'); el.id = 'rwStu';
    el.innerHTML = '<div class="hd"><button type="button" data-a="x">✕</button><b>🧩 สตูดิโอจัดรูป</b><button type="button" data-a="add">➕ รูป</button><button type="button" data-a="ok" class="pri">เสร็จ</button></div><div class="mid"><div class="stage"></div></div><div class="opt"></div><input type="file" accept="image/*" multiple hidden>';
    document.body.appendChild(el);
    var s = stage(), file = el.querySelector('input[type=file]');
    file.addEventListener('change', async function () { var fs = Array.prototype.slice.call(file.files || []); file.value = ''; for (var i = 0; i < fs.length; i++) { try { await addFile(fs[i]); } catch (e) { showToast('อ่านรูปไม่สำเร็จค่ะ', 'warn'); } } render(); });
    el.addEventListener('input', function (e) { var k = e.target.getAttribute('data-k'), l = layers[sel]; if (!k || !l) return; l[k] = k === 'w' || k === 'z' ? e.target.value / 100 : Number(e.target.value); var d = s.querySelector('.ly[data-i="' + sel + '"]'); if (d) place(d, l, s.clientWidth); });
    el.addEventListener('click', async function (e) {
      var b = e.target.closest('button'); if (!b) return; var a = b.dataset.a, l = layers[sel];
      if (b.dataset.bg) { bg = Number(b.dataset.bg); return render(); }
      if (b.dataset.fr && l) { l.fr = b.dataset.fr; if (l.fr !== 'none' && l.w > 0.95) l.w = 0.82; return render(); }
      if (b.dataset.shp && l) { shape(l, b.dataset.shp); return render(); }
      if (a === 'pan') { pan = !pan; return tools(); } if (a === 'pan0' && l) { l.ox = l.oy = .5; l.z = 1; return render(); }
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
      else if (a === 'full') { l.w = Math.max(1, (16 / 9) / (l.img.height / l.img.width)); l.x = 50; l.y = 50; l.r = 0; l.fr = 'none'; l.shp = 'rect'; l.rad = 0; l.sh = false; }
      else if (a === 'center') { l.x = 50; l.y = 50; l.r = 0; }
      else if (a === 'sh') l.sh = !l.sh;
      render();
    });
    /* ท่าทาง: 1 นิ้วลาก • 2 นิ้วยืด+หมุน (เส้นนำกึ่งกลางช่วยจัดให้ตรง) */
    var pts = new Map(), base = null, tap = null;
    var snap = function () {
      var l = layers[sel], a = Array.from(pts.values()); if (!l || !a.length) { base = null; return; }
      var cx = a.reduce(function (t, p) { return t + p.x; }, 0) / a.length, cy = a.reduce(function (t, p) { return t + p.y; }, 0) / a.length;
      base = { ox: l.ox == null ? .5 : l.ox, oy: l.oy == null ? .5 : l.oy, z: l.z || 1, n: a.length, cx: cx, cy: cy, x: l.x, y: l.y, w: l.w, r: l.r, d: a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1 : 0, a: a.length > 1 ? Math.atan2(a[1].y - a[0].y, a[1].x - a[0].x) : 0 };
    };
    s.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.empty')) return; e.preventDefault();
      var hit = e.target.closest('.ly');
      if (!pts.size) { var i = hit ? Number(hit.dataset.i) : -1; tap = { x: e.clientX, y: e.clientY, ok: hit && i === sel && !pan, t: Date.now() }; if (i !== sel) { pan = false; sel = i; s.querySelectorAll('.ly').forEach(function (n) { n.classList.toggle('on', Number(n.dataset.i) === i); }); tools(); } }
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { s.setPointerCapture(e.pointerId); } catch (er) {} snap();
    });
    s.addEventListener('pointermove', function (e) {
      if (!pts.has(e.pointerId) || !base) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); var l = layers[sel]; if (!l) return;
      var a = Array.from(pts.values()); if (a.length !== base.n) return snap(); if (tap && (a.length > 1 || Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 7)) tap.ok = false;
      var r = s.getBoundingClientRect(), cx = a.reduce(function (t, p) { return t + p.x; }, 0) / a.length, cy = a.reduce(function (t, p) { return t + p.y; }, 0) / a.length;
      if (pan) { var gg = geo(l, s.clientWidth); if (a.length > 1) l.z = Math.max(1, Math.min(4, base.z * Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) / base.d)); var bb = box(l, gg.w, gg.h), ra = -l.r * Math.PI / 180, dx = cx - base.cx, dy = cy - base.cy, px = dx * Math.cos(ra) - dy * Math.sin(ra), py = dx * Math.sin(ra) + dy * Math.cos(ra); if (bb.w - gg.w > 1) l.ox = c01(base.ox - px / (bb.w - gg.w)); if (bb.h - gg.h > 1) l.oy = c01(base.oy - py / (bb.h - gg.h)); var dp = s.querySelector('.ly[data-i="' + sel + '"]'); if (dp) place(dp, l, s.clientWidth); return; }
      var x = base.x + (cx - base.cx) / r.width * 100, y = base.y + (cy - base.cy) / r.height * 100;
      s.classList.toggle('gx', Math.abs(x - 50) < 1.6); s.classList.toggle('gy', Math.abs(y - 50) < 1.2);
      l.x = Math.abs(x - 50) < 1.6 ? 50 : Math.max(-20, Math.min(120, x)); l.y = Math.abs(y - 50) < 1.2 ? 50 : Math.max(-20, Math.min(120, y));
      if (a.length > 1) { l.w = Math.max(0.1, Math.min(4, base.w * (Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) / base.d))); var rot = base.r + (Math.atan2(a[1].y - a[0].y, a[1].x - a[0].x) - base.a) * 180 / Math.PI; l.r = Math.abs(rot % 90) < 3 || Math.abs(rot % 90) > 87 ? Math.round(rot / 90) * 90 : rot; }
      var d = s.querySelector('.ly[data-i="' + sel + '"]'); if (d) place(d, l, s.clientWidth);
    });
    var up = function (e) { if (!pts.delete(e.pointerId)) return; snap(); if (!pts.size) { s.classList.remove('gx', 'gy'); if (tap && tap.ok && Date.now() - tap.t < 400 && layers[sel] && e.type === 'pointerup') { var L0 = layers[sel], n0 = SH.findIndex(function (q) { return q[0] === shp(L0); }); shape(L0, SH[(n0 + 1) % SH.length][0]); render(); } else tools(); tap = null; } };
    s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
    s.addEventListener('wheel', function (e) { var l = layers[sel]; if (!l) return; e.preventDefault(); if (pan) { l.z = Math.max(1, Math.min(4, (l.z || 1) * (e.deltaY < 0 ? 1.06 : 0.94))); return render(); } l.w = Math.max(0.1, Math.min(4, l.w * (e.deltaY < 0 ? 1.06 : 0.94))); render(); }, { passive: false });
    requestAnimationFrame(render);
  }
  window.rwStoryStudio = open;
  var ref = $('seBtnPick');
  if (ref && !$('seBtnStudio')) { var btn = document.createElement('button'); btn.type = 'button'; btn.id = 'seBtnStudio'; btn.className = ref.className; btn.textContent = '🧩 จัดรูป/ทรงรูป'; btn.addEventListener('click', open); ref.insertAdjacentElement('afterend', btn); }
  var css = document.createElement('style'); css.id = 'rwStuCss';
  css.textContent = '#rwStu{position:fixed;inset:0;z-index:9700;background:#07060c;color:#fff;display:flex;flex-direction:column;padding-top:env(safe-area-inset-top)}#rwStu .hd{display:flex;align-items:center;gap:7px;padding:8px 10px}#rwStu .hd b{flex:1;font-size:14px}#rwStu .hd button{min-height:36px;padding:0 13px;border-radius:99px;background:rgba(255,255,255,.12);font-size:12px;font-weight:800}#rwStu .hd .pri{background:linear-gradient(135deg,#8b5cf6,#ec4899)}' +
    '#rwStu .mid{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:4px}#rwStu .stage{position:relative;height:100%;aspect-ratio:9/16;max-width:100%;overflow:hidden;border-radius:18px;touch-action:none;user-select:none;-webkit-user-select:none}#rwStu .stage .blur{position:absolute;inset:-8%;width:116%;height:116%;object-fit:cover;filter:blur(22px) brightness(.75);pointer-events:none}#rwStu .ly{position:absolute;box-sizing:border-box;touch-action:none}#rwStu .ly img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-touch-callout:none}#rwStu .ly.on{outline:2px dashed #22d3ee;outline-offset:3px}' +
    '#rwStu .stage.gx::after,#rwStu .stage.gy::before{content:"";position:absolute;background:#fde047;z-index:5}#rwStu .stage.gx::after{left:50%;top:0;bottom:0;width:1.5px}#rwStu .stage.gy::before{top:50%;left:0;right:0;height:1.5px}#rwStu .empty{position:absolute;inset:0;margin:auto;width:170px;height:48px;border-radius:99px;background:rgba(0,0,0,.55);font-weight:800}' +
    '#rwStu .opt{flex:none;max-height:36dvh;overflow-y:auto;padding:6px 10px max(env(safe-area-inset-bottom),10px);background:#110f1c;font-size:13px}#rwStu .opt p{color:#94a3b8;text-align:center;padding:6px}#rwStu .row{display:flex;align-items:center;gap:8px;margin-top:5px}#rwStu .row>span{flex:none;width:58px;color:#c4b5fd;font-weight:900}#rwStu .row>div{flex:1;display:flex;gap:5px;overflow-x:auto;align-items:center;padding:2px 0}#rwStu .chip{flex:none;padding:0 11px;min-height:30px;border-radius:99px;background:rgba(255,255,255,.1);font-size:13.5px;min-height:40px!important;padding:0 14px!important;font-weight:800;white-space:nowrap}#rwStu .chip.on{background:#22d3ee;color:#04222b}#rwStu .chip.bad{background:#7f1d1d}#rwStu .sw{flex:none;width:28px;height:28px;min-width:0!important;min-height:0!important;padding:0!important;border-radius:99px;border:2px solid rgba(255,255,255,.3)}#rwStu .sw.on{border-color:#22d3ee;box-shadow:0 0 0 2px #22d3ee}#rwStu input[type=range]{flex:1;-webkit-appearance:auto!important;appearance:auto!important;accent-color:#a78bfa}' +
    /* เปิด Story อยู่ → ปุ่มลอยไม่บัง */
    'body:has(#storyViewerModal:not(.hidden),#storyEditorModal:not(.hidden),#rwStu) :is(#rwFcBtn,#rwWcOrb,#rwQOrb,#rwEvBub,#rwPet,#rwPetBub){visibility:hidden!important}';
  document.head.appendChild(css);
})();
