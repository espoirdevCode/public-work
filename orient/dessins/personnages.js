/* ORIENT · personne : poses (états) · la personne doit toujours avoir une cible (objet, interlocuteur ou bulle) : contrôlé par le validateur. */
(function(root){"use strict";var DW=root.DW;
var POSES={
 "debout":{aL:[-27,2],aR:[27,2],lL:[-9,44],lR:[9,44]},
 "assise":{aL:[-27,2],aR:[27,2],lL:[-24,10,-24,40],lR:[24,10,24,40],seat:1},
 "lève-la-main":{aL:[-27,2],aR:[24,-52],lL:[-9,44],lR:[9,44]},
 "marche":{aL:[-22,6],aR:[22,-4],lL:[-20,44],lR:[16,44]},
 "pointe":{aL:[-27,2],aR:[56,-18],lL:[-9,44],lR:[9,44]},
 "porte-un-objet":{aL:[22,-4],aR:[26,0],lL:[-9,44],lR:[9,44],obj:1},
 "parle":{aL:[-27,2],aR:[34,-26],lL:[-9,44],lR:[9,44]},
 "réfléchit":{aL:[-27,2],aR:[5,-30],lL:[-9,44],lR:[9,44],q:1},
 "inquiète":{aL:[-18,-34],aR:[18,-34],lL:[-11,44],lR:[11,44],sweat:1},
 "contente":{aL:[-32,-42],aR:[32,-42],lL:[-9,44],lR:[9,44],smile:1}};
var ETATS=Object.keys(POSES);
DW.def("personne",{cat:"Personnes, corps et santé",titre:"Personne",aliases:["bonhomme","personnage","apprenant","élève","homme","femme","technicien","client","employé","stick figure"],archetype:"personne",
 mots:["personne","personnage","quelqu'un","il","elle","technicien","employé","client","apprenant"],
 quand:"Dès qu'un humain agit, parle ou réagit dans la scène ; toujours reliée à un objet, un interlocuteur ou une bulle.",
 "jamais-quand":"Jamais seule, sans rien à faire ni à regarder ; jamais pour un groupe (utiliser groupe-de-personnes).",
 box:[-62,-66,62,50],etats:ETATS,defaut:"debout",
 zones:{marque:[26,-66],cible:[56,-10],pivot:[0,-16]},
 draw:function(k,e){var P=POSES[e];
  k.part("tete",function(){k.circ(0,-38,28,"w")});
  k.part("corps",function(){k.poly([[-13,-22],[13,-22],[16,10],[-16,10]],k.c,true)});
  k.part("bras",function(){k.line(-13,-16,P.aL[0],P.aL[1],"w");k.line(13,-16,P.aR[0],P.aR[1],"w")});
  k.part("jambes",function(){var a=P.lL,b=P.lR;if(a.length===4){k.lines([[-6,10],[a[0],a[1]],[a[2],a[3]]],"w");k.lines([[6,10],[b[0],b[1]],[b[2],b[3]]],"w");k.line(-18,40,30,40,"d")}else{k.line(-6,10,a[0],a[1],"w");k.line(6,10,b[0],b[1],"w")}});
  if(P.smile)k.arc(0,-35,12,8,.3,2.8,"g");else k.line(-4,-32,4,-32,"w");
  if(P.obj)k.rect(18,-14,26,18,"y",true);
  if(P.q)k.text(26,-62,"?","y",24);
  if(P.sweat)k.curve([[22,-50],[25,-44],[22,-42]],"c")}});

DW.def("groupe-de-personnes",{cat:"Personnes, corps et santé",titre:"Groupe de personnes",aliases:["foule","équipe","public","réunion de personnes"],archetype:"personne",
 mots:["groupe","équipe","foule","collègues","ensemble","file d'attente","réunion"],
 quand:"Quand plusieurs personnes forment un tout : équipe, public, file, réunion.",
 "jamais-quand":"Jamais pour une seule personne ; jamais comme décor sans propos.",
 box:[-130,-66,130,50],etats:["réunion","file-d'attente","cercle","équipe-au-travail"],defaut:"réunion",zones:{marque:[0,-70],cible:[0,0]},
 draw:function(k,e){var pos={"réunion":[[-90,0],[-30,0],[30,0],[90,0]],"file-d'attente":[[-96,0],[-32,0],[32,0],[96,0]],"cercle":[[-70,10],[0,-6],[70,10],[0,34]],"équipe-au-travail":[[-90,0],[-30,0],[30,0],[90,0]]}[e];
  var po={"réunion":"assise","file-d'attente":"debout","cercle":"debout","équipe-au-travail":"porte-un-objet"}[e];
  pos.forEach(function(q,i){k.objet("personne",q[0],q[1],{etat:i===2&&e==="réunion"?"lève-la-main":po,s:.62,c:["c","g","y","v"][i%4]})})}});
})(typeof window!=="undefined"?window:globalThis);
