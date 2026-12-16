# ORIENT — Réconciliation des anciens catalogues

**16 décembre 2026**

## 1. Documents examinés et documents manquants

| Document | Contenu | Statut |
|---|---|---|
| Document maître 1.0 | contexte, règles, plan directeur, 17 familles et 79 sous-familles | Lu |
| Catalogue v2.0 (320 modules) | 18 blocs (TR + 17 familles), fiche de module, règles de parcours | Lu |
| Proposition à environ 150 modules | 17 modules U + modules par famille, exploration partielle de la base | Lu |
| Consigne initiale + exemple U03 | définition module / leçon / scène, règle supplémentaire anti-fragmentation | Lu |
| Audit ChatGPT + 5 modules détaillés (TR07, FIN01, NUM06, LOG02, IND13) | chiffres Supabase, modules exemples, recommandations | Lu |
| Brief de reprise 1.0 | mission, règles, plan de travail, livrables | Lu |
| Documents 06, 07, 08, 09, 11, 12, 13, 14 | blueprint, matrice parcours, offres non mappées, revue, décisions stratégiques, priorités, séquences | **Non fournis** |
| `code/AUDIT/offre-formation-orient-v1/` (commit 8722fbc) | 24 modules V1, fiches, réconciliation, programme de leçons, traçabilité | **Non fourni** |
| Supabase `orient-db` | référentiel, offres | **Non interrogé** |

**Conséquence.** Les 24 modules mutualisés V1 et les 63 modules du blueprint ne peuvent pas être comparés ligne à ligne. Les codes d'anciennes décisions ouvertes (IT03, IT04, S05, TRA03, FIN04) n'ont pas de correspondance certaine dans ce travail ; la correspondance probable est signalée plus bas. Dès que ces documents sont fournis, la réconciliation se complète par une table V1 → nouveaux identifiants.

## 2. Comparaison des trois versions

| | Ancienne proposition | v2.0 | Version consolidée 3.0 |
|---|---|---|---|
| Modules | environ 150 (dont 17 transversaux) | 320 | 279 |
| Socle transversal | 17 modules U | 21 modules TR | 19 modules TR |
| Codification | lettres par famille (A, F, C, L, I, B, T, S, M, J, D, G, H, P, V, R, X) | préfixes lisibles (ADM, FIN, COM, LOG, IND, BTP, NUM, SAN, MED, JUR, EDU, AGR, HOT, SEC, SOC, ART, ENE) | préfixes de la v2.0 conservés |
| Sous-familles | 49 retrouvées dans les offres (les autres anticipées) | 79 citées | 79 couvertes par au moins un module spécialisé |
| Points forts | regroupements proches de la règle anti-fragmentation | couverture large, modules exemples alignés sur ses codes | les deux, plus fusions justifiées |
| Points faibles | modules trop gros dans certains domaines (ex. T09 Node.js + Spring Boot) ; peu de profondeur technique | fragmentation (leçons transformées en modules) ; pas de module Spring Boot ni Node.js | profondeur à valider avec les fiches métiers |

**Décision de base** : conserver les identifiants de la v2.0 (les modules exemples validés les utilisent) et appliquer les regroupements inspirés de l'ancienne proposition lorsque la règle anti-fragmentation le justifie.

## 3. Contradictions et incohérences relevées

- **Nombre de modules** : 150 contre 320 ; aucun des deux n'est une vérité définitive. La version 3.0 en compte 279, issue des fusions justifiées.
- **Module LOG02** : les exemples validés présentent « Gestion des stocks et des entrepôts » avec réception, rangement, préparation de commandes et inventaires ; la v2.0 avait en plus LOG03 et LOG04. Résolu : LOG03 et LOG04 deviennent des leçons de LOG02.
- **Module IND13** : l'exemple validé contient diagnostic de panne et GMAO ; la v2.0 avait IND14 et IND15. Résolu : fusion dans IND13.
- **Module NUM01** : la v2.0 le nomme « Fondamentaux de l'informatique et algorithmique », ce qui recouvre TR07. Résolu : NUM01 devient « Algorithmique et logique de programmation » (informatique générale dans TR07).
- **Spring Boot et Node.js** : cités par vos documents (parcours Java, T09 de l'ancienne proposition) mais absents de la v2.0 ; NUM11 (API) ne peut les remplacer. Résolu : NUM35 et NUM36 créés.
- **Parcours pilotes** : le document maître annonce quatre parcours mais en liste cinq. À corriger dans le master doc : cinq parcours pilotes.
- **Chevauchements transversal / métier** : TR12 et IND19 (Lean), TR13 et ADM06 (gestion de projet), TR16 et COM08 (relation client), TR11 et SEC01 (sécurité). Résolu par un socle commun et une spécialisation distincte.
- **Électricité** : BTP06, IND05 et ENE10 décrivaient les mêmes installations. Résolu : IND05 partagé bâtiment/industrie, ENE09 pour les réseaux.
- **Pêche et aquaculture** : un seul module v2.0 (AGR09) pour deux métiers différents. Résolu : AGR09 aquaculture, AGR19 pêche.
- **Petite enfance et protection de l'enfance** : SOC03 mélangeait deux domaines. Résolu : SOC03 petite enfance, protection dans SOC09.

## 4. Décisions ouvertes dans vos documents, état dans cette version

| Code cité | Ce que je peux affirmer | Proposition |
|---|---|---|
| FIN04 | Existe dans la v2.0 (trésorerie et rapprochements bancaires) | Conservé, type partagé (comptabilité et banque) ; confirmer s'il doit rester autonome ou devenir leçon de FIN02. |
| S05 | Dans l'ancienne proposition : « Pharmacologie et dispensation » | Séparé en SAN06 (pharmacologie, partagée) et SAN07 (dispensation) ; confirmer par le document 13. |
| IT03, IT04, TRA03 | Codes du blueprint (doc 06), non fournis | Correspondance non établie ; à traiter dès réception du document. |
| Projets intégrateurs | Mentionnés comme ouverts | Non traités : ils relèvent de la conception de parcours, pas du catalogue de modules. |

## 5. Correspondance ancienne proposition (environ 150) → version 3.0

| Ancien | Intitulé ancien | Nouveau(x) |
|---|---|---|
| U01 | Apprendre à apprendre | TR01 |
| U02 | Monde du travail et entreprise | TR02 |
| U03 | Bases de l'informatique | TR07 |
| U04 | Bases de la bureautique | TR08 |
| U05 | Communication professionnelle | TR03 |
| U06 | Savoir-être et travail en équipe | TR04 |
| U07 | Organisation et gestion du temps | TR05 |
| U08 | Calcul et raisonnement appliqués | TR06 |
| U09 | Anglais professionnel de base | TR10 |
| U10 | Santé, sécurité et ergonomie | TR11 |
| U11 | Relation client et qualité de service | TR16 |
| U12 | Gestion de projet | TR13 |
| U13 | Encadrer et manager une équipe | TR14 |
| U14 | Qualité, procédures, amélioration continue | TR12 |
| U15 | Entreprendre et gérer une petite activité | TR15 |
| U16 | Tableur avancé et analyse de données | TR09 |
| U17 | Insertion professionnelle | TR17 |
| A01 | Fondamentaux de l'administration d'entreprise | ADM01 |
| A02 | Secrétariat et assistanat de direction | ADM02 |
| A03 | Piloter une organisation | ADM05 |
| A04 | RH : recrutement, contrats, dossiers | ADM09 + ADM10 |
| A05 | Paie et administration du personnel | ADM11 |
| A06 | Formation et développement des compétences | ADM12 |
| F01 | Fondamentaux de la comptabilité | FIN01 |
| F02 | Comptabilité courante | FIN02 |
| F03 | Logiciel comptable | FIN10 |
| F04 | Trésorerie et rapprochement | FIN04 |
| F05 | Fiscalité et déclarations | FIN06 |
| F06 | Clôture, états financiers, révision | FIN07 + FIN08 |
| F07 | Contrôle de gestion, analyse financière | FIN05 + FIN09 |
| F08 | Audit et contrôle interne | FIN08 |
| F09 | Banque | FIN11 + FIN12 + FIN13 + FIN14 |
| F10 | Assurance | FIN15 + FIN16 (+ FIN17) |
| F11 | Douane et commerce international | FIN18 + FIN19 |
| C01 | Fondamentaux de la vente | COM01 |
| C02 | Vente en magasin et merchandising | COM03 |
| C03 | Prospection et vente aux entreprises | COM06 + COM07 |
| C04 | Portefeuille clients et fidélisation | COM08 |
| C05 | Achats et approvisionnement | COM11 + LOG06 |
| C06 | Centre de relation client et SAV | COM08 |
| L01 | Gestion des stocks et des entrepôts | LOG02 |
| L02 | Manutention, levage, préparation de commandes | LOG05 + LOG02 |
| L03 | Chaîne logistique et planification | LOG01 + LOG06 |
| L04 | Transport routier de marchandises | LOG07 |
| L05 | Conduite professionnelle et transport de personnes | LOG10 + LOG11 |
| L06 | Exploitation et gestion de flotte | LOG09 |
| L07 | Transport fluvial, maritime et aérien | LOG12 + LOG13 + LOG14 |
| I01 | Fondamentaux techniques | IND01 + IND02 + IND03 |
| I02 | Électricité et électrotechnique | IND04 |
| I03 | Installation et câblage électrique | IND05 |
| I04 | Mécanique générale et diagnostic de pannes | IND10 + IND13 |
| I05 | Maintenance préventive et corrective | IND13 |
| I06 | Automatismes et instrumentation | IND08 + IND09 (+ IND07) |
| I07 | Froid et climatisation | IND16 |
| I08 | Mécanique automobile et engins | IND11 + IND12 (+ IND26) |
| I09 | Soudure, chaudronnerie, usinage | IND22 + IND23 + IND24 |
| I10 | Production industrielle (5S, lean) | IND17 + TR12 |
| B01 | Fondamentaux du bâtiment et lecture de plans | BTP01 + BTP02 |
| B02 | Gros œuvre | BTP03 + BTP04 |
| B03 | Second œuvre | BTP05 + BTP07 + BTP08 + BTP09 (+ IND05) |
| B04 | Conduite de chantier | BTP10 + BTP11 |
| B05 | Topographie, terrassement, engins | BTP12 + BTP13 + BTP14 |
| B06 | Dessin assisté par ordinateur | BTP18 |
| B07 | Génie civil, routes et ouvrages | BTP15 |
| B08 | Travaux en hauteur, échafaudage et levage | BTP19 (leçons) |
| T01 | Algorithmique et logique de programmation | NUM01 + NUM02 |
| T02 | HTML et CSS | NUM03 |
| T03 | JavaScript | NUM04 |
| T04 | Programmation Java | NUM06 |
| T05 | Programmation Python | NUM05 |
| T06 | Bases de données et SQL | NUM07 |
| T07 | Git, collaboration et DevOps de base | NUM09 + NUM15 |
| T08 | Développement front-end (React) | NUM10 |
| T09 | Back-end et API (Node.js, Spring Boot) | NUM11 + NUM35 + NUM36 |
| T10 | Développement mobile | NUM14 |
| T11 | Réseaux informatiques | NUM16 + NUM20 |
| T12 | Administration systèmes | NUM17 + NUM18 |
| T13 | Cloud et virtualisation | NUM19 |
| T14 | Cybersécurité : fondamentaux | NUM22 |
| T15 | Support technique et helpdesk | NUM21 |
| T16 | Analyse de données et BI | NUM26 + NUM27 |
| T17 | Data science et IA | NUM28 + NUM29 + NUM30 |
| T18 | Télécoms, fibre et réseaux d'accès | NUM31 + NUM32 + NUM33 + NUM34 |
| T19 | Architecture logicielle et qualité du code | NUM12 + NUM13 |
| S01 | Fondamentaux du corps humain | SAN01 |
| S02 | Hygiène, asepsie, prévention des infections | SAN02 |
| S03 | Soins infirmiers de base | SAN03 |
| S04 | Pathologies courantes et santé tropicale | SAN09 |
| S05 | Pharmacologie et dispensation | SAN06 + SAN07 |
| S06 | Gestion d'une pharmacie | SAN07 + SAN08 |
| S07 | Premiers secours et urgences | SAN13 + SAN14 |
| S08 | Santé maternelle et infantile | SAN11 + SAN12 |
| S09 | Laboratoire et analyses biomédicales | SAN16 + SAN17 |
| S10 | Raisonnement clinique et sémiologie | SAN10 |
| S11 | Santé publique et éducation sanitaire | SAN18 + SAN19 + SAN20 |
| S12 | Secrétariat médical et administration de santé | SAN21 |
| M01 | Fondamentaux du marketing | MED04 |
| M02 | Marketing digital et réseaux sociaux | MED05 + MED06 |
| M03 | Communication d'entreprise et RP | MED01 + MED03 |
| M04 | Rédaction et création de contenu | MED09 |
| M05 | Journalisme et reportage | MED10 |
| M06 | Production audiovisuelle | MED12 + MED13 + MED14 + MED15 |
| M07 | Design graphique | MED16 |
| M08 | UX/UI design | MED18 |
| M09 | Publicité et stratégie de marque | MED07 + MED08 |
| M10 | Organisation d'événements | MED20 |
| J01 | Introduction au droit congolais et OHADA | JUR01 |
| J02 | Droit des affaires OHADA | JUR05 + JUR06 |
| J03 | Droit du travail et protection sociale | JUR07 |
| J04 | Droit civil, famille et foncier | JUR02 + JUR04 |
| J05 | Droit pénal et procédure | JUR08 |
| J06 | Rédaction juridique et contrats | JUR10 (+ JUR06) |
| J07 | Juriste d'entreprise : conformité | JUR11 |
| J08 | Pratique des professions judiciaires (greffe, notariat, huissier) | JUR12 + JUR13 + JUR14 ; notariat non couvert |
| D01 | Fondamentaux de la pédagogie | EDU01 |
| D02 | Conduite de classe, primaire et secondaire | EDU03 + EDU04 + EDU05 |
| D03 | Évaluation des apprentissages | EDU07 |
| D04 | Ingénierie de formation et formation des adultes | EDU09 + EDU10 |
| D05 | Outils numériques pour enseigner | EDU12 |
| D06 | Méthodologie de la recherche et rédaction scientifique | EDU13 + EDU15 |
| D07 | Mise à niveau disciplinaire | EDU17 |
| G01 | Fondamentaux de l'agronomie | AGR01 |
| G02 | Production végétale | AGR03 + AGR04 + AGR05 |
| G03 | Élevage et santé animale | AGR06 + AGR07 |
| G04 | Pêche et aquaculture | AGR09 + AGR19 |
| G05 | Transformation et conservation | AGR10 |
| G06 | Gestion d'exploitation et commercialisation | AGR11 |
| G07 | Déchets et assainissement | AGR13 |
| G08 | Environnement et développement durable | AGR14 |
| G09 | Gestion durable des forêts | AGR15 + AGR16 |
| G10 | Sciences de la terre, SIG et cartographie | AGR17 + AGR18 |
| H01 | Fondamentaux de l'hôtellerie-restauration | HOT01 + HOT02 |
| H02 | Cuisine | HOT03 |
| H03 | Pâtisserie et boulangerie | HOT05 |
| H04 | Service en salle et bar | HOT06 |
| H05 | Hébergement et réception | HOT08 + HOT09 |
| H06 | Tourisme, guidage et voyages | HOT11 + HOT12 |
| H07 | Gestion d'un restaurant ou d'un hôtel | HOT13 |
| P01 | Fondamentaux de la prévention des risques | SEC02 (+ TR11) |
| P02 | Sécurité privée et gardiennage | SEC08 |
| P03 | Responsable HSE | SEC03 |
| P04 | Sécurité incendie et gestion de crise | SEC04 + SEC05 + SEC06 |
| V01 | Fondamentaux du travail social | SOC01 |
| V02 | Accompagner les publics vulnérables | SOC02 + SOC03 + SOC04 |
| V03 | Développement communautaire et animation locale | SOC05 |
| V04 | Projets de développement et ONG | SOC07 + SOC08 |
| V05 | Médiation, résolution de conflits et droits humains | SOC09 + SOC10 |
| R01 | Coiffure | ART01 + ART02 |
| R02 | Esthétique et soins du corps | ART04 |
| R03 | Couture, stylisme et confection | ART06 + ART07 + ART09 |
| R04 | Services à domicile et entretien | ART15 + ART16 |
| R05 | Dépannage téléphones et électroménager | ART12 + ART13 + ART14 |
| R06 | Hygiène et accueil en salon | leçons de ART01 / ART04 |
| X01 | Fondamentaux pétroliers et miniers | ENE01 |
| X02 | Forage et production pétrolière | ENE05 + ENE06 + ENE07 (+ ENE08) |
| X03 | Mines et carrières | ENE04 (+ ENE02) |
| X04 | Production et distribution d'électricité | ENE09 |
| X05 | Énergies renouvelables et solaire | ENE11 + ENE12 |
| X06 | HSE des sites pétroliers | ENE13 |

**Éléments de l'ancienne proposition sans équivalent direct** : notariat (J08), gestion de salon (R06, absorbée en leçons), mise à niveau disciplinaire (D07 → EDU17, à cadrer). Les autres éléments sont couverts.

**Éléments de la v2.0 que l'ancienne proposition n'avait pas** : nombreux modules de spécialisation (forage offshore, audit, actuariat, UX/UI, direction artistique, métrologie, usinage, etc.) conservés comme modules spécialisés.

## 6. Correspondance v2.0 → version 3.0 (modules retirés)

Voir `decisions-anti-fragmentation.md` (table complète des 49 retraits).
