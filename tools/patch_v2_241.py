p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("""<div id="rwDClock" style="font-size:34px;font-weight:800;color:#fff;line-height:1"></div>""","""<div id="rwDClock" style="font-size:30px;font-weight:800;color:#fff;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;letter-spacing:-.5px"></div>""")
rep("""        c.textContent = String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0');
        const D = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
        document.getElementById('rwDDate').textContent = 'วัน' + D[n.getDay()] + 'ที่ ' + n.getDate() + '/' + (n.getMonth() + 1) + '/' + (n.getFullYear() + 543);""","""        const P = function (v, l) { return String(v).padStart(l || 2, '0'); };
        c.innerHTML = P(n.getHours()) + ':' + P(n.getMinutes()) + ':' + P(n.getSeconds()) + '<span style="font-size:16px;color:#7dd3fc">.' + P(Math.floor(n.getMilliseconds() / 10)) + '</span>';
        const D = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
        document.getElementById('rwDDate').textContent = n.getFullYear() + '-' + P(n.getMonth() + 1) + '-' + P(n.getDate()) + ' • วัน' + D[n.getDay()];""")
rep("""on = !!ok; if (on) { mk(); tick(); clearInterval(clockT); clockT = setInterval(tick, 20000); } else clearInterval(clockT);""","""on = !!ok; if (on) { mk(); tick(); if (!clockT) { const loop = function () { if (!on) { clockT = 0; return; } if (document.body.classList.contains('rw-deskon') && document.visibilityState === 'visible') tick(); clockT = requestAnimationFrame(loop); }; clockT = requestAnimationFrame(loop); } }""")
rep("const APP_VERSION = '2.240.0';","const APP_VERSION = '2.241.0';")
rep("      { v: '2.240.0',","      { v: '2.241.0', date: '2026-12-20', how: ['นาฬิกาหน้าคอมแสดง ชั่วโมง:นาที:วินาที.เสี้ยววินาที และวันที่แบบ 2026-12-21'], pub: ['นาฬิกาเดสก์ท็อปละเอียดถึงเสี้ยววินาที'], items: ['นาฬิกาบนคอมแสดงวินาทีและเสี้ยววินาที วันที่แบบปี-เดือน-วัน'] },\n      { v: '2.240.0',")
open(p,'w',encoding='utf-8').write(s)
