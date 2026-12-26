// Module Méthodologie pour ADeL
// À charger APRÈS contenu.js dans index.html.
// Source : Méthodologies harmonisées des exercices juridiques (Licences I, II & III),
// UADB — UFR Économie, Management et Ingénierie juridique (Département Ingénierie juridique).
// Structure de chaque fiche : { t: titre, but: objectif, pas: [[étape, détail], ...], erreur: piège à éviter }
window.MATIERE = window.MATIERE || {};
window.MATIERE.methode = [
  {
    "t": "Le cas pratique",
    "but": "Trancher un litige (consultation juridique) par un raisonnement syllogistique rigoureux fondé sur les règles de droit applicables.",
    "pas": [
      [
        "Identifier la nature du cas",
        "Distinguer le cas fermé (questions expressément posées : y répondre successivement) du cas ouvert (formule générale du type « Relevez les problèmes juridiques et résolvez-les… » ou « Qu’en pensez-vous ? » : détecter soi-même tous les problèmes pertinents)."
      ],
      [
        "Résumer les faits",
        "Compresser les faits pour ne conserver que les éléments essentiels à la résolution du litige, en écartant les détails destinés à agrémenter l’énoncé. Les faits ne se résument qu’une seule fois."
      ],
      [
        "Qualifier juridiquement les faits",
        "Rattacher les faits à une catégorie juridique précise (application de la loi dans le temps, filiation, conditions de validité du contrat, responsabilité civile, contrôle de constitutionnalité, recours pour excès de pouvoir, responsabilité administrative, etc.)."
      ],
      [
        "Formuler la question de droit",
        "Poser chaque question pertinente une à une (en cas ouvert) ou reformuler les questions de l’énoncé (en cas fermé). Ne jamais mettre de nom de personne : employer des qualités juridiques (victime, auteur, créancier, débiteur, etc.)."
      ],
      [
        "Énoncer la règle de droit applicable (majeure)",
        "Citer la règle ayant vocation à s’appliquer dans une source écrite (Constitution, loi, règlement). En l’absence de texte écrit, viser une jurisprudence, un principe général du droit ou un adage juridique (ex. : « l’accessoire suit le principal »)."
      ],
      [
        "Conduire le raisonnement (mineure)",
        "Mettre en relation la question de droit et la règle applicable, généralement à partir de la formule « En l’espèce », afin de démontrer comment la règle retenue permet de résoudre le problème."
      ],
      [
        "Donner la solution",
        "Trancher nettement la question en cohérence logique avec le raisonnement suivi. Si les faits l’imposent réellement, émettre des hypothèses et apporter une solution précise à chacune d’elles."
      ]
    ],
    "erreur": "Donner la solution avant d’exposer la règle et le raisonnement, résumer les faits à chaque question, glisser des prénoms dans le problème de droit ou multiplier des hypothèses inutiles lorsque les faits ne le nécessitent pas."
  },
  {
    "t": "La fiche d’arrêt",
    "but": "Restituer une décision de justice de façon ordonnée et fidèle, sans la commenter.",
    "pas": [
      [
        "Présenter la décision",
        "Indiquer la juridiction, la date de l’arrêt et le thème juridique auquel la décision se rattache."
      ],
      [
        "Résumer les faits",
        "Rappeler les faits de façon chronologique en ne gardant que tous les éléments pertinents (ni trop, ni trop peu) et en qualifiant les parties (vendeur, acquéreur, promettant, bénéficiaire, créancier, débiteur, victime, époux…). Introduire la qualité avant de l’utiliser : « un joueur est blessé… la victime assigne l’auteur du dommage », et non « une victime est blessée par un responsable »."
      ],
      [
        "Retracer la procédure",
        "Suivre chaque degré de juridiction : 1er degré (demandeur/demanderesse, défendeur, objet, juridiction, jugement), appel (appelant, intimé, cour d’appel, arrêt qui confirme ou infirme, motifs), cassation (demandeur et défendeur au pourvoi, arrêt qui casse ou rejette)."
      ],
      [
        "Exposer les prétentions des parties",
        "Présenter les arguments avancés pour obtenir gain de cause. En cassation, distinguer les moyens du pourvoi (chacun attaquant un chef du dispositif de l’arrêt attaqué) et leurs branches (arguments à l’appui du moyen)."
      ],
      [
        "Formuler le problème juridique",
        "Poser brièvement une question de droit (et non de fait), abstraite, complète et compréhensible hors contexte, sans aucun nom de personne ni de chose. Bannir le mélange interrogation directe/indirecte (« la question est de savoir si… peut-elle… ? »)."
      ],
      [
        "Relever la solution",
        "Recopier intégralement l’attendu de principe entre guillemets s’il existe ; à défaut, généraliser la réponse à la question de droit puis l’appliquer aux faits de l’espèce."
      ]
    ],
    "erreur": "Mélanger les faits et la procédure (l’assignation relève déjà de la procédure), conserver les noms propres ou confondre les termes procéduraux (« défenseur » pour défendeur, « demandeuse » pour demanderesse, « pourvoyeur » pour demandeur au pourvoi)."
  },
  {
    "t": "La dissertation juridique",
    "but": "Construire une démonstration logique et équilibrée sur un sujet théorique, dans un plan en deux parties.",
    "pas": [
      [
        "Comprendre et délimiter le sujet",
        "Lire attentivement l’énoncé, peser chaque terme sans chercher de piège caché et éviter de ramener le sujet à une simple question de cours. Délimiter strictement le champ pour ne pas tomber dans le hors-sujet ou l’oubli d’un aspect essentiel."
      ],
      [
        "Réfléchir et dégager l’idée directrice",
        "Rassembler ses connaissances et définir l’idée générale qui orientera tout le devoir et justifiera les divisions. Au besoin, la résumer en un paragraphe de 5 à 6 lignes au brouillon."
      ],
      [
        "Bâtir un plan binaire détaillé",
        "Élaborer un plan en deux parties (I et II), chacune introduite par un chapeau et divisée en deux sous-parties (A et B). Éviter les plans en trois parties et bannir les verbes conjugués ainsi que les pronoms relatifs dans les intitulés."
      ],
      [
        "Rédiger l’introduction en six étapes",
        "1. Amener et poser le sujet (du général au particulier, citation ou actualité juridique ; reprendre ou reformuler). 2. Définir les termes juridiques (cours, lexique ou vocabulaire juridique). 3. Délimiter le sujet (approches possibles et choix retenu). 4. Dégager la problématique. 5. Ressortir l’intérêt théorique (controverse doctrinale) et pratique (apport concret). 6. Annoncer et justifier le plan (« nous étudierons dans une première partie… et dans une seconde partie… »)."
      ],
      [
        "Rédiger directement le développement",
        "Ne pas rédiger l’intégralité du devoir au brouillon (seule l’introduction peut y être rédigée). Veiller à l’équilibre des parties, aux chapeaux annonçant A et B, à la lisibilité de l’écriture, au style sobre et correct et à la présentation matérielle. La conclusion n’est pas nécessaire."
      ]
    ],
    "erreur": "Rédiger tout le devoir au brouillon avant de recopier, ramener l’énoncé à un chapitre de cours voisin, bâtir un plan en trois parties ou utiliser des intitulés vagues (« Les avantages / Les inconvénients ») ou contenant des verbes conjugués."
  },
  {
    "t": "Le commentaire d’arrêt",
    "but": "Analyser, expliquer et apprécier une décision de justice (ou plusieurs décisions dans un commentaire combiné ou conjoint).",
    "pas": [
      [
        "Identifier la structure de la décision",
        "Repérer les trois parties de l’arrêt : le visa (textes applicables, ex. : « Vu l’art. 96 du COCC… »), les motifs (corps de la décision introduit par « considérant que » ou « attendu que ») et le dispositif (décision finale : « casse et annule », « rejette », etc.)."
      ],
      [
        "Construire l’introduction à partir de la fiche d’arrêt",
        "Enchaîner : présentation (date, juridiction, thème), résumé chronologique des faits qualifiés, procédure, prétentions (moyens et branches en cassation), problème juridique abstrait, solution de l’arrêt (attendu de principe entre guillemets si possible) et annonce formelle du plan en une ou deux phrases avec (I) et (II)."
      ],
      [
        "Construire un plan en deux parties portant des idées",
        "Retenir le schéma classique I / Analyse de la solution — II / Appréciation de la solution, ou, face à une solution nouvelle ou un revirement, I / Analyse de la solution — II / Portée de la solution. Traduire chaque axe en une idée précise et concise, sans verbe conjugué ni pronom relatif."
      ],
      [
        "Analyser puis apprécier la décision",
        "Expliquer le sens exact de la solution et ses fondements textuels, puis apprécier sa cohérence avec la loi, la jurisprudence antérieure et la doctrine, ainsi que ses conséquences juridiques et pratiques."
      ],
      [
        "Cas du commentaire combiné (ou conjoint)",
        "Lorsque le sujet porte sur deux ou plusieurs décisions, les commenter en les rapprochant autour d’une même logique et en évitant absolument de les juxtaposer."
      ]
    ],
    "erreur": "Employer des intitulés creux et descriptifs (« Le sens de l’arrêt », « L’appréciation de l’arrêt »), réciter le cours sans s’appuyer sur la décision ou juxtaposer les arrêts dans un commentaire combiné. La conclusion n’est pas nécessaire."
  },
  {
    "t": "Le commentaire d’article",
    "but": "Analyser et expliquer une disposition normative, apprécier son intérêt, ses conséquences (juridiques, factuelles, économiques, sociales) et son adaptation au contexte actuel.",
    "pas": [
      [
        "Réaliser le travail préparatoire",
        "Étudier le contexte (juridique, historique, économique, sociologique, politique), le problème ayant suscité l’adoption du texte, l’objectif poursuivi par son auteur, son apport et son impact, les réactions de la jurisprudence, de la doctrine et des professionnels, ainsi que son avenir probable (abrogation, modification, pérennité)."
      ],
      [
        "Pratiquer la glose et l’analyse grammaticale",
        "Définir un à un les termes du texte en se méfiant des écarts entre langage courant et langage juridique. Étudier la syntaxe : distinguer propositions principales et subordonnées, repérer les articles définis et indéfinis et analyser le sens des conjonctions de subordination et de coordination."
      ],
      [
        "Introduire — Étapes 1 et 2 : identifier et structurer",
        "Préciser la source (loi, décret, arrêté…), la date d’élaboration (et celles d’ajout ou de modification), l’auteur (Parlement, Président, ministre, gouverneur, préfet…), la nature (constitutionnelle, législative, réglementaire…) et la valeur juridique dans la hiérarchie des normes. Indiquer ensuite le nombre d’alinéas."
      ],
      [
        "Introduire — Étapes 3 et 4 : idée générale et implications",
        "Dégager l’idée centrale qui résume l’article. Faire ressortir le problème résolu par le texte (à ne pas confondre avec une problématique) ainsi que l’accueil réservé par la doctrine et la jurisprudence. Rappel : il n’y a pas de problématique dans un commentaire d’article."
      ],
      [
        "Introduire — Étape 5 : annoncer un plan en deux parties",
        "Construire un plan linéaire (calqué sur la structure grammaticale de l’article) ou un plan synthétique (fondé sur l’organisation des idées), toujours en deux parties. Si l’article compte plusieurs alinéas, les regrouper avec cohérence."
      ],
      [
        "Rédiger avec rigueur",
        "Développer chaque partie à partir des termes mêmes de la disposition, sans verbe conjugué ni pronom relatif dans les intitulés. La conclusion n’est pas nécessaire."
      ]
    ],
    "erreur": "Formuler une problématique (contrairement à la dissertation et au commentaire d’arrêt, le commentaire d’article dégage le problème résolu par le texte), ignorer le contexte historique ou omettre la glose et la structure grammaticale."
  },
  {
    "t": "Terminologie procédurale et anatomie d’un arrêt",
    "but": "Employer le vocabulaire exact des juridictions et des parties dans les fiches d’arrêt, commentaires d’arrêt et cas pratiques.",
    "pas": [
      [
        "Distinguer les décisions rendues",
        "Les juges du premier degré rendent des jugements. La cour d’appel et la Cour de cassation (ou Cour suprême) rendent des arrêts."
      ],
      [
        "Nommer exactement les voies de recours",
        "Une partie interjette appel (la cour d’appel confirme ou infirme le jugement). Une partie se pourvoit en cassation ou forme un pourvoi en cassation (la Cour de cassation casse l’arrêt ou rejette le pourvoi)."
      ],
      [
        "Qualifier exactement les parties",
        "En 1re instance : demandeur / demanderesse (et non « demandeuse ») et défendeur (et non « défenseur », qui désigne l’avocat). En appel : appelant et intimé. En cassation : demandeur au pourvoi (et non « pourvoyeur ») et défendeur au pourvoi."
      ],
      [
        "Rappeler le rôle de la Cour de cassation",
        "Les juges du fond statuent en fait et en droit. La Cour de cassation (ou Cour suprême) n’est pas un troisième degré de juridiction : elle ne juge en principe qu’en droit afin d’unifier son application."
      ],
      [
        "Identifier visa, motifs et dispositif",
        "Le visa cite le texte applicable (« Vu l’art. … ») ; les motifs exposent le raisonnement (« considérant que » ou « attendu que ») ; le dispositif énonce la décision finale (« casse et annule », « rejette »)."
      ]
    ],
    "erreur": "Écrire « la cour d’appel rejette le jugement », « la Cour de cassation infirme l’arrêt », « le défenseur » à la place du défendeur ou « le pourvoyeur » pour le demandeur au pourvoi."
  },
  {
    "t": "Règles transversales : plan, style et gestion du temps",
    "but": "Sécuriser la forme et l’organisation du temps dans l’ensemble des exercices juridiques (Licences I, II & III).",
    "pas": [
      [
        "Règle d’or des intitulés de plan",
        "En dissertation, en commentaire d’arrêt comme en commentaire d’article : bannir les verbes conjugués et les pronoms relatifs dans les titres. Préférer des intitulés nominaux, courts et expressifs d’idées."
      ],
      [
        "Syntaxe du problème juridique",
        "Interdire le mélange des formes interrogatives directe et indirecte (ex. incorrect : « la question est de savoir si… peut-elle… ? »). Écrire soit une indirecte pure (« il se pose à la cour la question de savoir si… »), soit une directe pure."
      ],
      [
        "Plan binaire et absence de conclusion",
        "Privilégier systématiquement le plan en deux parties équilibrées (I / A, B et II / A, B) et éviter les plans en trois parties. La conclusion n’est pas nécessaire dans les exercices juridiques."
      ],
      [
        "Gérer une épreuve de 3 heures (dissertation)",
        "Répartition indicative : ~15 min de compréhension et réflexion ; ~25 min de plan détaillé ; ~35 min pour élaborer et rédiger l’introduction ; ~90 min de rédaction directe sur la copie ; ~15 min de relecture."
      ],
      [
        "Travailler en conditions d’examen",
        "S’entraîner sans documentation (même lorsque les codes sont autorisés, les documents fournissant des idées ne le sont pas) et soigner la lisibilité, la sobriété du style et la visibilité des grandes masses sur la copie."
      ]
    ],
    "erreur": "Consacrer trop de temps au brouillon au détriment de la rédaction finale et de la relecture, ou perdre des points de forme évitables sur les intitulés conjugués et la syntaxe des questions de droit."
  }
];