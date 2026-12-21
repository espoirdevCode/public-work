# Demandes au moteur (Phase 3, à traiter séparément)

Nouvelles activités nécessaires aux besoins par module (BESOINS-DESSINS §5). **Aucune n'est implémentée** : le moteur actuel ne connaît que les activités de `exam.js`/L01–L08. Chacune doit être validée par `tools/validate-lesson.js` avant usage.

| Activité | Rôle | Remarque |
|---|---|---|
| `pick` | choisir l'objet/dessin correct parmi 2 à 4 (cliquer un `dw`) | réutilise les `dw` comme cibles cliquables (`btn()` du moteur) |
| `menu` | choisir dans un menu dessiné (simulation d'interface) | s'appuie sur le gabarit `simulation-d'interface` |
| `état` | donner l'état d'un objet (ex. `réservoir` : vide/plein/niveau-bas) | réponse = un état de `etats` ; validateur vérifie qu'il existe |
| `mesure` | lire/placer une valeur sur un instrument | utilise la zone `aiguille` des instruments |
| `étiqueter` | glisser des étiquettes sur les `parties` d'un objet | utilise `parties` (x,y,l,h) déclarées par l'objet |
| `corriger` | repérer et corriger l'erreur dans un schéma | gabarit `avant-et-après` |
| `calcul` | saisir un résultat numérique | tolérance et unités à définir |

Autres points moteur ouverts : (1) les opérateurs hérités `pc mn ph kb ms fo fi cl ge f tw` n'ont PAS été réécrits en alias de la bibliothèque (leçons L01/L02 inchangées, aucun risque) ; table de correspondance prévue dans `DW.hérités`. (2) `prefers-reduced-motion` est géré dans `DW.animer` ; à vérifier dans un navigateur avec le vrai GSAP.
