/* Netz zuerst, sonst Speicher. So startet das Spiel ohne Internet und hängt nie auf einem alten Stand */
const N='kettenknall',D=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(N).then(c=>Promise.all(D.map(u=>fetch(u,{cache:'no-store'}).then(r=>r.ok&&c.put(new URL(u,registration.scope).href,r)).catch(()=>{})))))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/stand.json'))return;
  const seite=r.mode==='navigate',k=seite?registration.scope:u.origin+u.pathname;
  e.respondWith((async()=>{const c=await caches.open(N),alt=()=>c.match(k),netz=fetch(seite?u.href:r,{cache:'no-store'}).then(async a=>{if(a.ok&&!a.redirected)await c.put(k,a.clone());return a});
    netz.catch(()=>{});e.waitUntil(netz.then(()=>{},()=>{}));
    try{const a=await Promise.race([netz,new Promise((_,n)=>setTimeout(n,6000))]);if(a&&(a.ok||!await alt()))return a}catch{}
    return await alt()||netz})())});
