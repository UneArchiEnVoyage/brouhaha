// « T'es où ? » : retrouver un lieu sur la carte du monde.
// Photos : fichier|thème|nom|lat|lon|explication. Les photos g-… viennent d'ISO Republic (CC0).
BANK[12]=[];
const TL={vo:VO,ge:GE,no:NO,na:NA,ga:GA,ar:AR,br:BR};
`z-eiffel.jpg|ar|Paris, la tour Eiffel|48.858|2.294|Facile, celle-là. Encore fallait-il viser juste.
z-colisee.jpg|ar|Rome, le Colisée|41.890|12.492|Au cœur de la capitale italienne.
z-bigben.jpg|vo|Londres, Big Ben|51.501|-0.125|Au bord de la Tamise.
z-liberte.jpg|vo|New York, la statue de la Liberté|40.689|-74.045|Sur une petite île, à l’entrée du port.
z-sagrada.jpg|ar|Barcelone, la Sagrada Família|41.404|2.174|Le plafond de la basilique de Gaudí.
z-machu.jpg|vo|Le Machu Picchu, au Pérou|-13.163|-72.545|Dans les Andes, à environ 2 400 mètres d’altitude.
z-goldengate.jpg|vo|San Francisco, le Golden Gate|37.820|-122.478|Sur la côte ouest des États-Unis.
z-canyon.jpg|ge|Le Grand Canyon|36.100|-112.100|En Arizona, aux États-Unis.
z-monumentvalley.jpg|ge|Monument Valley|36.980|-110.100|À la frontière de l’Utah et de l’Arizona.
pagode.jpg|ar|Pékin, le palais d’Été|39.999|116.273|Au nord-ouest de la capitale chinoise.
g-venise.jpg|ar|Venise|45.439|12.342|Le campo Santi Giovanni e Paolo, loin de la foule de Saint-Marc.
g-florence.jpg|ar|Florence|43.773|11.256|La coupole du Duomo est signée Brunelleschi.
g-garde.jpg|ge|Le lac de Garde|45.870|10.870|Dans le nord de l’Italie, au pied des Alpes.
g-pantheon.jpg|ar|Rome, le Panthéon|41.899|12.477|Sa coupole est ouverte en son centre : quand il pleut, il pleut dedans.
g-vatican.jpg|ar|Le Vatican, la basilique Saint-Pierre|41.902|12.454|Le plus petit État du monde.
g-trevi.jpg|ar|Rome, la fontaine de Trevi|41.901|12.483|Une pièce lancée par-dessus l’épaule, et on revient à Rome.
g-positano.jpg|vo|Positano|40.628|14.485|Sur la côte amalfitaine, au sud de Naples.
g-naples.jpg|vo|Naples|40.828|14.248|Le Castel dell’Ovo, le château de l’Œuf, au bord de l’eau.
g-nagasaki.jpg|vo|Nagasaki|32.750|129.877|Au Japon, sur l’île de Kyushu.
g-shibuya.jpg|vo|Tokyo, le carrefour de Shibuya|35.659|139.700|Des centaines de personnes traversent en même temps.
g-skytree.jpg|ar|Tokyo, la Skytree|35.710|139.811|634 mètres de haut.
g-towerbridge.jpg|ar|Londres, Tower Bridge|51.505|-0.075|À ne pas confondre avec le London Bridge, juste à côté.
g-buckingham.jpg|ar|Londres, Buckingham Palace|51.501|-0.142|Le garde n’a pas bougé pour la photo.
g-barcelone.jpg|vo|Barcelone|41.415|2.125|Vue depuis les hauteurs, avec l’observatoire Fabra.
g-madrid.jpg|ar|Madrid, la Gran Vía|40.420|-3.702|La grande avenue de la capitale espagnole.
g-godafoss.jpg|ge|Goðafoss, en Islande|65.683|-17.550|La cascade des dieux, dans le nord de l’île.
g-piscine.jpg|ge|Seljavallalaug, en Islande|63.565|-19.608|Une piscine d’eau chaude cachée dans la montagne.
g-wat.jpg|ar|Bangkok, le Grand Palais|13.751|100.493|Le temple du Bouddha d’émeraude.
g-singapour.jpg|vo|Singapour|1.290|103.856|Les deux dômes hérissés rappellent le durian, un fruit très malodorant.
g-kuala.jpg|ar|Kuala Lumpur, les tours Petronas|3.158|101.712|En Malaisie. Elles ont été les plus hautes du monde.
g-budapest.jpg|ar|Budapest|47.507|19.046|Le Parlement hongrois, dans la brume du Danube.
g-dubrovnik.jpg|vo|Dubrovnik|42.641|18.110|En Croatie. La ville a servi de décor à Game of Thrones.
g-varsovie.jpg|vo|Varsovie|52.231|21.006|La tour violette est le palais de la Culture et de la Science.
g-cologne.jpg|ar|Cologne, la cathédrale|50.941|6.958|En Allemagne. Sa construction a pris plus de 600 ans.
g-amsterdam.jpg|ar|Amsterdam|52.374|4.912|Le grand bateau vert est le musée NEMO, dessiné par Renzo Piano.
g-lisbonne.jpg|vo|Lisbonne|38.711|-9.137|Les trottoirs en petits pavés et les rails du tramway mettaient sur la voie.
g-rio.jpg|vo|Rio de Janeiro|-22.951|-43.180|La baie de Botafogo et le Pain de Sucre.
g-havane.jpg|vo|La Havane|23.136|-82.359|À Cuba, les vieilles américaines roulent toujours.
g-antelope.jpg|ge|Antelope Canyon|36.862|-111.374|En Arizona, un canyon sculpté par l’eau.
g-hollywood.jpg|vo|Los Angeles, Hollywood|34.134|-118.322|Les lettres étaient bien là, en tout petit.
g-toronto.jpg|vo|Toronto|43.645|-79.380|La plus grande ville du Canada.
g-peggys.jpg|ge|Peggy’s Cove|44.492|-63.919|Un phare de Nouvelle-Écosse, au Canada.
g-vancouver.jpg|vo|Vancouver|49.273|-123.125|Sur la côte ouest du Canada.
g-terreneuve.jpg|ge|Terre-Neuve|49.750|-57.750|Western Brook Pond, dans le parc du Gros-Morne, au Canada.
g-chicago.jpg|vo|Chicago|41.870|-87.615|La ville vue depuis le lac Michigan.
g-timessquare.jpg|na|New York, Times Square|40.758|-73.985|C’est ici qu’une boule lumineuse descend à minuit le 31 décembre.
g-guggenheim.jpg|ar|New York, le musée Guggenheim|40.783|-73.959|Une spirale dessinée par Frank Lloyd Wright.
g-taipei.jpg|vo|Taipei|25.042|121.544|La capitale de Taïwan.
g-bangkok.jpg|vo|Bangkok|13.722|100.517|La capitale de la Thaïlande, vue d’un toit.
g-louvre.jpg|ar|Paris, le Louvre|48.863|2.330|Vu depuis le jardin des Tuileries.
g-arc.jpg|ar|Paris, l’Arc de triomphe|48.874|2.295|Au bout des Champs-Élysées.
g-neuschwanstein.jpg|ar|Le château de Neuschwanstein|47.558|10.750|En Bavière. Il aurait inspiré le château de la Belle au bois dormant.
g-dominicaine.jpg|ge|La République dominicaine|18.700|-68.450|Dans les Caraïbes, à côté d’Haïti.
g-bali.jpg|ar|Bali, le temple d’Ulun Danu Bratan|-8.275|115.167|En Indonésie, au bord d’un lac de montagne.
g-gizeh.jpg|ar|Les pyramides de Gizeh|29.976|31.131|En Égypte, aux portes du Caire.
g-maroc.jpg|ge|Le désert marocain|31.100|-4.000|Des dunes du Sahara, dans le sud-est du Maroc.
g-maui.jpg|ge|Maui, à Hawaï|20.760|-156.460|Des pirogues à balancier, au milieu du Pacifique.`.split('\n').forEach(l=>{const[f,t,q,a,o,e]=l.split('|');BANK[12].push({t:TL[t],q,img:f,p:[+a,+o],e})});

/* ---------- carte : déplacement au doigt, zoom à deux doigts ou avec + et - ---------- */
const GEO={
 y:f=>CARTE.H-1.25*Math.log(Math.tan(Math.PI/4+.4*f*Math.PI/180))*180/Math.PI,
 xy:([a,o])=>[o+180,GEO.y(a)],
 inv:(x,y)=>[2.5*(Math.atan(Math.exp((CARTE.H-y)*Math.PI/180*.8))-Math.PI/4)*180/Math.PI,x-180],
 dist(a,b){const r=Math.PI/180,h=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return 12742*Math.asin(Math.sqrt(h))},
 km:d=>d<1?'moins d’un kilomètre':(d<10?Math.round(d):d<1000?Math.round(d/5)*5:Math.round(d/10)*10).toLocaleString('fr-FR')+' km',
 // el : conteneur ; tap(point) : appelé au toucher. Renvoie {pin, trait, cadrer}
 carte(el,tap){
  el.innerHTML=`<svg preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="te" d="${CARTE.terre}"/><path class="fr" d="${CARTE.front}"/><g></g></svg><div class="pins"></div><div class="zo"><button type="button" aria-label="Zoomer">+</button><button type="button" aria-label="Dézoomer">−</button></div>`;
  const s=el.querySelector('svg'),g=s.querySelector('g'),P=el.querySelector('.pins'),pins=[],box=()=>el.getBoundingClientRect(),doigts=new Map();
  let k=1,cx=180,cy=CARTE.h/2,moved=0,raf=0;
  const W=box().width,H=box().height,k0=W/360;k=Math.max(k0,H/CARTE.h*.72);cx=190;
  const pose=()=>{raf=0;k=Math.min(90,Math.max(k0,k));const w=W/k,h=H/k;cx=w>=360?180:Math.min(360-w/2,Math.max(w/2,cx));cy=h>=CARTE.h?CARTE.h/2:Math.min(CARTE.h-h/2,Math.max(h/2,cy));
   s.setAttribute('viewBox',`${cx-w/2} ${cy-h/2} ${w} ${h}`);pins.forEach(p=>p.el.style.transform=`translate(${(p.x-cx)*k+W/2}px,${(p.y-cy)*k+H/2}px)`)};
  const vite=()=>{raf||=requestAnimationFrame(pose)};
  const zoom=(f,X=W/2,Y=H/2)=>{const a=k;k=Math.min(90,Math.max(k0,k*f));const d=1/a-1/k;cx+=(X-W/2)*d;cy+=(Y-H/2)*d;vite()};
  const loc=e=>{const b=box();return[e.clientX-b.left,e.clientY-b.top]};
  el.onpointerdown=e=>{if(e.target.closest('.zo'))return;el.setPointerCapture?.(e.pointerId);doigts.set(e.pointerId,loc(e));if(doigts.size==1)moved=0;else moved=99};
  el.onpointermove=e=>{const o=doigts.get(e.pointerId);if(!o)return;const n=loc(e);if(doigts.size==1){cx-=(n[0]-o[0])/k;cy-=(n[1]-o[1])/k;moved+=Math.hypot(n[0]-o[0],n[1]-o[1])}
   else{const[a]=[...doigts].filter(([i])=>i!=e.pointerId).map(x=>x[1]);const d0=Math.hypot(o[0]-a[0],o[1]-a[1]),d1=Math.hypot(n[0]-a[0],n[1]-a[1]);if(d0>8)zoom(d1/d0,a[0],a[1])}
   doigts.set(e.pointerId,n);vite()};
  el.onpointerup=e=>{if(!doigts.delete(e.pointerId)||moved>9||!tap)return;const[X,Y]=loc(e);tap(GEO.inv(cx+(X-W/2)/k,cy+(Y-H/2)/k))};
  el.onpointercancel=e=>doigts.delete(e.pointerId);
  el.onwheel=e=>{e.preventDefault();const[X,Y]=loc(e);zoom(e.deltaY<0?1.25:.8,X,Y)};
  const[pl,mo]=el.querySelectorAll('.zo button');pl.onclick=()=>zoom(1.8);mo.onclick=()=>zoom(1/1.8);
  pose();
  return{pin(pt,html,cl=''){const d=document.createElement('div');d.className='pin '+cl;d.innerHTML=`<div>${html}</div>`;P.append(d);const p={el:d};p.va=q=>{[p.x,p.y]=GEO.xy(q);pose()};pins.push(p);p.va(pt);return p},
   trait(a,b){const[x,y]=GEO.xy(a),[X,Y]=GEO.xy(b);g.insertAdjacentHTML('beforeend',`<path d="M${x} ${y}L${X} ${Y}"/>`)},
   cadrer(l){const q=l.map(GEO.xy),X=q.map(p=>p[0]),Y=q.map(p=>p[1]),w=Math.max(...X)-Math.min(...X),h=Math.max(...Y)-Math.min(...Y);k=Math.min(26,(W-90)/Math.max(w,.1),(H-120)/Math.max(h,.1));cx=(Math.max(...X)+Math.min(...X))/2;cy=(Math.max(...Y)+Math.min(...Y))/2-14/Math.max(k,k0);pose()}}}
};
