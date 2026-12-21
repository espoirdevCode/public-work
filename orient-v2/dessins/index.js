/* ORIENT · bibliothèque de dessins · registre (SOURCE UNIQUE : ne jamais éditer la copie engine/dessins/)
   Ordre de chargement (bundle) : index.js, archetypes.js, gabarits.js, personnages.js, puis les catégories.
   API :  DW.def · DW.get · DW.search · DW.suggere · DW.liste · DW.manifeste · DW.boite · DW.animations
          DW.archetype · DW.gabarit · DW.deplier · DW.dessiner · DW.animer · DW.rev · DW.env · DW.verifier */
(function(root){
"use strict";
var DW=root.DW=root.DW||{};
var OBJ=new Map(),ALIAS=new Map(),ARCH={},GAB={},REG=new Map(),LOOPS=[];
var NS="http://www.w3.org/2000/svg";
var C={w:"#f8fafc",d:"#94a3b8",y:"#fde047",c:"#38bdf8",g:"#4ade80",r:"#fb7185",v:"#c084fc"};
var SK={roughness:1,bowing:.8,strokeWidth:2,fillStyle:"hachure",hachureAngle:-36,hachureGap:7,fillWeight:.85};
DW.C=C;DW.SK=SK;DW.NS=NS;DW.ARCH=ARCH;DW.GAB=GAB;

/* ---------- outils de texte ---------- */
function nfc(s){return String(s).normalize("NFC")}
function plat(s){return nfc(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’]/g,"'")}
function jetons(s){return plat(s).split(/[^a-z0-9œ]+/).filter(Boolean)}
function racine(w){return w.length>5?w.slice(0,5):w}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0)%90000+1000}
DW.nfc=nfc;DW.plat=plat;

/* ---------- boîtes ---------- */
function box4(b){if(!Array.isArray(b))return null;if(b.length===2&&b.every(Number.isFinite))return[-b[0]/2,-b[1]/2,b[0]/2,b[1]/2];if(b.length===4&&b.every(Number.isFinite))return b.slice();return null}
function boitesParEtat(d,errs){var out={};
 if(typeof d.box==="function"){d.etats.forEach(function(e){var v=box4(d.box(e,{}));if(!v)errs.push("box() invalide pour l'état « "+e+" »");else out[e]=v});return out}
 if(Array.isArray(d.box)){var v=box4(d.box);if(!v)errs.push("box invalide");d.etats.forEach(function(e){out[e]=v});return out}
 if(d.box&&typeof d.box==="object"){d.etats.forEach(function(e){var v=box4(d.box[e]||d.box.defaut);if(!v)errs.push("box manquante pour l'état « "+e+" »");else out[e]=v});return out}
 errs.push("box manquante");return out}

/* ---------- définition d'un objet ---------- */
var REQ=["cat","titre","aliases","archetype","quand","jamais-quand","box","etats","defaut","draw"];
DW.def=function(id,d){id=nfc(id);var errs=[];
 if(OBJ.has(id))errs.push("identifiant déjà défini");
 if(!/^[a-zà-öø-ÿœæA-Z0-9]+(?:['-][a-zà-öø-ÿœæA-Z0-9]+)*$/.test(id))errs.push("identifiant invalide (minuscules, tirets, nom complet)");
 REQ.forEach(function(k){if(d[k]===undefined||d[k]===null||d[k]==="")errs.push("champ manquant « "+k+" »")});
 if(Array.isArray(d.etats)&&d.etats.length){d.etats=d.etats.map(nfc);d.defaut=nfc(d.defaut||"");
  if(d.etats.indexOf(d.defaut)<0)errs.push("défaut « "+d.defaut+" » absent de etats");
  if(new Set(d.etats).size!==d.etats.length)errs.push("états en double")}else errs.push("etats vide ou absent");
 if(d.archetype&&!ARCH[d.archetype])errs.push("archétype inconnu « "+d.archetype+" »");
 if(d.draw&&typeof d.draw!=="function")errs.push("draw doit être une fonction");
 if(!Array.isArray(d.aliases))errs.push("aliases doit être un tableau");
 var boxes=Array.isArray(d.etats)&&d.etats.length&&d.box?boitesParEtat(d,errs):{};
 if(Array.isArray(d.aliases)){d.aliases=d.aliases.map(nfc);d.aliases.forEach(function(a){var pa=plat(a);
  if(pa===plat(id))errs.push("alias identique à l'identifiant « "+a+" »");
  if(ALIAS.has(pa)&&ALIAS.get(pa)!==id)errs.push("alias « "+a+" » déjà pris par « "+ALIAS.get(pa)+" » (ambiguïté)");
  OBJ.forEach(function(o,oid){if(plat(oid)===pa)errs.push("alias « "+a+" » identique à l'identifiant « "+oid+" »")})})}
 var an=d.animations||{};Object.keys(an).forEach(function(k){if(!/^animate-[1-4]$/.test(k))errs.push("animation inconnue « "+k+" »")});
 if(errs.length)throw new Error("DW.def « "+id+" » : "+errs.join(" ; "));
 d.id=id;d._boxes=boxes;d.mots=(d.mots||[]).map(nfc);d.parties=d.parties||{};d.zones=d.zones||{};d.variantes=d.variantes||{};d.animations=an;
 OBJ.set(id,d);d.aliases.forEach(function(a){ALIAS.set(plat(a),id)});return d};

/* résolution : identifiant exact, puis identifiant sans accents, puis alias */
DW.resolve=function(q){if(q==null)return null;var n=nfc(q);if(OBJ.has(n))return{def:OBJ.get(n),via:"id"};
 var p=plat(q),f=null;OBJ.forEach(function(o,id){if(!f&&plat(id)===p)f={def:o,via:"sans-accents"}});if(f)return f;
 if(ALIAS.has(p))return{def:OBJ.get(ALIAS.get(p)),via:"alias"};return null};
DW.get=function(q){var r=DW.resolve(q);return r?r.def:null};
DW.has=function(q){var r=DW.resolve(q);return !!r&&r.via==="id"};
DW.ids=function(){return Array.from(OBJ.keys())};
DW.tous=function(){return Array.from(OBJ.values())};

/* boîte absolue [x1,y1,x2,y2] d'un objet posé en (x,y) à l'échelle s */
DW.boite=function(id,etat,s,x,y,opts){var d=typeof id==="string"?DW.get(id):id;if(!d)return null;s=s||1;x=x||0;y=y||0;
 var b=typeof d.box==="function"?box4(d.box(etat||d.defaut,opts||{})):(d._boxes[etat||d.defaut]||d._boxes[d.defaut]);if(!b)return null;
 return[x+b[0]*s,y+b[1]*s,x+b[2]*s,y+b[3]*s]};

/* ---------- recherche ---------- */
DW.search=function(q){var jq=jetons(q),pq=plat(q);if(!pq)return[];var res=[];
 OBJ.forEach(function(d,id){var sc=0,pid=plat(id);
  if(pid===pq)sc+=100;else if(pid.indexOf(pq)>=0)sc+=60;
  d.aliases.forEach(function(a){var pa=plat(a);if(pa===pq)sc+=90;else if(pa.indexOf(pq)>=0||pq.indexOf(pa)>=0&&pa.length>2)sc+=40});
  var jt=jetons(id+" "+d.titre+" "+d.aliases.join(" ")+" "+d.mots.join(" "));
  jq.forEach(function(w){if(w.length<2)return;var r=racine(w);jt.forEach(function(t){if(t===w)sc+=10;else if(racine(t)===r)sc+=6})});
  if(sc>0)res.push({id:id,score:sc})});
 res.sort(function(a,b){return b.score-a.score||a.id.localeCompare(b.id)});return res.map(function(r){return r.id})};

DW.suggere=function(texte){var pt=plat(texte),jt=jetons(texte),rt=new Set(jt.filter(function(w){return w.length>3}).map(racine)),res=[];
 OBJ.forEach(function(d,id){var sc=0;
  d.mots.concat(d.aliases,[d.titre]).forEach(function(m){var pm=plat(m);if(pm.length>2&&pt.indexOf(pm)>=0)sc+=12+pm.length/3;
   else jetons(m).forEach(function(w){if(w.length>3&&rt.has(racine(w)))sc+=4})});
  jetons(id).forEach(function(w){if(w.length>3&&rt.has(racine(w)))sc+=5});
  if(sc>0)res.push({id:id,score:Math.round(sc*10)/10,quand:d.quand,etats:d.etats})});
 res.sort(function(a,b){return b.score-a.score||a.id.localeCompare(b.id)});return res.slice(0,5)};

DW.liste=function(){var o={};OBJ.forEach(function(d,id){(o[d.cat]=o[d.cat]||[]).push(id)});Object.keys(o).forEach(function(k){o[k].sort(function(a,b){return a.localeCompare(b)})});return o};

/* ---------- archétypes & animations ---------- */
DW.archetype=function(nom,spec){if(!spec||!Array.isArray(spec.anims)||spec.anims.length!==4)throw new Error("archétype « "+nom+" » : 4 animations exactement");
 spec.anims.forEach(function(a,i){if(!a.nom||typeof a.fn!=="function"||!(a.duree>0))throw new Error("archétype « "+nom+" » : animation "+(i+1)+" incomplète")});ARCH[nom]=spec;return spec};
DW.animations=function(idOrDef){var d=typeof idOrDef==="string"?DW.get(idOrDef):idOrDef;if(!d)return[];var A=ARCH[d.archetype];
 return[0,1,2,3].map(function(i){var b=A.anims[i],k="animate-"+(i+1),ov=d.animations[k]||{};
  return{id:k,nom:ov.nom||b.nom,duree:ov.duree||b.duree,boucle:ov.boucle!==undefined?!!ov.boucle:!!b.boucle,source:(ov.fn||ov.nom)?"objet":"archétype"}})};

/* ---------- gabarits ---------- */
DW.gabarit=function(nom,spec){if(typeof spec.fn!=="function"||!spec.desc)throw new Error("gabarit « "+nom+" » : desc et fn obligatoires");GAB[nom]=spec;return spec};
DW.gabarits=function(){return Object.keys(GAB)};
DW.deplier=function(ops,prof){prof=prof||0;if(prof>3)throw new Error("gabarits imbriqués trop profondément");var out=[];
 ops.forEach(function(a){if(a[0]==="gb"){var g=GAB[a[1]];if(!g)throw new Error("gabarit inconnu « "+a[1]+" »");
  DW.deplier(g.fn(a[2]||{}),prof+1).forEach(function(x){out.push(x)})}else out.push(a)});return out};

/* ---------- contexte de dessin (k) ---------- */
function grp(env,parent,name){var g=document.createElementNS(env.NS||NS,"g");if(name)g.setAttribute("data-part",name);parent.appendChild(g);return g}
DW.contexte=function(grpRacine,p,env){var rc=env.rc,CC=env.C||C,KK=env.SK||SK,T=env.T,s=p.s,base=hash(p.id+"|"+p.etat),n=0,cur=grpRacine;
 var X=function(x){return p.x+x*s},Y=function(y){return p.y+y*s};
 var col=function(c){return CC[c]||c};
 var o=function(c,f){var cc=col(c),r=Object.assign({},KK,{seed:base+(n++),stroke:cc,strokeWidth:s<.7?1.5:KK.strokeWidth,hachureGap:Math.max(3.5,KK.hachureGap*s)});
  if(f==="solid"){r.fill=cc;r.fillStyle="solid"}else if(f)r.fill=cc+"22";return r};
 var add=function(e){cur.appendChild(e);return e};
 var pts=function(a){return a.map(function(q){return[X(q[0]),Y(q[1])]})};
 var k={p:p,s:s,c:p.c,etat:p.etat,opts:p.opts,col:col,o:o,X:X,Y:Y,rc:rc,
  rect:function(x,y,w,h,c,f){return add(rc.rectangle(X(x),Y(y),w*s,h*s,o(c,f)))},
  circ:function(x,y,d,c,f){return add(rc.circle(X(x),Y(y),d*s,o(c,f)))},
  ell:function(x,y,w,h,c,f){return add(rc.ellipse(X(x),Y(y),w*s,h*s,o(c,f)))},
  line:function(x1,y1,x2,y2,c){return add(rc.line(X(x1),Y(y1),X(x2),Y(y2),o(c)))},
  poly:function(a,c,f){return add(rc.polygon(pts(a),o(c,f)))},
  lines:function(a,c){return add(rc.linearPath(pts(a),o(c)))},
  curve:function(a,c){return add(rc.curve(pts(a),o(c)))},
  arc:function(x,y,w,h,a0,a1,c,f){return add(rc.arc(X(x),Y(y),w*s,h*s,a0,a1,false,o(c,f)))},
  path:function(cmds,c,f){var d=cmds.map(function(sg){var r=[sg[0]];for(var i=1;i<sg.length;i++)r.push(((i%2)?X(sg[i]):Y(sg[i])).toFixed(1));return r.join(" ")}).join(" ");return add(rc.path(d,o(c,f)))},
  arrow:function(x1,y1,x2,y2,c){var g=grp(env,cur),prev=cur;cur=g;var a=Math.atan2(y2-y1,x2-x1);k.line(x1,y1,x2,y2,c);[-.5,.5].forEach(function(dd){k.line(x2,y2,x2-12*Math.cos(a+dd),y2-12*Math.sin(a+dd),c)});cur=prev;return g},
  text:function(x,y,str,c,z,a){return T(cur,X(x),Y(y),str,c,(z||16)*s,a)},
  part:function(name,fn){var prev=cur,g=grp(env,prev,name);cur=g;try{fn()}finally{cur=prev}return g},
  hl:function(node){if(node&&node.setAttribute)node.setAttribute("data-b",1);return node},
  objet:function(id,x,y,oo){var r=DW.resolve(id);if(!r||r.via!=="id")throw new Error("objet imbriqué inconnu « "+id+" »");
   var g=grp(env,cur);DW.dessiner(g,[r.def.id,X(x),Y(y),Object.assign({},oo||{},{s:((oo&&oo.s)||1)*s})],env,true);return g}};
 return k};

/* ---------- dessin d'un objet ---------- */
DW.dessiner=function(g,q,env,imbrique){var id=q[0],x=+q[1],y=+q[2],opts=q[3]||{};var d=DW.get(id);
 if(!d){console.error("dw : objet inconnu « "+id+" »");return g}
 var etat=opts.etat?nfc(opts.etat):d.defaut;if(d.etats.indexOf(etat)<0){console.error("dw : état inconnu « "+etat+" » pour « "+d.id+" » (états : "+d.etats.join(", ")+")");return g}
 var s=opts.s||1,c=opts.c||d.couleur||"c",p={id:d.id,x:x,y:y,s:s,c:c,etat:etat,opts:opts};
 g.setAttribute("data-dw",d.id);g.setAttribute("data-etat",etat);
 var k=DW.contexte(g,p,env);
 try{d.draw(k,etat,opts)}catch(e){console.error("dw : échec du dessin de « "+d.id+" » ("+etat+") : "+e.message)}
 if(!imbrique&&opts.nom)REG.set(String(opts.nom),{g:g,def:d,x:x,y:y,s:s,c:c,etat:etat,opts:opts,env:env});
 return g};

/* ---------- contexte d'animation ---------- */
function ptsAbs(z,rec){return z.map(function(q){return[rec.x+q[0]*rec.s,rec.y+q[1]*rec.s]})}
function zoneAbs(z,rec){if(!z)return null;var s=rec.s,x=rec.x,y=rec.y;
 if(Array.isArray(z[0]))return ptsAbs(z,rec);
 if(z.length===4)return[x+z[0]*s,y+z[1]*s,z[2]*s,z[3]*s];
 if(z.length===3)return[x+z[0]*s,y+z[1]*s,z[2]*s];
 return[x+z[0]*s,y+z[1]*s]}
function contexteAnim(rec,env,opts){var g=rec.g,gs=env.gsap||root.gsap,CC=env.C||C,bb=DW.boite(rec.def,rec.etat,rec.s,rec.x,rec.y,rec.opts),over=null,cleanups=[];
 var c={gsap:gs,rec:rec,g:g,def:rec.def,etat:rec.etat,vers:opts.vers?nfc(opts.vers):null,opts:opts,s:rec.s,x:rec.x,y:rec.y,C:CC,
  col:CC[rec.c]||rec.c,bb:bb,cx:(bb[0]+bb[2])/2,cy:(bb[1]+bb[3])/2,w:bb[2]-bb[0],h:bb[3]-bb[1],cleanups:cleanups,
  z:function(nom){return zoneAbs(rec.def.zones[nom],rec)},
  part:function(nom){return g.querySelector('[data-part="'+nom+'"]')},
  parts:function(nom){return Array.prototype.slice.call(g.querySelectorAll('[data-part="'+nom+'"]'))},
  get over(){if(!over){over=g.querySelector(":scope > g[data-over]");if(!over){over=document.createElementNS(NS,"g");over.setAttribute("data-over","1");g.appendChild(over)}}return over},
  el:function(tag,attrs,parent){var e=document.createElementNS(NS,tag);Object.keys(attrs||{}).forEach(function(k){e.setAttribute(k,attrs[k])});(parent||c.over).appendChild(e);return e},
  cc:function(code){return CC[code]||code},
  redessiner:function(etat){return DW._redessiner(rec,etat)}};
 return c}

/* ---------- animation d'un objet déjà tracé : ["da","nom","animate-1",{vers,boucle}] ---------- */
DW.animer=function(a,env){var nom=String(a[1]),slot=a[2],opts=a[3]||{},rec=REG.get(nom);
 if(!rec||!rec.g.isConnected){console.error("da : objet introuvable « "+nom+" » (posé avec {nom} dans ce tableau ?)");return Promise.resolve()}
 var sl=DW.animations(rec.def).filter(function(x){return x.id===slot})[0];
 if(!sl){console.error("da : animation inconnue « "+slot+" »");return Promise.resolve()}
 if(opts.vers&&rec.def.etats.indexOf(nfc(opts.vers))<0){console.error("da : état « "+opts.vers+" » inconnu pour « "+rec.def.id+" »");return Promise.resolve()}
 var gs=env.gsap||root.gsap,c=contexteAnim(rec,env,opts),boucle=opts.boucle!==undefined?!!opts.boucle:sl.boucle;
 c.boucle=boucle;c.tl=gs.timeline(boucle?{repeat:-1}:{});
 var idx=+slot.slice(-1)-1,ov=rec.def.animations[slot],fn=(ov&&ov.fn)||ARCH[rec.def.archetype].anims[idx].fn;
 try{fn(c,opts)}catch(e){console.error("da : échec de "+slot+" sur « "+rec.def.id+" » : "+e.message);return Promise.resolve()}
 var reduit=false;try{reduit=root.matchMedia&&root.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
 var cleanups=c.cleanups;var fin=function(){cleanups.forEach(function(f){try{f()}catch(e){}});cleanups.length=0;if(c.vers){DW._redessiner(rec,c.vers,true)}};
 if(!boucle)c.tl.add(fin);
 if(boucle){LOOPS.push({tl:c.tl,c:c});while(LOOPS.length>2)DW._arreter(LOOPS.shift());if(reduit){c.tl.kill();DW._arreter({tl:c.tl,c:c})}return Promise.resolve()}
 return new Promise(function(res){c.tl.add(function(){res()});if(reduit){c.tl.progress(1,false);res()}})};

DW._arreter=function(l){try{l.tl.kill()}catch(e){}(l.c.cleanups||[]).forEach(function(f){try{f()}catch(e){}})};
DW.stop=function(){while(LOOPS.length)DW._arreter(LOOPS.shift())};
DW.purge=function(){REG.forEach(function(r,k){if(!r.g.isConnected)REG.delete(k)})};
DW.reset=function(){DW.stop();REG.clear()};

/* ---------- tracé à la craie (démo et changement d'état) ---------- */
DW.rev=function(g,env,vit){var gs=env.gsap||root.gsap,ps=Array.prototype.slice.call(g.querySelectorAll("path")),ts=Array.prototype.slice.call(g.querySelectorAll("text"));
 return new Promise(function(res){if(!ps.length&&!ts.length)return res();
  ts.forEach(function(t){t.style.opacity=0});
  ps.forEach(function(p){var l=p.getTotalLength();p.style.strokeDasharray=l;p.style.strokeDashoffset=l});
  var tl=gs.timeline({onComplete:function(){ps.forEach(function(p){p.style.strokeDasharray="";p.style.strokeDashoffset=""});
   g.querySelectorAll("[data-b]").forEach(function(z){gs.fromTo(z,{opacity:1},{opacity:.3,duration:.45,repeat:-1,yoyo:true})});res()}});
  var d=vit||1;ps.forEach(function(p,i){var l=p.getTotalLength();tl.to(p,{strokeDashoffset:0,duration:Math.min(.35,Math.max(.08,l/560/d)),ease:"power2.out"},i*.06)});
  ts.forEach(function(t,i){tl.to(t,{opacity:1,duration:.25},Math.min(.2+i*.08,Math.max(.1,tl.duration()*.8)))})})};

/* changement d'état par retracé : vide l'objet, le redessine dans le nouvel état, le retrace vite */
DW._redessiner=function(rec,etat,instant){etat=nfc(etat);var g=rec.g,env=rec.env;if(rec.def.etats.indexOf(etat)<0)return Promise.resolve();
 while(g.firstChild)g.removeChild(g.firstChild);rec.etat=etat;
 DW.dessiner(g,[rec.def.id,rec.x,rec.y,Object.assign({},rec.opts,{etat:etat,nom:null})],env,true);g.setAttribute("data-etat",etat);return instant?Promise.resolve():DW.rev(g,env,2)};

/* ---------- environnement autonome (page de démonstration) ---------- */
DW.env=function(svg,gs){var rc=root.rough.svg(svg);
 function T(p,x,y,s,c,z,a){var L=String(s).split("\n"),t;L.forEach(function(l,j){t=document.createElementNS(NS,"text");[["x",x],["y",y+(j-(L.length-1)/2)*z*1.25],["text-anchor",a||"middle"],["dominant-baseline","middle"],["font-family","'Patrick Hand',cursive"],["font-size",z],["fill",C[c]||c]].forEach(function(kv){t.setAttribute(kv[0],kv[1])});t.textContent=l;p.appendChild(t)});return t}
 return{rc:rc,C:C,SK:SK,NS:NS,T:T,gsap:gs||root.gsap}};

/* ---------- vérification de la bibliothèque ---------- */
DW.verifier=function(){var pb=[];
 OBJ.forEach(function(d,id){var A=ARCH[d.archetype];if(!A){pb.push(id+" : archétype manquant");return}
  if(!Array.isArray(d.mots)||d.mots.length<2)pb.push(id+" : « mots » (au moins 2 déclencheurs) manquants");
  if(d.quand.length<20)pb.push(id+" : « quand » trop court");if(d["jamais-quand"].length<12)pb.push(id+" : « jamais-quand » trop court");
  d.etats.forEach(function(e){if(!d._boxes[e]&&typeof d.box!=="function")pb.push(id+" : box absente pour « "+e+" »")});
  Object.keys(d.zones).forEach(function(z){var v=d.zones[z];if(!Array.isArray(v))pb.push(id+" : zone « "+z+" » invalide")});
  Object.keys(d.parties).forEach(function(z){var v=d.parties[z];if(!Array.isArray(v)||v.length!==4)pb.push(id+" : partie « "+z+" » invalide (x,y,l,h)")})});
 return pb};

/* ---------- manifeste ---------- */
DW.manifeste=function(){return DW.tous().map(function(d){return{id:d.id,cat:d.cat,titre:d.titre,aliases:d.aliases,archetype:d.archetype,mots:d.mots,quand:d.quand,"jamais-quand":d["jamais-quand"],
 provisoire:!!d.provisoire,etats:d.etats,defaut:d.defaut,box:d._boxes,zones:Object.keys(d.zones),parties:d.parties,variantes:d.variantes,animations:DW.animations(d),photo:d.photo||null}})};

/* correspondance entre opérateurs hérités et objets de la bibliothèque (le moteur garde les opérateurs hérités tels quels) */
DW.hérités={pc:"ordinateur-de-bureau",mn:"écran",ph:"smartphone",kb:"clavier",ms:"souris",tw:"unité-centrale",fo:"dossier",fi:"fichier",cl:"nuage-internet",ge:"engrenage",f:"personne"};
})(typeof window!=="undefined"?window:globalThis);
