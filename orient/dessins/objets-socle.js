/* ORIENT · objets dessinés à la main (socle + demandes explicites du produit). Les autres : objets-provisoires.js (à remplacer un par un). */
(function(root){"use strict";var DW=root.DW;
function ecr(k,e,x,y,w,h){ /* contenu d'écran commun */
 if(e==="éteint"||e==="fermé")return;
 k.part("ecran",function(){
  if(e==="allumé")k.rect(x+4,y+4,w-8,h-8,"c",true);
  if(e==="chargement"){k.rect(x+w*.2,y+h*.55,w*.6,8,"w");k.rect(x+w*.2,y+h*.55,w*.3,8,"c","solid");k.text(x+w/2,y+h*.32,"Démarrage…","w",13)}
  if(e==="page-ouverte"){k.rect(x+6,y+6,w-12,10,"c","solid");k.line(x+8,y+26,x+w*.7,y+26,"d");k.line(x+8,y+36,x+w*.55,y+36,"d");k.rect(x+8,y+46,w*.4,h-58,"g",true);k.rect(x+w*.52,y+46,w*.4-4,h-58,"y",true)}
  if(e==="erreur"||e==="planté"){k.rect(x+4,y+4,w-8,h-8,"r",true);k.text(x+w/2,y+h/2,"!","r",34)}})}
var ECR=["éteint","allumé","chargement","page-ouverte"];
DW.def("écran",{cat:"Informatique et numérique",titre:"Écran",aliases:["moniteur","affichage","display","screen"],archetype:"écran",mots:["écran","moniteur","affiche","affichage","fenêtre"],
 quand:"Quand on parle de ce qui s'affiche : une page, un message, un résultat.","jamais-quand":"Jamais pour un ordinateur entier (utiliser ordinateur-de-bureau).",
 box:[-70,-50,70,62],etats:ECR.concat("erreur"),defaut:"éteint",zones:{ecran:[-62,-42,124,79],marque:[52,-40]},
 draw:function(k,e){k.part("cadre",function(){k.rect(-70,-50,140,95,k.c,true);k.rect(-62,-42,124,79,"w");k.line(0,45,0,62,k.c);k.line(-30,62,30,62,k.c)});ecr(k,e,-62,-42,124,79)}});
DW.def("ordinateur-de-bureau",{cat:"Informatique et numérique",titre:"Ordinateur de bureau",aliases:["pc","ordinateur","poste de travail","desktop","machine"],archetype:"écran",
 mots:["ordinateur","pc","poste","machine","bureau","session"],quand:"Quand la narration évoque l'ordinateur comme un tout : l'allumer, ouvrir une page, constater une panne.",
 "jamais-quand":"Jamais pour un smartphone ni pour un composant seul (processeur, écran).",box:[-70,-50,70,62],etats:["éteint","allumé","chargement","page-ouverte","planté"],defaut:"éteint",
 zones:{ecran:[-62,-42,124,79],marque:[52,-40]},
 draw:function(k,e){k.part("cadre",function(){k.rect(-60,-45,120,80,k.c,true);k.rect(-52,-37,104,64,"w");k.line(0,35,0,52,k.c);k.line(-32,52,32,52,k.c)});ecr(k,e,-52,-37,104,64);if(e==="planté")k.part("alerte",function(){k.text(0,-5,"✕","r",30)})}});
DW.def("ordinateur-portable",{cat:"Informatique et numérique",titre:"Ordinateur portable",aliases:["laptop","notebook","pc portable"],archetype:"écran",
 mots:["portable","laptop","ordinateur portable","notebook"],quand:"Quand l'ordinateur est mobile : on l'ouvre, on le ferme, on travaille en déplacement.",
 "jamais-quand":"Jamais pour un poste fixe (ordinateur-de-bureau).",box:[-70,-52,70,34],etats:["fermé","éteint","allumé","chargement","page-ouverte"],defaut:"fermé",zones:{ecran:[-52,-48,104,66],marque:[52,-46]},
 draw:function(k,e){if(e==="fermé"){k.rect(-66,6,132,10,k.c,true);k.rect(-60,-4,120,10,"w");return}
  k.part("cadre",function(){k.rect(-56,-50,112,72,k.c,true);k.rect(-48,-43,96,57,"w");k.poly([[-70,24],[70,24],[62,34],[-62,34]],k.c,true)});ecr(k,e,-48,-43,96,57)}});
DW.def("soleil",{cat:"Électricité, énergie et télécommunications",titre:"Soleil",aliases:["astre","lumière du jour","sun","jour"],archetype:"astre-météo",mots:["soleil","ensoleillement","rayonnement","lumière du jour","midi"],
 quand:"Quand le soleil est source d'énergie, de chaleur ou repère du temps : lever, midi, coucher.","jamais-quand":"Jamais pour une lampe ni pour une ampoule.",
 box:[-50,-50,50,50],etats:["lever","midi","coucher"],defaut:"midi",zones:{marque:[0,0]},
 draw:function(k,e){var y={"lever":18,"midi":0,"coucher":18}[e],c=e==="midi"?"y":"r";k.part("disque",function(){k.circ(0,y,34,c,true)});
  k.part("rayons",function(){for(var i=0;i<8;i++){var a=i*Math.PI/4+(e==="coucher"?.2:0);if(e!=="midi"&&Math.sin(a)>.3)continue;k.line(Math.cos(a)*26,y+Math.sin(a)*26,Math.cos(a)*40,y+Math.sin(a)*40,c)}});if(e!=="midi")k.line(-50,34,50,34,"d")}});
DW.def("réservoir",{cat:"Industrie, mécanique et maintenance",titre:"Réservoir",aliases:["cuve","citerne","tank","bac"],archetype:"conteneur",mots:["réservoir","cuve","citerne","stock de liquide","niveau"],
 quand:"Quand un liquide est stocké et que son niveau compte : eau, carburant, huile.","jamais-quand":"Jamais pour un petit récipient (seau, bidon).",
 box:[-40,-50,40,50],etats:["vide","plein","niveau-bas","fuite"],defaut:"vide",zones:{niveau:[-34,-42,68,84],source:[0,-50],cible:[0,50]},
 draw:function(k,e){k.part("cuve",function(){k.rect(-36,-44,72,90,k.c)});var h={"vide":0,"plein":80,"niveau-bas":28,"fuite":50}[e];
  if(h)k.part("liquide",function(){k.rect(-33,42-h,66,h,"c","solid")});if(e==="niveau-bas")k.line(-36,-10,36,-10,"y");
  if(e==="fuite")k.part("fuite",function(){k.curve([[36,30],[44,36],[46,50]],"c");k.circ(46,56,6,"c",true)});k.line(-22,-48,-22,-58,k.c)}});
DW.def("bâtiment",{cat:"Bâtiment, travaux publics, urbanisme",titre:"Bâtiment",aliases:["immeuble","maison","construction","ouvrage","chantier de construction"],archetype:"structure",mots:["bâtiment","immeuble","maison","construction","fondations","murs","toit"],
 quand:"Quand on suit les étapes d'une construction : terrain, fondations, murs, toit, finition.","jamais-quand":"Jamais pour un simple mur (mur-peint) ni une route.",
 box:[-70,-64,70,40],etats:["terrain-vide","fondations","murs","toit","fini"],defaut:"terrain-vide",zones:{ecran:[-40,-20,80,50],marque:[0,0]},
 draw:function(k,e){var i=["terrain-vide","fondations","murs","toit","fini"].indexOf(e);k.line(-70,40,70,40,"d");
  if(i===0)k.part("terrain",function(){k.line(-50,40,-30,34,"d");k.text(0,0,"terrain","d",16)});
  if(i>=1)k.part("fondations",function(){k.rect(-50,34,100,8,"d",true)});
  if(i>=2)k.part("murs",function(){k.rect(-45,-20,90,54,k.c,true)});
  if(i>=3)k.part("toit",function(){k.poly([[-55,-20],[0,-60],[55,-20]],"r",true)});
  if(i>=4)k.part("finitions",function(){k.rect(-32,-8,18,18,"y",true);k.rect(14,-8,18,18,"y",true);k.rect(-9,14,18,20,"w")})}});
DW.def("panneau-solaire",{cat:"Électricité, énergie et télécommunications",titre:"Panneau solaire",aliases:["photovoltaïque","module solaire","solar panel"],archetype:"astre-météo",mots:["panneau solaire","photovoltaïque","énergie solaire","module solaire"],
 quand:"Quand on explique la production d'électricité par la lumière : jour, nuit, ombre, inclinaison.","jamais-quand":"Jamais pour un chauffe-eau solaire.",
 box:[-56,-44,56,56],etats:["nuit","jour","ombré","incliné"],defaut:"nuit",zones:{marque:[40,-36]},
 draw:function(k,e){var t=e==="incliné"?-.18:0;var q=function(x,y){return[x,y+x*t*.5]};
  k.part("panneau",function(){k.poly([q(-48,-14),q(48,-14),q(56,26),q(-56,26)].map(function(p){return[p[0],p[1]]}),e==="nuit"?"d":"c",e!=="nuit")});
  for(var i=-1;i<=1;i++)k.line(i*30,-14+i*t*15,i*34,26,"w");k.line(-52,6,52,6,"w");k.line(0,26,0,50,"d");k.line(-24,50,24,50,"d");
  if(e==="nuit"){k.circ(36,-40,14,"d");k.text(-34,-38,"✦","y",14)}else k.circ(36,-40,16,"y",true);
  if(e==="ombré")k.part("ombre",function(){k.poly([[-50,-14],[0,-14],[-14,26],[-56,26]],"d","solid")})}});
DW.def("processeur",{cat:"Informatique et numérique",titre:"Processeur",aliases:["cpu","puce","microprocesseur","chip"],archetype:"machine",mots:["processeur","cpu","puce","microprocesseur","calcul"],
 quand:"Quand on parle du composant qui calcule dans l'ordinateur.","jamais-quand":"Jamais pour l'ordinateur entier.",box:[-40,-58,40,40],etats:["marche","calcul","surchauffe"],defaut:"marche",zones:{marque:[30,-30]},
 draw:function(k,e){var c=e==="surchauffe"?"r":k.c;k.part("puce",function(){k.rect(-26,-26,52,52,c,true);k.rect(-12,-12,24,24,"w")});
  k.part("broches",function(){for(var i=-2;i<=2;i++){k.line(i*10,-26,i*10,-36,"d");k.line(i*10,26,i*10,36,"d");k.line(-26,i*10,-36,i*10,"d");k.line(26,i*10,36,i*10,"d")}});
  if(e==="calcul")k.text(0,0,"1010","y",12);if(e==="surchauffe"){k.text(0,0,"!","r",20);k.curve([[-10,-40],[-14,-48],[-8,-54]],"r")}}});
DW.def("eniac",{cat:"Informatique et numérique",titre:"ENIAC",aliases:["premier ordinateur","ordinateur à lampes"],archetype:"machine",mots:["eniac","premier ordinateur","lampes","calculateur électronique"],
 quand:"Quand on raconte les débuts de l'informatique : la machine à lampes de 1945.","jamais-quand":"Jamais pour un ordinateur moderne.",box:[-80,-50,80,50],etats:["arrêt","en-calcul-lampes-allumées","panne-d'une-lampe"],defaut:"arrêt",zones:{marque:[70,-42]},
 draw:function(k,e){k.part("armoires",function(){for(var i=0;i<3;i++)k.rect(-76+i*52,-44,48,90,k.c,true)});
  k.part("lampes",function(){for(var i=0;i<3;i++)for(var j=0;j<4;j++){var on=e==="en-calcul-lampes-allumées",bad=e==="panne-d'une-lampe"&&i===1&&j===2;k.circ(-52+i*52,-30+j*18,9,bad?"r":(on?"y":"d"),on||bad)}})}});
DW.def("cerveau",{cat:"Personnes, corps et santé",titre:"Cerveau",aliases:["encéphale","brain"],archetype:"vivant",mots:["cerveau","mémoire","pensée","réflexion","concentration"],
 quand:"Quand on parle de penser, apprendre, mémoriser, se concentrer.","jamais-quand":"Jamais pour une idée soudaine (ampoule-d'idée).",box:[-48,-38,48,38],etats:["au-repos","en-activité","zone-surlignée"],defaut:"au-repos",zones:{marque:[0,-38],source:[-20,0],cible:[20,0]},
 draw:function(k,e){k.part("lobes",function(){k.path([["M",-40,6],["C",-52,-20,-24,-40,0,-30],["C",24,-40,52,-20,40,6],["C",46,28,20,34,0,28],["C",-20,34,-46,28,-40,6],["Z"]],e==="en-activité"?"y":"v",true)});
  k.curve([[-26,-6],[-12,-14],[0,-4],[12,-14],[28,-6]],"w");k.curve([[-22,12],[-8,6],[6,16],[24,10]],"w");
  if(e==="zone-surlignée")k.part("zone",function(){k.circ(18,-8,22,"r","solid")});if(e==="en-activité")for(var i=0;i<3;i++)k.line(-10+i*10,-40,-10+i*10,-48,"y")}});
DW.def("neurone",{cat:"Personnes, corps et santé",titre:"Neurone",aliases:["cellule nerveuse","neuron"],archetype:"cellule",mots:["neurone","cellule nerveuse","influx nerveux","synapse"],
 quand:"Quand on explique comment un signal nerveux circule d'une cellule à l'autre.","jamais-quand":"Jamais pour une cellule quelconque.",box:[-70,-30,70,30],etats:["repos","signal"],defaut:"repos",zones:{source:[-60,0],cible:[64,0],marque:[0,-26]},
 draw:function(k,e){var c=e==="signal"?"y":k.c;k.part("corps",function(){k.circ(-44,0,30,c,true);k.circ(-44,0,10,"w")});k.line(-30,-4,-10,-12,c);k.line(-30,4,-12,14,c);
  k.part("axone",function(){k.line(-14,0,60,0,c);for(var i=0;i<4;i++)k.circ(-2+i*18,0,6,"d")});k.line(60,0,70,-10,c);k.line(60,0,70,10,c);
  if(e==="signal")k.circ(20,0,8,"y","solid")}});
DW.def("corps-humain",{cat:"Personnes, corps et santé",titre:"Corps humain",aliases:["silhouette","anatomie","body"],archetype:"vivant",mots:["corps humain","corps","organes","anatomie","silhouette"],
 quand:"Quand on situe une partie ou un organe du corps, un geste ou une posture.","jamais-quand":"Jamais pour un patient en situation de soin (patient-allongé).",box:[-34,-70,34,70],etats:["repos","mouvement","zone-surlignée","vue-des-organes"],defaut:"repos",zones:{marque:[34,-60]},
 draw:function(k,e){k.part("tete",function(){k.circ(0,-56,24,"w")});k.part("tronc",function(){k.poly([[-18,-40],[18,-40],[14,10],[-14,10]],k.c,true)});
  var m=e==="mouvement";k.line(-18,-36,m?-40:-30,m?-50:0,"w");k.line(18,-36,m?40:30,m?-50:0,"w");k.line(-6,10,m?-24:-10,64,"w");k.line(6,10,m?22:10,64,"w");
  if(e==="zone-surlignée")k.part("zone",function(){k.circ(0,-14,22,"r","solid")});
  if(e==="vue-des-organes")k.part("organes",function(){k.circ(-6,-24,10,"r",true);k.circ(8,-26,10,"r",true);k.ell(0,-4,16,12,"y",true)})}});
function peint(k,e,y0){}
DW.def("mur-peint",{cat:"Bâtiment, travaux publics, urbanisme",titre:"Mur peint",aliases:["mur","paroi","peinture murale"],archetype:"structure",mots:["mur","peinture","enduit","paroi","finition"],
 quand:"Quand on suit la préparation et la finition d'un mur : brut, enduit, peint, défaut.","jamais-quand":"Jamais pour un bâtiment entier.",box:[-60,-45,60,45],etats:["brut","enduit","peint","défaut"],defaut:"brut",zones:{marque:[0,0]},
 draw:function(k,e){var c={"brut":"d","enduit":"w","peint":"c","défaut":"c"}[e];k.part("mur",function(){k.rect(-56,-40,112,80,c,e!=="enduit"||true)});
  if(e==="brut")for(var i=0;i<3;i++)k.line(-56,-20+i*20,56,-20+i*20,"d");if(e==="enduit")k.rect(-50,-34,100,68,"w","solid");
  if(e==="défaut")k.part("défaut",function(){k.lines([[0,-30],[8,-10],[-4,4],[6,30]],"r");k.circ(-30,10,14,"r",true)})}});
DW.def("pot-de-peinture",{cat:"Bâtiment, travaux publics, urbanisme",titre:"Pot de peinture",aliases:["bidon de peinture","seau de peinture"],archetype:"conteneur",mots:["pot de peinture","peinture","seau","pot"],
 quand:"Quand on prépare, ouvre ou termine un pot de peinture.","jamais-quand":"Jamais pour un réservoir industriel.",box:[-34,-36,34,34],etats:["fermé","ouvert","vide"],defaut:"fermé",zones:{niveau:[-26,-18,52,44]},
 draw:function(k,e){k.part("pot",function(){k.poly([[-28,-20],[28,-20],[24,30],[-24,30]],k.c,true)});
  if(e==="fermé")k.rect(-30,-28,60,10,"d",true);else{k.ell(0,-22,56,12,"w");if(e==="ouvert")k.ell(0,-22,44,8,"c","solid");k.line(28,-22,34,-34,"d")}
  if(e==="vide")k.text(0,6,"vide","d",13)}});
DW.def("document-papier",{cat:"Administration, droit, économie, éducation, social",titre:"Document papier",aliases:["feuille","papier","formulaire","fiche","page"],archetype:"document",mots:["document","feuille","papier","formulaire","fiche","écrit"],
 quand:"Quand un écrit sur papier est rempli, signé, tamponné ou abîmé.","jamais-quand":"Jamais pour un fichier numérique (utiliser fichier ou document-pdf).",box:[-34,-46,34,46],etats:["vierge","écrit","signé","tamponné","déchiré"],defaut:"vierge",zones:{ecran:[-26,-34,52,50],marque:[16,28]},
 draw:function(k,e){k.part("feuille",function(){k.poly([[-30,-44],[10,-44],[30,-24],[30,44],[-30,44]],k.c,true);k.lines([[10,-44],[10,-24],[30,-24]],k.c)});
  if(e!=="vierge")k.part("lignes",function(){for(var i=0;i<4;i++)k.line(-22,-14+i*10,e==="déchiré"?0:20-(i%2)*8,-14+i*10,"d")});
  if(e==="signé")k.curve([[-20,32],[-12,24],[-6,34],[4,26],[14,32]],"c");
  if(e==="tamponné")k.part("tampon",function(){k.circ(14,28,22,"g");k.text(14,28,"OK","g",11)});
  if(e==="déchiré")k.part("déchirure",function(){k.lines([[-30,10],[-14,2],[-4,14],[10,4],[30,14]],"r")})}});
DW.def("bulle-de-parole",{cat:"Compléments",titre:"Bulle de parole",aliases:["bulle","phylactère","dialogue","speech bubble"],archetype:"symbole",mots:["bulle","dit","répond","demande","parole","message"],
 quand:"Quand quelqu'un parle ou répond ; la bulle porte la phrase courte.","jamais-quand":"Jamais pour une pensée (utiliser réfléchit sur la personne).",box:[-60,-32,60,40],etats:["vide","texte","réponse"],defaut:"vide",zones:{marque:[0,0],cible:[-40,38]},
 draw:function(k,e,o){k.part("bulle",function(){k.rect(-56,-28,112,52,e==="réponse"?"g":"w",true);k.poly([[-30,24],[-40,40],[-16,24]],e==="réponse"?"g":"w")});
  if(e==="texte")k.text(0,-2,o.texte||"…","w",18);if(e==="réponse")k.text(0,-2,o.texte||"Oui","g",20)}});
DW.def("ampoule-d'idée",{cat:"Compléments",titre:"Ampoule d'idée",aliases:["idée","ampoule","lightbulb","eureka"],archetype:"symbole",mots:["idée","trouver","comprendre","astuce","eureka"],
 quand:"Quand une idée ou une compréhension surgit ; moment de clarté.","jamais-quand":"Jamais pour un éclairage réel ni une panne électrique.",box:[-28,-44,28,44],etats:["éteinte","allumée"],defaut:"éteinte",zones:{marque:[0,-10]},
 draw:function(k,e){var on=e==="allumée";k.part("verre",function(){k.circ(0,-14,40,on?"y":"d",on)});k.rect(-12,10,24,16,"d");k.line(-8,32,8,32,"d");
  if(on)for(var i=0;i<5;i++){var a=-2.6+i*.55;k.line(Math.cos(a)*28,-14+Math.sin(a)*28,Math.cos(a)*38,-14+Math.sin(a)*38,"y")}}});
DW.def("flèche",{cat:"Compléments",titre:"Flèche",aliases:["arrow","direction","sens"],archetype:"symbole",mots:["flèche","vers","donne","mène","direction","sens"],
 quand:"Quand une relation ou une direction relie deux éléments : cause, sens, passage.","jamais-quand":"Jamais comme simple décoration.",box:[-50,-14,50,14],etats:["apparaît","pulse"],defaut:"apparaît",zones:{marque:[0,0],trace:[[-46,0],[46,0]]},
 draw:function(k,e,o){var c=e==="pulse"?"y":k.c;k.arrow(-46,0,46,0,c)}});
DW.def("coche-et-croix",{cat:"Compléments",titre:"Coche et croix",aliases:["validé","refusé","vrai faux","check"],archetype:"symbole",mots:["correct","faux","bon","mauvais","valide","erreur","oui","non"],
 quand:"Quand on valide (coche verte) ou rejette (croix rouge) une action, un résultat, une réponse.","jamais-quand":"Jamais sans l'élément qu'elles jugent à côté.",box:[-26,-26,26,26],etats:["coche","croix"],defaut:"coche",zones:{marque:[0,0]},
 draw:function(k,e){if(e==="coche")k.lines([[-20,0],[-6,16],[22,-18]],"g");else{k.line(-18,-18,18,18,"r");k.line(18,-18,-18,18,"r")}}});
DW.def("loupe",{cat:"Compléments",titre:"Loupe",aliases:["zoom","agrandir","magnifier"],archetype:"outil",mots:["loupe","détail","regarder de près","zoom","examiner"],
 quand:"Quand on regarde un détail de près : on zoome sur une partie d'un objet.","jamais-quand":"Jamais comme décor ; toujours posée sur le détail visé.",box:[-30,-30,36,36],etats:["loin","sur-un-détail"],defaut:"loin",zones:{pivot:[-8,-8],marque:[-8,-8]},
 draw:function(k,e){k.circ(-8,-8,40,e==="loin"?k.c:"y",e!=="loin");k.line(12,12,34,34,"w");if(e==="loin")k.arc(-8,-8,24,24,3.4,4.6,"w")}});
})(typeof window!=="undefined"?window:globalThis);
