# ORIENT — Parcours tests et assemblage

**16 décembre 2026**

Les cinq parcours pilotes sont assemblés à partir du catalogue. Un contrôle automatique vérifie que chaque prérequis est présent dans le parcours et placé **avant** le module qui en dépend. L'ordre proposé respecte ces dépendances ; l'ordre pédagogique fin (alternance théorie/pratique) relève de la conception des parcours.

> Ces parcours illustrent l'assemblage ; ils ne sont pas des programmes validés. Durées et nombre de leçons ne sont pas estimés ici.

## Assistant comptable

| # | Module | Titre | Type | Prérequis | Alerte |
|---|---|---|---|---|---|
| 1 | TR01 | Apprendre, raisonner et développer son autonomie | Transversal | — | — |
| 2 | TR07 | Les bases de l'informatique | Transversal | — | — |
| 3 | TR08 | Bureautique et documents professionnels | Transversal | TR07 | — |
| 4 | TR06 | Mathématiques appliquées au travail | Transversal | — | — |
| 5 | TR03 | Communication professionnelle et documentation du travail | Transversal | — | — |
| 6 | FIN01 | Fondamentaux de la comptabilité et du système OHADA | Spécialisé | TR06 | Confiance faible |
| 7 | FIN02 | Comptabilité des opérations courantes | Spécialisé | FIN01 | — |
| 8 | FIN10 | Outils et logiciels de gestion comptable | Spécialisé | FIN02, TR07 | — |
| 9 | FIN04 | Trésorerie, caisse et rapprochements bancaires | Partagé | FIN02 | — |
| 10 | FIN06 | Fiscalité des entreprises et obligations déclaratives au Congo | Spécialisé | FIN02 | Confiance faible |
| 11 | FIN07 | Clôture comptable et établissement des états financiers | Spécialisé | FIN02, FIN04 | — |
| 12 | TR18 | Éthique, intégrité et responsabilité professionnelle | Transversal | — | — |
| 13 | TR17 | Recherche d'emploi et insertion professionnelle | Transversal | TR03 | — |

**Modules optionnels selon le poste** : TR09 (Tableurs et analyse de données appliqués), FIN05 (Comptabilité analytique et calcul des coûts), FIN09 (Contrôle de gestion et analyse financière).

**Contrôle** : aucun prérequis manquant, ordre valide.

**Remarque de conception** : FIN09 en option selon le poste ; il suppose FIN05 et TR09.

## Développeur Java junior

| # | Module | Titre | Type | Prérequis | Alerte |
|---|---|---|---|---|---|
| 1 | TR01 | Apprendre, raisonner et développer son autonomie | Transversal | — | — |
| 2 | TR07 | Les bases de l'informatique | Transversal | — | — |
| 3 | TR06 | Mathématiques appliquées au travail | Transversal | — | — |
| 4 | NUM01 | Algorithmique et logique de programmation | Spécialisé | TR07, TR06 | — |
| 5 | NUM02 | Structures de données et complexité | Spécialisé | NUM01 | — |
| 6 | NUM06 | Programmation Java et écosystème JVM | Spécifique (technologie) | NUM01 | — |
| 7 | NUM07 | Bases de données relationnelles : modélisation et SQL | Partagé | NUM01 | — |
| 8 | NUM09 | Git, gestion de versions et collaboration | Partagé | NUM01 | — |
| 9 | NUM11 | Développement backend et conception d'API | Spécialisé | NUM01, NUM07 | — |
| 10 | NUM35 | Spring Boot et développement backend Java | Spécifique (technologie) | NUM06, NUM11, NUM07 | — |
| 11 | NUM13 | Tests logiciels, qualité et maintenance du code | Spécialisé | NUM01, NUM09 | — |
| 12 | TR03 | Communication professionnelle et documentation du travail | Transversal | — | — |
| 13 | TR04 | Collaboration et travail en équipe | Transversal | — | — |
| 14 | TR17 | Recherche d'emploi et insertion professionnelle | Transversal | TR03 | — |

**Modules optionnels selon le poste** : NUM15 (Intégration continue, déploiement et DevOps), NUM17 (Administration Linux et systèmes Unix).

**Contrôle** : aucun prérequis manquant, ordre valide.

**Remarque de conception** : NUM35 (Spring Boot) n'existait pas dans la v2.0 ; NUM15 selon l'environnement de travail.

## Lead Developer Java

| # | Module | Titre | Type | Prérequis | Alerte |
|---|---|---|---|---|---|
| 1 | TR01 | Apprendre, raisonner et développer son autonomie | Transversal | — | — |
| 2 | TR07 | Les bases de l'informatique | Transversal | — | — |
| 3 | TR06 | Mathématiques appliquées au travail | Transversal | — | — |
| 4 | TR05 | Organisation, gestion du temps et des priorités | Transversal | — | — |
| 5 | NUM01 | Algorithmique et logique de programmation | Spécialisé | TR07, TR06 | — |
| 6 | NUM02 | Structures de données et complexité | Spécialisé | NUM01 | — |
| 7 | NUM06 | Programmation Java et écosystème JVM | Spécifique (technologie) | NUM01 | — |
| 8 | NUM07 | Bases de données relationnelles : modélisation et SQL | Partagé | NUM01 | — |
| 9 | NUM09 | Git, gestion de versions et collaboration | Partagé | NUM01 | — |
| 10 | NUM11 | Développement backend et conception d'API | Spécialisé | NUM01, NUM07 | — |
| 11 | NUM35 | Spring Boot et développement backend Java | Spécifique (technologie) | NUM06, NUM11, NUM07 | — |
| 12 | NUM13 | Tests logiciels, qualité et maintenance du code | Spécialisé | NUM01, NUM09 | — |
| 13 | NUM16 | Réseaux informatiques et protocoles | Partagé | TR07 | — |
| 14 | NUM17 | Administration Linux et systèmes Unix | Spécialisé | TR07 | — |
| 15 | NUM22 | Cybersécurité : fondamentaux | Spécialisé | TR07 | — |
| 16 | NUM15 | Intégration continue, déploiement et DevOps | Partagé | NUM09, NUM11, NUM17 | — |
| 17 | NUM12 | Architecture logicielle et conception de systèmes | Spécialisé | NUM11, NUM13 | — |
| 18 | NUM23 | Sécurité des systèmes, réseaux et applications | Spécialisé | NUM22, NUM16, NUM17 | — |
| 19 | TR03 | Communication professionnelle et documentation du travail | Transversal | — | — |
| 20 | TR04 | Collaboration et travail en équipe | Transversal | — | — |
| 21 | TR13 | Gestion de projet et coordination | Partagé | TR03, TR05 | — |
| 22 | TR14 | Management et encadrement d'équipe | Partagé | TR04, TR13 | — |

**Modules optionnels selon le poste** : ADM06 (Pilotage avancé de projets : coûts, risques, parties prenantes, agile), NUM19 (Virtualisation, conteneurs et infrastructure cloud).

**Contrôle** : aucun prérequis manquant, ordre valide.

**Remarque de conception** : Le parcours junior est un socle ; NUM12, NUM15, NUM23 et le leadership (TR13, TR14) s'y ajoutent. Les systèmes distribués restent à cadrer dans NUM12.

## Technicien solaire photovoltaïque

| # | Module | Titre | Type | Prérequis | Alerte |
|---|---|---|---|---|---|
| 1 | TR06 | Mathématiques appliquées au travail | Transversal | — | — |
| 2 | TR07 | Les bases de l'informatique | Transversal | — | — |
| 3 | TR11 | Santé, sécurité et prévention au travail | Transversal | — | — |
| 4 | TR03 | Communication professionnelle et documentation du travail | Transversal | — | — |
| 5 | TR18 | Éthique, intégrité et responsabilité professionnelle | Transversal | — | — |
| 6 | IND01 | Fondamentaux de l'ingénierie et des systèmes industriels | Partagé | TR06 | — |
| 7 | IND02 | Lecture de plans et dessin technique industriel | Partagé | TR06 | — |
| 8 | IND04 | Électricité : principes et électrotechnique | Partagé | TR06 | — |
| 9 | IND25 | Sécurité des opérations industrielles et consignation | Partagé | TR11 | Réglementé / habilitation |
| 10 | IND05 | Installation, câblage et distribution électrique (bâtiment et industrie) | Spécialisé | IND04, TR11 | Réglementé / habilitation |
| 11 | ENE01 | Fondamentaux des industries extractives et énergétiques | Partagé | — | — |
| 12 | ENE11 | Énergies renouvelables et systèmes solaires photovoltaïques | Spécialisé | IND04 | — |
| 13 | ENE12 | Dimensionnement, installation et maintenance solaire | Spécialisé | ENE11, IND05 | Réglementé / habilitation |
| 14 | IND13 | Maintenance industrielle : préventive, corrective, diagnostic et GMAO | Spécialisé | IND01, IND25 | Réglementé / habilitation |
| 15 | ENE14 | Maintenance des équipements et installations énergétiques | Spécialisé | IND13, ENE01 | Réglementé / habilitation |

**Contrôle** : aucun prérequis manquant, ordre valide.

**Remarque de conception** : Prérequis IND13 pour ENE14 à vérifier : il alourdit le parcours d'un installateur. À arbitrer (leçons dédiées de maintenance solaire dans ENE12 ?).

## Agent logistique

| # | Module | Titre | Type | Prérequis | Alerte |
|---|---|---|---|---|---|
| 1 | TR03 | Communication professionnelle et documentation du travail | Transversal | — | — |
| 2 | TR05 | Organisation, gestion du temps et des priorités | Transversal | — | — |
| 3 | TR06 | Mathématiques appliquées au travail | Transversal | — | — |
| 4 | TR07 | Les bases de l'informatique | Transversal | — | — |
| 5 | TR11 | Santé, sécurité et prévention au travail | Transversal | — | — |
| 6 | TR16 | Relation client et qualité de service | Partagé | TR03 | — |
| 7 | LOG01 | Fondamentaux de la logistique et de la chaîne d'approvisionnement | Partagé | TR06 | — |
| 8 | LOG02 | Gestion des stocks et des entrepôts | Partagé | LOG01, TR06, TR07 | — |
| 9 | LOG05 | Manutention, équipements de levage et sécurité des opérations | Spécialisé | TR11 | Réglementé / habilitation |

**Modules optionnels selon le poste** : LOG06 (Planification des flux et approvisionnement), LOG07 (Transport routier de marchandises, livraison et documents de transport).

**Contrôle** : aucun prérequis manquant, ordre valide.

**Remarque de conception** : LOG06 selon les responsabilités d'approvisionnement ; LOG07 si le poste inclut les documents de transport.

## Constats sur le test d'assemblage

- Les cinq parcours se construisent sans prérequis manquant ni répétition de module.
- Le parcours **Technicien solaire** est long à cause de la chaîne IND25 → IND13 → ENE14 ; la proportion est à arbitrer avec les fiches métier.
- Le parcours **Agent logistique** est plus court qu'en v2.0 parce que LOG03 et LOG04 sont absorbés dans LOG02, conformément à l'exemple validé.
- Les métiers de bureau, du numérique, manuel, de soin, scientifique et créatif devront être testés dans une deuxième vague (un parcours de soin ou de création ne figure pas parmi les cinq pilotes).