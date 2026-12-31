// L'intrus : une image par réponse, dans l'ordre des réponses (la première est la bonne).
// Un titre = la photo libre de cet article de Wikipédia en français ; sinon un pictogramme.
const VIGNETTES={
'Lequel de ces monuments ne se situe pas dans une capitale ?':['Sagrada Família','Tour Eiffel','Colisée','Big Ben'],
'Lequel de ces lieux n’est pas en Bretagne ?':['Mont-Saint-Michel','Saint-Malo','Alignements de Carnac','Pointe du Raz','Fort-la-Latte'],
'Quel dessert n’est pas breton ?':['Canelé','Kouign-amann','Far breton','Gâteau breton'],
'Quel instrument n’est pas de la même famille ?':['Clarinette','Violon','Alto (violon)','Violoncelle','Contrebasse'],
'Laquelle de ces villes n’est pas une capitale ?':['Opéra de Sydney||Sydney','Ottawa','Wellington','Cathédrale Notre-Dame-de-l\'Apparition de Brasilia||Cathédrale de Brasilia||Palais du Planalto||Palais de l\'Aurore'],
'Laquelle de ces villes n’est pas en Italie ?':['Palais de Dioclétien||Split','Bologne','Turin','Vérone','Pise'],
'Laquelle de ces îles n’est pas grecque ?':['Majorque','Santorin','Corfou','Mykonos','Crète'],
'Lequel de ces pays n’a pas l’euro ?':['Drapeau du Danemark','Drapeau du Portugal','Drapeau de la Finlande','Drapeau de l\'Irlande','Drapeau de la Grèce'],
'Laquelle de ces villes n’est pas au bord de la mer ?':['Plaza Mayor (Madrid)||Puerta de Alcalá||Palais royal de Madrid','Parc Güell||Casa Batlló','Lisbonne','Naples','Copenhague'],
'Laquelle n’est pas une ville du Japon ?':['Séoul','Kyoto','Osaka','Hiroshima','Nara'],
'Lequel de ces pays n’est pas une île ?':['Drapeau du Portugal','Drapeau de l\'Islande','Drapeau de Madagascar','Drapeau de Cuba','Drapeau du Sri Lanka'],
'Lequel n’est pas un fleuve français ?':['Tage','Garonne','Rhône','Loire','Seine'],
'Lequel de ces pays n’est pas en Amérique du Sud ?':['Drapeau du Panama','Drapeau de l\'Uruguay','Drapeau de la Colombie','Drapeau du Paraguay'],
'Quel drapeau ne comporte pas de rouge ?':['Acropole d\'Athènes','Cervin','Mont Fuji','Chutes du Niagara','Château du Wawel'],
'Lequel n’est pas une planète du système solaire ?':['Pluton (planète naine)','Neptune (planète)','Uranus (planète)','Saturne (planète)','Mercure (planète)'],
'Laquelle de ces étendues d’eau est un lac ?':['Lac Titicaca','Mer Baltique','Mer Égée','Mer Noire','Mer Adriatique'],
'Lequel de ces monuments n’est pas à Paris ?':['Château de Chambord','Opéra Garnier','Panthéon (Paris)','Basilique du Sacré-Cœur de Montmartre'],
'Lequel n’est pas un élément de cathédrale ?':['🚢','Nef','Transept','Abside','Chœur (architecture)'],
'Lequel n’est pas un type de toit ?':['Linteau (architecture)','Mansarde||Toit à la Mansart||Toit brisé','Croupe (architecture)','Shed (architecture)||Toiture en dents de scie||Toit en dents de scie||Toiture à redans partiels'],
'Laquelle n’est pas une colonne antique ?':['Architecture gothique','Ordre dorique','Ordre ionique','Ordre corinthien'],
'Lequel n’est pas en Égypte ?':['Pétra','Grande salle hypostyle de Karnak||Grande salle hypostyle||Temple d\'Amon-Rê (Karnak)||Dromos||Karnak','Temple de Louxor','Temples d\'Abou Simbel','Pyramides de Gizeh'],
'Lequel n’est pas un pont ?':['Parthénon','Golden Gate Bridge','Pont du Rialto','Pont Charles'],
'Lequel n’est pas un fromage français ?':['Manchego','Comté (fromage)','Reblochon','Munster (fromage)','Cantal (fromage)'],
'Lequel n’est pas une forme de pâtes ?':['Pesto','Penne (pâtes)||Penne rigate||Pâtes alimentaires','Farfalle','Orecchiette'],
'Lequel n’est pas un agrume ?':['Grenade (fruit)','Citron','Citrus maxima||Pomelo||Pamplemoussier','Kumquat'],
'Quel cocktail ne contient pas de rhum ?':['Margarita (cocktail)','Mojito','Piña colada','Daïquiri'],
'Lequel n’est pas une spécialité italienne ?':['Paella','Risotto','Polenta','Osso buco'],
'Lequel n’est pas un légume racine ?':['Épinard','Carotte','Navet','Radis rose||Radis cultivé||Raphanus sativus','Betterave rouge||Betterave potagère||Betterave sucrière'],
'Quel vin n’est pas un bordeaux ?':['Pommard','Château Margaux','Pauillac','Saint-Émilion'],
'Lequel n’est pas un instrument à vent ?':['Harpe','Hautbois','Trombone (instrument)||Trombone à coulisse||Trombone ténor','Flûte traversière','Tuba (instrument)||Tuba (musique)||Tuba||Tuba contrebasse'],
'Lequel n’est pas une danse ?':['Sitar','Tango (danse)||Tango argentin','Valse','Salsa||Danse salsa||Salsa cubaine||Casino (danse)','Flamenco'],
'Lequel n’est pas un opéra ?':['🦢','🌹','🥂','🪄'],
'Lequel n’est pas un film de Steven Spielberg ?':['👽','🚲','🦈','🦖'],
'Lequel n’est pas un film Pixar ?':['🧅','🏎️','🤖','💀','🛵'],
'Lequel n’est pas un des sept nains ?':['💭','😠','🤧','🤪','😊','🤓'],
'Laquelle n’est pas une maison de Poudlard ?':['🐴','🦁','🦅','🦡','🐍'],
'Lequel n’est pas une décoration de Noël ?':['Muguet de mai','Guirlande électrique||Guirlande lumineuse||Guirlande','Boule de Noël','⭐','Couronne de l\'Avent'],
'Lequel n’est pas un renne du père Noël ?':['❄️','🌪️','💃','☄️','💘'],
'Lequel ne fait pas partie des treize desserts provençaux ?':['Canelé','Nougat','Figue','Datte'],
'Lequel n’est pas un porte-bonheur du Nouvel An ?':['☂️','Lentille cultivée','Raisin','Viscum album||Gui||Gui (botanique)'],
'Laquelle de ces villes ne fête pas minuit avant Paris ?':['Lisbonne','Opéra de Sydney||Sydney','Tokyo','Cathédrale Saint-Basile-le-Bienheureux||Cathédrale Saint-Basile-le-Bienheureux de Moscou||Place Rouge||Kremlin de Moscou'],
'Laquelle n’est pas une fête juive ?':['Divali','Hanoucca','Pessa\'h','Yom Kippour'],
'Quel vêtement n’est pas traditionnel d’Asie ?':['Poncho','Kimono','Sari (vêtement)','Hanbok'],
'Lequel n’est pas un mammifère ?':['Manchot','Dauphin','Chiroptera','Baleine à bosse'],
'Laquelle n’est pas une des sept merveilles du monde antique ?':['Colisée','Phare d\'Alexandrie','Colosse de Rhodes','Pyramide de Khéops'],
'Lequel n’est pas un félin ?':['Hyène','Lynx boréal||Lynx','Puma','Guépard'],
'Lequel n’est pas un os ?':['Muscle deltoïde','Fémur','Tibia','Humérus'],
'Laquelle n’est pas une île bretonne ?':['Passage du Gois||Noirmoutier-en-l\'Île','Ouessant','Île de Groix','Île-de-Bréhat','Île de Sein'],
'Laquelle de ces villes n’est pas dans le Finistère ?':['Lorient','Quimper','Morlaix','Concarneau','Brest'],
'Lequel n’est pas une spécialité bretonne ?':['Calisson','Kig ha farz','Chouchen','Galette bretonne||Sablé breton||Traou Mad||Sablé'],
'Lequel de ces mots n’est pas breton ?':['Fjord','Dolmen','Menhir','Bijou'],
'Lequel n’est pas à Brest ?':['Place des Lices (Rennes)','Tour Tanguy','Pont de Recouvrance','Océanopolis'],
'Lequel de ces animaux ne pond pas d’œufs ?':['Koala','Ornithorynque','Tortue','Autruche||Struthio'],
'Laquelle n’est pas une vraie phobie ?':['🍪','🔘','🤡','🔢'],
'Laquelle n’est pas une façon de dire bonne année ?':['Drapeau de l\'Italie','Drapeau du Royaume-Uni','Drapeau de l\'Espagne','Drapeau de la Bretagne'],
'Lequel n’est pas un accessoire de réveillon ?':['Râteau||Fenaison||Fourche (outil)','🥳','🎉','Confetti'],
'Laquelle n’est pas une fête de Nouvel An ?':['Thanksgiving','Fête du Têt','Norouz','Hogmanay'],
'Quelle ville ne fête pas le Nouvel An en été ?':['Hallgrímskirkja||Reykjavik','Opéra de Sydney||Sydney','Obélisque de Buenos Aires||Teatro Colón||Buenos Aires','Le Cap','Mont du Pain de Sucre||Pain de Sucre (Rio de Janeiro)||Pain de Sucre||Copacabana'],
'Quelle tradition du Nouvel An est inventée ?':['✂️','🍽️','🍇','🔥'],
'Quel vin ne fait pas de bulles ?':['Chablis (AOC)||Vignoble de Chablis||Chablis (Yonne)','Crémant','Prosecco','Cava (vin)'],
'Lequel n’est pas un personnage de la crèche ?':['🎅','🧔','👑','🐂'],
'Lequel n’est pas un film de Noël ?':['🦈','🧝','❤️','🎁'],
'Laquelle n’est pas une chanson de Noël ?':['🎸','🛷','🌙','🎄'],
'Lequel n’est pas un dessert de Noël ?':['Gaspacho','Panettone','Stollen','Bûche de Noël'],
'Lequel n’est pas un Roi mage ?':['🎩','🪙','🕯️','🏺'],
'Lequel n’est pas un arbre utilisé comme sapin de Noël ?':['Baobab africain','Sapin de Nordmann','Épicéa commun','Sapin noble']
};
// les questions sans image possible (portraits, nombres…) ne sont plus tirées
BANK[7]=BANK[7].filter(q=>q.im||(q.v=VIGNETTES[q.q]));
const VIG=(()=>{const K='bh-vignettes-3';let m={},cours=null;try{m=JSON.parse(localStorage.getItem(K))||{}}catch{}
 const url=w=>w.split('||').map(t=>m[t]).find(Boolean);
 const wiki=t=>/^[A-Za-zÀ-ÿ]/.test(t);
 const pose=()=>document.querySelectorAll('.vg[data-w]:empty').forEach(e=>{if(e.n==2)return;if(e.n)e.n=2;const u=url(e.dataset.w);if(!u)return;const i=new Image;i.alt='';i.onload=()=>e.replaceChildren(i);i.onerror=()=>{if(!e.n){e.n=1;setTimeout(()=>e.isConnected&&!e.firstChild&&pose(),2500)}};i.src=u});
 // liste des photos demandée une seule fois à Wikipédia, puis gardée sur le téléphone
 const charge=()=>{const l=[...new Set(BANK[7].flatMap(q=>q.v||[]).filter(wiki).flatMap(t=>t.split('||')))].filter(t=>!(t in m));if(!l.length)return Promise.resolve(pose());
  return cours??=(async()=>{try{for(let k=0;k<l.length;k+=50){const lot=l.slice(k,k+50),r=await fetch('https://fr.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=500&pilimit=50&titles='+encodeURIComponent(lot.join('|')));if(!r.ok)break;const d=(await r.json()).query,vers={};
    [...d.normalized||[],...d.redirects||[]].forEach(x=>vers[x.from]=x.to);const im={};d.pages.forEach(p=>im[p.title]=p.thumbnail?.source||'');
    lot.forEach(t=>{let x=t;for(let i=0;i<4&&vers[x];i++)x=vers[x];m[t]=im[x]||''})}
   try{localStorage.setItem(K,JSON.stringify(m))}catch{}}catch{}cours=null;pose()})()};
 return{charge,pose,m,url,
  // vignette d'une réponse : la photo se pose dès qu'elle arrive
  html:t=>wiki(t)?`<i class="vg" data-w="${t.replace(/"/g,'&quot;')}"></i>`:`<i class="vg"><u>${t}</u></i>`,
  // photos de la question suivante chargées d'avance
  avance:q=>(q?.v||[]).forEach(t=>{if(url(t))new Image().src=url(t)})}})();
