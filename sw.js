var C='ledger-v1';
var SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
var LIBS=['cdnjs.cloudflare.com','cdn.jsdelivr.net','www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
function keep(req,res){if(res.ok||res.type==='opaque'){var copy=res.clone();caches.open(C).then(function(c){c.put(req,copy)})}return res}
self.addEventListener('fetch',function(e){
  var req=e.request,u=new URL(req.url);
  if(req.method!=='GET')return;
  if(u.origin===location.origin){
    e.respondWith(fetch(req).then(function(r){return keep(req,r)}).catch(function(){return caches.match(req,{ignoreSearch:true})}));
  }else if(LIBS.indexOf(u.hostname)>-1){
    e.respondWith(caches.match(req).then(function(hit){return hit||fetch(req).then(function(r){return keep(req,r)})}));
  }
});
