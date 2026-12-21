# ORIENT · TR01 · Apprendre, raisonner et développer son autonomie

Module autonome construit avec le moteur et la bibliothèque de dessins de `orient-v2`.

Ouvrir `index.html` depuis un serveur web. La connexion est nécessaire pour les polices, les bibliothèques et la photo Wikimedia Commons de la scène sur l'oubli.

- `lessons/L01.js` : première leçon complète, six scènes.
- `lessons/_src/L01/` : plan, sources et fichiers sources des scènes.
- `exam.js` : mini-examen de douze questions.
- `engine/` : moteur et bibliothèque copiés sans modification depuis `orient-v2`.
- `tools/` : assemblage et validation copiés sans modification.

Commandes depuis ce dossier :

```bash
node tools/build-lesson.js 1
node tools/validate-lesson.js 1
```

La leçon utilise les objets déjà dessinés de la bibliothèque. La photo de Hermann Ebbinghaus est justifiée par le sujet historique de la scène sur l'oubli et possède un dessin de secours.
