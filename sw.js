self.addEventListener('install',e=>e.waitUntil(Promise.resolve()));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('eps-equipes-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
// Version 11
// Version 12
// Version 13
// Version 14
// Version 15
// Version 16
// Version 17