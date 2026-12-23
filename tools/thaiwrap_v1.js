/* v2.612 กันคำไทยขาดกลางคำ (คอมเมน|ต์ แซ่|บ สติ|กเกอร์): พจนานุกรมตัดคำของเครื่องไม่รู้จักคำทับศัพท์ จึงตัดผิดที่ต่างกันไปในแต่ละเครื่อง
   ดูเฉพาะข้อความที่คำในรายการตกคนละบรรทัดจริง แล้วแทรกตัวห้ามตัด (U+2060) ให้คำนั้นคำเดียว • ไม่แตะช่องพิมพ์ • คำใหม่เติมที่ WORDS • ตรวจ: textfit_check */
(function () {
  if (window.rwThai) return; var WJ = '\u2060';
  var WORDS = 'คอมเมนต์|สติกเกอร์|แชตโลก|แชต|แชท|คอยน์|แคตตาล็อก|แคปหน้าจอ|แคปชัน|ปากแซ่บ|แซ่บ|วีทูปเบอร์|ยูทูบเบอร์|ครีเอเตอร์|สตรีมเมอร์|สตรีมมิง|สตรีม|สตอรี่|มีม|โซเชียล|เลย์เอาต์|แดชบอร์ด|บาลานซ์|ก๊อปวาง|สเตตัส|ไอเท็ม|ไอเทม|เว่อร์|ดิสเพลย์|เพลย์ลิสต์|ออนเซ็น|อวาตาร์|อวตาร|แคมป์|คริปโต|ครอป|แบนด์วิดท์|อีเวนต์|มอนสเตอร์|แฮมสเตอร์|สตรีค|เกจ|แท็งก์|แอนดรอยด์|อนิเมะ|อินเทอร์เน็ต|โควตา|โปรไฟล์|แอดมิน|เซิร์ฟเวอร์|เบราว์เซอร์|เดสก์ท็อป|แท็บเล็ต|ดาวน์โหลด|อัปโหลด|อัปเดต|อัปเกรด|เช็กอิน|เช็คอิน|พาสคีย์|ดิสคอร์ด|เฟซบุ๊ก|นักพากย์|แพ็กเสียง|เอฟเฟกต์|กราฟิก|คาแรกเตอร์|เลเวล|สกิล|โบนัส|ไลก์|วอลเปเปอร์|วิดเจ็ต|ลิงก์|แบนเนอร์|แพลตฟอร์ม|ออฟไลน์|ออนไลน์|พรีเมียม|สนิทสนม|ปุ่มลัด',
    RE = new RegExp(WORDS, 'g'), R = document.createRange(), gen = 0, t = 0, CL = /[เ-ไ]?[ก-ฮ][ะ-ฺ็-๎ๅ]*|./g;
  function fix(n) {
    var s = n.nodeValue, hit, out = '', at = 0; RE.lastIndex = 0;
    while ((hit = RE.exec(s))) { R.setStart(n, hit.index); R.setEnd(n, hit.index + hit[0].length); var b = R.getClientRects(); if (b.length < 2 || Math.abs(b[0].top - b[b.length - 1].top) < 4) continue; out += s.slice(at, hit.index) + hit[0].match(CL).join(WJ); at = hit.index + hit[0].length; }
    if (at) n.nodeValue = out + s.slice(at); n.__tw = gen + n.nodeValue; return at ? 1 : 0;
  }
  function run(root) {
    t = 0; root = root || (window.rwLock && window.rwLock.layer()) || document.body; var H = innerHeight, c = 0, k = 0, w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.nodeValue.length < 4 || n.__tw === gen + n.nodeValue ? 2 : 1; } }), n, L = [];
    while ((n = w.nextNode()) && k++ < 4000) { RE.lastIndex = 0; if (!RE.test(n.nodeValue)) { n.__tw = gen + n.nodeValue; continue; } var p = n.parentElement; if (!p || /^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(p.tagName) || p.isContentEditable) continue; var r = p.getBoundingClientRect(); if (r.height < 20 || r.bottom < -H || r.top > H * 2) continue; L.push(n); }
    L.forEach(function (x) { c += fix(x); }); return c;
  }
  var ask = function (ms) { if (!t) t = setTimeout(function () { if (window.rwMoving && window.rwMoving()) { t = 0; return ask(500); } if (document.hidden) { t = 0; return; } (window.requestIdleCallback || setTimeout)(function () { run(); }, { timeout: 600 }); }, ms); };
  document.addEventListener('click', function () { ask(350); }, true); window.addEventListener('resize', function () { gen++; ask(400); }); setInterval(function () { ask(10); }, 2600); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { gen++; ask(100); });
  var css = document.createElement('style'); css.id = 'rwThaiCss'; css.textContent = ':where(button,[role=button],label,h1,h2,h3,h4,h5,h6,summary){text-wrap:balance}:where(p,small,li){text-wrap:pretty}'; document.head.appendChild(css);
  window.rwThai = { run: run, re: RE };
})();
