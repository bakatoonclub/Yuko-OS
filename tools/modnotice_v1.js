/* v2.479 ป๊อปอัปแจ้งผลการดูแลชุมชน: ถูกระงับ/แบน/ปลดโทษ หรือเนื้อหาถูกจัดการ — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwModNote) return; window.__rwModNote = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var queue = [];
  function show() {
    if ($('rwModPop') || !queue.length) return;
    var n = queue.shift(), el = document.createElement('div'); el.id = 'rwModPop';
    el.innerHTML = '<div class="sh ' + (n.tone || '') + '"><div class="ic">' + (n.icon || '📣') + '</div><b>' + E(n.title) + '</b><p>' + E(n.body) + '</p><button type="button">รับทราบ</button></div>';
    el.querySelector('button').addEventListener('click', function () { el.remove(); show(); });
    document.body.appendChild(el);
  }
  window.rwModPopup = function (title, body, icon, tone) { queue.push({ title: title, body: body, icon: icon, tone: tone }); show(); };
  var when = function (t) { return t ? 'ถึง ' + new Date(t).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short', hourCycle: 'h23' }) : 'ไม่มีกำหนด'; };
  setInterval(function () {
    var C = window.YukoCloud; if (!(C && C.ready && C.user && C.myRole)) return;
    var key = 'rw_modstate_' + C.user.uid, last = ''; try { last = localStorage.getItem(key) || ''; } catch (e) {}
    var m = C.__modInfo, now = m ? m.role + '|' + m.until + '|' + m.reason : '';
    if (now === last) return;
    if (!now && ['suspended', 'banned'].indexOf(C.myRole) >= 0) return; /* ข้อมูลยังโหลดไม่ครบ */
    try { localStorage.setItem(key, now); } catch (e) {}
    if (m) window.rwModPopup(m.role === 'banned' ? 'บัญชีของคุณถูกแบน' : 'บัญชีของคุณถูกระงับชั่วคราว', (m.reason ? 'เหตุผล: ' + m.reason + '\n' : '') + (m.role === 'banned' ? '' : 'ระยะเวลา: ' + when(m.until) + '\n') + 'ระหว่างนี้โพสต์ คอมเมนต์ แชท และไลฟ์ไม่ได้ หากคิดว่าผิดพลาด ติดต่อผู้ดูแลได้ที่เมนู "เสนอฟีเจอร์ / แจ้งปัญหา"', m.role === 'banned' ? '⛔' : '⏳', 'bad');
    else if (last) window.rwModPopup('ปลดการระงับแล้ว', 'กลับมาใช้งานได้ตามปกติแล้วค่ะ', '✅', 'ok');
  }, 3000);
  var css = document.createElement('style'); css.id = 'rwModCss';
  css.textContent = '#rwModPop{position:fixed;inset:0;z-index:9980;background:rgba(2,6,23,.86);display:flex;align-items:center;justify-content:center;padding:18px;color:#fff}#rwModPop .sh{width:100%;max-width:360px;text-align:center;padding:20px;border-radius:22px;background:#171420;border:1px solid rgba(167,139,250,.5)}#rwModPop .sh.bad{border-color:rgba(248,113,113,.7)}#rwModPop .sh.ok{border-color:rgba(52,211,153,.7)}#rwModPop .ic{font-size:44px}#rwModPop b{font-size:17px}#rwModPop p{font-size:13px;color:#cbd5e1;white-space:pre-line;line-height:1.6;margin-top:6px}#rwModPop button{width:100%;min-height:42px;margin-top:14px;border-radius:99px;background:#2563eb;font-weight:800;font-size:13.5px}';
  document.head.appendChild(css);
})();
