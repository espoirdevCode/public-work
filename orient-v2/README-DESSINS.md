# ORIENT · Bibliothèque de dessins : mode d'emploi et passation

État au livrable : **API complète et fonctionnelle ; 623 objets enregistrés (identifiants, états, archétypes, animations, recherche) ; 22 dessinés à la main ; 601 en dessin provisoire à remplacer.**

## 1. Ce qui est livré (vérifié)

| Élément | Fichier | Vérification |
|---|---|---|
| Registre `DW` : `def get resolve search suggere liste manifeste boite animations gabarits verifier` | `dessins/index.js` | `node tools/check-dessins.js` : 0 problème |
| 18 archétypes × 4 animations + primitives (`DW.prim`) | `dessins/archetypes.js` | 2492 animations jouées sans erreur (mini-GSAP de test) |
| 24 gabarits (`["gb",nom,{…}]`) | `dessins/gabarits.js` | dépliés avant validation ; **non testés visuellement** |
| `personne` (10 poses) + `groupe-de-personnes` | `dessins/personnages.js` | rendu vérifié sur planche |
| 22 objets dessinés (les 13 demandes produit + personne, groupe, écran, document-papier, bulle, flèche, coche-et-croix, ampoule, loupe) | `dessins/objets-socle.js` | boîtes réelles ≤ boîtes déclarées |
| 601 objets provisoires générés depuis BESOINS §4 | `dessins/objets-provisoires.js` (généré par `tools/build-provisoires.js`) | existent, cherchables, validables |
| Ops moteur `dw`, `da`, `gb` | `engine/orient-engine.js` (4 lignes ajoutées) | syntaxe OK ; **jamais joué dans un navigateur avec le vrai GSAP** |
| Validateur étendu | `tools/validate-lesson.js` | sortie sur L01/L02 **identique** à l'originale (`validate-lesson.orig.js`) |
| Outils | `tools/{parse-besoins,build-provisoires,sync-dessins,gen-catalogue,check-dessins}.js` | |
| Page de démonstration | `dessins.html` | non ouverte avec le réseau (GSAP/rough via CDN) |
| Catalogue, fiche de pioche, manifeste | `dessins/CATALOGUE.md`, `FICHE-PIOCHE.md`, `manifeste.json` | générés, jamais écrits à la main |

## 2. Utiliser la bibliothèque dans une leçon

```js
["dw","réservoir",300,220,{etat:"plein",nom:"r1",s:1,c:"c"}]   // dessiner (id exact, état exact)
["da","r1","animate-3",{vers:"fuite"}]                          // animer l'objet nommé r1
["gb","processus-en-trois-temps",{entree:"…",traitement:"…",sortie:"…"}]
```
- L'identifiant est **exact** (accents inclus). Les alias servent seulement à chercher : un alias dans `dw` est une ERREUR de validation qui propose l'id exact.
- `da` sans `nom` posé avant, animation ou état inconnus = ERREUR. Personne sans cible = AVERTISSEMENT. Objet provisoire = AVERTISSEMENT.
- Une animation n'est jouée que si la narration nomme le mouvement (BESOINS §1).

## 3. Chaîne de travail

```
éditer dessins/*.js  →  node tools/build-provisoires.js (si BESOINS change)
                     →  node tools/sync-dessins.js      (bundle engine/dessins/dessins.js + balise <script> dans index.html, idempotent)
                     →  node tools/gen-catalogue.js     (CATALOGUE, FICHE-PIOCHE, manifeste)
                     →  node tools/check-dessins.js     (doit afficher « problèmes : 0 »)
                     →  node tools/validate-lesson.js   (comparer à la référence : 4 erreurs / 19 avertissements de contenu sur TR07 L01-L02, inchangés)
```
Ne jamais éditer `engine/dessins/dessins.js` (bundle) ni les `.md` générés.

## 4. Ajouter ou remplacer un objet

Créer/éditer un fichier `dessins/objets-<famille>.js` (chargé avant `objets-provisoires.js`, qui ne recrée jamais un id déjà défini) :
```js
DW.def("id-exact",{cat,titre,aliases:[],archetype,mots:[],quand,"jamais-quand",box:[x1,y1,x2,y2],etats:[…],defaut,
  zones:{ecran:[x,y,l,h],niveau:[…],trace:[[x,y],…],pivot:[x,y],aiguille:[x,y,r],marque:[x,y],source:[x,y],cible:[x,y],port:[x,y]},
  draw(k,etat,opts){ k.part("nom",()=>{ k.rect(x,y,l,h,"c",true); … }) } });
```
Contexte de dessin `k` : `rect circ ell line poly lines curve arc path arrow text part objet` (coordonnées locales, échelle appliquée). `box` doit contenir le dessin réel (`check-dessins` le vérifie, tolérance 14 px). États = ceux de BESOINS §4, dans cet ordre. Pas de dégradé, ombre, flou ni image. Surcharge d'animation : `animations:{"animate-2":{nom,duree,boucle,fn(c,o)}}`.

## 5. À faire (par priorité)

1. **Ouvrir `index.html` et `dessins.html` dans un vrai navigateur** (GSAP et rough.js viennent du CDN ; ils étaient bloqués dans l'environnement de construction) : vérifier le tracé à la craie, `da`, la fin d'animation avec `vers`, `prefers-reduced-motion`.
2. **Aligner les noms d'animations sur BESOINS §1** : les archétypes ont été écrits avant la lecture du tableau §1 ; les 4 mouvements de chaque archétype (`dessins/archetypes.js`) sont à renommer/réordonner selon la colonne animate-1..4 officielle (ex. machine : démarrer / fonctionner / surchauffer / tomber en panne ; saisie : clignoter / cliquer / combinaison / erreur…).
3. **Remplacer les 601 provisoires**, en commençant par la liste ci-dessous (triée par nombre de modules qui en ont besoin), puis par famille de modules (BESOINS §5).
4. Tester visuellement les 24 gabarits ; régler leurs coordonnées.
5. Réécrire les opérateurs hérités (`pc mn ph kb ms fo fi cl ge f tw`) en alias de `dw` (`DW.hérités`) **seulement** quand L01/L02 restent identiques.
6. Phase 3 : activités nouvelles, voir `ENGINE-REQUESTS.md`.
7. Photos : `photo` est prévu dans `DW.def` mais non exploité (règle : jamais de photo là où un dessin existe).

## 6. Les 60 premiers objets provisoires à dessiner

| rang | id | modules | archétype | catégorie |
|---|---|---|---|---|
| 1 | `casque-de-chantier` | 56 | outil | Industrie, mécanique et maintenance |
| 2 | `panneau-de-sécurité` | 51 | symbole | Industrie, mécanique et maintenance |
| 3 | `registre-et-cahier` | 47 | document | Administration, droit, économie, éducation, social |
| 4 | `tableau-de-bord` | 41 | instrument | Administration, droit, économie, éducation, social |
| 5 | `éditeur-de-code` | 38 | écran | Informatique et numérique |
| 6 | `gants-de-protection` | 35 | outil | Personnes, corps et santé |
| 7 | `graphique-en-courbe` | 35 | instrument | Informatique et numérique |
| 8 | `client-et-vendeur` | 35 | personne | Administration, droit, économie, éducation, social |
| 9 | `mètre-ruban` | 32 | instrument | Santé animale, hôtellerie, artisanat, services |
| 10 | `livre-de-loi` | 32 | document | Administration, droit, économie, éducation, social |
| 11 | `tampon` | 31 | outil | Administration, droit, économie, éducation, social |
| 12 | `calculatrice` | 31 | machine | Administration, droit, économie, éducation, social |
| 13 | `facture` | 30 | document | Administration, droit, économie, éducation, social |
| 14 | `multimètre` | 29 | instrument | Électricité, énergie et télécommunications |
| 15 | `document-pdf` | 28 | document | Informatique et numérique |
| 16 | `camion` | 28 | véhicule | Industrie, mécanique et maintenance |
| 17 | `lavabo-et-savon` | 27 | outil | Personnes, corps et santé |
| 18 | `carnet-de-santé` | 26 | document | Personnes, corps et santé |
| 19 | `lunettes-et-bouchons-de-protection` | 26 | outil | Industrie, mécanique et maintenance |
| 20 | `contrat` | 26 | document | Administration, droit, économie, éducation, social |
| 21 | `cadenas` | 25 | symbole | Informatique et numérique |
| 22 | `balance-de-décision` | 25 | symbole | Administration, droit, économie, éducation, social |
| 23 | `serveur-informatique` | 24 | machine | Informatique et numérique |
| 24 | `gilet-de-sécurité` | 24 | outil | Industrie, mécanique et maintenance |
| 25 | `budget` | 24 | document | Administration, droit, économie, éducation, social |
| 26 | `pile-de-pièces-et-billets` | 24 | symbole | Administration, droit, économie, éducation, social |
| 27 | `patient-allongé` | 23 | personne | Personnes, corps et santé |
| 28 | `masque-de-protection` | 23 | outil | Personnes, corps et santé |
| 29 | `balance-de-justice` | 23 | symbole | Administration, droit, économie, éducation, social |
| 30 | `planning-et-calendrier` | 23 | document | Administration, droit, économie, éducation, social |
| 31 | `engrenage` | 22 | machine | Industrie, mécanique et maintenance |
| 32 | `plan-de-bâtiment` | 22 | document | Bâtiment, travaux publics, urbanisme |
| 33 | `enfant` | 21 | personne | Personnes, corps et santé |
| 34 | `poignée-de-main` | 21 | symbole | Administration, droit, économie, éducation, social |
| 35 | `étagère-d'entrepôt` | 20 | structure | Santé animale, hôtellerie, artisanat, services |
| 36 | `palette-de-couleurs` | 20 | symbole | Administration, droit, économie, éducation, social |
| 37 | `smartphone` | 19 | écran | Informatique et numérique |
| 38 | `sol-en-coupe` | 19 | structure | Nature, agriculture, forêt et environnement |
| 39 | `signature` | 19 | symbole | Administration, droit, économie, éducation, social |
| 40 | `bilan-comptable` | 19 | document | Administration, droit, économie, éducation, social |
| 41 | `plante-cultivée` | 18 | plante | Nature, agriculture, forêt et environnement |
| 42 | `houe-et-machette` | 18 | outil | Nature, agriculture, forêt et environnement |
| 43 | `livre-journal` | 18 | document | Administration, droit, économie, éducation, social |
| 44 | `pluie` | 17 | astre-météo | Nature, agriculture, forêt et environnement |
| 45 | `cible` | 17 | symbole | Administration, droit, économie, éducation, social |
| 46 | `tableau-noir` | 17 | structure | Administration, droit, économie, éducation, social |
| 47 | `fiche-de-révision` | 17 | document | Administration, droit, économie, éducation, social |
| 48 | `dossier` | 16 | document | Informatique et numérique |
| 49 | `tableur` | 16 | écran | Informatique et numérique |
| 50 | `extincteur` | 16 | outil | Industrie, mécanique et maintenance |
| 51 | `livre-et-cahier` | 16 | document | Administration, droit, économie, éducation, social |
| 52 | `salle-de-classe` | 16 | structure | Administration, droit, économie, éducation, social |
| 53 | `carte-du-Congo` | 16 | document | Administration, droit, économie, éducation, social |
| 54 | `bouclier-de-sécurité` | 15 | symbole | Informatique et numérique |
| 55 | `base-de-données` | 15 | structure | Informatique et numérique |
| 56 | `règle-et-équerre` | 15 | instrument | Industrie, mécanique et maintenance |
| 57 | `colis-et-carton` | 15 | conteneur | Administration, droit, économie, éducation, social |
| 58 | `palette-et-cartons` | 14 | structure | Santé animale, hôtellerie, artisanat, services |
| 59 | `graphique-à-barres` | 13 | instrument | Informatique et numérique |
| 60 | `carte-géologique` | 13 | document | Mine, pétrole et géologie |

## 7. Limites connues (honnêteté)
- Les 601 dessins provisoires sont des silhouettes génériques d'archétype avec le nom écrit dessous : ils ne remplacent pas un vrai dessin.
- `DW.suggere` est lexical (mots-clés `mots`, alias, id) : les `mots` des objets provisoires viennent seulement de l'identifiant ; à enrichir à la main en dessinant l'objet (sinon bruit possible : « branche » → `branche-de-versions`).
- La mesure de `box` des objets provisoires est fixe (120×116) ; elle devra être ajustée au vrai dessin.
- Les `quand` / `jamais-quand` des provisoires sont génériques ; à écrire pour chaque objet.
