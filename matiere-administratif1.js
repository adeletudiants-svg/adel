/**
 * Données complètes de révision — Droit Administratif (Semestre 1)
 * Périmètre : DROIT ADMINISTRATIF (1 SEMESTRE).pdf
 * Version 2 : 21 fiches d'arrêts, 5 paires comparatives, méthode & 2 cas pratiques corrigés,
 * carte mentale, 60 questions de quiz et 60 flashcards.
 */

const fichesArretsS1 = [
  {
    "id": "blanco-1873",
    "categorie": "Fondements & hiérarchie des normes",
    "juridiction": "TC",
    "date": "8 février 1873",
    "nom": "Blanco",
    "faitsProbleme": "Une fillette est blessée par un wagonnet de la manufacture des tabacs de Bordeaux (exploité par l'État). Quelle est la juridiction compétente et quel droit s'applique à la responsabilité de l'État ?",
    "solution": "Compétence de la juridiction administrative. La responsabilité de l'État n'est « ni générale ni absolue » ; elle a ses règles spéciales qui varient suivant les besoins du service et la nécessité de concilier les droits de l'État avec les droits privés.",
    "portee": "Acte de naissance du droit administratif autonome et du lien entre compétence et fond. À nuancer au Sénégal par la compétence de principe du juge judiciaire (TGI) en matière de plein contentieux sous réserve du COA et de la matière administrative."
  },
  {
    "id": "cadot-1889",
    "categorie": "Fondements & hiérarchie des normes",
    "juridiction": "CE",
    "date": "13 décembre 1889",
    "nom": "Cadot",
    "faitsProbleme": "La ville de Marseille supprime l'emploi d'ingénieur-directeur de M. Cadot ; le ministre se déclare incompétent. Qui est le juge administratif de droit commun ?",
    "solution": "Le Conseil d'État se reconnaît directement compétent pour connaître de tout recours en annulation contre une décision administrative.",
    "portee": "Abandon définitif de la théorie du « ministre-juge ». Le juge administratif devient un juge indépendant de droit commun en premier ressort (en France)."
  },
  {
    "id": "nicolo-1989",
    "categorie": "Fondements & hiérarchie des normes",
    "juridiction": "CE",
    "date": "20 octobre 1989",
    "nom": "Nicolo",
    "faitsProbleme": "Contestation d'une loi électorale française postérieure au traité de Rome. Le juge administratif peut-il écarter une loi postérieure contraire à un traité ?",
    "solution": "Oui. En vertu de l'article 55 de la Constitution, le traité international prévaut sur la loi, même postérieure.",
    "portee": "Consécration du contrôle de conventionalité par le juge administratif (abandon de la théorie de la « loi-écran » pour les traités)."
  },
  {
    "id": "sarran-1998",
    "categorie": "Fondements & hiérarchie des normes",
    "juridiction": "CE, Ass.",
    "date": "30 octobre 1998",
    "nom": "Sarran",
    "faitsProbleme": "Décret pris pour l'organisation d'un scrutin en Nouvelle-Calédonie conformément à une norme constitutionnelle, mais contesté au regard d'un traité.",
    "solution": "La suprématie conférée aux engagements internationaux ne s'applique pas, dans l'ordre interne, aux dispositions de nature constitutionnelle.",
    "portee": "Confirmation de la primauté de la Constitution au sommet de la hiérarchie des normes internes."
  },
  {
    "id": "sgic-1959",
    "categorie": "Fondements & hiérarchie des normes",
    "juridiction": "CE",
    "date": "26 juin 1959",
    "nom": "Syndicat général des ingénieurs-conseils",
    "faitsProbleme": "Un décret colonial pris sur pouvoir réglementaire autonome est contesté pour violation d'un principe général du droit (PGD).",
    "solution": "Les PGD s'imposent à toute autorité réglementaire, y compris au titulaire du pouvoir réglementaire autonome.",
    "portee": "Positionnement infra-législatif et supra-décrétal des PGD (Chapus)."
  },
  {
    "id": "heyries-1918",
    "categorie": "Légalité de crise & pouvoir réglementaire",
    "juridiction": "CE",
    "date": "28 juin 1918",
    "nom": "Heyriès",
    "faitsProbleme": "Pendant la Première Guerre mondiale, un décret suspend la garantie de communication du dossier aux fonctionnaires prévue par une loi.",
    "solution": "Le juge valide la mesure : les circonstances exceptionnelles autorisent le gouvernement à s'écarter temporairement de la légalité ordinaire pour assurer la continuité des services publics.",
    "portee": "Théorie des circonstances exceptionnelles (soumise au contrôle strict du juge)."
  },
  {
    "id": "labonne-1919",
    "categorie": "Légalité de crise & pouvoir réglementaire",
    "juridiction": "CE",
    "date": "8 août 1919",
    "nom": "Labonne",
    "faitsProbleme": "Le président de la République institue un certificat de capacité pour conduire sans habilitation législative expresse.",
    "solution": "Il appartient au chef de l'État, en dehors de toute délégation législative, de déterminer les mesures de police générale applicables à l'ensemble du territoire.",
    "portee": "Consécration d'un pouvoir propre de police générale au sommet de l'exécutif."
  },
  {
    "id": "jamart-1936",
    "categorie": "Légalité de crise & pouvoir réglementaire",
    "juridiction": "CE",
    "date": "7 février 1936",
    "nom": "Jamart",
    "faitsProbleme": "Un ministre interdit l'accès d'un service public à un particulier dont le comportement perturbe le fonctionnement.",
    "solution": "Même sans texte, tout chef de service (notamment un ministre) a un pouvoir réglementaire pour prendre les mesures nécessaires au bon fonctionnement de l'administration placée sous son autorité.",
    "portee": "Fondement du pouvoir réglementaire interne des chefs de service."
  },
  {
    "id": "duvigneres-2002",
    "categorie": "Légalité de crise & pouvoir réglementaire",
    "juridiction": "CE",
    "date": "18 décembre 2002",
    "nom": "Duvignères",
    "faitsProbleme": "Une circulaire administrative réitère une règle illégale. Est-elle susceptible de recours pour excès de pouvoir (REP) ?",
    "solution": "L'interprétation impérative à caractère général donnée par une circulaire fait grief et est recevable au REP (abandon de l'ancienne distinction interprétative / réglementaire de Notre-Dame du Kreisker).",
    "portee": "Ouverture large du contrôle de légalité sur les actes de droit souple impératifs."
  },
  {
    "id": "bac-deloka-1921",
    "categorie": "Service public & police administrative",
    "juridiction": "TC",
    "date": "22 janvier 1921",
    "nom": "Société commerciale de l'Ouest africain (Bac d'Eloka)",
    "faitsProbleme": "Un bac exploité par la colonie de Côte d'Ivoire coule, endommageant un véhicule. Quel juge est compétent ?",
    "solution": "La colonie exploite ce service de transport dans les mêmes conditions qu'un industriel ordinaire ; le litige relève du juge judiciaire.",
    "portee": "Création de la catégorie des SPIC (Services Publics Industriels et Commerciaux), soumis par principe au droit privé et au juge judiciaire."
  },
  {
    "id": "narcy-1963",
    "categorie": "Service public & police administrative",
    "juridiction": "CE",
    "date": "28 juin 1963",
    "nom": "Narcy",
    "faitsProbleme": "Un centre technique industriel (personne privée) impose des cotisations. Gère-t-il un service public ?",
    "solution": "Oui, en réunissant trois indices : mission d'intérêt général, contrôle de l'administration et prérogatives de puissance publique (PPP).",
    "portee": "Consécration de la méthode du faisceau d'indices pour identifier le service public géré par une personne privée."
  },
  {
    "id": "benjamin-1933",
    "categorie": "Service public & police administrative",
    "juridiction": "CE",
    "date": "19 mai 1933",
    "nom": "Benjamin",
    "faitsProbleme": "Un maire interdit une conférence littéraire par crainte de troubles à l'ordre public.",
    "solution": "Annulation de l'interdiction : la liberté est la règle, la restriction de police l'exception. Le maire aurait dû prendre des mesures moins radicales (ex. service d'ordre) pour maintenir l'ordre.",
    "portee": "Contrôle strict de proportionnalité des mesures de police (adéquation, nécessité, proportionnalité)."
  },
  {
    "id": "morsang-sur-orge-1995",
    "categorie": "Service public & police administrative",
    "juridiction": "CE, Ass.",
    "date": "27 octobre 1995",
    "nom": "Commune de Morsang-sur-Orge",
    "faitsProbleme": "Interdiction par le maire d'un spectacle de « lancer de nain » malgré le consentement du participant et l'absence de trouble matériel.",
    "solution": "Légalité de l'interdiction : le respect de la dignité de la personne humaine est une composante immatérielle de l'ordre public.",
    "portee": "Élargissement de la notion d'ordre public au-delà de la trilogie classique (tranquillité, sécurité, salubrité)."
  },
  {
    "id": "ternon-2001",
    "categorie": "Actes administratifs unilatéraux & contrats",
    "juridiction": "CE, Ass.",
    "date": "26 octobre 2001",
    "nom": "Ternon",
    "faitsProbleme": "Retrait d'une décision individuelle de titularisation illégale plus de 4 mois après son édiction.",
    "solution": "L'administration ne peut retirer une décision individuelle explicite créatrice de droits illégale que dans un délai de 4 mois suivant la prise de décision (sauf fraude ou demande du bénéficiaire).",
    "portee": "Abandon du système Dame Cachet (qui liait le délai de retrait à celui du recours contentieux) au profit de la sécurité juridique."
  },
  {
    "id": "gaz-de-bordeaux-1916",
    "categorie": "Actes administratifs unilatéraux & contrats",
    "juridiction": "CE",
    "date": "30 mars 1916",
    "nom": "Gaz de Bordeaux",
    "faitsProbleme": "Hausse exceptionnelle et imprévisible du prix du charbon pendant la guerre bouleversant l'économie d'un contrat de concession.",
    "solution": "Le cocontractant doit continuer à exécuter le service public mais a droit à une indemnité d'imprévision pour couvrir la charge extracontractuelle.",
    "portee": "Théorie de l'imprévision (aléa économique imprévisible et temporaire), garantissant la continuité du service public."
  },
  {
    "id": "tarn-et-garonne-2014",
    "categorie": "Actes administratifs unilatéraux & contrats",
    "juridiction": "CE, Ass.",
    "date": "4 avril 2014",
    "nom": "Département du Tarn-et-Garonne",
    "faitsProbleme": "Un tiers au contrat administratif veut en contester la validité devant le juge.",
    "solution": "Tout tiers justifiant d'un intérêt lésé de façon directe et certaine peut former un recours de pleine juridiction contre le contrat (remplace la théorie des actes détachables Martin pour la majorité des tiers).",
    "portee": "Unification et rationalisation du contentieux contractuel des tiers."
  },
  {
    "id": "ville-nouvelle-est-1971",
    "categorie": "Contentieux & responsabilité publique",
    "juridiction": "CE, Ass.",
    "date": "28 mai 1971",
    "nom": "Ville Nouvelle Est",
    "faitsProbleme": "Déclaration d'utilité publique (DUP) pour la création d'une ville nouvelle entraînant des expropriations massives.",
    "solution": "Une opération n'est légalement d'utilité publique que si les atteintes à la propriété privée, le coût financier et les inconvénients sociaux/environnementaux ne sont pas excessifs eu égard à l'intérêt qu'elle présente.",
    "portee": "Création du contrôle du bilan coûts-avantages."
  },
  {
    "id": "association-ac-2004",
    "categorie": "Contentieux & responsabilité publique",
    "juridiction": "CE, Ass.",
    "date": "11 mai 2004",
    "nom": "Association AC !",
    "faitsProbleme": "Annulation rétroactive d'agréments d'assurance chômage menaçant la continuité du versement des allocations.",
    "solution": "Si l'annulation rétroactive est de nature à emporter des conséquences manifestement excessives, le juge peut moduler dans le temps les effets de son annulation (effet différé ou uniquement pour l'avenir).",
    "portee": "Tempérament majeur au principe de rétroactivité posé par Rodière."
  },
  {
    "id": "anguet-1911",
    "categorie": "Contentieux & responsabilité publique",
    "juridiction": "CE",
    "date": "3 février 1911",
    "nom": "Anguet",
    "faitsProbleme": "Cumul de fautes (faute de service + faute personnelle) ayant causé un dommage à un usager.",
    "solution": "En cas de cumul de fautes, la victime peut demander réparation intégrale de son préjudice à l'administration.",
    "portee": "Protection de la victime face à une éventuelle insolvabilité de l'agent."
  },
  {
    "id": "laruelle-1951",
    "categorie": "Contentieux & responsabilité publique",
    "juridiction": "CE, Ass.",
    "date": "28 juillet 1951",
    "nom": "Laruelle",
    "faitsProbleme": "L'administration a indemnisé la victime à raison d'une faute personnelle de son agent.",
    "solution": "L'administration dispose d'une action récursoire contre cet agent pour récupérer tout ou partie de la somme versée.",
    "portee": "Protection des finances publiques et responsabilisation de l'agent."
  },
  {
    "id": "couiteas-1923",
    "categorie": "Contentieux & responsabilité publique",
    "juridiction": "CE",
    "date": "30 novembre 1923",
    "nom": "Couitéas",
    "faitsProbleme": "L'État refuse de prêter main-forte pour exécuter un jugement d'expulsion en Tunisie afin d'éviter des troubles graves.",
    "solution": "Le refus est légal (intérêt général), mais s'il impose une charge spéciale et anormale à l'administré, l'État doit l'indemniser sans faute.",
    "portee": "Responsabilité sans faute pour rupture de l'égalité devant les charges publiques."
  }
];

const pairesComparatives = [
  {
    "paire": "Blanco (1873) / Bac d'Eloka (1921)",
    "pointCommun": "Définissent le champ d'application du droit administratif.",
    "difference": "Blanco consacre la compétence administrative pour les SPA ; Bac d'Eloka extrait les SPIC vers le droit privé/juge judiciaire."
  },
  {
    "paire": "Cadot (1889) / Labonne (1919)",
    "pointCommun": "Renforcent les prérogatives institutionnelles au sommet.",
    "difference": "Cadot émancipe le juge administratif (fin du ministre-juge) ; Labonne émancipe le chef de l'État en matière de police générale sans loi préalable."
  },
  {
    "paire": "Dame Cachet (1922) / Ternon (2001)",
    "pointCommun": "Encadrent le retrait des actes individuels illégaux créateurs de droits.",
    "difference": "Dame Cachet alignait le délai de retrait sur le délai de recours (2 mois) ; Ternon fixe un délai autonome strict de 4 mois à compter de la signature."
  },
  {
    "paire": "Tropic Travaux (2007) / Tarn-et-Garonne (2014)",
    "pointCommun": "Ouvrent le recours en plein contentieux contre le contrat lui-même.",
    "difference": "Tropic réservait ce recours aux concurrents évincés ; Tarn-et-Garonne l'élargit à tous les tiers lésés de manière directe et certaine."
  },
  {
    "paire": "Anguet (1911) / Laruelle (1951)",
    "pointCommun": "Organisent la réparation en présence d'une faute personnelle de l'agent.",
    "difference": "Anguet protège la victime (cumul de fautes, paiement par l'État) ; Laruelle protège les finances publiques (action récursoire de l'État contre l'agent)."
  }
];

const methodeCasPratique = [
  "Qualification des faits : résumer les faits en termes juridiques (ne jamais recopier l'énoncé).",
  "Problème de droit : formuler la question juridique précise et abstraite.",
  "Majeure (règle de droit applicable) : citer les textes et la jurisprudence pertinente [Juridiction, date, Nom].",
  "Mineure (application aux faits) : confronter chaque élément de l'énoncé aux conditions de la règle.",
  "Conclusion : répondre clairement à la question posée (recevabilité, légalité, compétence, indemnisation)."
];

const casPratiquesCorriges = [
  {
    "id": "cp-1",
    "titre": "Police administrative & légalité (REP)",
    "enonce": "Le préfet de Dakar prend un arrêté interdisant « toute réunion ou conférence sur le territoire du département pendant trois mois » afin d'éviter d'éventuels débordements lors d'un match de football international. Une association culturelle souhaite attaquer cet arrêté. Que lui conseillez-vous ?",
    "qualification": "Un arrêté préfectoral est un acte administratif unilatéral (AAU) réglementaire faisant grief, pris dans le cadre de la police administrative générale (prévention des troubles à l'ordre public).",
    "probleme": "Une autorité de police administrative peut-elle prononcer une interdiction générale et absolue de réunion pour prévenir un risque éventuel de trouble ?",
    "majeure": "En matière de police administrative, la liberté est la règle et la restriction l'exception (CE, 19 mai 1933, Benjamin). Les mesures de police doivent être adaptées, nécessaires et proportionnées. Les interdictions générales et absolues sont illégales (CE, 22 juin 1951, Daudignac).",
    "mineure": "L'arrêté couvre tout le département pendant trois mois pour un événement ponctuel (un match). Il est disproportionné dans le temps et dans l'espace et constitue une interdiction générale et absolue.",
    "conclusion": "L'association a intérêt à agir et peut former un recours pour excès de pouvoir (REP) devant la Cour suprême du Sénégal dans le délai de 2 mois pour obtenir l'annulation de l'arrêté."
  },
  {
    "id": "cp-2",
    "titre": "Responsabilité administrative (Faute de service / Faute personnelle)",
    "enonce": "Un agent de police municipal, en dehors de ses heures de service et en civil, mais en utilisant son arme de service qu'il a emportée chez lui, blesse accidentellement un voisin. La victime souhaite obtenir réparation. Vers qui peut-elle se tourner ?",
    "qualification": "Dommage causé à un tiers par un agent public hors service, avec un moyen fourni par le service (arme de service).",
    "probleme": "La victime peut-elle engager la responsabilité de l'administration lorsqu'une faute personnelle est commise hors du service mais avec un moyen du service ?",
    "majeure": "Une faute commise hors du service est en principe une faute personnelle. Toutefois, lorsqu'elle n'est pas dépourvue de tout lien avec le service (moyen dangereux fourni par le service : CE, 26 octobre 1973, Sadoudi ; CE, 23 juin 1954, Dame veuve Litzler), la victime bénéficie d'un cumul de responsabilités. L'administration dispose ensuite d'une action récursoire contre l'agent (CE, Ass., 28 juillet 1951, Laruelle).",
    "mineure": "Bien que l'agent soit hors service et en civil, le dommage est causé par l'arme de service qui présente un danger particulier. La faute n'est pas dépourvue de tout lien avec le service.",
    "conclusion": "La victime peut demander réparation intégrale soit à l'agent (juge judiciaire), soit à l'administration (plus solvable, devant le juge compétent en plein contentieux au Sénégal / TGI), cette dernière pouvant exercer une action récursoire contre l'agent."
  }
];

const carteMentale = {
  "titre": "DROIT ADMINISTRATIF (S1)",
  "branches": [
    {
      "axe": "1. FONDEMENTS & LÉGALITÉ",
      "noeuds": [
        "Sources écrites : Constitution (Sarran) > Traités (Nicolo) > Loi > Règlements",
        "Sources non écrites : PGD (Aramu, SGIC) + Jurisprudence",
        "Limites : Circonstances exceptionnelles (Heyriès) + Actes de gouvernement (Prince Napoléon)"
      ]
    },
    {
      "axe": "2. ORGANISATION & MOYENS",
      "noeuds": [
        "Pouvoir réglementaire : Général (Labonne) + Chef de service (Jamart)",
        "Service public : SPA (Blanco) vs SPIC (Bac d'Eloka) | Faisceau d'indices (Narcy)",
        "Police administrative : Préventive (PA) vs Répressive (PJ) | Proportionnalité (Benjamin)"
      ]
    },
    {
      "axe": "3. ACTES DE L'ADMINISTRATION",
      "noeuds": [
        "AAU : Décisoire/faisant grief (Duvignères) | Retrait 4 mois (Ternon) | Privilège du préalable",
        "Contrats : Critères (Bertin, Grimouard) | Imprévision (Gaz de Bordeaux) | Tiers (Tarn-et-Garonne)"
      ]
    },
    {
      "axe": "4. CONTENTIEUX ADMINISTRATIF",
      "noeuds": [
        "REP : Annulation, contrôle EMA (Lagrange) + Bilan (Ville Nouvelle Est) + Modulation (AC !)",
        "Plein contentieux : Indemnisation, contrats (compétence TGI au Sénégal / matière administrative)"
      ]
    },
    {
      "axe": "5. RESPONSABILITÉ PUBLIQUE",
      "noeuds": [
        "Pour faute : Faute de service / Faute personnelle / Cumul (Anguet, Sadoudi) / Action récursoire (Laruelle)",
        "Sans faute : Risque (Regnault-Desroziers) + Égalité devant les charges publiques (Couitéas)"
      ]
    }
  ]
};

const quizS1 = [
  {
    "id": 1,
    "categorie": "Fondements & sources",
    "question": "Quel arrêt met fin à la théorie du « ministre-juge » ?",
    "options": [
      "A) Blanco",
      "B) Cadot",
      "C) Jamart",
      "D) Labonne"
    ],
    "reponse": "B",
    "explication": "CE, 13 décembre 1889, Cadot : le Conseil d'État devient juge de droit commun en premier ressort en France."
  },
  {
    "id": 2,
    "categorie": "Fondements & sources",
    "question": "Quelle est la valeur juridique des Principes Généraux du Droit (PGD) selon la théorie de Chapus ?",
    "options": [
      "A) Supra-constitutionnelle",
      "B) Supra-législative",
      "C) Infra-législative et supra-décrétale",
      "D) Infra-décrétale"
    ],
    "reponse": "C",
    "explication": "Les PGD s'imposent au pouvoir réglementaire (y compris autonome : CE, 1959, SGIC) mais le législateur peut y déroger."
  },
  {
    "id": 3,
    "categorie": "Fondements & sources",
    "question": "Dans quel arrêt le juge consacre-t-il le contrôle de conventionalité des lois postérieures au traité ?",
    "options": [
      "A) Sarran",
      "B) Nicolo",
      "C) Arcelor",
      "D) Dame Kirkwood"
    ],
    "reponse": "B",
    "explication": "CE, 20 octobre 1989, Nicolo : le traité prévaut sur la loi même postérieure (art. 55 de la Constitution)."
  },
  {
    "id": 4,
    "categorie": "Fondements & sources",
    "question": "Quel arrêt pose la primauté de la Constitution sur les engagements internationaux dans l'ordre interne ?",
    "options": [
      "A) Nicolo",
      "B) Sarran",
      "C) Perreux",
      "D) KPMG"
    ],
    "reponse": "B",
    "explication": "CE, Ass., 30 octobre 1998, Sarran : la suprématie des traités ne s'applique pas aux dispositions de nature constitutionnelle."
  },
  {
    "id": 5,
    "categorie": "Fondements & sources",
    "question": "Quel arrêt consacre expressément les Principes Généraux du Droit (PGD) applicables même sans texte ?",
    "options": [
      "A) Aramu (1945)",
      "B) Blanco (1873)",
      "C) Heyriès (1918)",
      "D) Marion (1948)"
    ],
    "reponse": "A",
    "explication": "CE, 26 octobre 1945, Aramu : consécration expresse des PGD (droits de la défense)."
  },
  {
    "id": 6,
    "categorie": "Fondements & sources",
    "question": "Quel arrêt sénégalais confirme la supériorité des traités régulièrement ratifiés et publiés sur la loi ?",
    "options": [
      "A) CS Sénégal, Séga Seck Fall (1975)",
      "B) CE Sénégal, CICR (1993)",
      "C) CS Sénégal, Bouré Diouf (2014)",
      "D) TPI Dakar, Abdourahmane Ndoye (1970)"
    ],
    "reponse": "A",
    "explication": "CS Sénégal, 29 janvier 1975, Séga Seck Fall : un traité non publié ne peut prévaloir sur la loi."
  },
  {
    "id": 7,
    "categorie": "Fondements & sources",
    "question": "Que consacre CE, 24 mars 2006, KPMG ?",
    "options": [
      "A) La théorie de l'imprévision",
      "B) Le principe de sécurité juridique et l'obligation de mesures transitoires",
      "C) La théorie du fonctionnaire de fait",
      "D) Le contrôle du bilan"
    ],
    "reponse": "B",
    "explication": "CE, Ass., 24 mars 2006, KPMG : l'administration doit édicter des mesures transitoires lorsque l'application immédiate d'une réglementation nouvelle entraîne une atteinte excessive."
  },
  {
    "id": 8,
    "categorie": "Fondements & sources",
    "question": "Que décide l'arrêt TC, 8 février 1873, Blanco ?",
    "options": [
      "A) La responsabilité de l'État est soumise au Code civil",
      "B) La responsabilité de l'État n'est ni générale ni absolue et a ses règles spéciales",
      "C) Les SPIC relèvent du juge administratif",
      "D) Les circulaires sont susceptibles de REP"
    ],
    "reponse": "B",
    "explication": "Blanco fonde l'autonomie du droit administratif et le lien entre compétence et fond."
  },
  {
    "id": 9,
    "categorie": "Fondements & sources",
    "question": "Quel arrêt reconnaît l'effet direct de certaines directives européennes précises et inconditionnelles ?",
    "options": [
      "A) CE, Ass., Perreux (2009)",
      "B) CE, Ass., Sarran (1998)",
      "C) CE, EKY (1960)",
      "D) CE, Dehaene (1950)"
    ],
    "reponse": "A",
    "explication": "CE, Ass., 30 octobre 2009, Perreux : revirement de jurisprudence permettant d'invoquer une directive non transposée à l'appui d'un recours contre un acte individuel."
  },
  {
    "id": 10,
    "categorie": "Fondements & sources",
    "question": "Quelle est la valeur juridique du Préambule de la Constitution selon CE, 12 février 1960, Société EKY ?",
    "options": [
      "A) Pure valeur politique",
      "B) Valeur constitutionnelle positive",
      "C) Valeur réglementaire",
      "D) Valeur coutumière"
    ],
    "reponse": "B",
    "explication": "Le Préambule (et les textes auxquels il renvoie) fait partie du bloc de constitutionnalité."
  },
  {
    "id": 11,
    "categorie": "Fondements & sources",
    "question": "Quel arrêt sénégalais illustre l'office normatif du juge et les PGD en matière d'égalité ?",
    "options": [
      "A) CS Sénégal, Samba Ndoukoumane Gueye (1966)",
      "B) TPI Dakar, Cheikhou Dieng (1977)",
      "C) CA Dakar, Mor Diaw (1970)",
      "D) CE, Ternon (2001)"
    ],
    "reponse": "A",
    "explication": "Illustration sénégalaise des PGD (égalité, droits individuels)."
  },
  {
    "id": 12,
    "categorie": "Fondements & sources",
    "question": "Que signifie l'expression « bloc de légalité » ?",
    "options": [
      "A) Uniquement les lois votées par le Parlement",
      "B) L'ensemble des normes juridiques supérieures qui s'imposent à l'administration",
      "C) Les seuls décrets du président de la République",
      "D) Les décisions de justice civile"
    ],
    "reponse": "B",
    "explication": "Le bloc de légalité regroupe la Constitution, les traités, la loi, les PGD, la jurisprudence et les règlements supérieurs."
  },
  {
    "id": 13,
    "categorie": "Légalité & pouvoir réglementaire",
    "question": "Quel arrêt fonde la théorie des circonstances exceptionnelles ?",
    "options": [
      "A) CE, Heyriès (1918)",
      "B) CE, Benjamin (1933)",
      "C) CE, Cadot (1889)",
      "D) CE, Blanco (1873)"
    ],
    "reponse": "A",
    "explication": "CE, 28 juin 1918, Heyriès : en temps de crise, le gouvernement peut s'écarter temporairement de la légalité ordinaire."
  },
  {
    "id": 14,
    "categorie": "Légalité & pouvoir réglementaire",
    "question": "Que consacre CE, 5 mars 1948, Marion ?",
    "options": [
      "A) Les actes de gouvernement",
      "B) La théorie des fonctionnaires de fait",
      "C) Le pouvoir réglementaire du chef de service",
      "D) L'erreur manifeste d'appréciation"
    ],
    "reponse": "B",
    "explication": "En période de crise, les actes pris par des particuliers investis de fait d'une autorité publique peuvent être validés."
  },
  {
    "id": 15,
    "categorie": "Légalité & pouvoir réglementaire",
    "question": "Quel arrêt abandonne la théorie du mobile politique pour définir l'acte de gouvernement ?",
    "options": [
      "A) CE, Prince Napoléon (1875)",
      "B) CE, Duc d'Aumale (1867)",
      "C) CE, Labonne (1919)",
      "D) CE, Aramu (1945)"
    ],
    "reponse": "A",
    "explication": "CE, 19 février 1875, Prince Napoléon : le mobile politique ne suffit plus à soustraire un acte au contrôle du juge."
  },
  {
    "id": 16,
    "categorie": "Légalité & pouvoir réglementaire",
    "question": "Que détient le chef de l'État selon CE, 8 août 1919, Labonne ?",
    "options": [
      "A) Un pouvoir législatif permanent",
      "B) Un pouvoir propre de police générale sans habilitation législative expresse",
      "C) Un pouvoir de sanction pénale",
      "D) Un pouvoir de révision constitutionnelle"
    ],
    "reponse": "B",
    "explication": "Labonne reconnaît au chef de l'État un pouvoir propre de police générale applicable à tout le territoire."
  },
  {
    "id": 17,
    "categorie": "Légalité & pouvoir réglementaire",
    "question": "Quel arrêt reconnaît à tout chef de service un pouvoir réglementaire interne même sans texte ?",
    "options": [
      "A) CE, Jamart (1936)",
      "B) CE, Dehaene (1950)",
      "C) CE, Rodière (1925)",
      "D) CE, Anguet (1911)"
    ],
    "reponse": "A",
    "explication": "CE, 7 février 1936, Jamart : le ministre/chef de service peut prendre les mesures nécessaires au bon fonctionnement du service."
  },
  {
    "id": 18,
    "categorie": "Légalité & pouvoir réglementaire",
    "question": "Selon CE, 18 décembre 2002, Duvignères, quand une circulaire est-elle recevable au REP ?",
    "options": [
      "A) Jamais",
      "B) Lorsqu'elle comporte des dispositions impératives à caractère général",
      "C) Uniquement si elle est signée par le Président",
      "D) Uniquement en période de guerre"
    ],
    "reponse": "B",
    "explication": "Le caractère impératif à caractère général fait grief et ouvre le recours pour excès de pouvoir."
  },
  {
    "id": 19,
    "categorie": "Légalité & pouvoir réglementaire",
    "question": "Quel arrêt sénégalais traite des actes de gouvernement ?",
    "options": [
      "A) CS Sénégal, Modou Diagne (2013)",
      "B) CE Sénégal, Dial Diop (1994)",
      "C) TPI Dakar, Cheikhou Dieng (1977)",
      "D) CS Sénégal, Bouré Diouf (2014)"
    ],
    "reponse": "A",
    "explication": "CS Sénégal, 10 janvier 2013, Modou Diagne (et CE, 4 janvier 2001, Parti socialiste et URD)."
  },
  {
    "id": 20,
    "categorie": "Légalité & pouvoir réglementaire",
    "question": "Que confirme CE, 28 février 1919, Dames Dol et Laurent ?",
    "options": [
      "A) La nullité des contrats administratifs",
      "B) L'extension des pouvoirs de police en période de circonstances exceptionnelles",
      "C) L'abolition du pouvoir discrétionnaire",
      "D) La compétence du TGI"
    ],
    "reponse": "B",
    "explication": "En temps de guerre, des restrictions plus importantes aux libertés individuelles sont tolérées sous le contrôle du juge."
  },
  {
    "id": 21,
    "categorie": "Légalité & pouvoir réglementaire",
    "question": "Que signifie l'incompétence ratione temporis ?",
    "options": [
      "A) L'autorité agit hors de son territoire",
      "B) L'autorité agit hors de la période où elle détient le pouvoir (ex. avant investiture ou après démission)",
      "C) L'autorité agit hors de ses attributions matérielles",
      "D) L'autorité ne motive pas son acte"
    ],
    "reponse": "B",
    "explication": "Exemple : expédition des affaires courantes (CE, 4 avril 1952, Syndicat régional des quotidiens d'Algérie)."
  },
  {
    "id": 22,
    "categorie": "Légalité & pouvoir réglementaire",
    "question": "En principe, les actes de gouvernement sont :",
    "options": [
      "A) Annulables par tout tribunal",
      "B) Soustraits à tout contrôle juridictionnel (immunité juridictionnelle)",
      "C) Soumis au contrôle du juge pénal uniquement",
      "D) Assimilés à des circulaires"
    ],
    "reponse": "B",
    "explication": "Ils concernent les relations entre pouvoirs publics constitutionnels ou la conduite des relations internationales."
  },
  {
    "id": 23,
    "categorie": "Service public & police",
    "question": "Quel arrêt crée la catégorie des SPIC ?",
    "options": [
      "A) Bac d'Eloka (1921)",
      "B) Narcy (1963)",
      "C) Blanco (1873)",
      "D) Bouguen (1943)"
    ],
    "reponse": "A",
    "explication": "TC, 22 janvier 1921, Société commerciale de l'Ouest africain (Bac d'Eloka)."
  },
  {
    "id": 24,
    "categorie": "Service public & police",
    "question": "Quels sont les trois indices de l'arrêt CE, 28 juin 1963, Narcy ?",
    "options": [
      "A) Loi, décret, arrêté",
      "B) Mission d'intérêt général, contrôle de l'administration, prérogatives de puissance publique (PPP)",
      "C) Capital public, monopole, gratuité",
      "D) Personnalité publique, budget annexe, tutelle"
    ],
    "reponse": "B",
    "explication": "C'est la méthode du faisceau d'indices pour identifier un service public géré par une personne privée."
  },
  {
    "id": 25,
    "categorie": "Service public & police",
    "question": "Que garantit CE, 7 juillet 1950, Dehaene ?",
    "options": [
      "A) L'interdiction totale du droit de grève",
      "B) La conciliation entre droit de grève et continuité du service public",
      "C) La gratuité des SPIC",
      "D) L'irresponsabilité de l'État"
    ],
    "reponse": "B",
    "explication": "En l'absence de loi, le gouvernement peut réglementer le droit de grève pour éviter un usage abusif contraire à l'ordre public."
  },
  {
    "id": 26,
    "categorie": "Service public & police",
    "question": "Quel arrêt pose la règle de proportionnalité stricte en matière de police administrative ?",
    "options": [
      "A) CE, Benjamin (1933)",
      "B) CE, Cadot (1889)",
      "C) CE, Laruelle (1951)",
      "D) CE, Gaz de Bordeaux (1916)"
    ],
    "reponse": "A",
    "explication": "CE, 19 mai 1933, Benjamin : la liberté est la règle, la restriction de police l'exception."
  },
  {
    "id": 27,
    "categorie": "Service public & police",
    "question": "Quel élément immatériel l'arrêt Commune de Morsang-sur-Orge (1995) intègre-t-il à l'ordre public ?",
    "options": [
      "A) L'esthétique urbaine",
      "B) La dignité de la personne humaine",
      "C) La liberté du commerce",
      "D) La laïcité fiscale"
    ],
    "reponse": "B",
    "explication": "CE, Ass., 27 octobre 1995, Morsang-sur-Orge : le lancer de nain est interdit même avec le consentement de l'intéressé."
  },
  {
    "id": 28,
    "categorie": "Service public & police",
    "question": "Quelle est la différence essentielle entre police administrative (PA) et police judiciaire (PJ) ?",
    "options": [
      "A) La PA est exercée par des militaires, la PJ par des civils",
      "B) La PA est préventive (éviter un trouble), la PJ est répressive (constater/rechercher une infraction déterminée)",
      "C) La PA relève du juge judiciaire, la PJ du juge administratif",
      "D) Aucune différence"
    ],
    "reponse": "B",
    "explication": "Critère finaliste (TC, 7 juin 1951, Dame Noualek ; CE, 11 mai 1951, Consorts Beaud)."
  },
  {
    "id": 29,
    "categorie": "Service public & police",
    "question": "En principe, les interdictions générales et absolues prises par une autorité de police sont :",
    "options": [
      "A) Toujours légales",
      "B) Illégales (CE, Daudignac, 1951)",
      "C) Soumises au vote du Parlement",
      "D) Valables uniquement pour les étrangers"
    ],
    "reponse": "B",
    "explication": "Une autorité de police doit privilégier des mesures moins restrictives de liberté."
  },
  {
    "id": 30,
    "categorie": "Service public & police",
    "question": "Quel arrêt traite de la continuité du service public face à une grève des fonctionnaires en 1909 ?",
    "options": [
      "A) CE, Winkel (1909)",
      "B) CE, Narcy (1963)",
      "C) CE, Magnier (1961)",
      "D) CE, Vézia (1935)"
    ],
    "reponse": "A",
    "explication": "CE, 7 août 1909, Winkel : un agent gréviste s'exclut de lui-même de son service."
  },
  {
    "id": 31,
    "categorie": "Service public & police",
    "question": "Les trois « lois du service public » (lois de Rolland) sont :",
    "options": [
      "A) Gratuité, rapidité, secret",
      "B) Continuité, égalité, mutabilité (adaptation)",
      "C) Légalité, loyauté, publicité",
      "D) Souveraineté, hiérarchie, tutelle"
    ],
    "reponse": "B",
    "explication": "La continuité, l'égalité devant le service public et la mutabilité constituent le régime de base du SP."
  },
  {
    "id": 32,
    "categorie": "Service public & police",
    "question": "Quel arrêt sénégalais illustre l'habilitation d'une fédération sportive à gérer un service public ?",
    "options": [
      "A) CE Sénégal, Dial Diop c/ FSF (1994)",
      "B) CS Sénégal, Modou Diagne (2013)",
      "C) CS Sénégal, Aliou Tine (2011)",
      "D) TD Dakar, Sékou Badio (1969)"
    ],
    "reponse": "A",
    "explication": "CE Sénégal, 27 avril 1994, Dial Diop c/ Fédération sénégalaise de football."
  },
  {
    "id": 33,
    "categorie": "Service public & police",
    "question": "Quel arrêt concerne la moralité publique en matière de projection cinématographique ?",
    "options": [
      "A) CE, Société Les Films Lutétia (1959)",
      "B) CE, Action française (1935)",
      "C) CE, Frampar (1960)",
      "D) CE, Bouguen (1943)"
    ],
    "reponse": "A",
    "explication": "CE, 18 décembre 1959, Société Les Films Lutétia : circonstances locales particulières."
  },
  {
    "id": 34,
    "categorie": "Service public & police",
    "question": "Dans quel arrêt les organismes privés/ordres professionnels sont-ils reconnus comme participant à une mission de SP ?",
    "options": [
      "A) CE, Monpeurt (1942) et Bouguen (1943)",
      "B) TC, Bac d'Eloka (1921)",
      "C) CE, Couitéas (1923)",
      "D) CE, Rodière (1925)"
    ],
    "reponse": "A",
    "explication": "CE, Ass., 31 juillet 1942, Monpeurt et 2 avril 1943, Bouguen."
  },
  {
    "id": 35,
    "categorie": "AAU & contrats",
    "question": "En droit français, quel est le délai pour retirer un acte individuel explicite créateur de droits illégal (Ternon) ?",
    "options": [
      "A) 2 mois",
      "B) 4 mois",
      "C) 1 an",
      "D) Sans limite de délai"
    ],
    "reponse": "B",
    "explication": "CE, Ass., 26 octobre 2001, Ternon : 4 mois à compter de la prise de décision (sauf fraude ou demande du bénéficiaire)."
  },
  {
    "id": 36,
    "categorie": "AAU & contrats",
    "question": "Que signifie le « privilège du préalable » ?",
    "options": [
      "A) L'administration doit toujours saisir le juge avant d'agir",
      "B) Les décisions administratives sont exécutoires de plein droit et le recours n'est pas suspensif",
      "C) Le citoyen doit payer une amende avant de déposer un REP",
      "D) Le ministre ne peut jamais retirer son acte"
    ],
    "reponse": "B",
    "explication": "Confirmé au Sénégal par CS, 12 avril 2021, Thierno Momadou Kane et autres."
  },
  {
    "id": 37,
    "categorie": "AAU & contrats",
    "question": "Quel arrêt encadre strictement l'exécution forcée des actes administratifs ?",
    "options": [
      "A) TC, Société immobilière Saint-Just (1902)",
      "B) CE, Despujol (1930)",
      "C) CE, Martin (1905)",
      "D) CE, Cayzeele (1996)"
    ],
    "reponse": "A",
    "explication": "L'exécution forcée n'est possible que si la loi le prévoit, s'il y a urgence, ou en l'absence de toute autre sanction (pénale ou civile)."
  },
  {
    "id": 38,
    "categorie": "AAU & contrats",
    "question": "Quelle est la différence entre le retrait et l'abrogation d'un acte administratif ?",
    "options": [
      "A) Aucune différence",
      "B) Le retrait agit rétroactivement (ab initio) ; l'abrogation ne vaut que pour l'avenir",
      "C) L'abrogation est rétroactive ; le retrait ne vaut que pour l'avenir",
      "D) Seul le juge peut retirer un acte"
    ],
    "reponse": "B",
    "explication": "Le retrait efface l'acte depuis sa signature ; l'abrogation met fin à ses effets pour le futur."
  },
  {
    "id": 39,
    "categorie": "AAU & contrats",
    "question": "Que pose CE, 10 janvier 1930, Despujol ?",
    "options": [
      "A) L'obligation d'abroger un règlement devenu illégal par changement de circonstances",
      "B) L'interdiction de tout contrat administratif",
      "C) La rétroactivité de la loi",
      "D) La compétence du TGI"
    ],
    "reponse": "A",
    "explication": "L'administration doit abroger un règlement devenu illégal à la suite d'un changement de circonstances de droit ou de fait."
  },
  {
    "id": 40,
    "categorie": "AAU & contrats",
    "question": "La théorie de l'imprévision (CE, Gaz de Bordeaux, 1916) s'applique en cas de :",
    "options": [
      "A) Faute de l'administration",
      "B) Aléa économique imprévisible et temporaire bouleversant l'économie du contrat",
      "C) Force majeure rendant l'exécution définitivement impossible",
      "D) Retard de paiement minime"
    ],
    "reponse": "B",
    "explication": "Le cocontractant doit continuer à exécuter le service public et reçoit une indemnité d'imprévision."
  },
  {
    "id": 41,
    "categorie": "AAU & contrats",
    "question": "Quel arrêt reconnaît qu'un contrat est administratif s'il confie l'exécution même du service public ?",
    "options": [
      "A) CE, Époux Bertin (1956)",
      "B) CE, Granits porphyroïdes des Vosges (1912)",
      "C) CE, Laruelle (1951)",
      "D) CE, Benjamin (1933)"
    ],
    "reponse": "A",
    "explication": "CE, 20 avril 1956, Époux Bertin (et Consorts Grimouard)."
  },
  {
    "id": 42,
    "categorie": "AAU & contrats",
    "question": "Que décide CE, 31 juillet 1912, Société des granits porphyroïdes des Vosges ?",
    "options": [
      "A) Un contrat de fourniture conclu dans les conditions du droit commun sans clause exorbitante est un contrat privé",
      "B) Tout contrat conclu par une commune est administratif",
      "C) Les contrats sont toujours résiliables sans indemnité",
      "D) La clause exorbitante est interdite"
    ],
    "reponse": "A",
    "explication": "Le contrat était conclu selon les règles et conditions des contrats entre particuliers."
  },
  {
    "id": 43,
    "categorie": "AAU & contrats",
    "question": "Quel arrêt ouvre à tout tiers justifiant d'un intérêt lésé de façon directe et certaine un recours de pleine juridiction contre le contrat ?",
    "options": [
      "A) CE, Ass., Département du Tarn-et-Garonne (2014)",
      "B) CE, Martin (1905)",
      "C) CE, Gaz de Bordeaux (1916)",
      "D) CE, Despujol (1930)"
    ],
    "reponse": "A",
    "explication": "Tarn-et-Garonne élargit la jurisprudence Tropic Travaux Signalisation (2007) à tous les tiers."
  },
  {
    "id": 44,
    "categorie": "AAU & contrats",
    "question": "Que consacre CE, 11 mars 1910, Compagnie générale française des tramways ?",
    "options": [
      "A) Le pouvoir de modification unilatérale de l'administration dans les contrats administratifs",
      "B) L'interdiction de résilier un contrat",
      "C) Le délai de retrait de 4 mois",
      "D) La théorie du fonctionnaire de fait"
    ],
    "reponse": "A",
    "explication": "L'administration peut modifier unilatéralement le contrat dans l'intérêt du service public, sous réserve d'indemniser le cocontractant."
  },
  {
    "id": 45,
    "categorie": "AAU & contrats",
    "question": "Que décide CS Sénégal, 23 septembre 2014, Bouré Diouf et autres (690 élèves-maîtres) ?",
    "options": [
      "A) Incompétence du ministre face au jury et respect des droits de la défense",
      "B) Compétence exclusive du TGI en matière de REP",
      "C) Validité des interdictions générales et absolues",
      "D) Abandon du PGD d'égalité"
    ],
    "reponse": "A",
    "explication": "Qualification d'acte individuel collectif et garantie du respect des droits de la défense."
  },
  {
    "id": 46,
    "categorie": "AAU & contrats",
    "question": "Qu'est-ce qu'une « clause exorbitante du droit commun » ?",
    "options": [
      "A) Une clause interdite par la loi",
      "B) Une clause qui confère à l'administration des droits ou met à sa charge des obligations étrangers par leur nature à ceux susceptibles d'être consentis dans un contrat privé",
      "C) Une clause de prix élevé",
      "D) Une clause de confidentialité"
    ],
    "reponse": "B",
    "explication": "Elle constitue l'un des critères classiques du contrat administratif."
  },
  {
    "id": 47,
    "categorie": "Contentieux administratif",
    "question": "Quel arrêt permet au juge de moduler dans le temps les effets d'une annulation contentieuse ?",
    "options": [
      "A) CE, Rodière (1925)",
      "B) CE, Ass., Association AC ! (2004)",
      "C) CE, Duvignères (2002)",
      "D) CE, Cadot (1889)"
    ],
    "reponse": "B",
    "explication": "Tempérament majeur au principe de rétroactivité posé par Rodière (confirmé au Sénégal par CS, 2013, Cheikh Tidiane Sy)."
  },
  {
    "id": 48,
    "categorie": "Contentieux administratif",
    "question": "Qu'est-ce que le contrôle du « bilan coûts-avantages » (CE, Ass., 28 mai 1971, Ville Nouvelle Est) ?",
    "options": [
      "A) Un contrôle restreint à l'erreur manifeste",
      "B) Un contrôle de proportionnalité sur les déclarations d'utilité publique (DUP)",
      "C) Un contrôle financier des marchés publics",
      "D) Un contrôle de constitutionnalité"
    ],
    "reponse": "B",
    "explication": "Le juge compare les inconvénients (coût, atteinte à la propriété, impact social/environnemental) à l'intérêt de l'opération."
  },
  {
    "id": 49,
    "categorie": "Contentieux administratif",
    "question": "Quel arrêt consacre l'erreur manifeste d'appréciation (EMA) ?",
    "options": [
      "A) CE, Lagrange (1961)",
      "B) CE, Blanco (1873)",
      "C) CE, Ternon (2001)",
      "D) CE, Couitéas (1923)"
    ],
    "reponse": "A",
    "explication": "CE, 15 février 1961, Lagrange (et CE Sénégal, 27 octobre 1993, CICR)."
  },
  {
    "id": 50,
    "categorie": "Contentieux administratif",
    "question": "Que pose CE, 26 décembre 1925, Rodière ?",
    "options": [
      "A) L'effet rétroactif de l'annulation contentieuse et la remise en état",
      "B) L'irrecevabilité des recours des syndicats",
      "C) La responsabilité sans faute",
      "D) La théorie de l'imprévision"
    ],
    "reponse": "A",
    "explication": "L'acte annulé est réputé n'avoir jamais existé."
  },
  {
    "id": 51,
    "categorie": "Contentieux administratif",
    "question": "Quel arrêt permet à l'administration de demander une substitution de motifs en cours d'instance ?",
    "options": [
      "A) CE, Hallal (2004)",
      "B) CE, Jamart (1936)",
      "C) CE, Labonne (1919)",
      "D) CE, Aramu (1945)"
    ],
    "reponse": "A",
    "explication": "CE, 10 février 2004, Hallal : l'administration peut invoquer devant le juge un nouveau motif de fait ou de droit justifiant légalement la décision."
  },
  {
    "id": 52,
    "categorie": "Contentieux administratif",
    "question": "Selon CE, Ass., 21 décembre 2011, Danthony, un vice de procédure entraîne l'annulation de l'acte seulement si :",
    "options": [
      "A) Il est écrit en majuscules",
      "B) Il a été susceptible d'exercer une influence sur le sens de la décision ou a privé les intéressés d'une garantie",
      "C) L'acte a plus de 4 mois",
      "D) Le ministre ne l'a pas contresigné"
    ],
    "reponse": "B",
    "explication": "Limitation des annulations pour vices de procédure purement formels."
  },
  {
    "id": 53,
    "categorie": "Contentieux administratif",
    "question": "Au Sénégal, devant quelle juridiction est porté en principe le recours pour excès de pouvoir (REP) ?",
    "options": [
      "A) Le Tribunal de grande instance (TGI)",
      "B) La Cour suprême du Sénégal",
      "C) Le Tribunal d'instance",
      "D) La Cour de cassation française"
    ],
    "reponse": "B",
    "explication": "La Cour suprême du Sénégal (chambre administrative) connaît du REP en premier et dernier ressort."
  },
  {
    "id": 54,
    "categorie": "Responsabilité publique",
    "question": "Que décide CE, 3 février 1911, Anguet ?",
    "options": [
      "A) En cas de cumul de fautes, la victime peut demander réparation intégrale à l'administration",
      "B) L'administration est toujours irresponsable",
      "C) La victime doit poursuivre uniquement l'agent",
      "D) Le préjudice moral n'est pas réparable"
    ],
    "reponse": "A",
    "explication": "Protection de la victime face à une éventuelle insolvabilité de l'agent."
  },
  {
    "id": 55,
    "categorie": "Responsabilité publique",
    "question": "L'action récursoire (CE, Ass., 28 juillet 1951, Laruelle) permet à l'administration de :",
    "options": [
      "A) Poursuivre un administré pour outrage",
      "B) Récupérer auprès de son agent les sommes versées à raison de sa faute personnelle",
      "C) Annuler un contrat administratif",
      "D) Suspendre un fonctionnaire sans dossier"
    ],
    "reponse": "B",
    "explication": "Protection des finances publiques et responsabilisation de l'agent."
  },
  {
    "id": 56,
    "categorie": "Responsabilité publique",
    "question": "Sur quel fondement repose l'arrêt CE, 30 novembre 1923, Couitéas ?",
    "options": [
      "A) La faute lourde",
      "B) Le risque",
      "C) La rupture de l'égalité devant les charges publiques",
      "D) La faute personnelle"
    ],
    "reponse": "C",
    "explication": "Refus légal d'exécuter un jugement d'expulsion pour éviter des troubles graves, causant un préjudice spécial et anormal."
  },
  {
    "id": 57,
    "categorie": "Responsabilité publique",
    "question": "Dans quel arrêt une arme de service utilisée hors du service crée-t-elle un lien avec le service ?",
    "options": [
      "A) CE, Sadoudi (1973)",
      "B) CE, Cadot (1889)",
      "C) CE, Benjamin (1933)",
      "D) CE, Ternon (2001)"
    ],
    "reponse": "A",
    "explication": "CE, 26 octobre 1973, Sadoudi (la faute n'est pas dépourvue de tout lien avec le service)."
  },
  {
    "id": 58,
    "categorie": "Responsabilité publique",
    "question": "Quel arrêt illustre la responsabilité sans faute pour risque de choses dangereuses ?",
    "options": [
      "A) CE, Regnault-Desroziers (1919)",
      "B) CE, Nicolo (1989)",
      "C) CE, Sarran (1998)",
      "D) CE, Duvignères (2002)"
    ],
    "reponse": "A",
    "explication": "Explosion d'un dépôt de munitions voisin d'habitations."
  },
  {
    "id": 59,
    "categorie": "Responsabilité publique",
    "question": "Quelle est la caractéristique principale du préjudice indemnisable en responsabilité sans faute pour rupture de l'égalité devant les charges publiques ?",
    "options": [
      "A) Il doit être minime",
      "B) Il doit être spécial et anormal (d'une certaine gravité)",
      "C) Il doit toucher l'ensemble des citoyens",
      "D) Il doit résulter d'une faute grave"
    ],
    "reponse": "B",
    "explication": "Un préjudice général et normal doit être supporté sans indemnité."
  },
  {
    "id": 60,
    "categorie": "Responsabilité publique",
    "question": "Quelle juridiction sénégalaise retient une conception extensive des véhicules administratifs ?",
    "options": [
      "A) TPI Dakar, Cheikhou Dieng (1977) et Dame Niama Cissé (1980)",
      "B) Cour suprême, Modou Diagne (2013)",
      "C) CE Sénégal, Dial Diop (1994)",
      "D) CE, Ass., Association AC ! (2004)"
    ],
    "reponse": "A",
    "explication": "Illustration sénégalaise des régimes spéciaux de responsabilité."
  }
];

const flashcardsS1 = [
  {
    "id": 1,
    "categorie": "Fondements",
    "recto": "TC, 8 février 1873, Blanco",
    "verso": "Responsabilité de l'État « ni générale ni absolue » ; règles spéciales autonomes liées aux besoins du service. Acte de naissance du droit administratif."
  },
  {
    "id": 2,
    "categorie": "Fondements",
    "recto": "CE, 13 décembre 1889, Cadot",
    "verso": "Fin de la théorie du « ministre-juge ». Le Conseil d'État devient juge de droit commun en premier ressort (en France)."
  },
  {
    "id": 3,
    "categorie": "Fondements",
    "recto": "CE, 20 octobre 1989, Nicolo",
    "verso": "Contrôle de conventionalité : le traité international prévaut sur la loi, même postérieure (abandon de la loi-écran)."
  },
  {
    "id": 4,
    "categorie": "Fondements",
    "recto": "CE, Ass., 30 octobre 1998, Sarran",
    "verso": "Dans l'ordre interne, la Constitution prime sur les traités internationaux."
  },
  {
    "id": 5,
    "categorie": "Fondements",
    "recto": "CE, 26 juin 1959, SGIC",
    "verso": "Les PGD s'imposent même aux règlements autonomes (valeur infra-législative et supra-décrétale)."
  },
  {
    "id": 6,
    "categorie": "Fondements",
    "recto": "CE, 26 octobre 1945, Aramu",
    "verso": "Consécration expresse des Principes Généraux du Droit (PGD) applicables même sans texte."
  },
  {
    "id": 7,
    "categorie": "Fondements",
    "recto": "CE, 30 mai 1952, Dame Kirkwood",
    "verso": "Les traités régulièrement ratifiés et publiés peuvent être invoqués à l'appui d'un REP."
  },
  {
    "id": 8,
    "categorie": "Fondements",
    "recto": "CS Sénégal, 29 janvier 1975, Séga Seck Fall",
    "verso": "Supériorité des traités régulièrement ratifiés ET publiés sur la loi (un traité non publié ne prévaut pas)."
  },
  {
    "id": 9,
    "categorie": "Fondements",
    "recto": "CE, Ass., 8 février 2007, Arcelor",
    "verso": "Articulation entre la Constitution française et le droit dérivé de l'Union européenne (principe d'équivalence)."
  },
  {
    "id": 10,
    "categorie": "Fondements",
    "recto": "CE, Ass., 30 octobre 2009, Perreux",
    "verso": "Effet direct des directives européennes précises et inconditionnelles contre un acte administratif individuel."
  },
  {
    "id": 11,
    "categorie": "Fondements",
    "recto": "CE, 24 mars 2006, KPMG",
    "verso": "Principe de sécurité juridique et obligation d'édicter des mesures transitoires en cas de changement réglementaire brutal."
  },
  {
    "id": 12,
    "categorie": "Fondements",
    "recto": "CE, 12 février 1960, Société EKY",
    "verso": "Valeur juridique positive du Préambule de la Constitution (bloc de constitutionnalité)."
  },
  {
    "id": 13,
    "categorie": "Légalité & crise",
    "recto": "CE, 28 juin 1918, Heyriès",
    "verso": "Théorie des circonstances exceptionnelles (légalité de crise contrôlée par le juge pour assurer la continuité des SP)."
  },
  {
    "id": 14,
    "categorie": "Légalité & crise",
    "recto": "CE, 28 février 1919, Dames Dol et Laurent",
    "verso": "Extension des pouvoirs de police en période de guerre / circonstances exceptionnelles."
  },
  {
    "id": 15,
    "categorie": "Légalité & crise",
    "recto": "CE, 5 mars 1948, Marion",
    "verso": "Théorie des fonctionnaires de fait en période de crise."
  },
  {
    "id": 16,
    "categorie": "Légalité & crise",
    "recto": "CE, 19 février 1875, Prince Napoléon",
    "verso": "Abandon du mobile politique pour qualifier l'acte de gouvernement."
  },
  {
    "id": 17,
    "categorie": "Légalité & crise",
    "recto": "CS Sénégal, 10 janvier 2013, Modou Diagne",
    "verso": "Illustration sénégalaise des actes de gouvernement (immunité juridictionnelle)."
  },
  {
    "id": 18,
    "categorie": "Pouvoir réglementaire",
    "recto": "CE, 8 août 1919, Labonne",
    "verso": "Pouvoir propre de police générale du chef de l'État sans habilitation législative expresse."
  },
  {
    "id": 19,
    "categorie": "Pouvoir réglementaire",
    "recto": "CE, 7 février 1936, Jamart",
    "verso": "Tout chef de service détient, même sans texte, un pouvoir réglementaire pour organiser son administration."
  },
  {
    "id": 20,
    "categorie": "Pouvoir réglementaire",
    "recto": "CE, 18 décembre 2002, Duvignères",
    "verso": "Une circulaire impérative à caractère général fait grief et est recevable au REP."
  },
  {
    "id": 21,
    "categorie": "Pouvoir réglementaire",
    "recto": "CE, 4 avril 1952, Syndicat régional des quotidiens d'Algérie",
    "verso": "Notion d'expédition des affaires courantes (incompétence ratione temporis)."
  },
  {
    "id": 22,
    "categorie": "Service public",
    "recto": "TC, 22 janvier 1921, Bac d'Eloka",
    "verso": "Création de la catégorie des SPIC (soumis par principe au droit privé et au juge judiciaire)."
  },
  {
    "id": 23,
    "categorie": "Service public",
    "recto": "CE, 28 juin 1963, Narcy",
    "verso": "Faisceau d'indices du SP géré par une personne privée : intérêt général + contrôle de l'administration + PPP."
  },
  {
    "id": 24,
    "categorie": "Service public",
    "recto": "CE, 13 janvier 1961, Magnier",
    "verso": "Reconnaissance d'une mission de service public confiée à une personne privée détenant des PPP."
  },
  {
    "id": 25,
    "categorie": "Service public",
    "recto": "CE, 31 juillet 1942, Monpeurt & 2 avril 1943, Bouguen",
    "verso": "Les comités d'organisation et ordres professionnels participent à une mission de service public."
  },
  {
    "id": 26,
    "categorie": "Service public",
    "recto": "CE, 7 août 1909, Winkel",
    "verso": "Continuité du service public : l'agent gréviste se place hors de la protection statutaire."
  },
  {
    "id": 27,
    "categorie": "Service public",
    "recto": "CE, 7 juillet 1950, Dehaene",
    "verso": "Conciliation entre le droit de grève et la continuité du service public."
  },
  {
    "id": 28,
    "categorie": "Service public",
    "recto": "CE Sénégal, 27 avril 1994, Dial Diop c/ FSF",
    "verso": "Délégation/habilitation d'une fédération sportive à gérer un service public au Sénégal."
  },
  {
    "id": 29,
    "categorie": "Police administrative",
    "recto": "CE, 19 mai 1933, Benjamin",
    "verso": "Contrôle strict de proportionnalité en police administrative (la liberté est la règle, la restriction l'exception)."
  },
  {
    "id": 30,
    "categorie": "Police administrative",
    "recto": "CE, 22 juin 1951, Daudignac",
    "verso": "Illégalité des interdictions générales et absolues en matière de police administrative."
  },
  {
    "id": 31,
    "categorie": "Police administrative",
    "recto": "CE, 18 décembre 1959, Société Les Films Lutétia",
    "verso": "La moralité publique peut justifier une interdiction locale en cas de circonstances locales particulières."
  },
  {
    "id": 32,
    "categorie": "Police administrative",
    "recto": "CE, Ass., 27 octobre 1995, Morsang-sur-Orge",
    "verso": "Le respect de la dignité humaine est une composante immatérielle de l'ordre public."
  },
  {
    "id": 33,
    "categorie": "Police administrative",
    "recto": "TC, 7 juin 1951, Dame Noualek & CE, 11 mai 1951, Consorts Beaud",
    "verso": "Distinction finaliste entre police administrative (préventive) et police judiciaire (répressive)."
  },
  {
    "id": 34,
    "categorie": "AAU",
    "recto": "CE, Ass., 26 octobre 2001, Ternon",
    "verso": "Retrait d'une décision individuelle explicite créatrice de droits illégale : délai strict de 4 mois (en France)."
  },
  {
    "id": 35,
    "categorie": "AAU",
    "recto": "CE, 3 novembre 1922, Dame Cachet",
    "verso": "Ancien régime du retrait (aligné sur le délai de recours contentieux de 2 mois), abandonné par Ternon."
  },
  {
    "id": 36,
    "categorie": "AAU",
    "recto": "CE, 10 janvier 1930, Despujol",
    "verso": "Obligation d'abroger un règlement devenu illégal par suite d'un changement de circonstances."
  },
  {
    "id": 37,
    "categorie": "AAU",
    "recto": "TC, 2 décembre 1902, Société immobilière Saint-Just",
    "verso": "Encadrement strict de l'exécution forcée des actes administratifs (texte exprès, urgence ou absence d'autre sanction)."
  },
  {
    "id": 38,
    "categorie": "AAU",
    "recto": "CS Sénégal, 12 avril 2021, Thierno Momadou Kane",
    "verso": "Privilège du préalable et caractère non suspensif du REP au Sénégal."
  },
  {
    "id": 39,
    "categorie": "AAU",
    "recto": "CS Sénégal, 23 septembre 2014, Bouré Diouf (690 élèves-maîtres)",
    "verso": "Acte individuel collectif, incompétence du ministre face au jury et respect des droits de la défense."
  },
  {
    "id": 40,
    "categorie": "Contrats",
    "recto": "CE, 31 juillet 1912, Granits porphyroïdes des Vosges",
    "verso": "Contrat de fourniture sans clause exorbitante = contrat de droit privé."
  },
  {
    "id": 41,
    "categorie": "Contrats",
    "recto": "CE, 20 avril 1956, Époux Bertin & Consorts Grimouard",
    "verso": "Critère du contrat administratif : participation directe ou modalité d'exécution du service public."
  },
  {
    "id": 42,
    "categorie": "Contrats",
    "recto": "CE, 11 mars 1910, Compagnie générale française des tramways",
    "verso": "Pouvoir de modification unilatérale de l'administration dans les contrats administratifs."
  },
  {
    "id": 43,
    "categorie": "Contrats",
    "recto": "CE, 30 mars 1916, Gaz de Bordeaux",
    "verso": "Théorie de l'imprévision (aléa économique imprévisible et temporaire ouvrant droit à indemnité pour continuer le SP)."
  },
  {
    "id": 44,
    "categorie": "Contrats",
    "recto": "CE, 16 juillet 2007, Tropic Travaux Signalisation",
    "verso": "Recours de pleine juridiction ouvert aux concurrents évincés contre le contrat."
  },
  {
    "id": 45,
    "categorie": "Contrats",
    "recto": "CE, Ass., 4 avril 2014, Département du Tarn-et-Garonne",
    "verso": "Élargissement du recours contre le contrat à tous les tiers lésés de façon directe et certaine."
  },
  {
    "id": 46,
    "categorie": "Contrats",
    "recto": "CE, 4 août 1905, Martin",
    "verso": "Théorie classique des actes détachables du contrat administratif."
  },
  {
    "id": 47,
    "categorie": "Contrats",
    "recto": "CE, Ass., 10 juillet 1996, Cayzeele",
    "verso": "Recevabilité du REP contre les clauses réglementaires d'un contrat administratif."
  },
  {
    "id": 48,
    "categorie": "Contentieux",
    "recto": "CE, 15 février 1961, Lagrange",
    "verso": "Consécration de l'erreur manifeste d'appréciation (EMA) dans le contrôle du pouvoir discrétionnaire."
  },
  {
    "id": 49,
    "categorie": "Contentieux",
    "recto": "CE Sénégal, 27 octobre 1993, CICR",
    "verso": "Définition et application de l'erreur manifeste d'appréciation au Sénégal."
  },
  {
    "id": 50,
    "categorie": "Contentieux",
    "recto": "CE, Ass., 28 mai 1971, Ville Nouvelle Est",
    "verso": "Contrôle du bilan coûts-avantages / proportionnalité des déclarations d'utilité publique (DUP)."
  },
  {
    "id": 51,
    "categorie": "Contentieux",
    "recto": "CE, 26 décembre 1925, Rodière",
    "verso": "Principe de rétroactivité de l'annulation contentieuse et remise en état."
  },
  {
    "id": 52,
    "categorie": "Contentieux",
    "recto": "CE, Ass., 11 mai 2004, Association AC !",
    "verso": "Modulation dans le temps des effets d'une annulation (effet différé ou pour l'avenir)."
  },
  {
    "id": 53,
    "categorie": "Contentieux",
    "recto": "CE, 10 février 2004, Hallal",
    "verso": "Substitution de motifs demandée par l'administration en cours d'instance."
  },
  {
    "id": 54,
    "categorie": "Contentieux",
    "recto": "CE, Ass., 21 décembre 2011, Danthony",
    "verso": "Un vice de procédure n'entraîne l'annulation que s'il a influencé le sens de la décision ou privé d'une garantie."
  },
  {
    "id": 55,
    "categorie": "Responsabilité",
    "recto": "CE, 3 février 1911, Anguet",
    "verso": "Cumul de fautes (faute de service + faute personnelle) : la victime peut demander réparation intégrale à l'administration."
  },
  {
    "id": 56,
    "categorie": "Responsabilité",
    "recto": "CE, Ass., 28 juillet 1951, Laruelle",
    "verso": "Action récursoire de l'administration contre son agent en cas de faute personnelle."
  },
  {
    "id": 57,
    "categorie": "Responsabilité",
    "recto": "CE, 26 octobre 1973, Sadoudi",
    "verso": "Faute personnelle non dépourvue de tout lien avec le service (arme de service hors service)."
  },
  {
    "id": 58,
    "categorie": "Responsabilité",
    "recto": "CE, 28 mars 1919, Regnault-Desroziers",
    "verso": "Responsabilité sans faute pour risque de choses dangereuses (explosion d'un dépôt de munitions)."
  },
  {
    "id": 59,
    "categorie": "Responsabilité",
    "recto": "CE, 30 novembre 1923, Couitéas",
    "verso": "Responsabilité sans faute pour rupture de l'égalité devant les charges publiques (préjudice spécial et anormal)."
  },
  {
    "id": 60,
    "categorie": "Responsabilité",
    "recto": "TPI Dakar, 12 février 1977, Cheikhou Dieng",
    "verso": "Conception extensive des véhicules administratifs dans le contentieux sénégalais."
  }
];

const memoMethodologie = {
  "commentaireArret": [
    "Accroche + Fiche (Juridiction, date, nom, faits essentiels, procédure, problème de droit en question fermée).",
    "Annonce de plan (toujours deux parties : I. Le principe / La condition / Le sens — II. Les limites / La mise en œuvre / La portée).",
    "Corps : commenter le considérant mot à mot, replacer dans le contexte jurisprudentiel (avant / après / droit sénégalais si applicable).",
    "Ouverture (courte) : évolution ultérieure ou nuance législative."
  ],
  "dissertation": [
    "Définir chaque terme du sujet dès l'intro et montrer la tension/paradoxe (ex. efficacité de l'action administrative vs protection des libertés).",
    "Citer systématiquement le trio exact : [Juridiction, année, Nom] — ne jamais citer un arrêt sans donner son apport précis.",
    "Toujours vérifier si le droit positif sénégalais (Constitution, COA, loi organique sur la Cour suprême, CPC) suit ou s'écarte de la jurisprudence française classique."
  ]
};

/*
 * ADAPTATEUR ADeL
 * Le moteur index.html attend window.MATIERE.administratif1.
 */
(function () {
  window.MATIERE = window.MATIERE || {};

  const fichesADeL = fichesArretsS1.map(function (a) {
    return {
      t: [a.juridiction, a.date, a.nom].filter(Boolean).join(" — "),
      f: {
        idee: a.faitsProbleme || "",
        blocs: [
          ["Solution", [a.solution || ""]],
          ["Portée", [a.portee || ""]]
        ],
        piege: a.portee || "",
        refs: [a.juridiction, a.date, a.nom].filter(Boolean).join(", ")
      }
    };
  });

  const cartesADeL = flashcardsS1.map(function (c) {
    return [c.categorie || "Droit administratif", c.recto || "", c.verso || "", ""];
  });

  const quizADeL = quizS1.map(function (q) {
    const options = (q.options || []).map(function (o) {
      return String(o).replace(/^[A-D]\)\s*/, "");
    });
    const lettre = String(q.reponse || "").trim().toUpperCase();
    const index = "ABCD".indexOf(lettre);
    const bonnes = index >= 0 ? options.splice(index, 1) : [];
    const ordonnees = bonnes.concat(options);
    return [q.question || "", ordonnees, q.explication || "", 1];
  });

  const cas = casPratiquesCorriges.map(function (c) {
    return {
      titre: c.titre || "Cas pratique",
      enonce: c.enonce || "",
      qualification: c.qualification || "",
      probleme: c.probleme || "",
      majeure: c.majeure || "",
      mineure: c.mineure || "",
      conclusion: c.conclusion || ""
    };
  });

  const branches = (carteMentale && carteMentale.branches || []).map(function (b) {
    const noeuds = Array.isArray(b.noeuds) ? b.noeuds : [];
    return [b.axe || "", noeuds.map(function (n, i) {
      return ["Point " + (i + 1), [n]];
    })];
  });

  window.MATIERE.administratif1 = {
    titre: "Droit administratif — Semestre 1",
    chapeau: "Cours et outils de révision en droit administratif : jurisprudence, notions, quiz, flashcards, cas pratiques et carte mentale. Les décisions françaises doivent être distinguées des sources du droit sénégalais.",
    fiches: fichesADeL,
    cartes: cartesADeL,
    quiz: quizADeL,
    cas: cas.length ? {
      titre: cas.length > 1 ? "Cas pratiques corrigés" : cas[0].titre,
      enonce: cas[0].enonce,
      question: cas[0].probleme,
      etapes: [
        ["Qualification des faits", cas[0].qualification],
        ["Règle de droit (majeure)", cas[0].majeure],
        ["Application aux faits (mineure)", cas[0].mineure],
        ["Conclusion", cas[0].conclusion]
      ]
    } : null,
    carte: branches.length ? [carteMentale.titre || "Droit administratif — Semestre 1", branches] : null
  };

  // Les données détaillées sont également conservées pour les usages futurs.
  Object.assign(window.MATIERE.administratif1, {
    comparaisons: pairesComparatives,
    methodeCasPratique: methodeCasPratique,
    methodologie: memoMethodologie,
    fichesArretsCompletes: fichesArretsS1,
    flashcardsCompletes: flashcardsS1,
    quizComplets: quizS1,
    casPratiquesComplets: casPratiquesCorriges
  });
})();
