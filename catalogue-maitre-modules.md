# ORIENT — Catalogue maître des modules de formation

**Version 3.0 (proposition de consolidation) · 16 décembre 2026 · statut : proposition à valider, non publiée**

Ce catalogue réconcilie la proposition à environ 150 modules, la v2.0 (320 modules) et les cinq modules détaillés validés (TR07, FIN01, NUM06, LOG02, IND13). Il applique la règle anti-fragmentation : avant de garder un module, on vérifie s'il peut être une leçon complète d'un module existant.

> **Ce qui n'est pas vérifié.** Aucune donnée Supabase n'a été interrogée dans cette session. Les compétences ORIENT (5 903), les métiers (2 071) et les offres ne sont donc **pas rattachés** module par module. Les métiers cités sont des hypothèses issues des documents et de connaissances générales, à croiser avec `intelligence.occupations`. Les documents 06 à 14 et le dossier `code/AUDIT/offre-formation-orient-v1/` n'ont pas été consultés : les 24 modules V1 ne sont pas réconciliés ici (voir `reconciliation-anciens-catalogues.md`).

## 1. Chiffres clés

- **279 modules** (v2.0 : 320 ; ancienne proposition : environ 150). 49 modules de la v2.0 deviennent des leçons d'un autre module ; 8 modules sont ajoutés.
- Types : 15 transversaux, 56 partagés, 204 spécialisés, 4 spécifiques à une technologie.
- 40 modules touchent une activité réglementée ou une habilitation (marqueur *Réglementé*) ; 25 dépendent de textes ou d'un contexte à sourcer (marqueur *Confiance faible*).
- Ce nombre n'est pas une cible : il résulte de l'application de la règle anti-fragmentation et reste à confronter aux fiches métiers.

| Bloc | Modules v2.0 | Retirés (devenus leçons) | Ajoutés | Modules proposés |
|---|---|---|---|---|
| TR — Socle transversal | 21 | 2 | 0 | 19 |
| SOC — Action sociale et développement | 10 | 1 | 0 | 9 |
| ADM — Administration, gestion et RH | 14 | 5 | 0 | 9 |
| AGR — Agriculture, environnement et ressources naturelles | 18 | 2 | 1 | 17 |
| ART — Artisanat et services personnels | 16 | 3 | 0 | 13 |
| BTP — BTP et architecture | 19 | 1 | 0 | 18 |
| COM — Commerce, vente et relation client | 14 | 7 | 0 | 7 |
| MED — Communication, médias et création | 20 | 3 | 0 | 17 |
| JUR — Droit et justice | 15 | 1 | 2 | 16 |
| EDU — Éducation, formation et recherche | 16 | 2 | 1 | 15 |
| ENE — Extraction et énergie | 14 | 2 | 0 | 12 |
| FIN — Finance, comptabilité, banque et assurance | 20 | 2 | 0 | 18 |
| HOT — Hôtellerie, restauration et tourisme | 14 | 4 | 0 | 10 |
| NUM — Informatique, numérique et télécoms | 34 | 1 | 2 | 35 |
| IND — Ingénierie, industrie et maintenance | 25 | 4 | 1 | 22 |
| SAN — Santé et pharmacie | 21 | 1 | 1 | 21 |
| SEC — Sécurité, prévention et protection | 13 | 4 | 0 | 9 |
| LOG — Transport et logistique | 16 | 4 | 0 | 12 |
| **Total** | **320** | **49** | **8** | **279** |

## 2. Comment lire le catalogue

**Hiérarchie** : Parcours → Modules → Leçons → Scènes → Activités → Évaluations → Preuves de maîtrise. Ce document ne décrit que les modules.

**Types**
- *Transversal* : utile à presque tous les parcours, sélectionné selon le besoin réel du métier.
- *Partagé* : objectifs et critères communs à plusieurs sous-familles ou familles ; la spécialisation vient dans un module distinct.
- *Spécialisé* : domaine complet propre à une sous-famille ou à un petit groupe.
- *Spécifique* : lié à une technologie précise (Java, JavaScript, Spring Boot, Node.js).

**Colonnes**
- *Sous-familles* : numéros du référentiel (1 à 79), voir `matrice-couverture-79-sous-familles.md`.
- *Prérequis* : modules à avoir suivis avant (prérequis durs uniquement ; le socle recommandé est précisé dans les parcours).
- *Décision* : décision anti-fragmentation, détail dans `decisions-anti-fragmentation.md`.
- *Priorité* : 1 = socle ou volume probable et parcours pilotes ; 2 = standard ; 3 = niche ou avancé. **Priorités provisoires** : elles doivent être confirmées par la fréquence des métiers et des offres dans Supabase.
- *Alertes* : *Réglementé / habilitation* = une formation numérique ne remplace ni diplôme, ni agrément, ni pratique encadrée ; *Confiance faible* = contenu dépendant de textes officiels congolais ou régionaux à sourcer.

**Champs identiques pour tous les modules** (non répétés) :
- *Compétences ORIENT associées* : à rattacher à partir de `intelligence.occupation_skills` (non disponible ici).
- *Justification d'autonomie* : générique par type, la justification fine se rédige dans la fiche module (phase de conception).
- *Sources et confiance* : structure du domaine issue de la v2.0, de la proposition à 150 modules, des modules validés et de connaissances générales ; confiance **Moyenne** sauf mention *Confiance faible*. Aucun module n'est « validé » : statut **Proposition**.

## 3. Catalogue par bloc

### TR — Socle transversal (19 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| TR01 | Apprendre, raisonner et développer son autonomie | Transversal | Toutes | — | Conserver + absorbe TR19 | 1 | — |
| TR02 | Comprendre le monde professionnel | Transversal | Toutes | — | Conserver | 1 | — |
| TR03 | Communication professionnelle et documentation du travail | Transversal | Toutes | — | Conserver + absorbe TR20 | 1 | — |
| TR04 | Collaboration et travail en équipe | Transversal | Toutes | — | Conserver | 2 | — |
| TR05 | Organisation, gestion du temps et des priorités | Transversal | Toutes | — | Conserver | 2 | — |
| TR06 | Mathématiques appliquées au travail | Transversal | Toutes | — | Conserver | 1 | — |
| TR07 | Les bases de l'informatique | Transversal | Toutes | — | Redéfini | 1 | — |
| TR08 | Bureautique et documents professionnels | Transversal | Toutes | TR07 | Conserver | 1 | — |
| TR09 | Tableurs et analyse de données appliqués | Transversal | Toutes | TR08, TR06 | Conserver | 2 | — |
| TR10 | Anglais professionnel | Transversal | Toutes | — | Conserver | 2 | — |
| TR11 | Santé, sécurité et prévention au travail | Transversal | Toutes | — | Conserver | 1 | — |
| TR12 | Qualité, amélioration continue et méthodes Lean | Transversal | Toutes | TR01 | Conserver + absorbe IND19 | 2 | — |
| TR13 | Gestion de projet et coordination | Partagé | 5; 6; 2; 56 | TR03, TR05 | Conserver | 2 | — |
| TR14 | Management et encadrement d'équipe | Partagé | 6; 7 | TR04, TR13 | Conserver | 2 | — |
| TR15 | Entrepreneuriat et gestion d'une petite activité | Partagé | 6; 13; 15; 16; 17; 18; 19; 28 | TR06, TR03 | Conserver | 2 | — |
| TR16 | Relation client et qualité de service | Partagé | 26; 28; 8; 51; 52; 53 | TR03 | Conserver | 1 | — |
| TR17 | Recherche d'emploi et insertion professionnelle | Transversal | Toutes | TR03 | Conserver | 1 | — |
| TR18 | Éthique, intégrité et responsabilité professionnelle | Transversal | Toutes | — | Conserver | 2 | — |
| TR21 | Initiation à l'intelligence artificielle au travail | Transversal | Toutes | TR07 | Conserver | 2 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| TR01 | Méthodes d'apprentissage, mémorisation, pratique, recherche d'information, autoévaluation ; raisonnement, hypothèses, vérification, esprit critique. | Tous les métiers |
| TR02 | Entreprise, organisation, secteurs, statuts, contrats, droits et devoirs, protection sociale (règles congolaises à vérifier). | Tous les métiers |
| TR03 | Écrit, oral, téléphone, courriel, comptes rendus, procédures, rapports, consignes, passation, archivage. | Tous les métiers |
| TR04 | Coopération, responsabilités, coordination, conflits, feedback. | Tous les métiers |
| TR05 | Planification personnelle, délais, charge de travail, suivi des tâches. | Tous les métiers |
| TR06 | Calculs, proportions, pourcentages, mesures, conversions, statistiques utiles au quotidien professionnel. | Tous les métiers |
| TR07 | Fonctionnement d'un ordinateur, système d'exploitation, fichiers, logiciels, Internet, communication numérique, sécurité de base (9 leçons, cf. exemple validé). | Tous les métiers |
| TR08 | Traitement de texte, tableur introductif, présentations, PDF, impression. | Tous les métiers de bureau |
| TR09 | Formules, fonctions, tableaux croisés, graphiques, nettoyage et interprétation de données. | Comptable, gestionnaire, analyste, commercial |
| TR10 | Vocabulaire métier, lecture de documentation, échanges professionnels. | Tous les métiers (surtout numérique, industrie, tourisme) |
| TR11 | Risques généraux, gestes de prévention, ergonomie, signalement. Ne remplace pas les modules de sécurité propres à un site. | Tous les métiers |
| TR12 | Procédures, traçabilité, contrôle, 5S, Lean, résolution de problèmes, PDCA. | Opérateur, technicien, superviseur, qualiticien |
| TR13 | Objectifs, périmètre, planning, ressources, risques, suivi (socle partagé ; approfondissement dans ADM06). | Chef de projet junior, développeur confirmé, coordinateur |
| TR14 | Répartition du travail, motivation, supervision, évaluation. | Chef d'équipe, responsable, lead |
| TR15 | Proposition de valeur, clientèle, coûts, prix, trésorerie, obligations, passage de l'informel au formel. | Artisan, commerçant, exploitant agricole, indépendant |
| TR16 | Accueil, écoute, compréhension du besoin, réclamations de premier niveau, fidélisation. | Vendeur, réceptionniste, agent d'accueil, serveur |
| TR17 | CV, candidature, entretien, portfolio, réseau, marché de l'emploi congolais. | Tous les métiers |
| TR18 | Confidentialité, déontologie, conflits d'intérêts, responsabilité. | Tous les métiers |
| TR21 | Usages pertinents, limites, vérification, confidentialité, assistance à la productivité. | Tous les métiers de bureau |

### SOC — Action sociale et développement (9 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| SOC01 | Fondamentaux du travail social et de l'accompagnement | Spécialisé | 4; 3 | — | Conserver | 2 | — |
| SOC02 | Évaluation des besoins et accompagnement individuel | Spécialisé | 4; 3 | SOC01 | Conserver | 2 | — |
| SOC03 | Développement de l'enfant et accompagnement de la petite enfance | Spécialisé | 3 | SOC01 | Redéfini | 2 | Réglementé / habilitation |
| SOC04 | Accompagnement du handicap et des publics vulnérables | Spécialisé | 4; 3 | SOC01 | Conserver | 2 | — |
| SOC05 | Développement communautaire : mobilisation, diagnostic participatif et action locale | Spécialisé | 1 | SOC01 | Conserver + absorbe SOC06 | 2 | — |
| SOC07 | Conception et gestion de projets humanitaires et de développement | Spécialisé | 2; 1 | TR13 | Conserver | 2 | — |
| SOC08 | Suivi, évaluation, redevabilité et apprentissage | Partagé | 2; 1; 40 | SOC07, TR06 | Conserver | 2 | — |
| SOC09 | Protection, droits humains et prévention des violences | Spécialisé | 4; 2; 3 | SOC01 | Conserver | 2 | Confiance faible |
| SOC10 | Médiation sociale et résolution de conflits | Partagé | 4; 1; 7 | TR04 | Conserver | 3 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| SOC01 | Valeurs, éthique, cadre institutionnel, publics, posture d'accompagnement. | Assistant social, éducateur, agent social |
| SOC02 | Entretien, diagnostic social, projet individuel, suivi, dossier social. | Assistant social, éducateur spécialisé |
| SOC03 | Développement moteur, cognitif, affectif ; éveil, soins, sécurité, alimentation, relation avec les familles. La protection de l'enfance passe en SOC09. | Éducateur de jeunes enfants, auxiliaire de crèche, assistante maternelle |
| SOC04 | Types de handicap, adaptation de l'accompagnement, autonomie, accessibilité, droits. | Éducateur spécialisé, aide médico-social, accompagnant |
| SOC05 | Animation, mobilisation locale, diagnostic participatif, plan d'action communautaire, partenariats. | Animateur communautaire, agent de développement local |
| SOC07 | Cadre logique, budget, financement bailleurs, mise en œuvre, logistique de projet, redevabilité. | Coordinateur de projet, chargé de programme |
| SOC08 | Indicateurs, collecte, analyse, rapports, évaluation, apprentissage organisationnel. | Chargé de suivi-évaluation, chargé de projet |
| SOC09 | Droits fondamentaux, protection de l'enfance, violences basées sur le genre, signalement, orientation. | Assistant social, agent humanitaire, éducateur |
| SOC10 | Écoute, médiation, négociation, gestion de conflits communautaires et professionnels. | Médiateur, animateur, assistant social, gestionnaire RH |

### ADM — Administration, gestion et RH (9 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| ADM01 | Gestion administrative et documentaire | Spécialisé | 8; 6 | TR08 | Conserver + absorbe ADM03 | 1 | — |
| ADM02 | Secrétariat, assistanat de direction et gestion d'agenda | Spécialisé | 8 | ADM01, TR03 | Conserver + absorbe ADM04 | 1 | — |
| ADM05 | Organisation, gouvernance et pilotage d'une organisation | Spécialisé | 6 | TR13, TR09, TR06 | Conserver + absorbe ADM07, ADM14 | 2 | — |
| ADM06 | Pilotage avancé de projets : coûts, risques, parties prenantes, agile | Spécialisé | 5 | TR13, TR06 | Redéfini | 2 | — |
| ADM08 | Fondamentaux de la gestion des ressources humaines | Spécialisé | 7 | TR02 | Conserver | 2 | — |
| ADM09 | Recrutement, sélection et intégration du personnel | Spécialisé | 7 | ADM08 | Conserver | 2 | — |
| ADM10 | Administration du personnel et relations sociales | Spécialisé | 7 | ADM08, JUR07 | Conserver + absorbe ADM13 | 2 | — |
| ADM11 | Paie, rémunération et obligations sociales | Spécialisé | 7 | ADM10, TR06, TR09 | Conserver | 2 | Confiance faible |
| ADM12 | Formation, développement des compétences et gestion des carrières | Spécialisé | 7 | ADM08 | Conserver | 3 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| ADM01 | Courrier, classement, archivage, dossiers, circuits de validation, communication administrative. | Agent administratif, secrétaire, assistant administratif |
| ADM02 | Agenda, accueil, réunions et comptes rendus, voyages, filtrage, confidentialité. | Secrétaire, assistant de direction |
| ADM05 | Structure, procédures, gouvernance, budget simple, tableaux de bord, pilotage de la performance. | Gérant, directeur, responsable administratif |
| ADM06 | Estimation, budget, risques, parties prenantes, méthodes agiles et prédictives, suivi de portefeuille. | Chef de projet, PMO, coordinateur de programme |
| ADM08 | Fonctions RH, cycle de vie du salarié, organisation RH, indicateurs de base. | Assistant RH, gestionnaire RH |
| ADM09 | Besoin, offre, tri, entretiens, décision, onboarding. | Chargé de recrutement, assistant RH |
| ADM10 | Contrats, dossiers, absences, discipline, représentation du personnel, gestion des conflits. | Gestionnaire du personnel, responsable RH |
| ADM11 | Éléments de paie, cotisations et déclarations sociales (règles congolaises à vérifier), bulletins, logiciels de paie. | Gestionnaire de paie, comptable paie |
| ADM12 | Plan de formation, évaluation des performances, parcours de carrière. | Responsable formation, responsable RH |

### AGR — Agriculture, environnement et ressources naturelles (17 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| AGR01 | Fondamentaux de l'agronomie et des systèmes agricoles | Partagé | 13; 9; 14 | — | Conserver | 1 | — |
| AGR02 | Sols, fertilité, irrigation et gestion de l'eau | Spécialisé | 13; 14 | AGR01 | Conserver | 2 | — |
| AGR03 | Cultures vivrières et de rente : conduite des productions végétales | Spécialisé | 13 | AGR01, AGR02 | Conserver | 1 | — |
| AGR04 | Maraîchage, horticulture et cultures spécialisées | Spécialisé | 13 | AGR01, AGR02 | Conserver | 1 | — |
| AGR05 | Protection des cultures et gestion intégrée des ravageurs | Spécialisé | 13 | AGR01 | Conserver | 2 | — |
| AGR06 | Élevage : conduite des productions animales, alimentation et reproduction | Spécialisé | 9 | AGR01 | Conserver + absorbe AGR08 | 1 | — |
| AGR07 | Santé animale et prévention des maladies | Spécialisé | 9 | AGR06 | Conserver | 2 | Réglementé / habilitation |
| AGR09 | Aquaculture et pisciculture | Spécialisé | 12 | AGR01 | Redéfini | 2 | — |
| AGR10 | Transformation, conservation et valorisation des produits agricoles | Partagé | 13; 12; 9; 50 | HOT02 | Conserver | 2 | — |
| AGR11 | Gestion d'exploitation agricole, coopératives et commercialisation | Spécialisé | 13; 12; 9 | TR15, TR06 | Conserver + absorbe AGR12 | 2 | — |
| AGR13 | Gestion des déchets et assainissement | Spécialisé | 10 | TR11 | Conserver | 2 | — |
| AGR14 | Gestion environnementale et études d'impact | Spécialisé | 10; 11; 14 | — | Conserver | 2 | Confiance faible |
| AGR15 | Gestion durable des forêts et biodiversité | Spécialisé | 11 | — | Conserver | 2 | — |
| AGR16 | Exploitation forestière responsable et traçabilité | Spécialisé | 11 | AGR15 | Conserver | 2 | Confiance faible |
| AGR17 | Géologie, pédologie et sciences de la terre | Partagé | 14; 41; 13 | TR06 | Conserver | 2 | — |
| AGR18 | Cartographie, SIG et observation du territoire | Partagé | 14; 11; 10; 24; 20 | TR07, TR06 | Conserver | 2 | — |
| AGR19 | Pêche artisanale et gestion des ressources halieutiques | Spécialisé | 12 | TR11 | Nouveau | 2 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| AGR01 | Sol, climat, plantes, systèmes de production, agroécologie, cycle cultural. | Agriculteur, technicien agricole, éleveur |
| AGR02 | Analyse du sol, fertilisation, irrigation, drainage, gestion de l'eau. | Technicien agricole, conseiller agricole |
| AGR03 | Manioc, maïs, banane plantain, arachide, riz, palmier à huile, cacao, café : itinéraires techniques. | Agriculteur, chef d'exploitation |
| AGR04 | Légumes, pépinière, serres légères, planification des cultures, récolte. | Maraîcher, horticulteur |
| AGR05 | Ravageurs, maladies, lutte intégrée, produits phytosanitaires et sécurité d'emploi. | Technicien agricole, conseiller |
| AGR06 | Volaille, porcins, caprins, bovins ; logement, alimentation, reproduction, suivi des performances. | Éleveur, technicien d'élevage |
| AGR07 | Maladies courantes, prophylaxie, hygiène, biosécurité, soins de base. Les actes vétérinaires restent réservés aux professionnels diplômés. | Auxiliaire vétérinaire, technicien d'élevage, vétérinaire |
| AGR09 | Étangs, espèces, alimentation, qualité de l'eau, santé des poissons, récolte. | Pisciculteur, technicien aquacole |
| AGR10 | Séchage, fumage, conservation, transformation artisanale, qualité, emballage, valorisation. | Transformateur, technicien agroalimentaire, entrepreneur |
| AGR11 | Comptes d'exploitation, planification, coopératives, circuits de distribution, prix, contrats. | Chef d'exploitation, gestionnaire de coopérative |
| AGR13 | Collecte, tri, valorisation, assainissement, gestion des sites, réglementation. | Agent d'assainissement, technicien déchets |
| AGR14 | Diagnostic environnemental, études d'impact, plan de gestion, conformité (cadre congolais à vérifier), ISO 14001. | Technicien environnement, chargé d'études |
| AGR15 | Écosystèmes forestiers du bassin du Congo, inventaire, aménagement, biodiversité, conservation. | Technicien forestier, agent de conservation |
| AGR16 | Techniques d'exploitation à impact réduit, traçabilité, légalité, certification (cadre à vérifier). | Exploitant forestier, chef de chantier forestier |
| AGR17 | Minéraux, roches, structures, sols, cartes géologiques, ressources en eau. | Géologue junior, pédologue, technicien |
| AGR18 | Cartes, coordonnées, SIG, télédétection, production de cartes thématiques. | Technicien SIG, forestier, urbaniste, topographe |
| AGR19 | Techniques et engins de pêche, ressources, réglementation, sécurité sur l'eau, conservation à bord. | Pêcheur artisanal, technicien halieutique |

### ART — Artisanat et services personnels (13 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| ART01 | Coiffure : fondamentaux, diagnostic du cheveu, soins et hygiène | Spécialisé | 15 | — | Conserver + absorbe ART03, ART05 | 1 | — |
| ART02 | Techniques de coupe, coiffage, tresses et coloration | Spécialisé | 15 | ART01 | Conserver | 1 | — |
| ART04 | Esthétique : soins du visage, du corps, des mains et maquillage | Spécialisé | 15 | — | Conserver | 2 | — |
| ART06 | Couture : fondamentaux et machine à coudre | Spécialisé | 16 | — | Conserver | 1 | — |
| ART07 | Patronage, coupe, confection, retouches et finitions | Spécialisé | 16 | ART06 | Conserver + absorbe ART08 | 1 | — |
| ART09 | Stylisme, création et développement d'une collection | Spécialisé | 16; 30 | ART07 | Conserver | 3 | — |
| ART10 | Menuiserie et travail du bois | Spécialisé | 17 | — | Conserver | 1 | — |
| ART11 | Fabrication, assemblage et finition de mobilier | Spécialisé | 17 | ART10 | Conserver | 2 | — |
| ART12 | Fondamentaux de la réparation d'équipements | Spécialisé | 18 | TR06, TR11 | Conserver | 1 | — |
| ART13 | Diagnostic et dépannage de téléphones et appareils électroniques | Spécialisé | 18 | ART12 | Conserver | 1 | — |
| ART14 | Maintenance d'appareils électroménagers | Spécialisé | 18 | ART12 | Conserver | 2 | — |
| ART15 | Techniques professionnelles de nettoyage et d'entretien | Spécialisé | 19 | TR11 | Conserver | 1 | — |
| ART16 | Services à la personne et assistance à domicile | Spécialisé | 19; 3 | TR16, TR11 | Conserver | 2 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| ART01 | Structure du cheveu, diagnostic, soins, hygiène et sécurité du salon, accueil client. | Coiffeur, tresseuse |
| ART02 | Coupes, brushing, tresses et coiffures protectrices, extensions, coloration. | Coiffeur, tresseuse |
| ART04 | Peau, soins, épilation, manucure, maquillage, hygiène et sécurité des produits. | Esthéticienne, prothésiste ongulaire, maquilleuse |
| ART06 | Tissus, outils, points, machine, coutures, mesures. | Couturier, apprenti tailleur |
| ART07 | Prise de mesures, patrons, coupe, assemblage, finitions, retouches, contrôle de qualité. | Couturier, tailleur, modéliste, retoucheur |
| ART09 | Recherche créative, croquis, collection, fabrication, présentation, positionnement. | Styliste, créateur de mode |
| ART10 | Essences, outils, débit, assemblages, machines à bois, sécurité. | Menuisier, ébéniste |
| ART11 | Conception de meubles, assemblage, finition, devis. | Ébéniste, fabricant de mobilier |
| ART12 | Outillage, démontage, mesures de base, électricité et électronique élémentaires, méthode de diagnostic. | Réparateur, dépanneur |
| ART13 | Architecture d'un téléphone, pannes courantes, remplacement de composants, logiciels, relation client. | Réparateur de téléphones, technicien électronique de proximité |
| ART14 | Réfrigérateur, machine à laver, fer, ventilateur, cuisinière : fonctionnement, pannes, réparation. | Dépanneur électroménager |
| ART15 | Produits, matériels, protocoles, sécurité, entretien de locaux et surfaces. | Agent d'entretien, agent de propreté |
| ART16 | Aide à la vie quotidienne, hygiène, repas, accompagnement, gestes de sécurité. | Aide à domicile, garde d'enfants |

### BTP — BTP et architecture (18 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| BTP01 | Lecture de plans et représentation du bâtiment | Partagé | 22; 23; 20; 21; 24 | TR06 | Conserver | 1 | — |
| BTP02 | Matériaux, outillage et techniques de construction | Partagé | 22; 23 | — | Conserver | 1 | — |
| BTP03 | Maçonnerie et construction en gros œuvre | Spécialisé | 22 | BTP01, BTP02 | Conserver | 1 | — |
| BTP04 | Béton armé, coffrage et ferraillage | Spécialisé | 22 | BTP03 | Conserver | 1 | — |
| BTP05 | Plomberie et installations sanitaires | Spécialisé | 23 | BTP01, BTP02 | Conserver | 1 | — |
| BTP07 | Revêtements, carrelage et finitions | Spécialisé | 23 | BTP01, BTP02 | Conserver | 2 | — |
| BTP08 | Peinture, décoration et finitions intérieures | Spécialisé | 23 | BTP02 | Conserver | 2 | — |
| BTP09 | Menuiserie du bâtiment et pose | Spécialisé | 23 | BTP01, ART10 | Conserver | 2 | — |
| BTP10 | Conduite et organisation de chantier | Spécialisé | 22; 23; 21 | BTP02, TR13 | Conserver | 2 | — |
| BTP11 | Métré, quantitatifs, devis et estimation des coûts | Spécialisé | 22; 23; 20 | BTP01, TR06, TR09 | Conserver | 2 | — |
| BTP12 | Topographie et levés de terrain | Spécialisé | 24 | BTP01, TR06 | Conserver | 2 | — |
| BTP13 | Terrassement et préparation des plateformes | Spécialisé | 21; 22 | BTP02 | Conserver | 2 | — |
| BTP14 | Conduite d'engins de chantier | Spécialisé | 21 | BTP13, TR11 | Conserver | 1 | Réglementé / habilitation |
| BTP15 | Routes, ouvrages d'art et infrastructures | Spécialisé | 22; 21 | BTP04, BTP12, BTP13 | Conserver | 3 | — |
| BTP16 | Architecture, conception et représentation du projet | Spécialisé | 20 | BTP01 | Conserver | 3 | Réglementé / habilitation |
| BTP17 | Urbanisme, aménagement et planification spatiale | Spécialisé | 20 | BTP16, AGR18 | Conserver | 3 | Confiance faible |
| BTP18 | Dessin assisté par ordinateur (DAO/CAO) : AutoCAD, Revit | Spécialisé | 20; 22; 24 | BTP01, TR07 | Redéfini | 2 | — |
| BTP19 | Gestion des risques et sécurité sur chantier | Partagé | 20; 21; 22; 23; 24 | TR11 | Conserver | 1 | Réglementé / habilitation |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| BTP01 | Échelles, cotation, plans, coupes, façades, symboles, lecture de documents de chantier. | Maçon, plombier, électricien bâtiment, chef de chantier |
| BTP02 | Matériaux courants, outillage, mise en œuvre, qualité, stockage. | Maçon, manœuvre qualifié, ouvrier du second œuvre |
| BTP03 | Implantation, fondations, murs, planchers, enduits, tolérances. | Maçon, chef d'équipe |
| BTP04 | Béton, coffrages, armatures, mise en œuvre, contrôle. | Ferrailleur, coffreur, maçon |
| BTP05 | Alimentation en eau, évacuation, appareils sanitaires, soudure et raccords, essais. | Plombier |
| BTP07 | Supports, colles et joints, pose de carrelage, calepinage, finitions. | Carreleur |
| BTP08 | Préparation des supports, peintures, enduits, techniques de décoration. | Peintre en bâtiment, décorateur |
| BTP09 | Portes, fenêtres, escaliers, charpente légère, pose et réglages. | Menuisier poseur |
| BTP10 | Planning, équipes, approvisionnement, contrôle, réception, coordination des corps d'état. | Conducteur de travaux, chef de chantier |
| BTP11 | Métrés, bordereaux, prix unitaires, devis, suivi des coûts. | Métreur, économiste de la construction |
| BTP12 | Mesures, nivellement, implantation, instruments, calculs, restitution. | Topographe, aide-géomètre |
| BTP13 | Décapage, déblais-remblais, compactage, drainage, contrôle des plateformes. | Terrassier, chef de chantier terrassement |
| BTP14 | Pelle, chargeuse, bulldozer, niveleuse, camion : principes, conduite, entretien de premier niveau, sécurité. Pratique encadrée et autorisation obligatoires. | Conducteur d'engins |
| BTP15 | Structures de chaussée, drainage, ouvrages courants, suivi de travaux d'infrastructure. | Technicien génie civil, conducteur de travaux routiers |
| BTP16 | Programme, conception, volumes, représentation, réglementation du permis. L'exercice de l'architecte reste réglementé. | Dessinateur, assistant architecte, décorateur d'intérieur |
| BTP17 | Documents d'urbanisme, aménagement, réseaux, cadre foncier et réglementaire local à vérifier. | Urbaniste, technicien d'aménagement |
| BTP18 | Prise en main de la CAO, plans 2D, modélisation 3D simple, mise en page et export. | Dessinateur DAO, technicien bureau d'études |
| BTP19 | Risques de chantier, EPI, travaux en hauteur, échafaudages, levage, circulation, secours. Les habilitations exigent une pratique encadrée. | Chef de chantier, ouvrier du BTP, responsable sécurité |

### COM — Commerce, vente et relation client (7 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| COM01 | Fondamentaux de la vente et techniques de vente | Partagé | 28; 27 | TR03, TR16 | Conserver + absorbe COM02 | 1 | — |
| COM03 | Vente en magasin : rayons, merchandising et caisse | Spécialisé | 28 | COM01, TR06 | Conserver + absorbe COM04, COM05 | 1 | — |
| COM06 | Prospection commerciale et développement de portefeuille | Spécialisé | 27 | COM01 | Conserver | 2 | — |
| COM07 | Vente B2B, négociation et appels d'offres | Spécialisé | 27 | COM06 | Conserver | 2 | — |
| COM08 | Gestion de la relation client, fidélisation, SAV et CRM | Spécialisé | 26 | TR16 | Conserver + absorbe COM09, COM10 | 2 | — |
| COM11 | Achats, sourcing, négociation fournisseurs et contractualisation | Spécialisé | 25 | TR06, TR03 | Conserver + absorbe COM12 | 2 | — |
| COM14 | Pilotage commercial : indicateurs, analyse et prévision des ventes | Spécialisé | 27; 28 | COM01, TR09 | Conserver | 3 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| COM01 | Découverte du besoin, argumentaire, objections, conclusion, suivi, éthique de vente. | Vendeur, commercial, conseiller de vente |
| COM03 | Réception, mise en rayon, présentation des produits, caisse, encaissement, clôture. | Vendeur, caissier, chef de rayon |
| COM06 | Ciblage, prospection, qualification, suivi du portefeuille, pipeline. | Commercial terrain, attaché commercial |
| COM07 | Cycle de vente complexe, négociation, devis, réponse à appel d'offres, contractualisation. | Responsable grands comptes, ingénieur commercial |
| COM08 | Parcours client, fidélisation, réclamations, service après-vente, outils CRM et ticketing. | Chargé de clientèle, conseiller SAV, téléconseiller |
| COM11 | Expression du besoin, sourcing, évaluation fournisseurs, négociation, contrats, marchés. | Acheteur, assistant achats |
| COM14 | Indicateurs de vente, analyse, objectifs, prévision, tableaux de bord commerciaux. | Responsable commercial, analyste commercial |

### MED — Communication, médias et création (17 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| MED01 | Communication d'organisation : fondamentaux et plan de communication | Spécialisé | 29 | TR03 | Conserver + absorbe MED02 | 2 | — |
| MED03 | Relations publiques, partenariats et gestion de réputation | Spécialisé | 29 | MED01 | Conserver | 3 | — |
| MED04 | Fondamentaux du marketing et étude de marché | Spécialisé | 32; 29 | TR06 | Conserver | 2 | — |
| MED05 | Marketing digital et stratégie de contenu | Spécialisé | 32; 29 | MED04, TR07 | Conserver | 2 | — |
| MED06 | Réseaux sociaux, animation de communauté et mesure des résultats | Spécialisé | 32; 29 | MED05 | Conserver | 2 | — |
| MED07 | Publicité, campagnes et acquisition | Spécialisé | 32 | MED05 | Conserver | 3 | — |
| MED08 | Marque, identité et stratégie éditoriale | Spécialisé | 32; 30 | MED04 | Conserver | 3 | — |
| MED09 | Rédaction professionnelle et création de contenu | Partagé | 29; 31; 32 | TR03 | Conserver | 2 | — |
| MED10 | Journalisme : enquête, reportage et vérification de l'information | Spécialisé | 31 | MED09 | Conserver + absorbe MED11 | 2 | — |
| MED12 | Photographie et prise de vue | Spécialisé | 31; 30 | TR07 | Conserver | 2 | — |
| MED13 | Production vidéo et réalisation audiovisuelle | Spécialisé | 31 | TR07, MED12 | Conserver | 2 | — |
| MED14 | Prise de son, montage audio et production sonore | Spécialisé | 31 | TR07 | Conserver | 3 | — |
| MED15 | Montage vidéo et postproduction | Spécialisé | 31 | MED13 | Conserver | 2 | — |
| MED16 | Design graphique : fondamentaux, composition et illustration | Spécialisé | 30 | TR07 | Conserver + absorbe MED17 | 2 | — |
| MED18 | UX/UI design et conception d'interfaces | Spécialisé | 30; 56 | MED16 | Conserver | 2 | — |
| MED19 | Direction artistique et systèmes visuels | Spécialisé | 30 | MED16, MED08 | Conserver | 3 | — |
| MED20 | Conception et organisation d'événements | Spécialisé | 29 | TR13, MED01 | Conserver | 2 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| MED01 | Fonctions de la communication, publics, messages, canaux, plan et budget de communication. | Chargé de communication |
| MED03 | Relations presse, partenariats, communication de crise, veille de réputation. | Attaché de presse, responsable communication |
| MED04 | Marché, segmentation, positionnement, mix marketing, études quantitatives et qualitatives. | Assistant marketing, chargé d'études |
| MED05 | Présence en ligne, SEO, contenu, e-mailing, mesure d'audience. | Spécialiste marketing digital, content manager |
| MED06 | Plateformes, calendrier éditorial, modération, publicités sociales, indicateurs. | Community manager |
| MED07 | Brief, plan média, campagnes en ligne et hors ligne, budget, performance. | Traffic manager, chargé de campagne |
| MED08 | Plateforme de marque, ton, identité, ligne éditoriale. | Responsable marketing, brand manager |
| MED09 | Rédaction web, communiqués, articles, scripts, adaptation au public et au canal. | Rédacteur, content manager, chargé de communication |
| MED10 | Collecte et vérification, interview, reportage, écriture journalistique, éthique et droit de la presse. | Journaliste, reporter |
| MED12 | Exposition, composition, lumière, retouche de base, workflow. | Photographe, photojournaliste |
| MED13 | Écriture, tournage, cadrage, lumière, direction, organisation de production. | Cadreur, réalisateur |
| MED14 | Microphones, enregistrement, mixage, montage audio, podcast et radio. | Ingénieur du son, technicien radio, podcasteur |
| MED15 | Dérushage, montage, étalonnage, son, formats d'export. | Monteur vidéo |
| MED16 | Couleur, typographie, composition, logo, supports imprimés et numériques. | Graphiste, illustrateur |
| MED18 | Recherche utilisateur, parcours, maquettes, prototypage, tests d'utilisabilité. | Designer UX/UI |
| MED19 | Concept, charte, cohérence visuelle, direction de production créative. | Directeur artistique |
| MED20 | Cahier des charges, budget, logistique, prestataires, sécurité, bilan. | Chargé d'événementiel, organisateur |

### JUR — Droit et justice (16 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| JUR01 | Introduction au droit et aux institutions congolaises | Partagé | 33; 34; 35; 36 | — | Conserver | 1 | Confiance faible |
| JUR02 | Droit civil : personnes, famille et successions | Spécialisé | 35; 36; 33 | JUR01 | Conserver + absorbe JUR03 | 2 | Confiance faible |
| JUR04 | Droit foncier et immobilier | Spécialisé | 35; 33 | JUR01, JUR02 | Conserver | 2 | Confiance faible |
| JUR05 | Droit des affaires et droit OHADA | Spécialisé | 35; 33 | JUR01 | Conserver | 1 | Confiance faible |
| JUR06 | Droit des sociétés, contrats et sûretés | Spécialisé | 35; 33 | JUR05 | Conserver | 2 | Confiance faible |
| JUR07 | Droit du travail et protection sociale | Partagé | 35; 7 | JUR01 | Conserver | 1 | Confiance faible |
| JUR08 | Droit pénal et procédure pénale | Spécialisé | 36; 33 | JUR01 | Conserver | 2 | Confiance faible |
| JUR09 | Procédure civile et contentieux | Spécialisé | 36; 33; 34 | JUR02 | Conserver | 2 | Confiance faible |
| JUR10 | Rédaction juridique, consultation et recherche documentaire | Partagé | 35; 33 | JUR01, TR03 | Conserver | 2 | — |
| JUR11 | Conseil juridique et conformité en entreprise | Spécialisé | 35 | JUR05, JUR07, JUR10 | Conserver | 3 | — |
| JUR12 | Organisation judiciaire et fonctionnement des juridictions | Spécialisé | 36; 34 | JUR01 | Conserver | 2 | Confiance faible |
| JUR13 | Gestion du greffe et procédures judiciaires | Spécialisé | 34 | JUR12, JUR09, JUR08 | Conserver | 2 | Réglementé / habilitation |
| JUR14 | Procédures d'exécution et activités d'huissier | Spécialisé | 34 | JUR09, JUR12 | Conserver | 2 | Réglementé / habilitation |
| JUR15 | Déontologie et pratique professionnelle des métiers judiciaires | Partagé | 33; 34; 36; 35 | JUR01, TR18 | Conserver | 2 | — |
| JUR16 | Pratique de la profession d'avocat : cabinet, conseil et plaidoirie | Spécialisé | 33 | JUR09, JUR08, JUR10, JUR15 | Nouveau | 3 | Réglementé / habilitation, Confiance faible |
| JUR17 | Raisonnement judiciaire, instruction et rédaction des décisions | Spécialisé | 36 | JUR08, JUR09, JUR12, JUR15 | Nouveau | 3 | Réglementé / habilitation, Confiance faible |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| JUR01 | Sources du droit, hiérarchie des normes, institutions, droit congolais et OHADA (textes à vérifier). | Tous les métiers juridiques |
| JUR02 | Personnalité, état civil, mariage, filiation, successions. | Juriste, avocat, greffier |
| JUR04 | Propriété, titres fonciers, baux, transactions, contentieux foncier. | Juriste foncier, agent immobilier juridique |
| JUR05 | Commerçant, RCCM, actes uniformes, vente commerciale, bail professionnel, recouvrement. | Juriste d'entreprise, conseiller juridique |
| JUR06 | Création et fonctionnement des sociétés, formation et exécution des contrats, sûretés. | Juriste d'entreprise, avocat d'affaires |
| JUR07 | Contrat, durée, salaire, rupture, représentation, sécurité sociale (textes à vérifier). | Juriste, gestionnaire RH |
| JUR08 | Infractions, responsabilité, procédure, droits de la défense, peines. | Magistrat, avocat, greffier |
| JUR09 | Saisine, instance, preuve, jugement, voies de recours, exécution. | Avocat, greffier, huissier |
| JUR10 | Recherche de textes et de jurisprudence, consultation, actes, contrats, courriers juridiques. | Juriste, assistant juridique, clerc |
| JUR11 | Veille, conformité, gestion des risques juridiques, procédures internes. | Juriste d'entreprise, responsable conformité |
| JUR12 | Juridictions, compétences, personnels, audiences, circuits des dossiers. | Greffier, magistrat, clerc |
| JUR13 | Enregistrement, notifications, audiencement, tenue des registres, délivrance d'actes. | Greffier, commis greffier |
| JUR14 | Significations, saisies, constats, recouvrement. La profession est réglementée. | Huissier de justice, clerc d'huissier |
| JUR15 | Secret, indépendance, conflits d'intérêts, relation avec le justiciable, discipline. | Avocat, magistrat, greffier, huissier |
| JUR16 | Organisation d'un cabinet, consultation, dossier, préparation d'audience, plaidoirie. Accès à la profession par les voies officielles à documenter. | Avocat, collaborateur de cabinet |
| JUR17 | Qualification juridique, instruction, motivation, rédaction de jugements. Accès par concours/formation officielle à documenter. | Magistrat, auditeur de justice |

### EDU — Éducation, formation et recherche (15 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| EDU01 | Fondements des sciences de l'éducation et de l'apprentissage | Partagé | 37; 38; 39 | — | Conserver | 1 | — |
| EDU02 | Préparation pédagogique et conception de séquences | Spécialisé | 37; 38 | EDU01 | Conserver | 1 | — |
| EDU03 | Enseignement au primaire : démarches et pratiques | Spécialisé | 37 | EDU02, EDU17 | Conserver | 1 | — |
| EDU04 | Enseignement au secondaire : didactique disciplinaire | Spécialisé | 37 | EDU02, EDU17 | Conserver | 2 | — |
| EDU05 | Gestion de classe, éducation inclusive et accompagnement des apprenants | Spécialisé | 37; 39 | EDU01 | Conserver + absorbe EDU06 | 1 | — |
| EDU07 | Évaluation des apprentissages et remédiation | Partagé | 37; 38; 39 | EDU02 | Conserver | 2 | — |
| EDU08 | Pédagogie universitaire et encadrement académique | Spécialisé | 38 | EDU02, EDU07 | Conserver | 3 | — |
| EDU09 | Ingénierie pédagogique et conception de formations | Spécialisé | 39 | EDU01, EDU02 | Conserver | 2 | — |
| EDU10 | Formation des adultes, animation et facilitation | Spécialisé | 39 | EDU01 | Conserver + absorbe EDU11 | 2 | — |
| EDU12 | Outils numériques et environnements d'apprentissage | Partagé | 37; 38; 39 | TR07 | Conserver | 2 | — |
| EDU13 | Méthodologie de la recherche scientifique | Partagé | 40; 38 | TR01, TR03 | Conserver | 2 | — |
| EDU14 | Analyse de données et méthodes de recherche | Spécialisé | 40 | EDU13, TR09 | Conserver | 2 | — |
| EDU15 | Rédaction scientifique, publication et intégrité académique | Spécialisé | 40; 38 | EDU13 | Conserver | 2 | — |
| EDU16 | Conception et gestion de projets de recherche | Spécialisé | 40 | EDU13, TR13 | Conserver | 3 | — |
| EDU17 | Mise à niveau disciplinaire : français, mathématiques, sciences | Partagé | 37; 38; 39 | TR06 | Nouveau | 2 | Confiance faible |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| EDU01 | Théories de l'apprentissage, développement, système éducatif congolais, rôle de l'enseignant. | Enseignant, formateur |
| EDU02 | Objectifs, progression, séquences, fiches de préparation, matériel. | Enseignant, instituteur |
| EDU03 | Lecture, écriture, calcul, éveil, démarches adaptées aux jeunes élèves. | Instituteur |
| EDU04 | Didactique des disciplines, programmes, travaux dirigés, adolescents. | Enseignant du secondaire |
| EDU05 | Règles, climat de classe, motivation, différenciation, inclusion, relation avec les familles. | Enseignant, éducateur |
| EDU07 | Évaluations formatives et sommatives, grilles, feedback, remédiation. | Enseignant, formateur |
| EDU08 | Cours magistral, travaux dirigés, encadrement de mémoires, évaluation à l'université. | Enseignant-chercheur, assistant |
| EDU09 | Analyse de besoins, objectifs, scénarios, ressources, évaluation de formation. | Concepteur pédagogique, responsable de formation |
| EDU10 | Andragogie, animation de session, techniques participatives, formation en situation de travail. | Formateur, facilitateur |
| EDU12 | Plateformes, ressources numériques, classes hybrides, évaluation en ligne. | Enseignant, formateur |
| EDU13 | Question de recherche, revue de littérature, méthodes, éthique, recherche documentaire. | Chercheur, étudiant en master, assistant de recherche |
| EDU14 | Enquêtes, entretiens, échantillonnage, analyse quantitative et qualitative. | Chercheur, statisticien, chargé d'études |
| EDU15 | Structure d'un article ou mémoire, citation, publication, plagiat, intégrité. | Chercheur, doctorant |
| EDU16 | Protocole, budget, financement, équipe, suivi, valorisation. | Chercheur, coordinateur de recherche |
| EDU17 | Contenus disciplinaires de référence (français, mathématiques, sciences) à cadrer d'après les programmes officiels ; une famille de modules par discipline pourra suivre. | Enseignant, futur enseignant |

### ENE — Extraction et énergie (12 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| ENE01 | Fondamentaux des industries extractives et énergétiques | Partagé | 41; 42; 43; 44 | — | Conserver | 1 | — |
| ENE02 | Géologie appliquée, exploration et techniques d'exploration | Spécialisé | 41; 42; 43 | AGR17, ENE01 | Conserver + absorbe ENE03 | 2 | — |
| ENE04 | Exploitation des mines et carrières | Spécialisé | 42 | ENE01, ENE02 | Conserver | 2 | — |
| ENE05 | Forage : principes, opérations et équipements | Spécialisé | 43 | ENE01 | Conserver | 2 | — |
| ENE06 | Production pétrolière et opérations de surface | Spécialisé | 43 | ENE05 | Conserver | 2 | — |
| ENE07 | Installations et opérations pétrolières offshore | Spécialisé | 43 | ENE06 | Conserver | 2 | Réglementé / habilitation |
| ENE08 | Traitement, stockage et transport des hydrocarbures | Spécialisé | 43 | ENE06 | Conserver | 3 | — |
| ENE09 | Production, transport et distribution d'énergie électrique | Spécialisé | 44 | IND04 | Conserver + absorbe ENE10 | 2 | — |
| ENE11 | Énergies renouvelables et systèmes solaires photovoltaïques | Spécialisé | 44 | IND04 | Conserver | 1 | — |
| ENE12 | Dimensionnement, installation et maintenance solaire | Spécialisé | 44 | ENE11, IND05 | Conserver | 1 | Réglementé / habilitation |
| ENE13 | HSE et sécurité des opérations extractives | Spécialisé | 41; 42; 43 | ENE01, TR11 | Conserver | 1 | Réglementé / habilitation |
| ENE14 | Maintenance des équipements et installations énergétiques | Spécialisé | 44; 42; 43 | IND13, ENE01 | Conserver | 2 | Réglementé / habilitation |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| ENE01 | Panorama des filières minières, pétrolières et énergétiques, chaîne de valeur, acteurs, contexte congolais. | Tous les métiers extractifs et énergétiques |
| ENE02 | Cartographie géologique, prospection, géophysique et géochimie de base, sondages, évaluation de ressources. | Technicien géologue, assistant géologue |
| ENE04 | Méthodes d'exploitation, abattage, chargement, transport, sécurité, environnement. | Opérateur minier, chef de poste, technicien mines |
| ENE05 | Principes de forage, équipements, boues, tubage, opérations, incidents. | Technicien de forage, aide-foreur |
| ENE06 | Puits en production, séparation, comptage, surveillance, interventions. | Opérateur de production, technicien production |
| ENE07 | Plateformes, vie offshore, opérations, sécurité et survie. Les certifications internationales exigent une formation pratique agréée. | Technicien offshore, opérateur offshore |
| ENE08 | Traitement, stockage, pipelines, chargement, mesures et comptage. | Opérateur de terminal, technicien process |
| ENE09 | Centrales hydrauliques et thermiques, réseaux, postes, distribution, qualité de fourniture. | Technicien réseau, opérateur de centrale |
| ENE11 | Gisement solaire, modules, onduleurs, batteries, architectures autonomes et raccordées. | Technicien solaire, installateur |
| ENE12 | Bilan de puissance, dimensionnement, installation, mise en service, maintenance. Pratique encadrée et habilitation électrique requises. | Technicien solaire, installateur photovoltaïque |
| ENE13 | Dangers spécifiques, permis de travail, urgences, protection de l'environnement. | Agent HSE, opérateur extractif |
| ENE14 | Groupes électrogènes, onduleurs, batteries, installations de production, planification et suivi. | Technicien de maintenance énergie |

### FIN — Finance, comptabilité, banque et assurance (18 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| FIN01 | Fondamentaux de la comptabilité et du système OHADA | Spécialisé | 47; 46; 45 | TR06 | Redéfini | 1 | Confiance faible |
| FIN02 | Comptabilité des opérations courantes | Spécialisé | 47 | FIN01 | Conserver + absorbe FIN03 | 1 | — |
| FIN04 | Trésorerie, caisse et rapprochements bancaires | Partagé | 47; 46 | FIN02 | Conserver | 1 | — |
| FIN05 | Comptabilité analytique et calcul des coûts | Spécialisé | 47 | FIN02 | Conserver | 3 | — |
| FIN06 | Fiscalité des entreprises et obligations déclaratives au Congo | Spécialisé | 48; 47 | FIN02 | Conserver | 1 | Confiance faible |
| FIN07 | Clôture comptable et établissement des états financiers | Spécialisé | 47 | FIN02, FIN04 | Conserver | 2 | — |
| FIN08 | Révision comptable et audit | Spécialisé | 47 | FIN07 | Conserver | 3 | — |
| FIN09 | Contrôle de gestion et analyse financière | Spécialisé | 47; 6 | FIN05, FIN07, TR09 | Conserver | 3 | — |
| FIN10 | Outils et logiciels de gestion comptable | Spécialisé | 47 | FIN02, TR07 | Conserver | 1 | — |
| FIN11 | Fondamentaux des opérations bancaires | Spécialisé | 46; 49 | TR06 | Conserver | 2 | — |
| FIN12 | Crédit, analyse de dossiers et gestion des risques | Spécialisé | 46 | FIN11, FIN01 | Conserver | 3 | — |
| FIN13 | Moyens de paiement, monnaie électronique et mobile money | Partagé | 46; 49 | FIN11 | Conserver + absorbe FIN20 | 2 | Confiance faible |
| FIN14 | Conformité bancaire, KYC et prévention du blanchiment | Partagé | 46; 49; 45 | FIN11 | Conserver | 2 | Confiance faible |
| FIN15 | Assurance : produits, contrats et souscription | Spécialisé | 45 | TR06 | Conserver | 2 | Confiance faible |
| FIN16 | Gestion des sinistres et indemnisation | Spécialisé | 45 | FIN15 | Conserver | 2 | — |
| FIN17 | Actuariat introductif et analyse des risques assurantiels | Spécialisé | 45 | FIN15, TR09 | Conserver | 3 | — |
| FIN18 | Douane : fiscalité douanière, dédouanement et métier de transitaire | Partagé | 48; 78 | FIN19 | Conserver + absorbe LOG15 | 1 | Confiance faible |
| FIN19 | Commerce international, Incoterms et documents commerciaux | Partagé | 48; 78; 79; 25 | TR06 | Conserver | 2 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| FIN01 | Opérations économiques, patrimoine, charges et produits, partie double, plan comptable SYSCOHADA (version applicable à vérifier), documents comptables, cycle comptable (9 leçons, cf. exemple validé). | Assistant comptable, comptable, caissier |
| FIN02 | Achats, ventes, tiers (clients et fournisseurs), charges, immobilisations courantes, paie comptable, journaux. | Assistant comptable, comptable |
| FIN04 | Caisse, banque, moyens de règlement, rapprochement bancaire, prévisions de trésorerie. | Comptable, caissier, trésorier |
| FIN05 | Coûts complets, coûts partiels, seuil de rentabilité, budgets simples. | Comptable analytique, contrôleur de gestion junior |
| FIN06 | TVA, impôt sur les sociétés, taxes, déclarations (textes et barèmes à vérifier à la source officielle). | Comptable, fiscaliste, gérant |
| FIN07 | Inventaire, amortissements, provisions, régularisations, bilan, compte de résultat, annexes. | Comptable, chef comptable |
| FIN08 | Contrôle interne, méthodes de révision, tests, rapport d'audit. | Auditeur, réviseur comptable |
| FIN09 | Budgets, écarts, tableaux de bord, analyse financière, décisions. | Contrôleur de gestion, analyste financier |
| FIN10 | Paramétrage et utilisation d'un logiciel de comptabilité (Sage en priorité, autres outils selon l'employeur). | Assistant comptable, comptable |
| FIN11 | Comptes, dépôts, crédit, virements, services bancaires, secret bancaire. | Guichetier, chargé de clientèle bancaire |
| FIN12 | Instruction de crédit, garanties, scoring, recouvrement, risque. | Analyste crédit, chargé de clientèle entreprise |
| FIN13 | Cartes, virements, monnaie électronique, agents, flux, sécurité, réglementation régionale à vérifier. | Agent de paiement, chargé de paiement |
| FIN14 | Connaissance client, vigilance, déclaration de soupçon, sanctions, fraude. | Agent de conformité, chargé de clientèle |
| FIN15 | Branches, contrats, tarification de base, souscription, distribution. | Agent d'assurance, souscripteur |
| FIN16 | Déclaration, expertise, évaluation, indemnisation, litiges. | Gestionnaire de sinistres, expert |
| FIN17 | Probabilités, tables, tarification, provisionnement (niveau introductif). | Assistant actuaire, analyste risques |
| FIN18 | Nomenclature, valeur, origine, régimes, déclaration, droits et taxes (textes à vérifier), rôle du transitaire. | Déclarant en douane, transitaire, agent douanier |
| FIN19 | Incoterms, contrats de vente internationale, paiement, transport et assurance, documents. | Transitaire, acheteur, commercial export |

### HOT — Hôtellerie, restauration et tourisme (10 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| HOT01 | Fondamentaux de l'hôtellerie et de la restauration | Partagé | 50; 51; 52; 53 | — | Conserver | 1 | — |
| HOT02 | Hygiène alimentaire et sécurité sanitaire (HACCP) | Partagé | 50; 52 | — | Conserver | 1 | — |
| HOT03 | Techniques culinaires et organisation de la production | Spécialisé | 50 | HOT01, HOT02 | Conserver + absorbe HOT04 | 1 | — |
| HOT05 | Pâtisserie, boulangerie et fabrication | Spécialisé | 50 | HOT02 | Conserver | 2 | — |
| HOT06 | Service en salle, bar et boissons | Spécialisé | 52 | HOT01, HOT02 | Conserver + absorbe HOT07 | 1 | — |
| HOT08 | Réception, réservation et accueil hôtelier | Spécialisé | 51; 53 | HOT01, TR16 | Conserver + absorbe HOT10 | 1 | — |
| HOT09 | Entretien des chambres et gestion des étages | Spécialisé | 51 | HOT01 | Conserver | 2 | — |
| HOT11 | Conception et organisation de prestations touristiques | Spécialisé | 53 | HOT01 | Conserver | 2 | — |
| HOT12 | Guidage, interprétation culturelle et accompagnement | Spécialisé | 53 | HOT11, TR10 | Conserver | 2 | — |
| HOT13 | Gestion d'un établissement hôtelier ou de restauration | Spécialisé | 50; 51; 52 | HOT01, TR15, TR06 | Conserver + absorbe HOT14 | 2 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| HOT01 | Organisation des établissements, métiers, standards de service, hygiène et sécurité générales. | Tous les métiers hôteliers |
| HOT02 | Dangers, bonnes pratiques d'hygiène, HACCP, traçabilité, nettoyage. | Cuisinier, serveur, transformateur |
| HOT03 | Techniques de base, cuissons, sauces, cuisine locale et internationale, organisation de la production. | Cuisinier, commis, chef de partie |
| HOT05 | Pâtes, cuisson, crèmes, pain, fabrication et conservation. | Pâtissier, boulanger |
| HOT06 | Accueil, prise de commande, service, boissons, bar, encaissement. | Serveur, barman |
| HOT08 | Réservations, arrivée et départ, facturation, relation client, outils de gestion hôtelière. | Réceptionniste, agent de réservation |
| HOT09 | Remise en état des chambres, linge, produits, contrôle, objets trouvés. | Femme de chambre, gouvernante |
| HOT11 | Produits touristiques, itinéraires, prestataires, tarification, vente. | Agent de voyages, organisateur de circuits |
| HOT12 | Patrimoine, narration, gestion de groupe, sécurité, éco-tourisme. | Guide touristique, éco-guide |
| HOT13 | Coûts matière, achats, stocks, menus, tarification, personnel, qualité. | Gérant, directeur d'établissement, chef de cuisine |

### NUM — Informatique, numérique et télécoms (35 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| NUM01 | Algorithmique et logique de programmation | Spécialisé | 56; 55 | TR07, TR06 | Redéfini | 1 | — |
| NUM02 | Structures de données et complexité | Spécialisé | 56; 55 | NUM01 | Conserver | 2 | — |
| NUM03 | Développement web : HTML et CSS | Spécialisé | 56 | TR07 | Conserver | 1 | — |
| NUM04 | Programmation JavaScript | Spécifique (technologie) | 56 | NUM01, NUM03 | Conserver | 1 | — |
| NUM05 | Programmation Python | Spécialisé | 56; 55 | NUM01 | Conserver | 1 | — |
| NUM06 | Programmation Java et écosystème JVM | Spécifique (technologie) | 56 | NUM01 | Redéfini | 1 | — |
| NUM07 | Bases de données relationnelles : modélisation et SQL | Partagé | 56; 55 | NUM01 | Conserver + absorbe NUM08 | 1 | — |
| NUM09 | Git, gestion de versions et collaboration | Partagé | 56; 57 | NUM01 | Conserver | 1 | — |
| NUM10 | Développement frontend et frameworks d'interface | Spécialisé | 56 | NUM04 | Conserver | 2 | — |
| NUM11 | Développement backend et conception d'API | Spécialisé | 56 | NUM01, NUM07 | Conserver | 1 | — |
| NUM12 | Architecture logicielle et conception de systèmes | Spécialisé | 56 | NUM11, NUM13 | Conserver | 2 | — |
| NUM13 | Tests logiciels, qualité et maintenance du code | Spécialisé | 56 | NUM01, NUM09 | Conserver | 1 | — |
| NUM14 | Développement d'applications mobiles | Spécialisé | 56 | NUM01, NUM09 | Conserver | 2 | — |
| NUM15 | Intégration continue, déploiement et DevOps | Partagé | 56; 57 | NUM09, NUM11, NUM17 | Conserver | 2 | — |
| NUM16 | Réseaux informatiques et protocoles | Partagé | 57; 58 | TR07 | Conserver | 1 | — |
| NUM17 | Administration Linux et systèmes Unix | Spécialisé | 57 | TR07 | Conserver | 2 | — |
| NUM18 | Administration Windows et environnements d'entreprise | Spécialisé | 57 | TR07 | Conserver | 2 | — |
| NUM19 | Virtualisation, conteneurs et infrastructure cloud | Spécialisé | 57 | NUM16, NUM17 | Conserver | 2 | — |
| NUM20 | Administration réseau et services d'infrastructure | Spécialisé | 57 | NUM16, NUM17 | Conserver | 2 | — |
| NUM21 | Support informatique et assistance aux utilisateurs | Spécialisé | 57 | TR07, TR16 | Conserver | 1 | — |
| NUM22 | Cybersécurité : fondamentaux | Spécialisé | 54 | TR07 | Conserver | 1 | — |
| NUM23 | Sécurité des systèmes, réseaux et applications | Spécialisé | 54; 57 | NUM22, NUM16, NUM17 | Conserver | 2 | — |
| NUM24 | Gestion des incidents et réponse à incident | Spécialisé | 54 | NUM23 | Conserver | 2 | — |
| NUM25 | Gouvernance, risques et conformité en cybersécurité | Spécialisé | 54 | NUM22 | Conserver | 3 | — |
| NUM26 | Analyse de données et statistiques appliquées | Spécialisé | 55 | TR09, TR06 | Conserver | 1 | — |
| NUM27 | Business intelligence et visualisation des données | Spécialisé | 55 | NUM26, NUM07 | Conserver | 2 | — |
| NUM28 | Ingénierie des données et pipelines | Spécialisé | 55 | NUM05, NUM07 | Conserver | 3 | — |
| NUM29 | Intelligence artificielle et apprentissage automatique | Spécialisé | 55 | NUM05, NUM26 | Conserver | 3 | — |
| NUM30 | IA générative et conception d'applications assistées | Spécialisé | 55; 56 | NUM05, NUM29 | Conserver | 3 | — |
| NUM31 | Fondamentaux des télécommunications | Spécialisé | 58 | TR07, TR06 | Conserver | 1 | — |
| NUM32 | Fibre optique : installation, raccordement et mesures | Spécialisé | 58 | NUM31 | Conserver | 1 | Réglementé / habilitation |
| NUM33 | Réseaux mobiles et infrastructures d'accès | Spécialisé | 58 | NUM31, NUM16 | Conserver | 2 | — |
| NUM34 | Exploitation et maintenance des réseaux télécoms | Spécialisé | 58 | NUM31, NUM16 | Conserver | 2 | — |
| NUM35 | Spring Boot et développement backend Java | Spécifique (technologie) | 56 | NUM06, NUM11, NUM07 | Nouveau | 1 | — |
| NUM36 | Node.js et Express | Spécifique (technologie) | 56 | NUM04, NUM11, NUM07 | Nouveau | 2 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| NUM01 | Raisonnement algorithmique, variables, conditions, boucles, fonctions, pseudo-code, notions de binaire et de mémoire. | Développeur, analyste de données, technicien IT |
| NUM02 | Tableaux, listes, piles, files, dictionnaires, arbres, tri et recherche, complexité. | Développeur, data engineer |
| NUM03 | Structure d'une page, sémantique, mise en forme, responsive, accessibilité. | Intégrateur web, développeur frontend |
| NUM04 | Langage, DOM, événements, asynchrone, modules, outils. | Développeur web, développeur frontend |
| NUM05 | Langage, structures, fichiers, bibliothèques, scripts, programmation orientée objet. | Développeur, analyste de données |
| NUM06 | 11 leçons de la JVM aux tests unitaires et à l'application complète (cf. exemple validé). | Développeur Java, développeur backend |
| NUM07 | Modèle entité-association, normalisation, SQL (requêtes, jointures, agrégats), transactions, SGBD. | Développeur, analyste, administrateur BD |
| NUM09 | Dépôts, commits, branches, fusions, revues de code, flux de travail d'équipe. | Développeur, administrateur systèmes |
| NUM10 | Composants, état, routage, appels d'API, tests d'interface (un framework principal à arbitrer selon la demande). | Développeur frontend |
| NUM11 | HTTP, REST, authentification, validation, sécurité d'API, documentation. Suppose un langage serveur (NUM04, NUM05 ou NUM06) suivi en parallèle ou avant. | Développeur backend |
| NUM12 | Patrons de conception, découpage, architectures en couches, scalabilité, systèmes distribués selon le contexte. | Architecte, lead developer |
| NUM13 | Tests unitaires et d'intégration, revue de code, refactoring, qualité. | Développeur, testeur |
| NUM14 | Principes mobiles, interface, données locales, appels d'API, publication (technologie à arbitrer selon la demande). | Développeur mobile |
| NUM15 | Pipelines CI/CD, conteneurs, déploiement, supervision, environnements. | DevOps, développeur, administrateur systèmes |
| NUM16 | Modèles OSI et TCP/IP, adressage, routage, commutation, DNS, DHCP, Wi-Fi. | Technicien réseau, administrateur systèmes, technicien télécoms |
| NUM17 | Installation, ligne de commande, utilisateurs, services, scripts, sécurité de base. | Administrateur systèmes |
| NUM18 | Windows Server, annuaire, stratégies, partages, sauvegarde. | Administrateur systèmes, technicien support |
| NUM19 | Machines virtuelles, conteneurs, services cloud, coûts, haute disponibilité. | Ingénieur cloud, DevOps |
| NUM20 | Routeurs, commutateurs, pare-feu, VPN, services réseau, supervision. | Administrateur réseau |
| NUM21 | Diagnostic de premier niveau, ticketing, matériel et logiciel, relation avec l'utilisateur, procédures. | Technicien support, helpdesk |
| NUM22 | Menaces, vulnérabilités, cryptographie de base, authentification, hygiène et bonnes pratiques. | Analyste junior, administrateur, utilisateur averti |
| NUM23 | Durcissement, pare-feu, journalisation, sécurité applicative, tests de vulnérabilités. | Administrateur sécurité, analyste sécurité |
| NUM24 | Détection, tri, endiguement, investigation, communication, retour d'expérience. | Analyste SOC |
| NUM25 | Politiques de sécurité, analyse de risques, audits, normes, protection des données. | Responsable sécurité, auditeur |
| NUM26 | Statistiques descriptives et inférentielles, nettoyage, exploration, interprétation. | Analyste de données |
| NUM27 | Modélisation décisionnelle, tableaux de bord, visualisation, narration par les données. | Analyste BI |
| NUM28 | Collecte, transformation, entrepôts, orchestration, qualité des données. | Data engineer |
| NUM29 | Modèles supervisés et non supervisés, évaluation, mise en production de base, éthique. | Data scientist, développeur IA |
| NUM30 | Modèles de langage, requêtes, intégration par API, évaluation, risques. | Développeur IA, ingénieur applications |
| NUM31 | Signaux, transmission, supports, équipements, réseaux fixes et mobiles. | Technicien télécoms |
| NUM32 | Câbles, soudure et connectorisation, raccordement, mesures. Travail en hauteur et sécurité à valider en pratique. | Technicien fibre, installateur |
| NUM33 | Architecture 2G à 5G, sites radio, antennes, énergie, déploiement. | Technicien radio, ingénieur réseau mobile |
| NUM34 | Supervision, incidents, maintenance préventive et corrective, qualité de service. | Technicien d'exploitation télécoms |
| NUM35 | Framework Spring Boot, couche web, accès aux données, sécurité, configuration, tests, déploiement. | Développeur Java backend |
| NUM36 | Exécution serveur JavaScript, API avec Express, accès aux données, authentification, tests. | Développeur backend JavaScript |

### IND — Ingénierie, industrie et maintenance (22 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| IND01 | Fondamentaux de l'ingénierie et des systèmes industriels | Partagé | 63; 61; 62; 59; 60 | TR06 | Conserver | 1 | — |
| IND02 | Lecture de plans et dessin technique industriel | Partagé | 61; 62; 63; 65 | TR06 | Conserver | 1 | — |
| IND03 | Matériaux, procédés et propriétés mécaniques | Partagé | 62; 63; 65 | IND01 | Conserver | 2 | — |
| IND04 | Électricité : principes et électrotechnique | Partagé | 59; 60; 61; 44 | TR06 | Redéfini | 1 | — |
| IND05 | Installation, câblage et distribution électrique (bâtiment et industrie) | Spécialisé | 59; 23 | IND04, TR11 | Conserver + absorbe BTP06 | 1 | Réglementé / habilitation |
| IND06 | Machines électriques et entraînements | Spécialisé | 59 | IND04 | Conserver | 2 | — |
| IND07 | Électronique analogique et numérique | Spécialisé | 60 | IND04 | Conserver | 2 | — |
| IND08 | Automatisme industriel et commande des systèmes | Spécialisé | 60 | IND04, IND07 | Conserver | 2 | — |
| IND09 | Instrumentation, capteurs et régulation | Spécialisé | 60 | IND07, IND08 | Conserver | 3 | — |
| IND10 | Mécanique générale et assemblages | Spécialisé | 62; 61 | IND02, IND03 | Conserver | 1 | — |
| IND11 | Mécanique automobile et systèmes de motorisation | Spécialisé | 62 | IND10 | Conserver | 1 | — |
| IND12 | Diagnostic, réparation et entretien des véhicules | Spécialisé | 62 | IND11 | Conserver | 1 | — |
| IND13 | Maintenance industrielle : préventive, corrective, diagnostic et GMAO | Spécialisé | 61 | IND01, IND25 | Redéfini + absorbe IND14, IND15 | 1 | Réglementé / habilitation |
| IND16 | Froid, climatisation et systèmes thermiques | Spécialisé | 61; 63 | IND04, IND01 | Conserver | 2 | Réglementé / habilitation |
| IND17 | Procédés de fabrication, organisation de la production et rendement | Spécialisé | 63 | IND01, TR12 | Conserver + absorbe IND18 | 2 | — |
| IND20 | Management de la qualité et contrôle qualité | Spécialisé | 64; 63 | TR12 | Conserver | 2 | — |
| IND21 | Métrologie et contrôle des produits | Spécialisé | 64; 62; 63 | IND02, TR06 | Conserver | 2 | — |
| IND22 | Soudage : procédés et pratique professionnelle | Spécialisé | 65 | IND02, IND03, IND25 | Conserver | 1 | Réglementé / habilitation |
| IND23 | Chaudronnerie, tuyauterie et travail des métaux | Spécialisé | 65 | IND22, IND02 | Conserver | 2 | Réglementé / habilitation |
| IND24 | Usinage et fabrication mécanique | Spécialisé | 62; 61 | IND10, IND21 | Conserver | 2 | — |
| IND25 | Sécurité des opérations industrielles et consignation | Partagé | 59; 61; 63; 65; 62 | TR11 | Conserver | 1 | Réglementé / habilitation |
| IND26 | Électricité et électronique automobile | Spécialisé | 62 | IND04, IND11 | Nouveau | 2 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| IND01 | Systèmes techniques, énergies, unités, composants, schémas, démarche d'ingénieur. | Technicien industriel, opérateur, apprenti technicien |
| IND02 | Normes de représentation, vues, cotation, schémas, nomenclatures. | Mécanicien, soudeur, technicien de maintenance |
| IND03 | Métaux, plastiques, propriétés, contraintes, traitements, choix de matériaux. | Mécanicien, soudeur, technicien production |
| IND04 | Tension, courant, loi d'Ohm, circuits, courant alternatif, triphasé, protections, mesures. | Électricien, technicien de maintenance, technicien solaire |
| IND05 | Schémas, canalisations, tableaux, protections, prises et éclairage, installations industrielles. Habilitation et pratique encadrée requises. | Électricien bâtiment, électricien industriel |
| IND06 | Moteurs, transformateurs, variateurs, démarrage, entretien. | Électricien industriel, technicien de maintenance |
| IND07 | Composants, circuits, alimentation, logique, microcontrôleurs, mesures. | Technicien électronique |
| IND08 | Capteurs et actionneurs, logique câblée, automates programmables, schémas de commande. | Automaticien, technicien automatisme |
| IND09 | Mesures de grandeurs physiques, étalonnage, boucles de régulation, supervision. | Technicien instrumentiste |
| IND10 | Cinématique et transmission, assemblages, roulements, graissage, mesures de précision, ajustements. | Mécanicien, technicien de maintenance |
| IND11 | Moteur thermique, transmission, freinage, suspension, direction. | Mécanicien automobile |
| IND12 | Diagnostic, entretien périodique, réparations, essais, relation avec le client. | Mécanicien automobile |
| IND13 | 11 leçons de la compréhension de la maintenance à l'intervention complète (cf. exemple validé). Pratique encadrée et habilitations exigées. | Technicien de maintenance, mécanicien industriel |
| IND16 | Cycle frigorifique, composants, installation, dépannage, fluides frigorigènes (réglementation à vérifier). | Frigoriste, technicien climatisation |
| IND17 | Procédés, flux, planification, rendement, indicateurs ; déclinaisons sectorielles à définir (agroalimentaire, boissons, ciment…). | Opérateur de production, conducteur de ligne, chef d'équipe |
| IND20 | Normes de management de la qualité, audits, contrôle, non-conformités, actions correctives. | Technicien qualité, responsable qualité |
| IND21 | Instruments, étalonnage, incertitudes, plans de contrôle. | Contrôleur, métrologue |
| IND22 | Procédés à l'arc et au gaz, préparation, positions, défauts, contrôle visuel. Qualification officielle et pratique d'atelier indispensables. | Soudeur |
| IND23 | Traçage, découpe, formage, assemblage, tuyauterie, lecture de plans. | Chaudronnier, tuyauteur |
| IND24 | Tournage, fraisage, perçage, réglages, contrôle, programmation de base. | Tourneur, fraiseur, opérateur CN |
| IND25 | Analyse des risques, permis de travail, consignation et déconsignation, habilitations, sécurité des machines. | Électricien, mécanicien, opérateur, soudeur |
| IND26 | Batterie, démarrage, charge, éclairage, capteurs, calculateurs, schémas électriques. | Électricien automobile, mécanicien |

### SAN — Santé et pharmacie (21 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| SAN01 | Anatomie et physiologie humaines | Partagé | 67; 70; 66; 71; 68 | — | Conserver | 1 | — |
| SAN02 | Microbiologie, hygiène et prévention des infections | Partagé | 66; 67; 68; 70 | — | Conserver | 1 | — |
| SAN03 | Soins infirmiers : fondamentaux et soins de base | Spécialisé | 70 | SAN01, SAN02 | Conserver + absorbe SAN05 | 1 | Réglementé / habilitation |
| SAN04 | Surveillance clinique et paramètres vitaux | Partagé | 70; 71; 67 | SAN01 | Conserver | 1 | Réglementé / habilitation |
| SAN06 | Pharmacologie générale et sécurité du médicament | Partagé | 68; 67; 70 | SAN01, TR06 | Conserver | 1 | Réglementé / habilitation |
| SAN07 | Dispensation, conseil et gestion pharmaceutique | Spécialisé | 68 | SAN06 | Conserver | 1 | Réglementé / habilitation |
| SAN08 | Gestion des stocks pharmaceutiques : conservation, lots, péremption | Spécialisé | 68 | LOG02, SAN06 | Conserver | 2 | Réglementé / habilitation |
| SAN09 | Pathologies courantes et maladies infectieuses | Partagé | 67; 70; 69 | SAN01, SAN02 | Conserver | 1 | — |
| SAN10 | Sémiologie et raisonnement clinique | Spécialisé | 67 | SAN01, SAN09 | Conserver | 2 | Réglementé / habilitation |
| SAN11 | Santé maternelle, néonatale et reproductive | Partagé | 67; 70; 69 | SAN01, SAN09 | Conserver | 1 | Réglementé / habilitation |
| SAN12 | Santé infantile et pédiatrie | Partagé | 67; 70; 69 | SAN01, SAN09 | Conserver | 1 | Réglementé / habilitation |
| SAN13 | Premiers secours et secours aux personnes | Partagé | 71; 74; 73; 75; 70 | SAN01 | Conserver + absorbe SEC07 | 1 | — |
| SAN14 | Médecine d'urgence et organisation des secours | Spécialisé | 71; 67; 74 | SAN13, SAN04 | Conserver | 2 | Réglementé / habilitation |
| SAN15 | Transport sanitaire et surveillance préhospitalière | Spécialisé | 71 | SAN13, SAN04 | Conserver | 2 | Réglementé / habilitation |
| SAN16 | Techniques de laboratoire et prélèvements | Spécialisé | 66 | SAN01, SAN02 | Conserver | 1 | Réglementé / habilitation |
| SAN17 | Analyses biomédicales et assurance qualité | Spécialisé | 66 | SAN16 | Conserver | 2 | Réglementé / habilitation |
| SAN18 | Épidémiologie et surveillance sanitaire | Spécialisé | 69 | SAN09, TR06 | Conserver | 2 | — |
| SAN19 | Promotion de la santé et prévention communautaire | Spécialisé | 69; 1 | SAN09 | Conserver | 2 | — |
| SAN20 | Organisation des services de santé et gestion sanitaire | Spécialisé | 69 | TR02 | Conserver | 3 | — |
| SAN21 | Administration, accueil et dossiers médicaux | Spécialisé | 70; 67; 8 | TR08, TR16 | Conserver | 2 | — |
| SAN22 | Thérapeutique et prise en charge des pathologies courantes | Spécialisé | 67; 70 | SAN06, SAN10 | Nouveau | 3 | Réglementé / habilitation, Confiance faible |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| SAN01 | Organisation du corps, grands systèmes, fonctionnement normal. | Infirmier, médecin, préparateur, technicien de laboratoire |
| SAN02 | Micro-organismes, transmission, asepsie, stérilisation, précautions standard. | Infirmier, laborantin, pharmacien, agent de santé |
| SAN03 | Rôle et éthique, soins d'hygiène et de confort, mobilisation, alimentation, administration encadrée. Ne remplace ni le diplôme ni l'agrément. | Infirmier, aide-soignant |
| SAN04 | Mesure et interprétation des constantes, observation, transmission, alerte. | Infirmier, secouriste, ambulancier |
| SAN06 | Voies d'administration, classes de médicaments, interactions, effets indésirables, calculs de doses (niveau pédagogique). | Préparateur en pharmacie, infirmier, médecin |
| SAN07 | Analyse d'ordonnance, dispensation, conseil, documentation, réglementation locale à vérifier. | Préparateur, assistant en pharmacie, pharmacien |
| SAN08 | Spécialisation de LOG02 : chaîne du froid, traçabilité, péremption, réglementation. | Gestionnaire de pharmacie, préparateur |
| SAN09 | Paludisme, tuberculose, VIH, maladies diarrhéiques, infections respiratoires, pathologies chroniques fréquentes. | Infirmier, agent de santé, médecin |
| SAN10 | Interrogatoire, examen clinique, signes, raisonnement diagnostique. | Étudiant en médecine, médecin, infirmier |
| SAN11 | Grossesse, accouchement, post-partum, soins du nouveau-né, planification familiale. | Sage-femme, infirmier, agent de santé |
| SAN12 | Croissance, vaccination, nutrition, maladies de l'enfant, signes de danger. | Infirmier, médecin, agent de santé |
| SAN13 | Alerte, protection, bilan, arrêt cardiaque, hémorragies, brûlures, fractures, mise en sécurité. Pratique obligatoire sur mannequin. | Secouriste, pompier, agent de sécurité, tout salarié |
| SAN14 | Tri, prise en charge initiale, urgences vitales, organisation d'une réponse sanitaire. | Infirmier urgentiste, médecin, régulateur |
| SAN15 | Matériel d'ambulance, installation et surveillance du patient, transport, transmission. | Ambulancier |
| SAN16 | Organisation du laboratoire, prélèvements, tri, conservation, hygiène et sécurité, premières techniques. | Technicien de laboratoire, préleveur |
| SAN17 | Hématologie, biochimie, bactériologie, parasitologie, contrôle de qualité. | Technicien de laboratoire biomédical |
| SAN18 | Indicateurs, investigation, surveillance, alerte, analyse de données sanitaires. | Épidémiologiste, responsable de district |
| SAN19 | Éducation sanitaire, mobilisation communautaire, nutrition, hygiène, vaccination. | Agent de santé communautaire, éducateur sanitaire |
| SAN20 | Pyramide sanitaire, planification, financement, gestion des structures, qualité. | Responsable de centre de santé, gestionnaire sanitaire |
| SAN21 | Accueil des patients, dossiers, codage, facturation, confidentialité médicale. | Secrétaire médical, agent d'accueil hospitalier |
| SAN22 | Stratégies de prise en charge, protocoles nationaux, suivi. Acte médical réservé aux professionnels autorisés ; le périmètre est à documenter avec des sources officielles. | Médecin généraliste, infirmier en pratique avancée |

### SEC — Sécurité, prévention et protection (9 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| SEC02 | Prévention des risques : fondamentaux, identification, évaluation et maîtrise | Partagé | 73; 74; 75 | TR11 | Conserver + absorbe SEC01 | 1 | — |
| SEC03 | Sécurité au travail et systèmes de management HSE | Spécialisé | 73 | SEC02, TR12 | Conserver | 2 | — |
| SEC04 | Sécurité incendie et prévention des départs de feu | Partagé | 74; 75; 73 | TR11 | Conserver | 1 | — |
| SEC05 | Intervention incendie et organisation des secours | Spécialisé | 74 | SEC04, SAN13 | Conserver | 2 | Réglementé / habilitation |
| SEC06 | Protection civile et gestion des catastrophes | Spécialisé | 74 | SEC02, SEC04 | Conserver | 2 | — |
| SEC08 | Gardiennage et sécurité privée : contrôle d'accès, rondes, surveillance et rapports | Spécialisé | 75 | TR03, SEC04 | Conserver + absorbe SEC09, SEC10 | 1 | Réglementé / habilitation |
| SEC11 | Fondamentaux du maintien de l'ordre et cadre légal | Spécialisé | 72 | JUR01 | Conserver | 2 | Réglementé / habilitation, Confiance faible |
| SEC12 | Procédures d'intervention et protection des personnes | Spécialisé | 72 | SEC11, SAN13 | Conserver | 2 | Réglementé / habilitation |
| SEC13 | Déontologie, droits fondamentaux et usage proportionné de l'autorité | Partagé | 72; 75 | TR18 | Conserver | 1 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| SEC02 | Danger, risque, évaluation, hiérarchie des mesures, plan d'action, culture de sécurité. | Agent HSE, responsable HSE, chef d'équipe |
| SEC03 | Politique HSE, inspections, audits, enquêtes d'accident, ISO 45001 et ISO 14001. | Responsable HSE |
| SEC04 | Théorie du feu, prévention, extincteurs, évacuation, consignes. | Agent de sécurité, pompier, agent HSE |
| SEC05 | Techniques d'attaque, équipements, sauvetage, commandement. Formation pratique institutionnelle indispensable. | Sapeur-pompier |
| SEC06 | Risques naturels et technologiques, plans de secours, alerte, coordination. | Agent de protection civile |
| SEC08 | Cadre légal, contrôle d'accès, rondes, vidéosurveillance, gestion d'incident, rapports écrits. | Agent de sécurité, rondier, chef de poste |
| SEC11 | Missions, cadre légal, organisation, relations avec la population. L'accès aux corps se fait par concours et formation institutionnelle. | Policier, gendarme |
| SEC12 | Procédures de contrôle, interpellation, protection, rédaction de procès-verbaux. | Policier, gendarme |
| SEC13 | Droits fondamentaux, proportionnalité, usage de la force, éthique, redevabilité. | Policier, gendarme, agent de sécurité |

### LOG — Transport et logistique (12 modules)

| ID | Titre | Type | Sous-familles | Prérequis | Décision | Prio | Alertes |
|---|---|---|---|---|---|---|---|
| LOG01 | Fondamentaux de la logistique et de la chaîne d'approvisionnement | Partagé | 77; 79; 78; 25 | TR06 | Conserver | 1 | — |
| LOG02 | Gestion des stocks et des entrepôts | Partagé | 77; 25; 28 | LOG01, TR06, TR07 | Redéfini + absorbe LOG03, LOG04 | 1 | — |
| LOG05 | Manutention, équipements de levage et sécurité des opérations | Spécialisé | 77 | TR11 | Conserver | 1 | Réglementé / habilitation |
| LOG06 | Planification des flux et approvisionnement | Partagé | 25; 79; 77 | LOG01, LOG02 | Conserver + absorbe COM13 | 2 | — |
| LOG07 | Transport routier de marchandises, livraison et documents de transport | Spécialisé | 79 | LOG01 | Conserver + absorbe LOG08 | 1 | — |
| LOG09 | Exploitation et gestion de flotte | Spécialisé | 79; 76 | LOG07 | Conserver | 2 | — |
| LOG10 | Conduite professionnelle et sécurité routière | Partagé | 76; 79 | TR11 | Conserver | 1 | Réglementé / habilitation |
| LOG11 | Transport de personnes et qualité de service | Spécialisé | 76 | LOG10, TR16 | Conserver | 2 | — |
| LOG12 | Transport fluvial et opérations portuaires | Spécialisé | 79; 78 | LOG01, TR11 | Conserver | 2 | Réglementé / habilitation |
| LOG13 | Transport maritime et opérations de consignation | Spécialisé | 79; 78 | LOG01, FIN19 | Conserver | 2 | — |
| LOG14 | Transport aérien et opérations de fret | Spécialisé | 79; 78 | LOG01, FIN19 | Conserver | 3 | — |
| LOG16 | Pilotage et optimisation des opérations logistiques | Spécialisé | 79; 77; 78 | LOG06, LOG07, TR09 | Conserver | 3 | — |

**Périmètre et métiers**

| ID | Périmètre pédagogique | Métiers concernés (hypothèses) |
|---|---|---|
| LOG01 | Flux physiques et d'information, acteurs, fonctions, coûts, indicateurs. | Agent logistique, magasinier, transitaire |
| LOG02 | 10 leçons : stock, réception, rangement, mouvements, préparation de commandes, inventaires, pilotage, outils numériques (cf. exemple validé). | Magasinier, gestionnaire de stock, agent logistique, responsable d'entrepôt |
| LOG05 | Gestes et postures, chariots, gerbeurs, ponts, arrimage, sécurité. Autorisation de conduite après pratique encadrée. | Cariste, manutentionnaire |
| LOG06 | Prévisions, calcul des besoins, commandes, suivi fournisseurs, délais. | Gestionnaire d'approvisionnement, planificateur |
| LOG07 | Organisation d'une tournée, chargement, documents de transport, livraison, traçabilité. | Chauffeur-livreur, exploitant transport |
| LOG09 | Entretien, coûts, suivi, affectation, conformité des véhicules. | Gestionnaire de flotte |
| LOG10 | Réglementation routière, conduite défensive, fatigue, contrôles. Ne remplace pas le permis. | Chauffeur professionnel |
| LOG11 | Accueil des passagers, itinéraires, sécurité, gestion des incidents. | Chauffeur de taxi ou de bus |
| LOG12 | Navigation intérieure, ports fluviaux, chargement, manutention portuaire, sécurité. | Agent portuaire, opérateur fluvial |
| LOG13 | Navires, escales, connaissement, consignation, ports maritimes. | Agent maritime, consignataire |
| LOG14 | Fret aérien, documents, marchandises dangereuses (introduction), exploitation. | Agent de fret, agent d'escale |
| LOG16 | Indicateurs, coûts logistiques, optimisation des tournées et des stocks, outils de gestion. | Responsable logistique, superviseur |

## 4. Identifiants retirés

Les identifiants retirés ne sont pas réutilisés : voir `decisions-anti-fragmentation.md`.
