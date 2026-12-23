// Desativação exclusiva do service worker antigo de Claudinho. Não intercepta requisições.
self.addEventListener('install',e=>{e.waitUntil(self.skipWaiting());});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  try{for(const k of await caches.keys())if(k.startsWith('claudinho-dois-'))await caches.delete(k);}catch(_){}
  // O registro desta pasta é o único removido; não altera os demais PWA da origem.
  if(self.registration.scope===new URL('./',self.location.href).href)await self.registration.unregister();
})());});
