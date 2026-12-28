// Cloudflare Pages Function : /api/avis
// Bindings requis dans Cloudflare Pages > Settings > Bindings :
//   1. D1 database nommée : DB
//   2. Secret / variable texte nommée : AVIS_ADMIN_KEY (mot de passe pour modérer dans Gestion)

const CORS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: CORS });

const initTable = async (db) => {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS avis (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pseudo TEXT DEFAULT 'Anonyme',
        niveau TEXT DEFAULT '',
        note INTEGER DEFAULT 5,
        texte TEXT NOT NULL,
        type TEXT DEFAULT 'commentaire',
        cible TEXT DEFAULT '#accueil',
        titre TEXT DEFAULT 'ADeL',
        phase_test INTEGER DEFAULT 1,
        publie INTEGER DEFAULT 0,
        vu INTEGER DEFAULT 0,
        created_at INTEGER NOT NULL
      )`
    )
    .run();
  // Migration douce si la table existait déjà sans la colonne vu
  try {
    await db.prepare('ALTER TABLE avis ADD COLUMN vu INTEGER DEFAULT 0').run();
  } catch (_) {}
};

const clean = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env.DB) {
    return json(
      { erreur: 'La base D1 (binding "DB") n’est pas encore liée dans Cloudflare Pages.' },
      500
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ erreur: 'Requête invalide.' }, 400);
  }

  try {
    await initTable(env.DB);
  } catch (err) {
    return json({ erreur: 'Erreur base de données lors de l’initialisation.' }, 500);
  }

  const action = clean(body.action, 20);

  // 1. Liste publique des avis publiés (commentaires publics uniquement)
  if (action === 'liste') {
    const res = await env.DB.prepare(
      `SELECT id, pseudo, niveau, note, texte, cible, titre, phase_test, created_at
       FROM avis
       WHERE publie = 1 AND type = 'commentaire'
       ORDER BY created_at DESC
       LIMIT 30`
    ).all();
    return json({ liste: res.results || [] });
  }

  // 2. Envoi d'un nouvel avis étudiant
  //    - Public (type = 'commentaire') : affiché automatiquement (publie = 1)
  //    - Privé  (type = 'prive')       : visible uniquement dans Gestion (publie = 0)
  if (action === 'envoyer') {
    if (body.website) {
      return json({ ok: true, message: 'Merci pour ton avis !' });
    }
    const texte = clean(body.texte, 1200);
    if (texte.length < 5) {
      return json({ erreur: 'Écris au moins quelques mots (5 caractères minimum).' }, 400);
    }
    const pseudo = clean(body.pseudo, 60) || 'Anonyme';
    const niveau = clean(body.niveau, 40);
    const noteRaw = Number(body.note);
    const note = Number.isFinite(noteRaw) ? Math.min(5, Math.max(1, Math.round(noteRaw))) : 5;
    const type = body.type === 'prive' ? 'prive' : 'commentaire';
    const publie = type === 'commentaire' ? 1 : 0;
    const cible = clean(body.cible, 140) || '#accueil';
    const titre = clean(body.titre, 120) || 'ADeL';

    await env.DB.prepare(
      `INSERT INTO avis (pseudo, niveau, note, texte, type, cible, titre, phase_test, publie, vu, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, 0, ?)`
    )
      .bind(pseudo, niveau, note, texte, type, cible, titre, publie, Date.now())
      .run();

    return json({
      ok: true,
      publie: !!publie,
      message: publie
        ? 'Merci ! Ton avis public est maintenant visible sur la plateforme.'
        : 'Merci ! Ton message privé a été transmis au responsable.',
    });
  }

  // 3. Actions admin (badge non vus / attente / publier / supprimer)
  if (action === 'stats' || action === 'attente' || action === 'publier' || action === 'supprimer') {
    if (action === 'stats') {
      // Compteur non sensible pour afficher la pastille dans Gestion
      const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM avis WHERE vu = 0').first();
      return json({ non_vus: Number(row?.n || 0) });
    }

    const adminKey = String(env.AVIS_ADMIN_KEY || '');
    if (!adminKey) {
      return json(
        { erreur: 'La variable secrète AVIS_ADMIN_KEY n’est pas encore définie dans Cloudflare Pages.' },
        500
      );
    }
    if (String(body.cle || '') !== adminKey) {
      return json({ erreur: 'Mot de passe incorrect.' }, 403);
    }

    const id = Number(body.id);
    if (action === 'publier' && Number.isFinite(id) && id > 0) {
      await env.DB.prepare("UPDATE avis SET publie = 1, type = 'commentaire', vu = 1 WHERE id = ?")
        .bind(id)
        .run();
    } else if (action === 'supprimer' && Number.isFinite(id) && id > 0) {
      await env.DB.prepare('DELETE FROM avis WHERE id = ?').bind(id).run();
    } else if (action === 'attente') {
      // Dès que le responsable ouvre la liste, tous les avis sont marqués comme vus
      await env.DB.prepare('UPDATE avis SET vu = 1 WHERE vu = 0').run();
    }

    const res = await env.DB.prepare(
      `SELECT id, pseudo, niveau, note, texte, type, cible, titre, phase_test, publie, vu, created_at
       FROM avis
       ORDER BY created_at DESC
       LIMIT 100`
    ).all();
    const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM avis WHERE vu = 0').first();
    return json({ liste: res.results || [], non_vus: Number(row?.n || 0) });
  }

  return json({ erreur: 'Action inconnue.' }, 400);
}
