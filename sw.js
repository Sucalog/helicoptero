// Service worker mínimo: permite instalar como app. Não guarda a reserva em cache (sempre online).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
