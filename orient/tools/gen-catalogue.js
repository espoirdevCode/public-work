#!/usr/bin/env node
/* Génère dessins/CATALOGUE.md, dessins/FICHE-PIOCHE.md et dessins/manifeste.json depuis le registre (jamais à la main). */
const fs=require("fs"),path=require("path"),R=path.join(__dirname,"..");global.window={};require(path.join(R,"engine/dessins/dessins.js"));const DW=window.DW;
const M=DW.manifeste();fs.writeFileSync(path.join(R,"dessins/manifeste.json"),JSON.stringify(M,null,1));
const cats=DW.liste();const st=o=>o.provisoire?"provisoire":"dessiné";
let c="# CATALOGUE DES DESSINS (généré, ne pas éditer)\n\n"+M.length+" objets · "+M.filter(o=>!o.provisoire).length+" dessinés à la main · "+M.filter(o=>o.provisoire).length+" provisoires (silhouette d'archétype)\n\nGabarits ("+DW.gabarits().length+") : "+DW.gabarits().map(g=>"`"+g+"`").join(", ")+"\n\n";
let f="# FICHE-PIOCHE (générée) : à lire avant de choisir un dessin\n\nUn objet = un identifiant exact. Les alias servent à chercher (`DW.search`), jamais dans une leçon. Les objets « provisoire » existent et passent la validation (avertissement), mais ne sont pas définitifs.\n\n";
Object.keys(cats).forEach(k=>{c+="## "+k+" ("+cats[k].length+")\n\n| id | statut | archétype | états (défaut en 1er) | animations |\n|---|---|---|---|---|\n";f+="## "+k+"\n\n";
 cats[k].forEach(id=>{const o=M.find(x=>x.id===id);const ets=[o.defaut].concat(o.etats.filter(e=>e!==o.defaut));
 c+="| `"+id+"` | "+st(o)+" | "+o.archetype+" | "+ets.join(", ")+" | "+o.animations.map(a=>a.nom).join(" / ")+" |\n";
 f+="- `"+id+"` ["+ets.join(", ")+"]"+(o.aliases.length?" · alias : "+o.aliases.join(", "):"")+"\n  - quand : "+o.quand+"\n  - jamais : "+o["jamais-quand"]+"\n"});c+="\n"});
fs.writeFileSync(path.join(R,"dessins/CATALOGUE.md"),c);fs.writeFileSync(path.join(R,"dessins/FICHE-PIOCHE.md"),f);console.log("CATALOGUE.md, FICHE-PIOCHE.md, manifeste.json : "+M.length+" objets");
