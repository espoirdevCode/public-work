#!/usr/bin/env node
/* Vérifie la bibliothèque dans un vrai Chrome : chargement, dessin de chaque objet × chaque état, boîte déclarée vs réelle, 4 animations par objet.
   Usage : node tools/check-dessins.js [--tout]   (sans GSAP réseau : mini-stub local) */
const path=require("path"),fs=require("fs");const R=path.join(__dirname,"..");
const pw=require("/opt/npm-tools/node_modules/playwright");
(async()=>{const b=await pw.chromium.launch();const pg=await b.newPage();const errs=[];pg.on("pageerror",e=>errs.push("page: "+e.message));pg.on("console",m=>{if(m.type()==="error")errs.push(m.text())});
 await pg.setContent('<svg id="s" width="960" height="540" viewBox="0 0 960 540"></svg>');
 for(const f of ["/opt/npm-tools/node_modules/roughjs/bundled/rough.js",path.join(__dirname,"gsap-stub.js"),path.join(R,"engine/dessins/dessins.js")])await pg.addScriptTag({content:fs.readFileSync(f,"utf8")});
 const rep=await pg.evaluate(async()=>{const svg=document.getElementById("s"),env=DW.env(svg),out={n:DW.ids().length,prob:DW.verifier(),bbox:[],vide:[],anim:0,animKO:[],prov:DW.tous().filter(d=>d.provisoire).length};
  for(const d of DW.tous()){for(const e of d.etats){svg.innerHTML="";const g=document.createElementNS(DW.NS,"g");svg.appendChild(g);DW.dessiner(g,[d.id,480,270,{etat:e,nom:"t"}],env);
   const bb=g.getBBox(),B=DW.boite(d,e,1,480,270);if(!g.querySelector("path,text")){out.vide.push(d.id+"/"+e)}
   else if(!d.provisoire){const m=14;if(bb.x<B[0]-m||bb.y<B[1]-m||bb.x+bb.width>B[2]+m||bb.y+bb.height>B[3]+m)out.bbox.push(d.id+"/"+e+" réel["+[bb.x-480,bb.y-270,bb.x+bb.width-480,bb.y+bb.height-270].map(Math.round)+"] box["+[B[0]-480,B[1]-270,B[2]-480,B[3]-270].map(Math.round)+"]")}}
   svg.innerHTML="";const g=document.createElementNS(DW.NS,"g");svg.appendChild(g);DW.dessiner(g,[d.id,480,270,{nom:"t"}],env);
   for(const a of DW.animations(d)){try{await DW.animer(["da","t",a.id,{boucle:false}],env);out.anim++}catch(x){out.animKO.push(d.id+"/"+a.id+": "+x.message)}}DW.reset()}
  const gb=[];for(const n of DW.gabarits()){gb.push(n)}out.gabarits=gb.length;return out});
 console.log(JSON.stringify({objets:rep.n,provisoires:rep.prov,dessines_a_la_main:rep.n-rep.prov,animations_jouees:rep.anim,gabarits:rep.gabarits},null,1));
 const bad=[...rep.prob.map(x=>"fiche: "+x),...rep.vide.map(x=>"vide: "+x),...rep.animKO,...errs];
 console.log("hors boîte (dessin à la main) : "+rep.bbox.length);rep.bbox.slice(0,40).forEach(x=>console.log("  "+x));
 console.log("problèmes : "+bad.length);[...new Set(bad)].slice(0,40).forEach(x=>console.log("  "+x));
 await b.close();process.exit(bad.length?1:0)})().catch(e=>{console.error(e);process.exit(2)});
