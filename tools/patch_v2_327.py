p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.326.0';","const APP_VERSION = '2.327.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.327.0', date: '2026-12-21', pub: ['🛍️ ตลาด/ช่องเก็บของเปิดไม่ติดบางครั้ง: เพิ่มระบบกันพลาด — ถ้าตลาดวาดไม่สำเร็จ ระบบล้างแคชแค็ตตาล็อกในเครื่องแล้วโหลดใหม่ให้เอง และกดปุ่มซ้ำรัวๆ ระหว่างเปิดไม่ทำให้หน้าต่างค้าง'], dev: ['openMarket ห่อ try/catch: error → ลบ rw_cat_v1 + CATV=0 + catLoad(true) แล้วเปิดใหม่ 1 ครั้ง (กัน cache เสีย/เวอร์ชันเก่าทำ mkInit/mkDraw ล้ม); กัน reentrancy ด้วย flag mkOpening (800ms); บันทึก rw_err_log'], items: [] },
""")
rep("      function openMarket() {\n        if (!S) { try { tick(); } catch (e) {} }","""      let mkOpening = 0, mkRetried = 0;
      function openMarket() {
        if (mkOpening && Date.now() - mkOpening < 800) return; mkOpening = Date.now();
        try { openMarket0(); mkRetried = 0; }
        catch (e) {
          try { const L = JSON.parse(localStorage.getItem('rw_err_log') || '[]'); L.push({ m: 'market: ' + String(e && e.message || e).slice(0, 140), t: Date.now() }); localStorage.setItem('rw_err_log', JSON.stringify(L.slice(-30))); } catch (x) {}
          if (!mkRetried) { mkRetried = 1; try { localStorage.removeItem('rw_cat_v1'); } catch (x) {} CATV = 0; catP = null; mkOpening = 0; toast('กำลังรีเฟรชตลาด…'); catLoad(true).then(function (ok) { if (ok) openMarket(); else toast('โหลดตลาดไม่สำเร็จ ลองใหม่อีกครั้งนะ'); }); }
          else toast('ตลาดมีปัญหา ลองปิดแล้วเปิดแอปใหม่นะ');
        }
      }
      function openMarket0() {
        if (!S) { try { tick(); } catch (e) {} }""")
open(p,'w',encoding='utf8').write(s)
