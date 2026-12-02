// Offline support. Network first, so edits show up as soon as you are online; the cache is the fallback.
// If you add a new file to the site, add it to SHELL below so it also works offline on first visit.
var CACHE="mcu-codex-v1";
var SHELL=["./","index.html","browse.html","mark.html","style.css","common.js","works.js","characters.js","appearances.js","home.js","browse.js","mark.js","manifest.json","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",function(e){
 e.waitUntil(caches.open(CACHE).then(function(c){return Promise.all(SHELL.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==CACHE}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 var r=e.request;
 if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(function(res){
  if(res&&res.ok){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp)})}
  return res
 }).catch(function(){return caches.match(r).then(function(m){return m||(r.mode==="navigate"?caches.match("index.html"):Response.error())})}))});
