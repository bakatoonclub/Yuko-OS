/* v2.626 แจ้งเตือนของเครื่อง (แบนเนอร์นอกแอป)
   1) เปิดแอปอยู่ = ไม่ยิงแบนเนอร์ซ้ำ (ในแอปมีป้าย เสียง และกระดิ่งอยู่แล้ว)  2) เรื่องเดิมยิงครั้งเดียวต่อเครื่อง  3) กดแล้วไปต้นทาง: โพสต์ คอมเมนต์ โปรไฟล์ แชต
   sw.js ฝากปลายทางไว้ในแคช rw-nf ก่อนเปิดแอป เพราะบน iPhone แอปอาจถูกปิดไปแล้วและข้อความจาก service worker ส่งไม่ถึง */
(function () {
  const K = 'rw_osn', CN = 'rw-nf', PATH = '__rwnf', raw = window.rwNotifyNew, touch = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const list = function () { try { return JSON.parse(localStorage.getItem(K) || '[]') || []; } catch (e) { return []; } };
  let mem = list();
  function seen(k) { if (!k) return false; if (mem.indexOf(k) >= 0) return true; mem.push(k); mem = mem.slice(-250); try { localStorage.setItem(K, JSON.stringify(mem)); } catch (e) {} return false; }
  const front = function () { return document.visibilityState === 'visible' && (touch || !document.hasFocus || document.hasFocus()); };
  window.rwNotifyNew = function (title, opts) {
    const o = Object.assign({}, opts || {}), nf = o.nf, k = o.k, force = o.force; delete o.nf; delete o.k; delete o.force;
    if (!force && (seen(k) || front())) return { close: function () {} };
    if (nf) { o.data = Object.assign({}, o.data || {}, { nf: nf }); o.tag = o.tag || nf.id; }
    const n = raw(title, o); if (nf && n && !n.onclick) try { n.onclick = function () { window.focus(); go({ nf: nf }); if (n.close) n.close(); }; } catch (e) {}
    return n;
  };
  /* ---------- เปิดปลายทาง ---------- */
  let last = '', lastAt = 0;
  function go(d, n) {
    n = n || 0; const id = d.peerId || (d.nf && d.nf.id) || ''; if (!id) return; if (!n) { if (id === last && Date.now() - lastAt < 4000) return; last = id; lastAt = Date.now(); }
    let me = null; try { me = getCurrentUser(); } catch (e) {} const C = window.YukoCloud, need = d.nf && d.nf.targetPostId && !(C && C.user);
    if ((!me || state.loggedOut || need) && n < 50) return setTimeout(function () { go(d, n + 1); }, 400); if (!me || state.loggedOut) return;
    if (document.getElementById('rwWld')) { try { showToast('ดูได้ที่กระดิ่งเมื่อออกจากเกม', 'info'); } catch (e) {} return; }
    try { if (d.peerId) return openPrivateChat(d.peerId); const hit = myNotifArr().find(function (x) { return x && x.id === d.nf.id; }) || d.nf; window.nfGo(hit, hit.type, hit.fromId); } catch (e) {}
  }
  async function take() {
    try { if (!window.caches || !navigator.serviceWorker) return; const r = await navigator.serviceWorker.getRegistration(); if (!r) return; const c = await caches.open(CN), u = new URL(PATH, r.scope).href, h = await c.match(u); if (!h) return; const d = await h.json(); await c.delete(u); if (Date.now() - d.at < 180000) go(d); } catch (e) {}
  }
  /* อ่านในแอปแล้ว = เก็บแบนเนอร์ที่ค้างในศูนย์แจ้งเตือนของเครื่องให้ด้วย */
  window.rwOsClear = async function (all) {
    try { const r = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (!r || !r.getNotifications) return; const A = myNotifArr(); (await r.getNotifications()).forEach(function (x) { const f = x.data && x.data.nf; if (!f) return; const i = A.find(function (y) { return y && y.id === f.id; }); if (all || !i || i.read) x.close(); }); } catch (e) {}
  };
  const wake = function () { if (document.visibilityState !== 'visible') return; take(); setTimeout(window.rwOsClear, 1500); };
  document.addEventListener('visibilitychange', wake); window.addEventListener('pageshow', wake); wake();
  if (navigator.serviceWorker) navigator.serviceWorker.addEventListener('message', function (e) { const d = e.data || {}; if (d.type === 'rw-open') { take(); go(d); } });
  window.rwOsNotif = { go: go, take: take, front: front };
})();
