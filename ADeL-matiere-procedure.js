// Données ADeL – Procédure pénale sénégalaise
// Sources pédagogiques : cours UCAD (Prof. Y. Bodian, 2022), chapitre de procédure pénale appliquée au numérique et CPP consolidé fourni (vérifié au 24 décembre 2026).
// Les réserves documentaires et juridiques sont réunies dans notes_juridiques.
window.MATIERE = window.MATIERE || {};
window.MATIERE.procedure = {
  "titre": "Procédure pénale",
  "chapeau": "Matière de Licence 2 consacrée au cadre général de la procédure pénale sénégalaise : action publique et action civile, principes directeurs, organes de police et de justice, ainsi qu’aux techniques d’investigation numérique et à la coopération internationale contre la cybercriminalité. Les références du cours sont contrôlées à partir du CPP consolidé remis, compilé jusqu’à la loi n° 2023-14 et vérifié au 24 décembre 2026 ; ce document d’étude ne remplace pas le Journal officiel.",
  "fiches": [
    {
      "t": "1. Objet et fonction de la procédure pénale",
      "f": {
        "idee": "La procédure pénale organise la recherche des infractions, la mise en mouvement et l’exercice de l’action publique, l’instruction éventuelle, puis le jugement. Elle articule la répression avec la protection des droits des personnes et la réparation du dommage subi par la victime.",
        "compare": [
          [
            "Critère",
            "Action publique",
            "Action civile"
          ],
          [
            "Finalité",
            "Application de la loi pénale et des peines",
            "Réparation du dommage directement causé par l’infraction"
          ],
          [
            "Titulaire principal",
            "Ministère public et autorités légalement habilitées",
            "Personne ayant personnellement souffert du dommage"
          ],
          [
            "Fondement",
            "CPP, art. 1 et 6",
            "CPP, art. 2 à 5"
          ]
        ],
        "blocs": [
          [
            "Deux actions complémentaires",
            [
              "L’action publique tend à l’application des peines.",
              "L’action civile tend à réparer le dommage personnel et directement causé par l’infraction.",
              "Les deux actions peuvent être exercées ensemble devant la juridiction répressive."
            ]
          ],
          [
            "Rôle de la procédure",
            [
              "Encadrer les investigations et les poursuites.",
              "Déterminer les autorités compétentes.",
              "Garantir les droits de la défense, la présomption d’innocence et un débat contradictoire."
            ]
          ]
        ],
        "piege": "Ne pas confondre l’action publique, qui poursuit un intérêt général, et l’action civile, qui vise la réparation d’un préjudice individuel.",
        "refs": "CPP, art. 1 à 5. Cours UCAD de procédure pénale, 1re partie, 2022."
      }
    },
    {
      "t": "2. L’action publique : mise en mouvement et exercice",
      "f": {
        "idee": "L’action publique est l’action pour l’application des peines. Le CPP distingue sa mise en mouvement et son exercice : la première déclenche la poursuite, tandis que le ministère public prend ensuite les décisions et accomplit les actes nécessaires dans le cadre légal.",
        "compare": [
          [
            "Notion",
            "Mise en mouvement",
            "Exercice"
          ],
          [
            "Sens",
            "Déclenchement de la poursuite",
            "Conduite de l’action engagée"
          ],
          [
            "Acteurs",
            "Magistrats, fonctionnaires et personnes habilitées dans les cas prévus par la loi",
            "Principalement le ministère public"
          ],
          [
            "Illustration",
            "Réquisitoire introductif ou citation directe",
            "Réquisitions, orientation et suivi des poursuites"
          ]
        ],
        "blocs": [
          [
            "Conditions",
            [
              "Les faits doivent être susceptibles de recevoir une qualification pénale.",
              "Il ne doit pas exister de cause légale d’extinction de l’action publique.",
              "La compétence et les conditions propres à l’infraction doivent être respectées."
            ]
          ],
          [
            "Rôle du parquet",
            [
              "Recevoir les plaintes et dénonciations.",
              "Apprécier la suite à leur donner.",
              "Requérir l’application de la loi et assurer l’exécution des décisions."
            ]
          ]
        ],
        "piege": "Une plainte n’équivaut pas toujours à une mise en mouvement automatique de l’action publique : il faut identifier le mécanisme légal effectivement utilisé.",
        "refs": "CPP, art. 1, 6, 23, 32 et 76."
      }
    },
    {
      "t": "3. Les modes de saisine et de déclenchement des poursuites",
      "f": {
        "idee": "Selon la nature de l’affaire et les conditions légales, la juridiction de jugement peut être saisie par renvoi après instruction, par comparution volontaire, par citation directe ou par la procédure de flagrant délit. Le juge d’instruction est saisi notamment par réquisitoire introductif ou par plainte avec constitution de partie civile dans les conditions du CPP.",
        "compare": [
          [
            "Voie",
            "Autorité / initiative",
            "Fonction"
          ],
          [
            "Citation directe",
            "Ministère public ou partie habilitée",
            "Saisir directement la juridiction de jugement"
          ],
          [
            "Réquisitoire introductif",
            "Procureur de la République",
            "Saisir le juge d’instruction et ouvrir l’information"
          ],
          [
            "Plainte avec constitution de partie civile",
            "Personne se prétendant lésée par un crime ou un délit",
            "Saisir le juge d’instruction dans les conditions de l’article 76"
          ],
          [
            "Flagrant délit",
            "Procédure déclenchée dans les conditions des articles 63 et 381 à 385",
            "Permettre une présentation rapide devant le tribunal"
          ]
        ],
        "blocs": [
          [
            "Citation directe",
            [
              "Évite une information préalable lorsque celle-ci n’est pas nécessaire.",
              "L’acte doit identifier les faits poursuivis et respecter les formes de citation.",
              "La partie civile qui cite directement doit respecter les règles de l’article 380."
            ]
          ],
          [
            "Information judiciaire",
            [
              "Le réquisitoire introductif fixe les faits dont le juge est saisi.",
              "Le parquet peut prendre un réquisitoire supplétif pour requérir des actes utiles.",
              "La plainte avec constitution de partie civile est encadrée par les articles 76 et suivants."
            ]
          ]
        ],
        "piege": "Le juge d’instruction ne peut instruire librement sur des faits étrangers à sa saisine : il faut distinguer les nouveaux faits des nouvelles personnes impliquées dans les faits déjà visés.",
        "refs": "CPP, art. 63, 73, 76, 77, 142, 376 et 381 à 385. Cours UCAD, pages consacrées au déclenchement de l’action publique."
      }
    },
    {
      "t": "4. La flagrance et la comparution devant le tribunal",
      "f": {
        "idee": "En cas de délit flagrant puni d’une peine d’emprisonnement, l’article 63 encadre la présentation de la personne au procureur, notamment l’intervention de l’avocat. Les articles 381 à 385 organisent sa traduction rapide devant le tribunal et garantissent un délai minimal de préparation de la défense.",
        "compare": [
          [
            "Étape",
            "Règle essentielle",
            "Référence"
          ],
          [
            "Interrogatoire devant le parquet",
            "Conseil choisi avisé sans délai et présent dans les conditions de l’article",
            "CPP, art. 63"
          ],
          [
            "Présentation au tribunal",
            "Audience immédiate ou lendemain selon le calendrier",
            "CPP, art. 381-382"
          ],
          [
            "Préparation de la défense",
            "Délai d’au moins trois jours si le prévenu le demande",
            "CPP, art. 384"
          ]
        ],
        "blocs": [
          [
            "Garanties",
            [
              "Le conseil choisi est avisé sans délai.",
              "Il peut consulter le dossier et communiquer librement avec son client.",
              "Le droit de demander un délai de préparation doit être porté à la connaissance du prévenu."
            ]
          ],
          [
            "Renvoi",
            [
              "Si l’affaire n’est pas en état d’être jugée, le tribunal ordonne un renvoi.",
              "Il peut, s’il y a lieu, mettre le prévenu en liberté provisoire ou l’assigner à résidence avec surveillance électronique."
            ]
          ]
        ],
        "piege": "Ne pas réduire la procédure de flagrant délit à une simple audience accélérée : les garanties prévues par les articles 63 et 384 sont substantielles et leur méconnaissance peut entraîner la nullité.",
        "refs": "CPP, art. 63 et 381 à 385 ; art. 385 modifié par la loi n° 2020-29 du 7 juillet 2020."
      }
    },
    {
      "t": "5. L’opportunité des poursuites et le classement sans suite",
      "f": {
        "idee": "Le procureur de la République reçoit les plaintes et dénonciations et apprécie la suite à leur donner. Cette appréciation comprend la possibilité d’engager des poursuites ou de ne pas les engager, sans que le classement sans suite équivaille à une décision juridictionnelle définitive sur la culpabilité.",
        "blocs": [
          [
            "Attributions du procureur",
            [
              "Recevoir les plaintes et dénonciations.",
              "Apprécier l’opportunité des suites.",
              "Informer les autorités selon les obligations prévues par le CPP."
            ]
          ],
          [
            "Classement sans suite",
            [
              "C’est une décision d’orientation du parquet.",
              "Elle ne constitue pas un jugement d’acquittement ou de relaxe.",
              "Le classement ne doit pas être confondu avec une cause d’extinction définitive énumérée à l’article 6."
            ]
          ]
        ],
        "piege": "Le classement sans suite n’est pas, à lui seul, une décision ayant autorité de chose jugée sur l’action publique.",
        "refs": "CPP, art. 23, 31 et 32. Le cours UCAD de 2022 mentionne également l’avis à la victime en cas de classement."
      }
    },
    {
      "t": "6. La médiation pénale",
      "f": {
        "idee": "Avant de décider de l’action publique, le procureur peut, avec l’accord des parties, soumettre l’affaire à une médiation pénale lorsqu’elle est susceptible de réparer le dommage, de mettre fin au trouble causé par l’infraction et de contribuer au reclassement de l’auteur.",
        "blocs": [
          [
            "Conditions et objectifs",
            [
              "La médiation est décidée avant la décision sur l’action publique.",
              "Elle suppose l’accord des parties.",
              "La solution recherchée doit réparer le dommage, apaiser le trouble et contribuer au reclassement de l’auteur."
            ]
          ],
          [
            "Déroulement",
            [
              "Le procureur peut conduire lui-même la médiation ou la déléguer à un médiateur tenu à la neutralité et au secret.",
              "La tentative doit intervenir dans les quinze jours de la saisine du médiateur.",
              "Le procès-verbal d’accord et le rapport sont transmis immédiatement au procureur.",
              "En cas d’échec, le procureur apprécie l’opportunité des poursuites."
            ]
          ]
        ],
        "piege": "La médiation pénale n’est pas une transaction générale permettant d’éteindre toute infraction : il faut se référer au régime précis de l’article 32 et aux conditions de l’espèce.",
        "refs": "CPP, art. 32. Texte consolidé fourni, rédaction issue de la loi n° 85-25 du 27 février 1985."
      }
    },
    {
      "t": "7. L’extinction de l’action publique et la prescription",
      "f": {
        "idee": "L’article 6 énumère les causes d’extinction de l’action publique. Les articles 7 à 9 fixent les délais de prescription et leurs règles d’écoulement, tandis que la loi n° 2021-34 a modifié le délai spécial applicable à certaines catégories de délits.",
        "compare": [
          [
            "Infraction",
            "Délai de principe",
            "Référence"
          ],
          [
            "Crime",
            "10 années révolues",
            "CPP, art. 7"
          ],
          [
            "Délit",
            "3 années révolues",
            "CPP, art. 8"
          ],
          [
            "Contravention",
            "1 année révolue",
            "CPP, art. 9"
          ]
        ],
        "blocs": [
          [
            "Causes d’extinction - article 6",
            [
              "Mort du prévenu.",
              "Prescription, amnistie, abrogation de la loi pénale et chose jugée.",
              "Transaction lorsque la loi le prévoit expressément.",
              "Retrait de plainte lorsque celle-ci constitue une condition nécessaire de la poursuite."
            ]
          ],
          [
            "Règles spéciales",
            [
              "Un acte d’instruction ou de poursuite intervenu dans le délai fait repartir le délai dans les conditions de l’article 7.",
              "La prescription est suspendue par un obstacle de droit ou de fait empêchant l’exercice de l’action publique.",
              "Pour certains délits limitativement énumérés à l’article 8, le délai est de sept ans.",
              "Les crimes visés aux articles 431-1, 431-2, 431-3 et 431-5 du Code pénal sont imprescriptibles selon l’article 7."
            ]
          ]
        ],
        "piege": "Ne pas reprendre les exemples de délits à prescription de sept ans du cours de 2022 sans les vérifier : le texte consolidé fourni, avec la rédaction issue de la loi n° 2021-34, énumère les infractions concernées à l’article 8.",
        "refs": "CPP, art. 6 à 10 ; article 8 dans sa rédaction issue de la loi n° 2021-34 du 23 juillet 2021."
      }
    },
    {
      "t": "8. L’action civile devant le juge pénal ou le juge civil",
      "f": {
        "idee": "L’action civile appartient à ceux qui ont personnellement souffert du dommage directement causé par l’infraction. Elle peut être exercée en même temps que l’action publique devant le juge répressif ou séparément devant le juge civil, sous les conditions des articles 2 à 5.",
        "compare": [
          [
            "Option",
            "Effet",
            "Référence"
          ],
          [
            "Action civile devant le juge pénal",
            "Jonction de l’action civile et de l’action publique",
            "CPP, art. 3"
          ],
          [
            "Action civile devant le juge civil",
            "Sursis si l’action publique relative aux mêmes faits est mise en mouvement",
            "CPP, art. 4"
          ],
          [
            "Choix initial du juge civil",
            "Ne permet pas ensuite de porter la même action devant le juge répressif, sauf exception prévue",
            "CPP, art. 5"
          ]
        ],
        "blocs": [
          [
            "Préjudice réparable",
            [
              "Le dommage doit être personnel et directement causé par l’infraction.",
              "Il peut être matériel, corporel ou moral.",
              "La partie lésée peut demander réparation d’autres dommages directement causés par la faute de l’auteur dans les limites de l’article 3."
            ]
          ],
          [
            "Option de la victime",
            [
              "Le choix de la voie civile est en principe irrévocable dans les conditions de l’article 5.",
              "Le juge civil doit surseoir lorsque l’action publique est mise en mouvement et que la règle de l’article 4 s’applique."
            ]
          ]
        ],
        "piege": "L’action civile devant la juridiction pénale ne permet pas de réclamer n’importe quel dommage : le lien direct avec les faits poursuivis doit être établi.",
        "refs": "CPP, art. 2 à 5 et 10."
      }
    },
    {
      "t": "9. La présomption d’innocence et les droits de la défense",
      "f": {
        "idee": "La personne poursuivie doit être tenue pour innocente tant que sa culpabilité n’a pas été établie par une juridiction compétente. Les droits de la défense s’expriment notamment par l’information sur l’accusation, la possibilité de discuter les preuves, le contradictoire et l’assistance d’un avocat.",
        "blocs": [
          [
            "Présomption d’innocence",
            [
              "Le ministère public supporte la charge d’établir les faits et la culpabilité.",
              "Le doute profite à la personne poursuivie.",
              "La présomption d’innocence est garantie notamment par les textes constitutionnels et conventionnels cités dans le cours."
            ]
          ],
          [
            "Contradictoire",
            [
              "Chaque partie doit pouvoir connaître les éléments soumis au juge.",
              "Chaque partie doit pouvoir discuter les observations et preuves utilisées.",
              "Le juge ne peut fonder sa décision sur des preuves qui n’ont pas été produites et discutées devant lui."
            ]
          ],
          [
            "Avocat",
            [
              "Le droit de constituer conseil est prévu à l’article 55 lors de la garde à vue.",
              "L’article 63 prévoit l’intervention du conseil dans les conditions de l’interrogatoire en cas de délit flagrant.",
              "La Charte africaine garantit le droit à la défense et à l’assistance d’un défenseur."
            ]
          ]
        ],
        "piege": "Le CPP ne formule pas nécessairement, dans un article général unique, toute la présomption d’innocence : son fondement doit être recherché dans les garanties constitutionnelles et conventionnelles ainsi que dans les règles procédurales.",
        "refs": "Constitution du Sénégal, art. 9 ; Charte africaine des droits de l’homme et des peuples, art. 7, § 1, b) et c) ; Déclaration universelle des droits de l’homme, art. 11 ; CPP, art. 55, 63 et 414."
      }
    },
    {
      "t": "10. La liberté, la loyauté et l’administration de la preuve",
      "f": {
        "idee": "En matière pénale, les infractions peuvent en principe être établies par tout mode de preuve et le juge statue selon son intime conviction. Cette liberté est encadrée par le débat contradictoire, la régularité des actes et l’exigence de loyauté de la preuve.",
        "compare": [
          [
            "Règle",
            "Contenu",
            "Référence"
          ],
          [
            "Liberté de la preuve",
            "Tout mode de preuve sauf disposition contraire",
            "CPP, art. 414"
          ],
          [
            "Intime conviction",
            "Appréciation souveraine des éléments de preuve",
            "CPP, art. 414-415"
          ],
          [
            "Contradictoire",
            "Preuves produites aux débats et discutées devant le juge",
            "CPP, art. 414, al. 2"
          ],
          [
            "Procès-verbal",
            "Valeur déterminée par la régularité, la qualité de l’auteur et les règles spéciales",
            "CPP, art. 416 à 418"
          ]
        ],
        "blocs": [
          [
            "Confession et procès-verbal",
            [
              "L’aveu est apprécié librement et n’a pas de force obligatoire prédéterminée.",
              "Les procès-verbaux doivent respecter les conditions de forme et de compétence.",
              "Sauf disposition particulière, les procès-verbaux relatifs aux délits valent simples renseignements."
            ]
          ],
          [
            "Loyauté",
            [
              "La preuve ne doit pas être recueillie par des procédés illicites ou déloyaux.",
              "La recherche de la preuve ne doit pas provoquer artificiellement l’infraction.",
              "Les garanties prévues par la loi pour recueillir la preuve ne doivent pas être éludées."
            ]
          ]
        ],
        "piege": "La liberté de la preuve n’autorise pas les autorités à utiliser n’importe quel procédé : l’article 414 doit être lu avec les règles de légalité, de loyauté et de contradictoire.",
        "refs": "CPP, art. 414 à 420 ; art. 525 pour les contraventions."
      }
    },
    {
      "t": "11. La police administrative et la police judiciaire",
      "f": {
        "idee": "La distinction repose sur la finalité de l’activité. La police administrative est principalement préventive et protège l’ordre public ; la police judiciaire constate les infractions, rassemble les preuves et recherche leurs auteurs sous la direction des autorités judiciaires.",
        "compare": [
          [
            "Critère",
            "Police administrative",
            "Police judiciaire"
          ],
          [
            "Finalité",
            "Prévenir les atteintes à l’ordre public",
            "Rechercher et constater les infractions"
          ],
          [
            "Temporalité",
            "En principe avant la commission d’une infraction",
            "À la suite ou à l’occasion d’une infraction"
          ],
          [
            "Cadre",
            "Ordre public, sécurité, tranquillité",
            "CPP, direction et contrôle des autorités judiciaires"
          ]
        ],
        "blocs": [
          [
            "Police judiciaire",
            [
              "Elle constate les infractions à la loi pénale.",
              "Elle rassemble les preuves.",
              "Elle recherche les auteurs tant qu’une information n’est pas ouverte.",
              "Après ouverture de l’information, elle exécute les délégations et réquisitions des juridictions d’instruction."
            ]
          ],
          [
            "Fonction",
            [
              "Le terme peut désigner l’organisation des personnels ou l’activité exercée.",
              "Certains fonctionnaires spécialisés disposent de pouvoirs de police judiciaire déterminés par des textes particuliers."
            ]
          ]
        ],
        "piege": "Un même service peut exercer des fonctions différentes : il faut qualifier l’acte concret selon sa finalité plutôt que se fonder uniquement sur le statut de l’agent.",
        "refs": "CPP, art. 12 à 14 et 21. Cours UCAD, chapitre 2, section 1."
      }
    },
    {
      "t": "12. Les officiers et agents de police judiciaire",
      "f": {
        "idee": "Le CPP distingue les officiers de police judiciaire (OPJ), qui disposent de compétences procédurales propres, et les agents de police judiciaire (APJ), qui les secondent et accomplissent les missions prévues dans les limites de leurs attributions.",
        "compare": [
          [
            "Personnel",
            "Statut",
            "Attributions essentielles"
          ],
          [
            "OPJ",
            "Personnes énumérées ou désignées selon l’article 15",
            "Enquêtes, actes de police judiciaire et mesures légalement réservées"
          ],
          [
            "APJ",
            "Militaires de gendarmerie et membres des forces de police sans qualité d’OPJ",
            "Assistance, constatations et collecte de renseignements dans les limites de l’article 20"
          ],
          [
            "Agents spéciaux",
            "Fonctionnaires habilités par textes particuliers",
            "Pouvoirs limités à la matière et aux conditions prévues par ces textes"
          ]
        ],
        "blocs": [
          [
            "OPJ",
            [
              "La liste figure à l’article 15.",
              "Ils reçoivent les plaintes et dénonciations et procèdent aux enquêtes préliminaires.",
              "Ils exercent les pouvoirs prévus en matière de flagrance.",
              "Ils rendent compte au ministère public et transmettent les procès-verbaux conformément à l’article 18."
            ]
          ],
          [
            "APJ",
            [
              "Ils secondent les OPJ.",
              "Ils rendent compte à leurs chefs hiérarchiques.",
              "Ils constatent les infractions et recueillent des renseignements dans le cadre des textes qui leur sont propres.",
              "Les gendarmes APJ ne décident pas d’une garde à vue."
            ]
          ]
        ],
        "piege": "Ne pas attribuer à un APJ les pouvoirs que le CPP réserve expressément à l’OPJ, notamment la décision de garde à vue.",
        "refs": "CPP, art. 15 à 21."
      }
    },
    {
      "t": "13. La garde à vue et les garanties de la personne retenue",
      "f": {
        "idee": "La garde à vue est une mesure de contrainte décidée par un OPJ dans les conditions de l’article 55, sous le contrôle effectif du procureur de la République ou de son délégué. Le texte encadre les durées, la notification des motifs, l’information sur le droit à un avocat, l’examen médical et la traçabilité des actes.",
        "compare": [
          [
            "Situation",
            "Durée maximale de principe",
            "Référence"
          ],
          [
            "Rétention pour les nécessités des recherches visées aux articles 53-54",
            "24 heures",
            "CPP, art. 55, al. 1"
          ],
          [
            "Indices graves et concordants motivant l’inculpation",
            "Présentation au procureur dans un délai maximal de 48 heures",
            "CPP, art. 55, al. 2"
          ],
          [
            "Prorogation",
            "Nouveau délai de 48 heures sur autorisation écrite de l’autorité prévue par le texte",
            "CPP, art. 55"
          ]
        ],
        "blocs": [
          [
            "Garanties",
            [
              "La personne doit être informée des motifs de la mesure.",
              "Elle doit être informée du droit de constituer conseil.",
              "L’avocat peut communiquer confidentiellement avec elle dans les conditions de l’article 55.",
              "Un examen médical peut être ordonné ou demandé dans les conditions de l’article 56."
            ]
          ],
          [
            "Traçabilité et contrôle",
            [
              "Le registre de garde à vue est coté et paraphé par le parquet.",
              "Le procès-verbal indique les heures, les motifs, les interrogatoires et les repos.",
              "L’article 59 étend ces dispositions au délit flagrant et aux cas où la loi prévoit une peine d’emprisonnement."
            ]
          ]
        ],
        "piege": "Ne pas présenter les 24 heures et les 48 heures comme deux durées librement cumulables : elles correspondent à des hypothèses distinctes de l’article 55. Toute prorogation doit être autorisée et confirmée par écrit.",
        "refs": "CPP, art. 53 à 59, notamment art. 55 dans sa rédaction issue de la loi n° 2016-30 du 8 novembre 2016."
      }
    },
    {
      "t": "14. Le contrôle et la responsabilité de la police judiciaire",
      "f": {
        "idee": "La police judiciaire agit sous la direction du procureur de la République, sous la surveillance du procureur général et sous le contrôle de la chambre d’accusation. Celle-ci peut examiner les manquements des OPJ, leur adresser des observations, retirer temporairement ou définitivement leur qualité et transmettre le dossier au parquet général en cas d’infraction pénale.",
        "blocs": [
          [
            "Contrôle",
            [
              "Le procureur de la République dirige la police judiciaire.",
              "Le procureur général exerce une surveillance.",
              "La chambre d’accusation contrôle l’activité des OPJ.",
              "La chambre peut être saisie par le procureur général ou son président et peut se saisir d’office dans les conditions légales."
            ]
          ],
          [
            "Responsabilités",
            [
              "La responsabilité disciplinaire relève des autorités hiérarchiques compétentes.",
              "La responsabilité pénale peut être engagée si un OPJ commet une infraction.",
              "La chambre d’accusation peut retirer la qualité d’OPJ et transmettre le dossier au procureur général."
            ]
          ]
        ],
        "piege": "La chambre d’accusation ne prononce pas elle-même une condamnation pénale de l’OPJ par le seul exercice de son contrôle disciplinaire : elle peut transmettre le dossier aux fins de poursuites.",
        "refs": "CPP, art. 12-13, 59, 213 à 217 ; notamment art. 216. Le cours évoque également la responsabilité civile de droit commun."
      }
    },
    {
      "t": "15. Le ministère public : organisation et statut",
      "f": {
        "idee": "Le ministère public exerce l’action publique et requiert l’application de la loi. Il est organisé hiérarchiquement au sein des parquets. Ses magistrats sont soumis aux instructions écrites prévues par le CPP, mais conservent la liberté de leurs observations orales à l’audience.",
        "compare": [
          [
            "Caractère",
            "Signification",
            "Point de vigilance"
          ],
          [
            "Hiérarchie",
            "Autorité des supérieurs et instructions écrites",
            "CPP, art. 25, 28 et 29"
          ],
          [
            "Indivisibilité",
            "Les magistrats du même parquet représentent le ministère public",
            "À distinguer de la continuité de fonction des magistrats du siège"
          ],
          [
            "Liberté de parole",
            "Observations orales libres à l’audience",
            "La plume est soumise aux instructions, la parole reste libre"
          ],
          [
            "Irresponsabilité fonctionnelle",
            "Pas de dommages-intérêts du seul fait d’une poursuite suivie d’un acquittement",
            "N’exclut pas toute responsabilité pour faute personnelle ou infraction"
          ]
        ],
        "blocs": [
          [
            "Organisation",
            [
              "Le procureur de la République représente le parquet près la juridiction de première instance dans les conditions du CPP.",
              "Le procureur général représente le ministère public près la cour d’appel.",
              "Les substituts et délégués agissent dans le cadre des textes et des délégations applicables."
            ]
          ],
          [
            "Hiérarchie",
            [
              "Le ministre de la Justice peut dénoncer des infractions et enjoindre d’engager ou de faire engager des poursuites.",
              "Le procureur général a autorité sur les représentants du ministère public du ressort de la cour d’appel.",
              "Le magistrat du parquet prend des réquisitions écrites conformes aux instructions et développe librement ses observations orales."
            ]
          ]
        ],
        "piege": "Ne pas confondre le ministère public, partie poursuivante, et les magistrats du siège chargés de juger ou d’instruire. Les dénominations des juridictions doivent être vérifiées dans les textes d’organisation judiciaire les plus récents.",
        "refs": "CPP, art. 23 à 38, notamment art. 25, 28 et 29 ; loi organique n° 2017-10 du 17 janvier 2017 citée dans le cours."
      }
    },
    {
      "t": "16. Le juge d’instruction et la chambre d’accusation",
      "f": {
        "idee": "Le juge d’instruction conduit l’information judiciaire lorsqu’une enquête juridictionnelle est nécessaire. La chambre d’accusation constitue le second degré de l’instruction : elle connaît notamment des recours contre les ordonnances et contrôle la régularité de l’information et l’activité des OPJ.",
        "compare": [
          [
            "Organe",
            "Fonction",
            "Référence"
          ],
          [
            "Juge d’instruction",
            "Conduire les actes d’information et instruire les faits dont il est saisi",
            "CPP, art. 73-75 et suivants"
          ],
          [
            "OPJ délégué",
            "Exécuter les actes confiés par délégation judiciaire",
            "CPP, art. 142-144"
          ],
          [
            "Chambre d’accusation",
            "Contrôler la procédure, statuer sur les recours et contrôler les OPJ",
            "CPP, art. 185 à 217"
          ]
        ],
        "blocs": [
          [
            "Saisine et conduite de l’information",
            [
              "Le réquisitoire introductif saisit le juge des faits visés.",
              "Le parquet peut requérir des actes utiles par réquisitoire supplétif.",
              "Le juge peut motiver son refus d’accomplir un acte requis dans les conditions de l’article 73.",
              "L’article 74 confie au procureur, après avis du président du tribunal, la désignation du juge instructeur lorsqu’ils sont plusieurs."
            ]
          ],
          [
            "Chambre d’accusation",
            [
              "Elle est une section spéciale de la cour d’appel selon l’article 185.",
              "Elle statue sur les appels et la régularité de l’information.",
              "Elle contrôle l’activité des OPJ selon les articles 213 à 217.",
              "Elle exerce les compétences qui lui sont attribuées en matière de conflits et d’extradition."
            ]
          ]
        ],
        "piege": "Ne pas décrire le juge d’instruction comme totalement indépendant de tout encadrement : le CPP prévoit des mécanismes précis de saisine, de réquisition, de désignation et de contrôle.",
        "refs": "CPP, art. 73 à 77, 142 à 144 et 185 à 217. Le cours mentionne également la loi organique n° 2017-10."
      }
    },
    {
      "t": "17. Les investigations numériques dans le CPP sénégalais",
      "f": {
        "idee": "Les articles 90-1 à 90-19 du CPP, introduits par la loi n° 2016-30 puis modifiés notamment par la loi n° 2021-34, adaptent l’enquête et l’instruction aux systèmes et données informatiques : accès, copie, conservation, retrait, collecte en temps réel et interceptions.",
        "blocs": [
          [
            "Systèmes et données",
            [
              "L’article 90-1 assimile les mesures de copie, d’inaccessibilité et de retrait aux règles de saisie dans la mesure de leur compatibilité.",
              "Les articles 90-2 et 90-3 encadrent l’accès aux données et l’extension de recherches à d’autres systèmes accessibles.",
              "Les articles 90-6 à 90-8 organisent copie sous scellés, intégrité et conservation des données jusqu’à deux ans.",
              "L’article 90-9 permet les procédés techniques de restauration de données effacées, sous réserve de la loyauté."
            ]
          ],
          [
            "Accès et réquisitions",
            [
              "Les articles 90-4 et 90-5 permettent de requérir des informations techniques et certaines opérations sur les données.",
              "L’article 90-10 prévoit l’usage d’un logiciel à distance dans les conditions légales.",
              "Les articles 90-12 à 90-14 encadrent la communication de données, les réquisitions aux opérateurs et certaines mesures de retrait ou d’inaccessibilité de contenus."
            ]
          ],
          [
            "Interceptions",
            [
              "Les articles 90-15 à 90-18 encadrent l’interception, l’enregistrement, la transcription, l’intégrité et la conservation.",
              "L’article 90-16 fixe les cas et durées de l’interception, ainsi que des garanties particulières selon la personne concernée.",
              "L’article 90-19 prévoit une sanction pour le défaut injustifié d’exécution des mesures ordonnées."
            ]
          ]
        ],
        "piege": "Une investigation numérique n’autorise pas un accès illimité à n’importe quel système : il faut vérifier l’autorité compétente, la base légale, la nécessité, le périmètre de la mesure, les droits des tiers et, si des données se trouvent à l’étranger, les engagements internationaux applicables.",
        "refs": "CPP, art. 90-1 à 90-19 ; section créée par la loi n° 2016-30 du 8 novembre 2016 ; articles 90-16 et 90-19 modifiés par la loi n° 2021-34 du 23 juillet 2021."
      }
    },
    {
      "t": "18. La coopération juridique internationale contre la cybercriminalité",
      "f": {
        "idee": "La cybercriminalité dépasse souvent les frontières : l’infraction, l’auteur, les victimes, les serveurs et les preuves peuvent se trouver dans plusieurs États. Une réponse efficace suppose une coopération normative et judiciaire, notamment pour conserver et obtenir des preuves électroniques.",
        "blocs": [
          [
            "Instruments étudiés dans le cours",
            [
              "Le cours évoque les initiatives de l’UEMOA et de la CEDEAO, notamment la directive C/DIR/1/08/11 du 19 août 2011.",
              "La Convention de l’Union africaine sur la cybersécurité et la protection des données personnelles a été adoptée à Malabo le 27 juin 2014 ; le Sénégal l’a ratifiée le 3 août 2016 et a déposé l’instrument le 16 août 2016.",
              "Le Sénégal a adhéré à la Convention de Budapest le 16 décembre 2016 ; elle est entrée en vigueur pour le Sénégal le 1er avril 2017."
            ]
          ],
          [
            "Mise à jour internationale",
            [
              "La Convention des Nations Unies contre la cybercriminalité a été adoptée le 24 décembre 2024.",
              "Elle a été ouverte à la signature en octobre 2025.",
              "Au 26 décembre 2026, elle n’est pas encore entrée en vigueur : l’article 65 requiert le dépôt de quarante instruments."
            ]
          ]
        ],
        "piege": "Le passage du cours de 2014 indiquant qu’il n’existe pas de convention mondiale des Nations Unies contre la cybercriminalité est désormais dépassé : la Convention de l’ONU a été adoptée en 2024, même si elle n’est pas encore en vigueur.",
        "refs": "Convention de Malabo, adoptée le 27 juin 2014 ; état de ratification AU au 2 février 2026 ; Convention de Budapest du 23 novembre 2001 ; Convention des Nations Unies contre la cybercriminalité du 24 décembre 2024, art. 65 ; informations de statut vérifiées au 26 décembre 2026."
      }
    },
    {
      "t": "19. La coopération judiciaire : compétence, entraide et extradition",
      "f": {
        "idee": "La territorialité demeure un principe de rattachement important, mais la cybercriminalité peut produire des éléments constitutifs, des effets et des preuves dans plusieurs États. La coopération permet notamment l’extradition, l’entraide, la conservation et la communication de données, ainsi que l’exécution de mesures d’investigation dans le respect des engagements internationaux.",
        "blocs": [
          [
            "Compétence",
            [
              "L’utilisation d’Internet peut disperser les éléments de l’infraction dans plusieurs territoires.",
              "Les risques de conflits positifs de compétence justifient la coordination et l’harmonisation.",
              "La théorie de l’accessibilité des contenus mentionnée dans le cours est issue de jurisprudences françaises et ne doit pas être présentée comme une règle sénégalaise automatiquement applicable."
            ]
          ],
          [
            "Convention de Budapest",
            [
              "L’article 24 organise les conditions de l’extradition entre Parties.",
              "L’article 24, paragraphe 6, prévoit un mécanisme de remise de l’affaire aux autorités compétentes aux fins de poursuites dans certaines hypothèses de refus d’extradition.",
              "L’article 25, paragraphe 3, permet, en cas d’urgence, les communications rapides si elles offrent des conditions suffisantes de sécurité et d’authentification.",
              "Les mécanismes de coopération s’articulent avec les mesures de conservation, de recherche, de saisie et d’interception des preuves électroniques."
            ]
          ]
        ],
        "piege": "Ne pas transformer une solution française de compétence fondée sur l’accessibilité d’un contenu en règle de compétence universelle applicable au Sénégal.",
        "refs": "Convention de Budapest, art. 24, 25 et 35 ; Convention ONU contre la cybercriminalité, art. 65 ; cours de procédure pénale appliquée au numérique, chapitre II."
      }
    },
    {
      "t": "20. La preuve électronique et les précautions procédurales",
      "f": {
        "idee": "La preuve électronique est exposée aux risques de volatilité, d’effacement, de modification et de dispersion géographique. Sa collecte doit être autorisée par les textes, préservée dans son intégrité, documentée et soumise au débat contradictoire.",
        "blocs": [
          [
            "Précautions techniques et juridiques",
            [
              "Identifier le système, les données visées et la compétence de l’autorité requérante.",
              "Préserver l’intégrité des données et conserver les copies selon les dispositions du CPP.",
              "Tracer les opérations, les horaires, les supports, les scellés et les personnes intervenues.",
              "Respecter les secrets protégés, les droits de la défense et la loyauté de la preuve."
            ]
          ],
          [
            "Dimension transfrontière",
            [
              "Distinguer l’accès légal à un système national de l’obtention de données détenues dans un autre État.",
              "Pour des données situées à l’étranger, respecter les conditions d’accès des engagements internationaux en vigueur.",
              "Utiliser l’entraide et les mécanismes de conservation rapide lorsque les données risquent de disparaître."
            ]
          ]
        ],
        "piege": "Une capture d’écran ou un export de données ne suffit pas nécessairement à démontrer à lui seul l’origine, l’intégrité et l’imputabilité de la preuve : il faut examiner les conditions de collecte et de conservation.",
        "refs": "CPP, art. 90-1 à 90-12 et 414 à 418 ; Convention de Budapest, art. 25 ; Convention ONU contre la cybercriminalité, adoptée le 24 décembre 2024."
      }
    }
  ],
  "cartes": [
    [
      "Fondements",
      "Quel est l’objet principal de la procédure pénale ?",
      "L’action publique pour l’application des peines.",
      "CPP, art. 1"
    ],
    [
      "Fondements",
      "Quel est l’objet accessoire de la procédure pénale ?",
      "L’action civile en réparation du dommage causé par l’infraction.",
      "CPP, art. 2"
    ],
    [
      "Action publique",
      "Qui met en mouvement et exerce l’action publique ?",
      "Les magistrats ou fonctionnaires auxquels la loi confie cette mission.",
      "CPP, art. 1"
    ],
    [
      "Action publique",
      "Quel est le rôle du ministère public ?",
      "Exercer l’action publique et requérir l’application de la loi.",
      "CPP, art. 23"
    ],
    [
      "Action publique",
      "Quel pouvoir le procureur exerce-t-il à la réception d’une plainte ?",
      "Il apprécie la suite à lui donner.",
      "CPP, art. 32"
    ],
    [
      "Action publique",
      "Le classement sans suite est-il un jugement de relaxe ?",
      "Non. C’est une décision d’orientation du parquet, non une décision juridictionnelle sur la culpabilité.",
      "CPP, art. 32 ; cours UCAD"
    ],
    [
      "Médiation",
      "À quel moment le procureur peut-il recourir à la médiation pénale ?",
      "Avant la décision sur l’action publique et avec l’accord des parties.",
      "CPP, art. 32"
    ],
    [
      "Médiation",
      "Quels sont les objectifs légaux de la médiation pénale ?",
      "Réparer le dommage, mettre fin au trouble résultant de l’infraction et contribuer au reclassement de l’auteur.",
      "CPP, art. 32"
    ],
    [
      "Médiation",
      "Dans quel délai la tentative de médiation doit-elle intervenir après la saisine du médiateur ?",
      "Dans les quinze jours.",
      "CPP, art. 32"
    ],
    [
      "Action civile",
      "Qui peut exercer l’action civile ?",
      "Toute personne ayant personnellement souffert du dommage directement causé par l’infraction.",
      "CPP, art. 2"
    ],
    [
      "Action civile",
      "Quels types de dommages peuvent être réparés devant la juridiction répressive ?",
      "Les dommages matériels, corporels ou moraux découlant des faits poursuivis.",
      "CPP, art. 3"
    ],
    [
      "Action civile",
      "Que prévoit la règle du criminel qui tient le civil en l’état ?",
      "Le juge civil sursoit lorsque l’action publique relative aux mêmes faits est mise en mouvement.",
      "CPP, art. 4"
    ],
    [
      "Action civile",
      "Quelle est la portée de l’article 5 CPP ?",
      "Celui qui a exercé son action devant le juge civil ne peut ensuite la porter devant le juge répressif, sauf exception prévue par le texte.",
      "CPP, art. 5"
    ],
    [
      "Prescription",
      "Quel est le délai de prescription de l’action publique en matière criminelle ?",
      "Dix années révolues, sous réserve des règles d’interruption, de suspension et des crimes imprescriptibles visés par la loi.",
      "CPP, art. 7"
    ],
    [
      "Prescription",
      "Quel est le délai de prescription de principe des délits ?",
      "Trois années révolues.",
      "CPP, art. 8"
    ],
    [
      "Prescription",
      "Quel est le délai de prescription de principe des contraventions ?",
      "Une année révolue.",
      "CPP, art. 9"
    ],
    [
      "Prescription",
      "Quels délits ont un délai de prescription de sept ans selon l’article 8 consolidé ?",
      "Détournement, soustraction et escroquerie portant sur les deniers publics, blanchiment de capitaux et financement du terrorisme.",
      "CPP, art. 8, rédaction loi n° 2021-34"
    ],
    [
      "Extinction",
      "Quelles causes d’extinction sont énumérées par l’article 6 CPP ?",
      "Mort du prévenu, prescription, amnistie, abrogation de la loi pénale et chose jugée.",
      "CPP, art. 6"
    ],
    [
      "Extinction",
      "La transaction éteint-elle toujours l’action publique ?",
      "Non. Elle ne l’éteint que lorsque la loi le prévoit expressément.",
      "CPP, art. 6"
    ],
    [
      "Extinction",
      "Le retrait de plainte éteint-il toujours l’action publique ?",
      "Non. Seulement lorsque la plainte constitue une condition nécessaire de la poursuite.",
      "CPP, art. 6"
    ],
    [
      "Preuve",
      "Quelle règle pose l’article 414 CPP ?",
      "Les infractions peuvent en principe être établies par tout mode de preuve et le juge décide d’après son intime conviction.",
      "CPP, art. 414"
    ],
    [
      "Preuve",
      "Quelle exigence impose le second alinéa de l’article 414 ?",
      "La preuve doit avoir été apportée au cours des débats et discutée devant le juge.",
      "CPP, art. 414, al. 2"
    ],
    [
      "Preuve",
      "Comment le juge apprécie-t-il l’aveu en matière pénale ?",
      "Comme tout élément de preuve, librement.",
      "CPP, art. 415"
    ],
    [
      "Preuve",
      "Quelle valeur ont en principe les procès-verbaux constatant les délits ?",
      "Ils valent simples renseignements, sauf disposition légale spéciale.",
      "CPP, art. 417"
    ],
    [
      "Police judiciaire",
      "Sous la direction de qui la police judiciaire est-elle exercée ?",
      "Sous la direction du procureur de la République.",
      "CPP, art. 12"
    ],
    [
      "Police judiciaire",
      "Qui surveille et qui contrôle la police judiciaire ?",
      "Le procureur général la surveille et la chambre d’accusation la contrôle.",
      "CPP, art. 13"
    ],
    [
      "Police judiciaire",
      "Quel est l’objet principal de la police judiciaire ?",
      "Rechercher et constater les infractions, rassembler les preuves et rechercher les auteurs.",
      "CPP, art. 14"
    ],
    [
      "OPJ",
      "Quels personnels sont énumérés à l’article 15 comme OPJ ?",
      "Les officiers de gendarmerie, certains sous-officiers commandants de brigade, commissaires et officiers de police ainsi que les personnels nommément désignés selon le texte.",
      "CPP, art. 15"
    ],
    [
      "APJ",
      "Quels personnels sont APJ lorsqu’ils n’ont pas qualité d’OPJ ?",
      "Les militaires de la gendarmerie et les membres des forces de police.",
      "CPP, art. 19"
    ],
    [
      "APJ",
      "Les APJ gendarmes peuvent-ils décider une garde à vue ?",
      "Non.",
      "CPP, art. 20"
    ],
    [
      "OPJ",
      "Quel article impose aux OPJ d’informer sans délai le parquet des infractions connues ?",
      "L’article 18.",
      "CPP, art. 18"
    ],
    [
      "Garde à vue",
      "Quelle est la durée prévue à l’article 55 pour la rétention initiale dans l’hypothèse du premier alinéa ?",
      "Vingt-quatre heures au maximum.",
      "CPP, art. 55, al. 1"
    ],
    [
      "Garde à vue",
      "Quelle durée maximale de présentation au procureur est prévue en présence d’indices graves et concordants ?",
      "Quarante-huit heures, sous les conditions de l’article 55.",
      "CPP, art. 55, al. 2"
    ],
    [
      "Garde à vue",
      "Une prorogation de garde à vue est-elle libre ?",
      "Non. Un nouveau délai de 48 heures suppose l’autorisation de l’autorité prévue et une confirmation écrite.",
      "CPP, art. 55"
    ],
    [
      "Garde à vue",
      "Quel droit l’OPJ doit-il notifier à la personne interpellée ?",
      "Le droit de constituer conseil parmi les avocats inscrits au tableau ou admis au stage.",
      "CPP, art. 55"
    ],
    [
      "Flagrance",
      "Quel délai minimal doit accorder le tribunal si le prévenu demande un délai pour préparer sa défense ?",
      "Au moins trois jours.",
      "CPP, art. 384"
    ],
    [
      "Ministère public",
      "Que prévoit le principe de la liberté de parole du parquet ?",
      "Le magistrat prend des réquisitions écrites conformes aux instructions, mais développe librement ses observations orales à l’audience.",
      "CPP, art. 25"
    ],
    [
      "Ministère public",
      "Quel pouvoir le ministre de la Justice tient-il de l’article 28 ?",
      "Dénoncer les infractions au procureur général et lui enjoindre d’engager ou de faire engager les poursuites ou de saisir la juridiction de réquisitions écrites.",
      "CPP, art. 28"
    ],
    [
      "Instruction",
      "Qui désigne le juge d’instruction lorsqu’il y en a plusieurs dans le tribunal ?",
      "Le procureur de la République, après avis du président du tribunal.",
      "CPP, art. 74"
    ],
    [
      "Instruction",
      "Quel acte permet au juge d’instruction de déléguer des actes à un OPJ ?",
      "La délégation judiciaire dans le cadre de la commission rogatoire, selon les textes.",
      "CPP, art. 142-144"
    ],
    [
      "Cybercriminalité",
      "Quand le Sénégal a-t-il adhéré à la Convention de Budapest ?",
      "Le 16 décembre 2016 ; entrée en vigueur pour le Sénégal le 1er avril 2017.",
      "Convention de Budapest, statut du Sénégal"
    ],
    [
      "Cybercriminalité",
      "Quand la Convention de Malabo a-t-elle été ratifiée par le Sénégal ?",
      "Le 3 août 2016, avec dépôt le 16 août 2016.",
      "Union africaine, état au 2 février 2026"
    ],
    [
      "Cybercriminalité",
      "Quel texte du CPP prévoit les investigations sur les systèmes et données informatiques ?",
      "Les articles 90-1 à 90-19.",
      "CPP, art. 90-1 à 90-19"
    ],
    [
      "Cybercriminalité",
      "Quelle durée maximale de conservation peut être ordonnée pour préserver l’intégrité de données informatiques archivées ?",
      "Jusqu’à deux ans.",
      "CPP, art. 90-8"
    ],
    [
      "Cybercriminalité",
      "Quelle précaution est posée pour l’accès à des données situées hors du territoire national ?",
      "Le recueil doit respecter les conditions d’accès prévues par les engagements internationaux en vigueur.",
      "CPP, art. 90-2"
    ],
    [
      "Cybercriminalité",
      "Quelle exigence encadre la restauration de données effacées ?",
      "Le respect du principe de loyauté de la preuve.",
      "CPP, art. 90-9"
    ],
    [
      "Cybercriminalité",
      "Quel texte permet une conservation rapide de données dans la coopération cyber ?",
      "La Convention de Budapest, notamment son dispositif de conservation et d’entraide ; en droit interne, CPP art. 90-8.",
      "Convention de Budapest ; CPP, art. 90-8"
    ],
    [
      "Cybercriminalité",
      "La Convention ONU contre la cybercriminalité est-elle en vigueur au 26 décembre 2026 ?",
      "Non. Son entrée en vigueur nécessite le dépôt de quarante instruments selon l’article 65.",
      "Convention ONU contre la cybercriminalité, art. 65"
    ],
    [
      "Cybercriminalité",
      "Les arrêts français Faurisson et Yahoo sont-ils des précédents obligatoires pour les juridictions sénégalaises ?",
      "Non. Le cours les utilise comme illustrations comparatives de difficultés de compétence en ligne.",
      "Cours appliqué au numérique, chap. II"
    ],
    [
      "Cybercriminalité",
      "Quel principe de la Convention de Budapest est associé au refus d’extradition dans certaines circonstances ?",
      "Le mécanisme de soumission de l’affaire aux autorités compétentes aux fins de poursuites, dans les conditions de l’article 24, § 6.",
      "Convention de Budapest, art. 24, § 6"
    ],
    [
      "Cybercriminalité",
      "Quelle modalité rapide d’entraide l’article 25, § 3, de Budapest autorise-t-il en urgence ?",
      "Les moyens rapides de communication offrant des garanties suffisantes de sécurité et d’authentification.",
      "Convention de Budapest, art. 25, § 3"
    ],
    [
      "Cybercriminalité",
      "Quels acteurs spécialisés le cours propose-t-il de renforcer ?",
      "La police spécialisée en cybercriminalité et les magistrats spécialisés, avec des moyens matériels et logistiques adaptés.",
      "Cours appliqué au numérique, conclusion"
    ]
  ],
  "quiz": [
    [
      "Quelle est la finalité de l’action publique ?",
      [
        "L’application des peines",
        "La réparation de tout dommage civil",
        "La protection exclusive des intérêts privés",
        "La fixation des dommages-intérêts contractuels"
      ],
      "L’article 1er définit l’action publique comme l’action pour l’application des peines.",
      1
    ],
    [
      "Quel article donne la définition de l’action civile en réparation du dommage directement causé par l’infraction ?",
      [
        "L’article 2 CPP",
        "L’article 12 CPP",
        "L’article 55 CPP",
        "L’article 414 CPP"
      ],
      "L’article 2 détermine les titulaires de l’action civile et son lien avec le dommage directement causé par l’infraction.",
      1
    ],
    [
      "Quel est le délai de prescription de l’action publique en matière criminelle ?",
      [
        "Dix ans",
        "Trois ans",
        "Un an",
        "Sept ans dans tous les cas"
      ],
      "L’article 7 fixe en principe dix années révolues pour les crimes, sous réserve des règles d’interruption, de suspension et d’imprescriptibilité prévues.",
      1
    ],
    [
      "Quel est le délai de prescription de principe des délits ?",
      [
        "Trois ans",
        "Dix ans",
        "Un an",
        "Deux ans"
      ],
      "L’article 8 fixe le délai de principe à trois années révolues.",
      1
    ],
    [
      "Quel est le délai de prescription de principe des contraventions ?",
      [
        "Un an",
        "Trois ans",
        "Dix ans",
        "Sept ans"
      ],
      "L’article 9 prévoit une année révolue.",
      1
    ],
    [
      "Quel est l’objet de l’action civile ?",
      [
        "La réparation du dommage personnel et directement causé par l’infraction",
        "L’application de la peine au nom de la société",
        "La conduite de l’enquête préliminaire",
        "La désignation du juge d’instruction"
      ],
      "L’action civile appartient à ceux qui ont personnellement souffert du dommage directement causé par l’infraction.",
      1
    ],
    [
      "Quel article pose la liberté de la preuve pénale et l’intime conviction ?",
      [
        "L’article 414 CPP",
        "L’article 32 CPP",
        "L’article 55 CPP",
        "L’article 185 CPP"
      ],
      "L’article 414 prévoit la preuve par tout mode de preuve et la décision selon l’intime conviction.",
      1
    ],
    [
      "Qui dirige la police judiciaire ?",
      [
        "Le procureur de la République",
        "Le président du tribunal civil",
        "Le bâtonnier",
        "Le ministre chargé des Finances"
      ],
      "Selon l’article 12, la police judiciaire est exercée sous la direction du procureur de la République.",
      1
    ],
    [
      "Qui exerce la surveillance de la police judiciaire dans le ressort de la cour d’appel ?",
      [
        "Le procureur général",
        "Le greffier en chef",
        "Le président du tribunal de commerce",
        "Le médiateur pénal"
      ],
      "L’article 13 confie la surveillance au procureur général et le contrôle à la chambre d’accusation.",
      1
    ],
    [
      "Les APJ peuvent-ils décider d’une garde à vue ?",
      [
        "Non, le CPP réserve cette décision à l’OPJ",
        "Oui, toujours",
        "Oui, après accord du témoin",
        "Oui, s’ils sont gendarmes"
      ],
      "L’article 20 précise que les gendarmes ayant qualité d’APJ n’ont pas compétence pour décider une garde à vue.",
      1
    ],
    [
      "Quelle est la durée minimale du délai de défense de l’article 384 ?",
      [
        "Trois jours",
        "Vingt-quatre heures",
        "Huit jours",
        "Quinze jours"
      ],
      "À la demande du prévenu, le tribunal doit accorder au moins trois jours.",
      1
    ],
    [
      "Quel article organise la médiation pénale ?",
      [
        "L’article 32 CPP",
        "L’article 7 CPP",
        "L’article 142 CPP",
        "L’article 414 CPP"
      ],
      "L’article 32 permet au procureur de soumettre l’affaire à la médiation avant la décision sur l’action publique, avec l’accord des parties.",
      1
    ],
    [
      "Quel instrument a été adopté à Malabo le 27 juin 2014 ?",
      [
        "La Convention de l’Union africaine sur la cybersécurité et la protection des données personnelles",
        "La Convention de Budapest",
        "La Convention ONU contre la cybercriminalité",
        "La directive UEMOA sur la garde à vue"
      ],
      "La Convention de Malabo a été adoptée par l’Union africaine le 27 juin 2014.",
      1
    ],
    [
      "Quand le Sénégal a-t-il adhéré à la Convention de Budapest ?",
      [
        "Le 16 décembre 2016",
        "Le 27 juin 2014",
        "Le 24 décembre 2024",
        "Le 1er juillet 2004"
      ],
      "Le Sénégal a déposé son instrument d’adhésion le 16 décembre 2016 ; la Convention est entrée en vigueur pour lui le 1er avril 2017.",
      1
    ],
    [
      "Les articles 90-1 à 90-19 du CPP portent principalement sur :",
      [
        "Les investigations au moyen des technologies de l’information et de la communication",
        "La compétence des tribunaux de commerce",
        "La prescription des crimes",
        "La procédure de divorce"
      ],
      "La section créée par la loi n° 2016-30 organise les investigations informatiques et les interceptions électroniques.",
      1
    ],
    [
      "Quelle loi a modifié l’article 8 CPP pour fixer les délais spéciaux de sept ans énumérés ?",
      [
        "La loi n° 2021-34 du 23 juillet 2021",
        "La loi n° 2016-30 du 8 novembre 2016",
        "La loi n° 2000-39 du 29 décembre 2000",
        "La loi n° 2023-14 du 2 août 2023"
      ],
      "La note de consolidation précise que l’article 8 est dans sa rédaction issue de la loi n° 2021-34.",
      2
    ],
    [
      "Quelle catégorie d’infractions est visée par le délai de sept ans de l’article 8 CPP ?",
      [
        "Le détournement, la soustraction et l’escroquerie portant sur les deniers publics, le blanchiment et le financement du terrorisme",
        "Tous les délits contre les personnes",
        "Toutes les infractions commises par voie informatique",
        "Toute infraction commise en bande"
      ],
      "L’article 8 énumère limitativement ces catégories dans la version transmise.",
      2
    ],
    [
      "Dans quelles conditions le procureur peut-il recourir à la médiation pénale ?",
      [
        "Avant sa décision sur l’action publique et avec l’accord des parties",
        "Après une condamnation définitive",
        "Sans informer les parties",
        "Uniquement sur décision du juge d’instruction"
      ],
      "C’est la formulation du début de l’article 32.",
      2
    ],
    [
      "Quelle est la conséquence de l’article 4 CPP lorsque le juge civil est saisi et que l’action publique est mise en mouvement ?",
      [
        "Le juge civil sursoit à statuer dans les conditions prévues",
        "Le juge civil prononce automatiquement la relaxe",
        "Le juge pénal devient automatiquement incompétent",
        "La plainte est réputée retirée"
      ],
      "L’article 4 organise le sursis du juge civil tant qu’il n’a pas été définitivement statué sur l’action publique.",
      2
    ],
    [
      "Quel est l’effet du retrait de plainte sur l’action publique ?",
      [
        "Il ne l’éteint que si la plainte est une condition nécessaire des poursuites",
        "Il l’éteint toujours",
        "Il suspend toujours la prescription",
        "Il entraîne toujours un non-lieu"
      ],
      "L’article 6 prévoit cette condition expresse.",
      2
    ],
    [
      "Que prévoit l’article 55 CPP en matière d’avocat ?",
      [
        "L’OPJ informe la personne interpellée de son droit de constituer conseil et en fait mention au procès-verbal",
        "L’avocat doit être choisi par le procureur",
        "La présence de l’avocat est interdite en garde à vue",
        "L’avocat ne peut communiquer avec la personne"
      ],
      "Le droit de constituer conseil et sa traçabilité dans le procès-verbal sont prévus à l’article 55.",
      2
    ],
    [
      "Quelle autorité contrôle effectivement la garde à vue ?",
      [
        "Le procureur de la République, son délégué ou l’autorité légalement prévue",
        "Le président de la cour d’appel seul",
        "Le greffier",
        "Le témoin principal"
      ],
      "L’article 55 prévoit le contrôle effectif du parquet ou de l’autorité mentionnée dans le texte.",
      2
    ],
    [
      "Quelle règle de l’article 414 impose le contradictoire dans l’administration de la preuve ?",
      [
        "Le juge ne peut fonder sa décision que sur les preuves apportées aux débats et discutées devant lui",
        "Tout aveu vaut preuve absolue",
        "Les procès-verbaux font toujours foi jusqu’à inscription de faux",
        "La preuve écrite est toujours exigée"
      ],
      "Le second alinéa de l’article 414 consacre cette garantie.",
      2
    ],
    [
      "Que peut faire la chambre d’accusation à l’égard d’un OPJ dans le cadre des articles 213 à 216 ?",
      [
        "Lui adresser des observations ou retirer temporairement ou définitivement sa qualité d’OPJ",
        "Prononcer elle-même toute peine criminelle",
        "Nommer le procureur général",
        "Annuler toute enquête sans examen"
      ],
      "L’article 216 prévoit les observations et le retrait de la qualité d’OPJ, ainsi que la transmission au parquet général si une infraction est relevée.",
      2
    ],
    [
      "Selon l’article 74 CPP, qui désigne le juge d’instruction lorsqu’ils sont plusieurs ?",
      [
        "Le procureur de la République après avis du président du tribunal",
        "Le ministre des Finances",
        "Le président de la chambre d’accusation seul",
        "La partie civile"
      ],
      "C’est la règle de l’article 74 dans le texte consolidé fourni.",
      2
    ],
    [
      "Quelle limite encadre le juge d’instruction lorsqu’il délègue des actes à un OPJ ?",
      [
        "La délégation doit viser les actes d’information rattachés à l’infraction et respecter la compétence territoriale, sous réserve des cas légaux",
        "L’OPJ peut décider librement de toute poursuite nouvelle",
        "La délégation permet d’instruire tout fait sans rapport",
        "La délégation supprime le contrôle judiciaire"
      ],
      "Les articles 142 et 143 encadrent la délégation et limitent les actes à ceux se rattachant à l’infraction visée.",
      2
    ],
    [
      "Quel est le délai maximum de conservation prévu à l’article 90-8 pour protéger l’intégrité des données ?",
      [
        "Deux ans",
        "Trois mois",
        "Quarante-huit heures",
        "Dix ans"
      ],
      "L’article 90-8 permet une injonction de conservation pendant une durée maximale de deux ans.",
      2
    ],
    [
      "Quelle exigence encadre les outils de restauration de données effacées ?",
      [
        "La loyauté de la preuve",
        "La seule autorisation de la victime",
        "La publicité des opérations",
        "L’accord du fournisseur uniquement"
      ],
      "L’article 90-9 subordonne l’usage des procédés techniques au respect du principe de loyauté.",
      2
    ],
    [
      "Que prévoit l’article 90-2 pour des données accessibles depuis un système situé au Sénégal mais stockées à l’étranger ?",
      [
        "Le recueil est soumis aux conditions d’accès prévues par les engagements internationaux en vigueur",
        "Les données peuvent toujours être saisies sans formalité",
        "La compétence sénégalaise est automatiquement exclue",
        "Les données sont présumées publiques"
      ],
      "L’article 90-2 réserve expressément les conditions d’accès des engagements internationaux en vigueur.",
      2
    ],
    [
      "Quel mécanisme la Convention de Budapest prévoit-elle à l’article 24, paragraphe 6 ?",
      [
        "Dans certains cas de refus d’extradition, soumettre l’affaire aux autorités compétentes aux fins de poursuites",
        "Exclure toute poursuite nationale",
        "Interdire toute extradition entre Parties",
        "Autoriser toute collecte de données sans contrôle"
      ],
      "L’article 24, paragraphe 6, instaure un mécanisme de soumission de l’affaire aux autorités compétentes dans les hypothèses qu’il vise.",
      2
    ],
    [
      "Que permet l’article 25, paragraphe 3, de la Convention de Budapest en cas d’urgence ?",
      [
        "L’usage de moyens rapides de communication assurant sécurité et authentification",
        "Une extradition sans demande formelle dans tous les cas",
        "La suppression des garanties de preuve",
        "La compétence automatique du pays hébergeant le serveur"
      ],
      "L’article permet l’envoi et la réponse aux demandes par des moyens rapides qui garantissent sécurité et authentification.",
      2
    ],
    [
      "Quel est le statut de la Convention des Nations Unies contre la cybercriminalité au 26 décembre 2026 ?",
      [
        "Adoptée en 2024, ouverte à la signature en 2025 mais non encore en vigueur",
        "En vigueur depuis 2024",
        "Abrogée en 2025",
        "Entrée en vigueur pour tous les États en octobre 2025"
      ],
      "L’article 65 prévoit une entrée en vigueur après le dépôt du quarantième instrument ; le dépositaire signale qu’elle n’est pas encore en vigueur à la date de référence.",
      2
    ],
    [
      "Une donnée numérique est hébergée à l’étranger. Quelle démarche est à privilégier ?",
      [
        "Vérifier les engagements internationaux applicables et recourir à la coopération judiciaire pour obtenir la donnée",
        "Accéder systématiquement au serveur sans formalité",
        "Présumer que le lieu du serveur n’a aucune importance",
        "Écarter la preuve sans autre examen"
      ],
      "L’article 90-2 et les conventions de coopération imposent de tenir compte des conditions internationales d’accès.",
      3
    ],
    [
      "Une preuve numérique est copiée. Quel ensemble d’éléments doit être documenté ?",
      [
        "L’autorité, le périmètre, les opérations, l’intégrité, les supports et les scellés",
        "Seulement le nom du technicien",
        "Seulement une capture d’écran imprimée",
        "Le seul résultat final sans méthode"
      ],
      "La fiabilité de la preuve dépend notamment de la traçabilité et de l’intégrité, à articuler avec les articles 90-6, 90-7 et 414 CPP.",
      3
    ],
    [
      "Un OPJ souhaite installer un logiciel à distance dans le système informatique du mis en cause. Quel texte doit-il examiner ?",
      [
        "L’article 90-10 CPP",
        "L’article 2 CPP",
        "L’article 384 CPP",
        "L’article 185 CPP"
      ],
      "L’article 90-10 vise l’utilisation d’un logiciel à distance et précise les conditions selon lesquelles le juge ou l’OPJ peut procéder.",
      3
    ],
    [
      "Une perquisition numérique doit être étendue à un autre système accessible depuis le système initial. Quelle condition est expressément prévue ?",
      [
        "L’extension doit être nécessaire à la manifestation de la vérité et répondre aux conditions de l’article 90-3",
        "Elle est toujours automatique",
        "Elle dépend seulement du consentement du fournisseur",
        "Elle est autorisée uniquement en matière contraventionnelle"
      ],
      "L’article 90-3 encadre l’extension par la nécessité pour la manifestation de la vérité et des critères de proportionnalité ou de risque de perte des preuves.",
      3
    ],
    [
      "Un contenu manifestement illicite doit être rendu inaccessible. Quels textes peuvent être mobilisés dans le CPP fourni ?",
      [
        "Les articles 90-13 et 90-14 dans les conditions qu’ils prévoient",
        "Uniquement l’article 6",
        "Uniquement l’article 414",
        "L’article 185"
      ],
      "Les articles 90-13 et 90-14 organisent certaines notifications et réquisitions de retrait ou de blocage de contenus.",
      3
    ],
    [
      "Une partie invoque l’arrêt français Faurisson pour établir à lui seul la compétence sénégalaise. Quelle réponse est la plus exacte ?",
      [
        "Cet arrêt est une illustration de droit comparé et ne suffit pas à établir une règle sénégalaise de compétence",
        "L’arrêt lie automatiquement les juridictions sénégalaises",
        "La compétence est toujours fondée sur l’accessibilité mondiale",
        "Les juridictions sénégalaises sont automatiquement compétentes dès qu’un site est visible"
      ],
      "Le cours présente Faurisson et Yahoo comme des exemples français. Le rattachement doit être apprécié au regard des règles applicables au Sénégal et des circonstances.",
      3
    ],
    [
      "Quelle différence faut-il faire entre conservation rapide et communication de données ?",
      [
        "La conservation protège temporairement l’intégrité de données existantes ; la communication consiste à les remettre à l’autorité selon une base légale",
        "Ce sont des synonymes exacts",
        "La conservation supprime les données",
        "La communication ne concerne jamais les fournisseurs"
      ],
      "Le CPP et les instruments internationaux distinguent les mesures de préservation des obligations de communiquer des informations ou données.",
      3
    ],
    [
      "Une médiation pénale échoue. Quelle suite le CPP prévoit-il ?",
      [
        "Le médiateur transmet son rapport et le procureur apprécie l’opportunité d’engager les poursuites",
        "L’affaire est automatiquement classée",
        "Le juge doit automatiquement condamner l’auteur",
        "La victime perd toute action civile"
      ],
      "L’article 32 laisse au procureur l’appréciation de l’engagement des poursuites après échec.",
      3
    ],
    [
      "Quelle est la portée exacte de la liberté de la preuve ?",
      [
        "Elle permet divers modes de preuve mais reste encadrée par la légalité, la loyauté et le contradictoire",
        "Elle autorise toute provocation policière",
        "Elle supprime le droit de discuter les preuves",
        "Elle donne une valeur absolue à l’aveu"
      ],
      "La liberté de la preuve ne dispense pas de respecter les règles de régularité et les garanties du procès.",
      3
    ],
    [
      "Quel est le risque majeur d’une compétence fondée sans nuance sur la simple accessibilité d’un contenu en ligne ?",
      [
        "La multiplication des conflits positifs de compétence entre États",
        "La disparition de toute compétence territoriale",
        "L’impossibilité de collecter une preuve",
        "L’extinction automatique de l’action publique"
      ],
      "Le cours souligne le risque de conflits positifs lorsque plusieurs États retiennent un rattachement large fondé sur l’accessibilité.",
      3
    ],
    [
      "Que faut-il signaler à propos de la version consolidée du CPP remise pour le travail ?",
      [
        "Elle est une compilation d’étude, vérifiée au 24 décembre 2026, qui n’intègre pas le projet de loi n° 18/2026 mentionné comme renvoyé en commission",
        "Elle est le Journal officiel authentique et définitif",
        "Elle intègre déjà le projet n° 18/2026",
        "Elle ne comporte aucune réserve de consolidation"
      ],
      "La note de consolidation précise sa nature documentaire, la limite de consolidation et l’absence d’intégration du projet de loi de 2026.",
      3
    ]
  ],
  "cas": {
    "titre": "Cas principal – Investigation numérique transfrontière et droits de la défense",
    "enonce": "Une société établie à Dakar découvre une intrusion dans son système informatique. Des données d’identification et des échanges sont accessibles depuis un poste situé au Sénégal, mais une partie des journaux est conservée sur un serveur à l’étranger. Le parquet est saisi. L’OPJ envisage une mesure de garde à vue d’un suspect, tandis que le juge d’instruction est saisi de l’affaire et ordonne la conservation de certaines données. Le suspect conteste les conditions de collecte et demande l’accès aux éléments utilisés contre lui.",
    "question": "Comment organiser l’enquête et l’instruction en respectant les règles de compétence, les garanties de la personne suspectée et les exigences applicables à la preuve électronique ?",
    "etapes": [
      [
        "Qualification des faits",
        "Les faits évoquent une atteinte à un système informatique et la collecte de preuves numériques. La qualification pénale exacte doit être déterminée à partir des incriminations du droit pénal spécial, qui ne sont pas détaillées dans les documents de cours remis."
      ],
      [
        "Problème de droit",
        "Il faut déterminer les pouvoirs respectifs du parquet, de l’OPJ et du juge d’instruction, les conditions d’accès aux données stockées à l’étranger, la régularité de la garde à vue et la valeur des preuves numériques contestées."
      ],
      [
        "Règle applicable",
        "CPP, art. 12 à 18 sur la police judiciaire ; art. 55 à 57 sur la garde à vue et ses mentions ; art. 73 et 142 à 144 sur l’instruction et les délégations ; art. 90-1 à 90-12 sur les données informatiques ; art. 90-15 à 90-19 sur les interceptions ; art. 414 à 418 sur la preuve ; Convention de Budapest, notamment art. 24, 25 et 35."
      ],
      [
        "Application",
        "Le parquet apprécie la suite à donner et dirige la police judiciaire. L’OPJ ne peut agir que dans ses pouvoirs et doit respecter les formalités de garde à vue, notamment l’information sur les motifs et le droit de constituer conseil. Le juge peut ordonner la conservation des données selon l’article 90-8 et procéder aux mesures informatiques dans les limites des articles 90-1 et suivants. Pour les données situées à l’étranger, l’article 90-2 réserve les conditions d’accès des engagements internationaux. Les opérations de copie doivent préserver l’intégrité et être documentées. Les preuves devront être produites et discutées devant le juge."
      ],
      [
        "Conclusion",
        "L’enquête peut être conduite au moyen des pouvoirs spécifiques du CPP, mais aucune mesure ne doit être exécutée sans base légale, compétence et traçabilité. L’accès aux données étrangères doit respecter les engagements internationaux. Toute irrégularité touchant aux droits de la défense, à la garde à vue ou à la collecte des données doit être examinée avant que les éléments ne servent de fondement à la décision."
      ]
    ]
  },
  "cas_pratiques": [
    {
      "titre": "Cas 1 – Plainte et choix du parquet",
      "enonce": "Une commerçante remet au procureur une plainte accompagnée de captures de messages et demande immédiatement la condamnation de la personne qu’elle accuse. Le parquet n’a encore pris aucune décision.",
      "question": "La plainte entraîne-t-elle automatiquement la condamnation et que peut faire le procureur ?",
      "etapes": [
        [
          "Qualification des faits",
          "Une plainte et des éléments numériques sont remis au parquet, sans décision de poursuite."
        ],
        [
          "Problème de droit",
          "La remise d’une plainte suffit-elle à faire juger l’auteur présumé et quelle autorité apprécie la suite ?"
        ],
        [
          "Règle applicable",
          "Le procureur reçoit les plaintes et dénonciations et apprécie la suite à leur donner (CPP, art. 32). L’action publique vise l’application des peines (art. 1). La preuve se discute devant le juge (art. 414)."
        ],
        [
          "Application",
          "Le procureur peut poursuivre, orienter l’affaire vers une médiation si les conditions de l’article 32 sont remplies ou classer l’affaire. Les captures ne valent pas condamnation et doivent être examinées selon les règles de preuve et de loyauté."
        ],
        [
          "Conclusion",
          "La plainte ne produit pas à elle seule une condamnation. Le procureur décide de l’orientation et la culpabilité ne peut être constatée que dans le cadre juridictionnel."
        ]
      ]
    },
    {
      "titre": "Cas 2 – Médiation pénale",
      "enonce": "À la suite d’une dégradation légère, les parties acceptent le principe d’une médiation proposée par le procureur. Le médiateur est saisi, mais l’une des parties ne se présente pas.",
      "question": "Quelles sont les conditions, le délai et les suites de la médiation ?",
      "etapes": [
        [
          "Qualification des faits",
          "Le procureur envisage une médiation avant d’arrêter sa décision sur l’action publique ; une partie ne comparait pas."
        ],
        [
          "Problème de droit",
          "La médiation peut-elle avoir lieu sans accord et quelle est la conséquence de son échec ?"
        ],
        [
          "Règle applicable",
          "L’article 32 exige l’accord des parties, fixe une tentative dans les quinze jours de la saisine du médiateur et prévoit le rapport en cas d’échec."
        ],
        [
          "Application",
          "Le médiateur doit vérifier l’accord, agir avec neutralité et secret, puis transmettre son rapport au procureur si l’une des parties refuse ou ne comparaît pas."
        ],
        [
          "Conclusion",
          "La tentative échoue ; le procureur apprécie alors l’opportunité d’engager des poursuites. L’échec n’entraîne pas automatiquement le classement."
        ]
      ]
    },
    {
      "titre": "Cas 3 – Retrait d’une plainte",
      "enonce": "Après avoir déposé une plainte, une victime se rétracte et demande l’arrêt de toutes les poursuites. Le parquet avait déjà engagé l’action publique.",
      "question": "Le retrait de plainte met-il nécessairement fin à l’action publique ?",
      "etapes": [
        [
          "Qualification des faits",
          "La victime retire une plainte après l’engagement des poursuites."
        ],
        [
          "Problème de droit",
          "Le retrait de plainte constitue-t-il une cause générale d’extinction de l’action publique ?"
        ],
        [
          "Règle applicable",
          "Selon l’article 6 CPP, le retrait de plainte n’éteint l’action publique que lorsque la plainte est une condition nécessaire de la poursuite."
        ],
        [
          "Application",
          "Il faut vérifier si l’infraction considérée exige légalement une plainte préalable. À défaut, le retrait ne met pas fin à l’action publique déjà engagée."
        ],
        [
          "Conclusion",
          "Le retrait n’éteint pas automatiquement l’action publique. La solution dépend de la condition de plainte posée par le texte applicable à l’infraction."
        ]
      ]
    },
    {
      "titre": "Cas 4 – Délais de prescription",
      "enonce": "Des faits susceptibles de constituer un délit sont dénoncés trois ans et demi après leur commission. Le dossier porte sur un détournement de deniers publics. Aucun acte de poursuite n’est encore mentionné.",
      "question": "Quel délai doit être vérifié avant de conclure à la prescription ?",
      "etapes": [
        [
          "Qualification des faits",
          "Les faits sont qualifiés provisoirement de délit lié à des deniers publics et plus de trois ans se sont écoulés."
        ],
        [
          "Problème de droit",
          "Le délai de prescription de trois ans est-il applicable ou existe-t-il un délai spécial ?"
        ],
        [
          "Règle applicable",
          "L’article 8 fixe le délai de principe à trois ans mais prévoit sept ans pour le détournement, la soustraction et l’escroquerie portant sur les deniers publics, le blanchiment et le financement du terrorisme."
        ],
        [
          "Application",
          "Si les faits correspondent réellement au détournement de deniers publics visé par l’article 8, le délai spécial de sept ans doit être envisagé. Il faut également vérifier les actes interruptifs et les éventuelles suspensions."
        ],
        [
          "Conclusion",
          "On ne peut conclure à la prescription après trois ans et demi sans examiner le délai spécial de l’article 8 et la chronologie procédurale."
        ]
      ]
    },
    {
      "titre": "Cas 5 – Action civile et voie pénale",
      "enonce": "Une victime saisit le juge civil pour obtenir réparation du préjudice résultant d’une agression. Avant que le juge civil statue au fond, le ministère public saisit la juridiction pénale des mêmes faits. La victime veut ensuite porter sa demande devant le juge pénal.",
      "question": "La victime peut-elle modifier son choix de voie ?",
      "etapes": [
        [
          "Qualification des faits",
          "L’action civile a été initialement portée devant le juge civil ; le parquet saisit ensuite le juge pénal avant le jugement civil au fond."
        ],
        [
          "Problème de droit",
          "L’article 5 interdit-il dans cette situation de porter la demande devant le juge répressif ?"
        ],
        [
          "Règle applicable",
          "L’article 5 prévoit une exception lorsque la juridiction répressive a été saisie par le ministère public avant que le jugement sur le fond ait été rendu par la juridiction civile."
        ],
        [
          "Application",
          "La chronologie correspond à l’exception expressément prévue. Il faut toutefois vérifier les demandes, les parties et l’identité des faits concernés."
        ],
        [
          "Conclusion",
          "La demande peut relever de l’exception de l’article 5, dès lors que toutes ses conditions sont réunies."
        ]
      ]
    },
    {
      "titre": "Cas 6 – Garde à vue et droit à l’avocat",
      "enonce": "Une personne est retenue par un OPJ pour les nécessités de l’enquête. Le procès-verbal ne mentionne ni l’information sur le droit de constituer avocat ni les motifs de la mesure.",
      "question": "Quelles garanties et conséquences procédurales faut-il examiner ?",
      "etapes": [
        [
          "Qualification des faits",
          "Une personne est retenue par un OPJ et les mentions relatives aux droits et motifs sont absentes du procès-verbal."
        ],
        [
          "Problème de droit",
          "La mesure respecte-t-elle les exigences de l’article 55 et les mentions obligatoires du procès-verbal ?"
        ],
        [
          "Règle applicable",
          "L’article 55 impose l’information sur les motifs et sur le droit de constituer conseil, avec mention au procès-verbal à peine de nullité. L’article 57 prévoit les indications temporelles et les autres mentions prescrites."
        ],
        [
          "Application",
          "Il faut vérifier la durée, l’hypothèse de rétention, l’information du parquet, l’existence du droit à l’avocat, les mentions et l’émargement exigés par les articles 55 et 57."
        ],
        [
          "Conclusion",
          "L’absence de mentions prescrites peut entraîner une nullité dans les conditions du texte. La régularité de la mesure doit être examinée avant toute utilisation des actes concernés."
        ]
      ]
    },
    {
      "titre": "Cas 7 – Délit flagrant et délai de défense",
      "enonce": "Une personne poursuivie en flagrant délit est traduite devant le tribunal. Le président l’informe de son droit de demander un délai. Elle le demande, mais l’audience est poursuivie immédiatement.",
      "question": "Le tribunal peut-il refuser tout délai ?",
      "etapes": [
        [
          "Qualification des faits",
          "Le prévenu demande expressément un délai pour préparer sa défense en procédure de flagrant délit."
        ],
        [
          "Problème de droit",
          "Quelle durée minimale le tribunal doit-il accorder et quelle est la sanction de l’omission ?"
        ],
        [
          "Règle applicable",
          "L’article 384 exige un délai d’au moins trois jours si le prévenu utilise cette faculté ; les prescriptions de cet article sont prévues à peine de nullité du jugement."
        ],
        [
          "Application",
          "La poursuite immédiate des débats méconnaît le délai minimal demandé, sauf circonstance légale qui ne ressort pas des faits."
        ],
        [
          "Conclusion",
          "Le jugement est exposé à la nullité pour violation de l’article 384 CPP."
        ]
      ]
    },
    {
      "titre": "Cas 8 – Preuve électronique hébergée à l’étranger",
      "enonce": "Au cours d’une instruction, le juge découvre qu’un compte informatique accessible depuis un système situé au Sénégal contient des données utiles, mais que ces données sont stockées sur un serveur localisé dans un autre État.",
      "question": "Le juge peut-il recueillir directement les données sans tenir compte du droit international ?",
      "etapes": [
        [
          "Qualification des faits",
          "Les données se trouvent hors du territoire sénégalais, même si elles sont accessibles depuis le système initial."
        ],
        [
          "Problème de droit",
          "Quelles conditions s’appliquent à l’accès aux données situées à l’étranger ?"
        ],
        [
          "Règle applicable",
          "L’article 90-2 prévoit que, lorsque les données accessibles depuis le système initial sont stockées à l’étranger, elles sont recueillies sous réserve des conditions d’accès prévues par les engagements internationaux en vigueur."
        ],
        [
          "Application",
          "Il faut identifier l’État de stockage, le fournisseur et la nature des données, puis vérifier la Convention de Budapest ou les autres instruments applicables et recourir à l’entraide appropriée."
        ],
        [
          "Conclusion",
          "L’accès transfrontière ne doit pas être tenu pour libre et automatique : les conditions internationales en vigueur doivent être respectées."
        ]
      ]
    },
    {
      "titre": "Cas 9 – Conservation d’une preuve numérique",
      "enonce": "Un enquêteur apprend qu’un fournisseur conserve des données archivées qui risquent d’être effacées ou modifiées. Le procureur estime qu’elles sont importantes pour l’enquête.",
      "question": "Quel mécanisme national peut préserver temporairement ces données ?",
      "etapes": [
        [
          "Qualification des faits",
          "Des données informatiques archivées risquent d’être perdues ou modifiées avant leur exploitation."
        ],
        [
          "Problème de droit",
          "Le CPP permet-il d’ordonner une conservation et pour quelle durée ?"
        ],
        [
          "Règle applicable",
          "L’article 90-8 autorise le juge d’instruction à enjoindre à toute personne de conserver et protéger l’intégrité des données en sa possession ou sous son contrôle, pendant une durée maximale de deux ans."
        ],
        [
          "Application",
          "Il convient d’identifier les données, le détenteur, le système et la durée nécessaire, puis de motiver et de formaliser l’injonction selon l’autorité compétente et les conditions applicables."
        ],
        [
          "Conclusion",
          "L’article 90-8 fournit un mécanisme de préservation, qui ne doit pas être confondu avec la communication définitive ou l’exploitation probatoire des données."
        ]
      ]
    },
    {
      "titre": "Cas 10 – Plurilocalisation d’une cyberinfraction",
      "enonce": "Une victime réside au Sénégal, l’auteur présumé se trouve dans un autre État et le serveur qui a stocké les échanges est localisé dans un troisième pays. Plusieurs États souhaitent poursuivre.",
      "question": "Comment traiter les questions de compétence et de coopération ?",
      "etapes": [
        [
          "Qualification des faits",
          "Les faits, l’auteur, la victime et les preuves sont répartis dans plusieurs États."
        ],
        [
          "Problème de droit",
          "Comment éviter les conflits de compétence et obtenir les preuves ?"
        ],
        [
          "Règle applicable",
          "Le cours expose les difficultés de territorialité et de plurilocalisation. La Convention de Budapest organise notamment l’extradition et l’entraide (art. 24 et 25). Le CPP prévoit à l’article 90-2 une réserve pour les données stockées à l’étranger."
        ],
        [
          "Application",
          "Il faut identifier les rattachements territoriaux pertinents, les faits constitutifs dans chaque État, les instruments en vigueur entre les États concernés et les demandes d’entraide adaptées. Les jurisprudences françaises Faurisson et Yahoo ne constituent que des illustrations comparatives."
        ],
        [
          "Conclusion",
          "La compétence ne se déduit pas de la seule accessibilité du site. Elle doit être fondée sur les règles applicables et accompagnée d’une coordination internationale pour la preuve."
        ]
      ]
    }
  ],
  "carte": [
    "Procédure pénale",
    [
      [
        "Objet de la procédure",
        [
          [
            "Action publique",
            [
              "Application des peines",
              "Mise en mouvement et exercice",
              "Opportunité des poursuites",
              "Prescription et extinction"
            ]
          ],
          [
            "Action civile",
            [
              "Dommage personnel et direct",
              "Action conjointe ou séparée",
              "Option et sursis"
            ]
          ]
        ]
      ],
      [
        "Principes directeurs",
        [
          [
            "Garanties de la personne",
            [
              "Présomption d’innocence",
              "Droits de la défense",
              "Assistance d’un avocat",
              "Contradictoire"
            ]
          ],
          [
            "Preuve pénale",
            [
              "Liberté des modes de preuve",
              "Intime conviction",
              "Loyauté",
              "Discussion des preuves"
            ]
          ]
        ]
      ],
      [
        "Organes de procédure",
        [
          [
            "Police judiciaire",
            [
              "OPJ",
              "APJ",
              "Agents spécialisés",
              "Direction du procureur",
              "Surveillance et contrôle"
            ]
          ],
          [
            "Ministère public",
            [
              "Procureur de la République",
              "Procureur général",
              "Hiérarchie",
              "Indivisibilité",
              "Liberté de parole"
            ]
          ],
          [
            "Instruction",
            [
              "Juge d’instruction",
              "Réquisitoire introductif et supplétif",
              "Commissions rogatoires",
              "Chambre d’accusation"
            ]
          ]
        ]
      ],
      [
        "Cyberprocédure",
        [
          [
            "Enquêtes numériques nationales",
            [
              "Recherche et copie de données",
              "Conservation et intégrité",
              "Réquisitions aux fournisseurs",
              "Logiciel à distance",
              "Interceptions électroniques"
            ]
          ],
          [
            "Coopération internationale",
            [
              "Convention de Budapest",
              "Convention de Malabo",
              "Convention ONU 2024",
              "Extradition",
              "Entraide et conservation rapide"
            ]
          ],
          [
            "Précautions",
            [
              "Compétence territoriale",
              "Accès transfrontière autorisé",
              "Chaîne de conservation",
              "Loyauté et contradictoire"
            ]
          ]
        ]
      ]
    ]
  ]
};
