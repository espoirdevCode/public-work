#!/usr/bin/env node
/* Source unique : dessins/*.js → bundle engine/dessins/dessins.js ; injecte (une seule fois) la balise <script> dans index.html, avant le moteur. */
const fs=require("fs"),path=require("path"),R=path.join(__dirname,"..");
const ORDRE=["index.js","archetypes.js","gabarits.js","personnages.js","objets-socle.js","objets-provisoires.js"];
const extra=fs.readdirSync(path.join(R,"dessins")).filter(f=>/^objets-.*\.js$/.test(f)&&!ORDRE.includes(f)).sort();
ORDRE.splice(4,0,...extra);
fs.mkdirSync(path.join(R,"engine/dessins"),{recursive:true});
const b=ORDRE.map(f=>"/* ==== "+f+" ==== */\n"+fs.readFileSync(path.join(R,"dessins",f),"utf8")).join("\n");
fs.writeFileSync(path.join(R,"engine/dessins/dessins.js"),"/* BUNDLE GÉNÉRÉ par tools/sync-dessins.js — ne pas éditer : modifier dessins/*.js */\n"+b);
for(const h of ["index.html"]){const p=path.join(R,h);let s=fs.readFileSync(p,"utf8");const tag='<script src="engine/dessins/dessins.js"></script>';
 if(!s.includes(tag)){s=s.replace('<script src="engine/orient-engine.js"></script>',tag+'\n<script src="engine/orient-engine.js"></script>');fs.writeFileSync(p,s);console.log("balise injectée dans "+h)}}
console.log("bundle : "+ORDRE.join(", "));
