/* v2.622 พักแอนิเมชันตกแต่งระหว่างเลื่อน ทุกอุปกรณ์
   เหตุ: ของตกแต่งที่วนตลอด (ออร่า วงแหวน ประกาย) ทำให้คำนวณสไตล์ใหม่ทุกเฟรม กินเวลามากกว่าการเลื่อนเอง วัดบนคอม 120 เฟรม: งานรวมลดเกินครึ่งเมื่อหยุด
   ทำงาน: เริ่มเลื่อนกล่องใหญ่ → pause() แอนิเมชันที่วนไม่รู้จบ → หยุดเลื่อน .22 วิ เล่นต่อจากเดิม • ไม่แตะคลาส/สไตล์ จึงไม่ทำให้หน้าเพจคำนวณใหม่
   ยกเว้นตัวหมุนรอโหลด .animate-spin และ [data-keepanim] • ตัวอื่นถามได้ว่ากำลังเลื่อนอยู่ไหม: rwScr.on */
(function () {
  if (window.rwScr || !document.getAnimations) return; var C = window.rwScr = { on: false, n: 0 }, held = [], t = 0;
  function stop() {
    C.on = true; var L = document.getAnimations(); for (var i = 0; i < L.length; i++) { var a = L[i], e = a.effect, g = e && e.target; if (a.playState !== 'running' || !a.animationName || !g || e.getTiming().iterations !== Infinity || g.closest('.animate-spin,[data-keepanim],#rwWld')) continue; try { a.pause(); held.push(a); } catch (x) {} } C.n = held.length;
  }
  function go() { t = 0; C.on = false; var L = held; held = []; for (var i = 0; i < L.length; i++) { try { if (L[i].playState === 'paused') L[i].play(); } catch (x) {} } }
  document.addEventListener('scroll', function (e) { var b = e.target === document ? document.scrollingElement : e.target; if (!C.on) { if (!b || b.clientHeight < innerHeight * .55 || document.documentElement.classList.contains('rwInWorld')) return; stop(); } clearTimeout(t); t = setTimeout(go, 220); }, { capture: true, passive: true });
})();
