// ADeL — Droit administratif (Semestre 2)
// Clé : administratif2 | Conforme au droit sénégalais vérifié au 24 décembre 2026
window.MATIERE = window.MATIERE || {};
window.MATIERE.administratif2 = {
  titre: "Droit administratif — Semestre 2",
  chapeau: "Procédés de l’action administrative (AAU et contrats administratifs actualisés), contrôle juridictionnel (REP, plein contentieux et matière administrative) et responsabilité publique au Sénégal.",
  fiches: [
    {
      t: "L’acte administratif unilatéral (AAU) : classifications et élaboration",
      f: {
        idee: "L’AAU est une manifestation unilatérale de volonté destinée à modifier l’ordonnancement juridique. Sa régularité suppose le respect des règles de compétence, de forme et de procédure (consultative et contradictoire).",
        compare: [
          ["Critère", "Délégation de pouvoir", "Délégation de signature"],
          ["Objet", "Transfert de compétence d’une autorité à une autre (abstraite, ès qualité)", "Délégation de la tâche matérielle de signer (personnelle, intuitu personae)"],
          ["Dessaisissement", "Oui : le délégant ne peut plus exercer la compétence déléguée", "Non : le délégant peut toujours évoquer et signer lui-même"],
          ["Effet du changement de titulaire", "Survie de la délégation", "Caduque dès que le délégant ou le délégataire quitte ses fonctions"]
        ],
        blocs: [
          ["Classifications des AAU", [
            "Acte réglementaire (portée générale et impersonnelle, permanent, publié) vs acte individuel (destinataire nommément désigné, notifié).",
            "Acte individuel pris dans un acte collectif : décision visant plusieurs personnes nommément désignées, ex. liste de lauréats d’un concours (CS, 23 septembre 2014, Bouré Diouf — 690 élèves-maîtres).",
            "Acte décisoire (faisant grief, attaquable en REP) vs acte non décisoire (MOI, circulaires non impératives, avis, actes préparatoires)."
          ]],
          ["Règles de compétence", [
            "Compétence ratione materiae : matière légalement attribuée à l’autorité (CS, 5 juillet 1979, Aminata Sall et autres).",
            "Compétence ratione temporis : entre l’investiture et la cessation de fonctions (exception de l’expédition des affaires courantes : CE, 4 avril 1952, Syndicat régional des quotidiens d’Algérie).",
            "Compétence ratione loci : champ géographique légalement délimité.",
            "Aménagements : délégation de pouvoir (dessaisissement) et délégation de signature (absence de dessaisissement), devant être expresses et publiées."
          ]],
          ["Règles de forme et de procédure", [
            "Formalités substantielles (signature, contreseing art. 43 et 57, motivation lorsqu’exigée par la loi ou le juge — LD/MPT) dont la violation entraîne l’annulation, vs formalités accessoires (visas, date).",
            "Procédure consultative : avis facultatif, avis obligatoire non conforme (obligation de consulter sans suivre), avis conforme (obligation de consulter et de suivre) ; l’organe consulté doit être régulièrement constitué (CS, 22 mars 2012, Mame Thierno Dieng).",
            "Procédure contradictoire (droits de la défense) : droit de présenter ses observations préalables avant toute mesure prise en considération de la personne ou sanction (Veuve Trompier-Gravier, 1944 ; CS, 23 septembre 2014, Bouré Diouf)."
          ]]
        ],
        piege: "Ne confonds pas l’acte collectif (comme une liste d’admis ou de radiés d’un concours) avec un acte réglementaire : selon l’arrêt Bouré Diouf (CS, 23 septembre 2014), il s’agit d’une somme de décisions individuelles soumises à la notification et au respect des droits de la défense.",
        refs: "Constitution art. 43 et 57 ; CE, 4 avril 1952, Syndicat régional des quotidiens d’Algérie ; CS, 5 juillet 1979, Aminata Sall ; CS, 22 mars 2012, Mame Thierno Dieng ; CS, 23 septembre 2014, Bouré Diouf."
      }
    },
    {
      t: "L’AAU : entrée en vigueur, exécution et disparition",
      f: {
        idee: "L’AAU existe dès sa signature mais n’est opposable qu’après publicité. Il bénéficie du privilège du préalable, sans permettre l’exécution forcée de principe. L’administration peut l’abroger pour l’avenir ou le retirer rétroactivement selon des règles strictes.",
        compare: [
          ["Critère", "Abrogation", "Retrait"],
          ["Effet dans le temps", "Prospectif : disparaît uniquement pour l’avenir", "Rétroactif : censé n’avoir jamais existé"],
          ["Acte régulier créateur de droits", "Impossible sauf demande du titulaire ou texte exprès (9 Téléphone, Soulier)", "Impossible sauf texte, juge ou demande du bénéficiaire"],
          ["Acte individuel irrégulier créateur de droits", "France : 4 mois (Coulibaly, 2009) ; changement de droit/fait (Despujol, 1930)", "France : 4 mois de l’édiction (Ternon, 2001) ; Sénégal : délai de recours de 2 mois (Samba Cor Sarr, 1967)"]
        ],
        blocs: [
          ["Entrée en vigueur et publicité", [
            "Actes réglementaires : publication au Journal officiel ou sur support électronique (voir aussi loi n° 2008-08 sur les transactions électroniques, titre IV).",
            "Actes individuels : notification au destinataire (et parfois double formalité notification + publication pour les tiers, ex. affectation/désaffectation des terres du domaine national)."
          ]],
          ["Autorité : privilège du préalable et exécution forcée", [
            "Privilège du préalable : la décision est présumée régulière et s’applique tant que le juge ne l’a pas annulée ; le REP n’est pas suspensif (CS, 12 avril 2021, Thierno Mamadou Kane et 9 autres).",
            "Exceptions au caractère non suspensif : déclaration d’utilité publique, expulsion d’étrangers, extradition, contentieux électoral local, ou suspension ordonnée par le juge des référés (art. 84 à 86 loi organique n° 2017-09).",
            "Exécution forcée prohibée en principe (TC, 2 décembre 1902, Société immobilière Saint-Just), admise uniquement en cas d’habilitation législative, d’urgence ou d’absence de sanction pénale."
          ]],
          ["Disparition : abrogation et retrait", [
            "Acte réglementaire régulier : abrogation toujours possible (principe de mutabilité). Acte non créateur de droits (y compris frauduleux : CE, 17 juin 1955, Silberstein) : retrait et abrogation libres à tout moment.",
            "Acte individuel régulier créateur de droits : abrogation impossible sauf texte (CE, 6 novembre 2002, Mme Soulier) ou demande du titulaire (CE, 30 juin 2006, Société 9 Téléphone).",
            "Acte individuel irrégulier créateur de droits : abandon en France de Dame Cachet (1922) par Ternon (CE Ass., 26 octobre 2001 : 4 mois à compter de la prise de décision) et Coulibaly (CE, 6 mars 2009 : abrogation dans les 4 mois). Au Sénégal, maintien de l’alignement sur le délai du recours contentieux de 2 mois (CS, 19 avril 1967, Samba Cor Sarr).",
            "Obligation d’abroger un règlement illégal ou devenu illégal (CE, 10 janvier 1930, Despujol)."
          ]]
        ],
        piege: "Attention aux coquilles classiques : c’est l’arrêt Ternon (et non « Terlon ») du 26 octobre 2001, et Coulibaly (et non « Koulibaly ») du 6 mars 2009. Retiens surtout la divergence franco-sénégalaise : au Sénégal, le délai de retrait d’un acte irrégulier créateur de droits reste lié au délai de recours de 2 mois (Samba Cor Sarr).",
        refs: "Loi n° 2008-08 (titre IV) ; loi organique n° 2017-09 art. 84 à 86 ; TC, 2 décembre 1902, Saint-Just ; CE, 3 novembre 1922, Dame Cachet ; CE, 10 janvier 1930, Despujol ; CE Ass., 26 octobre 2001, Ternon ; CE, 6 mars 2009, Coulibaly ; CS, 19 avril 1967, Samba Cor Sarr ; CS, 12 avril 2021, Thierno Mamadou Kane."
      }
    },
    {
      t: "Le contrat administratif : identification, réforme PPP et ARCOP (2026)",
      f: {
        idee: "Les personnes publiques concluent des contrats de droit privé (COCC) et des contrats administratifs (COA). La qualification résulte de la loi (marchés publics, contrats de PPP) ou des critères jurisprudentiels codifiés aux articles 8 à 15 du COA.",
        compare: [
          ["Critère", "Marché public", "Contrat de partenariat public-privé (PPP)"],
          ["Texte de référence", "Décret n° 2022-2295 du 28 décembre 2022 (CMP)", "Loi n° 2021-23 du 2 mars 2021 et COA art. 10 nouveau (loi n° 2022-07)"],
          ["Objet", "Travaux, fournitures ou services courants", "Mission globale (financement, réalisation, entretien/exploitation) ou DSP"],
          ["Rémunération", "Prix payé directement par l’autorité contractante", "Objectifs de performance (PPP) ou redevances d’exploitation (DSP)"]
        ],
        blocs: [
          ["Contrats administratifs par détermination de la loi", [
            "Principe (COA art. 5 à 7) : seule une disposition expresse de la loi ou du règlement confère la qualité administrative (interprétation restrictive).",
            "Marchés publics (décret n° 2022-2295 du 28 décembre 2022, abrogeant le décret n° 2014-1212) : contrat conclu à titre onéreux (travaux, fournitures, services) soumis à publicité, mise en concurrence, inscription obligatoire au PPM (nullité absolue à défaut) et allotissement.",
            "Contrats de partenariat public-privé (COA art. 10 nouveau, loi n° 2022-07 du 19 avril 2022) : englobent désormais les PPP et les délégations de service public (concession, régie intéressée), soumis à la loi n° 2021-23 du 2 mars 2021."
          ]],
          ["Contrats administratifs par nature (COA art. 8 à 15)", [
            "Critère organique permanent (art. 8) : présence d’au moins une personne morale de droit public. Un contrat entre personnes privées reste privé sauf mandat ou action pour le compte d’une personne publique (art. 9 ; en France, abandon de Peyrot 1963 par TC, 9 mars 2015, Mme Rispal c/ ASF).",
            "Critère alternatif 1 — service public : participation du cocontractant au service public (CE, 20 avril 1956, Époux Bertin) ou modalité d’exécution du service public (CE, 20 avril 1956, Consorts Grimouard).",
            "Critère alternatif 2 — exorbitance (art. 12 à 15) : présence de clauses exorbitantes du droit commun (rupture d’égalité, prérogatives à l’égard des tiers, but d’intérêt général — CE, 31 juillet 1912, Granits porphyroïdes des Vosges) ou régime exorbitant (CE, 19 janvier 1973, Rivière du Sant)."
          ]],
          ["Régulation et formation de la commande publique (loi n° 2022-07)", [
            "ARCOP (COA art. 30 nouveau) : dissout et remplace l’ARMP ; autorité administrative indépendante dotée d’autonomie administrative et financière (régulation, audits, sanctions d’exclusion temporaire/définitive et pénalités pécuniaires, art. 32).",
            "DCMP (contrôle a priori des passations) et recours non juridictionnel devant le Comité de Règlement des Différends (CRD) au sein de l’ARCOP (art. 31 nouveau).",
            "Conclusion du contrat (COA art. 43 nouveau) : l’approbation par l’autorité compétente vaut conclusion du marché ou du contrat PPP. Condition budgétaire préalable (art. 17) et nullité pour défaut d’autorisation préalable (art. 18)."
          ]]
        ],
        piege: "Ne mentionne plus l’ARMP ni le décret n° 2014-1212 comme textes en vigueur : en 2026, l’organe de régulation est l’ARCOP (loi n° 2022-07) et le Code des marchés publics résulte du décret n° 2022-2295 du 28 décembre 2022. Attention aussi : le contrat entre deux personnes publiques est présumé administratif, et l’étiquette donnée par les parties est sans effet (COA art. 13).",
        refs: "COA art. 1 à 19, art. 10, 30 à 32, 39 et 43 nouveaux (loi n° 2022-07 du 19 avril 2022) ; loi n° 2021-23 du 2 mars 2021 (PPP) ; décret n° 2022-2295 du 28 décembre 2022 (CMP) ; CE, 31 juillet 1912, Vosges ; CE, 20 avril 1956, Bertin et Grimouard ; CE, 19 janvier 1973, Rivière du Sant ; TC, 9 mars 2015, Mme Rispal."
      }
    },
    {
      t: "Exécution, disparition et contentieux des contrats administratifs",
      f: {
        idee: "L’intérêt général justifie les prérogatives exorbitantes de l’administration dans l’exécution du contrat, équilibrées par le droit financier du cocontractant en cas d’aléas. Le contentieux distingue le recours subjectif (plein contentieux) et le recours objectif (REP contre actes détachables).",
        compare: [
          ["Critère", "Fait du prince (aléa administratif)", "Imprévision (aléa économique)"],
          ["Origine", "Mesure imprévisible imputable à la personne publique contractante", "Événement économique extérieur imprévisible (inflation, crise)"],
          ["Seuil d’application", "Préjudice direct et certain affectant l’économie du contrat", "Bouleversement temporaire rendant l’exécution déficitaire"],
          ["Indemnisation", "Réparation intégrale (perte subie + manque à gagner)", "Indemnisation partielle (le cocontractant doit continuer à exécuter)"]
        ],
        blocs: [
          ["Prérogatives de l’administration et aléas d’exécution", [
            "Pouvoirs exorbitants : direction et contrôle, modification unilatérale (CE, 11 mars 1910, Compagnie générale des tramways), sanction (pénalités, mise en régie) et résiliation unilatérale (pour faute ou sans faute pour motif d’intérêt général).",
            "Sujétions imprévues : difficulté matérielle extérieure et imprévisible (ex. nature imprévue du sous-sol) ouvrant droit à réparation intégrale.",
            "Dans tous les cas (hors force majeure rendant l’exécution impossible), le cocontractant doit continuer d’exécuter le contrat au nom de la continuité du service public."
          ]],
          ["Disparition du contrat administratif", [
            "Cinq causes : (1) réalisation de l’objet du contrat ; (2) survenance du terme ; (3) résiliation conventionnelle ; (4) résiliation unilatérale par l’administration (pour faute ou intérêt général) ; (5) annulation/résiliation prononcée par le juge."
          ]],
          ["Contentieux subjectif et objectif", [
            "Contentieux subjectif (plein contentieux devant le TGI au Sénégal) : ouvert traditionnellement aux parties pour obtenir l’annulation ou l’indemnisation. En France, élargi aux concurrents évincés (CE Ass., 16 juillet 2007, Tropic) puis à tout tiers lésé (CE Ass., 4 avril 2014, Département du Tarn-et-Garonne).",
            "Contentieux objectif (REP devant la Cour suprême) : recevable contre les actes détachables du contrat (CE, 4 août 1905, Martin ; CE Sénégal, 29 octobre 1997, Société Sud Communication).",
            "Liste légale sénégalaise des actes détachables (COA art. 140) : autorisation de contracter, décision de contracter ou de ne pas contracter, opération d’attribution et approbation du contrat.",
            "Extensions françaises : clauses réglementaires du contrat (CE Ass., 10 juillet 1996, Cayzeele) et recrutement d’un agent territorial (CE, 30 octobre 1998, Ville de Lisieux)."
          ]]
        ],
        piege: "Ne confonds pas l’indemnisation intégrale (fait du prince et sujétions imprévues) avec l’indemnisation partielle (imprévision, CE, 30 mars 1916, Gaz de Bordeaux). Et au Sénégal, rappelle toujours l’article 140 du COA qui énumère les actes détachables attaquables en REP.",
        refs: "COA art. 140 ; CE, 4 août 1905, Martin ; CE, 11 mars 1910, Compagnie générale des tramways ; CE, 30 mars 1916, Gaz de Bordeaux ; CE Ass., 10 juillet 1996, Cayzeele ; CE Ass., 16 juillet 2007, Tropic ; CE Ass., 4 avril 2014, Tarn-et-Garonne ; CE Sénégal, 29 octobre 1997, Société Sud Communication."
      }
    },
    {
      t: "Le recours pour excès de pouvoir (REP) : procédure et recevabilité",
      f: {
        idee: "Le REP est un procès fait à un acte afin d’obtenir son annulation pour illégalité devant la Cour suprême en premier et dernier ressort (loi organique n° 2017-09). Sa recevabilité exige la réunion stricte de conditions tenant au requérant, à l’acte et à la requête.",
        compare: [
          ["Critère", "Recours pour excès de pouvoir (REP)", "Recours de pleine juridiction (RPJ)"],
          ["Objet", "Contrôle objectif de la légalité d’un AAU", "Reconnaissance d’un droit subjectif (contrat, responsabilité)"],
          ["Juridiction au Sénégal", "Cour suprême (1er et dernier ressort, loi 2017-09)", "TGI en 1er ressort (unité de juridiction, loi 2014-26)"],
          ["Pouvoirs du juge", "Annulation ou rejet (non réformation)", "Annulation, modification, condamnation à indemniser"]
        ],
        blocs: [
          ["Recours administratifs et référés d’urgence", [
            "Recours facultatifs (prorogent le délai contentieux) : recours gracieux (auteur de l’acte) et recours hiérarchique (supérieur). Recours administratif préalable obligatoire : ex. autorisation de licenciement d’un délégué du personnel (recours hiérarchique obligatoire auprès du ministre chargé du Travail).",
            "Référés d’urgence devant la Cour suprême (loi organique n° 2017-09) : référé-suspension (art. 84 : urgence + doute sérieux sur la légalité), référé-liberté (art. 85 : atteinte grave et manifestement illégale à une liberté fondamentale), référé mesures utiles (art. 86)."
          ]],
          ["Conditions tenant au requérant et à l’acte", [
            "Requérant : capacité d’agir et intérêt à agir direct, certain et suffisant — personnes physiques (CE Sénégal, 25 août 1993, Iba Der Thiam ; CS, 13 décembre 2012, Ahmeth Khalifa Niasse ; CS, 23 janvier 2015, Habré) ; personnes morales (intérêt collectif, mandat spécial pour un acte individuel : CS, 25 mars 1981, SUDES ; CE Sénégal, 29 juin 2000, ANHMS).",
            "Acte attaqué : AAU décisoire modifiant l’ordonnancement juridique ; irrecevabilité contre les actes juridictionnels (CS, 12 mars 2015, Karim Meïssa Wade), actes comminatoires/lettres d’attente (CS, 5 mai 2009, Alioune Badara Mané), MOI et actes de gouvernement."
          ]],
          ["Conditions tenant à la requête et délais (art. 38 et 74-1)", [
            "Forme : écrite, signée, signifiée à la partie adverse (art. 38), mentionnant noms, domicile réel (CE Sénégal, 31 mai 1995, Ndiogou Touré), exposé sommaire des faits et des moyens (CS, 27 mai 1981, Aboubacar Sylla) et copie de la décision contestée (CS, 12 avril 2012, Babacar Guèye).",
            "Délai : 2 mois à compter de la notification (acte individuel) ou de la publication (acte réglementaire). Théorie de la connaissance acquise applicable (CS, 8 mars 2012, Bineta Sarr).",
            "Silence de l’administration (art. 74-1 de la loi organique n° 2017-09) : rejet implicite au bout de 2 mois sur une réclamation (al. 2), et au bout de 4 mois sur un recours gracieux ou hiérarchique (al. 4). Une décision explicite intervenue après 4 mois ouvre un nouveau délai de 2 mois (al. 6)."
          ]]
        ],
        piege: "Ne confonds pas les deux délais de silence implicite créés par l’article 74-1 de la loi organique n° 2017-09 : 2 mois pour une réclamation simple, mais 4 mois pour un recours gracieux ou hiérarchique ! Et ne confonds pas irrecevabilité (régularisable) et déchéance (perte définitive, ex. signification tardive).",
        refs: "Loi organique n° 2017-09 du 17 janvier 2017, art. 2 al. 2, 38, 74-1 et 84 à 86 ; CS, 27 mai 1981, Aboubacar Sylla ; CE Sénégal, 25 août 1993, Iba Der Thiam ; CE Sénégal, 29 juin 2000, ANHMS ; CS, 5 mai 2009, Alioune Badara Mané ; CS, 8 mars 2012, Bineta Sarr ; CS, 13 décembre 2012, Ahmeth Khalifa Niasse."
      }
    },
    {
      t: "Le REP : cas d’ouverture, intensité du contrôle et effets de l’annulation",
      f: {
        idee: "Les cinq cas d’ouverture du REP se répartissent entre légalité externe (incompétence, vice de forme, vice de procédure) et légalité interne (violation de la loi, détournement de pouvoir, illégalité des motifs). Le juge module ensuite l’intensité de son contrôle et parfois les effets dans le temps de l’annulation.",
        compare: [
          ["Critère", "Légalité externe", "Légalité interne"],
          ["Éléments contrôlés", "Auteur, présentation formelle et processus d’élaboration", "Contenu/objet, but poursuivi et motifs de droit ou de fait"],
          ["Moyens d’annulation", "Incompétence (d’ordre public), vice de forme, vice de procédure", "Violation de la loi, détournement de pouvoir/procédure, erreur de droit/fait"],
          ["Conséquence pratique", "L’administration peut souvent reprendre la même décision en corrigeant la procédure", "La décision elle-même est généralement compromise au fond"]
        ],
        blocs: [
          ["Les illégalités externes", [
            "Incompétence : moyen d’ordre public relevé d’office par le juge (CS, 23 février 2012, Ahmadou Lamine Ba ; CS, 23 septembre 2014, Bouré Diouf).",
            "Vice de forme : seules les formalités substantielles entraînent l’annulation (non l’omission accessoire : CE, 1952, Balenciaga).",
            "Vice de procédure : omission ou irrégularité d’une consultation obligatoire (CS, 22 mars 1975, Souleymane Sidibé ; CS, 22 mars 2012, Mame Thierno Dieng) ou violation des droits de la défense (CS, 23 février 2012, Serigne Babacar Seck). Tempérament français : CE Ass., 23 décembre 2011, Danthony (influence sur le sens ou privation d’une garantie)."
          ]],
          ["Les illégalités internes", [
            "Violation directe de la loi (normes supérieures : CS, 26 mai 1965, Ibrahima Seydou Ndao ; CS, 29 août 2019, Saudi Binladen Group).",
            "Détournement de pouvoir : usage d’une compétence dans un but autre (intérêt privé : CE, 14 mars 1934, Demoiselle Rault ; but public étranger au texte : CE, 26 novembre 1875, Pariset ; CS, 22 mars 2012, Rizare Natrang ; CS, 23 juillet 2015, Cheikh Seck) ou détournement de procédure (CE Ass., 24 juin 1960, Frampar).",
            "Irrégularité des motifs : erreur de droit (défaut de base légale ou mauvaise interprétation) et erreur de fait (inexactitude matérielle : CE, 14 janvier 1916, Camino ; CE, 20 janvier 1922, Trépont ; CS, 20 mars 1963, Amadou Alpha Kane ; erreur de qualification juridique : CE, 4 avril 1914, Gomel)."
          ]],
          ["Degrés de contrôle et suites de la décision", [
            "Contrôle normal (compétence liée), contrôle minimum/restreint avec erreur manifeste d’appréciation (CE, 15 février 1961, Lagrange ; CE Sénégal, 27 octobre 1993, CICR), contrôle maximum ou du bilan (CE Ass., 28 mai 1971, Ville Nouvelle Est).",
            "Issues : non-lieu, rejet (irrecevabilité régularisable vs déchéance définitive : CE Sénégal, 8 février 2007, Mawade Gaye) ou annulation rétroactive erga omnes (CE, 26 décembre 1925, Rodière).",
            "Modulation dans le temps (CE Ass., 11 mai 2004, Association AC ! ; CS Sénégal, 26 septembre 2013, Cheikh Tidiane Sy — annulation différée d’un mois) ; substitution de base légale et substitution de motifs (CE, 6 février 2004, Hallal)."
          ]]
        ],
        piege: "Ne confonds pas l’inexactitude matérielle des faits (les faits n’existent pas : Camino) avec l’erreur de qualification juridique (les faits existent mais ne rentrent pas dans la catégorie légale : Gomel). Et distingue bien irrecevabilité et déchéance !",
        refs: "CE, 26 nov. 1875, Pariset ; CE, 4 avr. 1914, Gomel ; CE, 14 janv. 1916, Camino ; CE, 26 déc. 1925, Rodière ; CE, 15 févr. 1961, Lagrange ; CE Ass., 28 mai 1971, Ville Nouvelle Est ; CE Ass., 11 mai 2004, AC ! ; CE, 6 févr. 2004, Hallal ; CE Sénégal, 27 oct. 1993, CICR ; CS, 23 févr. 2012, Ahmadou Lamine Ba ; CS, 26 sept. 2013, Cheikh Tidiane Sy."
      }
    },
    {
      t: "Le plein contentieux et la matière administrative au Sénégal",
      f: {
        idee: "Grâce à l’unité de juridiction à la base, le TGI tranche le plein contentieux administratif. La notion de « matière administrative » (CPC art. 729 à 733) conditionne l’obligation d’une demande préalable, sur laquelle la jurisprudence sénégalaise a longtemps oscillé.",
        compare: [
          ["Critère", "Conception matérielle", "Conception organique"],
          ["Définition", "Litige résolu par les règles de fond du droit administratif", "Litige impliquant une personne morale de droit public"],
          ["Arrêts marquants", "TPI, 23 mai 1970, Abdourahmane Ndoye ; CA, 18 févr. 1983, Héritiers Abdou Lô", "CA, 14 juill. 1978, Abdoulaye Diack ; CA, 29 avr. 1993, TDI Cassala ; TR, 26 nov. 2013, SIR c/ AGEROUTE"],
          ["Limite principale", "Exige de connaître le droit applicable avant même la recevabilité", "Exclut les personnes privées gérant un service public et inclut des litiges civils"]
        ],
        blocs: [
          ["Unité de juridiction et procédure spéciale (CPC art. 729 à 733)", [
            "Loi n° 2014-26 du 3 novembre 2014 (art. 7) : les TGI sont juges de droit commun en première instance en toute matière (sous réserve des compétences d’attribution de la Cour suprême, des CA, TT et TI).",
            "Règle de la décision préalable (CPC art. 729) : toute action en matière administrative doit être précédée d’une demande adressée à l’autorité désignée par l’article 39, à peine d’irrecevabilité."
          ]],
          ["Inconstance sur la portée de la demande préalable", [
            "Première tendance : caractère d’ordre public affirmé par CA Dakar, 18 février 1983, Héritiers Abdou Lô (le juge doit soulever d’office l’omission).",
            "Revirement majeur : dans l’arrêt PNA c/ ASI (CS, 18 avril 2018), la Cour suprême tranche clairement que « la règle édictée par l’article 729 du Code de procédure civile n’étant pas d’ordre public », le juge du fond n’a pas à la soulever d’office."
          ]],
          ["Autorités à assigner (CPC art. 39 et décret n° 70-1216)", [
            "État : monopole de l’Agent judiciaire de l’État (AJE, décret n° 70-1216 du 7 novembre 1970), hors contentieux des régies financières (fiscal, domanial et douanier).",
            "Autres personnes publiques : représentants légaux des établissements publics, maire (commune), président du conseil départemental (département).",
            "Fluctuations jurisprudentielles : application souple dans Bayoro Diallo (1985) et Mamadou Seck (1986), contre application stricte sanctionnée par la déchéance dans Vincent Gomis (CS, 14 février 2013) et Fatou Kiné Sall (TR Dakar, 5 janvier 2012) ; compétence de la DGID en matière domaniale rappelée par Cass., 20 décembre 2006, Hoirs Matar Diagne."
          ]]
        ],
        piege: "Même si la Cour suprême juge depuis 2018 (PNA c/ ASI) que l’article 729 n’est pas d’ordre public, l’administration défenderesse peut toujours soulever l’irrecevabilité devant le juge du fond ! Il reste donc impératif de saisir l’AJE (ou l’autorité compétente en matière fiscale, domaniale ou douanière) avant d’assigner.",
        refs: "Loi n° 2014-26 art. 7 ; CPC art. 39 et 729 à 733 ; décret n° 70-1216 du 7 novembre 1970 ; TPI, 23 mai 1970, Abdourahmane Ndoye ; CA, 18 févr. 1983, Héritiers Abdou Lô ; CA, 29 avr. 1993, TDI Cassala ; TR Dakar, 26 nov. 2013, SIR c/ AGEROUTE ; CS, 14 févr. 2013, Vincent Gomis ; CS, 18 avr. 2018, PNA c/ ASI ; Abdoulaye Dièye, Annales africaines 2018."
      }
    },
    {
      t: "La responsabilité administrative : régime général et régimes particuliers",
      f: {
        idee: "Codifiée aux articles 141 à 148 du COA, la responsabilité extracontractuelle des personnes publiques se répare uniquement en dommages-intérêts (art. 141). Elle repose sur la faute, le sans-faute (d’ordre public) ou deux régimes particuliers soumis au droit privé.",
        compare: [
          ["Critère", "Responsabilité pour faute (art. 142 al. 1)", "Responsabilité sans faute (art. 142 al. 2, 143, 144)"],
          ["Preuve exigée de la victime", "Fonctionnement défectueux (faute), dommage et lien de causalité", "Uniquement dommage (anormal et spécial si égalité) et lien de causalité"],
          ["Moyens d’exonération", "Absence de faute, force majeure, faute de la victime", "Force majeure ou faute de la victime uniquement (pas l’absence de faute)"],
          ["Caractère du moyen", "Doit être invoqué par le demandeur", "Moyen d’ordre public relevable d’office par le juge"]
        ],
        blocs: [
          ["Régime général pour faute et cumul", [
            "Faute de service (COA art. 142 al. 1) : fonctionnement défectueux apprécié selon la nature du service, ses difficultés et ses moyens (CA, 9 janvier 1970, Mor Diaw ; TPI, 29 mai 1971, Bassirou Niang ; TGI Dakar, 7 juillet 2015, Mamadou Camara ; preuve nécessaire : TGI, 6 septembre 2016, Mamadou Kébé).",
            "Faute personnelle (COA art. 145 ; TC, 30 juillet 1873, Pelletier) : détachable du service, engage l’agent ; non dépourvue de tout lien avec le service si critère matériel (CE, 26 octobre 1973, Sadoudi), temporel (CS, 8 juin 1968, Abdoulaye Guèye) ou géographique (CE, 23 juin 1954, Dame veuve Litzler).",
            "Cumul de fautes (CE, 3 février 1911, Anguet) et action récursoire de l’administration contre l’agent fautif (CE Ass., 28 juillet 1951, Laruelle ; COA art. 145)."
          ]],
          ["Responsabilité sans faute", [
            "Pour risque : choses dangereuses (CE, 28 mars 1919, Regnault-Desroziers), méthodes dangereuses (CE Sect., 3 février 1956, Thouzellier), situations dangereuses (CE Ass., 6 novembre 1968, Dame Saulze).",
            "Collaborateurs occasionnels ou permanents du service public (COA art. 144) : réparation sauf cause étrangère. Dommages de travaux publics (COA art. 143) : sans faute pour les tiers, faute présumée pour les usagers.",
            "Rupture d’égalité devant les charges publiques (COA art. 142 al. 2) : dommage anormal et spécial causé par une loi/règlement régulier (sauf exclusion expresse) ou refus prolongé de prêter main-forte à l’exécution d’un jugement (CE, 30 novembre 1923, Couitéas)."
          ]],
          ["Régimes particuliers soumis au droit privé (COA art. 146 à 148)", [
            "Membres de l’enseignement public (art. 146) : dommages subis ou causés par des élèves sous surveillance ; action contre l’État uniquement selon la procédure civile et le droit privé (TPI, 23 mai 1970, Abdourahmane Ndoye ; CS, 28 mai 1980, Demba Baïdy Gaye ; TRHC Dakar, 15 juillet 2014, Seynabou Diop Wade).",
            "Véhicules administratifs (art. 147) : conçu extensivement (automobile, moto, avion : TPI, 12 février 1977, Cheikhou Dieng ; cheval de la garde présidentielle : TPI, 8 décembre 1980, Dame Niama Cissé ; hors bac : TPI, 8 août 1968, La Paternelle). Droit commun (COCC), substitution de l’État à l’agent et action récursoire."
          ]]
        ],
        piege: "Corrige les erreurs fréquentes des manuels : l’arrêt Pelletier date du 30 juillet 1873 (et non 1895), Regnault-Desroziers du 28 mars 1919 (et non 1979), Dame Saulze de 1968 (et non 1969), et les véhicules administratifs relèvent de l’article 147 du COA (et non 146, réservé aux membres de l’enseignement public).",
        refs: "COA art. 141 à 148 ; COCC art. 118, 136, 137 et 146 ; TC, 30 juill. 1873, Pelletier ; CE, 3 févr. 1911, Anguet ; CE, 28 mars 1919, Regnault-Desroziers ; CE, 30 nov. 1923, Couitéas ; CE Ass., 28 juill. 1951, Laruelle ; CE Sect., 3 févr. 1956, Thouzellier ; CE Ass., 6 nov. 1968, Dame Saulze ; CE, 26 oct. 1973, Sadoudi ; CA, 9 janv. 1970, Mor Diaw ; TGI Dakar, 7 juill. 2015, Mamadou Camara."
      }
    }
  ],
  cartes: [
    // 1–12 : AAU
    ["AAU", "Quelle différence entre un acte réglementaire et un acte individuel ?", "L’acte réglementaire pose une norme générale et impersonnelle (publiée) ; l’acte individuel vise une ou plusieurs personnes nommément désignées (notifiée).", "Cours DA S2"],
    ["AAU", "Comment la Cour suprême qualifie-t-elle la liste des admis ou exclus d’un concours (Bouré Diouf) ?", "D’acte individuel pris dans un acte collectif (plusieurs décisions individuelles regroupées).", "CS, 23 sept. 2014"],
    ["AAU", "Quelles sont les trois dimensions de la compétence administrative ?", "Ratione materiae (matière), ratione temporis (durée du mandat/investiture) et ratione loci (territoire).", "CS, 5 juill. 1979, Aminata Sall"],
    ["AAU", "Quelle exception permet à une autorité sortante de prendre des actes urgents ?", "La théorie de l’expédition des affaires courantes.", "CE, 4 avr. 1952, SRQA"],
    ["AAU", "La délégation de pouvoir dessaisit-elle l’autorité délégante ?", "Oui, tant que dure la délégation, et elle survit au changement de titulaire.", "Cours DA S2"],
    ["AAU", "La délégation de signature dessaisit-elle l’autorité délégante ?", "Non : le délégant peut toujours signer ; la délégation est personnelle et prend fin au changement de titulaire.", "Cours DA S2"],
    ["AAU", "Qu’est-ce qu’un avis conforme ?", "Un avis obligatoire que l’administration doit non seulement solliciter mais aussi impérativement suivre.", "Procédure consultative"],
    ["AAU", "Qu’est-ce que le privilège du préalable ?", "La présomption de régularité de l’AAU : il s’exécute tant qu’il n’est pas annulé ; le REP n’est pas suspensif.", "CS, 12 avr. 2021, T.M. Kane"],
    ["AAU", "L’administration peut-elle recourir librement à l’exécution forcée ?", "Non, sauf texte exprès, urgence ou absence de sanction pénale.", "TC, 2 déc. 1902, Saint-Just"],
    ["AAU", "Quelle différence oppose l’abrogation au retrait ?", "L’abrogation met fin à l’acte pour l’avenir ; le retrait le supprime rétroactivement depuis son origine.", "Cours DA S2"],
    ["AAU", "Quel est le délai de retrait d’un acte individuel irrégulier créateur de droits en France ?", "4 mois à compter de l’édiction de la décision (abandon de Dame Cachet).", "CE Ass., 26 oct. 2001, Ternon"],
    ["AAU", "Quel est le délai de retrait d’un acte individuel irrégulier créateur de droits au Sénégal ?", "Le délai de recours contentieux de 2 mois (pas de dissociation entre recours et retrait).", "CS, 19 avr. 1967, Samba Cor Sarr"],
    // 13–24 : Contrats administratifs
    ["Contrats", "Quel est le régime de principe des contrats conclus par une personne publique selon l’article 1er du COA ?", "Le droit privé (COCC), sauf s’il s’agit d’un contrat administratif.", "COA art. 1er"],
    ["Contrats", "Quels contrats sont administratifs par détermination de la loi au Sénégal ?", "Les marchés publics et les contrats de partenariat public-privé (englobant PPP et délégations de service public).", "COA art. 10 nouveau ; CMP 2022"],
    ["Contrats", "Quel décret porte le Code des marchés publics en vigueur au Sénégal en 2026 ?", "Le décret n° 2022-2295 du 28 décembre 2022 (abrogeant le décret n° 2014-1212).", "CMP 2022"],
    ["Contrats", "Quelle autorité administrative indépendante remplace l’ARMP depuis 2022 ?", "L’Autorité de Régulation de la Commande publique (ARCOP), créée par la loi n° 2022-07.", "COA art. 30 nouveau"],
    ["Contrats", "Qu’est-ce qui vaut conclusion d’un marché public ou d’un contrat PPP selon le COA ?", "L’approbation par l’autorité compétente.", "COA art. 43 nouveau"],
    ["Contrats", "Quel est le critère organique permanent du contrat administratif par nature ?", "La présence d’une personne morale de droit public comme partie (art. 8 COA), sauf mandat/compte public (art. 9).", "COA art. 8 et 9"],
    ["Contrats", "Quelle décision française a abandonné la jurisprudence Peyrot (1963) ?", "TC, 9 mars 2015, Mme Rispal c/ Autoroutes du Sud de la France.", "TC, 2015"],
    ["Contrats", "Quels sont les deux critères alternatifs du contrat administratif par nature ?", "Le critère du service public (Bertin, Grimouard) et le critère de la clause ou du régime exorbitant (COA art. 12-15).", "Vosges 1912 ; Rivière du Sant 1973"],
    ["Contrats", "Comment indemnise-t-on le fait du prince et les sujétions imprévues ?", "Réparation intégrale (perte subie et manque à gagner).", "CE, 1910, Tramways"],
    ["Contrats", "Comment indemnise-t-on la théorie de l’imprévision ?", "Réparation partielle, pour un bouleversement économique temporaire et extérieur.", "CE, 30 mars 1916, Gaz de Bordeaux"],
    ["Contrats", "Quels sont les quatre actes détachables énumérés par l’article 140 du COA ?", "Autorisation de contracter, décision de contracter ou non, opération d’attribution et approbation du contrat.", "COA art. 140"],
    ["Contrats", "Quel arrêt sénégalais admet le REP contre les actes détachables d’un contrat administratif ?", "CE Sénégal, 29 octobre 1997, Société Sud Communication (à la suite de Martin, 1905).", "CE Sénégal, 1997"],
    // 25–38 : REP
    ["REP", "Quelle loi organique régit la Cour suprême et le REP au Sénégal ?", "La loi organique n° 2017-09 du 17 janvier 2017 (abrogeant la loi n° 2008-35).", "Loi org. n° 2017-09"],
    ["REP", "Quels sont les trois référés d’urgence prévus aux articles 84 à 86 de la loi organique n° 2017-09 ?", "Référé-suspension (art. 84), référé-liberté (art. 85) et référé mesures utiles (art. 86).", "Loi org. n° 2017-09"],
    ["REP", "Quelles sont les deux conditions du référé-suspension (art. 84) ?", "L’urgence et un doute sérieux quant à la légalité de la décision.", "Loi org. n° 2017-09 art. 84"],
    ["REP", "Donnez un exemple de recours administratif préalable obligatoire au Sénégal.", "Le recours hiérarchique devant le ministre du Travail contre la décision de l’inspecteur du travail sur le licenciement d’un délégué du personnel.", "Cours DA S2"],
    ["REP", "Quel est le délai de silence valant rejet implicite sur une réclamation vs un recours gracieux/hiérarchique ?", "2 mois pour une réclamation (al. 2) ; 4 mois pour un recours gracieux ou hiérarchique (al. 4).", "Loi org. 2017-09 art. 74-1"],
    ["REP", "Un délai de recours court-il à nouveau si l’administration répond explicitement après 4 mois de silence ?", "Oui : un nouveau délai de 2 mois court à compter de cette décision explicite.", "Loi org. 2017-09 art. 74-1 al. 6"],
    ["REP", "Qu’est-ce que la théorie de la connaissance acquise ?", "Le délai de recours peut courir du jour où des actes du requérant démontrent qu’il connaissait la décision.", "CS, 8 mars 2012, Bineta Sarr"],
    ["REP", "Quels sont les trois moyens de légalité externe ?", "L’incompétence (d’ordre public), le vice de forme et le vice de procédure.", "Cours DA S2"],
    ["REP", "Quels sont les moyens de légalité interne ?", "La violation de la loi, le détournement de pouvoir (ou de procédure) et l’irrégularité des motifs (erreur de droit et erreur de fait).", "Cours DA S2"],
    ["REP", "Quelle distinction sépare l’inexactitude matérielle de l’erreur de qualification juridique ?", "Inexactitude matérielle : faits inexistants (Camino) ; qualification : faits réels mal rangés dans une catégorie juridique (Gomel).", "CE 1916 ; CE 1914"],
    ["REP", "Qu’est-ce que l’erreur manifeste d’appréciation (EMA) ?", "Une erreur apparente et grave rendant la décision manifestement inadaptée aux motifs (consacrée au Sénégal par CICR, 1993).", "CE 1961, Lagrange ; CE Sén. 1993"],
    ["REP", "Quelle différence oppose l’irrecevabilité et la déchéance en matière de REP ?", "L’irrecevabilité peut être régularisée si l’on est encore dans le délai ; la déchéance entraîne la perte définitive du droit d’agir.", "CE Sén., 8 févr. 2007, Mawade Gaye"],
    ["REP", "Quel arrêt sénégalais applique l’annulation différée (modulation dans le temps) ?", "CS, 26 septembre 2013, Cheikh Tidiane Sy (annulation prenant effet au bout d’un mois).", "Inspiré de CE Ass. 2004, AC !"],
    ["REP", "Qu’apporte l’arrêt Hallal (CE, 6 février 2004) ?", "Il autorise la substitution de motifs par le juge lorsque l’administration aurait pris la même décision pour un autre motif légal.", "CE, 2004, Hallal"],
    // 39–46 : Plein contentieux et matière administrative
    ["Matière admin.", "Quel article du CPC impose la demande administrative préalable en plein contentieux ?", "L’article 729 du Code de procédure civile (décret n° 64-572).", "CPC art. 729"],
    ["Matière admin.", "Quelle juridiction est juge de droit commun en première instance du plein contentieux administratif au Sénégal ?", "Le Tribunal de grande instance (TGI).", "Loi n° 2014-26 art. 7"],
    ["Matière admin.", "La formalité de l’article 729 CPC est-elle d’ordre public en droit sénégalais actuel ?", "Non : la Cour suprême l’a expressément écarté dans l’arrêt PNA c/ ASI.", "CS, 18 avr. 2018, PNA c/ ASI"],
    ["Matière admin.", "Quelle autorité détient le monopole de représentation de l’État en justice (hors régies financières) ?", "L’Agent judiciaire de l’État (AJE).", "Décret n° 70-1216 ; CPC art. 39"],
    ["Matière admin.", "Quels contentieux échappent au monopole de l’AJE ?", "Les contentieux des régies financières : fiscal, domanial (DGID) et douanier (Douanes).", "Cass., 2006, Hoirs Matar Diagne"],
    ["Matière admin.", "Quel arrêt illustre l’application stricte de la signification à l’AJE sanctionnée par la déchéance ?", "CS, 14 février 2013, Vincent Gomis (signification faite au Président jugée irrégulière).", "CS, 2013"],
    ["Matière admin.", "Qu’a jugé l’arrêt SIR c/ AGEROUTE (TR Dakar, 26 novembre 2013) ?", "Qu’une agence d’exécution, personne morale de droit public, bénéficie de la procédure spéciale de l’article 729 CPC (critère organique).", "TR Dakar, 2013"],
    ["Matière admin.", "Quel arrêt applique le critère matériel à l’article 729 malgré la présence de l’État ?", "TRHC Dakar, 20 juillet 2011, Héritiers Madeleine Diop Mbengue (bail commercial OHADA).", "TRHC, 2011"],
    // 47–60 : Responsabilité administrative
    ["Responsabilité", "Sous quelle forme exclusive se répare le dommage extracontractuel selon l’article 141 du COA ?", "Uniquement sous la forme de dommages-intérêts.", "COA art. 141"],
    ["Responsabilité", "Comment l’article 142 du COA apprécie-t-il le fonctionnement défectueux (faute de service) ?", "En tenant compte de la nature du service, des difficultés qu’il rencontre et des moyens dont il dispose.", "COA art. 142 al. 1"],
    ["Responsabilité", "Quel arrêt définit la faute personnelle vs faute de service ?", "TC, 30 juillet 1873, Pelletier (et non 1895).", "TC, 1873, Pelletier"],
    ["Responsabilité", "Quels sont les trois critères rattachant une faute personnelle au service ?", "Critère matériel (Sadoudi, 1973), temporel (Abdoulaye Guèye, 1968) et géographique (Veuve Litzler, 1954).", "Cours DA S2"],
    ["Responsabilité", "Que permet la théorie du cumul de fautes (CE, 3 février 1911, Anguet) ?", "À la victime de réclamer la réparation intégrale de son préjudice à l’administration solvable lorsqu’une faute de service se cumule avec une faute personnelle.", "CE, 1911, Anguet"],
    ["Responsabilité", "Quel arrêt admet l’action récursoire de l’État contre l’agent dont la faute personnelle a engagé le Trésor ?", "CE Ass., 28 juillet 1951, Laruelle (codifié à l’art. 145 al. 2 du COA).", "CE Ass., 1951, Laruelle"],
    ["Responsabilité", "La responsabilité sans faute est-elle un moyen d’ordre public ?", "Oui : le juge peut la soulever d’office.", "Cours DA S2"],
    ["Responsabilité", "Donnez un exemple de responsabilité sans faute pour risque de chose dangereuse.", "Explosion de munitions stockées dans un fort (CE, 28 mars 1919, Regnault-Desroziers).", "CE, 1919"],
    ["Responsabilité", "Quel arrêt illustre la responsabilité sans faute pour méthodes dangereuses ?", "Permission de sortie de mineurs délinquants (CE Sect., 3 février 1956, Thouzellier).", "CE Sect., 1956"],
    ["Responsabilité", "Quel arrêt consacre l’indemnisation du refus de prêter main-forte à l’exécution d’un jugement ?", "CE, 30 novembre 1923, Couitéas (codifié à l’art. 142 al. 2 b du COA).", "COA art. 142 al. 2"],
    ["Responsabilité", "Quelle distinction fait l’article 143 du COA en matière de dommages de travaux publics ?", "Réparation sans faute pour les tiers ; faute relative aux travaux ou fonctionnement défectueux pour les usagers.", "COA art. 143"],
    ["Responsabilité", "Quel article du COA régit la responsabilité des membres de l’enseignement public ?", "L’article 146 du COA (demande contre l’État selon la procédure civile et le droit privé).", "COA art. 146"],
    ["Responsabilité", "Quel article du COA régit les dommages causés par des véhicules administratifs ?", "L’article 147 du COA (droit commun, substitution de l’État, action récursoire).", "COA art. 147"],
    ["Responsabilité", "Quelle curiosité jurisprudentielle sénégalaise illustre la notion extensive de véhicule administratif ?", "Le cheval de la garde présidentielle (Dame Niama Cissé, 1980) et l’avion (Cheikhou Dieng, 1977) sont des véhicules ; le bac ne l’est pas (La Paternelle, 1968).", "COA art. 147"]
  ],
  quiz: [
    // Niveau 1 (1–20)
    ["Un acte administratif unilatéral est dit réglementaire lorsqu’il :", ["Pose une norme générale et impersonnelle", "S’adresse à une personne nommément désignée", "Est toujours signé par un maire", "Est dispensé de toute publication"], "L’acte réglementaire vise une catégorie indéterminée de personnes et est publié.", 1],
    ["La délégation de signature a pour effet que :", ["Le délégant peut continuer à signer dans le domaine délégué", "Le délégant est définitivement dessaisi", "La délégation survit au départ du délégant", "L’acte devient une loi"], "La délégation de signature est personnelle et ne dessaisit pas le délégant.", 1],
    ["Quelle formalité rend un acte réglementaire opposable aux administrés ?", ["La publication (JO ou support électronique)", "La notification individuelle par huissier uniquement", "La signature d’un témoin privé", "L’accord des usagers"], "Un acte individuel est notifié ; un acte réglementaire est publié.", 1],
    ["Le privilège du préalable signifie que :", ["L’acte administratif s’applique dès son entrée en vigueur malgré un REP", "Le citoyen doit payer avant de voter", "L’administration peut toujours employer la force", "Le juge ne peut jamais annuler un décret"], "Le REP n’a pas d’effet suspensif (CS, 12 avril 2021, T.M. Kane).", 1],
    ["Quelle différence sépare l’abrogation du retrait ?", ["L’abrogation vaut pour l’avenir ; le retrait est rétroactif", "L’abrogation est prononcée par le juge pénal", "Le retrait ne concerne que les contrats", "Ils produisent des effets identiques"], "Le retrait efface les effets passés et futurs de l’acte.", 1],
    ["Au Sénégal, quel texte régit le droit commun des contrats de l’administration qui ne sont pas administratifs ?", ["Le Code des obligations civiles et commerciales (COCC)", "Le Code de procédure pénale", "Le Code général des collectivités territoriales", "Le Code du sport"], "L’article 1er du COA renvoie au COCC pour les contrats de droit privé de l’administration.", 1],
    ["Quelle autorité indépendante régule la commande publique au Sénégal depuis 2022 ?", ["L’ARCOP", "L’ARMP", "Le HCCT", "Le CESE"], "La loi n° 2022-07 a dissous l’ARMP et créé l’ARCOP.", 1],
    ["Qu’est-ce qu’un contrat administratif par détermination de la loi ?", ["Un contrat qualifié expressément d’administratif par un texte", "Un contrat portant l’étiquette « administratif » choisie par les parties", "Tout contrat écrit en français", "Un bail commercial conclu par un particulier"], "Au Sénégal, marchés publics et contrats PPP sont administratifs par la loi (interprétation restrictive).", 1],
    ["Dans quel cas un contrat exécuté subit-il un « fait du prince » ?", ["Une mesure imprévisible de l’autorité publique contractante modifie son économie", "Une tempête détruit le chantier", "Une crise monétaire mondiale survient", "Le sous-sol contient une roche imprévue"], "Le fait du prince est l’aléa administratif entraînant réparation intégrale.", 1],
    ["Quelle juridiction sénégalaise connaît du REP en premier et dernier ressort ?", ["La Cour suprême", "Le Tribunal d’instance", "La Cour d’appel", "Le Tribunal de grande instance"], "Compétence d’attribution de l’article 2 al. 2 de la loi organique n° 2017-09.", 1],
    ["Quel est le délai de droit commun pour introduire un REP au Sénégal ?", ["2 mois à compter de la publication ou de la notification", "6 mois à compter de la signature", "15 jours ouvrables", "1 an"], "Prévu par l’article 74-1 de la loi organique n° 2017-09.", 1],
    ["Lequel de ces moyens appartient à la légalité externe ?", ["Le vice d’incompétence", "Le détournement de pouvoir", "L’erreur de droit", "L’inexactitude matérielle des faits"], "La légalité externe couvre incompétence, vice de forme et vice de procédure.", 1],
    ["Qu’est-ce que le détournement de pouvoir ?", ["User d’une compétence dans un but autre que celui pour lequel elle a été conférée", "Ne pas respecter les visas d’un décret", "Se tromper sur le nom d’un requérant", "Publier un arrêté en retard"], "Ex. : intérêt privé (Demoiselle Rault) ou but public détourné (Pariset).", 1],
    ["Quelle juridiction connaît en premier ressort du plein contentieux administratif au Sénégal ?", ["Le Tribunal de grande instance (TGI)", "Le Conseil constitutionnel", "La Cour des Comptes", "Le Tribunal du travail"], "Conséquence du principe de l’unité de juridiction à la base (loi n° 2014-26, art. 7).", 1],
    ["Qui représente l’État dans les procès étrangers à l’impôt, au domaine et à la douane ?", ["L’Agent judiciaire de l’État (AJE)", "Le président de l’Assemblée nationale", "Le maire de Dakar", "Le bâtonnier de l’Ordre"], "Monopole instauré par le décret n° 70-1216 et visé à l’article 39 CPC.", 1],
    ["Selon l’article 141 du COA, la responsabilité extracontractuelle de l’administration se répare :", ["Uniquement en dommages-intérêts", "Par la démolition systématique de l’ouvrage public", "Par la prison du ministre", "Par la réforme de l’acte"], "Pas de réparation en nature sous forme d’injonction au titre de la responsabilité extracontractuelle.", 1],
    ["Qu’est-ce que le fonctionnement défectueux du service public (art. 142 al. 1 COA) ?", ["La faute de service", "La faute personnelle détachable", "L’acte de gouvernement", "La sujétion imprévue"], "Elle s’apprécie selon la nature, les difficultés et les moyens du service.", 1],
    ["Dans la responsabilité sans faute, la victime doit prouver :", ["Le dommage et le lien de causalité", "Une faute lourde intentionnelle", "La violation de la Constitution", "Un détournement de pouvoir"], "Elle est dispensée de prouver une faute de l’administration.", 1],
    ["Quel article du COA régit la responsabilité du fait des véhicules administratifs ?", ["L’article 147 du COA", "L’article 146 du COA", "L’article 140 du COA", "L’article 10 du COA"], "L’article 146 vise les membres de l’enseignement public ; l’article 147 vise les véhicules.", 1],
    ["Quel recours administratif s’adresse au supérieur hiérarchique de l’auteur de la décision ?", ["Le recours hiérarchique", "Le recours gracieux", "Le référé-liberté", "La tierce opposition"], "Le recours gracieux s’adresse à l’auteur même de l’acte.", 1],
    // Niveau 2 (21–40)
    ["Dans l’arrêt Bouré Diouf (CS, 23 sept. 2014), pourquoi l’annulation ministérielle des 690 élèves-maîtres est-elle censurée ?", ["Incompétence du ministre (compétence du jury) et violation des droits de la défense", "Absence de publication au JO", "Détournement de pouvoir politique", "Défaut de signature du Premier ministre"], "La liste constituait des actes individuels pris dans un acte collectif.", 2],
    ["Lorsque l’administration ne répond pas à un recours gracieux, au bout de combien de temps naît une décision implicite de rejet (loi 2017-09) ?", ["4 mois", "2 mois", "15 jours", "1 an"], "Art. 74-1 al. 4 : 4 mois sur recours gracieux/hiérarchique, contre 2 mois sur réclamation simple (al. 2).", 2],
    ["Quelle est la durée du délai de retrait d’un acte individuel irrégulier créateur de droits au Sénégal ?", ["Alignée sur le délai de recours contentieux de 2 mois (Samba Cor Sarr)", "4 mois à compter de l’édiction (Ternon)", "Illimitée", "30 jours francs"], "Contrairement au revirement français Ternon (2001), le Sénégal maintient le lien entre recours et retrait.", 2],
    ["Dans quel arrêt la Cour suprême a-t-elle jugé que l’article 729 du CPC n’est pas d’ordre public ?", ["CS, 18 avril 2018, PNA c/ ASI", "CA, 18 février 1983, Héritiers Abdou Lô", "TPI, 23 mai 1970, Abdourahmane Ndoye", "CS, 14 février 2013, Vincent Gomis"], "Le juge du fond n’est donc pas tenu de relever d’office l’absence de demande préalable.", 2],
    ["Qu’est-ce qui rend un contrat passé entre deux personnes privées administrativement qualifiable (art. 9 COA) ?", ["Le fait que l’une agisse pour le compte d’une personne morale de droit public", "Le simple montant supérieur à 10 millions", "L’accord écrit des deux sociétés", "L’usage du français"], "L’équivalent jurisprudentiel français Peyrot (1963) a toutefois été abandonné en France en 2015 (Mme Rispal).", 2],
    ["Quel décret porte le Code des marchés publics en vigueur au Sénégal en 2026 ?", ["Décret n° 2022-2295 du 28 décembre 2022", "Décret n° 2014-1212 du 22 septembre 2014", "Décret n° 70-1216 du 7 novembre 1970", "Décret n° 64-572 du 30 juillet 1964"], "Il abroge le décret de 2014 et intègre budget-programme, développement durable et allotissement.", 2],
    ["Lequel de ces actes figure dans la liste des actes détachables du COA (art. 140) ?", ["L’opération d’attribution et l’approbation du contrat", "La facture mensuelle du prestataire", "La lettre de relance privée", "Le procès-verbal de réunion de chantier"], "L’art. 140 vise : autorisation de contracter, décision de contracter ou non, attribution et approbation.", 2],
    ["En cas d’imprévision (Gaz de Bordeaux, 1916), le cocontractant a droit à :", ["Une indemnisation partielle mais doit continuer à exécuter le service", "Cesser immédiatement les prestations sans indemnité", "Une réparation intégrale incluant tout le manque à gagner", "La nullité absolue du contrat"], "Le principe de continuité impose la poursuite du contrat.", 2],
    ["Que vise le moyen d’ordre public en matière de REP ?", ["Un moyen si grave que le juge doit le soulever d’office (ex. l’incompétence)", "Un argument lié uniquement à la police municipale", "Un vice qui ne peut jamais entraîner l’annulation", "Un délai réservé aux avocats"], "Confirmé par CS, 23 février 2012, Ahmadou Lamine Ba.", 2],
    ["Quelle est la date exacte de l’arrêt fondateur Pelletier sur la faute personnelle et la faute de service ?", ["TC, 30 juillet 1873", "TC, 30 juillet 1895", "CE, 3 février 1911", "TC, 8 février 1873"], "Plusieurs cours anciens comportent la coquille « 1895 » : la date exacte est 1873.", 2],
    ["Quel arrêt consacre le contrôle minimum accompagné de l’erreur manifeste d’appréciation au Sénégal ?", ["CE Sénégal, 27 octobre 1993, CICR", "CS, 26 mai 1965, Ibrahima Seydou Ndao", "CE Sénégal, 25 novembre 1999, LD/MPT", "CS, 20 mars 1963, Amadou Alpha Kane"], "Le Conseil d’État y définit l’EMA comme une erreur apparente et grave.", 2],
    ["Dans le référé-liberté (art. 85 de la loi n° 2017-09), le juge protège :", ["Une liberté fondamentale menacée de façon grave et manifestement illégale", "Un simple désaccord commercial", "La rémunération d’un marché public", "Un avis consultatif"], "Le juge statue d’urgence pour faire cesser l’atteinte manifestement illégale.", 2],
    ["Quel critère du contrat administratif est illustré par l’arrêt CE, 31 juillet 1912, Granits porphyroïdes des Vosges ?", ["La clause exorbitante du droit commun", "La compétence exclusive du juge judiciaire", "Le contrat verbal", "Le fait du prince"], "L’absence de clause exorbitante dans cette commande de pavés en a fait un contrat de droit privé.", 2],
    ["Quelle autorité doit recevoir l’assignation en matière domaniale selon la Cour de cassation sénégalaise (2006) ?", ["Le Directeur général des Impôts et Domaines (DGID)", "Le ministre de l’Intérieur", "Le maire de la commune", "Le Conseil constitutionnel"], "Hoirs Matar Diagne (20 décembre 2006) confirme l’exception des régies financières au monopole de l’AJE.", 2],
    ["Sous quel régime est placée une demande contre l’État pour blessure subie par un élève sous surveillance d’un enseignant public ?", ["Droit privé et procédure civile (art. 146 COA), demande dirigée contre l’État", "Recours pour excès de pouvoir devant la Cour suprême", "Responsabilité sans faute du maire", "Recours devant l’ARCOP"], "Seule la période effective de surveillance déclenche ce régime spécial.", 2],
    ["Dans l’affaire Cheikh Tidiane Sy (CS, 26 septembre 2013), quelle technique le juge a-t-il utilisée ?", ["L’annulation différée d’un mois (modulation des effets dans le temps)", "Le déni de justice", "La substitution de base légale", "La déclaration d’incompétence"], "Inspirée de l’arrêt français Association AC ! (2004).", 2],
    ["Dans l’affaire Abdourahmane Ndoye (TPI, 23 mai 1970), quel critère le juge retient-il pour définir la matière administrative ?", ["Le critère matériel (droit applicable au fond)", "Le critère organique exclusif", "La valeur financière du litige", "La nationalité du demandeur"], "L’évolution vers le critère organique interviendra notamment avec Abdoulaye Diack (1978) et TDI Cassala (1993).", 2],
    ["Qu’apporte l’arrêt CE, 10 janvier 1930, Despujol ?", ["L’obligation d’abroger un règlement devenu illégal suite à un changement de circonstances", "La nullité d’un marché non inscrit au PPM", "Le retrait libre des actes réguliers", "La compétence des TGI"], "Conséquence du principe de légalité et d’adaptation.", 2],
    ["Quelle est l’étendue de la réparation en cas de sujétions imprévues ?", ["Réparation intégrale du surcoût anormal", "Aucune réparation", "Réparation plafonnée à 10 %", "Amende pénale contre le cocontractant"], "La sujétion imprévue est un obstacle matériel extérieur imprévisible.", 2],
    ["Quelle est la conséquence d’un vice d’absence d’inscription d’un marché public au PPM (CMP 2022) ?", ["La nullité absolue du marché", "Une simple amende disciplinaire", "La transformation en contrat privé", "La suspension pendant 2 mois"], "Le décret n° 2022-2295 sanctionne aussi par la nullité absolue le marché signé par une personne non habilitée.", 2],
    // Niveau 3 (41–60)
    ["Pourquoi l’arrêt CE Ass., 23 décembre 2011, Danthony tempère-t-il le vice de procédure ?", ["L’irrégularité consultative n’annule l’acte que si elle a influé sur le sens de la décision ou privé l’intéressé d’une garantie", "Il supprime toute consultation obligatoire", "Il rend l’avis facultatif conforme", "Il transfère le REP au juge pénal"], "Il évite les annulations purement formalistes.", 3],
    ["Selon l’arrêt CE, 28 mai 1971, Ville Nouvelle Est, en quoi consiste le contrôle du bilan ?", ["Vérifier que les atteintes et coûts d’une opération d’utilité publique ne sont pas excessifs par rapport à ses avantages", "Contrôler les comptes comptables d’une SARL", "Vérifier l’identité du signataire", "Évaluer uniquement le budget de l’État"], "C’est l’expression la plus poussée du contrôle maximum de proportionnalité.", 3],
    ["Que décide l’arrêt CE Ass., 4 avril 2014, Département du Tarn-et-Garonne ?", ["Il ouvre à tout tiers lésé un recours de plein contentieux direct contre la validité du contrat administratif", "Il supprime les actes détachables au Sénégal", "Il interdit les PPP", "Il confère la personnalité morale aux ministères"], "Il va plus loin que Tropic (2007), qui était réservé aux concurrents évincés.", 3],
    ["Quel est l’impact de la loi n° 2022-07 sur la nature juridique de la concession de service public au Sénégal ?", ["Elle est englobée dans la catégorie unifiée des contrats de partenariat public-privé (COA art. 10 nouveau)", "Elle devient un contrat de droit privé OHADA", "Elle est interdite aux personnes privées", "Elle relève exclusivement du Code civil"], "L’ARCOP régule désormais à la fois marchés publics et PPP.", 3],
    ["Dans l’arrêt CE Ass., 10 juillet 1996, Cayzeele, quel recours est ouvert aux tiers contre les clauses réglementaires d’un contrat ?", ["Le recours pour excès de pouvoir (REP)", "Le référé-constat", "L’action en revendication immobilière", "Le pourvoi en cassation pénale"], "Les clauses réglementaires organisant le service public sont détachables du contrat.", 3],
    ["Dans la jurisprudence Sadoudi (CE, 26 octobre 1973), pourquoi la faute personnelle du policier engage-t-elle l’État ?", ["Critère matériel : le meurtre accidentel a été commis avec l’arme de service remise par l’administration", "Critère géographique : au domicile privé du policier", "Parce que le policier était en congé annuel", "Parce qu’il s’agissait d’un véhicule administratif"], "La faute personnelle n’est pas dépourvue de tout lien avec le service.", 3],
    ["Dans l’arrêt TGI Dakar, 7 juillet 2015, Mamadou Camara, sur quel fondement l’État est-il condamné ?", ["Faute de service résultant d’un agissement matériel (tir de grenade lacrymogène dans un domicile)", "Responsabilité sans faute du fait d’un véhicule", "Faute de l’enseignant public", "Inexécution d’un marché public"], "Aucune difficulté particulière du service de police n’exonérait l’État.", 3],
    ["Quelle nuance oppose l’article 143 du COA quant à la victime d’un dommage de travaux publics ?", ["Tiers : responsabilité sans faute ; usager : faute relative aux travaux ou fonctionnement défectueux de l’ouvrage", "Tiers : aucune indemnité ; usager : réparation sans faute", "Identique dans tous les cas", "Régie par le seul Code du travail"], "La qualité de tiers ou d’usager détermine la charge de la preuve.", 3],
    ["Dans quelle affaire sénégalaise un bac maritime a-t-il été exclu de la qualification de véhicule administratif ?", ["TPI Dakar, 8 août 1968, IART La Paternelle Providence", "TPI Dakar, 8 décembre 1980, Dame Niama Cissé", "TPI Dakar, 12 février 1977, Cheikhou Dieng", "CS, 8 juin 1968, Abdoulaye Guèye"], "Le litige relevait du fonctionnement défectueux du service public, non de l’art. 147 COA.", 3],
    ["Que décide l’arrêt CE, 6 novembre 2002, Mme Soulier en matière d’abrogation ?", ["L’abrogation d’un acte individuel régulier créateur de droits est impossible hors cas prévus par les textes (sauf demande du bénéficiaire)", "Un règlement ne peut jamais être abrogé", "La fraude crée des droits acquis", "Le retrait est possible pendant 10 ans"], "Complété par Société 9 Téléphone (2006) lorsque le bénéficiaire en fait la demande.", 3],
    ["Dans l’arrêt CE, 17 juin 1955, Silberstein, pourquoi le retrait tardif est-il admis ?", ["Un acte obtenu par fraude ne crée aucun droit acquis", "L’acte était réglementaire", "L’administration était en guerre", "Le requérant était étranger"], "La fraude corrompt tout et permet le retrait à tout moment.", 3],
    ["Quelle est la spécificité de l’arrêt CE, 29 octobre 1997, Société Sud Communication au Sénégal ?", ["Il accueille la recevabilité du REP contre les actes détachables d’un contrat administratif", "Il supprime l’AJE", "Il consacre le référé-liberté", "Il annule le Code des marchés publics"], "Transposition sénégalaise de la jurisprudence Martin (CE, 1905).", 3],
    ["Quelle décision illustre la distinction entre demande de restitution devant un tribunal et irrecevabilité pour absence de moyens (exposé juridique) ?", ["CS, 27 mai 1981, Aboubacar Sylla", "CS, 22 mars 2012, Mame Thierno Dieng", "CS, 26 septembre 2013, Cheikh Tidiane Sy", "CE Sénégal, 27 octobre 1993, CICR"], "Toute requête de REP doit comporter l’exposé des faits et des moyens.", 3],
    ["Dans quel cas précis le juge français rejette-t-il l’imputabilité au « fait du prince » ?", ["Lorsque la mesure générale affectant le contrat émane d’une autorité publique autre que le cocontractant (on bascule alors vers l’imprévision)", "Lorsque la mesure émane du cocontractant lui-même", "Lorsque le préjudice est certain", "Dès qu’il s’agit d’un contrat de travaux"], "Le fait du prince exige l’imputabilité à la personne publique contractante.", 3],
    ["Quelle différence sépare la substitution de base légale et la substitution de motifs (Hallal, 2004) ?", ["La première donne au dispositif le bon fondement juridique ; la seconde invoque un autre motif de fait ou de droit justifiant la décision", "Les deux annulent la décision", "La seconde ne vaut qu’en matière pénale", "Elles sont interdites par l’art. 140 COA"], "Ces deux techniques permettent d’éviter des annulations inutiles.", 3],
    ["Pourquoi la décision TPI Dakar, 6 septembre 2016, Mamadou Kébé a-t-elle rejeté la demande d’indemnisation contre l’Hôpital militaire ?", ["Parce que le demandeur n’a pas prouvé le lien de causalité ni le fonctionnement défectueux (antécédents médicaux)", "Parce que l’hôpital est une personne privée", "Parce que la responsabilité sans faute est interdite", "Parce que l’action relevait du Code pénal"], "Pas de présomption générale de défectuosité sans preuve sous l’art. 142 al. 1 COA.", 3],
    ["Quel est l’enjeu doctrinal soulevé par Pr Abdoulaye Dièye à propos de l’arrêt Héritiers Abdou Lô (CA, 18 février 1983) ?", ["Consacrant le critère matériel et le caractère d’ordre public de l’art. 729, il impose au plaideur la recherche préalable risquée du droit applicable", "Il fusionne TGI et Conseil constitutionnel", "Il interdit les recours contre les douaniers", "Il remplace le COA par le COCC"], "Cette sévérité a été tempérée par le critère organique puis le revirement PNA c/ ASI (2018).", 3],
    ["Quelle sanction prononce l’organe compétent de l’ARCOP selon l’article 32 nouveau du COA ?", ["L’exclusion temporaire ou définitive de la commande publique (sans préjudice des sanctions pénales)", "La dissolution de l’entreprise au RCCM", "Une peine d’emprisonnement", "L’annulation du décret de nomination du ministre"], "Cette sanction constitue une décision administrative individuelle susceptible de recours.", 3],
    ["Selon l’arrêt CE, 23 juin 1954, Dame veuve Litzler, quel critère rattache la faute du douanier au service ?", ["Le critère géographique (faute commise sur le lieu de service, doublé de l’arme de service)", "Le critère purement fiscal", "Le critère électoral", "La nature de contrat commercial"], "Elle permet à la victime d’obtenir réparation auprès de l’administration.", 3],
    ["Sous quelles conditions l’action de l’administration contre son propre agent (action récursoire) est-elle fondée en cas de véhicule administratif ?", ["En vertu de l’article 147 al. 3 COA, lorsque l’État s’est substitué à l’agent fautif à l’égard des tiers", "Jamais en droit sénégalais", "Uniquement pour les bacs maritimes", "Seulement après autorisation de l’ARCOP"], "La victime est garantie par la solvabilité de l’État, qui peut ensuite se retourner contre l’agent.", 3]
  ],
  cas: {
    titre: "Retrait d’un acte individuel créateur de droits et délai de REP",
    enonce: "Par décision du 10 janvier 2026 notifiée le même jour, un ministre nomme Mme Diallo dans un corps technique après réussite au concours. Le 25 mars 2026, constatant une erreur matérielle dans l’addition de ses notes, le ministre (et non le jury) retire rétroactivement la nomination sans permettre à Mme Diallo de présenter ses observations. Mme Diallo forme un recours gracieux le 5 avril 2026, resté sans réponse.",
    question: "La décision de retrait du 25 mars 2026 est-elle régulière et à quel moment Mme Diallo peut-elle saisir le juge ?",
    etapes: [
      ["Qualification des faits", "La nomination est un acte administratif individuel créateur de droits (même irrégulier). La décision du 25 mars 2026 est un retrait rétroactif pris par le ministre après plus de deux mois et sans procédure contradictoire."],
      ["Problème de droit", "Une autorité administrative peut-elle retirer un acte individuel irrégulier créateur de droits plus de deux mois après sa notification, sans respect des droits de la défense ? Et comment se calcule le délai de REP après un recours gracieux silencieux ?"],
      ["Règle applicable", "Au Sénégal, le délai de retrait d’un acte individuel irrégulier créateur de droits est aligné sur le délai de recours contentieux de deux mois (CS, 19 avril 1967, Samba Cor Sarr), contrairement au délai français de quatre mois (CE Ass., 26 octobre 2001, Ternon). En outre, le retrait d’un avantage acquis exige le respect du principe du contradictoire et des droits de la défense (CS, 23 février 2012, Serigne Babacar Seck) et relève de la compétence du jury en matière de concours (CS, 23 septembre 2014, Bouré Diouf). Enfin, selon l’article 74-1 de la loi organique n° 2017-09, le silence gardé sur un recours gracieux vaut rejet implicite au bout de 4 mois, ouvrant 2 mois pour saisir la Cour suprême."],
      ["Application", "Le retrait du 25 mars 2026 intervient au-delà de 2 mois après la notification du 10 janvier 2026 : il est tardif. De plus, il est entaché d’incompétence (le ministre se substitue au jury) et de vice de procédure (défaut d’audition préalable de Mme Diallo). Sur la procédure, son recours gracieux du 5 avril 2026 fait naître une décision implicite de rejet le 5 août 2026 (4 mois) ; elle dispose alors jusqu’au 5 octobre 2026 pour saisir la Cour suprême (sauf décision explicite tardive rouvrant 2 mois)."],
      ["Conclusion", "Le retrait est illégal à triple titre (tardiveté, incompétence, violation des droits de la défense) et doit être annulé par la Cour suprême sur REP introduit dans le délai de l’article 74-1."]
    ]
  },
  cas_pratiques: [
    {
      titre: "Retrait d’un acte individuel créateur de droits et délai de REP",
      enonce: "Par décision du 10 janvier 2026 notifiée le même jour, un ministre nomme Mme Diallo dans un corps technique après réussite au concours. Le 25 mars 2026, constatant une erreur matérielle dans l’addition de ses notes, le ministre (et non le jury) retire rétroactivement la nomination sans permettre à Mme Diallo de présenter ses observations. Mme Diallo forme un recours gracieux le 5 avril 2026, resté sans réponse.",
      question: "La décision de retrait du 25 mars 2026 est-elle régulière et à quel moment Mme Diallo peut-elle saisir le juge ?",
      etapes: [
        ["Qualification des faits", "La nomination est un acte administratif individuel créateur de droits (même irrégulier). La décision du 25 mars 2026 est un retrait rétroactif pris par le ministre après plus de deux mois et sans procédure contradictoire."],
        ["Problème de droit", "Une autorité administrative peut-elle retirer un acte individuel irrégulier créateur de droits plus de deux mois après sa notification, sans respect des droits de la défense ? Et comment se calcule le délai de REP après un recours gracieux silencieux ?"],
        ["Règle applicable", "Au Sénégal, le délai de retrait d’un acte individuel irrégulier créateur de droits est aligné sur le délai de recours contentieux de deux mois (CS, 19 avril 1967, Samba Cor Sarr), contrairement au délai français de quatre mois (CE Ass., 26 octobre 2001, Ternon). En outre, le retrait d’un avantage acquis exige le respect du principe du contradictoire et des droits de la défense (CS, 23 février 2012, Serigne Babacar Seck) et relève de la compétence du jury en matière de concours (CS, 23 septembre 2014, Bouré Diouf). Enfin, selon l’article 74-1 de la loi organique n° 2017-09, le silence gardé sur un recours gracieux vaut rejet implicite au bout de 4 mois, ouvrant 2 mois pour saisir la Cour suprême."],
        ["Application", "Le retrait du 25 mars 2026 intervient au-delà de 2 mois après la notification du 10 janvier 2026 : il est tardif. De plus, il est entaché d’incompétence (le ministre se substitue au jury) et de vice de procédure (défaut d’audition préalable de Mme Diallo). Sur la procédure, son recours gracieux du 5 avril 2026 fait naître une décision implicite de rejet le 5 août 2026 (4 mois) ; elle dispose alors jusqu’au 5 octobre 2026 pour saisir la Cour suprême (sauf décision explicite tardive rouvrant 2 mois)."],
        ["Conclusion", "Le retrait est illégal à triple titre (tardiveté, incompétence, violation des droits de la défense) et doit être annulé par la Cour suprême sur REP introduit dans le délai de l’article 74-1."]
      ]
    },
    {
      titre: "Qualification et aléas d’un contrat de service public (2026)",
      enonce: "Une commune conclut avec une société privée un contrat de 12 ans confiant le financement, la construction et l’exploitation d’une gare routière, rémunérée par les redevances des transporteurs. Un concurrent évincé saisit l’ARCOP puis souhaite attaquer la décision d’attribution devant la Cour suprême. En cours d’exécution, une crise internationale double le coût de l’acier, puis la commune modifie unilatéralement les horaires d’ouverture.",
      question: "Quelle est la nature du contrat, quels recours s’offrent au concurrent évincé, et quels droits financiers détient le cocontractant ?",
      etapes: [
        ["Qualification des faits", "Convention concluant une mission globale de financement, construction et exploitation d’un service public avec rémunération liée aux recettes d’exploitation. Double aléa : hausse mondiale des coûts et modification unilatérale par la commune."],
        ["Problème de droit", "Quel est le régime applicable au contrat, aux recours des tiers évincés et aux deux aléas en 2026 ?"],
        ["Règle applicable", "Depuis la loi n° 2022-07 du 19 avril 2022 modifiant l’article 10 du COA, la participation d’un cocontractant à un service public prend la forme d’un contrat de partenariat public-privé (englobant PPP et DSP), contrat administratif régi par la loi n° 2021-23 du 2 mars 2021. La régulation relève de l’ARCOP (art. 30-32 COA, recours non juridictionnel au CRD). En REP, les actes détachables (dont l’attribution et l’approbation) sont attaquables (COA art. 140 ; CE Sénégal, 1997, Sud Communication). Pour les aléas : l’imprévision (Gaz de Bordeaux, 1916) ouvre droit à indemnisation partielle ; la modification unilatérale / fait du prince (Tramways, 1910) ouvre droit à réparation intégrale."],
        ["Application", "Le contrat est un contrat administratif de PPP (ex-délégation/concession). Le concurrent évincé peut saisir le CRD de l’ARCOP (recours non juridictionnel) et attaquer en REP l’acte détachable d’attribution devant la Cour suprême. En cours d’exécution, la société doit poursuivre le service (continuité) mais obtient une indemnité partielle pour la crise de l’acier (imprévision, si temporaire et bouleversant l’économie) et une indemnité intégrale pour le préjudice direct causé par la modification unilatérale de la commune."],
        ["Conclusion", "Contrat administratif de PPP régulé par l’ARCOP ; double voie ouverte au concurrent évincé (CRD et REP art. 140 COA) ; droit à l’équilibre financier différencié selon l’aléa (partiel pour imprévision, intégral pour modification unilatérale)."]
      ]
    },
    {
      titre: "Matière administrative, demande préalable et autorité à assigner",
      enonce: "À la suite d’un accident imputé à une mauvaise signalisation d’une route gérée par l’AGEROUTE, un automobiliste assigne directement cette agence et le ministère des Infrastructures devant le TGI de Dakar sans adresser de demande administrative préalable. L’agence soulève l’irrecevabilité pour violation de l’article 729 CPC ; l’automobiliste répond que l’article 729 n’est plus d’ordre public depuis 2018 et que l’agence est autonome.",
      question: "L’exception d’irrecevabilité soulevée par l’AGEROUTE peut-elle prospérer devant le TGI ?",
      etapes: [
        ["Qualification des faits", "Action indemnitaire de plein contentieux portée devant le TGI (unité de juridiction à la base, loi n° 2014-26) mettant en cause une agence d’exécution (personne morale de droit public, loi n° 2009-20) sans demande préalable."],
        ["Problème de droit", "L’exigence de demande préalable (CPC art. 729) s’applique-t-elle aux agences d’exécution et peut-elle être soulevée par la défenderesse malgré l’arrêt PNA c/ ASI de 2018 ?"],
        ["Règle applicable", "L’article 729 du CPC impose une demande préalable adressée à l’autorité désignée par l’article 39 (pour l’État : l’AJE, décret n° 70-1216 ; pour les personnes morales de droit public dotées de la personnalité morale : leur représentant légal). Dans l’arrêt SIR c/ AGEROUTE (TR Dakar, 26 novembre 2013), le juge applique la conception organique aux agences d’exécution. Par ailleurs, si la Cour suprême a jugé dans PNA c/ ASI (18 avril 2018) que l’article 729 n’est pas d’ordre public (le juge ne le soulève pas d’office), le défendeur conserve le droit de soulever la fin de non-recevoir in limine litis devant le juge du fond."],
        ["Application", "En l’espèce, l’AGEROUTE étant une personne morale de droit public (loi n° 2009-20), l’article 729 lui est applicable. Le fait qu’il ne soit pas d’ordre public interdit seulement au juge de le relever d’office, non à l’AGEROUTE de s’en prévaloir devant le TGI. De plus, la mise en cause de l’État aurait dû passer par l’AJE et non par le ministère des Infrastructures (CS, 14 février 2013, Vincent Gomis)."],
        ["Conclusion", "L’exception d’irrecevabilité soulevée par l’AGEROUTE est fondée : l’assignation directe sera déclarée irrecevable. Le requérant doit adresser une demande préalable au représentant légal de l’AGEROUTE (et à l’AJE s’il vise l’État) avant toute nouvelle assignation."]
      ]
    },
    {
      titre: "Faute de service, cumul et véhicule administratif",
      enonce: "Deux incidents surviennent le même jour : (1) lors d’une opération de maintien de l’ordre, un policier tire une grenade lacrymogène qui blesse gravement un habitant assis dans sa cour sans qu’aucune menace ne justifie le tir ; (2) le chauffeur d’un ministère, circulant avec la voiture administrative pendant ses heures de service mais faisant un détour personnel, renverse un piéton.",
      question: "Quel régime de responsabilité s’applique à chacun des deux incidents et quelles actions sont ouvertes ?",
      etapes: [
        ["Qualification des faits", "Deux dommages extracontractuels causés par des agents publics : (1) blessure lors d’une opération de police matérielle ; (2) accident causé par un véhicule administratif en détour pendant les heures de service."],
        ["Problème de droit", "Quels fondements juridiques du COA gouvernent la réparation du tir de police et de l’accident de véhicule administratif, et l’État dispose-t-il d’un recours contre son agent ?"],
        ["Règle applicable", "Incident 1 : régime général de la faute de service (COA art. 142 al. 1), défini comme le fonctionnement défectueux du service (TGI Dakar, 7 juillet 2015, Mamadou Camara). Si une faute personnelle distincte s’y ajoute, il y a cumul de fautes permettant d’obtenir réparation intégrale de l’administration (CE, 3 février 1911, Anguet ; COA art. 145). Incident 2 : régime particulier des véhicules administratifs (COA art. 147), soumis aux règles du droit privé (COCC art. 118, 137 et 146). L’action est dirigée contre l’auteur mais la responsabilité de l’État est substituée à l’égard des tiers, sauf action récursoire de l’État (art. 147 al. 3 ; CE Ass., 28 juillet 1951, Laruelle)."],
        ["Application", "Pour l’habitant blessé par la grenade : action indemnitaire (en dommages-intérêts, art. 141) contre l’État (via l’AJE après demande préalable) fondée sur la faute de service de la police (aucune difficulté justifiant le tir dans un domicile). Pour le piéton renversé : bien que le chauffeur ait fait un détour, il utilisait le véhicule de service pendant ses heures de fonction (lien temporel et matériel) ; le régime de l’article 147 s’applique et l’État indemnise la victime selon le droit commun, avec faculté d’exercer une action récursoire contre le chauffeur."],
        ["Conclusion", "Les deux victimes seront intégralement indemnisées par l’État en dommages-intérêts (devant le TGI), sur le fondement de l’article 142 al. 1 (incident 1) et de l’article 147 (incident 2), sous réserve de l’action récursoire de l’État contre l’agent fautif."]
      ]
    }
  ],
  carte: ["Droit administratif — S2", [
    ["Acte administratif unilatéral", [
      ["Régime d’élaboration", ["Réglementaire vs individuel vs collectif (Bouré Diouf)", "Compétence (matière, temps, lieu) et délégations", "Forme, consultation et droits de la défense"]],
      ["Vie et fin de l’acte", ["Publicité (JO/électronique, notification)", "Privilège du préalable et exécution forcée", "Abrogation vs retrait (Samba Cor Sarr 2 mois / Ternon 4 mois)"]]
    ]],
    ["Contrat administratif (2026)", [
      ["Qualification", ["Loi : CMP (2022-2295) et PPP (2021-23 / COA art. 10)", "Nature : critère organique (art. 8) + SP ou exorbitant", "ARCOP remplace ARMP (loi 2022-07)"]],
      ["Exécution et contentieux", ["Fait du prince, sujétions imprévues (intégral), imprévision (partiel)", "Actes détachables (COA art. 140, Sud Communication)", "Plein contentieux (Tropic, Tarn-et-Garonne)"]]
    ]],
    ["Contrôle juridictionnel", [
      ["REP (loi org. 2017-09)", ["Référés (art. 84-86) et délai (art. 74-1 : 2 mois / 4 mois)", "Légalité externe vs interne (incompétence MOP)", "Contrôle normal, EMA (CICR), bilan ; AC ! / Cheikh Tidiane Sy"]],
      ["Plein contentieux", ["Unité de juridiction (TGI, loi 2014-26)", "Matière administrative : matériel vs organique", "CPC art. 729 non d’ordre public (PNA c/ ASI) ; AJE (art. 39)"]]
    ]],
    ["Responsabilité publique (COA)", [
      ["Régime général", ["Faute de service (art. 142 al. 1, Mamadou Camara)", "Faute personnelle (art. 145, Pelletier 1873) et cumul (Anguet)", "Sans faute (risque, égalité, art. 142 al. 2, 143, 144)"]],
      ["Régimes particuliers", ["Enseignement public (art. 146, droit privé)", "Véhicules administratifs (art. 147, conception extensive)", "Action récursoire (Laruelle 1951)"]]
    ]]
  ]]
};