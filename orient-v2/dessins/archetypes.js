/* ORIENT · 18 archétypes × 4 animations · primitives.
   Chaque objet hérite des 4 animations de son archétype (animate-1..4) et peut en surcharger :
   DW.def(id,{ …, animations:{"animate-2":{nom,duree,boucle,fn(c,o)}} }).
   Une animation = un MOUVEMENT qui dit quelque chose. Elle n'est jouée que si la narration le nomme.
   Zones locales lues par les animations (déclarées dans l'objet, coordonnées locales) :
   ecran[x,y,l,h] · niveau[x,y,l,h] · trace[[x,y]…] · pivot[x,y] · aiguille[x,y,rayon] · marque[x,y] · source[x,y] · cible[x,y] · port[x,y] */
(function(root){
"use strict";var DW=root.DW;
var P=DW.prim={};
function zr(c,n,dx,dy,dw,dh){var z=c.z(n);if(z&&z.length===4&&!Array.isArray(z[0]))return z;return[c.cx+dx*c.w,c.cy+dy*c.h,dw*c.w,dh*c.h]}
function zp(c,n,fx,fy){var z=c.z(n);if(z&&z.length>=2&&!Array.isArray(z[0]))return[z[0],z[1]];return[c.cx+fx*c.w,c.cy+fy*c.h]}
function tmp(c,e){c.cleanups.push(function(){if(e.parentNode)e.parentNode.removeChild(e)});return e}
function org(c){return c.cx+" "+c.cy}
var rd=function(c,g){return g||c.g};

/* ---- primitives (chacune ajoute des tweens à c.tl à l'instant t) ---- */
P.pulse=function(c,t,k,at,el){c.tl.fromTo(el||c.g,{scale:1,svgOrigin:org(c)},{scale:k||1.06,svgOrigin:org(c),duration:.28,yoyo:true,repeat:1,ease:"sine.inOut"},at||0)};
P.blink=function(c,el,n,at){c.tl.fromTo(el,{opacity:0},{opacity:1,duration:.16,repeat:(n||3)*2-1,yoyo:true,ease:"none"},at||0)};
P.shake=function(c,el,amp,at,dur){amp=amp||4;var t=at||0,n=Math.round((dur||.5)/.06);for(var i=0;i<n;i++)c.tl.to(el||c.g,{x:(i%2?-1:1)*amp*(1-i/n),duration:.06,ease:"none"},t+i*.06);c.tl.to(el||c.g,{x:0,duration:.05},t+n*.06)};
P.halo=function(c,x,y,col,at,r0,r1,n){var s=[];for(var i=0;i<(n||2);i++){var e=tmp(c,c.el("circle",{cx:x,cy:y,r:r0||6,fill:"none",stroke:col||c.col,"stroke-width":2,opacity:0}));
  c.tl.fromTo(e,{attr:{r:r0||6},opacity:.9},{attr:{r:r1||Math.max(c.w,c.h)*.6},opacity:0,duration:.7,ease:"power1.out"},(at||0)+i*.22)}};
P.stamp=function(c,x,y,txt,col,at,size){var e=tmp(c,c.el("text",{x:x,y:y,"text-anchor":"middle","dominant-baseline":"middle","font-family":"'Patrick Hand',cursive","font-size":size||Math.max(26,c.h*.3),fill:col,opacity:0}));e.textContent=txt;
  c.tl.fromTo(e,{opacity:0,scale:2.2,svgOrigin:x+" "+y},{opacity:1,scale:1,svgOrigin:x+" "+y,duration:.22,ease:"back.out(2)"},at||0);return e};
P.travel=function(c,pts,col,at,dur,n,loop){var made=[];n=n||1;for(var i=0;i<n;i++){var d=tmp(c,c.el("circle",{cx:pts[0][0],cy:pts[0][1],r:4,fill:col,opacity:0}));made.push(d);
  var t=(at||0)+i*((dur||1)/n)*.6,seg=(dur||1)/Math.max(1,pts.length-1);
  c.tl.set(d,{opacity:1},t);for(var j=1;j<pts.length;j++)c.tl.to(d,{attr:{cx:pts[j][0],cy:pts[j][1]},duration:seg,ease:"none"},t+(j-1)*seg);c.tl.to(d,{opacity:0,duration:.12},t+(pts.length-1)*seg)}return made};
P.fill=function(c,z,col,at,dur,vide){var r=tmp(c,c.el("rect",{x:z[0],y:z[1],width:z[2],height:z[3],fill:col,opacity:.55}));
  c.tl.fromTo(r,{scaleY:vide?1:.02,svgOrigin:z[0]+" "+(z[1]+z[3])},{scaleY:vide?.02:1,svgOrigin:z[0]+" "+(z[1]+z[3]),duration:dur||1,ease:"power1.inOut"},at||0);return r};
P.rotate=function(c,el,deg,ox,oy,at,dur){c.tl.to(el,{rotation:deg,svgOrigin:ox+" "+oy,duration:dur||.8,ease:"power2.inOut"},at||0)};
P.fadeDraw=function(c,els,at,gap){(Array.isArray(els)?els:[els]).forEach(function(e,i){var l=e.getTotalLength?e.getTotalLength():0;
  if(l){c.tl.fromTo(e,{strokeDasharray:l,strokeDashoffset:l},{strokeDashoffset:0,duration:.4,ease:"power2.out"},(at||0)+i*(gap||.15))}else c.tl.fromTo(e,{opacity:0},{opacity:1,duration:.3},(at||0)+i*(gap||.15))})};
P.cross=function(c,x,y,r,col,at){var g=tmp(c,c.el("g",{opacity:0}));[[-1,-1,1,1],[1,-1,-1,1]].forEach(function(a){c.el("line",{x1:x+a[0]*r,y1:y+a[1]*r,x2:x+a[2]*r,y2:y+a[3]*r,stroke:col,"stroke-width":4,"stroke-linecap":"round"},g)});
  c.tl.fromTo(g,{opacity:0,scale:1.8,svgOrigin:x+" "+y},{opacity:1,scale:1,svgOrigin:x+" "+y,duration:.2,ease:"back.out(2)"},at||0);return g};
P.check=function(c,x,y,r,col,at){var g=tmp(c,c.el("g",{opacity:0}));c.el("polyline",{points:[x-r,y,x-r*.3,y+r*.7,x+r,y-r*.7].join(" "),fill:"none",stroke:col,"stroke-width":5,"stroke-linecap":"round","stroke-linejoin":"round"},g);
  c.tl.fromTo(g,{opacity:0,scale:1.8,svgOrigin:x+" "+y},{opacity:1,scale:1,svgOrigin:x+" "+y,duration:.22,ease:"back.out(2)"},at||0);return g};
P.lines=function(c,z,col,n,at){var out=[];n=n||4;for(var i=0;i<n;i++){var w=z[2]*(.55+((i*37)%40)/100),e=tmp(c,c.el("line",{x1:z[0]+4,y1:z[1]+6+i*(z[3]-8)/n,x2:z[0]+4+w-8,y2:z[1]+6+i*(z[3]-8)/n,stroke:col,"stroke-width":2.5,"stroke-linecap":"round",opacity:0}));out.push(e);
  c.tl.fromTo(e,{opacity:0,scaleX:0,svgOrigin:(z[0]+4)+" 0"},{opacity:.9,scaleX:1,svgOrigin:(z[0]+4)+" 0",duration:.3,ease:"none"},(at||0)+i*.22)}return out};
P.flash=function(c,z,col,at,n){var r=tmp(c,c.el("rect",{x:z[0],y:z[1],width:z[2],height:z[3],fill:col,opacity:0}));c.tl.fromTo(r,{opacity:0},{opacity:.4,duration:.14,repeat:(n||1)*2-1,yoyo:true},at||0);return r};
P.move=function(c,dx,dy,dur,at,el){c.tl.to(el||c.g,{x:dx,y:dy,duration:dur||.5,ease:"power2.inOut"},at||0)};
P.back=function(c,dur,at,el){c.tl.to(el||c.g,{x:0,y:0,rotation:0,scale:1,opacity:1,duration:dur||.3},at||0)};
P.grow=function(c,el,k,at,dur,ox,oy){c.tl.fromTo(el,{scale:.05,svgOrigin:ox+" "+oy,opacity:0},{scale:k||1,svgOrigin:ox+" "+oy,opacity:1,duration:dur||.7,ease:"back.out(1.4)"},at||0)};
P.dots=function(c,x,y,col,at){var o=[];for(var i=0;i<3;i++){var e=tmp(c,c.el("circle",{cx:x+i*12-12,cy:y,r:3.5,fill:col,opacity:0}));o.push(e);c.tl.fromTo(e,{opacity:0,y:4},{opacity:1,y:0,duration:.2,repeat:1,yoyo:true},(at||0)+i*.18)}return o};
P.needle=function(c,x,y,len,a0,a1,col,at,dur,ease){var l=tmp(c,c.el("line",{x1:x,y1:y,x2:x+len,y2:y,stroke:col,"stroke-width":3,"stroke-linecap":"round"}));
  c.tl.fromTo(l,{rotation:a0,svgOrigin:x+" "+y},{rotation:a1,svgOrigin:x+" "+y,duration:dur||.9,ease:ease||"power2.inOut"},at||0);return l};

var sc=function(c){return c.cc?c.col:c.col};
var G=function(c){return c.cc("g")},R=function(c){return c.cc("r")},Y=function(c){return c.cc("y")},W=function(c){return c.cc("w")};
function mk(nom,duree,fn,boucle){return{nom:nom,duree:duree,boucle:!!boucle,fn:fn}}
function top(c){return[c.bb[2]-c.w*.12,c.bb[1]+c.h*.12]}

/* 1 · machine */
DW.archetype("machine",{desc:"ordinateurs, serveurs, appareils électroniques",anims:[
 mk("allumer",1.2,function(c){var p=zp(c,"marque",.32,-.32);P.halo(c,c.cx,c.cy,c.col,0,10);var l=tmp(c,c.el("circle",{cx:p[0],cy:p[1],r:5,fill:G(c),opacity:0}));c.tl.to(l,{opacity:1,duration:.2},.2);P.pulse(c,c.g,1.04,.1)}),
 mk("fonctionner",1.4,function(c){var p=zp(c,"marque",.32,-.32),l=tmp(c,c.el("circle",{cx:p[0],cy:p[1],r:5,fill:G(c)}));c.tl.to(l,{opacity:.2,duration:.35,yoyo:true,repeat:3,ease:"none"},0);c.tl.to(c.g,{y:-1.5,duration:.07,yoyo:true,repeat:19,ease:"none"},0);c.tl.set(c.g,{y:0},1.4)},true),
 mk("surchauffer",1.6,function(c){var t=top(c);P.halo(c,c.cx,c.cy,R(c),0,8,Math.max(c.w,c.h)*.55,3);P.shake(c,c.g,2.5,.1,1);P.stamp(c,t[0],t[1],"!",R(c),.2)}),
 mk("tomber en panne",1.4,function(c){P.shake(c,c.g,5,0,.5);P.cross(c,c.cx,c.cy,Math.min(c.w,c.h)*.22,R(c),.45);c.tl.to(c.g,{opacity:.55,duration:.3},.5)})]});

/* 2 · écran */
DW.archetype("écran",{desc:"écrans, tableaux, interfaces, pages",anims:[
 mk("allumer",.9,function(c){var z=zr(c,"ecran",0,0,.7,.6);P.flash(c,z,Y(c),0,1);P.lines(c,z,W(c),3,.2)}),
 mk("faire défiler",1.6,function(c){var z=zr(c,"ecran",0,0,.7,.6),b=P.lines(c,z,W(c),5,0);c.tl.to(b,{y:-8,duration:.8,ease:"none",stagger:.05,repeat:1,yoyo:true},.9)},true),
 mk("afficher un résultat",1.4,function(c){var z=zr(c,"ecran",0,0,.7,.6),b=P.lines(c,z,W(c),3,0);P.stamp(c,z[0]+z[2]/2,z[1]+z[3]/2,"OK",G(c),.9)}),
 mk("alerter",1.2,function(c){var z=zr(c,"ecran",0,0,.7,.6),r=tmp(c,c.el("rect",{x:z[0]-3,y:z[1]-3,width:z[2]+6,height:z[3]+6,fill:"none",stroke:R(c),"stroke-width":4}));c.tl.fromTo(r,{opacity:0},{opacity:1,duration:.16,repeat:5,yoyo:true,ease:"none"},0);P.stamp(c,z[0]+z[2]/2,z[1]+z[3]/2,"!",R(c),.1)})]});

/* 3 · saisie */
DW.archetype("saisie",{desc:"claviers, souris, manettes, boutons",anims:[
 mk("taper",1.3,function(c){var z=zr(c,"touches",0,0,.8,.6);for(var i=0;i<5;i++){var e=tmp(c,c.el("rect",{x:z[0]+((i*53)%100)/100*(z[2]-14),y:z[1]+(i%2)*z[3]*.45,width:12,height:z[3]*.3,fill:Y(c),opacity:0}));c.tl.fromTo(e,{opacity:0},{opacity:.8,duration:.1,yoyo:true,repeat:1},i*.22)}}),
 mk("cliquer",.9,function(c){var p=zp(c,"pointe",0,-.1);P.halo(c,p[0],p[1],Y(c),0,4,22,2);c.tl.fromTo(c.g,{y:0},{y:2,duration:.08,yoyo:true,repeat:1},0)}),
 mk("valider",.9,function(c){P.check(c,c.cx,c.cy,Math.min(c.w,c.h)*.22,G(c),0)}),
 mk("refuser",1,function(c){P.shake(c,c.g,4,0,.4);P.cross(c,c.cx,c.cy,Math.min(c.w,c.h)*.2,R(c),.2)})]});

/* 4 · périphérique */
DW.archetype("périphérique",{desc:"câbles, clés, imprimantes, appareils reliés",anims:[
 mk("brancher",1.1,function(c){var a=zp(c,"source",-.7,0),b=zp(c,"port",0,0);P.travel(c,[[a[0],a[1]],[b[0],b[1]]],Y(c),0,.7,1);P.halo(c,b[0],b[1],G(c),.7,4,18,1)}),
 mk("transférer",1.6,function(c){var a=zp(c,"source",-.4,0),b=zp(c,"cible",.4,0);P.travel(c,[[a[0],a[1]],[b[0],b[1]]],Y(c),0,1,3)},true),
 mk("connecter",1,function(c){var b=zp(c,"port",0,0);P.halo(c,b[0],b[1],G(c),0,4,26,2);P.check(c,top(c)[0],top(c)[1],8,G(c),.3)}),
 mk("déconnecter",1,function(c){var b=zp(c,"port",0,0);P.cross(c,b[0],b[1],10,R(c),0);c.tl.to(c.g,{x:-8,duration:.3},.2);c.tl.to(c.g,{x:0,duration:.2},.6)})]});

/* 5 · conteneur */
DW.archetype("conteneur",{desc:"réservoirs, seaux, récipients, stocks",anims:[
 mk("remplir",1.6,function(c){var z=zr(c,"niveau",0,.05,.7,.7);P.fill(c,z,c.cc("c"),0,1.4)}),
 mk("vider",1.6,function(c){var z=zr(c,"niveau",0,.05,.7,.7);P.fill(c,z,c.cc("c"),0,1.4,true)}),
 mk("déborder",1.4,function(c){var z=zr(c,"niveau",0,.05,.7,.7);P.fill(c,z,R(c),0,.8);P.travel(c,[[z[0]+2,z[1]-2],[z[0]-10,z[1]+z[3]*.5]],c.cc("c"),.8,.5,2);P.travel(c,[[z[0]+z[2]-2,z[1]-2],[z[0]+z[2]+10,z[1]+z[3]*.5]],c.cc("c"),.9,.5,2);P.shake(c,c.g,2,.8,.4)}),
 mk("fuir",1.6,function(c){var z=zr(c,"niveau",0,.05,.7,.7),x=z[0]+z[2]/2,y=z[1]+z[3];P.travel(c,[[x,y],[x,y+z[3]*.35]],c.cc("c"),0,.6,4);P.fill(c,z,c.cc("c"),0,1.4,true)},true)]});

/* 6 · flux */
DW.archetype("flux",{desc:"flèches, tuyaux, circuits, courants",anims:[
 mk("couler",1.6,function(c){var t=c.z("trace")||[[c.bb[0]+c.w*.1,c.cy],[c.bb[2]-c.w*.1,c.cy]];P.travel(c,t,c.cc("c"),0,1.4,4)},true),
 mk("accélérer",1,function(c){var t=c.z("trace")||[[c.bb[0]+c.w*.1,c.cy],[c.bb[2]-c.w*.1,c.cy]];P.travel(c,t,Y(c),0,.5,6)}),
 mk("bloquer",1.1,function(c){var t=c.z("trace")||[[c.bb[0],c.cy],[c.bb[2],c.cy]],m=t[Math.floor(t.length/2)];P.travel(c,t.slice(0,2),c.cc("c"),0,.5,2);P.cross(c,m[0],m[1],12,R(c),.5)}),
 mk("diviser",1.4,function(c){var a=c.bb[0]+c.w*.15,b=c.bb[2]-c.w*.15;P.travel(c,[[a,c.cy],[c.cx,c.cy],[b,c.cy-c.h*.25]],c.cc("c"),0,1.2,3);P.travel(c,[[c.cx,c.cy],[b,c.cy+c.h*.25]],Y(c),.5,.8,3)})]});

/* 7 · vivant */
DW.archetype("vivant",{desc:"animaux, organes, êtres vivants",anims:[
 mk("respirer",2,function(c){c.tl.to(c.g,{scale:1.04,svgOrigin:org(c),duration:.8,yoyo:true,repeat:1,ease:"sine.inOut"},0)},true),
 mk("bouger",1.2,function(c){c.tl.to(c.g,{x:12,rotation:2,svgOrigin:org(c),duration:.3,yoyo:true,repeat:3,ease:"sine.inOut"},0);c.tl.set(c.g,{x:0,rotation:0},1.2)}),
 mk("grandir",1.4,function(c){c.tl.fromTo(c.g,{scale:.7,svgOrigin:c.cx+" "+c.bb[3]},{scale:1,svgOrigin:c.cx+" "+c.bb[3],duration:1.2,ease:"back.out(1.5)"},0)}),
 mk("réagir",1,function(c){var t=top(c);c.tl.to(c.g,{y:-10,duration:.18,yoyo:true,repeat:1,ease:"power1.out"},0);P.stamp(c,t[0],t[1],"!",Y(c),.1)})]});

/* 8 · plante */
DW.archetype("plante",{desc:"plantes, arbres, cultures",anims:[
 mk("pousser",1.8,function(c){c.tl.fromTo(c.g,{scaleY:.1,scaleX:.8,svgOrigin:c.cx+" "+c.bb[3]},{scaleY:1,scaleX:1,svgOrigin:c.cx+" "+c.bb[3],duration:1.6,ease:"power2.out"},0)}),
 mk("fleurir",1.4,function(c){var p=zp(c,"marque",0,-.35);P.halo(c,p[0],p[1],c.cc("r"),0,4,24,2);for(var i=0;i<5;i++)P.travel(c,[[p[0],p[1]],[p[0]+Math.cos(i*1.26)*22,p[1]+Math.sin(i*1.26)*22]],Y(c),.2+i*.05,.4,1)}),
 mk("se balancer",2,function(c){c.tl.to(c.g,{rotation:2.5,svgOrigin:c.cx+" "+c.bb[3],duration:.5,yoyo:true,repeat:3,ease:"sine.inOut"},0);c.tl.set(c.g,{rotation:0},2)},true),
 mk("faner",1.6,function(c){c.tl.to(c.g,{rotation:9,svgOrigin:c.cx+" "+c.bb[3],opacity:.55,duration:1.4,ease:"power1.in"},0)})]});

/* 9 · document */
DW.archetype("document",{desc:"papiers, formulaires, contrats, livres, cartes",anims:[
 mk("remplir",1.6,function(c){var z=zr(c,"ecran",0,.05,.6,.6);P.lines(c,z,c.col,4,0)}),
 mk("tamponner",1,function(c){var p=zp(c,"marque",.15,.2);P.stamp(c,p[0],p[1],"✔",G(c),0,Math.max(32,c.h*.35));P.shake(c,c.g,1.5,.15,.2)}),
 mk("signer",1.2,function(c){var p=zp(c,"marque",.05,.32),e=tmp(c,c.el("path",{d:"M"+(p[0]-30)+" "+p[1]+" q8 -16 14 0 t14 0 t14 -4 t12 2",fill:"none",stroke:c.cc("c"),"stroke-width":2.5,"stroke-linecap":"round"}));P.fadeDraw(c,e,0)}),
 mk("rejeter",1,function(c){P.cross(c,c.cx,c.cy,Math.min(c.w,c.h)*.28,R(c),0);P.shake(c,c.g,3,.2,.3)})]});

/* 10 · outil */
DW.archetype("outil",{desc:"outils manuels, équipements, instruments de travail",anims:[
 mk("utiliser",1.2,function(c){var p=zp(c,"pivot",0,.3);P.rotate(c,c.g,-14,p[0],p[1],0,.3);P.rotate(c,c.g,10,p[0],p[1],.3,.3);P.back(c,.3,.7)}),
 mk("serrer",1.2,function(c){var p=zp(c,"pivot",0,0);c.tl.to(c.g,{rotation:360,svgOrigin:p[0]+" "+p[1],duration:1,ease:"power2.inOut"},0);c.tl.set(c.g,{rotation:0},1)}),
 mk("frapper",1,function(c){c.tl.to(c.g,{y:-12,rotation:-8,svgOrigin:org(c),duration:.3},0);c.tl.to(c.g,{y:8,rotation:6,svgOrigin:org(c),duration:.12,ease:"power3.in"},.3);P.halo(c,c.cx,c.bb[3],Y(c),.42,3,20,1);P.back(c,.3,.6)}),
 mk("ranger",1.2,function(c){c.tl.to(c.g,{x:30,opacity:.0,duration:.5},0);c.tl.to(c.g,{x:0,opacity:1,duration:.4},.8)})]});

/* 11 · véhicule */
DW.archetype("véhicule",{desc:"camions, voitures, bateaux, avions",anims:[
 mk("rouler",1.8,function(c){c.tl.to(c.g,{x:70,duration:1.4,ease:"power1.inOut"},0);c.tl.to(c.g,{x:0,duration:.01},1.6)}),
 mk("freiner",1.1,function(c){c.tl.to(c.g,{x:28,duration:.4,ease:"power3.out"},0);P.shake(c,c.g,2,.4,.3);c.tl.to(c.g,{x:0,duration:.01},1.1)}),
 mk("charger",1.4,function(c){var b=zp(c,"cible",0,0);P.travel(c,[[c.bb[0]-10,b[1]],[b[0],b[1]]],Y(c),0,.8,3)}),
 mk("klaxonner",1,function(c){var p=zp(c,"marque",.4,-.1);P.halo(c,p[0],p[1],Y(c),0,4,28,3);P.shake(c,c.g,1.5,0,.3)})]});

/* 12 · structure */
DW.archetype("structure",{desc:"bâtiments, ponts, murs, installations",anims:[
 mk("construire",1.8,function(c){c.tl.fromTo(c.g,{scaleY:.05,svgOrigin:c.cx+" "+c.bb[3]},{scaleY:1,svgOrigin:c.cx+" "+c.bb[3],duration:1.5,ease:"power2.out"},0)}),
 mk("éclairer",1.2,function(c){var z=zr(c,"ecran",0,0,.5,.5);P.flash(c,z,Y(c),0,3)}),
 mk("fissurer",1.2,function(c){var p=zp(c,"marque",0,0),e=tmp(c,c.el("polyline",{points:[p[0],p[1]-24,p[0]+7,p[1]-8,p[0]-5,p[1]+4,p[0]+6,p[1]+22].join(" "),fill:"none",stroke:R(c),"stroke-width":3,"stroke-linecap":"round","stroke-linejoin":"round"}));P.fadeDraw(c,e,0);P.shake(c,c.g,2,.3,.3)}),
 mk("renforcer",1.2,function(c){var r=tmp(c,c.el("rect",{x:c.bb[0]+3,y:c.bb[1]+3,width:c.w-6,height:c.h-6,fill:"none",stroke:G(c),"stroke-width":3,rx:4}));P.fadeDraw(c,r,0);P.check(c,top(c)[0],top(c)[1],8,G(c),.5)})]});

/* 13 · signal */
DW.archetype("signal",{desc:"ondes, antennes, réseaux sans fil, alarmes",anims:[
 mk("émettre",1.6,function(c){var p=zp(c,"source",0,-.2);P.halo(c,p[0],p[1],c.cc("c"),0,6,Math.max(c.w,c.h)*.6,3)},true),
 mk("recevoir",1.2,function(c){var p=zp(c,"cible",0,0);P.halo(c,p[0],p[1],G(c),0,Math.max(c.w,c.h)*.5,4,2);P.check(c,top(c)[0],top(c)[1],7,G(c),.6)}),
 mk("brouiller",1.2,function(c){P.shake(c,c.g,3,0,.8);P.stamp(c,c.cx,c.cy,"~~~",R(c),.1)}),
 mk("couper",1,function(c){P.cross(c,c.cx,c.cy,Math.min(c.w,c.h)*.22,R(c),0);c.tl.to(c.g,{opacity:.45,duration:.3},.1)})]});

/* 14 · instrument */
DW.archetype("instrument",{desc:"cadrans, balances, compteurs, appareils de mesure",anims:[
 mk("mesurer",1.4,function(c){var z=zp(c,"aiguille",0,.1),r=(c.z("aiguille")||[0,0,c.w*.35])[2]||c.w*.35;P.needle(c,z[0],z[1],r,-140,-40,c.cc("w"),0,1.2)}),
 mk("dépasser la limite",1.4,function(c){var z=zp(c,"aiguille",0,.1),r=(c.z("aiguille")||[0,0,c.w*.35])[2]||c.w*.35;P.needle(c,z[0],z[1],r,-140,-8,R(c),0,.9);P.shake(c,c.g,2,.9,.3);P.stamp(c,top(c)[0],top(c)[1],"!",R(c),.9)}),
 mk("se stabiliser",1.6,function(c){var z=zp(c,"aiguille",0,.1),r=(c.z("aiguille")||[0,0,c.w*.35])[2]||c.w*.35;P.needle(c,z[0],z[1],r,-110,-90,G(c),0,1.5,"elastic.out(1,.4)")}),
 mk("calibrer",1.4,function(c){var z=zp(c,"aiguille",0,.1),r=(c.z("aiguille")||[0,0,c.w*.35])[2]||c.w*.35;P.needle(c,z[0],z[1],r,-140,-40,Y(c),0,.5);P.needle(c,z[0],z[1],r,-40,-100,Y(c),.5,.6);P.check(c,top(c)[0],top(c)[1],7,G(c),1.1)})]});

/* 15 · symbole */
DW.archetype("symbole",{desc:"icônes, coches, flèches, pictogrammes",anims:[
 mk("apparaître",.8,function(c){c.tl.fromTo(c.g,{scale:.2,opacity:0,svgOrigin:org(c)},{scale:1,opacity:1,svgOrigin:org(c),duration:.5,ease:"back.out(2)"},0)}),
 mk("pulser",1.4,function(c){c.tl.fromTo(c.g,{scale:1,svgOrigin:org(c)},{scale:1.12,svgOrigin:org(c),duration:.35,yoyo:true,repeat:3,ease:"sine.inOut"},0)},true),
 mk("valider",.9,function(c){P.halo(c,c.cx,c.cy,G(c),0,6,Math.max(c.w,c.h)*.7,2);P.check(c,top(c)[0],top(c)[1],8,G(c),.2)}),
 mk("barrer",.9,function(c){P.cross(c,c.cx,c.cy,Math.min(c.w,c.h)*.4,R(c),0)})]});

/* 16 · cellule */
DW.archetype("cellule",{desc:"cellules, neurones, microbes, éléments microscopiques",anims:[
 mk("se diviser",1.6,function(c){c.tl.to(c.g,{scaleX:1.35,svgOrigin:org(c),duration:.9,ease:"sine.inOut"},0);P.halo(c,c.cx,c.cy,G(c),.9,4,Math.max(c.w,c.h)*.5,1);c.tl.to(c.g,{scaleX:1,duration:.5},1.1)}),
 mk("s'activer",1.2,function(c){P.halo(c,c.cx,c.cy,Y(c),0,6,Math.max(c.w,c.h)*.55,3);P.pulse(c,c.g,1.05,.1)}),
 mk("transmettre",1.5,function(c){var a=zp(c,"source",-.4,0),b=zp(c,"cible",.4,0);P.travel(c,[[a[0],a[1]],[b[0],b[1]]],Y(c),0,1,3)},true),
 mk("mourir",1.4,function(c){c.tl.to(c.g,{opacity:.25,scale:.85,svgOrigin:org(c),duration:1.2},0);P.cross(c,c.cx,c.cy,Math.min(c.w,c.h)*.18,R(c),.8)})]});

/* 17 · astre-météo */
DW.archetype("astre-météo",{desc:"soleil, nuages, pluie, phénomènes",anims:[
 mk("se lever",2,function(c){c.tl.fromTo(c.g,{y:c.h*.7,opacity:.2},{y:0,opacity:1,duration:1.8,ease:"power2.out"},0)}),
 mk("briller",1.6,function(c){P.halo(c,c.cx,c.cy,Y(c),0,Math.min(c.w,c.h)*.3,Math.max(c.w,c.h)*.75,3);c.tl.to(c.g,{rotation:20,svgOrigin:org(c),duration:1.5,ease:"none"},0);c.tl.set(c.g,{rotation:0},1.6)},true),
 mk("se couvrir",1.4,function(c){c.tl.to(c.g,{opacity:.35,duration:1.2},0)}),
 mk("se coucher",2,function(c){c.tl.to(c.g,{y:c.h*.7,opacity:.2,duration:1.8,ease:"power2.in"},0);c.tl.to(c.g,{y:0,opacity:1,duration:.01},2)})]});

/* 18 · personne */
DW.archetype("personne",{desc:"personnages (toujours avec une cible : objet, interlocuteur ou bulle)",anims:[
 mk("parler",1.5,function(c){var p=zp(c,"marque",.4,-.4);P.dots(c,p[0],p[1],W(c),0);P.dots(c,p[0],p[1],W(c),.8)}),
 mk("pointer",1.2,function(c){c.tl.to(c.g,{rotation:4,svgOrigin:c.cx+" "+c.bb[3],duration:.25,yoyo:true,repeat:1},0);var p=zp(c,"cible",.7,0);P.halo(c,p[0],p[1],Y(c),.2,4,22,2)}),
 mk("réfléchir",1.6,function(c){var p=zp(c,"marque",.3,-.45);P.dots(c,p[0],p[1],Y(c),0);P.stamp(c,p[0]+22,p[1]-12,"?",Y(c),.9,26)}),
 mk("réagir",1,function(c){var t=top(c);c.tl.to(c.g,{y:-12,duration:.16,yoyo:true,repeat:1,ease:"power1.out"},0);P.stamp(c,t[0],t[1],"!",R(c),.1)})]});
})(typeof window!=="undefined"?window:globalThis);
