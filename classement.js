// Classement mensuel par pseudonyme (Cloudflare Pages Functions + D1, liaison "DB")
const json=(o,status=200)=>new Response(JSON.stringify(o),{status,headers:{'content-type':'application/json','cache-control':'no-store'}});
const NIV=['L1','L2','L3 / Master'];
const mois=(recul=0)=>{const d=new Date();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()-recul);return d.toISOString().slice(0,7)};
// ouvrir /api/classement dans le navigateur pour vérifier l'installation
export const onRequestGet=({env})=>json({fonction:'ok',base_DB:!!env.DB});
export async function onRequestPost({request,env}){
  try{
    if(!env.DB)return json({erreur:'Classement non activé : la base D1 n’est pas reliée sous le nom DB, ou le site n’a pas été redéployé.'},503);
    const texte=await request.text();if(texte.length>20000)return json({erreur:'Demande trop grande.'},413);
    const b=JSON.parse(texte);
    await env.DB.batch([env.DB.prepare('CREATE TABLE IF NOT EXISTS membres(id TEXT PRIMARY KEY,pseudo TEXT UNIQUE COLLATE NOCASE)'),env.DB.prepare('CREATE TABLE IF NOT EXISTS points(id TEXT,mois TEXT,niveau TEXT,q TEXT,ts INTEGER,PRIMARY KEY(id,mois,q))')]);
    const q=(s,...a)=>env.DB.prepare(s).bind(...a);
    if(b.action==='liste'){
      if(!NIV.includes(b.niveau))return json({erreur:'Niveau inconnu.'},400);
      const top=async(m,n)=>(await q('SELECT j.pseudo,COUNT(*) AS points FROM points p JOIN membres j ON j.id=p.id WHERE p.mois=? AND p.niveau=? GROUP BY j.id ORDER BY points DESC,MAX(p.ts) LIMIT ?',m,b.niveau,n).all()).results;
      return json({liste:await top(mois(),20),champion:(await top(mois(1),1))[0]||null});
    }
    if(!/^[0-9a-f-]{36}$/.test(b.id||''))return json({erreur:'Identifiant invalide.'},400);
    if(b.action==='inscrire'){
      const p=String(b.pseudo||'').trim();
      if(!/^[\p{L}\p{N} _.-]{3,20}$/u.test(p))return json({erreur:'Pseudonyme : 3 à 20 lettres ou chiffres.'},400);
      try{await q('INSERT INTO membres VALUES(?,?) ON CONFLICT(id) DO UPDATE SET pseudo=excluded.pseudo',b.id,p).run()}
      catch(e){return json({erreur:'Ce pseudonyme est déjà pris.'},409)}
      return json({ok:true});
    }
    if(b.action==='points'){
      if(!await q('SELECT 1 FROM membres WHERE id=?',b.id).first())return json({erreur:'Inscris-toi d’abord.'},404);
      const L=(Array.isArray(b.q)?b.q:[]).filter(x=>x&&NIV.includes(x.n)&&typeof x.q==='string'&&/^[a-z0-9_|]{3,60}$/i.test(x.q)).slice(0,100);
      if(L.length)await env.DB.batch(L.map(x=>q('INSERT OR IGNORE INTO points VALUES(?,?,?,?,?)',b.id,mois(),x.n,x.q,Date.now())));
      return json({ok:true});
    }
    if(b.action==='supprimer'){
      await env.DB.batch([q('DELETE FROM points WHERE id=?',b.id),q('DELETE FROM membres WHERE id=?',b.id)]);
      return json({ok:true});
    }
    return json({erreur:'Action inconnue.'},400);
  }catch(e){return json({erreur:'Le classement est indisponible.'},500)}
}
