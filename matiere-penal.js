/**
 * KIT PÉDAGOGIQUE COMPLET - DROIT PÉNAL GÉNÉRAL (SÉNÉGAL)
 * Sources :
 * - COURS DE DROIT PENAL GENERALE-1.pdf (Loi n° 65-60 du 21 juillet 1965 portant Code pénal, Décret n° 65-557 Code des contraventions, Loi n° 65-61 CPP)
 * - La sanction pénale.pdf (Notions générales, application, suspension et extinction de la sanction pénale)
 *
 * Usage : Import ES6 ou inclusion via balise <script>
 */

export const DROIT_PENAL_META = {
  id: "droit-penal-general-sn",
  titre: "Droit pénal général & La sanction pénale",
  juridiction: "Sénégal",
  codesDeReference: [
    "Loi n° 65-60 du 21 juillet 1965 portant Code pénal (CP)",
    "Décret n° 65-557 du 21 juillet 1965 portant Code des contraventions",
    "Loi n° 65-61 du 21 juillet 1965 portant Code de procédure pénale (CPP)",
    "Constitution du Sénégal (notamment art. 9, 47, 67, 76, 77)",
    "Loi n° 2000-38 du 29 décembre 2000 & Décret n° 2001-362 du 4 mai 2001 (peines alternatives / aménagement)"
  ],
  parties: [
    "Titre I : Les grands principes du droit pénal (Légalité, Non-rétroactivité, Interprétation, Faits justificatifs)",
    "Titre II : L'infraction pénale (Classifications tripartite, par nature, mode d'exécution)",
    "Titre III : Les éléments constitutifs (Élément matériel, Tentative, Élément moral, Non-imputabilité)",
    "Titre IV : Les participants à l'infraction (Complicité, Co-action, Responsabilité du fait d'autrui)",
    "Titre V : Les sanctions pénales (Peines, Mesures de sûreté, Dispense, Ajournement)",
    "Titre VI : Fixation, suspension et extinction de la sanction (Atténuation, Récidive, Non-cumul, Sursis, Prescription, Amnistie, Réhabilitation, Grâce)"
  ]
};

export const ARTICLES_CLES = [
  {
    reference: "Art. 1er CP",
    theme: "Classification tripartite",
    resume: "Distingue la contravention (peine de police), le délit (peine correctionnelle) et le crime (peine afflictive ou infamante) selon la gravité de la peine."
  },
  {
    reference: "Art. 2 & 3 CP",
    theme: "Tentative punissable",
    resume: "Conditions : commencement d'exécution et absence de désistement volontaire. Toujours punissable en matière criminelle, uniquement si la loi le prévoit pour les délits, jamais pour les contraventions."
  },
  {
    reference: "Art. 4 CP",
    theme: "Principe de légalité & non-rétroactivité",
    resume: "Nullum crimen, nulla poena sine lege. Nul ne peut être puni de peines non prévues par la loi ou le règlement avant la commission des faits. Toutes les peines sont prévues par la loi."
  },
  {
    reference: "Art. 5 CP",
    theme: "Non-cumul des peines",
    resume: "En cas de conviction de plusieurs crimes ou délits (concours réel), la peine la plus forte est seule prononcée (sauf exceptions : contraventions, peines complémentaires, amendes fiscales/douanières, évasion art. 215 CP)."
  },
  {
    reference: "Art. 7, 8 & 9 CP",
    theme: "Échelle des peines",
    resume: "Peines criminelles : travaux forcés, détention criminelle, dégradation civique (art. 7-8). Peines correctionnelles : emprisonnement (>1 mois à 10 ans), amende (>20 000 FCFA), interdiction de certains droits (art. 9)."
  },
  {
    reference: "Art. 33-1 CP",
    theme: "Peines complémentaires / restrictives de droit",
    resume: "Suspension/annulation du permis de conduire, retrait de licence, confiscation de véhicule/arme, interdiction de détenir une arme, retrait du permis de chasse (limitées pour certaines à 5 ans max)."
  },
  {
    reference: "Art. 42 à 44 CP",
    theme: "Récidive",
    resume: "Quatre formes : criminelle à criminelle (art. 42, générale/perpétuelle), criminelle à correctionnelle (art. 43, générale/5 ans), grande récidive correctionnelle (art. 44 al. 1), petite récidive correctionnelle (art. 44 al. 2, spéciale/5 ans)."
  },
  {
    reference: "Art. 45 & 46 CP",
    theme: "Complicité",
    resume: "Emprunt de criminalité : le complice encourt la même peine que l'auteur principal. Formes : provocation, instructions, fourniture de moyens, aide ou assistance."
  },
  {
    reference: "Art. 50 CP",
    theme: "Démence et contrainte",
    resume: "Causes de non-imputabilité : il n'y a ni crime ni délit lorsque le prévenu était en état de démence au moment de l'action ou contraint par une force irrésistible."
  },
  {
    reference: "Art. 52 & 53 CP",
    theme: "Excuse de minorité",
    resume: "Majorité pénale à 18 ans. Moins de 13 ans : irresponsabilité pénale. Entre 13 et 18 ans : atténuation (si travaux forcés à perpétuité -> 10 à 20 ans ; délits/contraventions -> moitié de la peine des majeurs)."
  },
  {
    reference: "Art. 309 à 314 CP",
    theme: "Excuse de provocation",
    resume: "Excuse légale spéciale et limitative (coups violents, flagrant délit d'adultère, repousser de jour escalade/effraction). Exclue pour le parricide (art. 311 CP)."
  },
  {
    reference: "Art. 315 CP",
    theme: "Ordre de la loi & commandement",
    resume: "Fait justificatif : ni crime ni délit lorsque les faits sont ordonnés par la loi et commandés par l'autorité légitime."
  },
  {
    reference: "Art. 316 & 317 CP",
    theme: "Légitime défense",
    resume: "Fait justificatif exigeant agression actuelle/injuste et riposte nécessaire/proportionnée. Art. 317 prévoit deux présomptions simples (nuit avec escalade/effraction, vol avec violence)."
  },
  {
    reference: "Art. 432 & 433 CP",
    theme: "Circonstances atténuantes",
    resume: "Pouvoir discrétionnaire du juge permettant d'abaisser la peine (1 à 2 degrés en matière criminelle, art. 432 ; abaissement sous le minimum ou substitution en matière correctionnelle, art. 433)."
  },
  {
    reference: "Art. 704 & 705 CPP",
    theme: "Sursis simple",
    resume: "Suspension de la peine d'emprisonnement ou d'amende pendant un délai d'épreuve de 5 ans. Interdit aux récidivistes et pour certaines infractions graves."
  },
  {
    reference: "Art. 707-1 à 707-15 CPP",
    theme: "Sursis probatoire (avec mise à l'épreuve)",
    resume: "Applicable aux peines d'emprisonnement correctionnel <= 3 ans. Durée : 18 mois à 4 ans, assortie d'obligations et de mesures de contrôle."
  },
  {
    reference: "Art. 721 à 725 CPP",
    theme: "Prescription de la peine",
    resume: "Délais : 20 ans (crimes), 5 ans (délits), 2 ans (contraventions). Paralyse l'exécution de la peine mais la condamnation subsiste au casier judiciaire."
  },
  {
    reference: "Art. 726 à 734 CPP",
    theme: "Casier judiciaire",
    resume: "Bulletins n°1 (intégral, autorités judiciaires), n°2 (partiel, administrations), n°3 (condamnations > 2 ans sans sursis ou mention expresse)."
  },
  {
    reference: "Art. 739 à 754 CPP",
    theme: "Réhabilitation",
    resume: "Efface la condamnation des bulletins n°2 et n°3 et met fin aux incapacités. Peut être judiciaire (5 ans crime / 3 ans délit) ou légale (5, 10, 15 ou 20 ans)."
  }
];

export const FLASHCARDS = [
  // --- THÈME 1 : GRANDS PRINCIPES & SOURCES ---
  {
    id: "fc-01",
    categorie: "Principes & Sources",
    question: "Que signifie l'adage « Nullum crimen, nulla poena sine lege » et où est-il consacré au Sénégal ?",
    reponse: "Il signifie qu'il n'y a pas d'infraction ni de peine sans texte légal préalable. Au Sénégal, il est consacré par l'article 9 de la Constitution de 2001 et l'article 4 du Code pénal."
  },
  {
    id: "fc-02",
    categorie: "Principes & Sources",
    question: "Quelle est la répartition des compétences entre la loi et le règlement en droit pénal sénégalais ?",
    reponse: "Selon l'art. 67 de la Constitution, la loi fixe les crimes, les délits, leurs peines, la procédure et l'amnistie. Selon l'art. 76, tout le reste relève du règlement (notamment les contraventions)."
  },
  {
    id: "fc-03",
    categorie: "Principes & Sources",
    question: "Quelles sont les exceptions au principe de non-rétroactivité des lois pénales de fond plus sévères ?",
    reponse: "1) Les lois interprétatives ; 2) Les lois instituant une mesure de sûreté ; 3) Les lois expressément déclarées rétroactives pour les crimes internationaux graves (crimes contre l'humanité, de guerre, génocide – art. 9 al. dernier de la Constitution)."
  },
  {
    id: "fc-04",
    categorie: "Principes & Sources",
    question: "Quelle est la règle d'application dans le temps des lois pénales de fond plus douces (rétroactivité in mitius) ?",
    reponse: "Elles rétroagissent et s'appliquent immédiatement aux faits commis avant leur entrée en vigueur qui n'ont pas encore fait l'objet d'une condamnation définitive."
  },
  {
    id: "fc-05",
    categorie: "Principes & Sources",
    question: "Quelle méthode d'interprétation le juge pénal doit-il appliquer aux lois pénales de fond ?",
    reponse: "L'interprétation stricte (ou restrictive). L'analogie est interdite en défaveur du prévenu, mais admise lorsqu'elle lui est favorable (faits justificatifs, causes de non-imputabilité). En cas d'obscurité insurmontable, le doute profite au prévenu."
  },
  {
    id: "fc-06",
    categorie: "Principes & Sources",
    question: "Comment s'exerce le contrôle de légalité des actes administratifs devant le juge pénal au Sénégal ?",
    reponse: "En l'absence de dualité de juridiction, la légalité d'un acte administratif ne constitue pas une question préjudicielle : le juge pénal apprécie lui-même par voie d'exception la légalité des actes réglementaires ou individuels (loi n° 84-19 du 2 février 1984)."
  },

  // --- THÈME 2 : FAITS JUSTIFICATIFS ---
  {
    id: "fc-07",
    categorie: "Faits justificatifs",
    question: "Quelles sont les conditions cumulatives de la légitime défense (art. 316 CP) ?",
    reponse: "1) Quant à l'agression : elle doit être actuelle et injuste (contre soi-même, autrui ou les biens). 2) Quant à la défense : elle doit être d'une nécessité actuelle (immédiate) et proportionnée à l'agression."
  },
  {
    id: "fc-08",
    categorie: "Faits justificatifs",
    question: "Quels sont les deux cas de présomption simple de légitime défense prévus à l'art. 317 CP ?",
    reponse: "1) L'attaque de nuit avec escalade ou effraction des clôtures, murs ou entrées d'une maison/appartement habité ; 2) L'attaque faite avec violence par des voleurs ou des pillards."
  },
  {
    id: "fc-09",
    categorie: "Faits justificatifs",
    question: "Quels sont les effets de l'état de nécessité comparés à ceux de la légitime défense ?",
    reponse: "La légitime défense supprime la responsabilité pénale ET civile. L'état de nécessité supprime la responsabilité pénale mais laisse subsister la responsabilité civile (indemnisation de la victime)."
  },
  {
    id: "fc-10",
    categorie: "Faits justificatifs",
    question: "Le consentement de la victime est-il en principe un fait justificatif ?",
    reponse: "Non (principe de l'indifférence du consentement, ex: euthanasie, avortement). Il ne fait disparaître l'infraction que lorsqu'il supprime un élément constitutif (ex: vol, viol) et à condition d'être antérieur/concomitant, libre et éclairé."
  },

  // --- THÈME 3 : CLASSIFICATIONS & ÉLÉMENTS CONSTITUTIFS ---
  {
    id: "fc-11",
    categorie: "Classifications",
    question: "Quels sont les délais de prescription de l'action publique (art. 7, 8, 9 CPP) ?",
    reponse: "10 ans pour les crimes, 3 ans pour les délits, et 1 an pour les contraventions."
  },
  {
    id: "fc-12",
    categorie: "Classifications",
    question: "Quelle est la différence entre une infraction instantanée, continue et permanente ?",
    reponse: "Instantanée : se réalise en un trait de temps (ex: vol). Continue : l'acte s'étale dans le temps par réitération de la volonté coupable (ex: séquestration). Permanente : acte instantané dont les effets perdurent (ex: affichage interdit)."
  },
  {
    id: "fc-13",
    categorie: "Classifications",
    question: "Quelle est la différence entre une infraction matérielle et une infraction formelle ?",
    reponse: "Dans l'infraction matérielle, le résultat est un élément constitutif (ex: meurtre). Dans l'infraction formelle, elle est consommée indépendamment du résultat recherché (ex: empoisonnement)."
  },
  {
    id: "fc-14",
    categorie: "Élément matériel",
    question: "Quelles sont les conditions de la tentative punissable (art. 2 CP) ?",
    reponse: "1) Un commencement d'exécution (excluant les simples actes préparatoires) ; 2) Une absence de désistement volontaire (interruption due à des circonstances indépendantes de la volonté de l'auteur)."
  },
  {
    id: "fc-15",
    categorie: "Élément matériel",
    question: "Comment distingue-t-on le repentir actif du désistement volontaire ?",
    reponse: "Le désistement volontaire intervient AVANT la consommation de l'infraction et entraîne l'impunité. Le repentir actif intervient APRÈS la consommation et est inopérant sur la culpabilité (il peut seulement valoir des circonstances atténuantes)."
  },
  {
    id: "fc-16",
    categorie: "Élément matériel",
    question: "Quelle est la différence entre l'infraction manquée et l'infraction impossible ?",
    reponse: "Dans l'infraction manquée, le résultat pouvait être atteint mais a échoué par maladresse (ex: mauvais tir). Dans l'infraction impossible, le résultat ne pouvait matériellement pas être atteint (ex: poche vide, victime déjà décédée). La jurisprudence les assimile à la tentative."
  },
  {
    id: "fc-17",
    categorie: "Élément moral",
    question: "Distinguez le dol général, le dol spécial, le dol éventuel et le dol praeter intentionnel.",
    reponse: "Dol général : volonté consciente d'accomplir l'acte interdit. Dol spécial : mobile particulier exigé par la loi (ex: animus domini dans le vol). Dol éventuel : résultat envisagé comme possible mais non voulu. Dol praeter intentionnel : résultat dépassant l'intention de l'auteur."
  },
  {
    id: "fc-18",
    categorie: "Non-imputabilité",
    question: "Quelles sont les trois causes de non-imputabilité (causes subjectives) ?",
    reponse: "1) La démence au temps de l'action (art. 50 CP) ; 2) La contrainte physique ou morale irrésistible et sans faute antérieure (art. 50 CP) ; 3) L'erreur de fait portant sur un élément essentiel d'une infraction intentionnelle (l'erreur de droit n'exonère jamais)."
  },

  // --- THÈME 4 : PARTICIPANTS À L'INFRACTION ---
  {
    id: "fc-19",
    categorie: "Participants",
    question: "Quelles sont les conditions de la complicité punissable (art. 45-46 CP) ?",
    reponse: "1) Un fait principal punissable (crime, délit, rarement contravention) ; 2) Un acte matériel positif antérieur ou concomitant (provocation, instructions, fourniture de moyens, aide/assistance) ; 3) Un élément moral intentionnel."
  },
  {
    id: "fc-20",
    categorie: "Participants",
    question: "Quel est l'effet des circonstances aggravantes réelles, personnelles et mixtes sur le complice ?",
    reponse: "Les circonstances réelles (liées à l'acte) et mixtes (liées à l'auteur et à l'acte, ex: parricide) rejaillissent sur le complice même s'il les ignorait. Les circonstances personnelles (ex: récidive) ne rejaillissent pas sur lui."
  },
  {
    id: "fc-21",
    categorie: "Participants",
    question: "À quelles conditions un chef d'entreprise peut-il s'exonérer de sa responsabilité pénale du fait d'autrui ?",
    reponse: "Par la preuve d'une délégation de pouvoirs valide : entreprise d'une certaine importance, délégataire pourvu de compétence et d'autorité, délégation antérieure à l'infraction et à objet précis/limité."
  },

  // --- THÈME 5 : LA SANCTION PÉNALE ---
  {
    id: "fc-22",
    categorie: "Sanction pénale",
    question: "Quelles sont les quatre fonctions et les quatre caractères de la peine ?",
    reponse: "Fonctions : intimidation, rétribution, réadaptation, élimination. Caractères : légal, égalitaire, personnel, sanctionnateur."
  },
  {
    id: "fc-23",
    categorie: "Sanction pénale",
    question: "Distinguez peine principale, peine accessoire et peine complémentaire.",
    reponse: "Principale : s'attache directement à l'infraction. Accessoire : découle automatiquement de la peine principale sans besoin de la prononcer. Complémentaire : s'ajoute à la peine principale mais doit être expressément prononcée (obligatoire ou facultative)."
  },
  {
    id: "fc-24",
    categorie: "Sanction pénale",
    question: "Qu'est-ce que le travail au bénéfice de la société (peine alternative) ?",
    reponse: "Travail non rémunéré (40 à 240 h) au profit d'une personne morale de droit public ou d'une association habilitée, applicable en matière délictuelle au condamné ayant purgé les 2/3 de sa peine d'emprisonnement, avec son accord, sur une durée maximale de 18 mois."
  },
  {
    id: "fc-25",
    categorie: "Sanction pénale",
    question: "Quelles sont les conditions de la dispense de peine (art. 707-32 CPP) ?",
    reponse: "En matière correctionnelle (sauf récidive et infractions graves exclues) : 1) Reclassement du prévenu acquis ; 2) Dommage causé réparé ; 3) Trouble résultant de l'infraction cessé."
  },
  {
    id: "fc-26",
    categorie: "Sanction pénale",
    question: "Quelle est la durée maximale de l'ajournement de peine (simple ou avec mise à l'épreuve) ?",
    reponse: "Un an maximum à compter de la première décision d'ajournement (le prévenu doit être présent, en voie de reclassement et le trouble sur le point de cesser)."
  },

  // --- THÈME 6 : RÉCIDIVE, NON-CUMUL, SUSPENSION & EXTINCTION ---
  {
    id: "fc-27",
    categorie: "Application & Extinction",
    question: "Quelles sont les conditions du premier terme de la récidive ?",
    reponse: "Une condamnation pénale (peine privative de liberté), définitive (passée en force de chose jugée), prononcée par une juridiction sénégalaise, et figurant toujours au casier judiciaire (non effacée par amnistie, réhabilitation ou sursis acquis)."
  },
  {
    id: "fc-28",
    categorie: "Application & Extinction",
    question: "Quelles sont les trois formes de concours d'infractions ?",
    reponse: "Concours réel (plusieurs faits distincts sans condamnation définitive entre eux -> non-cumul, art. 5 CP). Concours idéal (un seul fait -> qualification la plus élevée). Cumul juridique (faits distincts contractés par la loi en une seule qualification plus grave, ex: vol avec effraction)."
  },
  {
    id: "fc-29",
    categorie: "Application & Extinction",
    question: "Quelle est la différence entre la grâce et l'amnistie ?",
    reponse: "La grâce (art. 47 Const., Chef de l'État) dispense de l'exécution de la peine principale mais laisse subsister la condamnation au casier judiciaire. L'amnistie (art. 67 Const., Assemblée nationale) fait disparaître l'infraction et efface rétroactivement la condamnation (mais laisse subsister la matérialité des faits et les droits des tiers)."
  },
  {
    id: "fc-30",
    categorie: "Application & Extinction",
    question: "Quels sont les délais de prescription de la peine ?",
    reponse: "20 ans pour les crimes, 5 ans pour les délits et 2 ans pour les contraventions (art. 721-723 CPP)."
  },
  {
    id: "fc-31",
    categorie: "Application & Extinction",
    question: "Quels sont les délais de la réhabilitation judiciaire vs légale ?",
    reponse: "Judiciaire : 5 ans (crimes) / 3 ans (délits). Légale : 5 ans (amende), 10 ans (emprisonnement ≤ 6 mois), 15 ans (emprisonnement ≤ 2 ans), 20 ans (emprisonnement > 2 ans)."
  }
];

export const QCM = [
  {
    id: "qcm-01",
    question: "Quelle est la durée maximale de l'emprisonnement correctionnel au Sénégal (art. 33 CP) ?",
    options: ["5 ans", "10 ans", "20 ans", "15 ans"],
    bonneReponse: 1,
    explication: "L'article 33 CP fixe l'emprisonnement correctionnel à une durée supérieure à un mois et n'excédant pas 10 ans."
  },
  {
    id: "qcm-02",
    question: "Quel est le délai de prescription de l'action publique en matière de délit ?",
    options: ["1 an", "3 ans", "5 ans", "10 ans"],
    bonneReponse: 1,
    explication: "Selon l'art. 8 CPP, la prescription de l'action publique est de 10 ans pour les crimes, 3 ans pour les délits et 1 an pour les contraventions."
  },
  {
    id: "qcm-03",
    question: "Parmi les infractions suivantes, laquelle est exclue du bénéfice de l'excuse de provocation (art. 311 CP) ?",
    options: ["Le meurtre", "Les coups et blessures volontaires", "Le parricide", "La castration"],
    bonneReponse: 2,
    explication: "L'article 311 CP exclut expressément le parricide de l'excuse de provocation."
  },
  {
    id: "qcm-04",
    question: "Une loi nouvelle de fond plus douce s'applique-t-elle aux faits déjà jugés définitivement ?",
    options: [
      "Oui, toujours",
      "Non, elle ne s'applique qu'aux faits non encore jugés définitivement",
      "Uniquement en matière contraventionnelle",
      "Uniquement sur décret du Président de la République"
    ],
    bonneReponse: 1,
    explication: "La rétroactivité in mitius ne profite qu'aux affaires en cours n'ayant pas encore fait l'objet d'une condamnation définitive."
  },
  {
    id: "qcm-05",
    question: "Quel bulletin du casier judiciaire est délivré uniquement aux autorités judiciaires ?",
    options: ["Le bulletin n° 1", "Le bulletin n° 2", "Le bulletin n° 3", "Aucun"],
    bonneReponse: 0,
    explication: "Le bulletin n° 1 est le relevé intégral des fiches du casier judiciaire, réservé aux autorités judiciaires."
  },
  {
    id: "qcm-06",
    question: "Quelle est la durée du délai d'épreuve du sursis simple ?",
    options: ["18 mois", "3 ans", "4 ans", "5 ans"],
    bonneReponse: 3,
    explication: "Pour le sursis simple (art. 705 CPP), le délai d'épreuve est de 5 ans à compter du jour où la condamnation devient définitive."
  },
  {
    id: "qcm-07",
    question: "Quelle autorité est compétente pour accorder la grâce ?",
    options: [
      "L'Assemblée nationale par une loi",
      "Le Président de la République par décret (art. 47 Const.)",
      "La Cour suprême",
      "Le juge de l'application des peines"
    ],
    bonneReponse: 1,
    explication: "La grâce est une prérogative du Chef de l'État prévue à l'article 47 de la Constitution."
  },
  {
    id: "qcm-08",
    question: "Quelle règle s'applique en cas de cumul réel de plusieurs crimes ou délits poursuivis simultanément ?",
    options: [
      "Le cumul matériel des peines",
      "La règle du non-cumul : seule la peine la plus forte est prononcée (art. 5 CP)",
      "Le doublement automatique de la peine la plus forte",
      "La dispense de peine"
    ],
    bonneReponse: 1,
    explication: "L'article 5 CP pose le principe du non-cumul des peines en matière de crimes et délits."
  }
];

export const CAS_PRATIQUES = [
  {
    id: "cp-01",
    titre: "L'automobiliste et la vitrine (État de nécessité)",
    enonce: "Pour éviter d'écraser un piéton qui traverse brusquement hors du passage clouté, un automobiliste donne un coup de volant et défonce la vitrine d'un magasin. Poursuivi pour destruction de bien d'autrui, peut-il échapper à la condamnation pénale et civile ?",
    correction: {
      qualification: "État de nécessité (danger actuel/imminent, infraction comme seul moyen de sauvegarde, intérêt sauvegardé — la vie humaine — supérieur à l'intérêt sacrifié — la vitrine, absence de faute antérieure).",
      solutionPenale: "Irresponsabilité pénale (fait justificatif).",
      solutionCivile: "Responsabilité civile maintenue : l'automobiliste devra réparer le dommage causé au propriétaire de la vitrine."
    }
  },
  {
    id: "cp-02",
    titre: "Le vol avec un complice et l'infraction aggravée",
    enonce: "Moussa prête une échelle à Ibrahima en sachant que celui-ci veut commettre un vol simple chez un voisin. Lors de l'action, Ibrahima commet le vol de nuit et avec effraction. Moussa peut-il être poursuivi pour complicité de vol aggravé ?",
    correction: {
      qualification: "Complicité par fourniture de moyens (art. 46 al. 2 CP). L'effraction et la nuit sont des circonstances aggravantes réelles.",
      solution: "Oui. Selon le principe de l'emprunt de criminalité (art. 45 CP), les circonstances aggravantes réelles rejaillissent sur le complice même s'il les ignorait au moment de sa participation."
    }
  },
  {
    id: "cp-03",
    titre: "La tentative et le repentir actif",
    enonce: "Ali administre un poison mortel à son rival. Pris de remords une heure plus tard, il lui fait boire un antidote et le sauve. Peut-il invoquer le désistement volontaire ?",
    correction: {
      qualification: "L'empoisonnement est une infraction formelle : il est consommé dès l'administration de la substance toxique, indépendamment du résultat (la mort).",
      solution: "Non. L'intervention d'Ali est un repentir actif postérieur à la consommation de l'infraction. Il reste punissable, mais le juge pourra lui accorder des circonstances atténuantes."
    }
  }
];

// Export par défaut pratique pour les environnements JS / Node / Navigateur
const DROIT_PENAL_KIT = {
  meta: DROIT_PENAL_META,
  articles: ARTICLES_CLES,
  flashcards: FLASHCARDS,
  qcm: QCM,
  casPratiques: CAS_PRATIQUES
};

export default DROIT_PENAL_KIT;