# ORIENT Skill Icons

Bibliothèque SVG locale destinée aux compétences affichées dans ORIENT Skill.

## Contenu

- `brands.svg` : 70 marques et technologies reconnues (logos issus de Simple Icons et Devicon).
- `fallback-icons.svg` : 27 pictogrammes SVG colorés pour les compétences sans marque officielle.
- `manifest.json` : inventaire des identifiants disponibles.

## Utilisation

Logo officiel :

```html
<svg viewBox="0 0 24 24" role="img" aria-label="HTML5">
  <use href="./brands.svg#html5"></use>
</svg>
```

Compétence sans marque :

```html
<svg viewBox="0 0 24 24" aria-hidden="true">
  <use href="./fallback-icons.svg#agriculture"></use>
</svg>
```

## Règle d'affectation

1. Utiliser un logo officiel uniquement lorsque le nom correspond réellement à un logiciel, une technologie ou une marque.
2. Utiliser un pictogramme métier pour les compétences génériques et transversales.
3. Ne jamais attribuer un logo logiciel à une compétence simplement parce que son intitulé contient un mot proche.
4. Conserver un affichage local : aucun appel réseau requis pour charger les SVG.

Les marques et logos restent la propriété de leurs détenteurs respectifs. Vérifier les licences et conditions des sources avant toute redistribution commerciale.


La collection contient maintenant 70 logos officiels. Les autres compétences utilisent l’un des 27 pictogrammes SVG colorés de repli.


## Pictogrammes métier

23 catégories SVG sont disponibles : code, bureautique, design, finance, communication, agriculture, construction, santé, éducation, management, logistique, hôtellerie, juridique, sécurité, environnement, transport, ressources humaines, énergie, recherche, industrie, tourisme, alimentation et général.


Logos logiciels et productivité ajoutés : Qlik, Sage, Zoom, Notion, Asana, HubSpot et QuickBooks.


Quatre catégories de pictogrammes ont été ajoutées : nettoyage, mines, immobilier et gouvernance. Redux dispose également de son logo officiel.
