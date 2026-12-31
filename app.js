{
const NOM='Brouhaha'; // nom provisoire de l'application
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'),view=$('#view'),drain=$('#drain'),dlg=$('#dlg');
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const rnd=(a,b)=>a+Math.random()*(b-a),ri=n=>Math.floor(Math.random()*n),pick=a=>a[ri(a.length)];
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=ri(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const an=(v,u)=>u=='année'?String(v):nf(v);
const et=(a,x,i,l)=>a+(i==l.length-1?' et ':', ')+x;
const nf=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:1});
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^(l'|l’|le |la |les |un |une |des |du |de la )/,'').replace(/[^a-z0-9]/g,'');
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=c}return p[b.length]};
const same=(t,l)=>{t=norm(t);return t.length>1&&l.some(x=>{x=norm(x);return x==t||(x.length>4&&lev(x,t)<2)})};
const IC={back:'<path d="M15 5l-7 7 7 7"/>',x:'<path d="M5 5l14 14M19 5L5 19"/>',ok:'<path d="M4 13l5 5L20 6"/>'};
// titre dont les lettres rient, comme le « haha » de l'accueil
const rit=t=>`<span class="rit" aria-hidden="true">${t.split(' ').map((m,j)=>`<span>${[...m].map((c,i)=>`<i style="animation-delay:-${(((i+j)%2)*1.2+.1*i).toFixed(1)}s">${esc(c)}</i>`).join('')}</span>`).join(' ')}</span>`;
const ico=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- état ---------- */
const LISTE=[0,1,2,3,12,10,5,6,11,7,8,9]; // jeux proposés, dans l'ordre ; le n° 4 (Qui de nous ?) a été retiré, les numéros des autres ne changent pas
const BASE=[{n:'Maëlig',s:1,f:2,c:0},{n:'Camille',s:0,f:0,c:1},{n:'Guillaume',s:4,f:5,c:2},{n:'Léa',s:2,f:3,c:3},{n:'Gauthier',s:6,f:1,c:4}]; // la petite foule de l'accueil
const V='2',MAX=8; // V : à augmenter quand les questions ou les échanges changent, pour que tous les téléphones se mettent à jour
const fresh=()=>({room:null,P:[],me:-1,host:0,hist:[],mode:'libre',skip:[],fete:'',card:0});
// S : la partie. PH : l'écran que tout le monde regarde, décidé par l'hôte. H : le jeu en cours, côté hôte. G : le jeu en cours, affiché ici. MR : ma réponse.
let S=fresh(),G=null,H=null,PH=null,draft=null,scr='home',hote=false,EP=0,MR=null,PROF=null,CODE='',MONTRE='';
const KEY='brouhaha-partie-1',copie=x=>x==null?x:JSON.parse(JSON.stringify(x));
const me=()=>S.me,nm=i=>i==S.me?'Toi':esc(S.P[i].n),real=i=>esc(S.P[i]?.n??''),ava=(i,l)=>av(S.P[i],l);
const J=()=>G?.in||S.P.map((_,p)=>p);
const pack=()=>({r:S.room,P:S.P.map(p=>[p.id,p.n,p.s,p.f,p.c]),H:S.hist.map(h=>[h.g,h.s,h.in]),m:S.mode,k:S.skip,f:S.fete,h:S.host});
const deplie=d=>{S={...fresh(),card:S.card,room:d.r,P:d.P.map(([id,n,s,f,c])=>({id,n,s:s|0,f:f|0,c:c|0})),hist:d.H.map(([g,s,qui])=>({g,s,in:qui,rk:ranking(s,qui)})),mode:d.m,skip:d.k,fete:d.f,host:d.h};S.me=S.P.findIndex(p=>p.id==NET.pid)};
const save=()=>{try{CODE?STOCK.setItem(KEY,JSON.stringify({hote,EP,CODE,PROF,MR,PH,H,S:S.room?pack():null,d:Date.now()})):STOCK.removeItem(KEY)}catch{}};
const pub=()=>{if(hote){NET.dire({h:{ep:EP,v:V,S:pack(),PH,H}})}save()};

/* ---------- liaison entre téléphones ---------- */
const ici=p=>p==S.me||NET.la(S.P[p]?.id);
const chef=()=>{let b=null;NET.pairs().forEach((x,id)=>{const h=x.e.h;if(x.la&&h&&h.S&&h.PH&&(!b||h.ep>b.e.h.ep||h.ep==b.e.h.ep&&id<b.id))b={...x,id}});return b};
const rep=p=>{const r=p==S.me?MR:NET.pairs().get(S.P[p]?.id)?.e.r;return r&&PH&&r.k==PH.n?r:null};
// j'envoie ma réponse ; f = 1 quand elle est définitive
const repond=(v,f=1,b=0)=>{MR={k:PH.n,v,f,b};NET.dire({r:MR});save();suivi()};
function phase(t,g=null,x=null){if(!hote)return;PH={n:(PH?.n||0)+1,t,G:g,x,t0:Date.now()};pub();MONTRE=EP+':'+PH.n+':'+S.me;montre(0)}
function recu(id){
 const o=chef();
 if(hote&&o&&o.e.h.ep>EP){hote=false;NET.dire({h:null,prof:PROF});toast(`${esc(o.e.h.S.P[o.e.h.S.h]?.[1]||'')} a pris le relais`)}
 if(hote)accueillir();else if(o)suivre(o);
 if(['lobby','salon'].includes(scr))rafraichir();
 suivi()}
function accueillir(){let ch=false;NET.pairs().forEach((x,id)=>{const f=x.e.prof;if(!x.la||!f||x.e.h)return;const p={id,n:String(f.n||'').trim().slice(0,14)||'Mystère',s:Math.abs(f.s|0)%8,f:Math.abs(f.f|0)%6,c:Math.abs(f.c|0)%8};
  let i=S.P.findIndex(q=>q.id==id);const libre=(k)=>{if(S.P.some((q,j)=>j!=k&&q.c==p.c))p.c=[0,1,2,3,4,5,6,7].find(c=>!S.P.some((q,j)=>j!=k&&q.c==c))??p.c};
  if(i>=0){const q=S.P[i];if(q.v===x.e.prof.v)return;q.v=f.v;libre(i);if(q.n==p.n&&q.s==p.s&&q.f==p.f&&q.c==p.c)return;S.P[i]={...p,v:f.v};ch=true;return}
  // même prénom, autre navigateur : la personne reprend sa place et ses points
  i=S.P.findIndex((q,k)=>k!=S.me&&q.n.toLowerCase()==p.n.toLowerCase()&&!NET.la(q.id));
  if(i>=0){libre(i);S.P[i]={...p,v:f.v}}else if(S.P.length<MAX){libre(-1);S.P.push({...p,v:f.v})}else return;ch=true;toast(`${esc(p.n)} est là`)});
 if(ch){pub();rafraichir()}}
function suivre(x){const h=x.e.h;
 if(h.v!=V){let k;try{k=sessionStorage.getItem('bh-maj');sessionStorage.setItem('bh-maj',h.v)}catch{}if(k!=h.v)location.reload();else toast('Ferme et rouvre l’appli pour la mettre à jour');return}
 const av0=JSON.stringify([pack(),S.me]);deplie(h.S);EP=h.ep;H=copie(h.H);
 if(!PROF){if(scr!='profil')prof(neuf());return}
 if(S.me<0){NET.dire({prof:PROF});if(scr!='attente')attente(S.P.length>=MAX?'La partie est complète':'Tu entres dans le salon…');return}
 const k=EP+':'+h.PH.n+':'+S.me;
 if(MONTRE!=k){MONTRE=k;PH=copie(h.PH);montre((x.t-PH.t0)/1000)}
 else if(JSON.stringify(PH.x)!=JSON.stringify(h.PH.x)){PH.x=copie(h.PH.x);G?.maj?.()}
 else if(JSON.stringify([pack(),S.me])!=av0)rafraichir();
 save()}
function rafraichir(){if(!dlg.hidden&&scr=='menu')return;const f={lobby,salon:A.salon,menu:A.menu,rank:()=>A.rank(RK)}[scr];if(!f)return;const y=$('.v')?.scrollTop||0;f();const v=$('.v');if(v)v.scrollTop=y}
const attente=t=>{put(`<div class="v" style="justify-content:center"><div class="hold">${PROF?`<span>${av(PROF,1)}</span>`:''}<h1>${t}</h1><p id="wt"></p></div></div><div class="foot"><button class="ln" data-a="home">Revenir à l’accueil</button></div>`,null,'attente')};
// qui a répondu ; l'hôte clôt la question dès que tout le monde (encore connecté) a terminé
function suivi(){if(!G||!PH||!['jeu','vote'].includes(PH.t)||scr!='jeu')return;G.in.forEach(p=>{const r=rep(p);if(r){if(r.f)done(p);G.vif?.(p,r)}});
 if(hote&&!G.libre&&!G.fini&&G.in.every(p=>rep(p)?.f||!ici(p))&&G.in.some(p=>rep(p)?.f)){G.fini=1;later(finHote,650)}}
const temps=()=>{G.tard?.();G.clos=1;$('.v')?.classList.add('clos');if(hote)later(finHote,1100)};
const fige=b=>{const o=b.parentNode;b.classList.add('me');o.classList.add('lock');$$('button',o).forEach(x=>x.disabled=true)};

/* ---------- écrans communs ---------- */
const VUE={lobby(){lobby()},menu(){A.menu()},rules(){if(G.g==7)VIG.charge();vRegles()},cd(){compte()},
 jeu(){G.q=BANK[G.g][G.qi];vu(G.q);avecGraine(G.seed,()=>RUN[G.g].play(G.q));if(rep(me())?.f)$('.v').classList.add('clos')},
 vote(){G.q=BANK[G.g][G.qi];RUN[G.g].vote(G.q);if(rep(me())?.f)$('.v').classList.add('clos')},
 corr(){G.q=BANK[G.g][G.qi];if(!G.joue){avecGraine(G.seed,()=>RUN[G.g].play(G.q));Object.assign(G,copie(PH.G))}RUN[G.g].corr(G.q)},
 pts(){vPoints()},bombe(){vBombe()},boum(){vBoum()},res(){vResultat()},final(){vFinal()}};
function montre(s){shut();const p=PH,t=p.t;
 if(p.G){const suite=G?.joue&&G.qk==p.G.qk&&t!='jeu',o=suite?G:{};if(suite){delete G.fini;delete G.clos;delete G.tard;delete G.vif;delete G.maj;delete G.fh}G=Object.assign(o,copie(p.G));if(t=='jeu')G.joue=1;G.dn=[]}else G=null;
 if(G?.in&&!G.in.includes(S.me)&&t!='res')return attente('Un jeu est en cours'),void($('#wt').textContent='Tu entres dès le prochain.');
 EL=Math.max(0,s||0)*1000;try{VUE[t]()}finally{EL=0}
 suivi()}

/* ---------- meneur de jeu (téléphone de l'hôte) ---------- */
const base=()=>({g:H.g,n:H.n,i:H.i,L:H.qs.length,in:H.in,qi:H.qs[H.i],seed:H.seed,qk:H.qk});
function lancer(g,n,th){if(g==7)VIG.charge();G={g,n,th};const l=tirage(g==9?12:g==11?1:n);H={g,n,th,qs:l.map(q=>BANK[g].indexOf(q)),i:0,in:J().filter(ici),tot:S.P.map(()=>0),trap:S.P.map(()=>0),flair:S.P.map(()=>0)};
 if(g==9&&H.in.length<2)return toast('Il faut au moins deux joueurs pour la bombe');phase('cd',{g,in:H.in})}
function manche(){H.seed=ri(1e9);H.qk=Date.now().toString(36);if(H.g==9)return bombe0();phase('jeu',base(),H.g==11?[]:null)}
function finHote(){if(!hote||!G||G.fh||!['jeu','vote'].includes(PH.t))return;G.fh=1;const n=S.P.length,g=G.g,mem=g==11;
 if(!mem){G.a=Array(n).fill(null);G.b=Array(n).fill(0);G.in.forEach(p=>{const r=rep(p);if(r){G.a[p]=r.v??null;G.b[p]=r.b||0}})}
 G.rp=Array(n).fill(0);
 if(g==2&&PH.t=='jeu'){const q=G.q,l=[{t:q.a,by:-1},...G.in.filter(p=>G.a[p]).map(p=>({t:String(G.a[p]).slice(0,60),by:p}))];mix(q.f).forEach(t=>{if(l.length<4&&!l.some(x=>same(t,[x.t])))l.push({t,by:-2})});return phase('vote',{...base(),ps:mix(l)})}
 G.trap=H.trap;G.flair=H.flair;RUN[g].score(G.q);G.in.forEach(p=>H.tot[p]=(H.tot[p]||0)+G.rp[p]);
 const o={};['a','b','rp','ps','or','ct','won','trap','flair'].forEach(k=>{if(G[k]!==undefined)o[k]=G[k]});phase('corr',{...base(),...o,tot:H.tot})}
const hb=(a,t,o='',v='')=>hote?bt(a,t,o,v):`<p class="ver ctr">${real(S.host)} lance la suite</p>`;

/* ---------- horloge de jeu ---------- */
let now=0,last=Date.now(),Q=[],chr=null,EL=0;
const later=(f,ms)=>Q.push({t:now+ms-EL,f});
const stop=()=>{Q=[];chr=null;drain.style.transform='scaleY(0)'};
const chrono=(s,f)=>chr={a:now-EL,s,f,k:-1};
const left=()=>chr?Math.max(0,Math.min(chr.s,chr.s-(now-chr.a)/1000)):0;
setInterval(()=>{const t=Date.now(),d=Math.max(0,t-last);last=t;
 now+=d;const due=Q.filter(x=>x.t<=now).sort((a,b)=>a.t-b.t);if(due.length){Q=Q.filter(x=>x.t>now);const ref=Q;for(const x of due){x.f();if(Q!==ref)break}}
 if(chr){const l=left();drain.style.transform=`scaleY(${1-l/chr.s})`;const k=Math.ceil(l),e=$('#sec');if(e&&k!=chr.k){chr.k=k;e.textContent=k;e.classList.toggle('hot',k<6)}if(l<=0){const f=chr.f;chr=null;f()}}},50);

/* ---------- affichage ---------- */
const paint=g=>{app.classList.toggle('enjeu',g!=null);const v=['--bg','--fg','--btn','--btnk','--tile','--tilek'];v.forEach((k,i)=>g==null?app.style.removeProperty(k):app.style.setProperty(k,GAMES[g].col[i]))};
const put=(h,g=null,name='')=>{stop();paint(g);view.innerHTML=h;scr=name;noConf();const f=$('h1,.q',view);if(f){f.tabIndex=-1;f.style.outline='none';f.focus({preventScroll:true})}};
const bt=(a,t,o='',v='')=>`<button class="bt ${o}" data-a="${a}" data-v="${v}">${t}</button>`;
const top=(a,t='',r='')=>`<div class="top"><button class="ic" data-a="${a}" aria-label="Retour">${ico('back')}</button><b class="sp">${t}</b>${r}</div>`;
const nav=c=>`<nav class="nav">${[['menu','Jeux'],['rank','Classement'],['salon','Salon']].map(([a,t])=>`<button data-a="${a}" ${a==c?'aria-current="page"':''}>${t}</button>`).join('')}</nav>`;
let tt;const toast=t=>{const e=$('#tst');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600)};
const ask=h=>{dlg.innerHTML=`<div role="dialog" aria-modal="true">${h}</div>`;dlg.hidden=false;$('button',dlg)?.focus({preventScroll:true})};
const shut=()=>{dlg.hidden=true;dlg.innerHTML=''};
const card=i=>{const c=GAMES[i].col;return `--b:${c[0]};--f:${c[1]};--bb:${c[2]};--bk:${c[3]}`};
const qr=t=>{try{const q=qrcode(0,'M');q.addData(t);q.make();return q.createSvgTag({cellSize:4,margin:0,scalable:true}).replace(/#?(black|000000)/g,'#2a0718').replace('fill="white"','fill="none"')}catch{return ''}};

/* ---------- classement général ---------- */
const BAR=[100,75,50,25,10];
const pointsFor=(r,n)=>{if(n<=1)return 100;const x=r/(n-1)*4,i=Math.floor(x);return Math.round(i>=4?10:BAR[i]+(BAR[i+1]-BAR[i])*(x-i))};
function ranking(sc,qui=J()){const o=qui.map(p=>({p,s:sc[p]||0})).sort((a,b)=>b.s-a.s),n=o.length;
 for(let i=0;i<n;){let j=i;while(j<n&&o[j].s==o[i].s)j++;let m=0;for(let k=i;k<j;k++)m+=pointsFor(k,n);for(let k=i;k<j;k++){o[k].r=i+1;o[k].g=m/(j-i)}i=j}return o}
const general=()=>{const t=S.P.map((_,p)=>({p,s:0,w:0,h:[]}));S.hist.forEach(h=>h.rk.forEach(x=>{const e=t[x.p];e.s+=x.g;e.w+=x.r==1;e.h.push({g:h.g,r:x.r,pt:x.g})}));
 t.sort((a,b)=>b.s-a.s||b.w-a.w);t.forEach((e,i)=>e.r=i&&t[i-1].s==e.s&&t[i-1].w==e.w?t[i-1].r:i+1);return t};
const played=g=>S.hist.filter(h=>h.g==g).length;
// prochain jeu ni joué ni passé ; null quand le tour est fini, on va alors au podium
const nextGame=from=>{const n=LISTE.length,d=LISTE.indexOf(from??-1);for(let i=1;i<=n;i++){const g=LISTE[(d+i)%n];if(!played(g)&&!(S.mode=='suite'&&S.skip.includes(g)))return g}return null};
const ord=r=>r==1?'1er':r+'e';
// ambiance affichée : l'accueil et une nouvelle partie s'ouvrent toujours sur « Toute l'année »
const amb=v=>{document.documentElement.dataset.fete=v||'';decor()};

/* ---------- parcours ---------- */
const A={
home(){amb('');scr='home';put(`<div class="home"><h1 class="logo" aria-label="${NOM}"><div aria-hidden="true">${[...'Brou'].map(c=>`<span>${c}</span>`).join('')}</div><div aria-hidden="true">${[...'haha'].map(c=>`<span>${c}</span>`).join('')}</div></h1>
<p>Douze jeux à lancer entre amis, chacun sur son téléphone.</p>
<div class="crowd" aria-hidden="true">${[[1,1,31,26],[4,68,31,24],[2,17,33,12],[3,50,31,10],[0,31,38,2]].map(([i,x,w,b],k)=>`<i style="left:${x}%;width:${w}%;bottom:${b}px;animation-delay:-${k*.31}s">${av(BASE[i],1)}</i>`).join('')}</div>
<div class="foot">${CODE&&S.room?bt('reprendre',`Reprendre «\u00a0${esc(S.room.name).replace(/ /g,'\u00a0')}\u00a0»`)+bt('create','Nouvelle partie','out'):bt('create','Créer une partie')+bt('join','Rejoindre une partie','out')}</div></div>`,null,'home')},
reprendre(){if(hote||PH&&S.me>=0){MONTRE=EP+':'+PH.n+':'+S.me;montre((Date.now()-PH.t0)/1000)}else rejoindre(CODE)},
relais(){if(hote||!PH||chef())return;hote=true;EP++;S.host=S.me;NET.dire({r:null});phase(PH.t,PH.G,PH.x);accueillir();toast('C’est toi qui mènes le jeu maintenant')},
inviter(){draft={edit:true};prof({...S.P[S.me]})},
create(){draft=scr=='profil'&&draft?.host?draft:{host:true,name:'Notre soirée',fete:''};amb(draft.fete);
 put(top('home')+`<div class="v"><h1>Donne un nom à la partie</h1><label class="fld">Nom de la partie<input id="rn" maxlength="28" value="${esc(draft.name)}" autocomplete="off"></label>
<div class="fld" role="group" aria-label="Ambiance">Ambiance<div class="seg" id="fe">${[['','Toute l’année'],['an','Nouvel An'],['noel','Noël']].map(([v,t])=>`<button data-a="fete" data-v="${v}" aria-pressed="${v==draft.fete}">${t}</button>`).join('')}</div><span id="fx" class="sm mut" style="font-weight:500">${FX[draft.fete]}</span></div></div><div class="foot">${bt('named','Choisir mon profil')}</div>`,null,'create')},
fete(v){if(scr=='create')draft.fete=v;else{if(!hote)return;S.fete=v;pub()}const x=$('#fx');if(x)x.textContent=FX[v];amb(v);if(scr=='salon'){save();const y=$('.v').scrollTop;A.salon();$('.v').scrollTop=y;return}$$('[data-a=fete]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==v))},
named(){draft.name=$('#rn').value.trim()||'Notre soirée';prof(neuf())},
join(){draft={host:false,fete:''};amb('');put(top('home')+`<div class="v"><h1>Entre le code de la partie</h1><p class="mut">Quatre lettres, affichées sur le téléphone de la personne qui a créé la partie.</p><input class="inp num" id="cd" maxlength="4" placeholder="ABCD" autocapitalize="characters" autocomplete="off" aria-label="Code de la partie"><p class="msg" id="msg"></p><p class="sm mut">Tu peux aussi viser le QR code avec l’appareil photo de ton téléphone.</p></div><div class="foot">${bt('joined','Rejoindre')}</div>`,null,'join')},
joined(){const c=$('#cd').value.trim().toUpperCase();if(!/^[A-Z]{4}$/.test(c)){$('#msg').textContent='Le code compte quatre lettres.';return}rejoindre(c)},
rand(){Object.assign(draft.p,{s:ri(8),f:ri(6),c:ri(8)});look()},
set(v){const [k,n]=v.split(':');draft.p[k]=+n;look()},
part(v){draft.part=v;look()},
ready(){const p=draft.p,n=$('#pn').value.trim().slice(0,14);if(!n){$('#pn').focus();return toast('Écris ton prénom')}
 PROF={n,s:p.s,f:p.f,c:p.c,v:Date.now()};try{STOCK.setItem('bh-profil',JSON.stringify(PROF))}catch{}
 if(draft.host){hote=true;EP=1;MR=null;H=null;PH=null;S={...fresh(),fete:draft.fete||'',P:[{...PROF,id:NET.pid}],me:0,host:0};CODE=Array.from({length:4},()=>pick('ABCDEFGHJKLMNPRSTUVWXYZ')).join('');S.room={name:draft.name,code:CODE};NET.ouvrir(CODE,recu);return phase('lobby')}
 if(hote){const c=S.P.some((q,j)=>j!=S.me&&q.c==p.c)?S.P[S.me].c:p.c;S.P[S.me]={...PROF,c,id:NET.pid};pub();return A.salon()}
 NET.dire({prof:PROF});if(draft.edit)return A.salon();attente('Tu entres dans le salon…');recu()},
salon(){put(`<div class="v"><h1>${esc(S.room.name)}</h1>${invite()}<div class="lst">${S.P.map((_,i)=>pl(i)).join('')}</div>
<div class="fld" role="group" aria-label="Ambiance">Ambiance<div class="seg">${[['','Toute l’année'],['an','Nouvel An'],['noel','Noël']].map(([v,t])=>`<button data-a="fete" data-v="${v}" aria-pressed="${v==S.fete}" ${hote?'':'disabled'}>${t}</button>`).join('')}</div><span id="fx" class="sm mut" style="font-weight:500">${FX[S.fete]}</span></div>
<div><button class="ln" data-a="inviter">Changer mon profil</button><button class="ln" data-a="end">Terminer la partie</button><button class="ln" data-a="home">Revenir à l’accueil</button></div></div>${nav('salon')}`,null,'salon')},
copy(){const u=lien(),t=`Rejoins « ${S.room.name} » sur ${NOM}, code ${S.room.code}`;if(navigator.share)return navigator.share({title:NOM,text:t,url:u}).catch(()=>{});(navigator.clipboard?.writeText(t+' : '+u)||Promise.reject()).then(()=>toast('Invitation copiée, colle-la dans votre groupe'),()=>toast(`Code à partager : ${S.room.code}`))},
menu(){if(PH&&!LIBRE.includes(PH.t)&&!hote)return montre((Date.now()-PH.t0)/1000);if(hote&&PH.t!='menu')return phase('menu');amb(S.fete);G=null;const g=general(),n=S.hist.length,sug=nextGame(S.hist.at(-1)?.g);if(S.mode=='suite'&&sug!=null)S.card=LISTE.indexOf(sug);S.card=Math.min(Math.max(S.card,0),LISTE.length-1);
 put(`<div class="v"><div class="ecran"><div class="row"><h2 class="sp">${esc(S.room.name)}</h2><span class="sm mut">${n?n+(n>1?' jeux joués':' jeu joué'):'Aucun jeu joué'}</span></div>
<button class="strip" data-a="rank" aria-label="Voir le classement général" style="grid-template-columns:repeat(${Math.max(5,g.length)},1fr)">${g.map(e=>`<span>${ava(e.p)}<b>${nf(e.s)}</b></span>`).join('')}</button>
<div class="seg">${[['libre','Au choix'],['suite','À la suite']].map(([v,t])=>`<button data-a="mode" data-v="${v}" aria-pressed="${v==S.mode}" ${hote?'':'disabled'}>${t}</button>`).join('')}</div>
${hote&&n&&sug==null?bt('final','Voir le podium de la soirée'):''}
<div class="car" id="car">${LISTE.map(i=>[GAMES[i],i]).map(([x,i])=>`<article class="card" style="${card(i)}">${ill(i)}<div><h2>${x.n}</h2><p>${x.d}</p><p class="sm"><b>${x.m} environ.</b> ${S.mode=='suite'&&i==sug?'Prochain jeu':played(i)?`Déjà joué${played(i)>1?` ${played(i)} fois`:''}`:'Pas encore joué'}</p>${hote?bt('rules',played(i)?'Rejouer':'Jouer','mt',i):`<p class="sm mt">${real(S.host)} choisit le jeu</p>`}</div></article>`).join('')}</div>
<div class="mini">${LISTE.map((i,k)=>[GAMES[i],i,k]).map(([x,i,k])=>`<button style="${card(i)}" data-a="slide" data-v="${k}" aria-label="${x.n}${played(i)?', déjà joué':''}" aria-pressed="${k==S.card}">${ill(i)}${played(i)?`<em>${ico('ok')}</em>`:''}</button>`).join('')}</div>
</div><button class="ln" data-a="end">Terminer la partie</button></div>${nav('menu')}`,null,'menu');
 const c=$('#car'),to=(i,b)=>c.scrollTo({left:c.children[i].offsetLeft-(c.clientWidth-c.children[i].offsetWidth)/2-c.offsetLeft,behavior:b});to(S.card,'instant');A.slide=v=>to(+v,'smooth');
 c.onscroll=()=>{if(!c.isConnected)return;const m=c.scrollLeft+c.clientWidth/2+c.offsetLeft;let b=0,bd=1e9;[...c.children].forEach((e,i)=>{const d=Math.abs(e.offsetLeft+e.offsetWidth/2-m);if(d<bd){bd=d;b=i}});if(b!=S.card){S.card=b;$$('.mini button').forEach((e,i)=>e.setAttribute('aria-pressed',i==b))}}},
mode(v){if(!hote)return;S.mode=v;S.skip=[];pub();A.menu();toast(v=='suite'?'Les jeux s’enchaînent, tu peux toujours en passer un':'Vous choisissez chaque jeu')},
rank(v){RK=v;if(PH&&!LIBRE.includes(PH.t))return;const g=general(),hist=v=='h';put(`<div class="v"><h1>Classement</h1><div class="seg">${[['','Joueurs'],['h','Jeux joués']].map(([k,t])=>`<button data-a="rank" data-v="${k}" aria-pressed="${(k=='h')==hist}">${t}</button>`).join('')}</div>
${!S.hist.length?`<p>Rien à classer pour l’instant. Le premier jeu terminé lancera le classement.</p>${bt('menu','Choisir un jeu')}`:hist?`<div>${S.hist.map(h=>{const w=h.rk.filter(x=>x.r==1);return `<div class="hg"><span style="background:${GAMES[h.g].col[0]}">${ill(h.g)}</span><span><b>${GAMES[h.g].n}</b><br><span class="sm mut">${w.map(x=>nm(x.p)).reduce(et)} en tête, ${nf(w[0].g)} points</span></span>${ava(w[0].p,1)}</div>`}).reverse().join('')}</div>`
:`<p class="mut sm">Touche une ligne pour voir ses résultats jeu par jeu.</p><div>${g.map(e=>`<details><summary><div class="lr"><em>${e.r}</em>${ava(e.p,e.r==1)}<span>${nm(e.p)}<small>${e.w} victoire${e.w>1?'s':''}</small></span><b>${nf(e.s)}</b></div></summary><ul>${e.h.map(x=>`<li><span>${GAMES[x.g].n}, ${ord(x.r)}</span><b>+${nf(x.pt)}</b></li>`).join('')}</ul></details>`).join('')}</div>`}</div>${nav('rank')}`,null,'rank')},
end(){if(!hote)return ask(`<h2>C’est à ${real(S.host)} de terminer la partie</h2><p>Seule la personne qui a créé le salon peut le faire. Tu peux continuer à jouer ou revenir plus tard.</p>${bt('shut','D’accord')}`);
 ask(`<h2>Terminer la partie ?</h2><p>Le classement sera définitif et plus aucun jeu ne pourra être lancé. ${S.hist.length?'':'Aucun jeu n’a encore été joué.'}</p>${S.hist.length?bt('final','Terminer et voir le podium'):bt('shut','Continuer la partie')}<button class="ln" data-a="${S.hist.length?'shut':'reset'}">${S.hist.length?'Continuer la partie':'Fermer le salon'}</button>`)},
shut,
reset(){NET.fermer();CODE='';hote=false;S=fresh();G=H=PH=MR=null;MONTRE='';save();shut();A.home()},
final(){shut();phase('final')},
recap(){vRecap()},
photo:souvenir,
/* préparation d'un jeu */
rules(v){if(!hote)return;phase('rules',{g:+v})},
skip(v){if(!S.skip.includes(+v))S.skip.push(+v);pub();const g=nextGame(+v);g!=null?A.rules(g):S.hist.length?A.final():A.menu()},
themes(){const b=BANK[G.g],has=t=>b.some(q=>q.t==t);put(top('back')+`<div class="v" style="padding-top:0"><h1>De quoi on parle ?</h1><div class="chips"><button data-a="th" data-v="" aria-pressed="${!G.th.length}">Mélange surprise</button>${THEMES.map((t,i)=>t==NO||t==NA?'':`<button data-a="th" data-v="${i}" aria-pressed="${G.th.includes(t)}" ${has(t)?'':'disabled'}>${t}</button>`).join('')}</div><p class="sm">Un thème estompé n’existe pas pour ce jeu.</p></div><div class="foot">${bt(G.g==9?'begin':'count',G.g==9?'Lancer pour tout le monde':'Choisir la durée')}</div>`,G.g,'themes')},
th(v){if(v==='')G.th=[];else{const t=THEMES[v];G.th=G.th.includes(t)?G.th.filter(x=>x!=t):[...G.th,t]}const y=$('.v').scrollTop;A.themes();$('.v').scrollTop=y},
back(){vRegles()},
count(){const m=pool().length,o=G.g==11?[10,15,20]:[...new Set((G.g==10?[1,2,3]:[3,5,8]).map(n=>Math.min(n,m)))];if(!o.includes(G.n))G.n=o[0];const nv=inedites(pool()).length;put(top(S.fete?'back':'themes')+`<div class="v" style="padding-top:0"><h1>Combien de ${G.g==11?'paire':MO()}s ?</h1>${S.fete?`<p>Spécial ${S.fete=='an'?'Nouvel An':'Noël'}, avec quelques surprises.</p>`:''}<p class="sm">${nv?G.g==10?`${nv} dessin${nv>1?'s':''} pas encore vu${nv>1?'s':''}. Les différences changent à chaque fois.`:G.g==11?'Les images et leur place changent à chaque fois.':`${nv} ${MO()}${nv>1?'s':''} jamais vue${nv>1?'s':''} en réserve`:'Vous avez tout vu, les plus anciennes reviennent en premier'}</p><div class="nb">${o.map((n,i)=>`<button data-a="nq" data-v="${n}" aria-pressed="${n==G.n}"><span class="big">${n}</span>${G.g==11?`${n*2} cartes`:o.length==1?'Tout ce qu’il y a sur ce thème':['Vite fait','Tranquille','On prend le temps'][i]}</button>`).join('')}</div></div><div class="foot">${bt('begin','Lancer pour tout le monde')}</div>`,G.g,'count')},
nq(v){G.n=+v;A.count()},
begin(){hote&&lancer(G.g,G.n||3,G.th||[])},
quit(){ask(hote?`<h2>Abandonner ce jeu ?</h2><p>Il s’arrête pour tout le monde et ne rapporte aucun point.</p>${bt('shut','Continuer à jouer')}<button class="ln" data-a="leave">Abandonner et revenir aux jeux</button>`:`<h2>Quitter ce jeu ?</h2><p>Les autres continuent sans toi. Tu pourras revenir avec « Reprendre » sur l’accueil.</p>${bt('shut','Continuer à jouer')}<button class="ln" data-a="partir">Revenir à l’accueil</button>`)},
partir(){shut();A.home()},
leave(){shut();phase('menu')},
points(){hote&&phase('pts',PH.G)},
nextq(){if(!hote)return;H.i++;manche()},
result(){if(!hote||PH.t=='res')return;const s=H.tot.slice();S.hist.push({g:H.g,s,in:H.in,rk:ranking(s,H.in)});phase('res',{g:H.g,in:H.in,tot:s,trap:H.trap,flair:H.flair,L:H.qs.length,n:H.n,th:H.th})},
replay(v){if(!hote)return;const th=G.th||[],n=G.n;phase('rules',{g:+v,th,n});S.fete&&(G.th=[]);+v==9||A.count()}
};
const LIBRE=['lobby','menu','final'];let RK='';
const lien=()=>location.origin+location.pathname.replace(/index\.html$/,'')+'?p='+S.room.code;
const neuf=()=>{let p;try{p=JSON.parse(STOCK.getItem('bh-profil'))}catch{}return p||{n:'',s:ri(8),f:ri(6),c:ri(8)}};
const pl=i=>{const la=ici(i);return `<div class="pl ${la?'':'off'}">${ava(i)}<span><b>${real(i)}${i==S.me?' (toi)':''}</b><small>${la?'Connexion active':'Déconnecté'}</small></span><small>${i==S.host?'Hôte':''}</small></div>`};
const invite=()=>`<div class="row" style="gap:18px"><div class="qr" role="img" aria-label="QR code pour rejoindre la partie">${qr(lien())}</div><div><span class="sm">Code de la partie</span><div class="code" style="font-size:min(12.5vw,50px);font-stretch:100%">${S.room.code}</div><button class="ln" style="text-align:left" data-a="copy">Envoyer l’invitation</button></div></div>`;
function rejoindre(c){hote=false;CODE=c;S=fresh();G=H=PH=MR=null;MONTRE='';draft={host:false};let d=null;PROF=null;attente('On cherche la partie…');NET.ouvrir(c,recu);later(()=>{if(scr=='attente')$('#wt').textContent=`Personne ne répond avec le code ${c}. Vérifie les quatre lettres, et que la partie est ouverte sur l’autre téléphone.`},9000)}
// après un rechargement ou un écran verrouillé, chacun retrouve sa place
function reprise(d){hote=d.hote;EP=d.EP;CODE=d.CODE;PROF=d.PROF;MR=d.MR;H=d.H;if(d.S)deplie(d.S);
 if(hote&&d.PH){NET.ouvrir(CODE,recu);PH=d.PH;phase(PH.t,PH.G,PH.x)}else if(PROF){attente('On retrouve la partie…');NET.ouvrir(CODE,recu);NET.dire({prof:PROF,r:MR});later(()=>{if(scr=='attente')$('#wt').textContent='La personne qui mène la partie n’est pas connectée pour l’instant.'},9000)}else rejoindre(CODE)}
function prof(p){draft.p=p;draft.part='s';put(top(draft.edit?'salon':draft.host?'create':'home')+`<div class="v" style="padding-top:0"><h1>À quoi tu ressembles ?</h1><div class="row"><div id="pv" style="width:128px;flex:none"></div><div class="sp" style="display:grid;gap:10px"><label class="fld">Prénom<input id="pn" maxlength="14" placeholder="Ton prénom" value="${esc(p.n)}" autocomplete="off"></label><button class="ln" style="text-align:left" data-a="rand">Au hasard</button></div></div><div id="lk" style="display:grid;gap:14px"></div></div><div class="foot">${bt('ready',draft.edit?'Enregistrer':draft.host?'Ouvrir le salon':'Entrer dans le salon')}</div>`,null,'profil');look()}
function look(){const p=draft.p,k=draft.part;$('#pv').innerHTML=av(p);
 $('#lk').innerHTML=`<div class="seg">${[['s','Forme'],['f','Tête'],['c','Couleur']].map(([v,t])=>`<button data-a="part" data-v="${v}" aria-pressed="${v==k}">${t}</button>`).join('')}</div><div class="sw">${(k=='s'?NSH:k=='f'?NEY:COLORS.map(c=>c[1])).map((t,i)=>`<button data-a="set" data-v="${k}:${i}" aria-label="${t}" aria-pressed="${p[k]==i}">${k=='c'?`<i style="background:${COLORS[i][0]}"></i>`:av({...p,[k]:i})}</button>`).join('')}</div>`}
function lobby(){amb(S.fete);VIG.charge();const n=S.P.length;put(top('home')+`<div class="v" style="padding-top:0"><h1>${esc(S.room.name)}</h1>${invite()}<div class="lst" id="pls">${S.P.map((_,i)=>pl(i)).join('')}</div><p class="mut" id="wt">${n<2?'Les autres scannent le QR code ou ouvrent ton invitation, ils apparaîtront ici.':`${n} dans le salon`}</p></div><div class="foot">${hote?bt('menu','Ouvrir les jeux'):`<p class="ver ctr">${real(S.host)} lance quand tout le monde est là</p>`}</div>`,null,'lobby')}
const FX={'':'Vous choisissez les catégories avant chaque jeu.',an:'Surtout des questions sur le Nouvel An, sans catégories à choisir.',noel:'Surtout des questions sur Noël, sans catégories à choisir.'};
function vRegles(){const v=G.g;amb(S.fete);G.th=G.th||[];G.n=G.n||NB(v);const x=GAMES[v];put((hote?top('menu',S.mode=='suite'?'Prochain jeu':''):`<div class="top"><b class="sp ver" style="padding-left:20px">Prochain jeu</b></div>`)+`<div class="v" style="padding-top:0"><h1 aria-label="${x.n}">${rit(x.n)}</h1><div class="hero" style="margin:0 -20px">${ill(v)}</div>${x.r.map(t=>`<p>${t}</p>`).join('')}<div class="pts">${x.p.map(([a,b])=>`<div><span>${a}</span><b>${b}${/^\+?\s?\d+$/.test(b)||/jusqu/.test(b)?' points':''}</b></div>`).join('')}</div></div><div class="foot">${!hote?`<p class="ver ctr">${real(S.host)} prépare le jeu…</p>`:S.fete?(v==9?bt('begin','Lancer pour tout le monde'):bt('count','Choisir la durée')):bt('themes','Choisir les thèmes')}${hote&&S.mode=='suite'?`<button class="ln" data-a="skip" data-v="${v}">Passer ce jeu</button>`:''}</div>`,+v,'rules')}
function vPoints(){const o=ranking(G.tot);put(gt('Les points')+`<div class="v"><h1>${G.i+1==G.L?'Avant le verdict':'Où en est-on ?'}</h1><div class="lst">${o.map(e=>`<div class="lr"><em>${e.r}</em>${ava(e.p,G.rp[e.p]>0)}<span>${nm(e.p)}<small>${G.rp[e.p]?`+${G.rp[e.p]} ${G.g==10?'sur ce dessin':'sur cette '+MO()}`:'Rien cette fois'}</small></span><b>${nf(e.s)}</b></div>`).join('')}</div></div><div class="foot">${G.i+1<G.L?hb('nextq',G.g==10?'Dessin suivant':G.g==11?'Grille suivante':G.g==12?'Destination suivante':'Question suivante'):hb('result','Voir le résultat')}</div>`,G.g,'points')}
function vResultat(){amb(S.fete);const g=G.g,rk=ranking(G.tot);const nx=nextGame(g),mine=rk.find(e=>e.p==me());let extra='';
 if(g==2){const t=G.trap,f=G.flair,mt=Math.max(...t),mf=Math.max(...f),who=(a,m)=>a.map((x,i)=>x==m?nm(i):0).filter(Boolean).join(', ');extra=`<div class="pts"><div><span>Meilleur bluff</span><b>${mt?`${who(t,mt)} (${mt} piégé${mt>1?'s':''})`:'Personne'}</b></div><div><span>Meilleur flair</span><b>${mf?`${who(f,mf)} (${mf} sur ${G.L})`:'Personne'}</b></div></div>`}
 const u=s=>g==9?(s==G.in.length-1?'Dernier debout':`${s} manche${s>1?'s':''} passée${s>1?'s':''}`):nf(s)+' points';
 put(`<div class="v"><p class="ver" style="padding-top:6px">${GAMES[g].n}</p><h1 style="margin-top:-12px">${mine?.r==1?'C’est toi qui gagnes !':`${rk.filter(e=>e.r==1).map(e=>real(e.p)).reduce(et)} l’emporte${rk[1]?.r==1?'nt':''} !`}</h1>${podium(rk,e=>'+'+nf(e.g))}${extra}<div class="lst">${rk.map(e=>`<div class="lr"><em>${e.r}</em>${ava(e.p,e.r==1)}<span>${nm(e.p)}<small>${u(e.s)}</small></span><b>+${nf(e.g)}</b></div>`).join('')}</div><p class="sm">Les nombres avec un + s’ajoutent au classement général de la soirée.</p></div>
<div class="foot">${!hote?`<p class="ver ctr">${real(S.host)} lance la suite</p>`:nx==null?bt('final','Voir le podium de la soirée'):bt('rules',(S.mode=='suite'?'Jeu suivant : ':'Enchaîner avec ')+GAMES[nx].n,'',nx)}${hote?`<div class="row"><button class="ln" data-a="replay" data-v="${g}">Rejouer</button><button class="ln" data-a="menu">Tous les jeux</button></div>`:""}</div>`,g,'result');confetti()}
function vFinal(){const g=general();amb(S.fete);put(`<div class="v"><h1>${g.filter(e=>e.r==1).map(e=>real(e.p)).reduce(et)} remporte${g[1]?.r==1?'nt':''} la soirée</h1>${podium(g,e=>nf(e.s)+' pts',1)}</div><div class="foot">${bt('recap','Voir le récapitulatif')}${hote?'<button class="ln" data-a="menu">Continuer à jouer</button>':''}</div>`,null,'final');confetti(1)}
function vRecap(){const g=general();put(`<div class="v"><h1>La soirée en bref</h1><div class="kf"><div><span class="big">${S.hist.length}</span><br>jeu${S.hist.length>1?'x':''} joué${S.hist.length>1?'s':''}</div><div><span class="big">${nf(g.reduce((a,e)=>a+e.s,0))}</span><br>points distribués</div></div>
<div class="lst">${g.map(e=>`<div class="lr"><em>${e.r}</em>${ava(e.p,e.r==1)}<span>${nm(e.p)}<small>${e.w} victoire${e.w>1?'s':''}</small></span><b>${nf(e.s)}</b></div>`).join('')}</div>
<h2>Les jeux joués</h2><div>${S.hist.map(h=>{const w=h.rk.filter(x=>x.r==1);return `<div class="hg"><span style="background:${GAMES[h.g].col[0]}">${ill(h.g)}</span><span><b>${GAMES[h.g].n}</b><br><span class="sm mut">${w.map(x=>nm(x.p)).reduce(et)} en tête</span></span>${ava(w[0].p,1)}</div>`}).join('')}</div></div>
<div class="foot">${bt('photo','Créer l’image souvenir')}<button class="ln" data-a="reset">Fermer et préparer une autre soirée</button></div>`,null,'recap')}
const podium=(rk,f,m)=>`<div class="pod ${m?'max':''}">${[1,0,2].map(k=>{const e=rk[k];if(!e)return '<div></div>';return `<div>${ava(e.p,e.r==1)}<p>${nm(e.p)}</p><p class="sm">${f(e)}</p><i style="height:${m?[36,25,17][e.r-1]+'vh':[128,88,60][e.r-1]+'px'}">${e.r}</i></div>`}).join('')}</div>`;

/* ---------- moteur des manches ---------- */
const FETE={an:NA,noel:NO};
// Toute l'année : catégories au choix, sans les questions de fête. Nouvel An ou Noël : deux questions de fête pour une autre, jamais l'autre fête.
const pool=()=>{const f=FETE[S.fete],b=BANK[G.g];return f?b.filter(q=>q.t==f||(q.t!=NA&&q.t!=NO)):b.filter(q=>q.t!=NA&&q.t!=NO&&(!G.th.length||G.th.includes(q.t)))};
const VK='brouhaha-vues',cle=q=>q.c?q.c[0]:q.i||(q.l?q.l.map(x=>x[0]).sort().join():q.q);
let vues={};try{vues=JSON.parse(STOCK.getItem(VK))||{}}catch{}
const vu=q=>{const l=vues[G.g]=(vues[G.g]||[]).filter(k=>k!=cle(q));l.push(cle(q));try{STOCK.setItem(VK,JSON.stringify(vues))}catch{}};
const inedites=p=>p.filter(q=>!(vues[G.g]||[]).includes(cle(q)));
function tirage(n){const p=pool(),f=FETE[S.fete],neuf=mix(inedites(p)),ev=neuf.filter(q=>q.t==f),au=neuf.filter(q=>q.t!=f),o=[];
 while(o.length<n&&(ev.length||au.length))o.push(ev.length&&(o.length%3<2||!au.length)?ev.pop():au.pop());
 const l=vues[G.g]||[];p.filter(q=>!o.includes(q)&&!neuf.includes(q)).sort((x,y)=>l.indexOf(cle(x))-l.indexOf(cle(y))).slice(0,n-o.length).forEach(q=>o.push(q));
 return n>20?o:mix(o)}
function compte(){const g=G.g,step=k=>{if(k<0)return;put(`<div class="cd"><p class="ver">${GAMES[g].n}</p><span class="big">${k||1}</span><p>Regarde ton téléphone, pas celui des autres</p><div class="foule" aria-hidden="true">${J().map((p,i)=>`<i style="--i:${i}">${ava(p,k==1)}</i>`).join('')}</div></div>`,g,'cd');if(k>1)later(()=>step(k-1),900);else if(hote)later(manche,900)};step(3)}
const gt=(t,sec)=>`<div class="gt"><button class="ic" data-a="quit" aria-label="Quitter le jeu">${ico('x')}</button><div class="sp">${GAMES[G.g].n}<br><small>${t}</small></div>${sec?'<span id="sec" role="timer"></span>':''}</div>`;
const who=()=>`<div class="who" aria-label="Qui a répondu">${J().map(i=>`<span id="w${i}">${ava(i)}</span>`).join('')}</div>`;
const done=i=>{G.dn[i]=1;$('#w'+i)?.classList.add('ok')};
const avs=l=>`<span class="avs">${l.map(i=>`<span title="${real(i)}">${ava(i)}</span>`).join('')}</span>`;
const NB=g=>+g==11?15:+g==10?2:+g==12?5:3; // choix proposé d'office : paires, dessins ou questions
const MO=()=>G.g==10?'dessin':G.g==11?'grille':G.g==12?'destination':'question';
const num=()=>G.g==11?'Chacun son tour':`${MO().replace(/^./,x=>x.toUpperCase())} ${G.i+1} sur ${G.L}`;
const page=(body,s,cls='')=>{put(gt(num(),1)+`<div class="v ${cls}">${body}</div>`+who(),G.g,'jeu');chrono(s,temps)};
const corr=(q,h,ver)=>{put(gt(G.g==10?'Les différences':G.g==11?'Les paires':'La réponse')+`<div class="v">${ver?`<div class="row rea ${G.rp[me()]?'yes':'no'}"><i aria-hidden="true">${ava(me(),G.rp[me()]?1:-1)}</i><p class="ver">${ver}</p></div>`:''}${h}${q.e?`<p>${q.e}</p>`:''}${q.a!==undefined||q.l?`<p class="sm mut">${q.s?(G.g==3?'Photo : ':'Source : ')+q.s:'Source à compléter'}</p>`:''}</div><div class="foot">${hb('points','Voir les points')}</div>`,G.g,'corr')};
const mine=()=>G.rp[me()]?`Bien vu, +${G.rp[me()]} points`:'Raté pour cette fois';

// choix rapide : jeux 0 et 7
const quick=T=>({
 play(q){const o=G.o=mix(q.o.map((_,i)=>i)),i7=G.g==7;page(`<div class="q">${q.q}</div><div class="op mt ${i7?'g2':''} ${q.im?'im':''} ${q.v?'vi':''}">${o.map(i=>`<button data-p="${i}" ${q.im?`aria-label="${q.o[i]}"`:''}>${q.im?`<img src="${q.im[i]}" alt="">`:q.v?VIG.html(q.v[i])+`<span>${q.o[i]}</span>`:q.o[i]}</button>`).join('')}</div>`,T);if(q.v)VIG.charge();
  $('.op').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||b.disabled)return;const v=+b.dataset.p;fige(b);repond(v,1,v==q.a?Math.round(50*left()/T):0)}},
 score(q){S.P.forEach((_,p)=>{if(G.a[p]===q.a)G.rp[p]=100+G.b[p]})},
 corr(q){corr(q,`<div class="ans">${q.o[q.a]}</div><div class="op">${[q.a,...G.o.filter(i=>i!=q.a)].map(i=>`<div class="r ${i==q.a?'':'no'}">${q.im?`<img class="th" src="${q.im[i]}" alt="">`:q.v?VIG.html(q.v[i]):''}<span>${q.o[i]}</span>${avs(J().filter(p=>G.a[p]==i))}</div>`).join('')}</div>${q.v?.some(t=>/^[A-Z]/.test(t))?'<p class="sm mut">Photos : Wikipédia</p>':''}`,G.a[me()]==null?'Temps écoulé':mine());if(q.v)VIG.charge()}});

// indices progressifs : jeux 3 et 8
const steps=(pts,T,draw,next,sol)=>({
 play(q){let lv=0,lock=false;page(draw(q)+`<div class="msg" id="msg" role="status"></div><form class="say mt"><input class="inp" id="gs" placeholder="Ta réponse" autocomplete="off" aria-label="Ta réponse"><button class="bt">OK</button></form>`,T*4);
  const set=()=>{next(q,lv);$$('.lv span').forEach((e,i)=>{e.className=i==lv?'on':i<lv?'past':''})};set();
  for(let k=1;k<4;k++)later(()=>{lv=k;set();if(lock){lock=false;$('#msg').textContent='Tu peux retenter ta chance';$('#gs').disabled=false;$('.say .bt').disabled=false}},T*1000*k);
  $('.say').onsubmit=e=>{e.preventDefault();const t=$('#gs').value;if(!t.trim()||lock||rep(me())?.f)return;
   if(same(t,q.a)){$('.say').innerHTML='';$('#msg').textContent=`Trouvé ! ${pts[lv]} points`;repond(lv);document.activeElement?.blur?.()}
   else{lock=true;$('#gs').value='';$('#gs').disabled=true;$('.say .bt').disabled=true;if(lv<3)$('#msg').textContent='Non. Attends l’étape suivante pour retenter.';else{$('#msg').textContent='Non, et c’était la dernière étape.';repond(null)}}}},
 score(){S.P.forEach((_,p)=>{if(G.a[p]!=null)G.rp[p]=pts[G.a[p]]})},
 corr(q){corr(q,sol(q)+`<div class="ans">${q.a[0]}</div>`,mine())}});
const lvl=p=>`<div class="lv" aria-label="Points selon l’étape">${p.map(x=>`<span>${x} pts</span>`).join('')}</div>`;
const Z=[6.5,4,2.4,1.5],ZP=[150,100,75,50],CP=[200,150,100,50];

const RUN=[
quick(15),
{play(q){page(`<div class="q">${q.q}</div><form class="mt" style="display:grid;gap:12px"><input class="inp num" id="gs" inputmode="numeric" placeholder="?" autocomplete="off" aria-label="Ton estimation en ${q.u}"><p class="ver ctr">${q.u}</p><button class="bt">Valider</button></form>`,30);
  const i=$('#gs');i.oninput=()=>{const d=i.value.replace(/\D/g,'').slice(0,9);i.value=d?an(+d,q.u):'';i.style.fontSize=d.length>6?'40px':''};
  const lire=()=>i.value.replace(/\D/g,''),va=()=>{const d=lire();if(!d||rep(me())?.f)return;i.disabled=true;$('form .bt').disabled=true;$('form .bt').textContent='Estimation envoyée';repond(+d)};
  $('form').onsubmit=e=>{e.preventDefault();va()};G.tard=va},
 score(q){const l=J().filter(p=>G.a[p]!=null).sort((a,b)=>Math.abs(G.a[a]-q.a)-Math.abs(G.a[b]-q.a));let r=0;G.or=l;l.forEach((p,k)=>{const gp=Math.abs(G.a[p]-q.a);if(!k||gp!=Math.abs(G.a[l[k-1]]-q.a))r=k;G.b[p]=r+1;G.rp[p]=([150,100,50][r]||0)+(gp?0:50)})},
 corr(q){corr(q,`<div class="ans">${an(q.a,q.u)}${q.u=='année'?'':' '+q.u}</div><div class="lst">${G.or.map((p,k)=>{const d=G.a[p]-q.a;return `<div class="lr"><em>${G.b[p]}</em>${ava(p,G.b[p]==1)}<span>${nm(p)}<small>${d?`${nf(Math.abs(d))} ${q.u=='année'?(Math.abs(d)>1?'ans ':'an ')+(d>0?'trop tard':'trop tôt'):d>0?'de trop':'de moins'}`:'Pile dessus !'}</small></span><b>${an(G.a[p],q.u)}</b></div>`}).join('')}</div>`,G.a[me()]==null?'Temps écoulé':mine())}},
{play(q){page(`<div class="q">${q.q}</div><form class="mt" style="display:grid;gap:12px"><label class="fld">Ta fausse réponse<input class="inp" id="gs" maxlength="60" placeholder="Reste crédible…" autocomplete="off"></label><p class="msg" id="msg" role="status"></p><button class="bt">Envoyer mon bluff</button></form>`,45);
  const va=()=>{const t=$('#gs').value.trim();if(!t||rep(me())?.f)return;if(same(t,[q.a])||norm(q.a).includes(norm(t))&&norm(t).length>5){$('#msg').textContent='Trop proche de la vérité ! Invente autre chose.';return}
   $('#gs').disabled=true;$('form .bt').disabled=true;$('form .bt').textContent='Bluff envoyé';document.activeElement?.blur?.();repond(t[0].toUpperCase()+t.slice(1))};
  $('form').onsubmit=e=>{e.preventDefault();va()};G.tard=va},
 vote(q){page(`<div class="q s">${q.q}</div><p class="ver">Où est la vérité ?</p><div class="op slip mt">${G.ps.map((x,i)=>`<button data-p="${i}" ${x.by==me()?'disabled':''}><span>${esc(x.t)}</span>${x.by==me()?'<span class="tag" style="margin-left:auto">La tienne</span>':''}</button>`).join('')}</div>`,40);
  $('.op').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||b.disabled)return;fige(b);repond(+b.dataset.p)}},
 score(){S.P.forEach((_,p)=>{const x=G.ps[G.a[p]];if(!x)return;if(x.by==-1){G.rp[p]+=100;G.flair[p]++}else if(x.by>=0){G.rp[x.by]+=50;G.trap[x.by]++}})},
 corr(q){const v=i=>J().filter(p=>G.a[p]==i),t=G.ps.findIndex(x=>x.by==-1),n=v(G.ps.findIndex(x=>x.by==me())).length;
  corr(q,`<div class="ans">${q.a}</div><div class="op">${[t,...G.ps.map((_,i)=>i).filter(i=>i!=t).sort((a,b)=>v(b).length-v(a).length)].map(i=>{const x=G.ps[i];return `<div class="r ${i==t?'':'no'}"><span>${esc(x.t)}<br><small>${i==t?'La vraie réponse':x.by<0?'Inventé par le jeu':`Bluff de ${x.by==me()?'toi':real(x.by)}`}</small></span>${avs(v(i))}</div>`}).join('')}</div>`,n?`Tu as piégé ${n} personne${n>1?'s':''} !`:mine())}},
steps(ZP,15,q=>`<div class="q s ctr">${q.q}</div><div class="lens"><img src="${q.i}" alt="Photo mystère" style="object-position:${q.z[0]}% ${q.z[1]}%;transform-origin:${q.z[0]}% ${q.z[1]}%;transform:scale(${Z[0]})"></div>${lvl(ZP)}`,(q,l)=>$('.lens img').style.transform=`scale(${Z[l]})`,q=>`<div class="lens full"><img src="${q.i}" alt=""></div>`),
{},
{play(q){const n=q.l.length;let o;do o=mix(q.l.map((_,i)=>i));while(o.every((x,i)=>x==i));
  page(`<div class="q s">${q.q}</div><div style="display:grid;gap:9px"><div class="ends">${q.h[0]}</div><ul class="srt">${o.map(i=>`<li data-p="${i}" tabindex="0" aria-label="${q.l[i][0]}, flèches haut et bas pour déplacer"><svg viewBox="0 0 24 24"><path d="M5 8h14M5 16h14"/></svg>${q.l[i][0]}</li>`).join('')}</ul><div class="ends">${q.h[1]}</div></div><button class="bt mt" id="val">Valider mon classement</button>`,45);
  const ul=$('.srt'),get=()=>[...ul.children].map(e=>+e.dataset.p),send=()=>{if(rep(me())?.f)return;$('#val').disabled=true;$('#val').textContent='Classement envoyé';repond(get())};
  $('#val').onclick=send;G.tard=send;
  ul.onkeydown=e=>{const l=e.target;if(rep(me())?.f)return;if(e.key=='ArrowUp'&&l.previousElementSibling)l.previousElementSibling.before(l);else if(e.key=='ArrowDown'&&l.nextElementSibling)l.nextElementSibling.after(l);else return;e.preventDefault();l.focus()};
  ul.onpointerdown=e=>{const l=e.target.closest('li');if(!l||rep(me())?.f)return;l.setPointerCapture(e.pointerId);let y=e.clientY;const h=67;l.classList.add('drag');
   l.onpointermove=v=>{let d=v.clientY-y;while(d>h/2&&l.nextElementSibling){l.before(l.nextElementSibling);y+=h;d-=h}while(d<-h/2&&l.previousElementSibling){l.after(l.previousElementSibling);y-=h;d+=h}l.style.transform=`translateY(${d}px)`};
   l.onpointerup=l.onpointercancel=()=>{l.onpointermove=l.onpointerup=l.onpointercancel=null;l.style.transform='';l.classList.remove('drag')}}},
 score(q){S.P.forEach((_,p)=>{if(!G.a[p])return;const k=G.b[p]=G.a[p].filter((x,i)=>x==i).length;G.rp[p]=k*25+(k==q.l.length?50:0)})},
 corr(q){const a=G.a[me()];corr(q,`<div class="q s">${q.q}</div><div class="cmp ${a?'':'seul'}">${a?'<b>Ton classement</b>':''}<b>Le bon ordre</b>${q.l.map((x,i)=>`${a?`<div class="${a[i]==i?'':'bad'}"><em>${i+1}</em><span>${q.l[a[i]][0]}</span></div>`:''}<div class="bon"><em>${i+1}</em><span>${x[0]}<small>${x[1]}</small></span></div>`).join('')}</div>${a?'<p class="sm">En plein à gauche : ce que tu avais bien placé.</p>':''}`,G.b[me()]?`${G.b[me()]} sur ${q.l.length} à la bonne place, +${G.rp[me()]} points`:'Rien à la bonne place cette fois')}},
{play(q){page(`<div class="q">${q.q}</div><p class="ver">Que va répondre la majorité ?</p><div class="op g2 mt">${q.o.map((t,i)=>`<button data-p="${i}">${t}</button>`).join('')}</div>`,20);
  $('.op').onclick=e=>{const b=e.target.closest('[data-p]');if(!b||b.disabled)return;fige(b);repond(+b.dataset.p)}},
 score(q){const c=G.ct=q.o.map((_,i)=>G.a.filter(x=>x===i).length),m=Math.max(...c);S.P.forEach((_,p)=>{if(G.a[p]!=null&&c[G.a[p]]==m)G.rp[p]=100})},
 corr(q){const m=Math.max(...G.ct);corr(q,`<div class="ans">${q.o.filter((_,i)=>G.ct[i]==m).join(' ou ')}</div><div class="op">${q.o.map((t,i)=>({t,n:G.ct[i],i})).sort((a,b)=>b.n-a.n).map(r=>`<div style="display:grid;gap:6px"><div class="row"><b>${r.t}</b>${avs(J().filter(p=>G.a[p]==r.i))}</div><div class="bar ${r.n==m?'w':''}" style="grid-template-columns:minmax(0,1fr) 28px"><div><i style="width:${r.n/m*100}%"></i></div><b>${r.n}</b></div></div>`).join('')}</div>`,G.rp[me()]?'Avec la majorité, +100 points':'À contre-courant')}},
quick(20),
steps(CP,9,q=>`<div class="q s">${q.q}</div>${lvl(CP)}<div class="fil">${q.c.map((_,i)=>`<div class="hid" id="c${i}">Indice ${i+1}</div>`).join('')}</div>`,(q,l)=>{for(let i=0;i<=l;i++){const e=$('#c'+i);if(e.className){e.className='';e.classList.add('pop');e.textContent=q.c[i]}}},q=>`<div class="fil">${q.c.map(c=>`<div>${c}</div>`).join('')}</div>`),
{},
/* 7 différences : a[p] = nombre trouvé, b[p] = rang d'arrivée */
{play(q){const D=G.D=G7.tirer(q),N=D.length,vus=G.vus=[];let bloc=0;
  page(`<div class="row"><b class="sp" id="msg" role="status">${q.q}</b><span class="pips" id="pip" role="img" aria-label="0 sur ${N}">${'<i></i>'.repeat(N)}</span></div><div class="duo">${[0,1].map(c=>G7.img(q,D,c)).join('')}</div>`,90,'serre');compteurs();
  G.vif=(p,r)=>{const e=$(`#w${p} b`);if(e)e.textContent=+r.v||0};
  $('.duo').onclick=e=>{const v=e.target.closest('svg.sc');if(!v||vus.length==N||now<bloc||G.clos)return;const z=v.getBoundingClientRect(),x=(e.clientX-z.left)/z.width*320,y=(e.clientY-z.top)/z.height*200;
   const h=t=>Math.hypot(q.o[t.i][0]-x,q.o[t.i][1]-y)-Math.max(18,q.o[t.i][2]+3),t=D.filter(t=>h(t)<=0).sort((m,n)=>(vus.includes(m)-vus.includes(n))||h(m)-h(n))[0];
   if(t){if(vus.includes(t))return;vus.push(t);$$('.duo .rd').forEach(g=>g.innerHTML=vus.map(t=>G7.rond(q.o[t.i])).join(''));$$('#pip i').forEach((p,i)=>p.className=i<vus.length?'on':'');$('#pip').setAttribute('aria-label',`${vus.length} sur ${N}`);$('#msg').textContent=vus.length==N?'Les sept, bravo !':q.q;repond(vus.length,vus.length==N?1:0,Math.round((90-left())*10)/10)}
   else{bloc=now+2000;$('.duo').classList.add('non');$('#msg').textContent='Non, rien ici…';later(()=>{$('.duo')?.classList.remove('non');if($('#msg'))$('#msg').textContent=q.q},2000)}}},
 score(){const o=J().filter(p=>G.a[p]>=7).sort((a,b)=>G.b[a]-G.b[b]);S.P.forEach((_,p)=>{G.a[p]=G.a[p]||0;const k=o.indexOf(p);G.b[p]=k<0?0:k+1;G.rp[p]=G.a[p]*20+([60,40,20][k]||0)})},
 corr(q){corr(q,`<div class="duo">${[0,1].map(c=>G7.img(q,G.D,c,G.D.map(t=>G7.rond(q.o[t.i],G.vus.includes(t)?'':'rate')).join(''))).join('')}</div>${G.vus.length<G.D.length?'<p class="sm">En pointillés : celles qui t’ont échappé.</p>':''}${arrivee(n=>`${n} sur ${G.D.length}`)}`,`${G.vus.length} différence${G.vus.length>1?'s':''} sur ${G.D.length}, +${G.rp[me()]} points`)}},
/* Memory : une seule grille, chacun son tour, tout le monde voit les cartes. PH.x = suite des cartes retournées (-1 : temps écoulé) */
{play(q){const N=G.n,im=G.im=G7.cartes(q,N),o=mix([...im.keys(),...im.keys()]),ordre=mix(J()),col=N==10?4:5,lig=N*2/col;G.libre=1;
  page(`<div class="tr" id="tr" role="status"></div><div class="mem ${q.plein?'plein':''}" style="--col:${col};--lig:${lig}">${o.map((c,i)=>`<button data-i="${i}" aria-label="Carte ${i+1}, cachée"><i></i><u>${im[c]}</u></button>`).join('')}</div>`,20,'serre');compteurs();
  const B=$$('.mem button');let vus,k,ouv,ok,won,occupe,mien;
  const zero=()=>{vus=0;k=0;ouv=[];ok=new Set;won=S.P.map(()=>[]);occupe=false;mien=[];B.forEach((b,i)=>{b.className='';b.setAttribute('aria-label',`Carte ${i+1}, cachée`)})};
  const qui=()=>ordre[k%ordre.length],reste=()=>N-ok.size/2;
  const cacher=()=>{ouv.forEach(i=>{B[i].classList.remove('on');B[i].setAttribute('aria-label',`Carte ${i+1}, cachée`)});ouv=[]};
  const tour=re=>{const p=qui(),moi=p==me();J().forEach(x=>{$('#w'+x).classList.toggle('tour',x==p);$(`#w${x} b`).textContent=won[x].length});$('.mem').classList.toggle('moi',moi);const r=reste();
   $('#tr').innerHTML=`<i>${ava(p,re)}</i><b>${re?(moi?'Paire ! Tu rejoues':`Paire ! ${real(p)} rejoue`):moi?'À toi de jouer':`Au tour de ${real(p)}`}</b><span>${r} paire${r>1?'s':''} à trouver</span>`;$('#tr').classList.toggle('moi',moi);
   const n=vus,passe=()=>{if(hote&&vus==n&&PH.x.length==n)ajoute(-1)};
   chrono(ouv.length?left()||20:20,()=>later(passe,900));if(hote&&!ici(p))later(passe,2500)};
  // applique une carte ; sec = sans animation, pour rattraper la partie après une coupure
  const applique=(i,sec)=>{vus++;if(i<0){cacher();k++;if(!sec)tour();return}
   B[i].classList.add('on');B[i].setAttribute('aria-label',`Carte ${i+1}, image ${o[i]+1}`);ouv.push(i);if(ouv.length<2)return;
   const p=qui(),[a,b]=ouv,paire=o[a]==o[b],suite=()=>{if(paire){[a,b].forEach(x=>{B[x].classList.add('ok');ok.add(x)});won[p].push(o[a]);ouv=[]}else{cacher();k++}};
   if(sec)return suite();
   occupe=true;chr=null;drain.style.transform='scaleY(0)';
   later(()=>{suite();if(paire){const e=$(`#w${p} b`);e.textContent=won[p].length;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}
    later(()=>{occupe=false;if(!reste()){if(hote){G.a=won.map(w=>w.length);G.won=won;finHote()}return}tour(paire);avance()},paire?600:300)},paire?450:1700)};
  const avance=()=>{const l=PH.x||[];if(l.slice(0,vus).some((x,i)=>x!=mien[i])||vus>l.length+1)return rattrape();while(!occupe&&vus<l.length){mien[vus]=l[vus];applique(l[vus])}};
  const rattrape=()=>{const l=PH.x||[];zero();stop();l.forEach((x,i)=>{mien[i]=x;applique(x,1)});if(!reste()){if(hote)later(()=>{G.a=won.map(w=>w.length);G.won=won;finHote()},500);return}chrono(20,()=>{});tour()};
  // seul l'hôte écrit dans la suite des cartes
  const ajoute=i=>{PH.x=[...PH.x,i];pub();avance()};
  G.maj=avance;
  G.vif=(p,r)=>{if(!hote||p==me()||!Array.isArray(r.v))return;r.v.forEach(([n,i])=>{if(n==PH.x.length&&permis(p,n,i))ajoute(i)})};
  // l'ordre des tours se déduit de la suite : on vérifie que c'est bien à cette personne de jouer
  const permis=(p,n,i)=>{let k=0,u=[],f=new Set;PH.x.forEach(x=>{if(x<0){k++;u=[];return}u.push(x);if(u.length==2){if(o[u[0]]==o[u[1]])u.forEach(y=>f.add(y));else k++;u=[]}});return ordre[k%ordre.length]==p&&i>=0&&i<o.length&&!f.has(i)&&!u.includes(i)};
  let envoi=[];
  $('.mem').onclick=e=>{const b=e.target.closest('button');if(!b||occupe||qui()!=me()||ouv.length>1||b.classList.contains('on')||vus!=(PH.x||[]).length&&!hote&&vus>PH.x.length+1)return;const i=+b.dataset.i;
   if(hote)return ajoute(i);envoi=[...envoi,[vus,i]].slice(-4);mien[vus]=i;applique(i);repond(envoi,0)};
  zero();if(PH.t=='jeu')(PH.x||[]).length?rattrape():tour()},
 score(){S.P.forEach((_,p)=>G.rp[p]=(G.a[p]||0)*20)},
 corr(q){const mx=Math.max(...J().map(p=>G.a[p]||0));corr(q,`<div class="butin">${J().sort((a,b)=>G.a[b]-G.a[a]).map(p=>`<div><i>${ava(p,G.a[p]==mx)}</i><span><b>${nm(p)}, ${G.a[p]?`${G.a[p]} paire${G.a[p]>1?'s':''}`:'aucune paire'}</b><span class="mem petit ${q.plein?'plein':''}">${G.won[p].map(c=>`<span class="on"><u>${G.im[c]}</u></span>`).join('')}</span></span></div>`).join('')}</div>`,G.a[me()]?`${G.a[me()]} paire${G.a[me()]>1?'s':''} pour toi, +${G.rp[me()]} points`:'Aucune paire pour toi cette fois')}},
/* T'es où ? : a[p] = position choisie, b[p] = distance en km */
{play(q){let ma=null,pin;const T=60;
  page(`<div class="geo"><div class="ou"><img src="${q.img}" alt="Photo du lieu à trouver"></div><div class="map" id="map" aria-label="Carte du monde : touche l’endroit"></div><button class="bt" id="ok" disabled>Touche la carte</button></div>`,T,'serre');
  const m=GEO.carte($('#map'),pt=>{if(rep(me())?.f||G.clos)return;ma=pt;pin?pin.va(pt):pin=m.pin(pt,ava(me(),1),'moi');const o=$('#ok');o.disabled=false;o.textContent='Je suis là !'});
  const va=()=>{if(!ma||rep(me())?.f)return;$('#ok').disabled=true;$('#ok').textContent='C’est noté';repond([+ma[0].toFixed(3),+ma[1].toFixed(3)])};$('#ok').onclick=va;G.tard=va},
 // le temps écoulé garde le dernier endroit touché
 score(q){const j=J().filter(p=>G.a[p]);j.forEach(p=>G.b[p]=GEO.dist(G.a[p],q.p));const mini=Math.min(...j.map(p=>G.b[p]));j.forEach(p=>{const x=G.b[p];G.rp[p]=(x<75?100:x>9000?0:Math.round(100*Math.exp(-x/2500)))+(x==mini?20:0)})},
 corr(q){const j=J().filter(p=>G.a[p]).sort((a,b)=>G.b[a]-G.b[b]),mo=G.a[me()];
  corr(q,`<div class="ans">${q.q}</div><div class="map" id="map" aria-label="Carte avec les réponses de chacun"></div><div class="lst">${j.map((p,i)=>`<div class="lr"><em>${i+1}</em>${ava(p,!i)}<span>${nm(p)}</span><b class="dk">${GEO.km(G.b[p])}</b></div>`).join('')}</div>`,mo?`À ${GEO.km(G.b[me()])}, +${G.rp[me()]} points`:'Pas de réponse à temps');
  const m=GEO.carte($('#map'));j.forEach(p=>m.trait(G.a[p],q.p));j.slice().reverse().forEach(p=>m.pin(G.a[p],ava(p,p==j[0]),p==me()?'moi':''));m.pin(q.p,`<svg viewBox="-12 -12 24 24"><path d="M0-11l3.2 6.8 7.4.9-5.5 5 1.5 7.3L0 6.3l-6.6 3.7 1.5-7.3-5.5-5 7.4-.9z" fill="#ffc431" stroke="#2a0718" stroke-width="2" stroke-linejoin="round"/></svg>`,'but');m.cadrer([q.p,...j.map(p=>G.a[p])])}}
];
const compteurs=()=>{$('.who').classList.add('live');J().forEach(p=>$('#w'+p).insertAdjacentHTML('beforeend','<b>0</b>'))};
const arrivee=f=>`<div class="lst">${J().sort((a,b)=>G.rp[b]-G.rp[a]).map((p,i)=>`<div class="lr"><em>${1+J().filter(x=>G.rp[x]>G.rp[p]).length}</em>${ava(p,G.b[p]==1)}<span>${nm(p)}<small>${G.b[p]?(G.b[p]==1?'Premier':ord(G.b[p]))+' à finir':'Pas fini à temps'}</small></span><b>${f(G.a[p])}</b></div>`).join('')}</div>`;

/* ---------- la bombe : PH.x = {h: qui la tient, c: nombre de passages} ; seul l'hôte connaît l'heure de l'explosion ---------- */
function bombe0(){H.alive=mix(H.in);H.out=[];bombeN()}
function bombeN(){H.i=(H.i||0)+(H.out.length?1:0);phase('bombe',{...base(),qi:H.qs[H.i%H.qs.length],alive:H.alive,out:H.out},{h:ri(H.alive.length),c:0})}
const mancheB=()=>`Manche ${G.out.length+(PH.t=='boum'?0:1)} sur ${G.in.length-1}`;
function vBombe(){const q=G.q=BANK[9][G.qi];vu(q);put('',9,'bombe');
 const passe=()=>{const x=PH.x;PH.x={h:(x.h+1)%G.alive.length,c:x.c+1};pub();G.maj()};
 const guette=()=>{if(!hote||PH.t!='bombe')return;const p=G.alive[PH.x.h],r=p==me()?null:rep(p);if(r&&r.v===PH.x.c)passe()};
 G.maj=()=>{const p=G.alive[PH.x.h],my=p==me(),c=PH.x.c;
  view.innerHTML=gt(mancheB())+`<div class="v" style="gap:12px"><p class="ver">Catégorie</p><div class="q">${q.q}</div>${my?`<div class="bom"><svg viewBox="50 -10 250 235" role="img" aria-label="La bombe est chez toi">${BOMBE}</svg></div>`:`<div class="bom"><div class="hold"><span>${ava(p)}</span><h2>${real(p)} tient la bombe</h2></div></div>`}</div>${my?`<div class="foot"><p class="ctr ver">À toi ! Dis ta réponse à voix haute.</p><button class="bt" id="pass" style="min-height:84px;font-size:22px">C’est dit, je passe la bombe</button></div>`:`${hote?'<button class="ln" id="aide">Passer la bombe à sa place</button>':''}<div class="who">${J().map(i=>`<span class="${G.alive.includes(i)?'ok':''}" style="animation:none">${ava(i)}</span>`).join('')}</div>`}`;
  if(my)$('#pass').onclick=e=>{e.target.disabled=true;hote?passe():repond(c)};
  if($('#aide'))$('#aide').onclick=passe;
  if(hote&&!ici(p))later(()=>{if(PH.x.c==c&&!ici(p))passe()},2500)};
 G.guette=guette;G.maj();
 if(hote)later(()=>{const x=G.alive[PH.x.h];H.alive=G.alive.filter(p=>p!=x);H.tot[x]=H.out.length;H.out=[...H.out,x];if(H.alive.length==1)H.tot[H.alive[0]]=H.in.length-1;phase('boum',{...base(),qi:G.qi,alive:H.alive,out:H.out})},rnd(16000,38000))}
function vBoum(){const p=G.out.at(-1),n=G.alive.length;
 put(gt(mancheB())+`<div class="v" style="justify-content:center"><div class="hold"><span class="pop">${ava(p)}</span><h1>Boum ! ${p==me()?'Tu sors du jeu':`${real(p)} sort du jeu`}</h1><p>${n>1?`Encore ${n} joueurs en course.`:`${G.alive[0]==me()?'Tu restes':real(G.alive[0])+' reste'} en dernier.`}</p></div></div><div class="foot">${hb(n>1?'bnext':'result',n>1?'Nouvelle manche':'Voir le résultat')}</div>`,9,'boum');confetti(0,1)}
A.bnext=()=>hote&&bombeN();

/* ---------- décors d'ambiance ---------- */
let faits={};
function decor(){const f=document.documentElement.dataset.fete,o=$('#deco');if(o.dataset.f==(f||''))return;o.dataset.f=f||'';o.innerHTML='';if(!f)return;
 const root=document.documentElement.style,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
 if(f=='an'){
  const ec=(x,X,Y0,s,c)=>{x.save();x.translate(X,Y0);x.rotate(rnd(0,3));x.fillStyle=c;x.beginPath();for(let i=0;i<6;i++)x.lineTo(s*Math.cos(i*1.047),s*Math.sin(i*1.047));x.fill();x.restore()};
  if(!faits.an){const [c,x]=mk(300,300),t=['#fff8dc','#ffe9a3','#ffd45c','#f5b52f','#d9921f','#b87414','#fff','#ffcf9a'];x.fillStyle='#e0a22b';x.fillRect(0,0,300,300);for(let i=0;i<9000;i++)ec(x,rnd(0,300),rnd(0,300),rnd(1,2.5),pick(t));faits.an=c.toDataURL()}
  root.setProperty('--glit',`url(${faits.an})`);
  // trois couches de paillettes qui scintillent à tour de rôle : denses en haut et sur les bords, légères derrière le texte
  const t=['#ffe9a3','#ffd45c','#f5b52f','#fff8dc','#ff9ecb','#8fc7ff'];
  for(let k=0;k<3;k++){const [c,x]=mk(840,1720);x.scale(2,2);for(let i=0;i<620;i++){const X=rnd(0,420),Y0=rnd(0,860),bord=Math.min(X,420-X)/210,p=.06+.8*Math.exp(-Y0/50)+.3*Math.exp(-bord*10)+.35*Math.exp(-(860-Y0)/60);if(Math.random()<p){x.globalAlpha=rnd(.55,1);ec(x,X,Y0,rnd(.7,2.3),t[Math.random()<.86?ri(4):4+ri(2)])}}c.style.animationDelay=-k*.9+'s';o.append(c)}
  o.insertAdjacentHTML('beforeend',Array.from({length:6},(_,i)=>`<svg viewBox="-10 -10 20 20" style="left:${i%2?rnd(80,97):rnd(1,16)}%;top:${i*16+rnd(0,8)}%;width:${rnd(14,30)}px;animation-delay:-${rnd(0,4)}s"><path d="M0-10Q1-1 10 0 1 1 0 10-1 1-10 0-1-1 0-10z" fill="#fff3c4"/></svg>`).join(''))}
 else{
  // pull de Noël : motifs tricotés blancs sur rouge
  const m=['..................','#...#...#...#...#.','.#.#.#.#.#.#.#.#.#','..#...#...#...#...','..................','....#........#....','...###...#..#.#..#','..#####...#.#.#.#.','...###.....#####..','..#####..##.###.##','.#######...#####..','...###....#.#.#.#.','.#######.#..#.#..#','#########....#....','....#.............','..................','#...#...#...#...#.','.#.#.#.#.#.#.#.#.#','..#...#...#...#...','..................','..................'];
  const w=m[0].length-0,q=8,vv=(x,y)=>`M${x*q} ${y*q}l${q/2} ${q*.45} ${q/2}-${q*.45}v${q*.62}l-${q/2} ${q*.45}-${q/2}-${q*.45}z`;
  const g=m.flatMap((l,y)=>[...l.slice(0,w)].map((c,x)=>c=='#'?vv(x,y):'')).join('');
  root.setProperty('--pull',`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*q}" height="${m.length*q}"><path d="${g}" fill="#fff"/></svg>`)}")`);
  o.innerHTML='<b></b>'+Array.from({length:10},()=>`<i style="left:${rnd(0,98)}%;--s:${rnd(4,9)}px;animation-duration:${rnd(7,14)}s;animation-delay:-${rnd(0,14)}s"></i>`).join('')}}

/* ---------- confettis ---------- */
let cf=0;const cv=$('#conf'),cx=cv.getContext('2d');
const noConf=()=>{cancelAnimationFrame(cf);cx.clearRect(0,0,cv.width,cv.height)};
function confetti(big,burst){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;noConf();const w=cv.width=cv.clientWidth,h=cv.height=cv.clientHeight,cs=[R,Y,P,B,TQ,C],t0=performance.now();
 const a=Array.from({length:big?170:80},()=>burst?{x:w/2,y:h*.4,vx:rnd(-9,9),vy:rnd(-13,4)}:{x:rnd(0,w),y:rnd(-h*(big?1.2:.7),0),vx:rnd(-1,1),vy:rnd(2,5)}).map(p=>({...p,s:rnd(7,15),c:pick(cs),r:rnd(0,6),k:ri(3)}));
 let pt=t0;const f=t=>{const d=Math.min(3,(t-pt)/16.7);pt=t;cx.clearRect(0,0,w,h);for(const p of a){p.vy+=burst?.3*d:.02*d;p.x+=p.vx*d;p.y+=p.vy*d;p.r+=.06*d;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.beginPath();p.k==0?cx.arc(0,0,p.s/2,0,7):p.k==1?cx.rect(-p.s/2,-p.s/4,p.s,p.s/2):cx.arc(0,0,p.s/1.6,0,Math.PI);cx.fill();cx.restore()}if(t-t0<(big?7000:3800))cf=requestAnimationFrame(f);else noConf()};cf=requestAnimationFrame(f)}

/* ---------- image souvenir ---------- */
async function souvenir(){const g=general(),c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d'),F='Anybody, Figtree, sans-serif';try{await Promise.all([document.fonts.load('900 60px Anybody'),document.fonts.load('700 40px Figtree')])}catch{}
 const css=getComputedStyle(document.documentElement);x.fillStyle=css.getPropertyValue('--sol');x.fillRect(0,0,1080,1350);x.fillStyle=R;x.fillRect(0,0,1080,790);
 for(let i=0;i<46;i++){x.save();x.translate(rnd(0,1080),rnd(0,560));x.rotate(rnd(0,6));x.fillStyle=pick([Y,P,B,TQ,C]);i%2?x.fillRect(-14,-7,28,14):(x.beginPath(),x.arc(0,0,11,0,7),x.fill());x.restore()}
 const T=(t,X,y,f,col,al='left',mw)=>{x.font=f;x.fillStyle=col;x.textAlign=al;x.fillText(t,X,y,mw)};
 T(S.room.name,64,132,`900 78px ${F}`,K,'left',950);T(new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}),64,190,'700 36px Figtree, sans-serif',K);
 const im=(p,X,y,w)=>new Promise(r=>{const i=new Image;i.onload=()=>{x.drawImage(i,X,y,w,w);r()};i.onerror=r;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(av(S.P[p],1,`width="${w}" height="${w}"`).replace(...(S.fete?['viewBox="0 0 100 100"','viewBox="-19 -38 138 138"']:['',''])))});
 for(const [k,X,w,H] of [[1,70,240,150],[0,350,380,250],[2,770,240,100]]){const e=g[k];if(!e)continue;x.fillStyle=k?C:Y;x.beginPath();x.roundRect(X-(k?10:0),790-H,k?260:380,H,[28,28,0,0]);x.fill();T(e.r,X+w/2,790-H+(k?72:100),`900 ${k?64:96}px ${F}`,K,'center');await im(e.p,X,790-H-w-8,w)}
 g.forEach((e,i)=>{const y=888+i*82;T(e.r,64,y,`900 44px ${F}`,Y);T(S.P[e.p].n,140,y,'800 44px Figtree, sans-serif',C);T(nf(e.s)+' pts',1016,y,`900 44px ${F}`,C,'right')});
 T(`${S.hist.length} jeu${S.hist.length>1?'x':''} joué${S.hist.length>1?'s':''} avec ${NOM}`,64,1306,'600 32px Figtree, sans-serif',C);
 ask(`<h2>Votre image souvenir</h2><img alt="Podium de la soirée" src="${c.toDataURL('image/png')}"><p id="svt" class="sm">Appuie longuement sur l’image pour l’enregistrer ou l’envoyer.</p><div id="svb"></div><button class="ln" data-a="shut">Fermer</button>`);
 try{const d=await window.claude?.use?.('downloads');if(d&&$('#svb')){$('#svb').innerHTML=bt('','Enregistrer l’image');$('#svt').remove();$('#svb button').onclick=()=>c.toBlob(b=>d.save({filename:'souvenir-soiree.png',data:b}).then(()=>toast('Image enregistrée'),()=>toast('L’image n’a pas été enregistrée')))}}catch{}}

/* ---------- démarrage ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&b.dataset.a&&!b.disabled)A[b.dataset.a]?.(b.dataset.v??'')});
// toucher un bonhomme le fait rire et sauter
document.addEventListener('pointerdown',e=>{const a=e.target.closest?.('.av');if(!a||a.closest('.ill,.mem,.lk'))return;a.classList.remove('hop');void a.getBoundingClientRect();a.classList.add('hop');setTimeout(()=>a.classList.remove('hop'),720)});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!dlg.hidden)shut()});
$('#app').insertAdjacentHTML('beforeend','<div id="etat" role="status" hidden></div>');
// bandeau quand un téléphone décroche ; après un moment, n'importe qui peut reprendre la main
let seul=0,coupe=0;
setInterval(()=>{const e=$('#etat');let h='';if(CODE&&scr!='home'){coupe=NET.connecte?0:coupe+1;const perdu=!hote&&PROF&&S.me>=0&&!chef();seul=perdu&&NET.connecte?seul+1:0;
  if(coupe>3)h='Connexion perdue, retour en cours…';else if(seul>1)h=`<span>Le téléphone de ${real(S.host)} ne répond plus…</span>${seul>14?'<button data-a="relais">Je prends le relais</button>':''}`}
 if(e.innerHTML!=h)e.innerHTML=h;e.hidden=!h;if(G?.guette)G.guette()},1000);
// l'écran reste allumé pendant la partie
let veille=null;const eveil=async()=>{if(!CODE||document.hidden||veille&&!veille.released)return;try{veille=await navigator.wakeLock?.request('screen')}catch{}};
document.addEventListener('click',eveil);document.addEventListener('visibilitychange',()=>{if(!document.hidden){eveil();NET.reveil()}});
if('serviceWorker' in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
{const lien=(new URLSearchParams(location.search).get('p')||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);let d=null;try{d=JSON.parse(STOCK.getItem(KEY))}catch{}
 if(lien&&STOCK===window.localStorage)history.replaceState(null,'',location.pathname);
 if(d?.CODE&&Date.now()-d.d<8*36e5&&(!lien||lien==d.CODE))reprise(d);
 else if(lien.length==4)rejoindre(lien);else A.home()}

}
