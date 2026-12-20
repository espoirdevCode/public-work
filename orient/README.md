# ORIENT · Module TR07 · Les bases de l'informatique

Ouvrir `index.html` (servi par un serveur web ; connexion nécessaire pour les polices et bibliothèques).

- `config.js` : clé et voix Fish Audio, seuil de réussite (PASS), poids interactions/examen.
- `lessons/Lxx.js` : une leçon par fichier. L01 est complète (8 scènes sur 8) ; L02 est complète (8 scènes) ; L03 à L08 sont des gabarits avec les titres de scènes du catalogue (`planned`) et sont marquées « à venir » dans le sommaire.
- `exam.js` : questions de l'examen final, chacune rattachée à une scène (`ref`) pour la remédiation.
- `engine/` : moteur et styles (identiques pour tous les modules).

Ajouter une leçon : remplacer le gabarit par un objet `{n,t,s:[scènes]}` (même format que L01.js), puis ajouter des questions dans `exam.js`.

## Images Wikimedia Commons (facultatif)
Dans une scène, `["im",x,y,w,h,"mots-clés",[dessin de secours]]` cherche une photo sur Wikimedia Commons.
- Mots-clés **en anglais** et précis (Commons est surtout indexé en anglais) : « ENIAC computer 1946 », « abacus », « computer motherboard », « USB flash drive ». Éviter les termes vagues (« ordinateur », « internet »).
- Si la recherche échoue, si l'image ne charge pas en 6 s ou si rien ne correspond, le **dessin de secours** s'affiche à la place. Aucun cadre vide.
- Les crédits (auteur, licence) s'affichent sous l'image : ils sont exigés par les licences Creative Commons. Ne pas les retirer.
- Vérifier une fois la pertinence de chaque image retenue ; une recherche peut renvoyer une photo hors sujet.

## Dessins, animations, activités (moteur v2)
Dessins : `ms` souris (x,y,"l"|"r"|"m" = bouton qui clignote) · `kb` clavier (x,y,largeur,[touches en surbrillance]) · `tw` unité centrale · `mn` écran · `an` animation (`["an","boot",x,y]` : l'écran de `mn` démarre et charge une page).
Activités (champ `t` de la question) : `slot` glisser dans les cases (items, slots, m) · `link` relier par des flèches (L, R, m) · `keys` appuyer sur une combinaison, au clavier réel ou sur le clavier dessiné (keys). Sans `t` : QCM (`o`) ou remise en ordre (`i`).
Parcours : chaque leçon se termine par un mini-examen (questions de exam.js dont `ref` appartient à la leçon). Note = interactions + examen. Validée : « Rejouer » ou « Leçon suivante », jamais d'enchaînement automatique. `LOCK:false` dans config.js ouvre toutes les leçons.

## Outils (Node, sans dépendance)
- `node tools/validate-lesson.js [n]` : contrôle une leçon (ou toutes) : format, activités, minimums pédagogiques, débordements et chevauchements de dessins, mini-examen. À lancer avant toute livraison.
- `node tools/build-lesson.js n` : assemble `lessons/Lnn.js` depuis `lessons/_src/Lnn/` (meta.js + une scène par fichier Sxx.js).
