#!/usr/bin/env node
/* Génère dessins/objets-provisoires.js : définition PROVISOIRE pour chaque objet de BESOINS §4 sans dessin à la main.
   Un objet écrit à la main (objets-*.js) passe devant : ce fichier ne le recrée pas (test DW.has). */
const fs=require("fs"),path=require("path"),cp=require("child_process");
cp.execFileSync("node",[path.join(__dirname,"parse-besoins.js")],{stdio:"ignore"});
const B=JSON.parse(fs.readFileSync(path.join(__dirname,"../dessins/besoins.json"),"utf8"));
const rows=B.map(o=>[o.id,o.cat,o.archetype,o.etats,o.modules]);
const js=`/* GÉNÉRÉ par tools/build-provisoires.js depuis BESOINS-DESSINS.md §4 · ne pas éditer à la main.
   Dessin PROVISOIRE (silhouette d'archétype + nom + état) : sert à valider les identifiants, états, recherche et animations
   en attendant le vrai dessin. Statut visible : provisoire:true dans le manifeste et le CATALOGUE. */
(function(root){"use strict";var DW=root.DW;
var D=${JSON.stringify(rows)};
var COL={"machine":"c","écran":"c","saisie":"y","périphérique":"c","conteneur":"c","flux":"c","vivant":"g","plante":"g","document":"w","outil":"y","véhicule":"v","structure":"d","signal":"y","instrument":"y","symbole":"v","cellule":"g","astre-météo":"y","personne":"w"};
function glyphe(k,a,col,i){
 switch(a){
 case"machine":case"écran":k.rect(-46,-30,92,56,col,true);k.rect(-38,-22,76,40,"w");k.line(0,26,0,38,col);break;
 case"saisie":k.rect(-46,-18,92,36,col,true);for(var j=0;j<5;j++)k.rect(-40+j*17,-10,13,10,"w");break;
 case"périphérique":k.rect(-30,-14,60,28,col,true);k.line(30,0,50,0,col);k.circ(54,0,8,"w");break;
 case"conteneur":k.rect(-30,-34,60,68,col);k.rect(-27,i*6-8,54,Math.max(10,40-i*6),col,"solid");break;
 case"flux":k.arrow(-46,0,46,0,col);k.curve([[-46,10],[-10,22],[20,6],[46,18]],col);break;
 case"vivant":k.ell(0,0,80,56,col,true);k.circ(-24,-6,8,"w");break;
 case"plante":k.line(0,34,0,-6,"g");k.circ(0,-20,34,col,true);k.line(0,14,18,2,"g");break;
 case"document":k.poly([[-26,-34],[10,-34],[26,-18],[26,34],[-26,34]],col,true);k.line(-16,-4,16,-4,"d");k.line(-16,8,16,8,"d");break;
 case"outil":k.line(-34,30,26,-30,col);k.circ(30,-34,24,col,true);break;
 case"véhicule":k.rect(-46,-18,70,40,col,true);k.rect(24,-6,24,28,col,true);k.circ(-26,26,14,"w");k.circ(28,26,14,"w");break;
 case"structure":k.rect(-44,-24,88,58,col,true);k.poly([[-52,-24],[0,-54],[52,-24]],col);break;
 case"signal":for(var r=1;r<=3;r++)k.arc(0,10,r*26,r*26,-2.4,-.7,col);k.circ(0,12,8,col,"solid");break;
 case"instrument":k.circ(0,0,64,col,true);k.line(0,0,22,-22,"w");k.arc(0,0,48,48,3.5,6,"d");break;
 case"symbole":k.circ(0,0,56,col,true);k.text(0,0,"◆",col,24);break;
 case"cellule":k.circ(0,0,64,col,true);k.circ(8,-4,22,"w");break;
 case"astre-météo":k.circ(0,0,44,col,true);for(var q=0;q<8;q++){var t=q*Math.PI/4;k.line(Math.cos(t)*30,Math.sin(t)*30,Math.cos(t)*42,Math.sin(t)*42,col)}break;
 default:k.circ(0,-28,24,"w");k.poly([[-12,-14],[12,-14],[15,14],[-15,14]],col,true);k.line(-6,14,-8,40,"w");k.line(6,14,8,40,"w")}}
D.forEach(function(r){var id=r[0];if(DW.has(id))return;var ET=r[3],a=r[2],col=COL[a]||"c";
 var mots=id.split(/[-']/).filter(function(w){return w.length>2});if(mots.length<2)mots=mots.concat([id,r[0]+" "]);
 var d=DW.def(id,{cat:r[1],titre:id.replace(/-/g," ").replace(/^./,function(c){return c.toUpperCase()}),aliases:[],archetype:a,mots:mots,
  quand:"Quand la narration nomme « "+id.replace(/-/g," ")+" » ("+r[4]+" modules l'attendent) ; fiche à compléter avec le dessin définitif.",
  "jamais-quand":"Jamais pour un objet voisin non nommé dans le catalogue ; dessin provisoire.",
  box:[-60,-58,60,58],etats:ET,defaut:ET[0],zones:{ecran:[-38,-22,76,40],niveau:[-27,-30,54,60],marque:[44,-44],source:[-46,0],cible:[46,0],port:[50,0],aiguille:[0,0,26],pivot:[0,0],trace:[[-46,0],[46,0]]},
  draw:function(k,e){var i=ET.indexOf(e);glyphe(k,a,i>0&&/panne|plant|erreur|défaut|cass|rompu|fuite|surchauffe|danger/.test(e)?"r":col,i);
   k.text(0,50,id.replace(/-/g," "),"w",13);if(ET.length>1)k.text(0,-50,e.replace(/-/g," "),"d",12)}});
 d.provisoire=true})
})(typeof window!=="undefined"?window:globalThis);
`;
fs.writeFileSync(path.join(__dirname,"../dessins/objets-provisoires.js"),js);console.log("objets-provisoires.js écrit ("+rows.length+" lignes)");
