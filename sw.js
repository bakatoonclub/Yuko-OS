// RealWorld service worker (v2.216): ไม่แคชไฟล์ (กันค้างเวอร์ชัน) ใช้เพื่อแสดงแจ้งเตือนเบื้องหลัง (Android/iOS PWA) + รองรับ Web Push ในอนาคต
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (er) { d = { title: 'RealWorld', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'RealWorld', { body: d.body || '', icon: d.icon || undefined, tag: d.tag || undefined, renotify: !!(d.tag && d.renotify), requireInteraction: !!d.requireInteraction, vibrate: d.vibrate || undefined, data: d.data || {} }));
});
/* v2.628 กดแล้วไปต้นทาง: ฝากปลายทางในแคช rw-nf ก่อน (iPhone อาจปิดแอปไปแล้ว ข้อความส่งไม่ถึง) แล้วค่อยเรียกหน้าต่าง • ฝั่งแอปรับที่ tools/osnotif_v1.js */
self.addEventListener('notificationclick', (e) => {
  e.notification.close(); const d = e.notification.data || {}, go = { nf: d.nf || null, peerId: d.peerId || '', pid: d.pid || '', at: Date.now() };
  e.waitUntil((async () => {
    if (go.nf || go.peerId) try { const c = await caches.open('rw-nf'); await c.put(new URL('__rwnf', self.registration.scope).href, new Response(JSON.stringify(go))); } catch (er) {}
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true }), c = all.find((x) => x.focused) || all.find((x) => x.visibilityState === 'visible') || all[0];
    if (c) { try { await c.focus(); } catch (er) {} c.postMessage(Object.assign({ type: 'rw-open' }, go)); }
    else await self.clients.openWindow(self.registration.scope);
  })());
});
/* v2.275.1 แคชรูป/โปสเตอร์ใน Cloudinary ในเครื่อง (cache-first) → ดูซ้ำไม่เสียแบนด์วิดท์/โควตา ไม่แตะไฟล์แอป ไม่แคชวิดีโอ (range) */
const RW_MEDIA = 'rw-media-v1', RW_MAX = 400;
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  let u; try { u = new URL(r.url); } catch (x) { return; }
  if (u.hostname !== 'res.cloudinary.com' || !/\/image\/upload\/|\.(jpg|jpeg|png|webp|avif)(\?|$)/i.test(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(RW_MEDIA);
    const hit = await c.match(r); if (hit) return hit;
    let res; try { res = await fetch(r.url, { mode: 'cors', credentials: 'omit' }); } catch (x) { return fetch(r); }
    if (res && res.ok) {
      try { await c.put(r, res.clone()); const ks = await c.keys(); if (ks.length > RW_MAX) { for (let i = 0; i < ks.length - RW_MAX; i++) await c.delete(ks[i]); } } catch (x) {}
    }
    return res;
  })());
});
