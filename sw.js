// RealWorld service worker (v2.216): ไม่แคชไฟล์ (กันค้างเวอร์ชัน) ใช้เพื่อแสดงแจ้งเตือนเบื้องหลัง (Android/iOS PWA) + รองรับ Web Push ในอนาคต
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (er) { d = { title: 'RealWorld', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'RealWorld', { body: d.body || '', icon: d.icon || undefined, tag: d.tag || undefined, data: d.data || {} }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close(); const d = e.notification.data || {};
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const c = all[0];
    if (c) { try { await c.focus(); } catch (er) {} c.postMessage({ type: 'rw-open', peerId: d.peerId || '', pid: d.pid || '' }); }
    else await self.clients.openWindow(self.registration.scope);
  })());
});
