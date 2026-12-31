// Sources vérifiées : [début de question ou premier indice, source]. Le reste affiche « Source à compléter ».
{
const W='Wikipédia';
const SRC=`Comment s’appelle la nuit du 31 décembre en Écosse|${W}
Où une boule lumineuse|${W}
Combien de coups de cloche|Nippon.com
Quelle chanson les Anglo-Saxons|${W}
Quel pays passe en premier|Time and Date
Quel roi de France a fixé|${W}
Dans quelle ville a lieu le célèbre concert|Office de tourisme de Vienne
Quelle marche clôt|Office de tourisme d’Autriche
Quel plat mange-t-on au Japon|Nippon.com
En Grèce, que cache-t-on|${W}
Quelle ville brésilienne|Gazeta Esportiva
Comment s’appelle le Nouvel An juif|${W}
À quelle saison fête-t-on Norouz|${W}
Quel métier exerçait Dom Pérignon|World History Encyclopedia
Comment s’appelle le petit fil de fer|${W}
En Écosse, que doit apporter|Star Tribune
Qui a écrit Un chant de Noël|${W}
Qui chante All I Want|${W}
Qui chante Last Christmas|${W}
Quel pays offre chaque année un sapin|Le Tribunal du Net
De quel pays vient le stollen|${W}
Qui apporte des cadeaux aux enfants italiens|${W}
Quelle ville française se dit capitale|${W}
À quel pays appartient l’île Christmas|${W}
Quel est le renne au nez rouge|${W}
Quel ballet se déroule|${W}
De quelle région de France la tradition du sapin|Ville de Paris
Combien de desserts compte|${W}
Quelle pression règne|Nicolas Feuillatte
Combien d’heures s’écoulent|Time and Date
En quelle année le 1er janvier|${W}
Combien de kilos de confettis|${W}
À quelle vitesse peut partir|Futura
En quelle année a eu lieu la première course|Gazeta Esportiva
Combien de litres contient une bouteille Nabuchodonosor|Comité Champagne
En quelle année la boule de Times Square|${W}
Combien de cadeaux reçoit-on|Calcul d’après la chanson
En quelle année est né le renne|${W}
En quelle année Casse-Noisette|${W}
En quelle année est paru Un chant|${W}
En quelle année est sorti All I Want|${W}
De quelle année date la première trace|Office de tourisme de Sélestat
Combien de minutes compte une année|Calcul
Combien de secondes contient la dernière|Calcul
Combien de secondes compte une journée|Calcul
Aux Philippines, quelle forme|Afar
En Allemagne et en Finlande|Afar
Au Brésil, combien de vagues|New Zealand Herald
En Irlande, que tapait-on|Star Tribune
En Grèce, que suspend-on|Farmers’ Almanac
En Écosse, qui porte le plus chance|Sunset
En Russie, que fait-on|EF
En Équateur, que brûle-t-on|Tunisie Numérique
En Colombie, avec quoi|New Zealand Herald
Que font beaucoup de Danois|Afar
Dans une crèche catalane|${W}
En Autriche, quelle créature|${W}
Au pays de Galles|${W}
En Islande, combien de pères|Voyages Pirates
Au Mexique, dans quel légume|${W}
En Norvège, que cache-t-on|Liligo
En Ukraine, quelle décoration|Liligo
En Catalogne, que frappe-t-on|${W}
En Islande, qui dévore|${W}
À Gävle, en Suède|${W}
De la première à la dernière à fêter|Time and Date
Du plus petit au plus gros format|Comité Champagne
De la plus petite à la plus grande bouteille|Comité Champagne
Lequel n’est pas un format de bouteille|Comité Champagne
Dans quel pays la pizza hawaïenne|${W}
Quel grade porte Nils|${W}
Que veut dire le mot japonais|${W}
Contre qui l’armée australienne|${W}
À quoi servait la pâte à modeler|${W}
À quoi devait servir le papier bulle|Smithsonian Magazine
Que collectionne un tyro|${W}
En Angleterre, après quoi court-on|${W}
Qu’a réussi à vendre l’escroc|${W}
Au Danemark, que jette-t-on sur|Le Petit Journal
En Suisse, quel animal|National Geographic
Selon l’anecdote, quels animaux|History Facts
Quelle est la longueur du viaduc de Millau|${W}
Combien de ponts compte environ Venise|${W}
Quelle est la longueur de la Loire|${W}
Quelle est la longueur de la Seine|${W}
En quelle année l’Opéra de Sydney|${W}
Combien de mètres mesure la tour Montparnasse|${W}
Quel est le plus long fleuve de France|${W}
Quel festival rennais|${W}
Un moine|World History Encyclopedia
Combien de calories contient environ une coupe|Croq’Kilos
Combien de mètres mesure la chèvre|NPR
En quelle année Tino Rossi|Paris Match
Qui a rendu célèbre Petit Papa|Paris Match
En quelle année est sorti Maman|SensCritique
En quelle année est sorti le film Le Père Noël|SensCritique
En quelle année est sorti Love Actually|SensCritique
Du plus ancien au plus récent film de Noël|SensCritique
Des films de Noël, du plus ancien|SensCritique
Une boule géante|${W}`.split('\n').map(l=>l.split('|'));
BANK.forEach((b,g)=>b.forEach(q=>{if(q.s)return;const k=g==8?q.c[0]:q.q,m=SRC.find(x=>k.startsWith(x[0]));if(m)q.s=m[1]}));
}
