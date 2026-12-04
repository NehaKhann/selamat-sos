const cacheName='selamat-shell-v1'
self.addEventListener('install', event => {
 event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 const shell=await fetch('/'); const html=await shell.clone().text()
 await cache.put('/',shell)
 const assets=[...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(match=>match[1])
 await cache.addAll([...new Set([...assets,'/mark.svg','/manifest.webmanifest'])])
 await self.skipWaiting()
 })())
})
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||url.origin!==self.location.origin||url.pathname.startsWith('/api/'))return
 if(event.request.mode==='navigate'){
  event.respondWith(fetch(event.request).catch(()=>caches.match('/')))
 }else if(url.pathname.startsWith('/assets/')||['/mark.svg','/manifest.webmanifest'].includes(url.pathname)){
  event.respondWith((async()=>{const cached=await caches.match(event.request); if(cached)return cached
   const response=await fetch(event.request)
   if(response.ok){const cache=await caches.open(cacheName);await cache.put(event.request,response.clone())}
   return response
  })())
 }
})
