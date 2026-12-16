# ORIENT — Lacunes, sources et questions à arbitrer

**16 décembre 2026**

## 1. Ce qui est vérifié, ce qui ne l'est pas

| Élément | Statut |
|---|---|
| Structure des 17 familles et 79 sous-familles | Reprise des documents fournis (source ORIENT) |
| Chiffres Supabase (2 071 métiers, 5 903 compétences, 9 856 associations, 3 950 offres) | Repris de votre audit ChatGPT ; non revérifiés |
| Modules et structures de leçons | Proposition de conception ; aucun module validé |
| Métiers par sous-famille | Hypothèses issues de connaissances générales, à croiser avec le référentiel |
| Réglementations et textes congolais ou régionaux (SYSCOHADA, OHADA, fiscalité, douane, CNSS, COBAC/CIMA, normes électriques…) | **Non vérifiés** ; à sourcer sur des textes officiels datés |
| Référentiels internationaux (ESCO, ISCO, UNESCO-UNEVOC, WorldSkills) | **Non consultés** dans cette session |
| Fréquence des métiers et des compétences dans les offres | **Non analysée** |
| Priorités des modules | Provisoires |

## 2. Lacunes de données à combler

- **Rattachement aux compétences ORIENT** : exporter `intelligence.occupation_skills`, `intelligence.skills` et `intelligence.offer_skills` pour rattacher les compétences à chaque module et mesurer les compétences orphelines.
- **Sous-familles sans métier actif** : exporter la liste des 79 sous-familles avec le nombre de métiers actifs ; la matrice de couverture est aujourd'hui construite par hypothèses.
- **Qualité des associations métier-compétence** : certaines sont incohérentes ; un nettoyage est nécessaire avant tout calcul de couverture.
- **Type de compétence** : toutes sont typées `technical` ; ce champ ne permet pas de distinguer socle, transversal et spécialisé. La classification doit être refaite (ou inférée par module).
- **Priorités** : calculer pour chaque module le nombre d'offres et de métiers desservis.
- **Documents 06, 07, 08, 09, 11, 12, 13, 14 et dossier AUDIT** : à fournir pour réconcilier les 24 modules V1, les 63 modules du blueprint et les décisions déjà prises.

## 3. Lacunes de couverture identifiées dans le catalogue

### Sous-familles à densité faible

| Sous-famille | Spécialisés | Pourquoi / à vérifier |
|---|---|---|
| 2. Gestion de projets humanitaires | 2 | Logistique humanitaire, rédaction de propositions aux bailleurs et sécurité des équipes : à confirmer comme leçons de SOC07 ou comme module dédié. |
| 5. Gestion de projet et coordination | 1 | Certifications internationales (PMP, PRINCE2) hors périmètre; agile à confirmer dans ADM06. |
| 10. Environnement et déchets | 2 | Eau potable, épuration, recyclage; cadre congolais des études d'impact à sourcer. |
| 14. Sciences de la terre | 2 | Hydrogéologie et géotechnique non couvertes; niveau d'accès au métier à documenter. |
| 17. Menuiserie et métiers du bois | 2 | Charpente et machines à commande numérique non couvertes. |
| 19. Services à domicile et entretien | 2 | Jardinage et espaces verts non couverts. |
| 24. Topographie | 2 | GNSS, drones et cadastre à préciser; lien avec JUR04 (foncier). |
| 25. Achats et approvisionnement | 1 | Marchés publics congolais et achats internationaux à documenter. |
| 26. Relation client | 1 | Outils de centre d'appels; langues locales. |
| 28. Vente et commerce de détail | 2 | Commerce électronique et paiement mobile à arbitrer; commerce informel couvert via TR15. |
| 41. Exploration et géologie d'exploitation | 2 | Géophysique, géochimie et laboratoires d'essais à détailler. |
| 48. Fiscalité et douanes | 1 | Fiscalité pétrolière et minière; accès aux corps publics par concours. |
| 49. Paiement et services financiers | 1 | Fintech, gestion de la fraude, réglementation régionale à vérifier. |
| 52. Service en salle | 2 | Œnologie, banquets et événementiel de restauration. |
| 59. Électricité et électrotechnique | 2 | Habilitation électrique (pratique requise); normes locales à vérifier; domotique. |
| 64. Qualité | 2 | Détail ISO 9001 et 17025, qualité agroalimentaire (HACCP en HOT02). |
| 65. Soudeur et chaudronnerie | 2 | Qualification de procédé, contrôles non destructifs, tuyauterie avancée. |
| 66. Laboratoire | 2 | Biologie moléculaire et laboratoires non médicaux (environnement, agro, mines, matériaux). |
| 68. Pharmacie | 2 | Préparations magistrales, pharmacovigilance, réglementation congolaise à sourcer. |
| 71. Urgences et transport sanitaire | 2 | Conduite d'ambulance (permis) et dispositif d'urgence local à documenter. |
| 72. Forces de l'ordre | 2 | Accès par concours; formation institutionnelle et tactique non enseignable à distance. |
| 73. HSE et prévention des risques | 1 | Ergonomie, hygiène industrielle, permis de travail détaillés. |
| 75. Sécurité privée et gardiennage | 1 | Agrément professionnel; sûreté de sites sensibles; technique de vidéosurveillance. |
| 76. Conduite et transport de personnes | 2 | Permis de conduire (examen pratique); moto-taxi; réglementation locale. |
| 77. Manutention et entreposage | 2 | Chaîne du froid; outils de gestion d'entrepôt; autorisation de conduite de chariots. |

### Domaines de métier non couverts ou à cadrer

- **Médecine** : spécialités (chirurgie, anesthésie, gynécologie), dentaire, imagerie, distinction connaissances / actes autorisés / parcours réglementaires. Un seul module de thérapeutique (SAN22) ajouté.
- **Professions judiciaires** : notariat, arbitrage, droit administratif et constitutionnel ; accès par concours ou formation officielle à documenter.
- **Recherche scientifique** : progression générale (EDU13 à EDU16) ; les méthodes propres à chaque discipline et l'éthique de la recherche restent à construire.
- **Enseignement** : contenus disciplinaires officiels (EDU17 à cadrer sur les programmes congolais).
- **Informatique** : frameworks et langages hors Java/JavaScript/Python (PHP, .NET, mobile natif ou multiplateforme) à arbitrer d'après les offres ; sécurité cloud, forensique, MLOps.
- **Industrie** : hydraulique/pneumatique, maintenance conditionnelle, déclinaisons sectorielles de production, poids lourds, motos, engins.
- **BTP** : plâtrerie, étanchéité, vitrerie, serrurerie, calcul de structures, géotechnique.
- **Agriculture** : mécanisation, agroforesterie, filières de rente spécifiques, hydrogéologie.
- **Énergie** : hydroélectricité détaillée, biomasse, efficacité énergétique, raffinage et pétrochimie.

## 4. Risques de qualité

- **Fragmentation résiduelle** : modules « sous surveillance » listés dans `decisions-anti-fragmentation.md`.
- **Réglementation** : 40 modules sont marqués réglementés ; aucun ne doit être présenté comme remplaçant un diplôme, une habilitation ou une pratique encadrée.
- **Dépendances longues** : IND13 prérequis d'ENE14 ; IND25 prérequis d'IND13 ; NUM11 requiert un langage suivi en parallèle. À valider dans la conception des parcours.
- **Dérive des types** : le champ `skill_type` de la base ne distingue rien ; ne jamais transformer une compétence en module automatiquement.

## 5. Point de sécurité distinct

`intelligence.skills_backup_20261213` a été signalée avec RLS désactivé : risque d'exposition. À traiter séparément, sans modification de la base dans cette mission.

## 6. Sources mobilisées

| Source | Usage | Type de confiance |
|---|---|---|
| Document maître 1.0, brief de reprise 1.0 | Périmètre, règles, plan, livrables | Pédagogique / ORIENT |
| Catalogue v2.0 | Base des identifiants et de la couverture | ORIENT (proposition) |
| Ancienne proposition (environ 150 modules) | Comparaison et regroupements | ORIENT (proposition) |
| Modules détaillés TR07, FIN01, NUM06, LOG02, IND13 | Alignement des périmètres et leçons | ORIENT (modèles de conception) |
| Audit Supabase (chiffres et constats) | Contexte, limites de données | ORIENT (non revérifié) |
| Connaissances générales du modèle | Métiers typiques, structure des domaines | Inférence, à valider |

Aucune recherche externe n'a été faite dans cette session (ESCO, ISCO, UNESCO-UNEVOC, WorldSkills, textes congolais). Elles font partie des étapes suivantes.

## 7. Questions à arbitrer

- **Taille du catalogue** : les 279 modules proposés vous conviennent-ils, ou faut-il pousser plus loin l'agrégation (les 12 modules « sous surveillance ») ?
- **FIN04** : module autonome ou leçons de FIN02 ?
- **Technologies informatiques** : quels langages et frameworks ajouter, d'après les offres (PHP/Laravel, .NET, mobile) ?
- **Professions réglementées** : acceptez-vous des modules de connaissances (SAN22, JUR16, JUR17) avec avertissement, ou préférez-vous les exclure du catalogue public ?
- **Prérequis solaires** : ENE14 doit-il dépendre de IND13 pour un installateur solaire ?
- **Notariat** : le rattacher à la sous-famille 33 (avocat et professions judiciaires) ou à 35 (juriste et conseil) ?

## 8. Prochaines étapes recommandées

1. Fournir les documents 06 à 14, le dossier AUDIT et les exports Supabase listés au point 2.
2. Compléter la réconciliation avec les 24 modules V1 et les décisions déjà prises.
3. Calculer la couverture réelle (compétences et offres rattachées aux modules) et réviser les priorités.
4. Rédiger les fiches modules (contrat pédagogique) pour les modules de priorité 1, en commençant par ceux des cinq parcours pilotes.
5. Étendre les parcours tests à un métier de soin, un métier créatif et un métier scientifique.