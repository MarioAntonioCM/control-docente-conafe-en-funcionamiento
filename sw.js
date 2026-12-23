/* Control Educativo Comunitario v3.3 — caché completa para uso sin conexión */
const CACHE = 'control-educativo-comunitario-v3-11';
const CACHE_PREFIXES = ['control-docente-', 'control-educativo-comunitario-'];
const SHELL_FILES = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png',
  './assets/caratula-control-educativo.png', './assets/logo-educacion.png',
  './assets/logo-conafe.png', './assets/logo-encabezado.png',
  './assets/ilustracion-mujer.png', './assets/pie-mujer-indigena.png',
  './assets/lista-asistencia-original.png', './documents/catalog.json'
];

function localUrl(path) {
  return new URL(path.split('/').map((part, i) => i ? encodeURIComponent(part) : part).join('/'), self.registration.scope).href;
}
async function notifyAll(message) {
  const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  clients.forEach(client => client.postMessage(message));
}
async function retryAdd(cache, url, attempts = 3) {
  let lastError;
  for (let n = 0; n < attempts; n++) {
    try {
      const response = await fetch(url, { cache: 'reload' });
      if (!response.ok) throw new Error(`HTTP ${response.status} al descargar ${decodeURIComponent(new URL(url).pathname.split('/').pop())}`);
      await cache.put(url, response);
      return;
    } catch (error) {
      lastError = error;
      if (n < attempts - 1) await new Promise(resolve => setTimeout(resolve, 1200 * (n + 1)));
    }
  }
  throw lastError;
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    // Solo se prepara la estructura básica de la aplicación.
    // Los PDF y sus carátulas no se descargan ni almacenan automáticamente.
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL_FILES);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => CACHE_PREFIXES.some(prefix => key.startsWith(prefix)) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
    await notifyAll({ type: 'CEC_OFFLINE_READY', message: 'Control Educativo Comunitario está listo para trabajar sin conexión.' });
  })());
});


async function rangeFromCachedResponse(cached, rangeHeader) {
  const blob = await cached.blob();
  const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader || '');
  if (!match) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${blob.size}` } });
  let start, end;
  if (match[1] === '') {
    const suffix = Number(match[2]);
    start = Math.max(0, blob.size - suffix); end = blob.size - 1;
  } else {
    start = Number(match[1]); end = match[2] ? Math.min(Number(match[2]), blob.size - 1) : blob.size - 1;
  }
  if (start >= blob.size || end < start) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${blob.size}` } });
  const part = blob.slice(start, end + 1);
  return new Response(part, { status: 206, statusText: 'Partial Content', headers: {
    'Content-Type': cached.headers.get('Content-Type') || 'application/pdf',
    'Content-Range': `bytes ${start}-${end}/${blob.size}`,
    'Accept-Ranges': 'bytes', 'Content-Length': String(end - start + 1)
  }});
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(url.href);
    const range = request.headers.get('range');
    if (cached) return range ? rangeFromCachedResponse(cached, range) : cached;
    try {
      // Para solicitudes Range de los lectores PDF, descarga y guarda el archivo completo.
      if (range) {
        const fullRequest = new Request(request.url, { method: 'GET', headers: new Headers([...request.headers].filter(([k]) => k.toLowerCase() !== 'range')), credentials: request.credentials, redirect: request.redirect });
        const fullResponse = await fetch(fullRequest);
        if (fullResponse.ok) {
          await cache.put(url.href, fullResponse.clone());
          return rangeFromCachedResponse(fullResponse, range);
        }
        return fullResponse;
      }
      const response = await fetch(request);
      if (response && response.ok) await cache.put(url.href, response.clone());
      return response;
    } catch (error) {
      if (request.mode === 'navigate') return (await cache.match(localUrl('./index.html'))) || Response.error();
      return Response.error();
    }
  })());
});
