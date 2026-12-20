const CACHE='control-educativo-comunitario-v3-2';
const APP_FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./assets/caratula-control-educativo.png','./assets/logo-educacion.png','./assets/logo-conafe.png','./assets/logo-encabezado.png','./assets/ilustracion-mujer.png','./assets/pie-mujer-indigena.png','./assets/lista-asistencia-original.png','./documents/catalog.json'];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(APP_FILES);
    const thumbs = await fetch('./documents/catalog.json').then(r=>r.json()).then(items=>items.map(x=>x.thumb).filter(Boolean));
    await cache.addAll(thumbs.map(x=>'./'+x));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>(key.startsWith('control-docente-')||key.startsWith('control-educativo-comunitario-'))&&key!==CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET') return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin) return;
  event.respondWith((async()=>{
    const cached=await caches.match(event.request);
    if(cached) return cached;
    try {
      const response=await fetch(event.request);
      if(response&&response.ok&&event.request.url.startsWith(self.location.origin)){
        const cache=await caches.open(CACHE);
        cache.put(event.request,response.clone()).catch(()=>{});
      }
      return response;
    } catch(error) {
      if(event.request.mode==='navigate') return (await caches.match('./index.html'))||Response.error();
      return Response.error();
    }
  })());
});
