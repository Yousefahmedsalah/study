/* Service worker: يعمل بدون إنترنت بعد أول فتح. الصفحات والبرمجة: الشبكة أولاً ثم النسخة المخزنة. الملفات الكبيرة والمكتبات: المخزنة أولاً. */
var V="studybook-v10";
var CORE=["./","index.html","app.js","extras.js","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","data/thermal.js","data/diffeq.js","data/others.js","data/fill-de.js","data/fill-th.js","data/fill-ci.js","data/fill-mom.js","data/fill-mf.js","data/pdfs.js","data/qbank.js","data/figs-mom.js","data/figs-ci.js"];
self.addEventListener("install",function(e){ self.skipWaiting(); e.waitUntil(caches.open(V).then(function(c){ return Promise.all(CORE.map(function(u){ return c.add(u).catch(function(){}); })); })); });
self.addEventListener("activate",function(e){ e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k!==V; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); })); });
function put(req,res){ if(res&&(res.ok||res.type==="opaque")){ var cp=res.clone(); caches.open(V).then(function(c){ c.put(req,cp); }); } return res; }
self.addEventListener("fetch",function(e){ var r=e.request; if(r.method!=="GET") return; var u=new URL(r.url), same=u.origin===location.origin;
  var heavy=/\.pdf$/i.test(u.pathname)||!same; /* pdf + CDN + fonts */
  if(heavy){ e.respondWith(caches.match(r).then(function(m){ return m||fetch(r).then(function(res){ return put(r,res); }); })); return; }
  e.respondWith(fetch(r).then(function(res){ return put(r,res); }).catch(function(){ return caches.match(r).then(function(m){ return m||caches.match("index.html"); }); })); });
