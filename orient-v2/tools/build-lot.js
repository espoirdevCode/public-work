#!/usr/bin/env node
/* dessins/lot2.txt → dessins/objets-lot2.js. Ligne : id|base|dessin de l'état 1|état 2|…  (états, catégorie, archétype : besoins.json)
   R x y l h coul [1 hachuré, 2 plein] · C x y d coul [f] · E x y l h coul [f] · L coul x y… · P coul f x y… · T x y coul taille texte(_=espace)
   A x y l h deg1 deg2 coul · B x y larg n coul (lignes) · H x y coul (petit personnage) */
const fs=require("fs"),path=require("path"),D=path.join(__dirname,"../dessins");
const B=JSON.parse(fs.readFileSync(D+"/besoins.json","utf8"));
const rows=fs.readdirSync(D).filter(f=>/^lot\d+\.txt$/.test(f)).sort().map(f=>fs.readFileSync(D+"/"+f,"utf8").trim()).join("\n").split("\n").map(l=>{const[id,...g]=l.replace(/@d/g,"P w 1 -32 -46 16 -46 32 -30 32 46 -32 46").split("|");const o=B.find(x=>x.id===id);if(!o)throw new Error("id inconnu "+id);return[id,o.cat,o.archetype,o.etats,g]});
fs.writeFileSync(D+"/objets-lot2.js",`/* GÉNÉRÉ par tools/build-lot.js depuis lot2.txt */
(function(root){"use strict";var DW=root.DW;
function F(f){return f==="2"?"solid":f==="1"}
function trace(k,s){(s||"").split(";").forEach(function(c){var a=c.split(" "),o=a.shift();if(!o)return;var n=a.map(Number),P=[],j;
 if(o==="R")k.rect(n[0],n[1],n[2],n[3],a[4],F(a[5]));else if(o==="C")k.circ(n[0],n[1],n[2],a[3],F(a[4]));else if(o==="E")k.ell(n[0],n[1],n[2],n[3],a[4],F(a[5]));
 else if(o==="L"){for(j=1;j<a.length;j+=2)P.push([n[j],n[j+1]]);k.lines(P,a[0])}else if(o==="P"){for(j=2;j<a.length;j+=2)P.push([n[j],n[j+1]]);k.poly(P,a[0],F(a[1]))}
 else if(o==="T")k.text(n[0],n[1],a.slice(4).join(" ").replace(/_/g," "),a[2],n[3]);else if(o==="A")k.arc(n[0],n[1],n[2],n[3],n[4]*Math.PI/180,n[5]*Math.PI/180,a[6]);
 else if(o==="B")for(j=0;j<n[3];j++)k.line(n[0],n[1]+j*11,n[0]+n[2],n[1]+j*11,a[4]);
 else if(o==="H"){var x=n[0],y=n[1];k.circ(x,y,16,"w");k.poly([[x-8,y+9],[x+8,y+9],[x+11,y+32],[x-11,y+32]],a[2],true)}})}
${JSON.stringify(rows)}.forEach(function(r){var id=r[0],E=r[3],g=r[4],t=id.replace(/-/g," ");
 DW.def(id,{cat:r[1],titre:t.charAt(0).toUpperCase()+t.slice(1),aliases:[],archetype:r[2],mots:id.split(/[-']/).filter(function(w){return w.length>2}).concat(id+"s"),quand:"Quand la narration nomme : "+t+".","jamais-quand":"Jamais pour un objet voisin qui a son propre identifiant.",box:[-60,-58,60,58],etats:E,defaut:E[0],
 zones:{ecran:[-38,-22,76,40],niveau:[-27,-30,54,60],marque:[44,-44],source:[-46,0],cible:[46,0],port:[50,0],aiguille:[0,0,26],pivot:[0,0],trace:[[-46,0],[46,0]]},
 draw:function(k,e){trace(k,g[0]);trace(k,g[E.indexOf(e)+1])}})});
})(typeof window!=="undefined"?window:globalThis);
`);console.log(rows.length+" objets")
