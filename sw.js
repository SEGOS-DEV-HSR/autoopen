// 원격 화면 서비스 워커 (2026-12-04, 펌웨어 v1.3.0 웹 푸시)
// 보드가 보낸 알림을 받아 띄움. 내용은 {"title":"...","body":"...","tag":"..."} JSON. 화면 캐시는 하지 않음
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = { title: 'AUTO LOCK & OPEN', body: '알림이 도착했습니다' };
  try { if (e.data) d = Object.assign(d, e.data.json()); } catch (_) { try { d.body = e.data.text(); } catch (__) {} }
  e.waitUntil(self.registration.showNotification(d.title, {
    body: d.body, tag: d.tag || 'alo', renotify: true,
    icon: 'apple-touch-icon.png', badge: 'apple-touch-icon.png'
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(cs => cs.length ? cs[0].focus() : self.clients.openWindow('./')));
});
