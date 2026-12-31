// Liaison entre téléphones. Chaque téléphone diffuse son état complet (« absolu ») dès qu'il change et toutes les 2 secondes :
// un message perdu est donc rattrapé tout seul. Trois relais gratuits en parallèle : si l'un tombe, l'autre continue.
// ?essai dans l'adresse : chaque onglet compte comme un téléphone différent, pour tester sur un seul appareil
const STOCK=(()=>{try{return /[?&]essai/.test(location.search)?sessionStorage:localStorage}catch{return{getItem(){return null},setItem(){},removeItem(){}}}})();
const NET=(()=>{
 const RELAIS=window.NET_RELAIS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt'];
 let pid;try{pid=STOCK.getItem('bh-pid')}catch{}
 if(!pid){pid=Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>x.toString(36)).join('').slice(0,9);}
 try{STOCK.setItem('bh-pid',pid)}catch{}
 let cs=[],sujet='',etat={},pairs=new Map(),n=0,cb=()=>{},t=0,due=0;
 const envoie=()=>{due=0;if(!sujet)return;const m=JSON.stringify({p:pid,n:++n,t:Date.now(),e:etat});cs.forEach(c=>{if(c.connected)try{c.publish(sujet+'/'+pid,m,{qos:0})}catch{}})};
 const recoit=(top,b)=>{if(!top.startsWith(sujet+'/'))return;let m;try{const s=b.toString();if(s.length>60000)return;m=JSON.parse(s.replace(/</g,'‹'))}catch{return}
  if(!m||typeof m.p!='string'||m.p==pid||top!=sujet+'/'+m.p||!m.e||typeof m.e!='object')return;
  const x=pairs.get(m.p);if(x&&(m.t<x.t||m.t==x.t&&m.n<=x.n)){return}
  const neuf=!x||!x.la,ch=neuf||JSON.stringify(x.e)!=JSON.stringify(m.e);pairs.set(m.p,{t:m.t,n:m.n,e:m.e,vu:Date.now(),la:true});if(ch)cb(m.p);if(neuf)envoie()};
 return{pid,
  get connecte(){return cs.some(c=>c.connected)},
  ouvrir(code,f){this.fermer();cb=f;sujet='brouhaha-jeux/v1/'+code;cs=RELAIS.map(u=>{const c=mqtt.connect(u,{clientId:'bh_'+pid+'_'+Math.random().toString(36).slice(2,8),clean:true,keepalive:20,reconnectPeriod:1500,connectTimeout:8000});
    c.on('connect',()=>{c.subscribe(sujet+'/+',{qos:0},()=>envoie());cb(null)});c.on('message',recoit);c.on('error',()=>{});c.on('close',()=>cb(null));return c});
   t=setInterval(()=>{envoie();const now=Date.now();pairs.forEach((x,p)=>{if(x.la&&now-x.vu>11000){x.la=false;cb(p)}})},2000)},
  fermer(){clearInterval(t);const l=cs;cs=[];l.forEach(c=>{try{c.end(true)}catch{}});sujet='';etat={};pairs=new Map()},
  // met à jour mon état ; null efface un champ
  dire(o){Object.entries(o).forEach(([k,v])=>{if(v===null)delete etat[k];else etat[k]=v});if(!due){due=1;setTimeout(envoie,25)}},
  // retour d'un écran verrouillé : on force une nouvelle connexion sans attendre
 reveil(){if(!sujet)return;cs.forEach(c=>{if(!c.connected)try{c.reconnect()}catch{}});envoie()},
 pairs:()=>pairs,la:p=>p==pid||!!pairs.get(p)?.la}
})();
// hasard partagé : la même graine donne le même tirage sur tous les téléphones
function avecGraine(g,f){const v=Math.random;let a=g>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return f()}finally{Math.random=v}}
