// Responsabilité civile (ADeL), d'après le cours de Mballo Thiam (UADB, Licence 2)
window.MATIERE = window.MATIERE || {};
window.MATIERE.responsabilite = {
titre: "Responsabilité civile",
chapeau: "La responsabilité délictuelle en droit sénégalais : faute, dommage, causalité, exonérations, fait des choses et fait d’autrui.",
fiches: [
{ t: "Notions et distinctions", f: {
 idee: "La responsabilité délictuelle a une source légale. Sa fonction principale est de réparer le dommage.",
 compare: [["Critère","Délictuelle","Contractuelle"],["Source","La loi, un fait juridique","Le contrat"],["Réparation","Intégrale (art. 134)","En principe, le préjudice prévisible au contrat"]],
 blocs: [["Fonctions",["Indemnitaire, qui est la principale.","Normative ou punitive, et préventive."]],
  ["Distinctions",["La responsabilité pénale vise à punir.","La responsabilité administrative relève du Code des obligations de l’administration.","L’art. 119 donne une définition unitaire de la faute, commune aux deux responsabilités civiles."]]],
 piege: "Confondre la réparation civile avec la sanction pénale.",
 refs: "COCC, art. 118, 119 et 134" } },
{ t: "La faute", f: {
 idee: "La faute est un manquement à une obligation préexistante de quelque nature qu’elle soit (art. 119).",
 blocs: [["Appréciation",["Le juge compare avec un homme prudent et diligent, selon les circonstances (art. 120).","L’appréciation est faite in abstracto."]],
  ["Élément moral",["L’art. 121 exigeait une faute moralement imputable à son auteur.","Selon le cours, un alinéa ajouté en 1977 a bouleversé cette conception et rapproché la faute d’une notion objective."]],
  ["Autres fondements",["Le risque : risque créé ou risque-profit (Josserand, Saleilles).","La garantie (Starck), qui part du droit de la victime à la sécurité."]]],
 piege: "Croire que la faute est le seul fondement de la responsabilité.",
 refs: "COCC, art. 118 à 121" } },
{ t: "Le dommage réparable", f: {
 idee: "Sans dommage, pas de responsabilité. Il peut être matériel ou moral, et doit être certain, direct et porter atteinte à un droit.",
 blocs: [["Formes",["Matériel : atteinte aux biens, à l’économie ou au corps.","Moral : atteinte extrapatrimoniale, difficile à évaluer."]],
  ["Caractères",["Actuel ou futur, mais certain : le dommage seulement hypothétique est exclu.","La perte d’une chance réelle et sérieuse est réparable (Cour suprême, 6 avril 2011, DHL c/ SERA).","Direct (art. 127).","L’art. 124 vise l’atteinte à un droit ; la question de la concubine est discutée."]],
  ["Victimes par ricochet",["Les proches peuvent subir un préjudice matériel ou moral."]]],
 piege: "Confondre le dommage futur, certain, avec le dommage éventuel.",
 refs: "COCC, art. 124 à 127 et 134" } },
{ t: "Le lien de causalité", f: {
 idee: "La victime doit établir que le fait générateur a causé le dommage.",
 compare: [["Théorie","Cause retenue","Limite ou effet"],["Équivalence des conditions","Tout antécédent nécessaire","Réparation très étendue"],["Causalité adéquate","L’antécédent qui rendait le dommage prévisible","Marge d’appréciation du juge"],["Proximité","La cause la plus proche","Néglige les causes lointaines"]],
 blocs: [["Textes",["Le dommage direct découle de la faute sans qu’un fait postérieur ait concouru à sa réalisation (art. 127).","La responsabilité disparaît ou s’atténue quand un événement modifie la relation de causalité (art. 128)."]]],
 piege: "Raisonner sur le dommage sans démontrer le lien avec le fait générateur.",
 refs: "COCC, art. 118, 127 et 128" } },
{ t: "Les causes d’exonération et faits justificatifs", f: {
 idee: "Le défendeur peut contester la causalité par une cause étrangère, ou justifier son acte.",
 blocs: [["Causes étrangères",["Force majeure ou cas fortuit : événement extérieur, insurmontable et imprévisible (art. 129).","La faute de la victime atténue la responsabilité dans la mesure où elle a concouru au dommage (art. 130).","Elle exonère totalement si elle a les caractères de la force majeure.","Le fait d’un tiers conduit à un partage, sauf s’il a les caractères de la force majeure."]],
  ["Faits justificatifs",["Légitime défense de soi, d’autrui ou de biens détenus légitimement (art. 131).","État de nécessité et ordre de la loi : non réglementés par le COCC.","Consentement de la victime et acceptation des risques : admis avec des limites."]]],
 piege: "Croire que toute faute de la victime exonère totalement.",
 refs: "COCC, art. 128 à 131" } },
{ t: "La responsabilité du fait des choses", f: {
 idee: "Celui qui a la maîtrise d’une chose ou d’un animal répond du dommage causé (art. 137), sans que la victime prouve une faute.",
 blocs: [["Fait de la chose",["Le rôle actif de la chose déclenche la responsabilité.","Pour une chose inerte, la victime prouve un défaut ou un comportement anormal."]],
  ["Maîtrise",["Le propriétaire qui utilise la chose, lui-même ou par un préposé, en a la maîtrise (art. 138).","Elle peut être transférée, volontairement ou contre son gré.","En jurisprudence française (arrêt Franck, 1941), la garde suppose usage, direction et contrôle."]],
  ["Exonération",["Selon le cours, l’art. 139 n’admet que les causes étrangères."]]],
 piege: "Croire que prouver son absence de faute suffit à exonérer le gardien.",
 refs: "COCC, art. 137 à 139" } },
{ t: "La responsabilité des parents, maîtres et artisans", f: {
 idee: "Certaines personnes répondent du dommage causé par ceux qu’elles doivent surveiller ou former.",
 blocs: [["Parents",["Enfant mineur habitant avec le père, la mère ou le parent qui en a la garde (art. 143).","Majorité à 18 ans (art. 276 du Code de la famille).","Ceux qui partagent la garde sont solidaires (art. 144).","Ils s’exonèrent en prouvant qu’ils n’ont pu empêcher le fait (art. 145)."]],
  ["Maîtres et artisans",["Ils répondent des apprentis pendant le temps de surveillance (art. 150).","Ils se dégagent en prouvant qu’ils n’ont pu empêcher le fait."]]],
 piege: "Appliquer l’arrêt français Bertrand (1997) comme s’il fixait le droit sénégalais.",
 refs: "COCC, art. 142 à 145 et 150" } },
{ t: "La responsabilité du commettant", f: {
 idee: "Le commettant répond du préposé soumis à son autorité, lorsque celui-ci engage sa responsabilité dans l’exercice des fonctions.",
 blocs: [["Conditions",["Un rapport d’autorité, avec ou sans contrat (art. 146).","Un fait dommageable du préposé, au moins en apparence dans ses fonctions (art. 147)."]],
  ["Abus de fonction",["Un lien de causalité ou de connexité avec les fonctions suffit (art. 148)."]],
  ["Effets",["Le commettant et le préposé sont solidairement responsables (art. 149).","Le commettant a un recours contre le préposé."]]],
 piege: "Penser que l’abus de fonction libère automatiquement le commettant.",
 refs: "COCC, art. 146 à 149" } }
],
cartes: [
["Notions","Quelle est la fonction principale de la responsabilité délictuelle ?","Réparer le dommage.",""],
["Faute","Quel est le principe de la responsabilité du fait personnel ?","Est responsable celui qui par sa faute cause un dommage à autrui.","COCC, art. 118"],
["Faute","Définis la faute.","Un manquement à une obligation préexistante de quelque nature qu’elle soit.","COCC, art. 119"],
["Faute","Quel modèle le juge utilise-t-il pour apprécier la faute ?","L’homme prudent et diligent, compte tenu des circonstances.","COCC, art. 120"],
["Fondements","Qu’est-ce que le risque-profit ?","Celui qui tire profit d’une activité répond des dommages qu’elle cause.",""],
["Fondements","Qui a porté la théorie de la garantie ?","Boris Starck.",""],
["Dommage","Quelles sont les deux formes de dommage ?","Matériel et moral.","COCC, art. 124"],
["Dommage","Un dommage futur est-il réparable ?","Oui, s’il est certain.","COCC, art. 125 et 126"],
["Dommage","Qu’est-ce qu’un dommage par ricochet ?","Celui que subissent les proches de la victime directe.",""],
["Causalité","Qu’est-ce que l’équivalence des conditions ?","Tout antécédent sans lequel le dommage ne se serait pas produit en est une cause.",""],
["Exonération","Quels sont les caractères de la force majeure ?","Extériorité, caractère insurmontable et imprévisibilité.","COCC, art. 129"],
["Exonération","Quel est l’effet de la faute de la victime ?","Elle atténue la responsabilité dans la mesure où elle a concouru au dommage.","COCC, art. 130"],
["Exonération","Quel fait justificatif le COCC réglemente-t-il ?","La légitime défense.","COCC, art. 131"],
["Choses","Qui répond du dommage causé par une chose ?","Celui qui en a la maîtrise.","COCC, art. 137"],
["Choses","Que doit prouver la victime d’une chose inerte ?","Son défaut ou son comportement anormal.",""],
["Parents","Quelles sont les conditions de la responsabilité parentale ?","Un enfant mineur, la cohabitation et la garde.","COCC, art. 143"],
["Parents","Comment les parents s’exonèrent-ils ?","En prouvant qu’ils n’ont pu empêcher le fait dommageable.","COCC, art. 145"],
["Commettant","Sur quel rapport repose la responsabilité du commettant ?","Un rapport d’autorité.","COCC, art. 146"],
["Commettant","Qu’exige la loi en cas d’abus de fonction ?","Un lien de causalité ou de connexité avec les fonctions.","COCC, art. 148"],
["Commettant","Le préposé reste-t-il responsable ?","Oui, solidairement avec le commettant.","COCC, art. 149"],
["Maîtres","De qui répondent les maîtres et artisans ?","Des personnes confiées pour leur formation professionnelle, sous leur surveillance.","COCC, art. 150"]
],
quiz: [
["La faute est définie à l’article :",["119 du COCC","118 du COCC","137 du COCC","146 du COCC"],"L’art. 118 pose le principe, l’art. 119 définit la faute.",1],
["Laquelle de ces conditions est commune à tous les régimes ?",["Le dommage","La faute prouvée","La minorité","L’abus de fonction"],"Certains régimes se passent de la faute, pas du dommage.",1],
["La force majeure :",["Exonère de la responsabilité","Aggrave la responsabilité","Crée une solidarité","Prouve la faute"],"Art. 129.",1],
["Le dommage simplement hypothétique est :",["Non réparable","Réparable à moitié","Toujours réparable","Réparable s’il est moral"],"Le dommage doit être certain.",1],
["La responsabilité du fait des choses repose sur :",["La maîtrise de la chose","La seule faute intentionnelle","Un contrat de garde","La valeur de la chose"],"Art. 137.",1],
["Un proche souffre du décès de la victime directe. Son dommage est :",["Un dommage par ricochet","Un dommage hypothétique","Un dommage contractuel","Une cause étrangère"],"Il découle de l’atteinte subie par la victime directe.",2],
["Un piéton traverse sans regarder et contribue à son dommage. En principe :",["La responsabilité de l’auteur est atténuée","L’auteur est toujours libéré","La faute du piéton est sans effet","Le dommage n’est plus certain"],"Art. 130 ; les accidents de véhicules relèvent aussi de règles spéciales (CIMA).",2],
["Un apprenti cause un dommage sous la surveillance de son maître. Le maître :",["Peut prouver qu’il n’a pu empêcher le fait","Ne peut jamais s’exonérer","Ne répond de rien","Doit prouver un abus de fonction"],"Art. 150.",2],
["Un salarié cause un dommage en abusant de ses fonctions, avec un lien de connexité. Le commettant :",["Reste responsable","Est libéré d’office","Ne répond que s’il a commis une faute","N’est tenu qu’après une condamnation pénale"],"Art. 148.",2],
["Une chose immobile est en cause. La victime doit notamment prouver :",["Son défaut ou son comportement anormal","L’intention du gardien","Un contrat avec le gardien","La minorité du gardien"],"L’inertie n’exonère pas à elle seule.",2],
["La perte d’une chance est réparable lorsque la chance est :",["Réelle et sérieuse","Simplement imaginable","Prévue par contrat","Constatée au pénal"],"Cour suprême, 6 avril 2011, DHL c/ SERA.",3],
["Selon l’art. 127, le dommage est direct lorsqu’il découle de la faute :",["Sans qu’un fait postérieur ait concouru à sa réalisation","Même avec plusieurs faits postérieurs","Seulement si elle est intentionnelle","Seulement si elle est pénale"],"C’est la définition du texte.",3],
["La théorie qui retient tout antécédent nécessaire est :",["L’équivalence des conditions","La causalité adéquate","La causalité la plus proche","La théorie de la garantie"],"Toutes les conditions nécessaires sont équivalentes.",3],
["L’état de nécessité, dans le COCC :",["N’est pas réglementé","Est défini à l’art. 131","Est défini à l’art. 129","Est interdit par l’art. 119"],"Seule la légitime défense y est prévue.",3],
["En cas de garde partagée de l’enfant, les personnes concernées sont :",["Solidairement responsables","Responsables à parts égales sans solidarité","Toutes exonérées","Responsables seulement si elles sont mariées"],"Art. 144.",3]
],
cas: {
titre: "Le livreur et le passant",
enonce: "Modou, livreur salarié d’une boutique, fait un détour pour saluer un ami pendant sa tournée. En manœuvrant à pied un chariot de livraison de la boutique, il renverse Awa, qui traversait la cour en regardant son téléphone. Awa a des frais de soins et perd un entretien d’embauche.",
question: "Qui peut répondre du dommage, pour quels préjudices, et que peut-on opposer à Awa ?",
etapes: [
["Qualification des faits","Un préposé cause un dommage avec une chose appartenant à son employeur, au cours d’une tournée marquée par un détour."],
["Problème de droit","Le détour écarte-t-il la responsabilité du commettant, et le comportement d’Awa réduit-il la réparation ?"],
["Règle applicable","Art. 118 et 119 (faute), art. 124 à 127 (dommage), art. 130 (faute de la victime), art. 146 à 149 (commettant et préposé)."],
["Application","Modou est sous l’autorité de la boutique. Le détour reste lié à la tournée et au matériel confié : la connexité peut être retenue. Sa faute doit être prouvée par référence à un livreur prudent. Les frais de soins sont certains et directs. La perte de l’entretien ne se répare que comme perte d’une chance réelle et sérieuse. L’inattention d’Awa, si elle a concouru au dommage, atténue la responsabilité."],
["Conclusion","La boutique et Modou peuvent être tenus solidairement, avec un recours possible de la boutique. La réparation peut être réduite à la mesure de la faute d’Awa."]
]
},
carte: ["Responsabilité civile", [
["Conditions", [["Faute et fondements",["Faute","Risque","Garantie"]],["Dommage",["Matériel ou moral","Certain et direct"]],["Causalité",["Équivalence","Adéquation"]]]],
["Exonérations", [["Causes étrangères",["Force majeure","Faute de la victime","Fait d’un tiers"]],["Faits justificatifs",["Légitime défense","État de nécessité"]]]],
["Régimes particuliers", [["Fait des choses",["Maîtrise","Rôle actif"]],["Fait d’autrui",["Parents","Commettants","Maîtres et artisans"]]]]
]]
};
