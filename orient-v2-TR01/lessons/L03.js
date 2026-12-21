(window.LESSONS=window.LESSONS||[]).push({
 "n": 3,
 "t": "Mémoriser durablement",
 "s": [
  {
   "id": "TR01-L03-S01",
   "t": "Répéter à intervalles espacés",
   "b": [
    {
     "s": "Grace apprend une recette le lundi, puis ne la refait pas. Le samedi suivant, elle ne retrouve plus les étapes. Elle croit avoir tout oublié, alors que l'information reste utile pour son restaurant.",
     "d": [
      [
       "dw",
       "personne",
       180,
       240,
       {
        "etat": "inquiète",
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
        "etat": "vide",
        "c": "c"
       }
      ],
      [
       "dw",
       "horloge",
       780,
       190,
       {
        "etat": "heure",
        "c": "y"
       }
      ],
      [
       "t",
       180,
       350,
       "Grace",
       "v",
       18
      ],
      [
       "t",
       480,
       330,
       "Recette",
       "c",
       18
      ],
      [
       "t",
       780,
       320,
       "Samedi",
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
     "s": "Répéter à intervalles espacés signifie revoir une notion à plusieurs moments. Le rappel du lendemain, puis celui de quelques jours plus tard, renforce l'accès à l'information. Cette méthode vaut mieux qu'une relecture unique la veille.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "courbe-de-l'oubli",
       200,
       200,
       {
        "etat": "rappel-remonte",
        "c": "g",
        "nom": "courbe"
       }
      ],
      [
       "da",
       "courbe",
       "animate-1",
       {
        "vers": "rappel-remonte"
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       480,
       200,
       {
        "etat": "remplie",
        "c": "c"
       }
      ],
      [
       "dw",
       "arbre",
       760,
       210,
       {
        "etat": "pousse",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Rappel",
       "g",
       18
      ],
      [
       "t",
       480,
       330,
       "Notion",
       "c",
       18
      ],
      [
       "t",
       760,
       340,
       "Consolidation",
       "g",
       18
      ],
      [
       "w",
       "Espacement",
       "Rappeler une notion à plusieurs moments différents."
      ]
     ]
    },
    {
     "s": "Commence par lire ou refaire la notion une première fois. Note ensuite la date du prochain rappel dans ton calendrier, sans attendre la veille de l'examen. Ce repère rend la répétition régulière.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "livre-et-cahier",
       200,
       200,
       {
        "etat": "ouvert",
        "c": "c"
       }
      ],
      [
       "dw",
       "calendrier-hebdomadaire",
       480,
       200,
       {
        "etat": "rempli",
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
       330,
       "Première lecture",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Date du rappel",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Préparer",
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
     "s": "Grace refait la recette le lendemain sans regarder ses notes. Elle vérifie chaque étape, puis note les parties encore fragiles pour préparer le rappel suivant. Ce test actif montre précisément ce qu'il faut retravailler.",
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
        "etat": "porte-un-objet",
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
       190,
       {
        "etat": "coche",
        "c": "g"
       }
      ],
      [
       "t",
       180,
       350,
       "Sans notes",
       "v",
       18
      ],
      [
       "t",
       480,
       330,
       "Vérifier",
       "c",
       18
      ],
      [
       "t",
       760,
       320,
       "Noter les lacunes",
       "g",
       18
      ],
      [
       "a",
       260,
       220,
       400,
       210,
       "y"
      ],
      [
       "a",
       560,
       200,
       700,
       190,
       "y"
      ]
     ]
    },
    {
     "s": "Piège : ne réviser que la veille donne une impression de maîtrise fragile. Grace pourrait reconnaître la recette sans savoir la refaire seule dans une situation nouvelle. Elle choisit donc des rappels espacés.",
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
        "etat": "inquiète",
        "c": "r",
        "cible": "livre"
       }
      ],
      [
       "dw",
       "livre-et-cahier",
       480,
       200,
       {
        "etat": "fermé",
        "c": "r"
       }
      ],
      [
       "ln",
       420,
       140,
       540,
       260,
       "r"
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
       180,
       350,
       "La veille",
       "r",
       18
      ],
      [
       "t",
       480,
       330,
       "Reconnaître",
       "r",
       18
      ],
      [
       "t",
       760,
       330,
       "Refaire seule",
       "g",
       18
      ],
      [
       "a",
       580,
       200,
       690,
       210,
       "y"
      ]
     ]
    },
    {
     "s": "Pour créer ton propre calendrier, note une notion et trois moments de rappel. Choisis des intervalles qui te permettent de refaire sans notes. Tu construis ainsi une routine personnelle et durable.",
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
       "fiche-de-révision",
       480,
       200,
       {
        "etat": "remplie",
        "c": "y"
       }
      ],
      [
       "dw",
       "courbe-de-l'oubli",
       760,
       200,
       {
        "etat": "rappel-remonte",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Notion",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Rappels",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Réussir",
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
     "s": "Retiens : espace tes rappels et teste-toi sans notes. À la fin de cette leçon, tu sais construire une routine de mémorisation durable pour tes leçons. Chaque rappel prépare le suivant.",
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
        "c": "g",
        "nom": "arbre"
       }
      ],
      [
       "da",
       "arbre",
       "animate-1",
       {
        "vers": "pousse"
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       480,
       200,
       {
        "etat": "remplie",
        "c": "c"
       }
      ],
      [
       "dw",
       "cible",
       760,
       200,
       {
        "etat": "touché",
        "c": "y"
       }
      ],
      [
       "t",
       200,
       340,
       "Espacer",
       "g",
       18
      ],
      [
       "t",
       480,
       330,
       "Tester",
       "c",
       18
      ],
      [
       "t",
       760,
       330,
       "Durable",
       "y",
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
      ]
     ]
    }
   ],
   "c": {
    "i": [
     "Lire ou refaire la notion",
     "Noter la date du prochain rappel",
     "Refaire sans regarder",
     "Vérifier et corriger"
    ],
    "q": "Remets dans l'ordre une routine de rappel espacé.",
    "h": [
     "Commence par une première lecture ou une première exécution.",
     "La vérification et la correction viennent après le test sans notes."
    ],
    "k": "Exact : lire, planifier, refaire sans notes puis vérifier construit un rappel durable."
   }
  },
  {
   "id": "TR01-L03-S02",
   "t": "Se tester soi-même",
   "b": [
    {
     "s": "Jean veut retenir les prix de son marché. Il relit sa liste plusieurs fois, mais ne retrouve plus un prix lorsque son client pose une question. Il doit essayer de se souvenir avant de regarder.",
     "d": [
      [
       "dw",
       "personne",
       180,
       240,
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
        "c": "c"
       }
      ],
      [
       "dw",
       "bulle-de-parole",
       780,
       170,
       {
        "etat": "texte",
        "texte": "Quel prix ?",
        "s": 1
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
       330,
       "Liste de prix",
       "c",
       18
      ],
      [
       "t",
       780,
       260,
       "Question",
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
       180,
       "d"
      ]
     ]
    },
    {
     "s": "Un test actif consiste à récupérer l'information sans la regarder, puis à vérifier ta réponse. Cet effort de récupération renforce la mémoire mieux qu'une simple relecture. Tu dois donc fermer tes notes avant de répondre.",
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
        "etat": "parle",
        "c": "v",
        "cible": "bulle"
       }
      ],
      [
       "dw",
       "bulle-de-parole",
       480,
       160,
       {
        "etat": "texte",
        "texte": "Je me souviens",
        "s": 1
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       760,
       200,
       {
        "etat": "vide",
        "c": "c"
       }
      ],
      [
       "t",
       200,
       350,
       "Sans notes",
       "v",
       18
      ],
      [
       "t",
       480,
       250,
       "Répondre",
       "y",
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
       560,
       200,
       690,
       210,
       "y"
      ],
      [
       "w",
       "Test actif",
       "Récupérer une information sans la regarder, puis vérifier."
      ]
     ]
    },
    {
     "s": "Pour t'entraîner, cache d'abord la réponse dans ta fiche. Dis ensuite l'idée principale avec tes mots, ouvre la fiche et compare. Cette vérification corrige immédiatement les oublis ou les erreurs.",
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
        "c": "c"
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
       "Cacher",
       "c",
       18
      ],
      [
       "t",
       480,
       350,
       "Dire",
       "v",
       18
      ],
      [
       "t",
       760,
       320,
       "Comparer",
       "g",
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
       190,
       "y"
      ]
     ]
    },
    {
     "s": "Jean répond à son client sans consulter la liste, puis vérifie le prix exact. Il corrige la réponse si nécessaire et note la question qui lui a posé problème pour le prochain test.",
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
        "texte": "Ce prix est exact",
        "s": 1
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
       180,
       350,
       "Répondre",
       "v",
       18
      ],
      [
       "t",
       450,
       250,
       "Vérifier",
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
       540,
       200,
       690,
       210,
       "y"
      ]
     ]
    },
    {
     "s": "Piège : relire sans se tester donne une impression de maîtrise. Jean reconnaît les prix sur la liste, mais ne sait pas encore les retrouver seul. Le test sans notes révèle cette différence importante.",
     "d": [
      [
       "x"
      ],
      [
       "gb",
       "avant-et-après",
       {
        "objet": "livre-et-cahier",
        "etatAvant": "ouvert",
        "etatApres": "fermé",
        "avant": "Relire",
        "apres": "Se tester"
       }
      ],
      [
       "dw",
       "ampoule-d'idée",
       850,
       180,
       {
        "etat": "allumée",
        "c": "y"
       }
      ],
      [
       "t",
       480,
       390,
       "Récupérer",
       "g",
       20
      ]
     ]
    },
    {
     "s": "Pour t'entraîner avec un ami, demande-lui une question sans montrer ta fiche. Réponds d'abord, puis compare ta réponse avec la leçon. Cette méthode rend ton test actif et utile.",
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
        "etat": "parle",
        "c": "v",
        "cible": "bulle"
       }
      ],
      [
       "dw",
       "bulle-de-parole",
       480,
       200,
       {
        "etat": "texte",
        "texte": "Ma réponse",
        "s": 1,
        "nom": "bulle"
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
       "Question",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Répondre",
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
     "s": "Retiens : cache, réponds, puis vérifie. À la fin de cette leçon, tu sais utiliser le test actif pour mémoriser durablement. Chaque erreur devient une information pour ta prochaine révision.",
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
       "Tester",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Vérifier",
       "g",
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
    "q": "Jean veut vérifier qu'il retient les prix. Quelle méthode est la plus utile ?",
    "o": [
     "Relire la liste sans la cacher",
     "Cacher la réponse, répondre puis vérifier",
     "Demander au client de choisir"
    ],
    "a": 1,
    "f": [
     "Relire seulement ne demande pas de récupérer l'information.",
     null,
     "Cacher puis répondre oblige à retrouver l'information avant de vérifier."
    ],
    "h": [
     "Ne regarde pas la réponse pendant ta première tentative.",
     "Après ta réponse, compare avec la liste pour corriger."
    ],
    "k": "Exact : cacher, répondre puis vérifier est un test actif efficace."
   }
  },
  {
   "id": "TR01-L03-S03",
   "t": "Faire des fiches utiles",
   "b": [
    {
     "s": "Grace veut réviser le calcul d'une remise, mais sa fiche contient un long paragraphe copié. Elle ne trouve ni la question ni l'exemple et perd du temps pendant sa révision.",
     "d": [
      [
       "dw",
       "personne",
       180,
       240,
       {
        "etat": "inquiète",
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
        "c": "r"
       }
      ],
      [
       "dw",
       "loupe",
       780,
       190,
       {
        "etat": "sur-un-détail",
        "c": "y"
       }
      ],
      [
       "t",
       180,
       350,
       "Grace",
       "v",
       18
      ],
      [
       "t",
       480,
       330,
       "Paragraphe copié",
       "r",
       18
      ],
      [
       "t",
       780,
       320,
       "Difficile à relire",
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
     "s": "Une fiche utile est courte et organisée autour d'une question, d'une réponse et d'un exemple. Elle permet de se tester rapidement et de retrouver l'information essentielle sans recopier toute la leçon.",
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
        "c": "g",
        "nom": "fiche"
       }
      ],
      [
       "dw",
       "cible",
       480,
       200,
       {
        "etat": "flèche",
        "c": "y"
       }
      ],
      [
       "dw",
       "ampoule-d'idée",
       760,
       190,
       {
        "etat": "allumée",
        "c": "c"
       }
      ],
      [
       "t",
       200,
       330,
       "Question",
       "g",
       18
      ],
      [
       "t",
       480,
       330,
       "Réponse",
       "y",
       18
      ],
      [
       "t",
       760,
       320,
       "Exemple",
       "c",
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
       190,
       "y"
      ],
      [
       "w",
       "Fiche utile",
       "Fiche courte avec une question, une réponse et un exemple."
      ]
     ]
    },
    {
     "s": "Commence par écrire la question en haut de la fiche. Ajoute ensuite une réponse courte avec tes mots, puis un exemple concret qui montre comment utiliser la notion.",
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
        "etat": "vide",
        "c": "c"
       }
      ],
      [
       "dw",
       "stylo",
       480,
       200,
       {
        "etat": "écrit",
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
       330,
       "Question",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Réponse",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Exemple",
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
     "s": "Pour la remise, Grace écrit : comment calculer une remise ? Sa réponse est : appliquer le pourcentage au prix. L'exemple utilise une vente de deux mille francs et une remise de dix pour cent.",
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
       "Calculer",
       "y",
       18
      ],
      [
       "t",
       480,
       330,
       "Deux mille francs",
       "c",
       18
      ],
      [
       "t",
       760,
       330,
       "Dix pour cent",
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
     "s": "Piège : recopier un long paragraphe sans choisir l'essentiel. Grace pourrait reconnaître les mots sans savoir répondre. Une fiche courte l’oblige à formuler la question et à donner elle-même la réponse.",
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
       "Copier",
       "r",
       18
      ],
      [
       "t",
       760,
       330,
       "Sélectionner",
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
     "s": "Pour vérifier ta fiche, cache la réponse et essaie de la retrouver. Si tu ne t'en souviens pas, modifie la question pour la rendre plus claire. Une fiche bien formulée facilite ton apprentissage.",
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
       200,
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
       "Tester",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Modifier",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Clarifier",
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
     "s": "Retiens : question, réponse courte et exemple concret suffisent pour une fiche utile. Tu peux maintenant créer des fiches que tu pourras utiliser pour tes tests actifs et tes rappels espacés.",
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
       "Créer",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Tester",
       "g",
       18
      ],
      [
       "t",
       760,
       350,
       "Retenir",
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
    "t": "slot",
    "q": "Classe chaque élément selon qu'il rend une fiche utile ou difficile à utiliser.",
    "slots": [
     "Fiche utile",
     "Fiche à éviter"
    ],
    "items": [
     "Question courte",
     "Réponse courte",
     "Exemple concret",
     "Copie longue"
    ],
    "m": [
     0,
     0,
     0,
     1
    ],
    "h": [
     "Demande-toi si l'élément aide à retrouver rapidement la notion.",
     "Une copie longue ne permet pas de se tester facilement."
    ],
    "k": "Exact : question, réponse courte et exemple sont utiles ; la copie longue est à éviter."
   }
  },
  {
   "id": "TR01-L03-S04",
   "t": "Associer à des images et des exemples",
   "b": [
    {
     "s": "Aïcha veut retenir le mot remise, mais sa fiche ne contient que des mots. Elle voit un schéma et une vente réelle qui lui rappellent le calcul. Ces appuis lui facilitent la mémoire.",
     "d": [
      [
       "dw",
       "personne",
       180,
       240,
       {
        "etat": "réfléchit",
        "c": "v",
        "cible": "carte"
       }
      ],
      [
       "dw",
       "carte-mentale",
       480,
       200,
       {
        "etat": "centre",
        "c": "c",
        "nom": "carte"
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
       "Notion",
       "c",
       18
      ],
      [
       "t",
       780,
       320,
       "Sans exemple",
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
     "s": "Le double codage associe une information verbale à une image ou à un exemple concret. Ces deux points d'appui donnent à la mémoire deux façons de retrouver la notion quand tu en as besoin.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "carte-mentale",
       200,
       200,
       {
        "etat": "branches",
        "c": "c"
       }
      ],
      [
       "dw",
       "cible",
       480,
       200,
       {
        "etat": "flèche",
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
       330,
       "Image",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Notion",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Exemple",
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
       "Double codage",
       "Associer une information verbale à une image ou un exemple."
      ]
     ]
    },
    {
     "s": "Choisis une image qui représente la notion. Pour une remise, dessine un prix qui diminue ou une cible qui montre le montant réduit. L'image doit illustrer le sens du calcul, pas décorer la fiche.",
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
        "etat": "barre-surlignée",
        "c": "c"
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
       "loupe",
       760,
       190,
       {
        "etat": "sur-un-détail",
        "c": "y"
       }
      ],
      [
       "t",
       200,
       330,
       "Prix réduit",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Montant",
       "g",
       18
      ],
      [
       "t",
       760,
       320,
       "Vérifier",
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
       190,
       "y"
      ]
     ]
    },
    {
     "s": "Ajoute un exemple chiffré avec des valeurs. Une vente de deux mille francs avec une remise de dix pour cent donne deux cents francs de remise, puis mille huit cents francs à payer.",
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
       "Vente",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Remise",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Reste à payer",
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
     "s": "Piège : retenir une image sans comprendre son lien avec la notion. Aïcha pourrait se souvenir du dessin sans savoir calculer. Elle relie donc l'image, le mot et l'exemple chiffré ensemble.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "carte-mentale",
       200,
       200,
       {
        "etat": "centre",
        "c": "r"
       }
      ],
      [
       "dw",
       "point-d'interrogation",
       480,
       190,
       {
        "etat": "apparaît",
        "c": "r"
       }
      ],
      [
       "ln",
       420,
       130,
       540,
       250,
       "r"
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
       "Image seule",
       "r",
       18
      ],
      [
       "t",
       480,
       320,
       "Aucun lien",
       "r",
       18
      ],
      [
       "t",
       760,
       330,
       "Notion comprise",
       "g",
       18
      ],
      [
       "a",
       580,
       200,
       690,
       210,
       "y"
      ]
     ]
    },
    {
     "s": "Pour créer ton propre double codage, dessine une image simple et écris un exemple chiffré. Relie les deux avec le mot de la notion. Tu disposes ainsi de plusieurs chemins vers la même information.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "carte-mentale",
       200,
       200,
       {
        "etat": "branches",
        "c": "c"
       }
      ],
      [
       "dw",
       "tableau-de-valeurs",
       480,
       200,
       {
        "etat": "rempli",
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
       330,
       "Image",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Exemple",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Relier",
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
     "s": "Retiens : associe la notion, une image utile et un exemple concret. À la fin de cette leçon, tu sais choisir des appuis qui facilitent la récupération de l'information en mémoire.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "carte-mentale",
       200,
       200,
       {
        "etat": "branches",
        "c": "c"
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
       "Associer",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Retrouver",
       "g",
       18
      ],
      [
       "t",
       760,
       350,
       "Mémoriser",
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
    "q": "Associe chaque notion à l'appui qui la rend mémorisable.",
    "L": [
     "Remise",
     "Oubli",
     "Recette"
    ],
    "R": [
     "Exemple chiffré",
     "Courbe dessinée",
     "Test sans notes"
    ],
    "m": [
     0,
     1,
     2
    ],
    "h": [
     "Cherche un dessin ou un calcul pour chaque notion.",
     "La recette se retient en la refaisant sans notes."
    ],
    "k": "Exact : un exemple chiffré, un dessin et un test actif donnent des appuis différents."
   }
  },
  {
   "id": "TR01-L03-S05",
   "t": "Expliquer avec ses mots",
   "b": [
    {
     "s": "Aïcha veut expliquer une remise à son frère, mais elle récite seulement la définition apprise. Sans exemple, son explication reste abstraite et ne montre pas qu'elle a réellement compris.",
     "d": [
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
       480,
       160,
       {
        "etat": "texte",
        "texte": "Une définition",
        "s": 1
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       780,
       200,
       {
        "etat": "remplie",
        "c": "c"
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
       250,
       "Réciter",
       "y",
       18
      ],
      [
       "t",
       780,
       330,
       "Sans exemple",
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
     "s": "Une reformulation consiste à expliquer la notion avec tes propres mots et un exemple. Cet effort t'oblige à organiser ta pensée et à repérer ce que tu ne sais pas encore expliquer clairement.",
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
        "etat": "parle",
        "c": "v",
        "cible": "bulle"
       }
      ],
      [
       "dw",
       "bulle-de-parole",
       480,
       160,
       {
        "etat": "réponse",
        "texte": "Je l'explique",
        "s": 1
       }
      ],
      [
       "dw",
       "cible",
       760,
       200,
       {
        "etat": "flèche",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       350,
       "Avec mes mots",
       "v",
       18
      ],
      [
       "t",
       480,
       250,
       "Comprendre",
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
       560,
       200,
       690,
       210,
       "y"
      ],
      [
       "w",
       "Reformulation",
       "Expliquer une notion avec ses propres mots et un exemple."
      ]
     ]
    },
    {
     "s": "Commence par dire l'idée principale simplement. Donne ensuite un exemple concret, puis compare ton explication avec la leçon pour corriger les parties manquantes ou imprécises.",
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
       "Idée principale",
       "c",
       18
      ],
      [
       "t",
       480,
       320,
       "Exemple",
       "y",
       18
      ],
      [
       "t",
       760,
       320,
       "Comparer",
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
       190,
       "y"
      ]
     ]
    },
    {
     "s": "Pour expliquer la remise, Aïcha dit : cela diminue le prix. Elle ajoute l'exemple de deux mille francs avec une remise de dix pour cent, puis calcule le montant restant avec sa calculatrice.",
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
        "texte": "Le prix diminue",
        "s": 1
       }
      ],
      [
       "dw",
       "calculatrice",
       760,
       200,
       {
        "etat": "calcul",
        "c": "y"
       }
      ],
      [
       "t",
       180,
       350,
       "Expliquer",
       "v",
       18
      ],
      [
       "t",
       450,
       250,
       "Donner un exemple",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Calculer",
       "c",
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
     "s": "Piège : réciter une phrase apprise sans comprendre. Si Aïcha change les nombres ou le contexte, elle ne sait plus quoi faire. L'explication avec ses mots et un exemple révèle cette difficulté.",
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
        "etat": "inquiète",
        "c": "r",
        "cible": "question"
       }
      ],
      [
       "dw",
       "point-d'interrogation",
       480,
       190,
       {
        "etat": "apparaît",
        "c": "r",
        "nom": "question"
       }
      ],
      [
       "ln",
       420,
       130,
       540,
       250,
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
       350,
       "Réciter",
       "r",
       18
      ],
      [
       "t",
       760,
       350,
       "Expliquer",
       "g",
       18
      ],
      [
       "a",
       580,
       200,
       690,
       220,
       "y"
      ]
     ]
    },
    {
     "s": "Pour vérifier ta reformulation, demande à un ami de la comparer avec la leçon. Corrige les parties manquantes et donne un nouvel exemple. Ton explication devient ainsi plus précise et plus utile.",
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
        "etat": "parle",
        "c": "v",
        "cible": "bulle"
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
        "nom": "bulle"
       }
      ],
      [
       "dw",
       "loupe",
       760,
       200,
       {
        "etat": "sur-un-détail",
        "c": "y"
       }
      ],
      [
       "t",
       200,
       330,
       "Expliquer",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Comparer",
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
     "s": "Retiens : explique simplement, donne un exemple et vérifie avec la leçon. À la fin de cette leçon, tu sais utiliser la reformulation pour vérifier ta compréhension et renforcer ta mémoire.",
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
       350,
       "Expliquer",
       "v",
       18
      ],
      [
       "t",
       480,
       330,
       "Vérifier",
       "g",
       18
      ],
      [
       "t",
       760,
       320,
       "Mémoriser",
       "y",
       18
      ],
      [
       "a",
       280,
       220,
       410,
       210,
       "y"
      ],
      [
       "a",
       550,
       200,
       690,
       190,
       "y"
      ]
     ]
    }
   ],
   "c": {
    "q": "Quelle explication montre le mieux que Aïcha a compris la remise ?",
    "o": [
     "Elle récite la définition sans exemple",
     "Elle explique avec ses mots et un calcul concret",
     "Elle copie la phrase de la leçon"
    ],
    "a": 1,
    "f": [
     "Réciter sans exemple ne prouve pas la compréhension.",
     null,
     "Ses propres mots et un exemple concret montrent qu'elle comprend."
    ],
    "h": [
     "Demande-toi si elle peut expliquer sans lire sa leçon.",
     "Un exemple chiffré avec ses propres mots est plus probant."
    ],
    "k": "Exact : expliquer avec ses mots et un exemple concret vérifie la compréhension."
   }
  },
  {
   "id": "TR01-L03-S06",
   "t": "Relier le nouveau à ce que l'on sait",
   "b": [
    {
     "s": "Jean apprend le calcul d'une remise, mais il le traite comme une notion isolée. Il connaît déjà les pourcentages et les totaux ; il doit relier ces acquis au nouveau calcul.",
     "d": [
      [
       "dw",
       "personne",
       180,
       240,
       {
        "etat": "réfléchit",
        "c": "v",
        "cible": "reseau"
       }
      ],
      [
       "dw",
       "réseau-de-relations",
       480,
       200,
       {
        "etat": "liens",
        "c": "c",
        "nom": "reseau"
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
       "Jean",
       "v",
       18
      ],
      [
       "t",
       480,
       330,
       "Notion nouvelle",
       "c",
       18
      ],
      [
       "t",
       780,
       320,
       "Acquis connus",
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
     "s": "Un lien mémoire est une connexion entre une nouvelle information et ce que tu sais déjà. Cette connexion facilite l'encodage et la récupération parce que tu disposes de plusieurs chemins pour retrouver la notion.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "réseau-de-relations",
       200,
       200,
       {
        "etat": "liens",
        "c": "c"
       }
      ],
      [
       "dw",
       "cerveau",
       480,
       190,
       {
        "etat": "en-activité",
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
       330,
       "Nouveau",
       "c",
       18
      ],
      [
       "t",
       480,
       320,
       "Acquis",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Lien",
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
      ],
      [
       "w",
       "Lien mémoire",
       "Connexion entre le nouveau et ce que tu sais déjà."
      ]
     ]
    },
    {
     "s": "Identifie d'abord ce que tu maîtrises déjà. Jean sait calculer un pourcentage et additionner un total. Ces acquis deviennent les points de départ pour comprendre la remise sans tout réapprendre.",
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
       "loupe",
       760,
       190,
       {
        "etat": "sur-un-détail",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Pourcentage",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Total",
       "y",
       18
      ],
      [
       "t",
       760,
       320,
       "Acquis",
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
       190,
       "y"
      ]
     ]
    },
    {
     "s": "Relie ensuite le nouveau concept à ces acquis. La remise est un pourcentage appliqué au prix ; le montant restant est le prix initial moins cette remise. Jean dessine cette relation dans sa fiche.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "engrenage-de-processus",
       200,
       200,
       {
        "etat": "rotation",
        "c": "y"
       }
      ],
      [
       "dw",
       "fiche-de-révision",
       480,
       200,
       {
        "etat": "remplie",
        "c": "c"
       }
      ],
      [
       "dw",
       "cible",
       760,
       200,
       {
        "etat": "flèche",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Appliquer",
       "y",
       18
      ],
      [
       "t",
       480,
       330,
       "Relier",
       "c",
       18
      ],
      [
       "t",
       760,
       330,
       "Comprendre",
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
     "s": "Vérifie avec un exemple. Pour une vente de deux mille francs avec une remise de dix pour cent, Jean calcule deux cents francs de remise, puis mille huit cents francs à payer.",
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
       "Prix initial",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Remise",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Montant restant",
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
     "s": "Piège : apprendre chaque notion isolément sans exemple de connexion. Jean risque de mélanger les méthodes. En reliant la remise à ses acquis, il comprend mieux et retrouve plus facilement le calcul.",
     "d": [
      [
       "x"
      ],
      [
       "gb",
       "comparaison-à-deux-colonnes",
       {
        "a": {
         "titre": "Isolé",
         "points": [
          "Notion sans lien"
         ]
        },
        "b": {
         "titre": "Relié",
         "points": [
          "Lien avec les acquis"
         ]
        },
        "synthese": "Meilleure récupération"
       }
      ]
     ]
    },
    {
     "s": "Pour renforcer un lien mémoire, utilise deux exemples différents de la même notion. Note ce qu'ils ont en commun et ce qui les distingue. Tu construis ainsi une compréhension plus flexible et durable.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "carte-mentale",
       200,
       200,
       {
        "etat": "branches",
        "c": "c"
       }
      ],
      [
       "dw",
       "tableau-de-valeurs",
       480,
       200,
       {
        "etat": "rempli",
        "c": "y"
       }
      ],
      [
       "dw",
       "réseau-de-relations",
       760,
       200,
       {
        "etat": "liens",
        "c": "g"
       }
      ],
      [
       "t",
       200,
       330,
       "Exemple",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Comparer",
       "y",
       18
      ],
      [
       "t",
       760,
       330,
       "Lier",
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
     "s": "Retiens : relie le nouveau à tes acquis et vérifie avec un exemple. À la fin de cette leçon, tu sais construire des liens mémoire qui facilitent la récupération de l'information.",
     "d": [
      [
       "x"
      ],
      [
       "dw",
       "réseau-de-relations",
       200,
       200,
       {
        "etat": "liens",
        "c": "c"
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
       "Relier",
       "c",
       18
      ],
      [
       "t",
       480,
       330,
       "Retrouver",
       "g",
       18
      ],
      [
       "t",
       760,
       350,
       "Mémoriser",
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
     "Noter la notion nouvelle",
     "Relier à une connaissance connue",
     "Donner un exemple concret",
     "Vérifier l'explication"
    ],
    "q": "Remets dans l'ordre la construction d'un lien mémoire.",
    "h": [
     "Commence par identifier ce que tu sais déjà.",
     "Termine par un exemple qui vérifie la connexion."
    ],
    "k": "Exact : noter, relier, illustrer puis vérifier construit un lien mémoire durable."
   }
  }
 ]
});
