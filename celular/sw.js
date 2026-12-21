/* Planos de Aula – Mutum: funciona sem internet */
const VERSAO="planos-cel-2026-12-21";
const ARQUIVOS=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-512-maskable.png"];
self.addEventListener("install",ev=>{ev.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",ev=>{ev.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",ev=>{
  const r=ev.request;
  if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  // página: tenta a internet primeiro (pega a versão nova) e usa a cópia guardada se estiver sem conexão
  if(r.mode==="navigate"){
    ev.respondWith(fetch(r).then(resp=>{const cp=resp.clone();caches.open(VERSAO).then(c=>c.put("./index.html",cp));return resp}).catch(()=>caches.match("./index.html")));
    return;
  }
  ev.respondWith(caches.match(r).then(c=>c||fetch(r).then(resp=>{if(resp.ok){const cp=resp.clone();caches.open(VERSAO).then(x=>x.put(r,cp))}return resp})));
});
