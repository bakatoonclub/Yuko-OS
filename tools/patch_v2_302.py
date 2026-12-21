p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("""      function season() { if (X.force != null) return X.force; const d = new Date(), m = d.getMonth(), day = d.getDate(); return (m === 11) || (m === 0 && day <= 7); }""","""      /* v2.302 ปฏิทินเทศกาล: เอฟเฟกต์เปิดเฉพาะช่วงเทศกาล — หมดวันสุดท้าย (เที่ยงคืน) ปิดทันทีแม้เปิดแอปค้างไว้ (เช็กทุก 30 วิ + ตอนกลับเข้าแอป) */
      window.rwSeasons = window.rwSeasons || { xmas: { from: [11, 1], to: [11, 25], name: 'คริสต์มาส' } };
      window.rwSeasonOn = function (id, now) { const s0 = window.rwSeasons[id]; if (!s0) return false; const d = now || new Date(), v = d.getMonth() * 100 + d.getDate(); return v >= s0.from[0] * 100 + s0.from[1] && v <= s0.to[0] * 100 + s0.to[1]; };
      function season() { if (X.force != null) return X.force; return window.rwSeasonOn('xmas'); }""")
rep("""      window.addEventListener('rwfx', apply); window.addEventListener('rwperf', apply);
      window.rwXmas =""","""      window.addEventListener('rwfx', apply); window.addEventListener('rwperf', apply);
      setInterval(function () { try { apply(); } catch (e) {} }, 30000); document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { try { apply(); } catch (e) {} } });
      window.rwXmas =""")
rep("const APP_VERSION = '2.301.0';","const APP_VERSION = '2.302.0';")
a="      { v: '2.301.0', date: '2026-12-21', how:"
rep(a,"      { v: '2.302.0', date: '2026-12-21', how: ['เอฟเฟกต์เทศกาลอิงปฏิทิน: คริสต์มาสเปิด 1–25 ธ.ค. พอเที่ยงคืนวันที่ 26 ปิดทันที (หิมะ ไฟประดับ สโนว์แมน ธีม) แม้เปิดแอปค้างอยู่ก็ปิดเอง'], items: ['window.rwSeasons / rwSeasonOn(id) เพิ่มเทศกาลใหม่ได้ที่ตารางเดียว', 'apply() เช็กซ้ำทุก 30 วิ + ตอนกลับเข้าแอป'] },\n"+a)
open(p,'w',encoding='utf8').write(s)
