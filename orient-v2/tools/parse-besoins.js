#!/usr/bin/env node
/* Lit dessins/BESOINS-DESSINS.md §4 et écrit dessins/besoins.json (id, catégorie, archétype, états, modules). */
const fs=require("fs"),path=require("path");
const src=fs.readFileSync(path.join(__dirname,"../dessins/BESOINS-DESSINS.md"),"utf8").split("\n");
let cat=null,on=false;const out=[];
for(const l of src){
 if(/^## 4\./.test(l)){on=true;continue}
 if(/^## 5\./.test(l))break;
 if(!on)continue;
 let m=l.match(/^### (.+?) \(\d+ objets\)/);if(m){cat=m[1];continue}
 m=l.match(/^\| `([^`]+)` \| ([^|]+) \| ([^|]+) \| (\d+) \|/);
 if(m&&cat)out.push({id:m[1].normalize("NFC"),cat,archetype:m[2].trim(),etats:m[3].split(",").map(s=>s.trim().normalize("NFC")),modules:+m[4]});
}
fs.writeFileSync(path.join(__dirname,"../dessins/besoins.json"),JSON.stringify(out,null,1));
console.log(out.length+" objets lus");
