// Service worker: la app abre aunque no haya señal (los datos se sincronizan al volver).
const C = 'da-v30';
const SHELL = ['/', '/index.html', '/version.js', '/config.js', '/vendor/supabase.js', '/sd-cloud.js', '/logic.js', '/app.js', '/frases.js', '/entrada.js', '/voz.js', '/manifest.webmanifest', '/icons/apple-touch-icon.png', '/icons/icon-192.png', '/icons/logo-96.png', '/icons/favicon-48.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.pathname.startsWith('/api/')) return;
  if (u.origin === location.origin || /jsdelivr|fonts\.(googleapis|gstatic)/.test(u.host)) {
    // Primero la red; si en 4 s no contesta (señal débil), abrimos lo guardado para no dejar la pantalla vacía.
    const red = fetch(e.request).then(r => { if (r && r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; });
    const guardado = () => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('/index.html') : undefined));
    e.respondWith(new Promise(res => { let listo = false; const dar = r => { if (!listo && r) { listo = true; res(r); } };
      const t = setTimeout(() => guardado().then(dar), 4000);
      red.then(r => { clearTimeout(t); dar(r); }).catch(() => { clearTimeout(t); guardado().then(r => r ? dar(r) : dar(Response.error())); }); }));
  }
});

// Avisos de recordatorios (llegan aunque la app esté cerrada)
self.addEventListener('push', e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : '' }; }
  // Número de la racha en el ícono de la app (si el celular lo permite)
  try { if (typeof d.badge === 'number' && self.navigator && self.navigator.setAppBadge) { if (d.badge > 0) self.navigator.setAppBadge(d.badge).catch(() => {}); else self.navigator.clearAppBadge().catch(() => {}); } } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || '⏰ Recordatorio', {
    body: d.body || '', tag: d.tag || undefined, renotify: !!d.tag, requireInteraction: true,
    icon: '/icons/icon-192.png', badge: '/icons/icon-192.png', vibrate: [200, 100, 200],
    data: { url: d.url || '/#recordatorios' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const url = (e.notification.data && e.notification.data.url) || '/#recordatorios';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) { c.postMessage({ t: 'go', url }); return c.focus(); } }
    return self.clients.openWindow(url);
  }));
});
