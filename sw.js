/* Control Educativo Comunitario v3.5 — caché completa para uso sin conexión */
const CACHE = 'control-educativo-comunitario-v3-5';
const CACHE_PREFIXES = ['control-docente-', 'control-educativo-comunitario-'];
const SHELL_FILES = [
  './', './index.html', './firebase-init.js', './manifest.webmanifest',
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
    try {
      const cache = await caches.open(CACHE);
      await cache.addAll(SHELL_FILES);
      const catalogResponse = await cache.match(localUrl('./documents/catalog.json'));
      if (!catalogResponse) throw new Error('No se pudo leer el catálogo de documentos.');
      const docs = await catalogResponse.json();
      const resources = [];
      for (const doc of docs) {
        if (doc.file) resources.push(localUrl(`./documents/${doc.file}`));
        if (doc.thumb) resources.push(localUrl(`./${doc.thumb}`));
      }
      const uniqueResources = [...new Set(resources)];
      let completed = 0;
      await notifyAll({ type: 'CEC_OFFLINE_PROGRESS', completed, total: uniqueResources.length, message: 'Preparando documentos para uso sin conexión…' });
      // Descarga secuencial: reduce picos de memoria y permite reintentar cada archivo.
      for (const url of uniqueResources) {
        await retryAdd(cache, url);
        completed++;
        await notifyAll({ type: 'CEC_OFFLINE_PROGRESS', completed, total: uniqueResources.length, message: `Guardando materiales sin conexión: ${completed} de ${uniqueResources.length}` });
      }
      await notifyAll({ type: 'CEC_OFFLINE_READY', completed, total: uniqueResources.length, message: 'Aplicación y documentos preparados para uso sin conexión.' });
      await self.skipWaiting();
    } catch (error) {
      await notifyAll({ type: 'CEC_OFFLINE_ERROR', message: `No se pudo completar la descarga sin conexión: ${error.message}` });
      throw error; // No activar una versión incompleta.
    }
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

async function statusFor(client) {
  const cache = await caches.open(CACHE);
  const catalogResponse = await cache.match(localUrl('./documents/catalog.json'));
  if (!catalogResponse) return client.postMessage({ type: 'CEC_OFFLINE_STATUS', ready: false, message: 'Aún no se ha preparado la biblioteca sin conexión.' });
  const docs = await catalogResponse.json();
  const resources = [];
  for (const doc of docs) {
    if (doc.file) resources.push(localUrl(`./documents/${doc.file}`));
    if (doc.thumb) resources.push(localUrl(`./${doc.thumb}`));
  }
  const uniqueResources = [...new Set(resources)];
  let count = 0;
  for (const url of uniqueResources) if (await cache.match(url)) count++;
  client.postMessage({ type: 'CEC_OFFLINE_STATUS', ready: count === uniqueResources.length, completed: count, total: uniqueResources.length, message: count === uniqueResources.length ? 'Aplicación y documentos disponibles sin conexión.' : `Materiales guardados: ${count} de ${uniqueResources.length}.` });
}
self.addEventListener('message', event => {
  if (event.data?.type === 'CEC_GET_OFFLINE_STATUS' && event.source) event.waitUntil(statusFor(event.source));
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
