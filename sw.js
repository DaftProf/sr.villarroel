// Service worker : rend le site installable comme une appli.
// Il va toujours chercher la dernière version du site (pas de cache),
// pour que l'appli affiche tout de suite les nouveautés. v3
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  // Vidéos : lues directement par le navigateur (lecture par morceaux), sans passer par le service worker.
  if (url.pathname.endsWith('.mp4')) return;
  e.respondWith(fetch(req, { cache: 'no-cache' }).catch(() => fetch(req)));
});
