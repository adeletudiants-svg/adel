// Commentaires et suggestions, publiés seulement après validation (D1 "DB", secret "ADMIN_CLE")
const json=(o,status=200)=>new Response(JSON.stringify(o),{status,headers:{'content-type':'application/json','cache-control':'no-store'}});
export async function onRequestPost({request,env}){
  try{
    if(!env.DB)return json({erreur:'Les commentaires ne sont pas encore activés.'},503);
    const brut=await request.text();if(brut.length>5000)return json({erreur:'Message trop long.'},413);
    const b=JSON.parse(brut),q=(s,...a)=>env.DB.prepare(s).bind(...a);
    await q('CREATE TABLE IF NOT EXISTS avis(id INTEGER PRIMARY KEY,cible TEXT,titre TEXT,type TEXT,pseudo TEXT,texte TEXT,publie INTEGER DEFAULT 0,ts INTEGER)').run();
    const s=(v,n)=>String(v??'').trim().slice(0,n),cible=s(b.cible,120);
    if(b.action==='liste')return json({liste:(await q("SELECT pseudo,texte,ts FROM avis WHERE cible=? AND type='commentaire' AND publie=1 ORDER BY ts DESC LIMIT 50",cible).all()).results});
    if(b.action==='envoyer'){
      const texte=s(b.texte,1000),pseudo=s(b.pseudo,20),type=b.type==='commentaire'?'commentaire':'suggestion';
      if(texte.length<3||pseudo.length<3)return json({erreur:'Écris un pseudonyme et un message.'},400);
      if((await q('SELECT COUNT(*) AS n FROM avis WHERE publie=0').first()).n>=300)return json({erreur:'Trop de messages en attente. Réessaie plus tard.'},429);
      await q('INSERT INTO avis(cible,titre,type,pseudo,texte,ts) VALUES(?,?,?,?,?,?)',cible,s(b.titre,150),type,pseudo,texte,Date.now()).run();
      return json({ok:true});
    }
    // réservé au responsable
    if(!env.ADMIN_CLE||b.cle!==env.ADMIN_CLE)return json({erreur:'Mot de passe refusé.'},401);
    if(b.action==='publier')await q("UPDATE avis SET publie=1 WHERE id=? AND type='commentaire'",+b.id).run();
    if(b.action==='supprimer')await q('DELETE FROM avis WHERE id=?',+b.id).run();
    return json({liste:(await q('SELECT * FROM avis ORDER BY publie,ts DESC LIMIT 200').all()).results});
  }catch(e){return json({erreur:'Service indisponible.'},500)}
}
