p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("      function mkPreview(id) {",
"""      /* v2.271.1 การ์ดข้อมูลไอเทมเต็ม: สรรพคุณ/ผลที่ได้/สเตตัส/วิธีใช้ */
      function mkInfo(it) {
        const SLN = { head: '👒 ศีรษะ', face: '😎 แว่น/หน้า', body: '👕 ชุด', back: '🪽 หลัง' };
        const R = function (a, b, c) { return '<div style="display:flex;justify-content:space-between;gap:8px;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:12px"><span style="color:#94a3b8">' + a + '</span><b style="text-align:right;color:' + (c || '#e2e8f0') + '">' + b + '</b></div>'; };
        const H = function (t) { return '<div style="font-size:10.5px;letter-spacing:.1em;color:#a5b4fc;font-weight:800;margin:10px 0 2px">' + t + '</div>'; };
        let h = '';
        const TYN = { food: '🍽️ อาหาร', treat: '🍬 ขนม', med: '💊 ยา', toy: '🧸 ของเล่น', tool: '🏷️ ของใช้พิเศษ', cos: '👗 ของแต่งตัว', deco: '🪴 ของตกแต่งฉาก', chr: '🧬 ตัวละคร' };
        h += R('ประเภท', TYN[it.g] || it.g);
        if (it.rar && PRAR[it.rar]) h += R('ความหายาก', PRAR[it.rar][0] + ' ' + PRAR[it.rar][1], PRAR[it.rar][2]);
        h += R('ราคา', 'RW ' + it.p);
        if (it.g === 'food') { h += H('ผลเมื่อให้น้องกิน'); h += R('🍚 ความอิ่ม', '+' + it.f, '#86efac'); if (it.m) h += R('😊 อารมณ์', '+' + it.m, '#86efac'); if (it.h) h += R('❤️ สุขภาพ', '+' + it.h, '#86efac'); h += R('💞 ความผูกพัน', '+0.5'); h += H('ข้อควรรู้'); h += '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.5">• ถ้าน้องเป็นของโปรด ผลทุกอย่างได้ ×2<br>• น้องอิ่มเกิน 95% จะไม่กิน<br>• ตอนน้องซนอยู่จะเลือกกินแต่ขนม</div>'; }
        else if (it.g === 'treat') { h += H('ผลเมื่อให้น้องกิน'); h += R('🍚 ความอิ่ม', '+' + it.f, '#86efac'); h += R('😊 อารมณ์', '+' + it.m, '#86efac'); h += R('💞 ความผูกพัน', '+' + it.b, '#86efac'); h += H('ข้อควรรู้'); h += '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.5">• ขนมช่วยให้น้องหายซนได้ทันที<br>• ถ้าเป็นของโปรด ผลทุกอย่างได้ ×2</div>'; }
        else if (it.g === 'med') { h += H('ผลเมื่อใช้'); h += R('❤️ สุขภาพ', '+' + it.h, '#86efac'); if (it.m) h += R('😊 อารมณ์', '+' + it.m, '#86efac'); h += R('🤒 อาการป่วย', 'หายทันที', '#86efac'); h += H('ข้อควรรู้'); h += '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.5">• ใช้ได้เมื่อน้องป่วยหรือสุขภาพไม่เต็ม<br>• ควรมีติดกระเป๋าไว้เสมอ</div>'; }
        else if (it.g === 'toy') { h += H('ผลเมื่อเล่นกับน้อง'); h += R('😊 อารมณ์', '+' + it.m, '#86efac'); h += R('💞 ความผูกพัน', '+' + it.b, '#86efac'); h += H('ข้อควรรู้'); h += '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.5">• ถ้าเป็นของโปรด ผลได้ ×2 และน้องหายซน<br>• เล่นไม่ได้ตอนน้องป่วย</div>'; }
        else if (it.g === 'tool') { h += H('สรรพคุณ'); h += '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.5">' + (it.d || '') + '<br>ใช้ที่ปุ่ม ✏️ เปลี่ยนชื่อ ในแผงน้อง</div>'; }
        else if (it.s) {
          const st = statOf(it); h += R('ช่องที่สวม', SLN[it.s] || it.s); h += H('สเตตัสที่ได้เมื่อสวมใส่');
          Object.keys(st).forEach(function (a) { h += R(STN[a], '+' + st[a], '#86efac'); });
          const cur = MK_ALL[S.eq[it.s]]; if (cur && cur.id !== it.id) { const cs = statOf(cur); const df = Object.keys(STN).map(function (a) { const d = (st[a] || 0) - (cs[a] || 0); return d ? STN[a].split(' ')[0] + (d > 0 ? '+' : '') + d : ''; }).filter(Boolean).join(' '); h += H('เทียบกับที่สวมอยู่ (' + cur.n + ')'); h += '<div style="font-size:12px;color:#fde68a">' + (df || 'เท่ากัน') + '</div>'; }
          if (it.pr) { h += H('พลังพิเศษระดับพรีเมียม'); h += R('✨ ออร่า', 'เรืองแสงรอบตัวน้อง'); h += R('📈 โบนัสสเตตัส', '×1.5', '#fbbf24'); h += R('🎆 ตอนสวม', 'ฉลองด้วยเอฟเฟกต์'); }
          h += H('ข้อควรรู้'); h += '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.5">• สเตตัสคิดจากราคาและช่อง เท่ากันทุกคน ซื้อได้ด้วย RW ที่หาในแอปเท่านั้น<br>• สเตตัสรวมแสดงบนโปรไฟล์น้อง และจะใช้ในโลกเกม OpenWorld ต่อไป<br>• ซื้อแล้วเป็นของถาวร สลับถอด/ใส่ได้ฟรี</div>';
        }
        else if (it.g === 'deco') { h += H('สรรพคุณ'); h += '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.5">วางตกแต่งฉากในโปรไฟล์น้อง ให้ห้องของน้องสวยขึ้น คนที่เข้ามาดูโปรไฟล์จะเห็นด้วย ซื้อแล้วเป็นของถาวร</div>'; }
        else if (it.g === 'chr' && it.st) { h += H('สเตตัสติดตัว'); Object.keys(it.st).forEach(function (a) { h += R(STN[a], '+' + it.st[a], '#86efac'); }); }
        return '<div style="text-align:left;margin:8px 0;padding:6px 12px 10px;border-radius:14px;background:rgba(255,255,255,.05)">' + h + '</div>';
      }
      function mkPreview(id) {""")
rep("</div><div class=\"pvs\"><div class=\"pvr\">' + stage + '</div></div><div class=\"pvb\">","</div><div class=\"pvs\"><div class=\"pvr\">' + stage + '</div></div>' + mkInfo(it) + '<div class=\"pvb\">")
rep("w.innerHTML = '<div class=\"pvc\"><div style=\"font-weight:900;font-size:16px\">","w.innerHTML = '<div class=\"pvc\" style=\"max-height:90vh;max-height:90dvh;overflow-y:auto;overscroll-behavior:contain\"><div style=\"font-weight:900;font-size:16px\">")
rep("const APP_VERSION = '2.271.0';","const APP_VERSION = '2.271.1';")
rep("      { v: '2.271.0', date: '2026-12-20',","      { v: '2.271.1', date: '2026-12-20', how: ['การ์ดไอเทมในตลาดมีข้อมูลเต็ม: ประเภท ความหายาก ผลที่ได้เมื่อใช้ (อิ่ม อารมณ์ สุขภาพ ความผูกพัน) สเตตัสของแต่งตัว เทียบกับของที่สวมอยู่ และข้อควรรู้'], pub: ['การ์ดไอเทมละเอียดขึ้น'], items: ['ตลาดน้อง: การ์ดไอเทมบอกสรรพคุณและสเตตัสละเอียดแล้ว'] },\n      { v: '2.271.0', date: '2026-12-20',")
open(p,'w',encoding='utf-8').write(s)
