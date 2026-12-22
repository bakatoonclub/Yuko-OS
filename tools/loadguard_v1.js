/* v2.548 กันรีเฟรชรัว: เปิดหน้าเกิน 8 ครั้งใน 30 วิ → หยุดโหลดก่อนต่อฐานข้อมูล พักสั้นๆ แล้วเปิดให้เอง (กันสคริปต์นอกแอปต้องใช้ App Check + ตัวจำกัดใน Worker) */
(function () {
  try {
    var K = 'rw_loads', now = Date.now(), a = JSON.parse(localStorage.getItem(K) || '[]').filter(function (t) { return now - t < 30000 && t <= now; }); a.push(now); localStorage.setItem(K, JSON.stringify(a.slice(-30)));
    if (a.length <= 8) return; var s = Math.min(20, 5 + (a.length - 9) * 3); window.stop();
    document.documentElement.innerHTML = '<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RealWorld</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;background:#0b0a1a;color:#fff;font-family:system-ui,sans-serif"><div style="padding:24px"><div style="font-size:64px">🫧</div><h1 style="font-size:22px">พักหายใจแป๊บนึงนะ</h1><p style="font-size:16px;color:#c7d2fe">รีเฟรชถี่ไปนิด จะเปิดให้เองในอีก <b id="n">' + s + '</b> วินาที</p></div></body>';
    var t = setInterval(function () { s--; var n = document.getElementById('n'); if (n) n.textContent = Math.max(0, s); if (s <= 0) { clearInterval(t); localStorage.setItem(K, '[]'); location.reload(); } }, 1000);
  } catch (e) {}
})();
