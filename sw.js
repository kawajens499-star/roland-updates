let I=null,W='';
addEventListener('install',()=>skipWaiting());addEventListener('activate',e=>e.waitUntil(clients.claim()));
const auf=async(c,u,nav)=>{if(nav&&await c.match('neu')&&navigator.onLine!==false)return null;const v=await c.match('v');if(!v)return null;const w=await v.text();if(!I||W!==w){I=new Map((await(await c.match('liste')).json()).map(k=>[new URL(k[0],registration.scope).href,k[1]]));W=w}
const h=I.get(nav?new URL('index.html',registration.scope).href:u.href.split(/[?#]/)[0]);return h?c.match('h/'+h):null};
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\/(stand\.json|sw\.js|d\/\w+)$/.test(u.pathname))return;const nav=e.request.mode==='navigate';
e.respondWith(caches.open('roland').then(c=>auf(c,u,nav)).catch(()=>null).then(r=>r||fetch(e.request).catch(async x=>{if(!nav)throw x;const c=await caches.open('roland');await c.delete('neu');const q=await auf(c,u,1);if(q)return q;throw x})))});
