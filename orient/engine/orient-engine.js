/* Moteur ORIENT : lit window.LESSONS (fichiers lessons/*.js), CONFIG (config.js) et EXAM (exam.js) */
const COURSE=window.LESSONS.slice().sort((a,b)=>a.n-b.n),STEPS=[];COURSE.forEach(l=>{if(l.s){l.s.forEach(s=>STEPS.push({...s,L:l.n}));STEPS.push({id:"EXAM"+l.n,t:"Mini-examen",exam:1,L:l.n})}});
/* ===== MOTEUR ===== */
const C={w:"#f8fafc",d:"#94a3b8",y:"#fde047",c:"#38bdf8",g:"#4ade80",r:"#fb7185",v:"#c084fc"};
const SK={roughness:1,bowing:.8,strokeWidth:2,fillStyle:"hachure",hachureAngle:-36,hachureGap:7,fillWeight:.85};
let sd=1;const O=(c,f)=>({...SK,seed:sd++,stroke:C[c]||c,...(f?{fill:(C[c]||c)+"22"}:{})});
const $=i=>document.getElementById(i),svg=$("s"),rc=rough.svg(svg),chalk=$("chalk"),NS="http://www.w3.org/2000/svg";
const st={i:0,max:0,mute:false,pause:false,sp:0,sc:{},ex:[]};const SPD=[1,1.25,1.5],sp=()=>SPD[st.sp];
let run=0,cur=null,fishOff=false;const fc=new Map(),wait=ms=>new Promise(r=>setTimeout(r,ms));
const G=p=>{const g=document.createElementNS(NS,"g");p.appendChild(g);return g};
function T(p,x,y,s,c="w",z=19,a="middle"){const L=String(s).split("\n");let t;L.forEach((l,j)=>{t=document.createElementNS(NS,"text");[["x",x],["y",y+(j-(L.length-1)/2)*z*1.25],["text-anchor",a],["dominant-baseline","middle"],["font-family","'Patrick Hand',cursive"],["font-size",z],["fill",C[c]||c]].forEach(([k,v])=>t.setAttribute(k,v));t.textContent=l;p.appendChild(t)});return t}
function wrap(t,n){const L=[];let c="";t.split(/\s+/).forEach(w=>{const x=c?c+" "+w:w;if(x.length>n&&c){L.push(c);c=w}else c=x});c&&L.push(c);return L}
const sub=t=>$("sl").textContent=t,voice=t=>$("vs").textContent=t,paint=(b,c)=>b.querySelectorAll("path").forEach(p=>p.style.stroke=C[c]);
function shuf(n,s){let h=0;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;const a=[...Array(n).keys()];for(let i=n-1;i>0;i--){h=(h*1664525+1013904223)>>>0;const j=h%(i+1);[a[i],a[j]]=[a[j],a[i]]}if(a.every((v,i)=>v===i))a.push(a.shift());return a}
function btn(g,l,f){g.classList.add("n");g.setAttribute("role","button");g.setAttribute("tabindex",0);g.setAttribute("aria-label",l);g.onclick=f;g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}}
function op(r,a){const[k,...q]=a;if(k==="x"){[...r.children].slice(1).forEach(n=>n.remove());window.DW&&DW.reset();return}
const g=G(r),A=n=>g.appendChild(n);
switch(k){
case"dw":window.DW?DW.dessiner(g,q,{rc,C,SK,NS,T,gsap}):console.error("dw : bibliothèque de dessins absente");break;
case"t":T(g,q[0],q[1],q[2],q[3],q[4]);break;
case"b":{const[x,y,w,h,c,l]=q;A(rc.rectangle(x,y,w,h,O(c,1)));l&&T(g,x+w/2,y+h/2,l,"w",20);break}
case"o":{const[x,y,d,c,l]=q;A(rc.circle(x,y,d,O(c,1)));l&&T(g,x,y,l,"w",15);break}
case"a":{const[x1,y1,x2,y2,c]=q,n=Math.atan2(y2-y1,x2-x1);A(rc.line(x1,y1,x2,y2,O(c)));[-.5,.5].forEach(d=>A(rc.line(x2,y2,x2-12*Math.cos(n+d),y2-12*Math.sin(n+d),O(c))));break}
case"ln":A(rc.line(q[0],q[1],q[2],q[3],O(q[4])));break;
case"pc":{const[x,y,c]=q;A(rc.rectangle(x-60,y-45,120,80,O(c,1)));A(rc.line(x,y+35,x,y+52,O(c)));A(rc.line(x-32,y+52,x+32,y+52,O(c)));break}
case"ph":{const[x,y,c]=q;A(rc.rectangle(x-24,y-42,48,84,O(c,1)));A(rc.circle(x,y+31,7,O("w")));A(rc.line(x-8,y-33,x+8,y-33,O("w")));break}
case"f":{const[x,y,c]=q;A(rc.circle(x,y-38,30,O("w")));A(rc.polygon([[x-13,y-22],[x+13,y-22],[x+16,y+10],[x-16,y+10]],O(c,1)));A(rc.line(x-13,y-16,x-27,y+2,O("w")));A(rc.line(x+13,y-16,x+27,y+2,O("w")));A(rc.line(x-6,y+10,x-9,y+44,O("w")));A(rc.line(x+6,y+10,x+9,y+44,O("w")));break}
case"fo":{const[x,y,c,l]=q;A(rc.polygon([[x-42,y-24],[x-14,y-24],[x-6,y-13],[x+42,y-13],[x+42,y+26],[x-42,y+26]],O(c,1)));l&&T(g,x,y+46,l,c,16);break}
case"fi":{const[x,y,c,l]=q;A(rc.polygon([[x-26,y-34],[x+10,y-34],[x+26,y-18],[x+26,y+34],[x-26,y+34]],O(c,1)));A(rc.line(x+10,y-34,x+10,y-18,O(c)));A(rc.line(x+10,y-18,x+26,y-18,O(c)));l&&T(g,x,y+8,l,"w",13);break}
case"cl":{const[x,y,c]=q;A(rc.path(`M${x-45} ${y+25}C${x-80} ${y+25} ${x-75} ${y-12} ${x-42} ${y-8}C${x-40} ${y-48} ${x+12} ${y-52} ${x+20} ${y-20}C${x+50} ${y-38} ${x+78} ${y-4} ${x+48} ${y+12}C${x+66} ${y+30} ${x+44} ${y+32} ${x+32} ${y+25}Z`,O(c,1)));break}
case"ge":{const[x,y,c]=q;A(rc.circle(x,y,52,O(c,1)));A(rc.circle(x,y,20,O(c)));for(let i=0;i<8;i++){const n=i*Math.PI/4;A(rc.line(x+26*Math.cos(n),y+26*Math.sin(n),x+36*Math.cos(n),y+36*Math.sin(n),O(c)))}break}
case"ms":{const[x,y,h]=q,H=c=>({...O(c),fill:C[c],fillStyle:"solid"});A(rc.path(`M${x-34} ${y-6}C${x-34} ${y-62} ${x+34} ${y-62} ${x+34} ${y-6}L${x+34} ${y+32}C${x+34} ${y+74} ${x-34} ${y+74} ${x-34} ${y+32}Z`,O("c",1)));A(rc.line(x,y-52,x,y-6,O("w")));A(rc.line(x-34,y-6,x+34,y-6,O("w")));A(rc.rectangle(x-5,y-40,10,22,O("w")));
const hp={l:`M${x-34} ${y-6}C${x-34} ${y-40} ${x-20} ${y-56} ${x} ${y-58}L${x} ${y-6}Z`,r:`M${x+34} ${y-6}C${x+34} ${y-40} ${x+20} ${y-56} ${x} ${y-58}L${x} ${y-6}Z`}[h];
if(h==="m")A(rc.rectangle(x-5,y-40,10,22,H("y"))).setAttribute("data-b",1);else if(hp)A(rc.path(hp,H("y"))).setAttribute("data-b",1);break}
case"kb":KB(g,q[0],q[1],q[2],q[3]||[]);break;
case"tw":{const[x,y,c]=q;A(rc.rectangle(x-34,y-70,68,140,O(c,1)));A(rc.line(x-22,y-52,x+22,y-52,O("w")));A(rc.line(x-22,y-40,x+22,y-40,O("w")));A(rc.circle(x,y+30,14,O("y")));break}
case"mn":{const[x,y,c]=q;A(rc.rectangle(x-70,y-50,140,95,O(c,1)));A(rc.rectangle(x-62,y-42,124,79,O("w")));A(rc.line(x,y+45,x,y+62,O(c)));A(rc.line(x-30,y+62,x+30,y+62,O(c)));break}
case"w":A(rc.rectangle(60,372,840,66,O("v",1)));T(g,80,392,"Mot nouveau : "+q[0],"v",19,"start");T(g,80,420,q[1],"w",16,"start");break}
return g}
function pos(p,x,y){const m=p.getScreenCTM();if(!m)return;const q=new DOMPoint(x,y).matrixTransform(m);chalk.style.opacity=.9;chalk.style.left=q.x-2+"px";chalk.style.top=q.y-20+"px"}
function rev(g,me){return new Promise(res=>{const ps=[...g.querySelectorAll("path")],ts=[...g.querySelectorAll("text")];if(!ps.length&&!ts.length)return res();
ts.forEach(t=>t.style.opacity=0);ps.forEach(p=>{const l=p.getTotalLength();p.style.strokeDasharray=l;p.style.strokeDashoffset=l});
const tl=gsap.timeline({onComplete:()=>{chalk.style.opacity=0;g.querySelectorAll("[data-b]").forEach(z=>gsap.fromTo(z,{opacity:1},{opacity:.3,duration:.45,repeat:-1,yoyo:true}));res()}});
ps.forEach((p,i)=>{const l=p.getTotalLength();tl.to(p,{strokeDashoffset:0,duration:Math.min(.35,Math.max(.08,l/560/sp())),ease:"power2.out",onUpdate(){if(me!==run)return;try{const q=p.getPointAtLength(Math.max(0,l-parseFloat(p.style.strokeDashoffset)));pos(p,q.x,q.y)}catch(e){}}},i*.06)});
ts.forEach((t,i)=>tl.to(t,{opacity:1,duration:.25},Math.min(.2+i*.08,tl.duration()*.8)))})}
const E=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};let kq=0;
/* Animation : un écran qui démarre puis charge une page web */
function anim(r,[,k,x,y]){return new Promise(res=>{const g=G(r),X=x-62,Y=y-42,s=E("rect",{x:X,y:Y,width:124,height:79,fill:"#05070a"},g),t=E("text",{x,y:y-8,"text-anchor":"middle","font-size":14,"font-family":"'Patrick Hand',cursive",fill:C.w},g),pb=E("rect",{x:x-40,y:y+8,width:0,height:7,fill:C.c},g);t.textContent="Démarrage…";
gsap.timeline({onComplete:res}).from(s,{opacity:0,duration:.4}).to(pb,{attr:{width:80},duration:1.6,ease:"none"}).add(()=>{t.remove();pb.remove();s.setAttribute("fill","#e8f1fb");[[6,6,112,9,C.c],[6,21,70,6,"#94a3b8"],[6,31,90,6,"#94a3b8"],[6,41,50,28,C.g],[62,41,50,28,C.y]].forEach(([a,b,w,h,f],i)=>{const q=E("rect",{x:X+a,y:Y+b,width:w,height:h,fill:f},g);gsap.from(q,{opacity:0,duration:.4,delay:i*.25})})}).to({},{duration:1.8})})}
/* Clavier dessiné (AZERTY simplifié) : hl = touches en surbrillance, cb = rend les touches cliquables */
function KB(g,x,y,w,hl,cb){const u=w/11.8,P={};let d="";
["A Z E R T Y U I O P Retour:1.8","Q S D F G H J K L M Entrée:1.8","Maj:1.6 W X C V B N","Ctrl:1.6 Espace:5"].forEach((row,j)=>{let px=x+(j===1?.3*u:0);row.split(" ").forEach(k=>{const[l,f]=k.split(":"),kw=(+f||1)*u,py=y+j*u;P[l]=[px+1.5,py+1.5,kw-3,u-3];d+=`M${px+1.5} ${py+1.5}h${kw-3}v${u-3}h${-(kw-3)}Z`;px+=kw})});
g.appendChild(rc.path(d,O("c")));
for(const l in P){const[a,b,c2,h]=P[l],on=hl.includes(l);if(on)g.appendChild(rc.rectangle(a,b,c2,h,{...O("y"),fill:C.y,fillStyle:"solid"})).setAttribute("data-b",1);
T(g,a+c2/2,b+h/2,l,on?"#161306":"w",Math.min(u*.36,l.length>3?u*.24:u*.4));
if(cb){const z=E("rect",{x:a,y:b,width:c2,height:h,fill:"transparent"},g);btn(z,l,()=>cb(l))}}return P}
/* Images Wikimedia Commons : ["im",x,y,w,h,"mots-clés EN",[dessin de secours]] ; si l'image échoue, le dessin de secours s'affiche (jamais de cadre vide) */
const wc=new Map();
function wiki(q){if(!wc.has(q))wc.set(q,Promise.race([fetch("https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch="+encodeURIComponent(q+" filetype:bitmap")+"&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=640&format=json&origin=*").then(r=>r.json()).then(d=>{const ps=Object.values(d.query?d.query.pages:{}).sort((a,b)=>a.index-b.index);for(const p of ps){const i=p.imageinfo&&p.imageinfo[0];if(i&&/image\/(jpeg|png)/.test(i.mime)){const m=i.extmetadata||{},v=k=>m[k]?m[k].value.replace(/<[^>]+>/g,"").trim():"";return{u:i.thumburl||i.url,c:(v("Artist")||"auteur inconnu").slice(0,40)+" · "+v("LicenseShortName")+" · Wikimedia Commons"}}}return null}),wait(5000).then(()=>null)]).catch(()=>null));return wc.get(q)}
async function img(r,[,x,y,w,h,q,fb]){const g=G(r),m=await wiki(q);let ok=false;
if(m)ok=await new Promise(res=>{const p=new Image();p.onload=()=>res(true);p.onerror=()=>res(false);p.src=m.u;setTimeout(()=>res(false),6000)});
if(ok){const im=document.createElementNS(NS,"image");im.setAttribute("href",m.u);[["x",x],["y",y],["width",w],["height",h],["preserveAspectRatio","xMidYMid meet"]].forEach(([k,v])=>im.setAttribute(k,v));g.appendChild(im);gsap.from(im,{opacity:0,duration:.6});g.appendChild(rc.rectangle(x,y,w,h,O("w")));T(g,x+w/2,y+h+14,m.c,"d",12)}
else(fb||[]).forEach(a=>op(g,a));return g}
async function draw(r,ops,me){if(window.DW)ops=DW.deplier(ops);for(const a of ops){if(me!==run)return;const g=a[0]==="im"?await img(r,a):a[0]==="an"?(await anim(r,a),null):a[0]==="da"?(await(window.DW?DW.animer(a,{rc,C,SK,NS,T,gsap}):0),null):op(r,a);if(me!==run)return;if(g)await rev(g,me)}}

/* Voix : Fish Audio si clé valide, sinon synthèse vocale du navigateur */
function key(){try{return CONFIG.FISH_API_KEY||localStorage.getItem("orient_fish_key")||""}catch(e){return CONFIG.FISH_API_KEY}}
function fish(t){if(st.mute||fishOff||!key())return Promise.resolve(null);
if(!fc.has(t))fc.set(t,fetch("https://api.fish.audio/v1/tts",{method:"POST",headers:{Authorization:"Bearer "+key(),"Content-Type":"application/json",model:CONFIG.FISH_MODEL},body:JSON.stringify({text:t,format:"mp3",...(CONFIG.FISH_VOICE_ID?{reference_id:CONFIG.FISH_VOICE_ID}:{})})}).then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>(voice("Voix : Fish Audio"),URL.createObjectURL(b))).catch(()=>{fishOff=true;voice("Voix : navigateur (Fish Audio indisponible)");return null}));
return fc.get(t)}
async function tick(ms,me){let e=0;while(e<ms&&me===run){await wait(50);if(!st.pause)e+=50}}
function stopAudio(){if(cur){cur.pause();cur.dispatchEvent(new Event("ended"));cur=null}try{speechSynthesis.cancel()}catch(e){}}
async function say(t,me){if(st.mute)return tick(Math.max(2500,t.length*55/sp()),me);
const u=await fish(t);if(me!==run)return;
if(u)return new Promise(res=>{const a=cur=new Audio(u);a.playbackRate=sp();a.onended=a.onerror=res;a.play().catch(res);if(st.pause)a.pause()});
if(!("speechSynthesis"in window))return tick(Math.max(2500,t.length*55/sp()),me);
if(!fishOff)voice("Voix : navigateur");
return new Promise(res=>{const z=new SpeechSynthesisUtterance(t),v=speechSynthesis.getVoices().find(v=>/^fr/i.test(v.lang));z.lang="fr-FR";if(v)z.voice=v;z.rate=sp()*1.02;z.onend=z.onerror=res;speechSynthesis.speak(z);setTimeout(res,Math.max(7000,t.length*90/sp()))})}

/* Contrôle interactif : chaque réponse alimente la note */
async function check(c,id,me,ex,title){svg.innerHTML="";sd=500;const r=G(svg),fg=G(r),bx={};
T(G(r),480,34,title||"À toi de jouer !","y",24);wrap(c.q,58).forEach((l,j)=>T(r,480,74+j*26,l,"w",21));
const m=(t,col,v)=>{fg.innerHTML="";wrap(t,100).forEach((l,j)=>T(fg,480,436+j*22,l,col,17));sub(t);return v?say(t,me):Promise.resolve()};
let tr=0,done=0,res;const P=new Promise(z=>res=z),got=[];
let off=()=>{};const fin=pts=>{done=1;off();return m((pts?"":"La bonne réponse est en vert. ")+c.k,pts?"g":"y",1).then(()=>wait(800)).then(()=>res(pts))};
const X={
slot(){const n=c.items.length,S=c.slots.length,sw=Math.min(260,(860-(S-1)*20)/S),x0=480-(S*sw+(S-1)*20)/2,cnt=Array(S).fill(0),W=Math.min(150,740/n-8);let sel=null,placed=0;
const sl=c.slots.map((l,k)=>{const x=x0+k*(sw+20),g=G(r);g.appendChild(rc.rectangle(x,120,sw,190,O("c",1)));T(g,x+sw/2,138,l,"c",19);g.onclick=()=>sel&&drop(sel,k);return{x}});
const mv=(s,x,y)=>{s.x=x;s.y=y;s.g.setAttribute("transform",`translate(${x},${y})`)},put=(s,k)=>{mv(s,sl[k].x+(sw-W)/2,158+cnt[k]++*46);s.lock=1;paint(s.b,"g")};
const drop=(s,k)=>{if(done||s.lock)return;sel=null;paint(s.b,"y");if(k<0)return mv(s,s.hx,s.hy);
if(c.m[s.i]===k){put(s,k);if(++placed===n)fin(tr?.5:1)}
else{tr++;paint(s.b,"r");setTimeout(()=>s.lock||paint(s.b,"y"),700);mv(s,s.hx,s.hy);if(tr>=4){its.forEach(z=>z.lock||put(z,c.m[z.i]));fin(0)}else m("Pas dans cette case. Indice : "+c.h[Math.min(tr-1,1)])}};
const its=shuf(n,id).map((it,k)=>{const g=G(r),b=rc.rectangle(0,0,W,40,O("y",1)),s={i:it,g,b,hx:110+k*(740/n),hy:345};g.appendChild(b);T(g,W/2,20,c.items[it],"w",16);g.style.touchAction="none";g.style.cursor="grab";mv(s,s.hx,s.hy);
let dx=0,dy=0,mvd=0;const P=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
g.onpointerdown=e=>{if(done||s.lock)return;g.setPointerCapture(e.pointerId);const p=P(e);dx=p.x-s.x;dy=p.y-s.y;mvd=0;sel=s;paint(b,"c")};
g.onpointermove=e=>{if(!g.hasPointerCapture(e.pointerId))return;const p=P(e);mvd=1;mv(s,p.x-dx,p.y-dy)};
g.onpointerup=e=>{if(!mvd)return;const p=P(e);drop(s,sl.findIndex(z=>p.x>z.x&&p.x<z.x+sw&&p.y>120&&p.y<310))};return s})},
link(){const n=c.L.length;let sel=-1,ok=0;const lb=[],rb=[];
c.L.forEach((l,i)=>{const y=126+i*70,g=G(r),b=rc.rectangle(110,y,300,54,O("c",1));g.appendChild(b);T(g,260,y+27,l,"w",19);lb[i]={b,y};btn(g,l,()=>{if(done||lb[i].d)return;sel=i;lb.forEach(z=>z.d||paint(z.b,"c"));paint(b,"y")})});
shuf(n,id).forEach((ri,k)=>{const y=126+k*70,g=G(r),b=rc.rectangle(550,y,300,54,O("c",1));g.appendChild(b);T(g,700,y+27,c.R[ri],"w",19);rb[ri]={b,y};btn(g,c.R[ri],()=>{if(done||sel<0||rb[ri].d)return;
if(c.m[sel]===ri){op(r,["a",410,lb[sel].y+27,550,y+27,"g"]);paint(lb[sel].b,"g");paint(b,"g");lb[sel].d=rb[ri].d=1;sel=-1;if(++ok===n)fin(tr?.5:1)}
else{tr++;paint(b,"r");setTimeout(()=>rb[ri].d||paint(b,"c"),600);if(tr>=4){c.L.forEach((_,i)=>lb[i].d||op(r,["a",410,lb[i].y+27,550,rb[c.m[i]].y+27,"g"]));fin(0)}else m("Ce n'est pas le bon lien. Indice : "+c.h[Math.min(tr-1,1)])}})})},
keys(){kq=1;const g=G(r),need=c.keys,pr=new Set(),mk={Control:"Ctrl",Shift:"Maj",Enter:"Entrée",Backspace:"Retour"," ":"Espace"},P=KB(g,90,120,780,[],l=>press(l)),hi=k=>g.appendChild(rc.rectangle(...P[k],{...O("g"),fill:C.g+"88",fillStyle:"solid"}));
function press(k){if(done)return;if(!need.includes(k)){tr++;pr.clear();if(tr>=3){need.forEach(hi);fin(0)}else m("Ce n'est pas la bonne touche. Indice : "+c.h[Math.min(tr-1,1)]);return}pr.add(k);hi(k);if(need.every(z=>pr.has(z)))fin(tr?.5:1)}
const kd=e=>{const k=mk[e.key]||(e.key.length===1?e.key.toUpperCase():"");if(!k||e.repeat)return;e.preventDefault();press(k)};document.addEventListener("keydown",kd);off=()=>{document.removeEventListener("keydown",kd);kq=0}}};
if(c.t)X[c.t]();else if(c.o)shuf(c.o.length,id).forEach((oi,k)=>{const y=126+k*76,g=G(r),b=rc.rectangle(110,y,740,62,O("c",1));g.appendChild(b);T(g,480,y+31,c.o[oi],"w",20);bx[oi]=b;
btn(g,c.o[oi],()=>{if(done)return;tr++;const ok=oi===c.a;paint(b,ok?"g":"r");
if(ex||ok||tr>=3){paint(bx[c.a],"g");fin(ok?(tr===1?1:.5):0)}else m((c.f&&c.f[oi]?c.f[oi]+" ":"")+"Indice : "+c.h[tr-1])})});
else shuf(c.i.length,id).forEach((ii,k)=>{const y=122+k*66,g=G(r),b=rc.rectangle(110,y,740,54,O("c",1));g.appendChild(b);T(g,480,y+27,c.i[ii],"w",20);bx[ii]=b;
btn(g,c.i[ii],()=>{if(done||got.includes(ii))return;
if(ii===got.length){got.push(ii);paint(b,"g");T(g,134,y+27,got.length+".","g",22);if(got.length===c.i.length)fin(tr?.5:1)}
else{tr++;paint(b,"r");setTimeout(()=>paint(b,"c"),700);if(tr>=3){c.i.forEach((_,j)=>paint(bx[j],"g"));fin(0)}else m("Pas encore. Indice : "+c.h[Math.min(tr-1,1)])}})});
await rev(r,me);return P}

function bt(r,x,y,w,h,l,c,f){const g=G(r);g.appendChild(rc.rectangle(x,y,w,h,O(c,1)));T(g,x+w/2,y+h/2,l,c,19);btn(g,l,f)}
function reset(){st.sc={};st.max=0;play(0)}
async function exam(me){const L=STEPS[st.i].L,Q=EXAM.filter(q=>q.ref.includes("-L0"+L+"-")),S=STEPS.filter(s=>s.L===L&&s.c),ex=[];let ok=0;
for(const[n,q]of Q.entries()){const p=await check(q,"X"+L+n,me,1,`Mini-examen leçon ${L} · question ${n+1} / ${Q.length}`);if(me!==run)return;ex.push([q.ref,p]);ok+=p}
svg.innerHTML="";sd=900;const r=G(svg),I=100*S.reduce((a,s)=>a+(st.sc[s.id]||0),0)/S.length,E=100*ok/Q.length,F=Math.round(CONFIG.W_INT*I+CONFIG.W_EXAM*E),pass=F>=CONFIG.PASS,weak=S.filter(s=>(st.sc[s.id]||0)<1||ex.some(([f,p])=>f===s.id&&!p)),first=STEPS.findIndex(s=>s.L===L),nxt=STEPS.findIndex(s=>s.L>L);
T(r,480,36,`Bilan de la leçon ${L}`,"y",26);T(r,480,90,`Interactions : ${Math.round(I)} %   ·   Mini-examen : ${Math.round(E)} %`,"w",22);
T(r,480,130,`Note : ${F} %  (interactions ${CONFIG.W_INT*100} % + examen ${CONFIG.W_EXAM*100} % · seuil ${CONFIG.PASS} %)`,"c",17);
T(r,480,185,pass?"Leçon validée.":"À reprendre : il reste des points à consolider.",pass?"g":"r",24);
if(weak.length)wrap("À revoir : "+weak.map(s=>s.t).join(" · "),70).forEach((l,j)=>T(r,480,235+j*26,l,"w",19));
if(pass&&nxt>=0)st.max=Math.max(st.max,nxt);
if(pass){bt(r,120,330,340,56,"Rejouer cette leçon","c",()=>play(first));if(nxt>=0)bt(r,500,330,340,56,"Leçon suivante","g",()=>play(nxt));else T(r,670,358,"Prochaine leçon : à venir","d",20)}
else{bt(r,100,330,380,56,"Revoir les points faibles","y",()=>play(weak.length?STEPS.indexOf(weak[0]):first));bt(r,520,330,340,56,"Reprendre la leçon","c",()=>play(first))}
sub(pass?"Leçon validée.":"Leçon à reprendre.");ui();await rev(r,me)}
async function play(i){i=Math.max(0,Math.min(STEPS.length-1,i));const me=++run;st.i=i;stopAudio();window.DW&&DW.reset();gsap.globalTimeline.clear();chalk.style.opacity=0;ui();const s=STEPS[i];svg.innerHTML="";sd=1;
if(s.exam)return exam(me);
const r=G(svg);T(G(r),480,34,s.t,"y",24);s.b.forEach(b=>fish(b.s));
for(const b of s.b){if(me!==run)return;sub(b.s);await Promise.all([draw(r,b.d,me),say(b.s,me)])}
if(me!==run)return;const p=await check(s.c,s.id,me,0);if(me!==run)return;
st.sc[s.id]=Math.max(st.sc[s.id]||0,p);st.max=Math.max(st.max,i+1);ui();await wait(400);if(me===run)play(i+1)}

function ui(){$("pg").style.width=(st.i+1)/STEPS.length*100+"%";document.querySelectorAll(".ti[data-i]").forEach(b=>{const k=+b.dataset.i;b.disabled=CONFIG.LOCK&&k>st.max;b.setAttribute("aria-current",k===st.i)});$("bn").disabled=CONFIG.LOCK&&st.i+1>st.max;$("bp").disabled=st.i===0}
$("toc").innerHTML=STEPS.map((s,i)=>`<button class="ti" data-i="${i}">L${s.L} · ${s.t}</button>`).join("")+COURSE.filter(l=>!l.s).map(l=>`<button class="ti" disabled>L${l.n} · ${l.t} (à venir)</button>`).join("");
$("toc").onclick=e=>{const b=e.target.closest(".ti[data-i]");if(b&&!b.disabled)play(+b.dataset.i)};
function start(a){st.mute=!a;$("ba").setAttribute("aria-pressed",String(a));const k=$("key").value.trim();if(k){try{localStorage.setItem("orient_fish_key",k)}catch(e){}}
$("gate").style.display="none";voice(key()?"Voix : Fish Audio (si disponible)":"Voix : navigateur");play(0)}
$("go").onclick=()=>start(true);$("gs").onclick=()=>start(false);
$("bz").onclick=()=>{st.pause=!st.pause;gsap.globalTimeline.paused(st.pause);if(cur)st.pause?cur.pause():cur.play();try{st.pause?speechSynthesis.pause():speechSynthesis.resume()}catch(e){}$("bz").textContent=st.pause?"Lecture":"Pause"};
$("bp").onclick=()=>play(st.i-1);$("bn").onclick=()=>play(st.i+1);
$("ba").onclick=e=>{st.mute=!st.mute;e.currentTarget.setAttribute("aria-pressed",String(!st.mute));play(st.i)};
$("bc").onclick=e=>{const on=e.currentTarget.getAttribute("aria-pressed")!=="true";e.currentTarget.setAttribute("aria-pressed",String(on));$("sbx").classList.toggle("off",!on)};
$("bv").onclick=e=>{st.sp=(st.sp+1)%3;e.currentTarget.textContent="Vitesse "+String(sp()).replace(".",",")+"×";if(cur)cur.playbackRate=sp()};
document.addEventListener("keydown",e=>{if(e.code==="Space"&&!kq&&!e.target.closest("button,input,[role=button]")&&$("gate").style.display==="none"){e.preventDefault();$("bz").click()}});
ui();
