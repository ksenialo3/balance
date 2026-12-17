self.addEventListener('install', function(event) {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', function(event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function(event) {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    !url.pathname.startsWith(
      new URL(self.registration.scope).pathname
    )
  ) {
    return;
  }

  event.respondWith(
    fetch(request, {
      cache: 'no-cache'
    })
  );
});