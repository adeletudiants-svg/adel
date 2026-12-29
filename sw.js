/* ADeL : lecture hors connexion */
const C='adel'; /* nom fixe : une mise à jour ne supprime plus les documents téléchargés */
const TEXTES=['audcg','auscgie','cocc','constitution','cpc','cpp','donnees','famille','penal','traite'].map(n=>'texte-'+n+'.js');
const PDF=['acte-uniforme-droit-commercial-general','acte-uniforme-societes-commerciales','code-de-la-famille','code-de-procedure-civile','code-de-procedure-penale','code-des-obligations-civiles-et-commerciales','code-penal','constitution-du-senegal','loi-sur-les-donnees-personnelles','traite-ohada'].map(n=>'pdf/'+n+'.pdf');
const bon=(req,r)=>r&&r.ok&&r.status===200&&!(/\.(js|css|txt|json|pdf)$/.test(new URL(req.url).pathname)&&/text\/html/.test(r.headers.get('content-type')||''));
const range=async url=>{try{const r=await fetch(url,{cache:'no-cache'}),c=await caches.open(C),q=new Request(new URL(url,location));if(bon(q,r))await c.put(q,r)}catch(e){}};
self.addEventListener('install',e=>e.waitUntil((async()=>{
  let html='';try{html=await(await fetch('index.html',{cache:'no-cache'})).text()}catch(x){}
  const js=[...html.matchAll(/<script src="([^":]+\.js)"/g)].map(m=>m[1]);
  await Promise.all(['./','index.html','style.css','ajouts.json',...js,...TEXTES].map(range));
  self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await caches.keys();
  const c=await caches.open(C);
  for(const k of keys.filter(k=>k.startsWith('adel-v'))){const old=await caches.open(k);
    for(const q of await old.keys())if(!await c.match(q))await c.put(q,await old.match(q));
    await caches.delete(k)}
  await self.clients.claim();
})()));
/* à chaque visite : télécharge les documents qui manquent, y compris ceux ajoutés par la page Gestion */
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
let enCours=null;
async function synchro(tout){const c=await caches.open(C),L=new Set(PDF);
  const lire=async u=>{try{const r=await fetch(u,{cache:'no-cache'});if(r.ok){const q=new Request(new URL(u,location));if(bon(q,r))await c.put(q,r.clone());return await r.text()}}catch(e){}const g=await c.match(new URL(u,location).href);return g?g.text():''};
  const html=await lire('index.html');
  const sources=[html,await lire('contenu.js'),await lire('app.js')];
  for(const t of sources)for(const m of t.matchAll(/["']([^"'<>\n]*\/[^"'<>\n]*\.pdf)["']/g))if(!/^https?:/.test(m[1]))L.add(m[1]);
  try{for(const n of JSON.parse(await lire('pdf/liste.json')))L.add('pdf/'+encodeURIComponent(n))}catch(e){}
  try{const j=JSON.parse(await lire('ajouts.json'));for(const a of j.ajouts||[]){if(a.texteDisponible)L.add('ajouts/'+a.id+'.txt');if(a.type!=='audio')for(const f of[a.pdf,a.fichierOriginal])f&&L.add(f)}}catch(e){}
  try{if(!await c.match(PDFJS))await c.put(PDFJS,await fetch(PDFJS,{mode:'no-cors'}))}catch(e){}
  if(!tout)for(const f of L)if(/\.pdf$/i.test(f))L.delete(f);
  let ok=0;for(const f of L){const u=new URL(f,location),cle=u.origin+u.pathname;if(!await c.match(cle))await range(f);if(await c.match(cle))ok++}
  return{ok,total:L.size}}
self.addEventListener('message',e=>{if(e.data==='skipWaiting'){self.skipWaiting();return}if(e.data!=='synchro'&&e.data!=='tout')return;enCours=Promise.resolve(enCours).catch(()=>{}).then(()=>synchro(e.data==='tout'));e.waitUntil(enCours.then(r=>e.ports[0]?.postMessage(r)))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);
  if(q.method!=='GET'||q.headers.has('range'))return;
  const ici=u.origin===location.origin,externe=/^(fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com)$/.test(u.hostname);
  if(!ici&&!externe||u.pathname.includes('/api/'))return;
  e.respondWith((async()=>{const c=await caches.open(C),cle=ici?new Request(u.origin+u.pathname):q;
    if(externe){const g=await c.match(cle);if(g)return g;const r=await fetch(q);if(r.ok||r.type==='opaque')c.put(cle,r.clone());return r}
    /* réseau d'abord, pour voir les mises à jour ; copie locale sinon */
    const estActu=q.mode==='navigate'||/\.(html|css|js|json|pdf)$/i.test(u.pathname)||u.pathname.endsWith('/');
    const net=fetch(estActu?new Request(q,{cache:'no-cache'}):q).then(r=>{if(bon(q,r))e.waitUntil(c.put(cle,r.clone()));return r});
    e.waitUntil(net.catch(()=>{}));
    const local=await c.match(cle);
    /* réseau lent : après 4 s, on sert la copie locale */
    if(local)return Promise.race([net.catch(()=>local),new Promise(ok=>setTimeout(()=>ok(local),4000))]);
    try{return await net}
    catch(x){return q.mode==='navigate'&&await c.match(new URL('index.html',location).href)||Response.error()}
  })())});