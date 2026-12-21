(window.LESSONS=window.LESSONS||[]).push({
 "n": 7,
 "t": "Devenir autonome et persévérant",
 "s": [
  {
   "id": "TR01-L07-S01",
   "t": "Demander de l'aide au bon moment",
   "b": [
    {
     "s": "Aïcha est bloquée sur un exercice de comptabilité. Elle essaie pendant quelques minutes, puis elle comprend qu'elle a besoin d'un indice pour avancer sans abandonner.",
     "d": [
      [
       "dw",
       "personne",
       180,
       240,
       {
        "etat": "réfléchit",
        "c": "v",
        "cible": "registre"
       }
      ],
      [
       "dw",
       "registre-et-cahier",
       480,
       200,
       {
        "etat": "ouvert",
        "c": "c",
        "nom": "registre"
       }
      ],
      [
       "dw",
       "point-d'interrogation",
       780,
       190,
       {
        "etat": "apparaît",
        "c": "y"
       }
      ],
      [
       "t",
       180,
       350,
       "Aïcha",
       "v",
       18
      ],
      [
       "t",
       480,
       330,
       "Exercice",
       "c",
       18
      ],
      [
       "t",
       780,
       320,
       "Bloquée",
       "y",
       18
      ],
      [
       "a",
       260,
       220,
       400,
       210,
       "d"
      ],
      [
       "a",
       560,
       200,
       700,
       200,
       "d"
      ]
     ]
    },
    {
     "s": "L'autonomie consiste à essayer soi-même puis à demander de l'aide au bon moment. Cette demande précise montre que tu as déjà cherché et que tu veux comprendre, pas recopier.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "personne",
       200,
       240,
       {
        "etat": "lève-la-main",
        "c": "v",
        "cible": "groupe"
       }
      ],
      [
       "dw",
       "groupe-de-personnes",
       480,
       220,
       {
        "etat": "réunion",
        "c": "c",
        "s": 0.8
       }
      ],
      [
       "dw",
       "bulle-de-parole",
       760,
       160,
       {
        "etat": "texte",
        "texte": "Un indice ?",
        "s": 1
       }
      ],
      [
       "t",
       200,
       350,
       "Essayer",
       "v",
       18
      ],
      [
       "t",
       480,
       340,
       "Demander",
       "c",
       18
      ],
      [
       "t",
       760,
       250,
       "Comprendre",
       "y",
       18
      ],
      [
       "a",
       280,
       220,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ],
      [
       "w",
       "Autonomie",
       "Essayer soi-même puis demander de l'aide avec précision."
      ]
     ]
    },
    {
     "s": "Commence par identifier ton difficulté exacte. Aïcha note quelle étape lui pose problème et quelle règle elle ne comprend pas encore dans sa fiche.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "fiche-de-révision",
       200,
       200,
       {
        "etat": "remplie",
        "c": "c"
       }
      ],
      [
       "dw",
       "loupe",
       480,
       190,
       {
        "etat": "sur-un-détail",
        "c": "y"
       }
      ],
      [
       "dw",
       "stylo",
       760,
       200,
       {
        "etat": "écrit",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Difficulté",
       "c",
       18
      ],
      [
       "t",
       480,
       320,
       "Indice",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Noter",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       190,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Elle demande ensuite : peux-tu m'indiquer la première étape à vérifier ? La personne lui donne un indice sans faire l'exercice à sa place, et Aïcha refait le calcul.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "personne",
       180,
       240,
       {
        "etat": "parle",
        "c": "v",
        "cible": "bulle"
       }
      ],
      [
       "dw",
       "bulle-de-parole",
       450,
       160,
       {
        "etat": "réponse",
        "texte": "Vérifie cette étape",
        "s": 1
       }
      ],
      [
       "dw",
       "registre-et-cahier",
       760,
       200,
       {
        "etat": "ligne-ajoutée",
        "c": "g"
       }
      ],
      [
       "t",
       180,
       350,
       "Question précise",
       "v",
       18
      ],
      [
       "t",
       450,
       250,
       "Indice",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Refaire",
       "g",
       18
      ],
      [
       "a",
       540,
       200,
       690,
       210,
       "y"
      ]
     ]
    },
    {
     "s": "Piège : attendre trop longtemps ou demander la réponse immédiatement. Aïcha risquerait de ne jamais savoir refaire seule. Elle préfère un indice puis une nouvelle tentative personnelle.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "document-papier",
       200,
       200,
       {
        "etat": "écrit",
        "c": "r"
       }
      ],
      [
       "ln",
       140,
       140,
       260,
       260,
       "r"
      ],
      [
       "dw",
       "personne",
       760,
       240,
       {
        "etat": "contente",
        "c": "g",
        "cible": "cible"
       }
      ],
      [
       "t",
       200,
       330,
       "Recopier",
       "r",
       18
      ],
      [
       "t",
       760,
       350,
       "Comprendre",
       "g",
       18
      ],
      [
       "a",
       340,
       200,
       650,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Pour demander de l'aide, formule une question précise avec ton effort. Explique ce que tu as essayé et l'étape qui te bloque encore. Cette demande montre ton autonomie et facilite l'apprentissage.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "personne",
       200,
       200,
       {
        "etat": "lève-la-main",
        "c": "v",
        "cible": "groupe"
       }
      ],
      [
       "dw",
       "groupe-de-personnes",
       480,
       200,
       {
        "etat": "réunion",
        "c": "c",
        "s": 0.8,
        "nom": "groupe"
       }
      ],
      [
       "dw",
       "bulle-de-parole",
       760,
       200,
       {
        "etat": "texte",
        "texte": "Un indice ?",
        "s": 1
       }
      ],
      [
       "t",
       200,
       330,
       "Effort",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Question",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Indice",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Retiens : essaie, identifie, demande un indice puis refais. À la fin de cette leçon, tu sais demander de l'aide avec autonomie et transformer cette aide en apprentissage.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "cible",
       200,
       200,
       {
        "etat": "touché",
        "c": "g"
       }
      ],
      [
       "dw",
       "personne",
       480,
       240,
       {
        "etat": "contente",
        "c": "v",
        "cible": "cible"
       }
      ],
      [
       "dw",
       "ampoule-d'idée",
       760,
       190,
       {
        "etat": "allumée",
        "c": "y"
       }
      ],
      [
       "t",
       200,
       330,
       "Demander",
       "g",
       18
      ],
      [
       "t",
       480,
       350,
       "Comprendre",
       "v",
       18
      ],
      [
       "t",
       760,
       320,
       "Progresser",
       "y",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       220,
       690,
       190,
       "y"
      ]
     ]
    }
   ],
   "c": {
    "q": "Aïcha est bloquée sur un exercice. Quelle demande d'aide est la plus autonome ?",
    "o": [
     "Demander la réponse sans essayer",
     "Demander un indice après avoir cherché",
     "Abandonner sans poser de question"
    ],
    "a": 1,
    "f": [
     "Demander la réponse immédiatement ne fait pas progresser l'apprenante.",
     null,
     "Un indice après une tentative permet de comprendre et de refaire."
    ],
    "h": [
     "Cherche une demande qui montre un effort personnel.",
     "Un indice précis aide à refaire l'exercice soi-même."
    ],
    "k": "Exact : demander un indice après avoir cherché favorise l'autonomie."
   }
  },
  {
   "id": "TR01-L07-S02",
   "t": "Se motiver dans la durée",
   "b": [
    {
     "s": "Marie veut apprendre la comptabilité pendant plusieurs semaines. Au début elle est enthusiaste, mais après quelques séances elle doute de voir un résultat. Elle doit trouver une motivation durable.",
     "d": [
      [
       "dw",
       "personne",
       180,
       240,
       {
        "etat": "réfléchit",
        "c": "v",
        "cible": "graphique"
       }
      ],
      [
       "dw",
       "graphique-en-courbe",
       480,
       200,
       {
        "etat": "courbe-tracée",
        "c": "c",
        "nom": "graphique"
       }
      ],
      [
       "dw",
       "calendrier-hebdomadaire",
       780,
       200,
       {
        "etat": "rempli",
        "c": "y"
       }
      ],
      [
       "t",
       180,
       350,
       "Marie",
       "v",
       18
      ],
      [
       "t",
       480,
       330,
       "Progrès",
       "c",
       18
      ],
      [
       "t",
       780,
       330,
       "Planning",
       "y",
       18
      ],
      [
       "a",
       260,
       220,
       400,
       210,
       "d"
      ],
      [
       "a",
       560,
       200,
       700,
       200,
       "d"
      ]
     ]
    },
    {
     "s": "La motivation dans la durée s'appuie sur un objectif clair et des progrès visibles. Noter les étapes terminées aide à voir l'effet de tes efforts même quand le résultat final prend du temps.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "cible",
       200,
       200,
       {
        "etat": "flèche",
        "c": "y"
       }
      ],
      [
       "dw",
       "graphique-en-courbe",
       480,
       200,
       {
        "etat": "point-surligné",
        "c": "c"
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       760,
       200,
       {
        "etat": "remplie",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Objectif",
       "y",
       18
      ],
      [
       "t",
       480,
       330,
       "Progrès",
       "c",
       18
      ],
      [
       "t",
       760,
       330,
       "Trace",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ],
      [
       "w",
       "Motivation",
       "Envie durable d'avancer vers un objectif clair."
      ]
     ]
    },
    {
     "s": "Choisis une petite action régulière. Marie réserve une séance courte après la boutique et coche chaque exercice terminé dans son calendrier, sans attendre le résultat final.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "calendrier-hebdomadaire",
       200,
       200,
       {
        "etat": "rempli",
        "c": "c"
       }
      ],
      [
       "dw",
       "coche-et-croix",
       480,
       190,
       {
        "etat": "coche",
        "c": "g"
       }
      ],
      [
       "dw",
       "horloge",
       760,
       190,
       {
        "etat": "heure",
        "c": "y"
       }
      ],
      [
       "t",
       200,
       330,
       "Séance courte",
       "c",
       18
      ],
      [
       "t",
       480,
       320,
       "Étape finie",
       "g",
       18
      ],
      [
       "t",
       760,
       320,
       "Régularité",
       "y",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       190,
       "y"
      ],
      [
       "a",
       550,
       190,
       690,
       190,
       "y"
      ]
     ]
    },
    {
     "s": "Elle observe ensuite ses progrès dans un graphique simple. Les totaux exacts augmentent et les erreurs diminuent ; elle comprend que ses efforts produisent déjà des résultats.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "graphique-à-barres",
       200,
       200,
       {
        "etat": "barres-qui-montent",
        "c": "g"
       }
      ],
      [
       "dw",
       "tableau-de-valeurs",
       480,
       200,
       {
        "etat": "rempli",
        "c": "c"
       }
      ],
      [
       "dw",
       "personne",
       760,
       240,
       {
        "etat": "contente",
        "c": "v",
        "cible": "cible"
       }
      ],
      [
       "t",
       200,
       330,
       "Résultats",
       "g",
       18
      ],
      [
       "t",
       480,
       330,
       "Comparaison",
       "c",
       18
      ],
      [
       "t",
       760,
       350,
       "Confiance",
       "v",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       220,
       "y"
      ]
     ]
    },
    {
     "s": "Piège : se décourager parce que le résultat final n'est pas immédiat. Marie pourrait abandonner avant de voir ses acquis. Elle note ses progrès pour maintenir sa motivation pendant la durée.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "mur-et-obstacle",
       200,
       210,
       {
        "etat": "debout",
        "c": "r"
       }
      ],
      [
       "ln",
       140,
       140,
       260,
       280,
       "r"
      ],
      [
       "dw",
       "graphique-en-courbe",
       760,
       200,
       {
        "etat": "point-surligné",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       340,
       "Abandonner",
       "r",
       18
      ],
      [
       "t",
       760,
       330,
       "Continuer",
       "g",
       18
      ],
      [
       "a",
       340,
       200,
       650,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Pour entretenir ta motivation, note chaque petite réussite dans ton calendrier. Relis ces traces quand tu doutes et rappelle-toi ton objectif initial. Tu vois ainsi que tes efforts portent déjà des fruits.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "calendrier-hebdomadaire",
       200,
       200,
       {
        "etat": "rempli",
        "c": "c"
       }
      ],
      [
       "dw",
       "graphique-en-courbe",
       480,
       200,
       {
        "etat": "point-surligné",
        "c": "y"
       }
      ],
      [
       "dw",
       "cible",
       760,
       200,
       {
        "etat": "touché",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Réussite",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Relire",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Objectif",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Retiens : objectif clair, action régulière et progrès visibles. À la fin de cette leçon, tu sais utiliser ces repères pour rester motivé et persévérer dans ton apprentissage.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "cible",
       200,
       200,
       {
        "etat": "touché",
        "c": "g"
       }
      ],
      [
       "dw",
       "calendrier-hebdomadaire",
       480,
       200,
       {
        "etat": "rempli",
        "c": "c"
       }
      ],
      [
       "dw",
       "personne",
       760,
       240,
       {
        "etat": "contente",
        "c": "v",
        "cible": "cible"
       }
      ],
      [
       "t",
       200,
       330,
       "Avancer",
       "g",
       18
      ],
      [
       "t",
       480,
       330,
       "Persévérer",
       "c",
       18
      ],
      [
       "t",
       760,
       350,
       "Réussir",
       "v",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       220,
       "y"
      ]
     ]
    }
   ],
   "c": {
    "t": "link",
    "q": "Associe chaque stratégie à son effet sur la motivation.",
    "L": [
     "Objectif clair",
     "Progrès visibles",
     "Séance courte"
    ],
    "R": [
     "Direction précise",
     "Confiance durable",
     "Énergie régulière"
    ],
    "m": [
     0,
     1,
     2
    ],
    "h": [
     "Demande-toi ce qui donne une direction ou de la confiance.",
     "Une séance courte aide à garder de l'énergie."
    ],
    "k": "Exact : objectif, progrès et séances courtes soutiennent la motivation durable."
   }
  },
  {
   "id": "TR01-L07-S03",
   "t": "Surmonter un blocage",
   "b": [
    {
     "s": "Brice reste bloqué sur un calcul de sa boutique. Il refait la même erreur sans comprendre pourquoi. Il doit changer d'approche au lieu de rester devant le même exercice.",
     "d": [
      [
       "dw",
       "personne",
       180,
       240,
       {
        "etat": "inquiète",
        "c": "v",
        "cible": "mur"
       }
      ],
      [
       "dw",
       "mur-et-obstacle",
       480,
       210,
       {
        "etat": "debout",
        "c": "r",
        "nom": "mur"
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       780,
       200,
       {
        "etat": "vide",
        "c": "c"
       }
      ],
      [
       "t",
       180,
       350,
       "Brice",
       "v",
       18
      ],
      [
       "t",
       480,
       340,
       "Blocage",
       "r",
       18
      ],
      [
       "t",
       780,
       330,
       "Exercice",
       "c",
       18
      ],
      [
       "a",
       260,
       220,
       400,
       210,
       "d"
      ],
      [
       "a",
       560,
       200,
       700,
       200,
       "d"
      ]
     ]
    },
    {
     "s": "Un blocage est un obstacle qui empêche de progresser malgré tes efforts. Pour le surmonter, identifie ce qui te fait échouer, puis essaie une stratégie différente ou demande un indice.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "mur-et-obstacle",
       200,
       210,
       {
        "etat": "franchi",
        "c": "g"
       }
      ],
      [
       "dw",
       "loupe",
       480,
       190,
       {
        "etat": "sur-un-détail",
        "c": "y"
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       760,
       200,
       {
        "etat": "remplie",
        "c": "c"
       }
      ],
      [
       "t",
       200,
       340,
       "Obstacle",
       "g",
       18
      ],
      [
       "t",
       480,
       320,
       "Diagnostic",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Stratégie",
       "c",
       18
      ],
      [
       "a",
       280,
       210,
       410,
       190,
       "y"
      ],
      [
       "a",
       550,
       190,
       690,
       200,
       "y"
      ],
      [
       "w",
       "Blocage",
       "Obstacle qui empêche de progresser malgré tes efforts."
      ]
     ]
    },
    {
     "s": "Commence par identifier l'étape exacte qui te pose problème. Brice compare son calcul avec une vente simple et repère que l'addition ne correspond pas au résultat attendu.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "tableau-de-valeurs",
       200,
       200,
       {
        "etat": "case-surlignée",
        "c": "c"
       }
      ],
      [
       "dw",
       "loupe",
       480,
       190,
       {
        "etat": "sur-un-détail",
        "c": "y"
       }
      ],
      [
       "dw",
       "registre-et-cahier",
       760,
       200,
       {
        "etat": "ouvert",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Étape",
       "c",
       18
      ],
      [
       "t",
       480,
       320,
       "Cause",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Comparer",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       190,
       "y"
      ],
      [
       "a",
       550,
       190,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Choisis ensuite une autre méthode. Brice refait un exemple plus petit avec la calculatrice, vérifie chaque ligne et comprend où son calcul initial s'est trompé.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "calculatrice",
       200,
       200,
       {
        "etat": "calcul",
        "c": "y"
       }
      ],
      [
       "dw",
       "personne",
       480,
       240,
       {
        "etat": "porte-un-objet",
        "c": "v",
        "cible": "registre"
       }
      ],
      [
       "dw",
       "registre-et-cahier",
       760,
       200,
       {
        "etat": "ligne-ajoutée",
        "c": "c",
        "nom": "registre"
       }
      ],
      [
       "t",
       200,
       330,
       "Simplifier",
       "y",
       18
      ],
      [
       "t",
       480,
       350,
       "Essayer",
       "v",
       18
      ],
      [
       "t",
       760,
       330,
       "Vérifier",
       "c",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       220,
       "y"
      ],
      [
       "a",
       550,
       220,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Piège : rester bloqué en répétant la même méthode. Brice pourrait abandonner sans essayer autre chose. Changer d'approche ou demander un indice lui permet de trouver la cause.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "mur-et-obstacle",
       200,
       210,
       {
        "etat": "debout",
        "c": "r"
       }
      ],
      [
       "ln",
       140,
       140,
       260,
       280,
       "r"
      ],
      [
       "dw",
       "personne",
       760,
       240,
       {
        "etat": "contente",
        "c": "g",
        "cible": "cible"
       }
      ],
      [
       "t",
       200,
       340,
       "Répéter",
       "r",
       18
      ],
      [
       "t",
       760,
       350,
       "Changer",
       "g",
       18
      ],
      [
       "a",
       340,
       200,
       650,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Pour surmonter un blocage, demande un indice sans regarder la solution. Refais ensuite l'exercice avec ta propre méthode et vérifie le résultat. Tu conserves ainsi ton autonomie tout en progressant.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "personne",
       200,
       200,
       {
        "etat": "réfléchit",
        "c": "v",
        "cible": "fiche"
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       480,
       200,
       {
        "etat": "remplie",
        "c": "c",
        "nom": "fiche"
       }
      ],
      [
       "dw",
       "coche-et-croix",
       760,
       200,
       {
        "etat": "coche",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Indice",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Refaire",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Vérifier",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Retiens : identifier, changer de méthode, essayer puis vérifier. À la fin de cette leçon, tu sais surmonter un blocage avec une stratégie active plutôt qu'avec l'abandon. Si le blocage persiste, demande un indice à une personne de confiance.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "jalon-et-chemin",
       200,
       200,
       {
        "etat": "arrivée",
        "c": "g"
       }
      ],
      [
       "dw",
       "cible",
       480,
       200,
       {
        "etat": "touché",
        "c": "y"
       }
      ],
      [
       "dw",
       "personne",
       760,
       240,
       {
        "etat": "contente",
        "c": "v",
        "cible": "cible"
       }
      ],
      [
       "t",
       200,
       330,
       "Avancer",
       "g",
       18
      ],
      [
       "t",
       480,
       330,
       "Comprendre",
       "y",
       18
      ],
      [
       "t",
       760,
       350,
       "Persévérer",
       "v",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       220,
       "y"
      ]
     ]
    }
   ],
   "c": {
    "i": [
     "Identifier le blocage",
     "Choisir une autre méthode",
     "Faire un essai",
     "Vérifier le résultat"
    ],
    "q": "Remets dans l'ordre le contournement d'un blocage.",
    "h": [
     "Commence par identifier ce qui te fait échouer.",
     "La vérification vient après un nouvel essai."
    ],
    "k": "Exact : identifier, changer de méthode, essayer puis vérifier fait avancer."
   }
  },
  {
   "id": "TR01-L07-S04",
   "t": "Gérer le stress des examens",
   "b": [
    {
     "s": "Fatou sent son cœur accélérer avant un examen de comptabilité. Elle veut paniquer et sauter les consignes, mais elle doit d'abord reprendre son calme pour bien commencer.",
     "d": [
      [
       "dw",
       "personne",
       180,
       240,
       {
        "etat": "inquiète",
        "c": "v",
        "cible": "cœur"
       }
      ],
      [
       "dw",
       "cœur",
       480,
       190,
       {
        "etat": "sous-effort",
        "c": "r",
        "nom": "cœur"
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       780,
       200,
       {
        "etat": "vide",
        "c": "c"
       }
      ],
      [
       "t",
       180,
       350,
       "Fatou",
       "v",
       18
      ],
      [
       "t",
       480,
       320,
       "Stress",
       "r",
       18
      ],
      [
       "t",
       780,
       330,
       "Examen",
       "c",
       18
      ],
      [
       "a",
       260,
       220,
       400,
       200,
       "d"
      ],
      [
       "a",
       560,
       200,
       700,
       200,
       "d"
      ]
     ]
    },
    {
     "s": "Le stress est une réaction physique et émotionnelle face à une pression. Respirer calmement, lire les consignes et avancer étape par étape aide à retrouver une pensée claire.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "cœur",
       200,
       190,
       {
        "etat": "au-repos",
        "c": "g"
       }
      ],
      [
       "dw",
       "personne",
       480,
       240,
       {
        "etat": "assise",
        "c": "v",
        "cible": "fiche"
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       760,
       200,
       {
        "etat": "remplie",
        "c": "c"
       }
      ],
      [
       "t",
       200,
       320,
       "Respirer",
       "g",
       18
      ],
      [
       "t",
       480,
       350,
       "Se calmer",
       "v",
       18
      ],
      [
       "t",
       760,
       330,
       "Lire",
       "c",
       18
      ],
      [
       "a",
       280,
       190,
       410,
       220,
       "y"
      ],
      [
       "a",
       550,
       220,
       690,
       200,
       "y"
      ],
      [
       "w",
       "Stress",
       "Réaction physique et émotionnelle face à une pression."
      ]
     ]
    },
    {
     "s": "Avant de répondre, lis toute la consigne et repère ce qui est demandé. Fatou respire lentement, puis elle commence par la question la plus simple pour gagner en confiance.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "document-papier",
       200,
       200,
       {
        "etat": "écrit",
        "c": "c"
       }
      ],
      [
       "dw",
       "loupe",
       480,
       190,
       {
        "etat": "sur-un-détail",
        "c": "y"
       }
      ],
      [
       "dw",
       "coche-et-croix",
       760,
       190,
       {
        "etat": "coche",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Lire",
       "c",
       18
      ],
      [
       "t",
       480,
       320,
       "Repérer",
       "y",
       18
      ],
      [
       "t",
       760,
       320,
       "Commencer",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       190,
       "y"
      ],
      [
       "a",
       550,
       190,
       690,
       190,
       "y"
      ]
     ]
    },
    {
     "s": "Avance ensuite étape par étape. Si une question te bloque, note-la et reviens plus tard. Fatou vérifie ses calculs avec calme au lieu de se précipiter sur toutes les réponses.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "calendrier-hebdomadaire",
       200,
       200,
       {
        "etat": "rempli",
        "c": "c"
       }
      ],
      [
       "dw",
       "calculatrice",
       480,
       200,
       {
        "etat": "calcul",
        "c": "y"
       }
      ],
      [
       "dw",
       "registre-et-cahier",
       760,
       200,
       {
        "etat": "ligne-ajoutée",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Avancer",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Vérifier",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Revenir",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Piège : paniquer et ignorer les consignes. Fatou pourrait faire des erreurs rapides sans lire la question. Elle préfère respirer, lire et travailler avec une méthode régulière.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "cœur",
       200,
       190,
       {
        "etat": "sous-effort",
        "c": "r"
       }
      ],
      [
       "ln",
       140,
       130,
       260,
       250,
       "r"
      ],
      [
       "dw",
       "document-papier",
       760,
       200,
       {
        "etat": "écrit",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       320,
       "Paniquer",
       "r",
       18
      ],
      [
       "t",
       760,
       330,
       "Lire calmement",
       "g",
       18
      ],
      [
       "a",
       340,
       200,
       650,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Pour gérer ton stress, respire avant de lire la première question. Commence par une réponse simple et reviens aux questions difficiles plus tard. Cette méthode t'aide à garder ton calme et ta confiance.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "cœur",
       200,
       200,
       {
        "etat": "au-repos",
        "c": "g"
       }
      ],
      [
       "dw",
       "document-papier",
       480,
       200,
       {
        "etat": "écrit",
        "c": "c"
       }
      ],
      [
       "dw",
       "personne",
       760,
       200,
       {
        "etat": "assise",
        "c": "v",
        "cible": "fiche"
       }
      ],
      [
       "t",
       200,
       330,
       "Respirer",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Commencer",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Revenir",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Retiens : respirer, lire et avancer calmement. À la fin de cette leçon, tu sais utiliser des stratégies simples pour gérer le stress et passer un examen avec plus de confiance. Entraîne ces gestes avant l'examen pour les retrouver plus facilement le jour venu.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "cœur",
       200,
       190,
       {
        "etat": "au-repos",
        "c": "g"
       }
      ],
      [
       "dw",
       "cible",
       480,
       200,
       {
        "etat": "touché",
        "c": "y"
       }
      ],
      [
       "dw",
       "personne",
       760,
       240,
       {
        "etat": "contente",
        "c": "v",
        "cible": "cible"
       }
      ],
      [
       "t",
       200,
       320,
       "Calme",
       "g",
       18
      ],
      [
       "t",
       480,
       330,
       "Confiance",
       "y",
       18
      ],
      [
       "t",
       760,
       350,
       "Réussir",
       "v",
       18
      ],
      [
       "a",
       280,
       190,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       220,
       "y"
      ]
     ]
    }
   ],
   "c": {
    "t": "slot",
    "q": "Classe chaque réaction selon son effet pendant un examen.",
    "slots": [
     "Stratégie utile",
     "Réaction à éviter"
    ],
    "items": [
     "Respirer calmement",
     "Relire consigne",
     "Paniquer",
     "Ignorer consignes"
    ],
    "m": [
     0,
     0,
     1,
     1
    ],
    "h": [
     "Demande-toi si la réaction t'aide à lire et réfléchir.",
     "Paniquer ou ignorer les consignes fait perdre du contrôle."
    ],
    "k": "Exact : respirer et lire aident ; paniquer et ignorer les consignes nuisent."
   }
  },
  {
   "id": "TR01-L07-S05",
   "t": "Tirer les leçons d'un échec",
   "b": [
    {
     "s": "Jean rate un calcul dans sa boutique et pense qu'il est incapable de comprendre. Il doit d'abord analyser l'erreur au lieu de considérer cet échec comme une preuve d'incapacité.",
     "d": [
      [
       "dw",
       "personne",
       180,
       240,
       {
        "etat": "inquiète",
        "c": "v",
        "cible": "croix"
       }
      ],
      [
       "dw",
       "coche-et-croix",
       480,
       190,
       {
        "etat": "croix",
        "c": "r",
        "nom": "croix"
       }
      ],
      [
       "dw",
       "registre-et-cahier",
       780,
       200,
       {
        "etat": "ouvert",
        "c": "c"
       }
      ],
      [
       "t",
       180,
       350,
       "Jean",
       "v",
       18
      ],
      [
       "t",
       480,
       320,
       "Erreur",
       "r",
       18
      ],
      [
       "t",
       780,
       330,
       "Calcul",
       "c",
       18
      ],
      [
       "a",
       260,
       220,
       400,
       200,
       "d"
      ],
      [
       "a",
       560,
       200,
       700,
       200,
       "d"
      ]
     ]
    },
    {
     "s": "Un échec est un résultat qui ne correspond pas à l'objectif. Tirer une leçon consiste à identifier la cause, à corriger la méthode et à refaire l'exercice avec une nouvelle compréhension.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "coche-et-croix",
       200,
       190,
       {
        "etat": "croix",
        "c": "r"
       }
      ],
      [
       "dw",
       "loupe",
       480,
       190,
       {
        "etat": "sur-un-détail",
        "c": "y"
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       760,
       200,
       {
        "etat": "remplie",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       320,
       "Analyser",
       "r",
       18
      ],
      [
       "t",
       480,
       320,
       "Cause",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Corriger",
       "g",
       18
      ],
      [
       "a",
       280,
       190,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       190,
       "y"
      ],
      [
       "w",
       "Échec",
       "Résultat qui ne correspond pas à l'objectif."
      ]
     ]
    },
    {
     "s": "Commence par comparer ton résultat avec celui attendu. Jean repère que son addition est fausse et note la première ligne où son calcul a divergé du résultat correct.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "tableau-de-valeurs",
       200,
       200,
       {
        "etat": "case-surlignée",
        "c": "c"
       }
      ],
      [
       "dw",
       "loupe",
       480,
       190,
       {
        "etat": "sur-un-détail",
        "c": "y"
       }
      ],
      [
       "dw",
       "registre-et-cahier",
       760,
       200,
       {
        "etat": "ouvert",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Comparer",
       "c",
       18
      ],
      [
       "t",
       480,
       320,
       "Identifier",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Noter",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       190,
       "y"
      ],
      [
       "a",
       550,
       190,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Corrige ensuite la cause et refais l'exercice. Jean utilise une calculatrice pour vérifier son addition, puis refait le calcul complet sans regarder la première réponse.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "calculatrice",
       200,
       200,
       {
        "etat": "calcul",
        "c": "y"
       }
      ],
      [
       "dw",
       "personne",
       480,
       240,
       {
        "etat": "porte-un-objet",
        "c": "v",
        "cible": "registre"
       }
      ],
      [
       "dw",
       "registre-et-cahier",
       760,
       200,
       {
        "etat": "ligne-ajoutée",
        "c": "c",
        "nom": "registre"
       }
      ],
      [
       "t",
       200,
       330,
       "Vérifier",
       "y",
       18
      ],
      [
       "t",
       480,
       350,
       "Refaire",
       "v",
       18
      ],
      [
       "t",
       760,
       330,
       "Corriger",
       "c",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       220,
       "y"
      ],
      [
       "a",
       550,
       220,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Piège : considérer l'erreur comme une humiliation ou une incapacité. Jean pourrait abandonner sans analyser. Il comprend que l'échec montre une cause à corriger, pas une limite définitive.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "mur-et-obstacle",
       200,
       210,
       {
        "etat": "debout",
        "c": "r"
       }
      ],
      [
       "ln",
       140,
       140,
       260,
       280,
       "r"
      ],
      [
       "dw",
       "personne",
       760,
       240,
       {
        "etat": "contente",
        "c": "g",
        "cible": "cible"
       }
      ],
      [
       "t",
       200,
       340,
       "Abandonner",
       "r",
       18
      ],
      [
       "t",
       760,
       350,
       "Apprendre",
       "g",
       18
      ],
      [
       "a",
       340,
       200,
       650,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Pour transformer un échec en leçon, note la cause et la correction. Refais la même tâche avec cette correction pour vérifier ta progression. Tu vois ainsi que l'erreur peut devenir une réussite.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "coche-et-croix",
       200,
       200,
       {
        "etat": "croix",
        "c": "r"
       }
      ],
      [
       "dw",
       "loupe",
       480,
       200,
       {
        "etat": "sur-un-détail",
        "c": "y"
       }
      ],
      [
       "dw",
       "registre-et-cahier",
       760,
       200,
       {
        "etat": "ligne-ajoutée",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Cause",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Corriger",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Refaire",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Retiens : analyser la cause, corriger puis refaire. À la fin de cette leçon, tu sais transformer un échec en une leçon utile pour progresser et persévérer dans tes apprentissages.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "arbre",
       200,
       210,
       {
        "etat": "pousse",
        "c": "g"
       }
      ],
      [
       "dw",
       "cible",
       480,
       200,
       {
        "etat": "touché",
        "c": "y"
       }
      ],
      [
       "dw",
       "personne",
       760,
       240,
       {
        "etat": "contente",
        "c": "v",
        "cible": "cible"
       }
      ],
      [
       "t",
       200,
       340,
       "Comprendre",
       "g",
       18
      ],
      [
       "t",
       480,
       330,
       "Corriger",
       "y",
       18
      ],
      [
       "t",
       760,
       350,
       "Progresser",
       "v",
       18
      ],
      [
       "a",
       280,
       210,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       220,
       "y"
      ]
     ]
    }
   ],
   "c": {
    "q": "Jean rate un calcul. Quelle réaction lui permet de tirer une leçon de son échec ?",
    "o": [
     "Abandonner sans analyser",
     "Identifier la cause puis refaire l'exercice",
     "Effacer sans regarder l'erreur"
    ],
    "a": 1,
    "f": [
     "Abandonner ne corrige pas la cause de l'erreur.",
     null,
     "Identifier la cause puis refaire permet de comprendre et progresser."
    ],
    "h": [
     "Cherche la première étape qui ne correspond pas au résultat attendu.",
     "Une nouvelle tentative après correction est utile."
    ],
    "k": "Exact : identifier la cause puis refaire transforme un échec en apprentissage."
   }
  },
  {
   "id": "TR01-L07-S06",
   "t": "Célébrer ses progrès",
   "b": [
    {
     "s": "Fatou a terminé plusieurs séances de comptabilité. Elle note ses réussites, remercie ceux qui l'ont aidée et voit ses progrès. Elle veut maintenant célébrer ce chemin parcouru.",
     "d": [
      [
       "dw",
       "personne",
       180,
       240,
       {
        "etat": "contente",
        "c": "v",
        "cible": "cible"
       }
      ],
      [
       "dw",
       "cible",
       480,
       200,
       {
        "etat": "touché",
        "c": "g"
       }
      ],
      [
       "dw",
       "groupe-de-personnes",
       780,
       220,
       {
        "etat": "réunion",
        "c": "c",
        "s": 0.8
       }
      ],
      [
       "t",
       180,
       350,
       "Fatou",
       "v",
       18
      ],
      [
       "t",
       480,
       330,
       "Progrès",
       "g",
       18
      ],
      [
       "t",
       780,
       340,
       "Soutien",
       "c",
       18
      ],
      [
       "a",
       260,
       220,
       400,
       210,
       "d"
      ],
      [
       "a",
       560,
       200,
       700,
       200,
       "d"
      ]
     ]
    },
    {
     "s": "La persévérance est la capacité à continuer malgré les difficultés. Reconnaître tes progrès renforce ta motivation et te rappelle que tes efforts produisent déjà des résultats utiles.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "arbre",
       200,
       210,
       {
        "etat": "adulte",
        "c": "g"
       }
      ],
      [
       "dw",
       "cible",
       480,
       200,
       {
        "etat": "touché",
        "c": "y"
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       760,
       200,
       {
        "etat": "remplie",
        "c": "c"
       }
      ],
      [
       "t",
       200,
       340,
       "Acquis",
       "g",
       18
      ],
      [
       "t",
       480,
       330,
       "Efforts",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Reconnaître",
       "c",
       18
      ],
      [
       "a",
       280,
       210,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ],
      [
       "w",
       "Persévérance",
       "Capacité à continuer malgré les difficultés."
      ]
     ]
    },
    {
     "s": "Fais un bilan simple de tes acquis. Fatou note les exercices réussis, les erreurs corrigées et les séances terminées pour mesurer ce qu'elle sait maintenant faire.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "tableau-de-valeurs",
       200,
       200,
       {
        "etat": "rempli",
        "c": "c"
       }
      ],
      [
       "dw",
       "graphique-à-barres",
       480,
       200,
       {
        "etat": "barres-qui-montent",
        "c": "g"
       }
      ],
      [
       "dw",
       "registre-et-cahier",
       760,
       200,
       {
        "etat": "ligne-ajoutée",
        "c": "y"
       }
      ],
      [
       "t",
       200,
       330,
       "Réussites",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Progrès",
       "g",
       18
      ],
      [
       "t",
       760,
       330,
       "Bilan",
       "y",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Partage ensuite ta satisfaction avec d'autres personnes. Fatou remercie son équipe et raconte une difficulté qu'elle a surmontée, ce qui renforce aussi leur motivation collective.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "groupe-de-personnes",
       200,
       220,
       {
        "etat": "réunion",
        "c": "c",
        "s": 0.8
       }
      ],
      [
       "dw",
       "personne",
       480,
       240,
       {
        "etat": "parle",
        "c": "v",
        "cible": "bulle"
       }
      ],
      [
       "dw",
       "bulle-de-parole",
       760,
       160,
       {
        "etat": "réponse",
        "texte": "Je progresse",
        "s": 1
       }
      ],
      [
       "t",
       200,
       340,
       "Partager",
       "c",
       18
      ],
      [
       "t",
       480,
       350,
       "Remercier",
       "v",
       18
      ],
      [
       "t",
       760,
       250,
       "Motiver",
       "y",
       18
      ],
      [
       "a",
       280,
       220,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Piège : ne voir que les erreurs et oublier les acquis. Fatou pourrait penser qu'elle n'a rien réussi. Elle note ses progrès pour garder une vision équilibrée et encourageante.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "fiche-de-révision",
       200,
       200,
       {
        "etat": "vide",
        "c": "r"
       }
      ],
      [
       "ln",
       140,
       140,
       260,
       260,
       "r"
      ],
      [
       "dw",
       "graphique-en-courbe",
       760,
       200,
       {
        "etat": "point-surligné",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Oublier",
       "r",
       18
      ],
      [
       "t",
       760,
       330,
       "Noter",
       "g",
       18
      ],
      [
       "a",
       340,
       200,
       650,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Pour célébrer tes progrès, note une difficulté que tu as surmontée. Partage cette réussite avec un ami et choisis ta prochaine étape. Tu termines le module avec une vision positive et concrète de ton autonomie.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "groupe-de-personnes",
       200,
       200,
       {
        "etat": "réunion",
        "c": "c",
        "s": 0.8
       }
      ],
      [
       "dw",
       "drapeau-d'objectif",
       480,
       200,
       {
        "etat": "planté",
        "c": "y"
       }
      ],
      [
       "dw",
       "personne",
       760,
       200,
       {
        "etat": "contente",
        "c": "v",
        "cible": "cible"
       }
      ],
      [
       "t",
       200,
       330,
       "Réussite",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Partager",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Continuer",
       "g",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       200,
       "y"
      ]
     ]
    },
    {
     "s": "Retiens : reconnais tes acquis, partage ta réussite et choisis ta prochaine étape. À la fin du module, tu sais être autonome, persévérant et conscient de tes progrès réels.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "drapeau-d'objectif",
       200,
       200,
       {
        "etat": "planté",
        "c": "g"
       }
      ],
      [
       "dw",
       "cible",
       480,
       200,
       {
        "etat": "touché",
        "c": "y"
       }
      ],
      [
       "dw",
       "personne",
       760,
       240,
       {
        "etat": "contente",
        "c": "v",
        "cible": "cible"
       }
      ],
      [
       "t",
       200,
       330,
       "Célébrer",
       "g",
       18
      ],
      [
       "t",
       480,
       330,
       "Continuer",
       "y",
       18
      ],
      [
       "t",
       760,
       350,
       "Réussir",
       "v",
       18
      ],
      [
       "a",
       280,
       200,
       410,
       200,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       220,
       "y"
      ]
     ]
    }
   ],
   "c": {
    "t": "link",
    "q": "Associe chaque action à son effet sur la persévérance.",
    "L": [
     "Noter ses acquis",
     "Partager sa réussite",
     "Choisir une prochaine étape"
    ],
    "R": [
     "Renforcer la confiance",
     "Motiver le groupe",
     "Garder la direction"
    ],
    "m": [
     0,
     1,
     2
    ],
    "h": [
     "Demande-toi ce qui rend tes efforts visibles.",
     "Une prochaine étape claire donne une direction."
    ],
    "k": "Exact : noter, partager et choisir une étape soutiennent la persévérance."
   }
  }
 ]
});
