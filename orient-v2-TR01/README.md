# ORIENT · TR01 · Apprendre, raisonner et développer son autonomie

Module autonome construit avec le moteur et la bibliothèque de dessins de `orient-v2`.

Ouvrir `index.html` depuis un serveur web. La connexion est nécessaire pour les polices, les bibliothèques et la photo Wikimedia Commons de la scène sur l'oubli.

## Contenu du module

Les sept leçons du catalogue sont complètes, avec six scènes chacune :

- `lessons/L01.js` : Comprendre comment on apprend.
- `lessons/L02.js` : Organiser son apprentissage.
- `lessons/L03.js` : Mémoriser durablement.
- `lessons/L04.js` : Lire, écouter et prendre des notes.
- `lessons/L05.js` : Raisonner et résoudre un problème.
- `lessons/L06.js` : Esprit critique et information.
- `lessons/L07.js` : Devenir autonome et persévérant.

Chaque dossier `lessons/_src/Lxx/` contient le plan pédagogique, les sources et les fichiers sources des six scènes. Les scènes utilisent les objets `dw`, les animations `da` et les gabarits `gb` de la bibliothèque ORIENT v2, sans modifier le moteur.

## Examens et évaluation

`exam.js` contient quatre-vingt-quatre questions au total, soit douze questions par leçon et deux questions par scène. Chaque question est rattachée à une scène pour la remédiation. Les activités des scènes utilisent le QCM, l'ordre, le relier et le glisser.

## Images Wikimedia Commons

La photo de Hermann Ebbinghaus dans `lessons/_src/L01/S04.js` est justifiée par le sujet historique de la scène sur l'oubli. Elle utilise l'opérateur `im` avec un dessin de secours et les crédits Wikimedia Commons sont affichés par le moteur. Les autres notions sont illustrées par les dessins de la bibliothèque ; aucune photo supplémentaire n'est nécessaire.

## Outils

Les fichiers `engine/` et `tools/` sont copiés sans modification depuis `orient-v2`.

Commandes depuis ce dossier :

```bash
for n in 1 2 3 4 5 6 7; do node tools/build-lesson.js "$n"; done
node tools/validate-lesson.js
```

Le validateur contrôle la structure des scènes, les objets et états de dessins, les activités, les chevauchements et la couverture des mini-examens.
