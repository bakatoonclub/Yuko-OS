from pathlib import Path

app = Path('index.html')
text = app.read_text()


def replace(old, new):
    global text
    assert text.count(old) == 1, old
    text = text.replace(old, new)


replace("const APP_VERSION = '2.418.0';", "const APP_VERSION = '2.419.0';")
replace('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.419.0', date: '2026-12-22', pub: ['รูปที่อัปโหลดแสดงบนสัตว์เมื่อสวมไอเท็ม และวิดเจ็ตกลับเข้าคอลัมน์เมื่อไม่มีพื้นที่ว่าง'], dev: ['ใช้ภาพไอเท็มจาก Cloudinary ในตัวอย่างและตัวเรนเดอร์ชุด พร้อมย้ายทางลัดซ้ำออกจากวิดเจ็ต'], items: [] },""")
replace('      function dPos() {', """      function petItemArtwork(item) {
        const icon = escapeHtml(item.ic || '');
        const image = item.img;
        if (typeof image !== 'string' || !image.startsWith('https://res.cloudinary.com/v2kacv7m/image/upload/')) return icon;
        return '<img draggable="false" alt="' + icon + '" src="' + escapeHtml(image) +
          '" style="display:inline-block;width:1.6em;height:1.6em;object-fit:contain;vertical-align:middle;pointer-events:none">';
      }
      function dPos() {""")
for marker, icon in [('dAdj(sl, A0)','it'), ('dAdj(sl, A1)','x'), ('dAdj(sl, A2)','it'), ('dAdj(sl, A)','it')]:
    replace(marker + """ + '">' + """ + icon + ".ic + '</span>'", marker + """ + '">' + petItemArtwork(""" + icon + ") + '</span>'")
replace("""+ MK_ALL[id].ic + '</span>'; }).join('')
          + '<div class="pz """, """+ petItemArtwork(MK_ALL[id]) + '</span>'; }).join('')
          + '<div class="pz """)
replace("it.__o = { n: it.n, d: it.d, ic: it.ic, story: it.story }", "it.__o = { n: it.n, d: it.d, ic: it.ic, img: it.img, story: it.story }")
replace("if (o.ic) it.ic = o.ic; MOD[id] = 1;", "if (o.ic) it.ic = o.ic; it.img = o.img || it.__o.img; MOD[id] = 1;")
replace("it.ic = it.__o.ic; it.story = it.__o.story;", "it.ic = it.__o.ic; it.img = it.__o.img; it.story = it.__o.story;")
replace("if (window.rwPetItem(id)) return; arr.push(Object.assign({ id: id, custom: 1, p0: c.p, d: c.d || autoD(c) }, c));", "if (window.rwPetItem(id)) return; const entry = Object.assign({ id: id, custom: 1, p0: c.p, d: c.d || autoD(c) }, c); delete entry.img; arr.push(entry);")

start = text.index('        R.innerHTML = \'<div class="rwdc" style="background:linear-gradient(160deg,rgba(88,101,242')
end = text.index('        document.body.appendChild(L);', start)
replace(text[start:end], '')
start = text.index('    // ===== v2.250.2 ปุ่มชวนเพื่อน/แชร์')
end = text.index('    // ===== v2.251 สกุลแต้ม RW', start)
replace(text[start:end], '')
replace('body.rw-deskon #ldDiscordBtn,body.rw-deskon #rwDcCard{display:none!important}', '')
start = text.index('    // ===== v2.253 เดสก์ท็อป: ลากย้าย')
end = text.index('    // ===== v2.255 เลย์เอาต์', start)
replace(text[start:end], """    // Desktop pet market drag. The dashboard widgets have a separate layout.
    (function () {
      let drag = null;
      document.addEventListener('mousedown', function (event) {
        if (event.button !== 0 || !document.body.classList.contains('rw-deskon')) return;
        const handle = event.target.closest?.('#rwMk .mkh');
        if (!handle || event.target.closest('button,input,a')) return;
        const market = handle.closest('.mkc');
        drag = { market, x: event.clientX, y: event.clientY, left: parseFloat(market.style.left) || 0, top: parseFloat(market.style.top) || 0, moving: false };
      });
      document.addEventListener('mousemove', function (event) {
        if (!drag) return;
        const x = event.clientX - drag.x, y = event.clientY - drag.y;
        if (!drag.moving && Math.abs(x) + Math.abs(y) < 5) return;
        drag.moving = true;
        event.preventDefault();
        drag.market.style.position = 'relative';
        drag.market.style.left = drag.left + x + 'px';
        drag.market.style.top = drag.top + y + 'px';
      });
      document.addEventListener('mouseup', function () { drag = null; });
      window.addEventListener('blur', function () { drag = null; });
    })();
""")
replace("""          + '<button type="button" class="rwdbtn" data-dk="story">📸 เพิ่ม Story</button>'
          + '<button type="button" class="rwdbtn" data-dk="chat">💬 แชทเพื่อน</button>'
          + '<button type="button" class="rwdbtn" data-dk="profile">👤 โปรไฟล์ของฉัน</button>'
          + '<button type="button" class="rwdbtn" data-dk="menu">☰ เมนูทั้งหมด</button></div>';""", """          + '<button type="button" class="rwdbtn" data-dk="menu">☰ เปิดทางลัด</button></div>';""")
replace('              <summary>☰ เมนูรวม</summary>', """              <summary>☰ เมนูรวม</summary>
              <details class="menu-group rounded-xl p-2"><summary class="cursor-pointer text-sm text-slate-200">คีย์ลัดบนคอม</summary>
                <p class="mt-2 text-xs leading-relaxed text-slate-300"><kbd>N</kbd> เขียนโพสต์ · <kbd>/</kbd> ค้นหาเพื่อน · <kbd>1</kbd> หน้าแรก · <kbd>2</kbd> แชต · <kbd>3</kbd> โปรไฟล์ · <kbd>4</kbd> ทางลัด · <kbd>Esc</kbd> ปิดหน้าต่าง</p>
              </details>""")
replace("y = Math.max(4, Math.min(H - 40, y)); c.style.left", "y = Math.max(4, Math.min(H - Math.min(h, H - 8) - 4, y)); c.style.left")
replace('y + Math.min(h, 120) > H - 4', 'y + h > H - 4')
replace('    return [x0, y0];\n  }\n  function settle(c, anim)', '    return null;\n  }\n  function settle(c, anim)')
replace('const p = freeSpot(c, x0, y0); if (p[0]', """const p = freeSpot(c, x0, y0);
    if (!p) {
      goHome(c);
      delete st[c.dataset.wk];
      save();
      return false;
    }
    if (p[0]""")
replace('if (settle(c, true)) rec(c);','if (settle(c, false)) rec(c);')
replace("    settle(d.c, true);\n    rec(d.c); wobble(d.c); fxEl(d.c);", "    settle(d.c, false);\n    if (d.c.classList.contains('fr')) rec(d.c);\n    fxEl(d.c);")
replace("document.querySelectorAll('#rwDFree>.rwdc').forEach(clamp); }, { passive: true });", "document.querySelectorAll('#rwDFree>.rwdc').forEach(clamp); scan(); }, { passive: true });")
replace("        const v = document.getElementById('rwDVer'); if (v) v.textContent = 'RealWorld v' + APP_VERSION;\n", '')
app.write_text(text)
