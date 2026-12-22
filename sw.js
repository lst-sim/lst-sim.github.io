// Umgezogen: alter Service Worker löscht seinen Zwischenspeicher und meldet sich ab.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("dlrg-jet-shell")).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
