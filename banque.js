// Grande banque : une ligne par question, champs séparés par |. Premier champ : thème.
{
const T={vo:VO,ge:GE,no:NO,na:NA,tr:TR,cg:CG,mu:MU,ci:CI,ga:GA,in:IN,ar:AR,br:BR,bz:BZ,pe:PE,hu:HU};
const L=s=>s.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));
// Le plus rapide : thème|question|bonne|fausse|fausse|fausse|explication
L(`
vo|Dans quel pays se trouve le Machu Picchu ?|Pérou|Bolivie|Chili|Équateur|La cité inca est perchée à plus de 2 400 mètres.
vo|Quelle ville est surnommée la ville aux cent clochers ?|Prague|Vienne|Budapest|Cracovie|Un surnom qui lui va bien, elle en compte bien plus de cent.
vo|Dans quel pays peut-on visiter les temples d’Angkor ?|Cambodge|Thaïlande|Vietnam|Laos|Angkor Vat figure même sur le drapeau du pays.
vo|Quelle monnaie utilise-t-on au Japon ?|Le yen|Le won|Le yuan|Le baht|Le won est coréen, le yuan chinois et le baht thaïlandais.
vo|Quelle ville est traversée par le Grand Canal et le pont du Rialto ?|Venise|Amsterdam|Bruges|Trieste|Le pont actuel date de la fin du 16e siècle.
vo|Dans quel pays se trouve la cité antique de Pétra ?|Jordanie|Égypte|Syrie|Turquie|La cité rose a été creusée par les Nabatéens.
vo|Dans quel pays se trouve le désert d’Atacama ?|Chili|Pérou|Argentine|Bolivie|C’est l’un des endroits les plus secs du monde.
vo|Dans quelle ville se trouve la fontaine de Trevi ?|Rome|Florence|Naples|Milan|On y jette une pièce pour être sûr de revenir.
vo|Quel archipel appartient à l’Espagne ?|Les Canaries|Les Açores|Madère|Le Cap-Vert|Les Açores et Madère sont portugaises.
vo|Dans quel pays roule-t-on à gauche ?|Irlande|Portugal|Islande|Danemark|Comme au Royaume-Uni, à Malte et à Chypre.
vo|Quel train de légende reliait Paris à Constantinople ?|L’Orient-Express|Le Transsibérien|Le Train Bleu|Le Mistral|Son premier départ date de 1883.
vo|Quelle est la destination du Transsibérien au départ de Moscou ?|Vladivostok|Pékin|Irkoutsk|Astana|Plus de 9 000 kilomètres de voie ferrée.
ge|Quelle est la capitale de l’Australie ?|Canberra|Sydney|Melbourne|Perth|Elle a été créée pour départager Sydney et Melbourne.
ge|Quelle est la capitale du Canada ?|Ottawa|Toronto|Montréal|Vancouver|Elle se trouve en Ontario, à la frontière du Québec.
ge|Quelle est la capitale de la Turquie ?|Ankara|Istanbul|Izmir|Antalya|Elle l’est depuis 1923.
ge|Quel est le plus petit pays du monde ?|Le Vatican|Monaco|Saint-Marin|Nauru|À peine 0,44 kilomètre carré.
ge|Quel est le plus grand océan ?|Le Pacifique|L’Atlantique|L’océan Indien|L’Arctique|Il couvre près d’un tiers de la planète.
ge|Quel fleuve traverse Budapest ?|Le Danube|Le Rhin|L’Elbe|La Vistule|Il sépare Buda de Pest.
ge|Quelle mer borde la Croatie ?|L’Adriatique|La mer Égée|La mer Noire|La mer Tyrrhénienne|L’Italie est juste en face.
ge|Combien d’étoiles compte le drapeau européen ?|12|15|27|10|Ce nombre n’a jamais dépendu du nombre d’États membres.
ge|Quel pays a la forme d’une botte ?|L’Italie|Le Portugal|La Grèce|Le Vietnam|Avec la Sicile au bout du pied.
ge|Quelle est la plus grande île du monde ?|Le Groenland|Madagascar|Bornéo|L’Islande|L’Australie est considérée comme un continent.
ge|Quel pays a la plus longue frontière terrestre avec la France ?|Le Brésil|L’Espagne|La Belgique|L’Allemagne|Grâce à la Guyane !
ge|Quelle chaîne de montagnes sépare la France de l’Espagne ?|Les Pyrénées|Les Alpes|Le Jura|Les Vosges|Elles s’étirent de l’Atlantique à la Méditerranée.
ge|Quel est le plus long fleuve de France ?|La Loire|Le Rhône|La Seine|La Garonne|Environ 1 000 kilomètres.
no|Dans quel pays se trouve la ville de Rovaniemi, résidence officielle du père Noël ?|Finlande|Suède|Norvège|Islande|Juste sur le cercle polaire.
no|De quelle région de France la tradition du sapin de Noël est-elle la plus ancienne ?|L’Alsace|La Savoie|La Bretagne|La Provence|Sélestat en garde une trace écrite de 1521.
no|Combien de desserts compte le Noël provençal ?|13|7|10|12|Ils rappellent les convives de la Cène.
no|Quel gâteau italien mange-t-on à Noël ?|Le panettone|La focaccia|Le tiramisu|La panna cotta|Il vient de Milan.
no|Quel est le renne au nez rouge du père Noël ?|Rodolphe|Tornade|Éclair|Comète|Il a été inventé en 1939 pour un grand magasin de Chicago.
no|Dans le film, quel âge a Kevin dans Maman, j’ai raté l’avion ?|8 ans|6 ans|10 ans|12 ans|Le film est sorti en 1990.
no|Quelle plante suspend-on pour s’embrasser dessous ?|Le gui|Le houx|Le lierre|Le sapin|Le houx, lui, pique.
no|Quel jour fête-t-on la Saint-Nicolas ?|Le 6 décembre|Le 1er décembre|Le 13 décembre|Le 24 décembre|Une grande fête dans l’est et le nord de la France.
no|Quel ballet se déroule le soir de Noël ?|Casse-Noisette|Le Lac des cygnes|Giselle|Coppélia|La musique est de Tchaïkovski.
na|Comment s’appelle la nuit du 31 décembre en Écosse ?|Hogmanay|Burns Night|Samhain|Yule|Édimbourg la fête pendant plusieurs jours.
na|Où une boule lumineuse descend-elle à minuit le 31 décembre ?|Times Square|Trafalgar Square|Copacabana|Place Rouge|La tradition remonte à 1907.
na|Combien de coups de cloche sonnent les temples bouddhistes japonais au Nouvel An ?|108|12|24|365|Un pour chacune des passions humaines.
na|Quelle chanson les Anglo-Saxons chantent-ils à minuit ?|Auld Lang Syne|Danny Boy|Jingle Bells|Amazing Grace|En français, c’est Ce n’est qu’un au revoir.
na|De quelle couleur s’habille-t-on à Rio pour le Nouvel An ?|En blanc|En rouge|En jaune|En vert|En hommage à Iemanjá, déesse de la mer.
na|Quel plat porte-bonheur mange-t-on en Italie au réveillon ?|Des lentilles|Des moules|Du risotto|Des artichauts|Elles symbolisent les pièces de monnaie.
na|Quel saint fête-t-on le 31 décembre ?|Saint Sylvestre|Saint Étienne|Saint Basile|Saint Jean|C’était un pape du 4e siècle.
na|En quel mois commence en général le Nouvel An chinois ?|Janvier ou février|Mars ou avril|Novembre|Décembre|Tout dépend de la lune.
tr|Quel jour les Américains fêtent-ils Thanksgiving ?|Un jeudi|Un dimanche|Un samedi|Un lundi|Le quatrième jeudi de novembre.
tr|Dans quelle ville espagnole se livre-t-on à une bataille de tomates ?|Buñol|Pampelune|Séville|Valence|C’est la Tomatina, fin août.
tr|De quel pays vient la fête des morts Día de los Muertos ?|Mexique|Espagne|Argentine|Cuba|Les autels sont couverts de soucis orange.
tr|Comment s’appelle la fête des couleurs en Inde ?|Holi|Diwali|Onam|Pongal|Diwali est celle des lumières.
tr|Quel pays célèbre Midsommar en dansant autour d’un mât fleuri ?|La Suède|L’Autriche|L’Écosse|La Pologne|Fin juin, quand la nuit ne tombe presque plus.
tr|Dans quel pays danse-t-on le haka ?|Nouvelle-Zélande|Australie|Hawaï|Fidji|C’est une danse maorie, bien plus ancienne que le rugby.
tr|Quelle fête munichoise commence en septembre ?|L’Oktoberfest|Le carnaval|La Saint-Martin|Walpurgis|Malgré son nom, elle démarre en septembre.
cg|Combien d’os compte le corps humain adulte ?|206|186|226|306|Un bébé en a davantage, certains fusionnent.
cg|Quelle planète est surnommée la planète rouge ?|Mars|Vénus|Jupiter|Mercure|À cause de l’oxyde de fer.
cg|Qui a peint La Joconde ?|Léonard de Vinci|Raphaël|Michel-Ange|Botticelli|Elle est au Louvre, derrière une vitre.
cg|En quelle année l’homme a-t-il marché sur la Lune pour la première fois ?|1969|1965|1972|1959|Le 21 juillet, heure française.
cg|Combien de côtés possède un hexagone ?|6|5|8|7|Comme la France, à peu près.
cg|Quel est le symbole chimique de l’or ?|Au|Or|Ag|Go|Du latin aurum. Ag, c’est l’argent.
cg|Combien de cœurs possède une pieuvre ?|3|1|2|8|Et son sang est bleu.
cg|Quel est l’animal terrestre le plus rapide ?|Le guépard|Le lion|L’antilope|Le lévrier|Il dépasse les 100 km/h, mais pas longtemps.
cg|Combien de cases compte un échiquier ?|64|81|49|100|Huit rangées de huit.
cg|En quelle année le mur de Berlin est-il tombé ?|1989|1991|1987|1985|Dans la nuit du 9 novembre.
cg|Quel roi a fait construire le château de Chambord ?|François Ier|Louis XIV|Henri IV|Louis XII|Le chantier commence en 1519.
cg|Combien de joueurs une équipe de rugby à XV aligne-t-elle ?|15|13|11|16|La réponse était dans la question.
cg|Quel gaz les plantes absorbent-elles pour la photosynthèse ?|Le dioxyde de carbone|L’oxygène|L’azote|L’hydrogène|Et elles rejettent de l’oxygène.
cg|Quelle est la langue la plus parlée comme langue maternelle ?|Le mandarin|L’anglais|L’espagnol|L’hindi|L’anglais gagne si l’on compte tous les locuteurs.
mu|Quel groupe a chanté Bohemian Rhapsody ?|Queen|The Beatles|ABBA|Pink Floyd|Sorti en 1975.
mu|De quel pays vient le groupe ABBA ?|Suède|Danemark|Norvège|Pays-Bas|Révélé à l’Eurovision 1974 avec Waterloo.
mu|Qui a chanté La Vie en rose ?|Édith Piaf|Barbara|Juliette Gréco|Dalida|Elle en a aussi écrit les paroles.
mu|De quelle ville viennent les Beatles ?|Liverpool|Londres|Manchester|Birmingham|Ils y jouaient au Cavern Club.
mu|Combien de cordes possède un violon ?|4|5|6|3|Sol, ré, la, mi.
mu|Quel duo français porte des casques de robot ?|Daft Punk|Air|Justice|Cassius|Ils se sont séparés en 2021.
mu|Qui est surnommé le King ?|Elvis Presley|Michael Jackson|Johnny Cash|Chuck Berry|Michael Jackson, c’est le roi de la pop.
mu|Quel compositeur est devenu sourd ?|Beethoven|Mozart|Chopin|Vivaldi|Il a composé sa Neuvième symphonie sans l’entendre.
mu|Qui a chanté Alexandrie Alexandra ?|Claude François|Joe Dassin|Michel Sardou|Mike Brant|Le titre est sorti en 1978.
mu|Quelle chanteuse a sorti l’album 21 ?|Adele|Rihanna|Lady Gaga|Amy Winehouse|C’était son âge quand elle l’a écrit.
mu|Qui a écrit les Quatre Saisons ?|Vivaldi|Bach|Haendel|Verdi|Il était aussi prêtre, à Venise.
mu|De quelle ville Stromae est-il originaire ?|Bruxelles|Liège|Paris|Genève|Stromae est le verlan de maestro.
ci|Qui a réalisé Titanic ?|James Cameron|Steven Spielberg|Ridley Scott|Peter Jackson|Il a aussi réalisé Avatar.
ci|Dans quelle ville se déroule Le Fabuleux Destin d’Amélie Poulain ?|Paris|Lyon|Lille|Bruxelles|À Montmartre, plus exactement.
ci|Quel métier exerce Indiana Jones ?|Archéologue|Géologue|Historien de l’art|Explorateur|Et professeur, entre deux aventures.
ci|Dans Friends, comment s’appelle le café ?|Central Perk|Monk’s Café|Luke’s Diner|MacLaren’s|Un jeu de mots avec Central Park.
ci|Quel acteur joue Jack Sparrow ?|Johnny Depp|Orlando Bloom|Brad Pitt|Colin Farrell|Dans Pirates des Caraïbes.
ci|Quel film se déroule en grande partie à l’hôtel Overlook ?|Shining|Psychose|Grand Budapest Hotel|Misery|De Stanley Kubrick, d’après Stephen King.
ci|Dans La Casa de Papel, que portent les braqueurs ?|Un masque de Dalí|Un masque de Picasso|Une cagoule noire|Un masque de clown|Avec une combinaison rouge.
ci|Qui joue le rôle de Bridget Jones ?|Renée Zellweger|Julia Roberts|Kate Winslet|Cameron Diaz|Elle est texane, pas anglaise.
ci|Quelle école fréquente Harry Potter ?|Poudlard|Beauxbâtons|Durmstrang|Ilvermorny|Beauxbâtons est l’école française.
ci|Quel studio a créé Toy Story ?|Pixar|DreamWorks|Ghibli|Illumination|Le premier long métrage entièrement en images de synthèse.
ci|Quel est le prénom de la reine des neiges chez Disney ?|Elsa|Anna|Olga|Ariel|Anna est sa sœur.
ci|Dans Kaamelott, quel personnage Alexandre Astier joue-t-il ?|Arthur|Perceval|Léodagan|Lancelot|Il est aussi l’auteur et le réalisateur.
ga|Quel est l’ingrédient principal du houmous ?|Le pois chiche|La lentille|L’aubergine|La fève|Avec du tahini, du citron et de l’ail.
ga|De quel fruit tire-t-on le guacamole ?|L’avocat|La mangue|Le concombre|La papaye|Eh oui, c’est un fruit.
ga|De quelle ville la quenelle et le tablier de sapeur sont-ils des spécialités ?|Lyon|Lille|Dijon|Strasbourg|Le tablier de sapeur est un morceau de tripe panée.
ga|Quel alcool entre dans le mojito ?|Le rhum|La vodka|Le gin|La tequila|Avec menthe, citron vert, sucre et eau gazeuse.
ga|Quelle épice est la plus chère du monde ?|Le safran|La vanille|La cardamome|La cannelle|Il faut environ 150 000 fleurs pour un kilo.
ga|Quel fromage met-on dans un tiramisu ?|Le mascarpone|La ricotta|La mozzarella|Le gorgonzola|Tiramisu signifie remonte-moi.
ga|De quel pays vient la feta ?|Grèce|Turquie|Italie|Bulgarie|Son nom est protégé en Europe.
ga|Avec quoi fait-on traditionnellement une galette bretonne salée ?|Du sarrasin|Du seigle|Du maïs|De l’épeautre|Le sarrasin n’est pas une céréale.
ga|Que contient un cocktail Spritz classique ?|Du prosecco|Du champagne|Du cidre|Du vin rouge|Avec un amer orange et de l’eau gazeuse.
ga|Quel légume est l’ingrédient principal du tzatziki ?|Le concombre|La courgette|Le poivron|Le céleri|Avec du yaourt et de l’ail.
in|Quel animal dort debout ?|Le cheval|Le chien|Le lapin|Le kangourou|Ses articulations se verrouillent.
in|De quelle couleur est la peau de l’ours polaire sous sa fourrure ?|Noire|Blanche|Rose|Grise|Et ses poils sont en fait translucides.
in|Quel aliment ne se périme presque jamais ?|Le miel|Le beurre|L’huile|Le chocolat|On en a retrouvé dans des tombeaux égyptiens.
in|Quel fruit flotte grâce à l’air qu’il contient ?|La pomme|La mangue|Le raisin|La cerise|Près d’un quart de son volume est de l’air.
in|Combien d’yeux ont la plupart des araignées ?|8|2|4|6|Et pourtant beaucoup voient mal.
in|Quel organe humain est le plus lourd ?|La peau|Le foie|Le cerveau|Les poumons|Plusieurs kilos à elle seule.
in|Comment appelle-t-on un groupe de corbeaux en anglais ?|Un meurtre|Un mystère|Un parlement|Un complot|A murder of crows. Le parlement, ce sont les hiboux.
in|Quel animal est représenté sur le logo de Ferrari ?|Un cheval|Un taureau|Un lion|Un jaguar|Le taureau est chez Lamborghini.
ar|Qui a conçu la pyramide du Louvre ?|Ieoh Ming Pei|Jean Nouvel|Norman Foster|Renzo Piano|Inaugurée en 1989 après une belle polémique.
ar|Qui a conçu la Cité radieuse de Marseille ?|Le Corbusier|Auguste Perret|Mies van der Rohe|Oscar Niemeyer|Achevée en 1952.
ar|Quel architecte a imaginé la Casa Batlló ?|Antoni Gaudí|Ricardo Bofill|Rafael Moneo|Santiago Calatrava|Elle se trouve sur le Passeig de Gràcia.
ar|À quel style appartiennent les bouches de métro d’Hector Guimard ?|Art nouveau|Art déco|Brutalisme|Néogothique|Reconnaissables à leurs formes végétales.
ar|Quel monument parisien est l’œuvre de Renzo Piano et Richard Rogers ?|Le Centre Pompidou|L’Opéra Bastille|La Grande Arche|L’Institut du monde arabe|Ouvert en 1977, tuyaux dehors.
ar|Dans quelle ville se trouve l’Alhambra ?|Grenade|Séville|Cordoue|Tolède|Palais des sultans nasrides.
ar|Qui a dessiné la maison sur la cascade ?|Frank Lloyd Wright|Philip Johnson|Louis Kahn|Alvar Aalto|En Pennsylvanie, dans les années 1930.
ar|Quelle ville a été dessinée par Oscar Niemeyer et Lúcio Costa ?|Brasilia|São Paulo|Rio de Janeiro|Salvador|Inaugurée en 1960.
ar|Quelle ville reconstruite par Auguste Perret est classée à l’Unesco ?|Le Havre|Brest|Saint-Nazaire|Lorient|Classée en 2005.
ar|Quel matériau caractérise le brutalisme ?|Le béton brut|L’acier|Le verre|La brique|Le nom vient justement de béton brut.
ar|Quel empereur romain a fait bâtir un mur dans le nord de l’Angleterre ?|Hadrien|Néron|Auguste|Trajan|On lui doit aussi une immense villa à Tivoli.
br|Comment dit-on « santé » en breton ?|Yec’hed mat|Kenavo|Trugarez|Demat|Kenavo veut dire au revoir et trugarez, merci.
br|Quel est le nom du drapeau breton ?|Gwenn ha du|Breizh izel|Bro gozh|Fest noz|Cela veut dire blanc et noir.
br|Quel animal figure sur le blason de la Bretagne ?|L’hermine|Le renard|Le cormoran|Le loup|Plutôt mourir que d’être souillée, dit la devise.
br|Dans quelle forêt cherche-t-on Merlin ?|Brocéliande|Huelgoat|Cranou|Fougères|On la situe souvent à Paimpont.
br|Combien de départements compte la région Bretagne ?|4|5|3|6|La Loire-Atlantique n’en fait pas partie, sujet sensible.
br|Quelle ville est célèbre pour ses alignements de menhirs ?|Carnac|Roscoff|Dinan|Concarneau|Près de 3 000 pierres dressées.
br|Quelle île bretonne est la plus grande ?|Belle-Île-en-Mer|Ouessant|Groix|Bréhat|Environ 85 kilomètres carrés.
br|Quel festival a lieu à Carhaix en juillet ?|Les Vieilles Charrues|La Route du Rock|Le Festival interceltique|Panoramas|L’interceltique, c’est Lorient.
br|De quelle couleur est la célèbre côte de Ploumanac’h ?|Granit rose|Granit bleu|Sable noir|Grès rouge|Entre Perros-Guirec et Trébeurden.
bz|Combien de lignes de métro compte Rennes ?|2|1|3|4|La ligne b a ouvert en 2022.
bz|Quel festival rennais lance de jeunes artistes chaque mois de décembre ?|Les Trans Musicales|Mythos|Maintenant|Astropolis|Créé en 1979. Astropolis, c’est à Brest.
bz|Comment s’appelle le grand centre dédié aux océans à Brest ?|Océanopolis|Nausicaá|La Cité de la mer|Mare Nostrum|Ouvert en 1990.
bz|Quelle rue de Brest est célèbre grâce à Jacques Prévert ?|La rue de Siam|La rue Jean-Jaurès|La rue Saint-Malo|La rue Pasteur|Dans le poème Barbara.
bz|Quel jour a lieu le grand marché des Lices à Rennes ?|Le samedi|Le dimanche|Le mercredi|Le vendredi|L’un des plus grands marchés de France.
bz|Dans quel département se trouve Brest ?|Finistère|Morbihan|Côtes-d’Armor|Ille-et-Vilaine|Du latin finis terrae, la fin de la terre.
bz|Qu’est-ce qui a ravagé le centre de Rennes en 1720 ?|Un incendie|Une inondation|Une tempête|Un tremblement de terre|Il a duré plusieurs jours, et la ville a été reconstruite en pierre.
pe|Qui a développé la théorie de la relativité ?|Albert Einstein|Isaac Newton|Niels Bohr|Galilée|Il a pourtant eu le Nobel pour autre chose.
pe|Quelle scientifique a reçu deux prix Nobel ?|Marie Curie|Rosalind Franklin|Ada Lovelace|Irène Joliot-Curie|En physique puis en chimie.
pe|Quel peintre s’est coupé l’oreille ?|Vincent van Gogh|Paul Gauguin|Claude Monet|Edvard Munch|À Arles, en 1888.
pe|Qui a écrit Les Misérables ?|Victor Hugo|Émile Zola|Honoré de Balzac|Alexandre Dumas|Publié en 1862.
pe|Quelle couturière a imaginé la petite robe noire et le N°5 ?|Coco Chanel|Elsa Schiaparelli|Jeanne Lanvin|Sonia Rykiel|Le parfum date de 1921.
pe|Quelle navigatrice a fini deuxième du Vendée Globe 2000-2001 ?|Ellen MacArthur|Florence Arthaud|Clarisse Crémer|Isabelle Autissier|Elle avait 24 ans.
pe|Qui a écrit Le Petit Prince ?|Antoine de Saint-Exupéry|Jules Verne|Marcel Pagnol|Jean Cocteau|Il était aussi aviateur.
pe|Quelle artiste mexicaine est célèbre pour ses autoportraits ?|Frida Kahlo|Tina Modotti|Leonora Carrington|Remedios Varo|Sa maison bleue se visite à Mexico.
hu|Combien de temps a réellement duré la guerre de Cent Ans ?|116 ans|100 ans|99 ans|85 ans|De 1337 à 1453. Personne n’a osé changer le nom.
hu|D’où viennent en réalité les chapeaux panama ?|D’Équateur|Du Panama|Du Mexique|De Cuba|Le Panama n’était qu’un lieu de passage.
hu|Dans quel pays la pizza hawaïenne a-t-elle été inventée ?|Canada|Hawaï|Italie|États-Unis|En Ontario, en 1962, par un restaurateur d’origine grecque.
hu|En quel mois a eu lieu la révolution d’Octobre, dans notre calendrier ?|Novembre|Octobre|Septembre|Décembre|La Russie utilisait encore le calendrier julien.
hu|De quoi est fait le célèbre poil de chameau des pinceaux ?|De poils d’écureuil|De poils de chameau|De crin de cheval|De nylon|Aucun chameau n’a été dérangé.
na|Quel pays passe en premier à la nouvelle année ?|Kiribati|Japon|Australie|Chine|Ses îles de la Ligne ont 14 heures d’avance sur Greenwich.
na|De quel dieu romain le mois de janvier tire-t-il son nom ?|Janus|Jupiter|Mars|Junon|Il a deux visages : un vers le passé, un vers l’avenir.
na|Quel roi de France a fixé le début de l’année au 1er janvier ?|Charles IX|Louis XIV|François Ier|Henri IV|Par l’édit de Roussillon, en 1564.
na|Dans quelle ville a lieu le célèbre concert du Nouvel An ?|Vienne|Berlin|Salzbourg|Milan|Dans la salle dorée du Musikverein.
na|Quelle marche clôt traditionnellement le concert du Nouvel An de Vienne ?|La Marche de Radetzky|La Marche turque|La Marche nuptiale|La Marche de Rákóczy|Le public tape dans ses mains, dirigé par le chef.
na|Quel plat mange-t-on au Japon le soir du 31 décembre ?|Des nouilles soba|Des sushis|Un curry|Des gyozas|Leur longueur symbolise une longue vie.
na|En Grèce, que cache-t-on dans le gâteau du Nouvel An ?|Une pièce|Une fève|Une bague|Une amande|Le gâteau s’appelle la vasilopita.
na|Quelle ville brésilienne organise une course à pied la nuit de la Saint-Sylvestre ?|São Paulo|Rio de Janeiro|Brasilia|Salvador|Elle existe depuis 1925 et se court aujourd’hui le matin du 31.
na|Comment s’appelle le Nouvel An juif ?|Roch Hachana|Hanouka|Pourim|Souccot|Il tombe en septembre ou octobre.
na|Comment s’appelle le Nouvel An vietnamien ?|Têt|Tsukimi|Songkran|Vesak|Songkran, c’est celui de Thaïlande.
na|À quelle saison fête-t-on Norouz, le Nouvel An persan ?|Au printemps|En été|En automne|En hiver|Le jour de l’équinoxe de mars.
na|De quelle couleur sont les enveloppes offertes au Nouvel An chinois ?|Rouge|Jaune|Vert|Bleu|Elles contiennent de l’argent.
na|Comment dit-on « bonne année » en breton ?|Bloavezh mat|Nedeleg laouen|Yec’hed mat|Kenavo|Nedeleg laouen, c’est joyeux Noël.
na|Dans quelle langue dit-on « Feliz ano novo » ?|En portugais|En espagnol|En italien|En roumain|En espagnol, on dit Feliz año nuevo.
na|Selon l’usage, jusqu’à quand peut-on souhaiter la bonne année ?|Le 31 janvier|Le 6 janvier|Le 15 janvier|Le 2 février|Après, c’est gênant.
na|Quel métier exerçait Dom Pérignon ?|Moine|Verrier|Vigneron du roi|Marchand|Il s’occupait de la cave de l’abbaye d’Hautvillers.
na|Comment s’appelle le petit fil de fer qui tient le bouchon de champagne ?|Le muselet|Le collier|Le corset|La capsule|Il faut six demi-tours pour l’ouvrir.
na|Comment appelle-t-on l’art d’ouvrir le champagne au sabre ?|Le sabrage|Le tranchage|Le décolletage|L’escrimage|À ne pas tenter après la troisième coupe.
na|Quelle ville offre un feu d’artifice de Nouvel An célèbre au-dessus de son opéra ?|Sydney|Oslo|Milan|Budapest|Tiré depuis le Harbour Bridge.
na|En Écosse, que doit apporter le premier visiteur de l’année selon la tradition ?|Du charbon|Un mouton|Une bougie|Des chaussettes|Pour que la maison reste chaude toute l’année.
no|Qui a écrit Un chant de Noël ?|Charles Dickens|Oscar Wilde|Mark Twain|Lewis Carroll|Avec le grincheux Ebenezer Scrooge.
no|Qui a rendu célèbre Petit Papa Noël ?|Tino Rossi|Charles Trenet|Yves Montand|Luis Mariano|En 1946, et le succès dure encore.
no|Qui chante All I Want for Christmas Is You ?|Mariah Carey|Whitney Houston|Céline Dion|Madonna|Sortie en 1994.
no|Qui chante Last Christmas ?|Wham!|Queen|Duran Duran|A-ha|Le duo de George Michael, en 1984.
no|Quel pays offre chaque année un sapin à Londres pour Trafalgar Square ?|La Norvège|La Suède|Le Canada|La Finlande|En remerciement de l’aide reçue pendant la guerre.
no|De quel pays vient le stollen ?|Allemagne|Autriche|Danemark|Belgique|Celui de Dresde est le plus réputé.
no|Quel pays sert un pudding de Noël flambé ?|Royaume-Uni|Portugal|Islande|Suède|On peut le préparer des semaines à l’avance.
no|Qui apporte des cadeaux aux enfants italiens le 6 janvier ?|La Befana|Saint Nicolas|Les lutins|Un mouton|Une gentille sorcière sur son balai.
no|Quelle ville française se dit capitale de Noël ?|Strasbourg|Colmar|Lille|Nancy|Son marché existe depuis 1570.
no|À quel pays appartient l’île Christmas ?|Australie|Royaume-Uni|Nouvelle-Zélande|Inde|Elle est célèbre pour ses crabes rouges.
no|Quels cadeaux apportent les Rois mages, avec l’or et l’encens ?|La myrrhe|L’ambre|Le safran|La soie|Une résine parfumée.
no|Combien de rennes tirent le traîneau, sans compter Rodolphe ?|8|6|10|12|Rodolphe est arrivé plus tard.
no|De quelle couleur est le Grinch ?|Vert|Bleu|Rouge|Violet|Dans le livre d’origine, il était en noir et blanc.
no|Quel acteur joue le Premier ministre dans Love Actually ?|Hugh Grant|Colin Firth|Alan Rickman|Liam Neeson|Sa danse dans l’escalier est restée célèbre.
no|Quel est l’autre nom de l’étoile de Noël, la plante aux feuilles rouges ?|Le poinsettia|L’amaryllis|Le cyclamen|L’hellébore|Elle vient du Mexique.
no|Dans quel pays les jeunes filles portent-elles une couronne de bougies à la Sainte-Lucie ?|Suède|Italie|Irlande|Pologne|Le 13 décembre, au cœur de l’hiver.
no|Quel petit objet en papier les Britanniques tirent-ils à deux à table ?|Un cracker|Un cotillon|Un serpentin|Un moulin|Avec une couronne et une blague dedans.
`).forEach(([t,q,a,b,c,d,e])=>BANK[0].push({t:T[t],q,o:[a,b,c,d],a:0,e}));
// Au plus proche : thème|question|unité|valeur|dispersion|explication
L(`
ar|Combien de mètres mesure la statue de la Liberté, socle compris ?|mètres|93|18|La statue seule mesure 46 mètres.
ar|En quelle année la tour Eiffel a-t-elle été inaugurée ?|année|1889|8|Pour l’Exposition universelle.
ar|En quelle année la première pierre de la Sagrada Família a-t-elle été posée ?|année|1882|18|Gaudí a repris le chantier un an plus tard.
ar|Combien de pièces compte le château de Versailles ?|pièces|2300|600|Réparties sur plus de 60 000 mètres carrés.
ar|Combien de cheminées compte le château de Chambord ?|cheminées|282|70|Et 426 pièces.
ar|Combien de mètres mesure la tour Montparnasse ?|mètres|209|30|C’est la plus haute de Paris, hors tour Eiffel.
ar|En quelle année l’Opéra de Sydney a-t-il ouvert ?|année|1973|10|Après quatorze ans de chantier.
ar|En quelle année le Centre Pompidou a-t-il ouvert ?|année|1977|7|Le chantier a duré cinq ans.
ar|Quelle est la longueur du viaduc de Millau ?|mètres|2460|500|Son plus haut pylône culmine à 343 mètres.
ar|Combien de marches compte l’Arc de triomphe jusqu’à la terrasse ?|marches|284|60|La vue sur les Champs-Élysées se mérite.
vo|Combien de kilomètres séparent Paris de New York, à vol d’oiseau ?|kilomètres|5840|900|Environ huit heures d’avion à l’aller.
vo|Quelle est la longueur du tunnel sous la Manche ?|kilomètres|50|10|Dont 38 kilomètres sous la mer.
vo|Combien d’îles compte à peu près l’archipel des Maldives ?|îles|1190|350|Environ 200 seulement sont habitées.
vo|Combien de ponts compte environ Venise ?|ponts|435|110|Pour plus de cent îlots.
vo|Combien de stations compte environ le métro de New York ?|stations|472|100|C’est le record du monde.
vo|Combien de kilomètres mesure le GR34, le sentier des douaniers breton ?|kilomètres|2000|350|Il longe toute la côte bretonne.
ge|Quelle est l’altitude de l’Everest ?|mètres|8849|350|Mesure officielle de 2020.
ge|Quelle est l’altitude du Kilimandjaro ?|mètres|5895|600|Le plus haut sommet d’Afrique.
ge|Combien d’États membres compte l’ONU ?|États|193|15|Le dernier entré est le Soudan du Sud, en 2011.
ge|Quelle est la longueur de la Loire ?|kilomètres|1006|140|C’est le plus long fleuve de France.
ge|Quelle est la longueur de la Seine ?|kilomètres|775|120|Elle prend sa source en Bourgogne.
ge|Quelle est la profondeur maximale de la fosse des Mariannes ?|mètres|10900|1800|L’Everest y disparaîtrait entièrement.
ge|Combien de pays compte l’Afrique, selon l’ONU ?|pays|54|7|C’est le continent qui en compte le plus.
ge|Combien de communes compte environ la France ?|communes|34900|5000|Plus d’un tiers de celles de l’Union européenne.
cg|En quelle année Christophe Colomb a-t-il atteint l’Amérique ?|année|1492|12|Il pensait être arrivé en Asie.
cg|Combien de dents possède un requin blanc, toutes rangées comprises ?|dents|300|90|Elles repoussent toute sa vie.
cg|Quelle est la vitesse de pointe d’un guépard ?|km/h|110|15|Il ne tient que quelques centaines de mètres.
cg|Combien de pages compte l’édition originale de Harry Potter et l’Ordre du Phénix, en anglais ?|pages|766|130|C’est le plus long de la série.
cg|Quelle est la distance moyenne entre la Terre et la Lune ?|kilomètres|384400|60000|La lumière met un peu plus d’une seconde.
cg|Combien d’os compte le corps humain adulte ?|os|206|35|Plus de la moitié sont dans les mains et les pieds.
cg|Combien de mètres mesure un marathon ?|mètres|42195|1500|La distance a été fixée pour les Jeux de Londres, en 1908.
cg|En quelle année Wikipédia a-t-elle été lancée ?|année|2001|3|Le 15 janvier.
cg|En quelle année le premier iPhone est-il sorti ?|année|2007|2|Présenté par Steve Jobs en janvier.
cg|En quelle année les femmes françaises ont-elles voté pour la première fois ?|année|1945|8|Aux élections municipales d’avril.
mu|Combien de secondes dure Bohemian Rhapsody, version album ?|secondes|354|50|Soit 5 minutes et 54 secondes.
mu|En quelle année les Beatles se sont-ils séparés ?|année|1970|4|Let It Be est sorti juste après.
mu|En quelle année a eu lieu la première Fête de la musique ?|année|1982|6|Le 21 juin, à l’initiative de Jack Lang.
mu|En quelle année Céline Dion a-t-elle gagné l’Eurovision ?|année|1988|5|Pour la Suisse !
ci|En quelle année est sorti le premier Star Wars ?|année|1977|5|Aujourd’hui, c’est l’épisode IV.
ci|Combien de minutes dure Titanic ?|minutes|194|25|Plus longtemps que le naufrage lui-même.
ci|Combien d’épisodes compte la série Friends ?|épisodes|236|40|En dix saisons.
ci|En quelle année a eu lieu la première projection publique payante des frères Lumière ?|année|1895|7|Le 28 décembre, à Paris.
ci|Combien d’Oscars Titanic a-t-il remportés ?|Oscars|11|2|À égalité avec Ben-Hur et Le Retour du roi.
ci|En quelle année est sorti Le Roi lion, le dessin animé ?|année|1994|4|Il s’inspire librement d’Hamlet.
ga|Combien de calories compte environ une tablette de 100 g de chocolat noir ?|calories|560|90|Mais c’est les fêtes.
na|Quelle pression règne dans une bouteille de champagne ?|bars|6|2|Environ trois fois celle d’un pneu de voiture.
ga|Combien de grammes de raisin faut-il environ pour une bouteille de vin ?|grammes|1200|300|Un peu plus d’un kilo.
ga|En quelle année le Guide Michelin est-il paru pour la première fois ?|année|1900|10|Il était offert aux automobilistes.
no|En quelle année est sorti Maman, j’ai raté l’avion ?|année|1990|3|Tourné près de Chicago.
no|En quelle année est sorti le film Le Père Noël est une ordure ?|année|1982|3|D’après la pièce de la troupe du Splendid.
na|En quelle année la boule de Times Square est-elle descendue pour la première fois ?|année|1907|15|Pour accueillir 1908.
na|Combien de secondes compte une journée ?|secondes|86400|9000|À minuit, il en reste autant pour tenir ses résolutions.
br|Combien de menhirs comptent environ les alignements de Carnac ?|menhirs|3000|700|Ils ont plus de 6 000 ans.
br|En quelle année la Bretagne a-t-elle été unie à la France ?|année|1532|30|Après le mariage d’Anne de Bretagne avec deux rois.
br|Quelle est la superficie de Belle-Île-en-Mer ?|km²|85|20|La plus grande des îles bretonnes.
bz|En quelle année la première ligne de métro de Rennes a-t-elle ouvert ?|année|2002|4|La ligne b a suivi en 2022.
bz|En quelle année ont eu lieu les premières Trans Musicales ?|année|1979|5|Pour soutenir une association.
pe|À quel âge Mozart a-t-il composé ses premières pièces ?|ans|5|2|Des petits menuets au clavier.
pe|Combien de tableaux Van Gogh a-t-il peints, environ ?|tableaux|870|200|En une dizaine d’années seulement.
in|Combien d’heures par jour dort un koala, environ ?|heures|20|3|L’eucalyptus est long à digérer.
in|Combien de muscles compte environ la trompe d’un éléphant ?|muscles|40000|12000|Bien plus que tout le corps humain.
in|Combien de kilos pèse la langue d’une baleine bleue, environ ?|kilos|2700|700|À peu près le poids d’un éléphant.
in|Combien de jours terrestres dure une année sur Mars ?|jours|687|90|De quoi repousser les anniversaires.
hu|Combien de fois par jour cligne-t-on des yeux, environ ?|fois|15000|4000|Et maintenant tu y penses.
na|Combien d’heures s’écoulent entre le premier et le dernier passage à la nouvelle année sur Terre ?|heures|26|4|Des îles Kiribati à l’île Baker.
na|En quelle année le 1er janvier est-il devenu le début officiel de l’année en France ?|année|1564|60|Par l’édit de Roussillon.
na|Combien de minutes compte une année ordinaire ?|minutes|525600|90000|À dépenser sans modération.
na|Combien de kilos de confettis tombent environ sur Times Square à minuit ?|kilos|1360|400|Lancés à la main depuis les toits.
na|À quelle vitesse peut partir un bouchon de champagne ?|km/h|50|15|Vise le plafond, pas les invités.
na|Combien de calories contient environ une coupe de champagne ?|calories|85|25|On ne compte pas ce soir.
na|En quelle année a eu lieu la première course de la Saint-Sylvestre à São Paulo ?|année|1925|12|Elle se court toujours le 31 décembre.
na|Combien de secondes contient la dernière heure de l’année ?|secondes|3600|500|Sauf quand on ajoute une seconde intercalaire.
na|Combien de litres contient une bouteille Nabuchodonosor ?|litres|15|4|Soit vingt bouteilles normales.
no|Combien de cadeaux reçoit-on en tout dans la chanson Les Douze Jours de Noël ?|cadeaux|364|80|En additionnant tous les jours, version anglaise.
no|En quelle année est né le renne Rodolphe ?|année|1939|12|Dans un livret offert par un grand magasin.
no|En quelle année est sorti Love Actually ?|année|2003|3|Hugh Grant y danse à Downing Street.
no|En quelle année Casse-Noisette a-t-il été créé ?|année|1892|15|À Saint-Pétersbourg.
no|En quelle année est paru Un chant de Noël de Dickens ?|année|1843|15|Écrit en quelques semaines.
no|En quelle année est sorti All I Want for Christmas Is You ?|année|1994|4|Et tous les mois de décembre depuis.
no|Combien de mètres mesure la chèvre de paille de Gävle ?|mètres|13|4|Quand elle survit jusqu’à Noël.
no|En quelle année Tino Rossi a-t-il sorti Petit Papa Noël ?|année|1946|8|Dans le film Destins.
no|De quelle année date la première trace écrite d’un sapin de Noël à Sélestat ?|année|1521|50|Le document est conservé en Alsace.
`).forEach(([t,q,u,a,d,e])=>BANK[1].push({t:T[t],q,u,a:+a,d:+d,e}));
// Le bluffeur : thème|question|vérité|faux|faux|faux|faux|explication
L(`
in|Quelle est la forme des crottes du wombat ?|Des cubes|Des étoiles|Des spirales|Des disques plats|Des cœurs|Il s’en sert pour marquer son territoire sans qu’elles roulent.
in|Que signifie le mot finnois « kalsarikännit » ?|Boire seul chez soi en sous-vêtements|Tomber dans la neige en sortant du sauna|Rater le dernier bus exprès|Faire semblant de ne pas voir un voisin|Manger debout devant le frigo|Le pays en a même fait un emoji officiel.
in|De quoi a peur une personne hippopotomonstrosesquippédaliophobe ?|Des mots trop longs|Des hippopotames|Des clowns à vélo|Des statues|Des monstres marins|Un mot inventé avec beaucoup de cruauté.
hu|Que gagne traditionnellement le vainqueur du championnat du monde de porter d’épouse, en Finlande ?|Le poids de sa partenaire en bière|Une semaine de vacances séparées|Une brouette en or|Un massage du dos|Un élan empaillé|La course a lieu à Sonkajärvi.
tr|À Lopburi, en Thaïlande, à qui offre-t-on un immense banquet chaque année ?|Aux singes|Aux célibataires|Aux éléphants retraités|Aux fantômes|Aux facteurs|Ils sont des milliers à vivre en ville.
tr|En Angleterre, après quoi court-on en dévalant la colline de Cooper’s Hill ?|Une meule de fromage|Un mouton|Un tonneau de cidre|Un maire en costume|Une roue de charrette|Le gagnant repart avec le fromage.
tr|Au Danemark, que jette-t-on sur les célibataires le jour de leurs 25 ans ?|De la cannelle|Des chaussettes|Du riz au lait|Des harengs|Des confettis noirs|À 30 ans, on passe au poivre.
no|En Norvège, que cache-t-on traditionnellement le soir de Noël ?|Les balais|Les couteaux|Les miroirs|Les skis|Les bouteilles|Pour que les sorcières ne les volent pas.
no|En Ukraine, quelle décoration inattendue porte bonheur dans le sapin ?|Une toile d’araignée|Une pomme de terre|Une vieille clé|Une plume de poule|Un oignon doré|Elle vient d’un conte sur une famille pauvre.
no|En Catalogne, que frappe-t-on à coups de bâton pour obtenir des cadeaux à Noël ?|Une bûche avec un visage|Une porte d’église|Un jambon|Un édredon|Un tambour de paille|C’est le Tió de Nadal, qui fait ses besoins en cadeaux.
no|En Islande, qui dévore ceux qui n’ont pas reçu de vêtements neufs à Noël ?|Un chat géant|Un troll borgne|Une baleine de neige|Un renard polaire|Un bonhomme de lave|On l’appelle Jólakötturinn, le chat de Yule.
no|À Gävle, en Suède, quel objet des inconnus essaient-ils de brûler presque chaque année ?|Une chèvre géante en paille|Un sapin en plastique|Le traîneau du maire|Un calendrier de l’avent|Une cabane à saucisses|Elle a déjà brûlé des dizaines de fois.
na|En Équateur, que brûle-t-on à minuit le 31 décembre ?|Des mannequins|Des chaussures|Des factures|Des chapeaux|Des calendriers|Ils représentent l’année écoulée.
na|En Colombie, avec quoi fait-on le tour du quartier au Nouvel An pour voyager toute l’année ?|Une valise vide|Un perroquet|Un passeport dans la bouche|Un ballon gonflé|Une carte à l’envers|Il faut parfois courir pour que ça marche.
na|Que font beaucoup de Danois à minuit pile le 31 décembre ?|Ils sautent d’une chaise|Ils éteignent tous les téléphones|Ils se rasent un sourcil|Ils mangent un hareng cru|Ils échangent leurs manteaux|Pour bondir dans la nouvelle année.
in|Quel grade porte Nils Olav, un manchot du zoo d’Édimbourg ?|Général de la garde royale norvégienne|Capitaine des pompiers|Amiral d’honneur de la Royal Navy|Shérif du comté|Colonel de l’armée suisse|Le titre se transmet de manchot en manchot depuis 1972.
in|En Suisse, quel animal est-il interdit de posséder seul ?|Un cochon d’Inde|Une vache|Un canari muet|Un saint-bernard|Un hérisson|C’est un animal social, il lui faut de la compagnie.
pe|Selon l’anecdote, quels animaux ont mis Napoléon en déroute pendant une chasse ?|Des lapins|Des oies|Des sangliers|Des écureuils|Des abeilles|Ils étaient domestiques et pensaient qu’on venait les nourrir.
in|Que font les loutres de mer pour ne pas se perdre en dormant ?|Elles se tiennent la patte|Elles sifflent toutes les heures|Elles s’attachent à un bateau|Elles dorment à tour de rôle|Elles flottent en étoile|Elles s’enroulent aussi dans des algues.
ga|De quelle couleur étaient surtout les premières carottes cultivées ?|Violettes|Bleues|Blanches à pois|Noires|Rouge vif|L’orange s’est imposé bien plus tard en Europe.
ga|Comment vendait-on le ketchup aux États-Unis dans les années 1830 ?|Comme un médicament|Comme de la peinture|Comme un parfum|Comme un cirage|Comme un appât pour la pêche|Il était censé soigner la digestion.
pe|Qu’a réussi à vendre l’escroc Victor Lustig en 1925 ?|La tour Eiffel|Le tunnel du Mont-Blanc|Un sous-marin en bois|La fontaine de Trevi|Le château de Versailles|Il s’est fait passer pour un fonctionnaire.
cg|À quoi devait servir le papier bulle lors de son invention ?|De papier peint|De matelas gonflable|De costume de scène|De filtre à café|De tapis de bain|C’était en 1957, et personne n’en a voulu sur ses murs.
cg|À quoi servait la pâte à modeler Play-Doh à l’origine ?|À nettoyer le papier peint|À boucher les fuites|À coller les timbres|À appâter les souris|À réparer les chaussures|Les poêles à charbon salissaient les murs.
cg|Contre qui l’armée australienne a-t-elle perdu une « guerre » en 1932 ?|Des émeus|Des kangourous|Des pêcheurs|Des lapins|Des dromadaires|Ils ravageaient les champs de blé.
cg|Que collectionne un tyrosémiophile ?|Des étiquettes de fromage|Des panneaux de signalisation|Des tire-bouchons|Des pneus anciens|Des sifflets|Le mot vient du grec turos, le fromage.
cg|Que collectionne un copocléphile ?|Des porte-clés|Des poignées de porte|Des copeaux de bois|Des tickets de métro|Des clous rouillés|Les années 60 en ont fait une vraie folie.
in|Que veut dire le mot japonais « tsundoku » ?|Empiler des livres sans les lire|Manger pour tuer le temps|Garder un cadeau raté|Dormir dans le métro|Laver sa voiture sous la pluie|Tout le monde connaît quelqu’un.
ga|Que désigne le mot italien « abbiocco » ?|Le coup de barre après un bon repas|La dernière part de pizza|Le silence avant l’addition|Le café bu debout|La dispute sur les pâtes|Prévu ce soir vers 23 heures.
in|Que signifie le verbe écossais « to tartle » ?|Hésiter car on a oublié un prénom|Porter un kilt trop court|Rire à un enterrement|Commander un whisky de trop|Danser sans musique|Très utile en soirée.
in|Que désigne littéralement le mot allemand « Kummerspeck » ?|Le lard du chagrin|La bière du dimanche|La peur du lundi|Le voisin bruyant|Le pull de grand-mère|Les kilos pris quand on mange pour se consoler.
vo|En 2017, pour quelle raison une compagnie de train japonaise a-t-elle présenté des excuses publiques ?|Un train parti 20 secondes trop tôt|Un chat monté à bord|Un repas trop salé|Un siège mal nettoyé|Une annonce mal prononcée|C’était sur la ligne Tsukuba Express.
na|Aux Philippines, quelle forme doit-on mettre partout au Nouvel An pour attirer la richesse ?|Des ronds|Des triangles|Des spirales|Des étoiles|Des carrés|Vêtements à pois et fruits ronds compris.
na|En Allemagne et en Finlande, avec quoi prédit-on l’avenir au réveillon ?|Du métal fondu jeté dans l’eau|Des miettes de pain|Des ronds de bière|Des plumes d’oie|Des glaçons empilés|On interprète la forme obtenue.
na|Au Brésil, combien de vagues saute-t-on au Nouvel An, et pourquoi ?|Sept, pour faire des vœux|Trois, pour maigrir|Douze, pour l’amour|Une, les yeux fermés|Vingt, pour réussir un examen|En l’honneur de Iemanjá, déesse de la mer.
na|Au Mexique, quelle couleur de sous-vêtements porte-t-on pour trouver l’amour ?|Rouge|Vert à pois|Violet|Orange|Transparent|Et jaune ou doré pour l’argent.
na|En Irlande, que tapait-on contre les murs pour chasser le mauvais sort au Nouvel An ?|Du pain|Un hareng|Une casserole|Un oreiller|Une botte|Un pain de Noël, à travers toute la maison.
na|En Grèce, que suspend-on à la porte au Nouvel An ?|Un gros bulbe d’oignon sauvage|Une sandale|Une tresse de fromage|Un poulpe séché|Une clé en bois|Il continue de pousser même arraché, signe de renaissance.
na|En Écosse, qui porte le plus chance en entrant le premier après minuit ?|Un grand brun|Une rousse à lunettes|Un enfant pieds nus|Le facteur|Un homme en jupe|Les blonds rappelaient de mauvais souvenirs de Vikings.
na|En Russie, que fait-on de son vœu écrit sur un papier à minuit ?|On le brûle et on boit les cendres|On le colle au plafond|On le mange avec du caviar|On le cache dans une botte|On l’enterre dans la neige|Dans une coupe de champagne, avant la fin des douze coups.
no|Au Japon, comment réserve-t-on souvent son repas de Noël ?|Des semaines à l’avance chez KFC|Par tirage au sort|En écrivant à l’empereur|En dormant devant un restaurant|En chantant au comptoir|La tradition vient d’une publicité de 1974.
no|Dans une crèche catalane, quel personnage surprenant cache-t-on ?|Un homme en train de faire ses besoins|Un joueur de football|Un voleur de poules|Un toréador|Un touriste allemand|Le caganer porte chance et fertilité.
no|En Autriche, quelle créature accompagne saint Nicolas ?|Un démon à cornes|Un ours savant|Une oie géante|Un loup en costume|Un bonhomme en pain|Il s’appelle Krampus et fait peur aux enfants pas sages.
no|Au pays de Galles, avec quoi va-t-on chanter de porte en porte entre Noël et le Nouvel An ?|Un crâne de cheval|Un parapluie troué|Un poireau géant|Un mouton teint|Une marmite|On appelle ce personnage la Mari Lwyd.
no|En Islande, combien de pères Noël farceurs passent dans les maisons ?|Treize|Trois|Vingt-quatre|Sept|Cent|L’un d’eux claque les portes, un autre vole les saucisses.
no|Au Mexique, dans quel légume sculpte-t-on des scènes le 23 décembre à Oaxaca ?|Le radis|La citrouille|La courgette|Le chou|La pomme de terre|C’est la nuit des radis.
`).forEach(([t,q,a,b,c,d,f,e])=>BANK[2].push({t:T[t],q,a,f:[b,c,d,f],e}));
// Zoom mystère : fichier|thème|x|y du zoom en %|question|réponses|explication
L(`
girafe|in|45|55|Quel animal se cache ici ?|Girafe|Chaque girafe a un motif de taches unique.
eiffel|ar|50|36|Quel monument est-ce ?|Tour Eiffel/la tour eiffel/eiffel|Son nom de projet était la tour de 300 mètres.
colisee|ar|70|40|Quel monument est-ce ?|Colisée/le colisee/colosseum/colisée de rome|À Rome, vu d’en bas.
bigben|vo|64|72|Quel monument est-ce ?|Big Ben/bigben|Big Ben est en fait le surnom de la cloche.
liberte|vo|42|50|Quel monument est-ce ?|Statue de la Liberté/liberté/la statue de la liberté|Un cadeau de la France aux États-Unis.
sagrada|ar|52|50|Dans quel monument sommes-nous ?|Sagrada Família/la sagrada familia/sagrada|Le plafond de la basilique de Gaudí, à Barcelone.
machu|vo|82|64|Quel site célèbre est-ce ?|Machu Picchu/machupicchu/machu pichu|La cité inca du Pérou, dans la brume.
goldengate|vo|27|40|Quel pont est-ce ?|Golden Gate/golden gate bridge/pont de san francisco|À San Francisco, il a ouvert en 1937.
phare|br|24|36|Qu’est-ce qui brille ici ?|Phare/un phare|Un petit phare sur ses rochers, à la tombée du jour.
canyon|ge|45|62|Quel paysage célèbre est-ce ?|Grand Canyon/canyon/le grand canyon/colorado|En Arizona, creusé par le Colorado.
monumentvalley|ge|22|34|Quel paysage de western est-ce ?|Monument Valley/monument valley utah/monument valley arizona|Entre l’Utah et l’Arizona, décor de nombreux westerns.
dune|ge|60|62|Quel type de paysage est-ce ?|Désert/dune/dunes/désert de sable/le désert|Des dunes, sous les premières étoiles.
terre|ge|28|62|Que voit-on ici ?|La Terre/terre/planète terre/la terre vue de l'espace|Les lumières des villes, vues de l’espace.
lune|cg|44|48|Qu’est-ce que c’est ?|Lune/la lune/pleine lune|La pleine lune.
parabole|cg|50|32|Quel est cet objet ?|Antenne/parabole/antenne parabolique/radiotélescope/satellite|Une grande antenne parabolique.
montgolfiere|cg|69|62|Qu’est-ce que c’est ?|Montgolfière/ballon/mongolfière/une montgolfière|Le premier vol habité date de 1783.
machine|cg|50|67|Quel est cet objet ?|Machine à écrire/une machine à écrire/machine a ecrire|Un modèle ancien de la marque Favorit.
crayon|cg|24|32|Quel est cet objet ?|Crayon/crayons/crayon à papier/crayons à papier/crayon de papier/crayon gris|Le mot dépend de ta région.
ampoule|cg|49|51|Quel est cet objet ?|Ampoule/lampe/une ampoule/lumière|Une ampoule à filament.
piano|mu|42|61|Quel est cet objet ?|Piano/un piano|Il compte 88 touches.
vinyle|mu|52|35|Quel est cet objet ?|Vinyle/platine/tourne-disque/platine vinyle/disque/disque vinyle/tourne disque|Un vinyle bicolore sur sa platine.
fraise|ga|55|52|De quel aliment s’agit-il ?|Fraise/fraises/des fraises|Les petits grains sont les vrais fruits.
ananas|ga|60|90|De quel aliment s’agit-il ?|Ananas/un ananas|Quatre, bien alignés.
romanesco|ga|45|50|Quel légume est-ce ?|Chou romanesco/romanesco/chou/brocoli romanesco/chou-fleur|Ses pointes forment des spirales parfaites.
kiwi|ga|49|43|De quel aliment s’agit-il ?|Kiwi/un kiwi|Coupé en deux, dans un bol en bois.
macaron|ga|40|33|De quel aliment s’agit-il ?|Macaron/macarons/des macarons|Un cœur entre deux coques.
popcorn|ga|50|50|De quel aliment s’agit-il ?|Pop-corn/popcorn/du popcorn/maïs soufflé|À partager. Ou pas.
zebre|in|33|60|Quel animal se cache ici ?|Zèbre/zebre/un zèbre|Aucun zèbre n’a les mêmes rayures qu’un autre.
elephant|in|46|22|Quel animal se cache ici ?|Éléphant/elephant/un éléphant|Il doit sa couleur à la terre rouge dont il se couvre.
hibou|in|60|42|Quel animal se cache ici ?|Hibou/chouette/petit-duc/un hibou|Un petit-duc. Le hibou a des aigrettes, pas la chouette.
flamant|in|68|62|Quel animal se cache ici ?|Flamant rose/flamant/flamand rose/flamand|Sa couleur vient de ce qu’il mange.
tortue|in|44|55|Quel animal se cache ici ?|Tortue/tortue de mer/tortue marine/une tortue|Une tortue marine.
tigre|in|26|42|Quel animal se cache ici ?|Tigre/un tigre|Contrairement à beaucoup de félins, il adore l’eau.
meduse|in|50|45|Quel animal se cache ici ?|Méduse/meduse/une méduse|Elle n’a ni cerveau ni cœur.
herisson|in|58|24|Quel animal se cache ici ?|Hérisson/herisson/un hérisson|Il porte plusieurs milliers de piquants.
cameleon|in|20|68|Quel animal se cache ici ?|Caméléon/cameleon/un caméléon|Regarde bien sa queue en spirale.
cierge|na|49|52|Qu’est-ce qui brille ici ?|Cierge magique/feu d’artifice/étincelles/cierge/feu de bengale/feu d'artifice|À agiter à minuit, à bout de bras.
bouchon|na|50|25|Quel est cet objet ?|Bouchon/bouchon de champagne/bouchon de liège/liège|Il était tout droit avant d’entrer dans la bouteille.
montre|na|46|67|Quel est cet objet ?|Montre/montre à gousset/horloge/montre gousset|Minuit approche.
raisin|na|68|62|De quel aliment s’agit-il ?|Raisin/raisins/grappe de raisin/vigne/du raisin|Douze grains à minuit, comme en Espagne.
champagne|na|29|22|Que boit-on ici ?|Champagne/du champagne/coupe de champagne/flûte/flûte de champagne|Deux flûtes prêtes à trinquer.
disco|na|64|52|Quel est cet objet ?|Boule à facettes/boule disco/boule a facettes/disco/boule|La piste est ouverte.
sapin|no|54|40|Que voit-on ici ?|Sapin de Noël/sapin/décoration de noël/sapin de noel/un sapin|Un petit renne blanc suspendu entre les grelots.
renne|no|36|28|Quel animal se cache ici ?|Renne/caribou/un renne/cerf|En Amérique du Nord, on l’appelle caribou.
painepices|no|54|65|De quel aliment s’agit-il ?|Pain d’épices/biscuit/biscuits/gâteau/pain d'épices/pain d'epices|Avec un verre de lait pour le père Noël.
sucreorge|no|70|8|De quel aliment s’agit-il ?|Sucre d’orge/canne à sucre/bonbon/sucre d'orge/candy cane|La canne de Noël rouge et blanche.
houx|no|54|72|Quelle plante est-ce ?|Houx/du houx/le houx|À ne pas confondre avec le gui.
huitres|no|45|62|De quel aliment s’agit-il ?|Huître/huîtres/huitre/huitres/des huîtres|Avec un peu de citron.
bougie|no|53|36|Quel est cet objet ?|Bougie/une bougie/bougies|De quoi passer la soirée au chaud.
`).forEach(([i,t,x,y,q,a,e])=>BANK[3].push({t:T[t],q,i:`z-${i}.jpg`,z:[+x,+y],a:a.split('/'),e,s:/^(lune|meduse|canyon|parabole|terre|dune|monumentvalley)$/.test(i)?'Unsplash, domaine public':'Wikimedia Commons'}));
// Dans le bon ordre : thème|consigne|début|fin|élément=valeur;…|explication
L(`
ar|Du plus ancien au plus récent|Ancien|Récent|Tour de Pise=1372;Taj Mahal=1653;Arc de triomphe=1836;Empire State Building=1931;Pyramide du Louvre=1989|Dates d’achèvement.
ar|Du plus petit au plus haut|Petit|Haut|Arc de triomphe=50 m;Statue de la Liberté=93 m;Tour Montparnasse=209 m;Tour Eiffel=330 m;Burj Khalifa=828 m|Hauteurs arrondies.
ar|Du style le plus ancien au plus récent|Ancien|Récent|Roman=11e siècle;Gothique=12e siècle;Renaissance=15e siècle;Baroque=17e siècle;Art nouveau=vers 1890;Art déco=années 1920|Dates de naissance approximatives.
ar|Architectes, du premier né au dernier|Premier|Dernier|Antoni Gaudí=1852;Frank Lloyd Wright=1867;Le Corbusier=1887;Oscar Niemeyer=1907;Zaha Hadid=1950|Années de naissance.
ar|De la première à la dernière ouverture|Première|Dernière|Villa Savoye=1931;Opéra de Sydney=1973;Centre Pompidou=1977;Guggenheim de Bilbao=1997;Philharmonie de Paris=2015|Chantiers parfois très longs.
ge|Du plus haut au plus bas sommet|Haut|Bas|Everest=8 849 m;Aconcagua=6 961 m;Kilimandjaro=5 895 m;Mont Blanc=4 806 m;Mont Fuji=3 776 m|Un sommet par continent, ou presque.
ge|Du plus long au plus court fleuve|Long|Court|Nil=6 650 km;Danube=2 850 km;Rhin=1 230 km;Loire=1 006 km;Seine=775 km|Longueurs arrondies.
ge|Du plus au moins peuplé|Plus|Moins|Inde=1,4 milliard;États-Unis=340 millions;Japon=124 millions;France=68 millions;Islande=0,4 million|Chiffres arrondis.
ge|De la plus grande à la plus petite île|Grande|Petite|Groenland=2,2 M km²;Madagascar=587 000 km²;Grande-Bretagne=209 000 km²;Islande=103 000 km²;Corse=8 700 km²|Superficies arrondies.
ge|Du nord au sud|Nord|Sud|Reykjavik=64° N;Édimbourg=56° N;Paris=49° N;Rome=42° N;Athènes=38° N|Classées par latitude.
ge|D’ouest en est|Ouest|Est|Lisbonne=9° O;Londres=0°;Berlin=13° E;Istanbul=29° E;Moscou=38° E|Classées par longitude.
ge|Du plus grand au plus petit État|Grand|Petit|France=550 000 km²;Belgique=30 700 km²;Luxembourg=2 590 km²;Monaco=2 km²;Vatican=0,44 km²|France métropolitaine.
ci|Du plus ancien au plus récent film|Ancien|Récent|Star Wars=1977;Retour vers le futur=1985;Jurassic Park=1993;Avatar=2009;Barbie=2023|Années de première sortie.
ci|Du plus ancien au plus récent Disney|Ancien|Récent|Blanche-Neige=1937;Cendrillon=1950;Le Livre de la jungle=1967;Le Roi lion=1994;La Reine des neiges=2013|Années de première sortie.
ci|De la plus ancienne à la plus récente comédie française|Ancien|Récent|La Grande Vadrouille=1966;Les Bronzés=1978;Les Visiteurs=1993;Bienvenue chez les Ch’tis=2008;Qu’est-ce qu’on a fait au Bon Dieu ?=2014|Années de sortie.
ci|De la première à la dernière série lancée|Première|Dernière|Friends=1994;Desperate Housewives=2004;Game of Thrones=2011;Stranger Things=2016;Squid Game=2021|Année du premier épisode.
ci|Les Harry Potter dans l’ordre|Premier|Dernier|La Chambre des secrets=tome 2;Le Prisonnier d’Azkaban=tome 3;La Coupe de feu=tome 4;L’Ordre du Phénix=tome 5;Le Prince de sang-mêlé=tome 6|L’École des sorciers était le tome 1.
ci|De la plus ancienne à la plus récente sortie Pixar|Ancien|Récent|Toy Story=1995;Le Monde de Nemo=2003;Ratatouille=2007;Là-haut=2009;Vice-versa=2015;Coco=2017|Années de première sortie.
mu|De la plus ancienne à la plus récente chanson|Ancienne|Récente|Non, je ne regrette rien=1960;Dancing Queen=1976;Wannabe=1996;Rolling in the Deep=2010;Flowers=2023|Années de sortie.
mu|Du premier né au dernier|Premier|Dernier|Vivaldi=1678;Mozart=1756;Beethoven=1770;Chopin=1810;Debussy=1862|Années de naissance.
mu|Du plus aigu au plus grave|Aigu|Grave|Violon=aigu;Alto=médium;Violoncelle=grave;Contrebasse=très grave|La famille des cordes frottées.
mu|De la plus ancienne à la plus récente chanson française|Ancienne|Récente|Comme d’habitude=1967;Les Lacs du Connemara=1981;Joe le taxi=1987;Alors on danse=2009;Djadja=2018|Années de sortie.
pe|Du premier né au dernier|Premier|Dernier|Cléopâtre=-69;Léonard de Vinci=1452;Molière=1622;Victor Hugo=1802;Marie Curie=1867;Édith Piaf=1915|Années de naissance.
pe|Du premier au dernier président|Premier|Dernier|Charles de Gaulle=1959;Georges Pompidou=1969;Valéry Giscard d’Estaing=1974;François Mitterrand=1981;Jacques Chirac=1995|Année d’entrée à l’Élysée.
pe|Des peintres, du premier né au dernier|Premier|Dernier|Botticelli=vers 1445;Vermeer=1632;Monet=1840;Picasso=1881;Frida Kahlo=1907|Années de naissance.
cg|De la planète la plus proche à la plus éloignée du Soleil|Près|Loin|Mercure=58 M km;Vénus=108 M km;Terre=150 M km;Mars=228 M km;Jupiter=778 M km;Saturne=1 430 M km|Distances moyennes.
cg|De la plus ancienne à la plus récente invention|Ancienne|Récente|Imprimerie de Gutenberg=vers 1450;Machine à vapeur de Watt=1769;Téléphone=1876;Web=1989;iPhone=2007|Dates usuelles.
cg|Du plus lourd au plus léger|Lourd|Léger|Baleine bleue=150 tonnes;Éléphant d’Afrique=6 tonnes;Girafe=1 tonne;Lion=190 kg;Loup=40 kg|Poids moyens d’adultes.
cg|De la plus longue à la plus courte gestation|Longue|Courte|Éléphant=22 mois;Cheval=11 mois;Humain=9 mois;Chien=2 mois;Souris=3 semaines|Durées moyennes.
cg|Du plus rapide au plus lent|Rapide|Lent|Guépard=110 km/h;Cheval au galop=70 km/h;Usain Bolt=44 km/h;Poule=14 km/h;Escargot=0,003 km/h|Vitesses de pointe approximatives.
cg|Des Jeux d’été les plus anciens aux plus récents|Ancien|Récent|Athènes=2004;Pékin=2008;Londres=2012;Rio=2016;Tokyo=2021;Paris=2024|Tokyo a été décalé d’un an.
cg|Du plus ancien au plus récent événement|Ancien|Récent|Chute de Rome=476;Bataille d’Hastings=1066;Prise de la Bastille=1789;Premier pas sur la Lune=1969;Chute du mur de Berlin=1989|Grandes dates.
cg|Du réseau le plus ancien au plus récent|Ancien|Récent|LinkedIn=2003;Facebook=2004;Twitter=2006;Instagram=2010;TikTok=2016|Années de lancement.
ga|De la plus petite à la plus grande bouteille|Petite|Grande|Magnum=1,5 L;Jéroboam=3 L;Mathusalem=6 L;Balthazar=12 L;Nabuchodonosor=15 L|Formats champenois.
ga|De la cuisson la plus courte à la plus longue|Courte|Longue|Œuf à la coque=3 min;Pâtes sèches=9 min;Pommes de terre à l’eau=20 min;Poulet rôti=1 h 15;Pot-au-feu=3 h|Temps habituels.
ga|Du moins au plus alcoolisé|Moins|Plus|Cidre brut=5°;Vin rouge=13°;Porto=20°;Rhum=40°;Chartreuse verte=55°|À consommer avec modération.
ga|Du moins au plus piquant|Doux|Piquant|Poivron=0;Piment d’Espelette=4 000 max;Jalapeño=8 000 max;Piment oiseau=100 000 max;Habanero=350 000 max|Sur l’échelle de Scoville.
tr|Dans l’ordre du calendrier|Début|Fin|Épiphanie=6 janvier;Chandeleur=2 février;Saint-Patrick=17 mars;Fête de la musique=21 juin;Halloween=31 octobre;Saint-Nicolas=6 décembre|De janvier à décembre.
no|Dans l’ordre du calendrier de décembre|Début|Fin|Saint-Nicolas=6 décembre;Sainte-Lucie=13 décembre;Réveillon de Noël=24 décembre;Saint-Étienne=26 décembre;Saint-Sylvestre=31 décembre|Un mois chargé.
no|Du plus ancien au plus récent film de Noël|Ancien|Récent|La vie est belle=1946;Le Père Noël est une ordure=1982;Maman, j’ai raté l’avion=1990;Love Actually=2003;Klaus=2019|Années de sortie.
na|De la première à la dernière ville à fêter minuit|Première|Dernière|Sydney=UTC +11;Bangkok=UTC +7;Moscou=UTC +3;Londres=UTC 0;Rio=UTC -3;Los Angeles=UTC -8|Heures locales au 31 décembre.
br|De la plus à la moins peuplée|Plus|Moins|Rennes=230 000;Brest=140 000;Quimper=64 000;Saint-Malo=47 000;Fougères=21 000|Habitants, chiffres arrondis.
hu|De la plus courte à la plus longue durée|Courte|Longue|Éternuement=1 seconde;Chanson à la radio=3 minutes;Mi-temps de foot=45 minutes;Titanic, le film=3 h 14;Réveillon réussi=toute la nuit|Mesures sérieuses, sauf la dernière.
na|De la première à la dernière à fêter minuit|Première|Dernière|Kiribati=UTC +14;Séoul=UTC +9;Bangkok=UTC +7;Athènes=UTC +2;Montréal=UTC -5|Heures locales au 31 décembre.
na|Le programme d’un réveillon, dans l’ordre|Début|Fin|Apéritif=19 h;Dîner=21 h;Compte à rebours=23 h 59;Bonne année !=minuit;Soupe à l’oignon=4 h|Horaires indicatifs.
na|Du plus petit au plus gros format de bouteille|Petit|Gros|Demie=37,5 cl;Bouteille=75 cl;Magnum=1,5 L;Jéroboam=3 L;Salmanazar=9 L|Pour savoir quoi commander l’an prochain.
na|Les Nouvels Ans dans l’ordre du calendrier|Début|Fin|Nouvel An grégorien=1er janvier;Nouvel An chinois=janvier ou février;Norouz=mars;Songkran, en Thaïlande=avril;Roch Hachana=septembre ou octobre|Certains changent de date chaque année.
na|Du plus ancien au plus récent passage à l’an nouveau célèbre|Ancien|Récent|Première boule à Times Square=1907;Passage à l’an 2000=2000;Passage à l’euro=2002;Réveillon confiné=2020|Année de l’événement.
na|Du nombre le plus petit au plus grand|Petit|Grand|Coups de minuit=12;Jours de janvier=31;Coups de cloche au Japon=108;Jours dans l’année=365;Minutes dans un jour=1 440|Les chiffres du réveillon.
no|Des chansons, de la plus ancienne à la plus récente|Ancienne|Récente|Douce nuit=1818;Jingle Bells=1857;Petit Papa Noël=1946;Last Christmas=1984;All I Want for Christmas Is You=1994|Dates de création ou de sortie.
no|Du premier au dernier plat du réveillon|Début|Fin|Huîtres=entrée;Chapon=plat;Fromage=fromage;Bûche=dessert;Papillotes=avec le café|Service à la française.
no|Les étapes de Noël, dans l’ordre|Début|Fin|Calendrier de l’avent=1er décembre;Marché de Noël=mi-décembre;Réveillon=24 décembre;Cadeaux=25 au matin;Galette des rois=janvier|Et on recommence l’an prochain.
no|Des films de Noël, du plus ancien au plus récent|Ancien|Récent|Gremlins=1984;L’Étrange Noël de monsieur Jack=1993;Le Grinch=2000;Elfe=2003;Le Pôle Express=2004|Années de sortie.
`).forEach(([t,q,a,b,l,e])=>BANK[5].push({t:T[t],q,h:[a,b],l:l.split(';').map(x=>x.split('=')),e}));
// Distances calculées à partir des coordonnées
const V={Rennes:[48.117,-1.678],Brest:[48.39,-4.486],Paris:[48.857,2.352],Nantes:[47.218,-1.554],Bordeaux:[44.838,-.579],Lille:[50.629,3.057],Strasbourg:[48.573,7.752],Nice:[43.71,7.262],Toulouse:[43.605,1.444],Londres:[51.507,-.128],Dublin:[53.35,-6.26],Lisbonne:[38.722,-9.139],Rome:[41.903,12.496],Berlin:[52.52,13.405],Athènes:[37.984,23.728],Oslo:[59.914,10.752],Istanbul:[41.008,28.978],Marrakech:[31.63,-7.99],'New York':[40.713,-74.006],Montréal:[45.502,-73.567],Dakar:[14.693,-17.447],Dubaï:[25.205,55.271],Bangkok:[13.756,100.502],Tokyo:[35.682,139.69],Sydney:[-33.869,151.209],'Buenos Aires':[-34.604,-58.382],'Saint-Malo':[48.649,-2.026],Quimper:[47.996,-4.102],Vannes:[47.658,-2.76],'Saint-Brieuc':[48.514,-2.765],Reykjavik:[64.147,-21.943],'Le Cap':[-33.925,18.424]};
const km=(a,b)=>{const r=Math.PI/180,[x,y]=V[a],[z,w]=V[b];return 12742*Math.asin(Math.sqrt(Math.sin((z-x)*r/2)**2+Math.cos(x*r)*Math.cos(z*r)*Math.sin((w-y)*r/2)**2))};
L(`
bz|Brest|Quimper,Rennes,Paris,Strasbourg,Rome
bz|Rennes|Saint-Malo,Quimper,Bordeaux,Strasbourg,Nice
br|Rennes|Saint-Malo,Vannes,Quimper,Brest
vo|Paris|Londres,Rome,Athènes,New York,Tokyo
vo|Paris|Berlin,Lisbonne,Istanbul,Dubaï,Bangkok
vo|Paris|Dublin,Oslo,Marrakech,Dakar,Sydney
vo|Brest|Londres,Lisbonne,Reykjavik,Montréal,Bangkok
ge|Nantes|Bordeaux,Toulouse,Strasbourg,Berlin,Athènes
ge|Paris|Lille,Nantes,Bordeaux,Nice,Rome
vo|Lisbonne|Marrakech,Paris,Istanbul,New York,Buenos Aires
vo|Tokyo|Bangkok,Sydney,Dubaï,Paris,Buenos Aires
`).forEach(([t,c,l])=>BANK[5].push({t:T[t],q:`De la ville la plus proche à la plus éloignée de ${c}`,h:['Près','Loin'],l:l.split(',').map(x=>[x,km(c,x)]).sort((a,b)=>a[1]-b[1]).map(([x,d])=>[x,(d<1000?Math.round(d):Math.round(d/10)*10).toLocaleString('fr-FR')+' km']),e:'Distances à vol d’oiseau.',s:'Calcul sur coordonnées GPS'}));
// La majorité : thème|question|quatre réponses
L(`
vo|Le meilleur moyen de voyager ?|Le train|L’avion|Le van|Le bateau
vo|Vacances idéales ?|La mer|La montagne|Une grande ville|Un road trip
vo|Qu’est-ce qu’on oublie toujours dans sa valise ?|Le chargeur|La brosse à dents|Les chaussettes|Le maillot de bain
vo|La prochaine escapade à cinq ?|Lisbonne|Copenhague|Naples|Édimbourg
vo|Le pire dans un voyage en avion ?|Le siège du milieu|L’attente|Le voisin bavard|Les bagages
vo|En voyage, tu te lèves…|À l’aube|Vers 8 heures|Vers 10 heures|Quand j’ouvre les yeux
vo|Où vivre un an à l’étranger ?|Au Japon|Au Canada|En Italie|En Nouvelle-Zélande
vo|Le souvenir qu’on rapporte ?|Un truc à manger|Un aimant|Des photos|Rien du tout
ga|Le meilleur fromage ?|Comté|Camembert|Roquefort|Mozzarella
ga|Sucré ou salé au petit-déjeuner ?|Sucré|Salé|Les deux|Juste un café
ga|Le dessert qui gagne toujours ?|Fondant au chocolat|Tiramisu|Tarte au citron|Crêpes
ga|L’apéro parfait ?|Planche de charcuterie|Chips et houmous|Fromages|Huîtres
ga|La meilleure garniture de crêpe ?|Beurre-sucre|Caramel au beurre salé|Nutella|Citron
ga|Le plat du lendemain de fête ?|Pizza|Restes de la veille|Pâtes au beurre|Soupe
ga|Le légume le plus injustement détesté ?|Chou de Bruxelles|Endive|Betterave|Brocoli
ga|Cuisine du monde préférée ?|Italienne|Japonaise|Libanaise|Mexicaine
ga|Pain au chocolat ou chocolatine ?|Pain au chocolat|Chocolatine|Croissant, pour éviter la guerre|Peu importe, j’ai faim
ga|La boisson de minuit ?|Champagne|Cocktail|Bière|Eau, courageusement
ga|Qu’est-ce qui manque toujours dans le frigo ?|Le beurre|Les œufs|Le lait|Le citron
ga|Une galette complète, l’œuf est…|Miroir|Brouillé|Bien cuit|Sans œuf
no|Le meilleur moment de Noël ?|Le repas|Les cadeaux|La décoration du sapin|La sieste du 25
no|Le pire cadeau ?|Des chaussettes|Un gadget inutile|Un pull trop petit|Une bougie de plus
no|Quand achetez-vous vos cadeaux ?|En novembre|Début décembre|Le 23|Le 24 à 17 h
no|Le film de Noël obligatoire ?|Maman, j’ai raté l’avion|Love Actually|Le Père Noël est une ordure|Le Grinch
no|La bûche, plutôt…|Glacée|Pâtissière au chocolat|Aux fruits|Je passe au fromage
no|Le sapin, on le retire quand ?|Le 26 décembre|Début janvier|À la Chandeleur|Quand il n’a plus d’aiguilles
na|La résolution la plus vite abandonnée ?|Faire du sport|Manger mieux|Moins de téléphone|Se coucher tôt
na|Le 1er janvier, on fait quoi ?|Rien|Une balade|Un brunch|Un grand ménage
na|Le mot de l’année à venir ?|Voyages|Projets|Repos|Fêtes
na|La tenue du réveillon ?|Paillettes|Tout en noir|Jean et belle chemise|Pyjama assumé
na|À quelle heure finit un bon réveillon ?|1 heure|3 heures|5 heures|Au petit-déjeuner
na|Qu’est-ce qu’on se souhaite en premier ?|La santé|L’amour|L’argent|Des vacances
na|Quel cri pour le compte à rebours ?|On hurle tous|On chante|On s’embrasse trop tôt|On rate le zéro
ci|La saga ultime ?|Harry Potter|Star Wars|Le Seigneur des anneaux|Indiana Jones
ci|La série à revoir en boucle ?|Friends|Kaamelott|The Office|Desperate Housewives
ci|Au cinéma, tu es du genre…|Pop-corn sucré|Pop-corn salé|Bonbons|Silence total
ci|Le meilleur Disney ?|Le Roi lion|La Belle et la Bête|Aladdin|Mulan
ci|Qui jouerait bien dans un film sur vous cinq ?|Omar Sy|Marion Cotillard|Jean Dujardin|Blanche Gardin
ci|Un film qui fait peur, on le regarde…|Avec plaisir|Derrière un coussin|En plein jour|Jamais
ci|VO ou VF ?|VO sous-titrée|VF|Ça dépend du film|Je m’endors dans les deux
mu|Le slow imbattable ?|Hello de Lionel Richie|My Heart Will Go On|Still Loving You|Pour que tu m’aimes encore
mu|La chanson de karaoké par excellence ?|Les Lacs du Connemara|Bohemian Rhapsody|Je te donne|Wannabe
mu|Le concert de rêve ?|Beyoncé|Coldplay|Daft Punk réunis|Céline Dion
mu|En voiture, qui choisit la musique ?|La personne qui conduit|Le copilote|La radio|Personne n’est d’accord
mu|Ton instrument caché ?|La batterie|Le piano|La guitare|Le triangle
hu|Le talent le plus inutile ?|Bouger les oreilles|Siffler très fort|Réciter des pubs|Retrouver ses clés
hu|Un zombie arrive, on fait quoi ?|On se barricade|On court|On négocie|On le prend en photo
hu|L’excuse la plus crédible pour un retard ?|Les bouchons|Le train|Le réveil|La vérité, tout simplement
hu|L’objet le plus perdu de la maison ?|La télécommande|Les clés|Le téléphone|La deuxième chaussette
hu|Le pire bruit ?|Un moustique|Une craie au tableau|Le réveil|Quelqu’un qui mâche
hu|Si tu étais un animal ?|Un chat|Un chien|Une loutre|Un ours
hu|Au réveil, on doit d’abord…|Boire un café|Regarder son téléphone|Ne pas me parler|Se rendormir
hu|Le meilleur jour de la semaine ?|Vendredi|Samedi|Dimanche|Jeudi soir
hu|Une île déserte, un seul objet ?|Un couteau|Un hamac|Un livre|Un téléphone sans réseau
hu|La corvée la plus détestée ?|Le repassage|La vaisselle|Les vitres|Les poubelles
hu|Un million sur ton compte demain ?|Une maison|Un tour du monde|Tout placer|Une énorme fête
hu|Le pire voisin ?|Le bricoleur du dimanche|Le fan de techno|Celui qui se plaint|Celui qui cuisine trop bon
hu|Le message le plus stressant ?|« Il faut qu’on parle »|« T’es où ? »|« Ok. »|« Appelle-moi »
hu|Dans un groupe de vacances, il y a toujours…|Quelqu’un qui organise tout|Quelqu’un en retard|Quelqu’un qui perd tout|Quelqu’un qui a faim
in|Voyager dans le temps, direction ?|Le futur|L’Antiquité|Les années 80|Hier, pour mieux dormir
in|Quel sens perdre le moins facilement ?|La vue|L’ouïe|Le goût|L’odorat
in|Les extraterrestres existent-ils ?|Oui|Non|Oui, et ils nous évitent|Je ne veux pas savoir
in|Le meilleur super-gadget ?|Une cape d’invisibilité|Un sac sans fond|Un traducteur universel|Une machine à café infinie
cg|Au Trivial Pursuit, la case qui fait peur ?|Sciences|Sport|Histoire|Arts et littérature
cg|Le meilleur jeu de société ?|Monopoly|Uno|Time’s Up|Les Aventuriers du rail
cg|Matière préférée à l’école ?|Le sport|L’histoire|Les arts plastiques|La récré
ar|La maison de rêve ?|Une longère rénovée|Une maison d’architecte|Une cabane dans les bois|Un loft en ville
ar|La pièce la plus importante ?|La cuisine|Le salon|La chambre|La salle de bain
ar|Le monument le plus impressionnant ?|Les pyramides|La tour Eiffel|Le Taj Mahal|Le Mont-Saint-Michel
ar|La couleur à ne jamais mettre sur un mur ?|Orange|Violet|Vert pomme|Noir
ar|Le matériau le plus beau ?|Le bois|La pierre|Le béton|Le verre
br|La plus belle ville de Bretagne ?|Saint-Malo|Dinan|Vannes|Concarneau
br|Il pleut en Bretagne…|C’est un mythe|Seulement sur les autres|Oui, et alors ?|C’est du crachin, nuance
br|Le vrai trésor breton ?|Le beurre salé|Les crêpes|Les phares|Le caractère
br|Kouign-amann, on en prend…|Une part|Deux parts|Tout|Une part, mais énorme
bz|Brest ou Rennes ?|Brest|Rennes|Les deux|Terrain trop dangereux
bz|Une bonne soirée à Rennes commence…|Rue de la Soif|Place Sainte-Anne|Au bord du canal|Chez quelqu’un
tr|La tradition à importer chez nous ?|Les douze raisins|La sieste|Le sauna|Les vœux en sautant d’une chaise
tr|La fête la plus drôle ?|Le carnaval|Halloween|Le Nouvel An|La fête de la musique
pe|Inviter une célébrité à table ?|Thomas Pesquet|Florence Foresti|Zinédine Zidane|Philippe Etchebest
pe|Dîner avec un personnage historique ?|Cléopâtre|Léonard de Vinci|Napoléon|Marie Curie
ge|Le plus beau continent ?|L’Europe|L’Asie|L’Amérique du Sud|L’Afrique
ge|Lire une carte, c’est…|Facile|Un cauchemar|Le travail du GPS|Le rôle de quelqu’un d’autre
na|À minuit pile, le premier réflexe ?|Embrasser tout le monde|Trinquer|Envoyer des messages|Filmer
na|Le pire moment d’un réveillon ?|Attendre minuit|Ranger|Rentrer chez soi|Le discours
na|La chanson de minuit cinq ?|Un tube de Claude François|ABBA|Du rap|The Final Countdown
na|Que fait-on du champagne qui reste ?|Il n’en reste jamais|Un brunch|Une cuillère dans le goulot|On le cuisine
na|Le meilleur jeu de réveillon ?|Celui-ci|Le karaoké|Le Time’s Up|Le jeu de la chaise
na|Qui va s’endormir avant minuit ?|Personne|La personne la plus sage|Le chat|On verra bien
na|Le meilleur plat de réveillon ?|Une raclette|Des fruits de mer|Un grand buffet|Une fondue
na|Un vœu pour toute la bande ?|Un voyage ensemble|Plus de soirées|La santé|Gagner au loto
na|Le bon côté du 1er janvier ?|Dormir tard|Les restes|Tout recommencer|C’est férié
na|Le détail indispensable d’un réveillon ?|La musique|Les cotillons|Le champagne|Les amis
na|Combien de temps tient une résolution ?|Une semaine|Un mois|Toute l’année|Jusqu’au brunch
na|Passer le réveillon ailleurs, où ?|New York|Sydney|Un chalet à la neige|Une plage
no|Le sapin idéal ?|Vrai, immense|Faux, réutilisable|Tout petit|En bois, fait maison
no|La couleur des décorations ?|Rouge et or|Blanc et argent|Tout ce qu’on a|Naturel, sans boules
no|Le moment d’ouvrir les cadeaux ?|Le 24 au soir|À minuit|Le 25 au matin|Dès qu’on peut
no|Le plat star de Noël ?|Le chapon|Le saumon|Les huîtres|Les pommes dauphine
no|Le cadeau parfait ?|Une expérience|Un livre|Un truc fait main|Une surprise totale
no|Quel cadeau mérite d’être revendu ?|La figurine|Le vase|Le parfum|Aucun, voyons
no|Au repas de famille, le sujet interdit ?|La politique|L’argent|Les enfants, c’est pour quand|Qui a mangé la dernière papillote
no|Le meilleur parfum de papillote ?|Chocolat noir|Praliné|Pâte de fruits|Celles qui restent
no|Le pull de Noël moche, on en pense quoi ?|Obligatoire|Drôle une fois|Jamais|J’en ai trois
no|La chanson de Noël qu’on ne supporte plus ?|All I Want for Christmas Is You|Petit Papa Noël|Last Christmas|Aucune, j’adore
no|Au marché de Noël, on y va pour ?|Le vin chaud|Les cadeaux|L’ambiance|Les churros
`).forEach(([t,q,...o])=>BANK[6].push({t:T[t],q,o}));
// L’intrus : thème|question|intrus|autres…|explication
L(`
vo|Laquelle de ces villes n’est pas en Italie ?|Split|Bologne|Turin|Vérone|Pise|Split est en Croatie.
vo|Laquelle de ces îles n’est pas grecque ?|Majorque|Santorin|Corfou|Mykonos|Crète|Majorque est espagnole.
vo|Lequel de ces pays n’a pas l’euro ?|Danemark|Portugal|Finlande|Irlande|Grèce|Il a gardé la couronne danoise.
vo|Laquelle de ces villes n’est pas au bord de la mer ?|Madrid|Barcelone|Lisbonne|Naples|Copenhague|Elle est au centre de l’Espagne.
vo|Laquelle n’est pas une ville du Japon ?|Séoul|Kyoto|Osaka|Hiroshima|Nara|C’est la capitale de la Corée du Sud.
ge|Lequel de ces pays n’est pas une île ?|Portugal|Islande|Madagascar|Cuba|Sri Lanka|Il partage la péninsule Ibérique avec l’Espagne.
ge|Lequel n’est pas un fleuve français ?|Le Tage|La Garonne|Le Rhône|La Loire|La Seine|Il coule en Espagne et au Portugal.
ge|Lequel de ces pays n’est pas en Amérique du Sud ?|Panama|Uruguay|Colombie|Paraguay|Il est en Amérique centrale.
ge|Quel drapeau ne comporte pas de rouge ?|Grèce|Suisse|Japon|Canada|Pologne|Il est bleu et blanc.
ge|Lequel n’est pas une planète du système solaire ?|Pluton|Neptune|Uranus|Saturne|Mercure|Reclassée planète naine en 2006.
ge|Laquelle de ces étendues d’eau est un lac ?|Le Titicaca|La Baltique|L’Égée|La mer Noire|L’Adriatique|Il est à plus de 3 800 mètres d’altitude.
ar|Lequel n’est pas un architecte ?|Auguste Rodin|Jean Nouvel|Tadao Ando|Norman Foster|Rodin était sculpteur.
ar|Lequel de ces monuments n’est pas à Paris ?|Le château de Chambord|L’Opéra Garnier|Le Panthéon|Le Sacré-Cœur|Il est dans le Loir-et-Cher.
ar|Lequel n’est pas un élément de cathédrale ?|La poupe|La nef|Le transept|L’abside|Le chœur|La poupe est l’arrière d’un bateau. La nef, elle, vient du mot navire.
ar|Lequel n’est pas un type de toit ?|Le linteau|La mansarde|La croupe|Le shed|Le linteau surmonte une porte ou une fenêtre.
ar|Laquelle n’est pas une colonne antique ?|Gothique|Dorique|Ionique|Corinthienne|Le gothique arrive bien plus tard.
ar|Lequel n’est pas en Égypte ?|Pétra|Karnak|Louxor|Abou Simbel|Gizeh|Pétra est en Jordanie.
ar|Lequel n’est pas un pont ?|Le Parthénon|Le Golden Gate|Le Rialto|Le pont Charles|C’est un temple, à Athènes.
ga|Lequel n’est pas un fromage français ?|Le manchego|Le comté|Le reblochon|Le munster|Le cantal|Il est espagnol.
ga|Lequel n’est pas une forme de pâtes ?|Le pesto|Les penne|Les farfalle|Les orecchiette|C’est la sauce qui va dessus.
ga|Lequel n’est pas un agrume ?|La grenade|Le citron|Le pamplemousse|Le kumquat|La grenade est un fruit à graines.
ga|Quel cocktail ne contient pas de rhum ?|La margarita|Le mojito|La piña colada|Le daïquiri|Elle est à base de tequila.
ga|Lequel n’est pas une spécialité italienne ?|La paella|Le risotto|La polenta|L’osso buco|Elle vient de Valence, en Espagne.
ga|Lequel n’est pas un légume racine ?|L’épinard|La carotte|Le navet|Le radis|La betterave|On en mange les feuilles.
ga|Quel vin n’est pas un bordeaux ?|Le pommard|Le margaux|Le pauillac|Le saint-émilion|C’est un bourgogne.
mu|Qui n’a pas fait partie des Beatles ?|Mick Jagger|John Lennon|Ringo Starr|George Harrison|Il chante avec les Rolling Stones.
mu|Lequel n’est pas un instrument à vent ?|La harpe|Le hautbois|Le trombone|La flûte|Le tuba|Elle a des cordes pincées.
mu|Lequel n’est pas une danse ?|Le sitar|Le tango|La valse|La salsa|Le flamenco|C’est un instrument indien.
mu|Laquelle n’est pas une chanson de Céline Dion ?|Someone Like You|My Heart Will Go On|Pour que tu m’aimes encore|S’il suffisait d’aimer|Elle est d’Adele.
mu|Lequel n’est pas un opéra ?|Le Lac des cygnes|Carmen|La Traviata|La Flûte enchantée|C’est un ballet.
ci|Lequel n’est pas un film de Steven Spielberg ?|Alien|E.T.|Les Dents de la mer|Jurassic Park|Alien est de Ridley Scott.
ci|Qui n’est pas un personnage de Friends ?|Barney|Ross|Phoebe|Chandler|Joey|Barney est dans How I Met Your Mother.
ci|Lequel n’est pas un film Pixar ?|Shrek|Cars|Wall-E|Coco|Luca|Il vient de chez DreamWorks.
ci|Lequel n’est pas un des sept nains ?|Rêveur|Grincheux|Atchoum|Simplet|Timide|Prof|Il n’existe pas, Dormeur oui.
ci|Laquelle n’est pas une maison de Poudlard ?|Beauxbâtons|Gryffondor|Serdaigle|Poufsouffle|Serpentard|C’est une autre école.
ci|Lequel n’a jamais joué James Bond ?|Hugh Grant|Sean Connery|Roger Moore|Daniel Craig|Timothy Dalton|Il aurait pu.
no|Lequel n’est pas une décoration de Noël ?|Le muguet|La guirlande|La boule|L’étoile|La couronne|Lui, c’est le 1er mai.
no|Lequel n’est pas un renne du père Noël ?|Flocon|Tornade|Danseur|Comète|Cupidon|Il aurait mérité sa place.
no|Lequel ne fait pas partie des treize desserts provençaux ?|Le cannelé|Le nougat|Les figues sèches|Les dattes|Il est bordelais.
na|Lequel n’est pas un porte-bonheur du Nouvel An ?|Un parapluie ouvert dedans|Les lentilles|Les douze raisins|Le gui|C’est même tout le contraire.
na|Laquelle de ces villes ne fête pas minuit avant Paris ?|Lisbonne|Sydney|Tokyo|Moscou|Lisbonne a une heure de retard sur Paris.
tr|Laquelle n’est pas une fête juive ?|Diwali|Hanouka|Pessa’h|Yom Kippour|C’est la fête hindoue des lumières.
tr|Quel vêtement n’est pas traditionnel d’Asie ?|Le poncho|Le kimono|Le sari|Le hanbok|Il vient des Andes.
cg|Lequel n’est pas un mammifère ?|Le manchot|Le dauphin|La chauve-souris|La baleine|C’est un oiseau.
cg|Lequel n’est pas un nombre premier ?|9|7|11|13|17|Il est divisible par 3.
cg|Laquelle n’est pas une des sept merveilles du monde antique ?|Le Colisée|Le phare d’Alexandrie|Le colosse de Rhodes|La pyramide de Khéops|Il est venu trop tard.
cg|Lequel n’est pas une unité de distance ?|L’hectare|Le mile|L’année-lumière|Le kilomètre|C’est une surface.
cg|Lequel n’est pas un félin ?|La hyène|Le lynx|Le puma|Le guépard|Elle est plus proche de la mangouste.
cg|Lequel n’est pas un os ?|Le deltoïde|Le fémur|Le tibia|L’humérus|C’est un muscle de l’épaule.
pe|Qui n’est pas peintre ?|Gustave Flaubert|Claude Monet|Paul Cézanne|Auguste Renoir|Il a écrit Madame Bovary.
pe|Qui n’est pas français ?|René Magritte|Henri Matisse|Edgar Degas|Paul Gauguin|Il était belge.
pe|Qui n’a pas été navigateur ou navigatrice ?|Thomas Pesquet|Éric Tabarly|Florence Arthaud|Olivier de Kersauson|Il navigue plus haut, dans l’espace.
br|Laquelle n’est pas une île bretonne ?|Noirmoutier|Ouessant|Groix|Bréhat|Sein|Elle est en Vendée.
br|Laquelle de ces villes n’est pas dans le Finistère ?|Lorient|Quimper|Morlaix|Concarneau|Brest|Elle est dans le Morbihan.
br|Lequel n’est pas une spécialité bretonne ?|Le calisson|Le kig ha farz|Le chouchen|Le palet|Le calisson vient d’Aix-en-Provence.
br|Lequel de ces mots n’est pas breton ?|Fjord|Dolmen|Menhir|Bijou|Il est norvégien. Bijou vient bien du breton bizoù.
bz|Laquelle n’est pas une station du métro de Rennes ?|Recouvrance|Sainte-Anne|République|Villejean-Université|Gares|C’est un quartier de Brest.
bz|Lequel n’est pas à Brest ?|La place des Lices|La tour Tanguy|Le pont de Recouvrance|Océanopolis|Elle est à Rennes.
in|Lequel de ces animaux ne pond pas d’œufs ?|Le koala|L’ornithorynque|La tortue|L’autruche|L’ornithorynque, lui, est un mammifère qui pond.
hu|Laquelle n’est pas une vraie phobie ?|La peur du dernier biscuit|La peur des boutons|La peur des clowns|La peur du chiffre 13|Même si on la comprend.
na|Laquelle n’est pas une façon de dire bonne année ?|Buon appetito|Happy New Year|Feliz año nuevo|Bloavezh mat|C’est bon appétit en italien.
na|Lequel n’est pas un format de bouteille de champagne ?|Charlemagne|Balthazar|Mathusalem|Salmanazar|Les vrais noms viennent surtout de la Bible.
na|Laquelle n’est pas une maison de champagne ?|Hennessy|Ruinart|Bollinger|Taittinger|Elle produit du cognac.
na|Lequel n’est pas un accessoire de réveillon ?|Le râteau à foin|La langue de belle-mère|Le serpentin|Le confetti|Quoique, tout dépend de la soirée.
na|Laquelle n’est pas une fête de Nouvel An ?|Thanksgiving|Le Têt|Norouz|Hogmanay|C’est l’action de grâce américaine.
na|Quelle ville ne fête pas le Nouvel An en été ?|Reykjavik|Sydney|Buenos Aires|Le Cap|Rio|Les autres sont dans l’hémisphère Sud.
na|Quelle tradition du Nouvel An est inventée ?|Se couper une mèche au Portugal|Casser des assiettes au Danemark|Manger des raisins en Espagne|Brûler des mannequins en Équateur|Au Portugal aussi, on mange plutôt des raisins.
na|Quel vin ne fait pas de bulles ?|Le chablis|Le crémant|Le prosecco|Le cava|C’est un bourgogne blanc tranquille.
no|Lequel n’est pas un personnage de la crèche ?|Le père Noël|Joseph|Balthazar|Le bœuf|Il est venu bien plus tard.
no|Lequel n’est pas un film de Noël ?|Les Dents de la mer|Elfe|Love Actually|Le Grinch|Il se passe en plein été.
no|Laquelle n’est pas une chanson de Noël ?|La Bamba|Vive le vent|Douce nuit|Mon beau sapin|Une chanson mexicaine, parfaite pour la suite.
no|Lequel n’est pas un dessert de Noël ?|Le gaspacho|Le panettone|Le stollen|La bûche|C’est une soupe froide andalouse.
no|Lequel n’est pas un Roi mage ?|Barnabé|Melchior|Gaspard|Balthazar|Ils ne sont que trois.
no|Lequel n’est pas un arbre utilisé comme sapin de Noël ?|Le baobab|Le nordmann|L’épicéa|Le nobilis|Il ne passerait pas la porte.
`).forEach(r=>{const t=r.shift(),q=r.shift(),e=r.pop();BANK[7].push({t:T[t],q,o:r,a:0,e})});
// Le point commun : thème|quatre indices|réponse/variantes|explication
L(`
vo|Des toits bleus|Un minotaure|De l’ouzo|Le Parthénon|Grèce/grecque/les grecs|Le Minotaure vivait en Crète.
vo|Un fado|Un tram jaune|Des azulejos|Un pastel de nata|Portugal/Lisbonne|Le tram 28 grimpe dans l’Alfama.
vo|Un tatami|Un cerisier en fleur|Un sumo|Des sushis|Japon/le Japon|Le cerisier en fleur se dit sakura.
vo|Des geysers|Un volcan au nom imprononçable|Björk|Reykjavik|Islande|Eyjafjallajökull a cloué les avions au sol en 2010.
vo|Un kilt|Un chardon|Un monstre dans un lac|Une cornemuse|Écosse/Ecosse|Le chardon est son emblème.
vo|Le mont Royal|Un caribou|Le sirop d’érable|Une poutine|Canada/Québec|La poutine vient du Québec rural.
vo|Un souk|Un riad|Un tajine|Marrakech|Maroc|Un riad est organisé autour d’un patio.
vo|Un gondolier|Un masque|Un carnaval|La place Saint-Marc|Venise|Elle est bâtie sur plus de cent îlots.
vo|Un passeport|Un tapis roulant|Une tour de contrôle|Un avion|Aéroport/avion/voyage|Et un sandwich trop cher.
ge|Un lac salé|Un kibboutz|Un point très bas|On y flotte sans effort|Mer Morte|Elle est à plus de 430 mètres sous le niveau de la mer.
ge|Un delta|Un crocodile|Assouan|Les pharaons|Nil/le Nil/Égypte|Il se jette dans la Méditerranée.
ar|Un sommet pointu|Un pharaon|Un musée parisien|Khéops|Pyramide/les pyramides|Celle du Louvre est en verre.
ar|Un arc|Une clé|Une rose|Une gargouille|Cathédrale/église/gothique|Clé de voûte et rosace, bien sûr.
ar|Il est suspendu|Il peut être levant|Il enjambe|Avignon|Pont/un pont|Celui d’Avignon s’arrête au milieu.
ar|Elle peut être en colimaçon|Elle a un nez|Une rampe|On la monte|Escalier/marche/un escalier|Le nez est le bord de la marche.
ar|Une guitare|Un lézard en mosaïque|Un chantier sans fin|Barcelone|Gaudí/Gaudi/Barcelone/Sagrada Familia|Le lézard est au parc Güell.
ga|Une abbaye|Un bouchon|Des bulles|Une pinte|Bière/la bière|Les moines en brassent depuis des siècles.
ga|Une souris|Des trous|Une cave|Un plateau à la fin du repas|Fromage/le fromage|Les trous, c’est l’emmental.
ga|Les Aztèques|Une fève|Une tablette|Pâques|Chocolat/cacao/le chocolat|Les fèves servaient même de monnaie.
ga|Éthiopie|Un filtre|Un grain|Un expresso|Café/le café|La plante serait née en Éthiopie.
ga|Une bolée|Un pressoir|La Normandie et la Bretagne|Des pommes|Cidre/le cidre|On le boit avec les crêpes.
ga|Une bilig|De la farine|Une poêle|La Chandeleur|Crêpe/les crêpes/galette|La bilig est la plaque ronde bretonne.
ga|Un marais|Un paludier|Une mer|Une poivrière|Sel/le sel|À Guérande, on parle de paludiers.
mu|Un manche|Une rosace|Un médiator|Six cordes|Guitare/une guitare|La rosace est l’ouverture ronde.
mu|Une queue|Un marteau|Une pédale|Des touches noires|Piano/un piano|Les marteaux frappent les cordes.
mu|Une boule à facettes|Des pattes d’éléphant|Le Studio 54|Gloria Gaynor|Disco/le disco|Le Studio 54 a ouvert en 1977.
mu|La Suède|Une reine|Waterloo|Mamma Mia|ABBA/abba|La reine, c’est Dancing Queen.
ci|Une cicatrice|Un quai introuvable|Une chouette|Une baguette magique|Harry Potter|Le quai 9 ¾ se visite à King’s Cross.
ci|Un iceberg|Un diamant bleu|Un orchestre|Jack et Rose|Titanic/le titanic|Il y avait de la place sur la planche.
ci|Un fouet|Un chapeau|La peur des serpents|Une arche perdue|Indiana Jones/indiana|Son vrai prénom est Henry.
ci|Un tapis rouge|Une palme|La Croisette|Un jury de cinéma|Cannes/festival de cannes|Le premier festival a eu lieu en 1946.
ci|Un vaisseau|Une princesse|Un père embarrassant|Un sabre laser|Star Wars/starwars/la guerre des etoiles|Je suis ton père.
ci|Une plage|Un vélo rouge|Un totem|Denis Brogniart|Koh-Lanta/koh lanta/kohlanta|Et sa sentence est irrévocable.
ci|Un nain de jardin|Une crème brûlée|Montmartre|Audrey Tautou|Amélie Poulain/amelie/le fabuleux destin d'amelie poulain|Le nain fait le tour du monde.
no|Un traîneau|Une cheminée|Une longue liste|Une barbe blanche|Père Noël/pere noel/le père noël|Il a officiellement un code postal au Canada : H0H 0H0.
no|Une forêt|Une étoile|Des épines|Des guirlandes|Sapin/sapin de Noël/un sapin|Le nordmann perd moins ses aiguilles.
no|Une couronne|Une fève|De la frangipane|Le mois de janvier|Galette des rois/galette/épiphanie|En Provence, c’est plutôt une brioche.
no|Une bougie|24|Des petites portes|Du chocolat chaque matin|Calendrier de l’avent/calendrier/avent|Le premier imprimé date du début du 20e siècle.
na|Un compte à rebours|Des paillettes|Des bisous|Minuit|Nouvel An/réveillon/saint-sylvestre/le nouvel an|Vous y êtes presque.
na|De la poudre|Une mèche|Le 14 juillet|Un bouquet final|Feu d’artifice/feux d'artifice/feu d'artifice|La poudre vient de Chine.
na|Une salle de sport|Une liste|Le 1er janvier|Abandonnée en février|Résolutions/bonnes résolutions/résolution/resolutions|Toute ressemblance est fortuite.
cg|Une cour|Un tableau|Une cloche|Des cartables|École/l'école/ecole|La cour est surtout celle de récréation.
cg|Un fou|Une tour|Un cavalier|Un roi en danger|Échecs/les échecs/echecs|Échec et mat vient du persan.
cg|Un anneau|Une torche|Un podium|Paris 2024|Jeux olympiques/JO/les jeux olympiques|Les cinq anneaux représentent les continents.
cg|Une reine|Une ruche|Un dard|Du miel|Abeille/les abeilles/abeilles|Seules les femelles piquent.
br|Une lanterne|Des marins|Un gardien|Il balaie la nuit|Phare/un phare/les phares|Le Finistère en est couvert.
br|Une coiffe très haute|Plozévet|Pont-l’Abbé|Une célèbre crêpière en dessin|Pays bigouden/bigouden/bigoudène|La coiffe dépasse trente centimètres.
br|Une potion|Un sanglier|Un barde bâillonné|Un village irréductible|Astérix/asterix/Astérix et Obélix|Le village est en Armorique.
br|Des remparts|Surcouf|Des corsaires|Intra-muros|Saint-Malo/st malo|Reconstruite après 1944.
bz|Un tonnerre|Un arsenal|Une rade|Le bout du Finistère|Brest|Tonnerre de Brest, dirait un certain capitaine.
in|Une crinière|Un sabot|Une étable|Un jockey|Cheval/un cheval/le cheval|Le fer à cheval porte bonheur.
in|Neuf vies|Une litière|Des moustaches|Un ronronnement|Chat/un chat/le chat|En anglais, il a neuf vies, pas sept.
in|Une toile|Huit pattes|Un super-héros|Une phobie très répandue|Araignée/une araignée/les araignées|Tous les yeux ouverts, elle en a huit.
pe|Une chapelle|David|Un plafond|La Renaissance italienne|Michel-Ange/michel ange/michelange|Il a peint le plafond de la Sixtine en quatre ans environ.
pe|Des nymphéas|Giverny|Une cathédrale à toute heure|L’impressionnisme|Monet/Claude Monet|Il a peint la cathédrale de Rouen une trentaine de fois.
pe|Une île|Un bicorne|Joséphine|Waterloo|Napoléon/napoleon/Bonaparte/Napoléon Bonaparte|Né à Ajaccio, mort à Sainte-Hélène.
hu|Une réunion|Un écran|Un tableur|Lundi matin|Travail/le travail/bureau/le bureau|On n’en parle pas ce soir.
hu|Un mètre jaune|Une notice sans mots|Une clé en L|Une vis en trop|Ikea/meuble/meuble ikea|Le couple survit, en général.
hu|Une télécommande|Un plaid|Un épisode de plus|Le dimanche|Canapé/le canapé/série/netflix|Encore un, et après au lit.
tr|Un bonbon|Une citrouille|Un fantôme|Le 31 octobre|Halloween|La fête vient du Samhain celtique.
na|Un moine|Une flûte|Des bulles|Un bouchon|Champagne/le champagne|La flûte est aussi un verre.
na|Janus|31 jours|Une galette|Les soldes|Janvier/le mois de janvier|Janus regarde dans les deux sens.
na|Dix|Neuf|Huit|Sept|Compte à rebours/décompte/compte a rebours/le compte à rebours|Trois, deux, un…
na|Une grappe|Du vin|L’Espagne à minuit|Douze grains|Raisin/les raisins/raisins|Un par coup de cloche.
na|Une aiguille|Une chaîne|Elle est de poche ou murale|Elle affiche minuit|Horloge/montre/une montre/une horloge/pendule|Ce soir, tout le monde la regarde.
na|Il est petit et rond|Il est en papier|On en retrouve en mars|On le lance à minuit|Confetti/confettis/les confettis|Le mot vient de l’italien.
na|Une carte|Un message groupé|Santé|Jusqu’au 31 janvier|Vœux/bonne année/voeux/les voeux|Bonne année, bonne santé.
na|Une boule géante|Des taxis jaunes|Une comédie musicale|Times Square|New York|La boule descend à minuit pile.
na|Du bruit le matin|Des volets fermés|Un verre d’eau|Un réveillon trop réussi|Gueule de bois/mal de tête/le mal de tête|Pense à boire de l’eau.
na|Une playlist|Des chaussures abandonnées|Un parquet|Une boule à facettes|Danse/danser/piste de danse/la danse/fête|Qui commence ?
na|Des lentilles|Un trèfle|Un fer à cheval|Un gui suspendu|Porte-bonheur/chance/la chance/porte bonheur|Il paraît que ça marche.
no|Une auge|Un âne|Une étoile|Trois Rois mages|Crèche/la crèche/nativité/creche|Le mot désignait la mangeoire.
no|Du bois|Un biscuit roulé|De la crème au beurre|Le dessert du 25|Bûche/la bûche/buche de noel/bûche de Noël|On brûlait autrefois une vraie bûche.
no|Des bois|Un nez rouge|La Laponie|Un traîneau|Renne/les rennes/un renne|Les mâles perdent leurs bois en hiver.
no|Un ruban|Du papier|Une étiquette|On le déballe|Cadeau/un cadeau/les cadeaux/cadeaux|Et on dit merci, même pour les chaussettes.
no|Une carotte|Trois boules|Un chapeau|Il fond|Bonhomme de neige/bonhomme/un bonhomme de neige|Rare en Bretagne.
no|De la cannelle|De l’orange|Un chalet en bois|On le boit brûlant|Vin chaud/le vin chaud|Les Romains en buvaient déjà.
no|Une perle, parfois|Une bourriche|Un couteau à lame courte|Cancale|Huître/huîtres/les huîtres/huitre/huitres|Ouvrez-les avec prudence.
no|Un village au pôle Nord|Un bonnet pointu|Des jouets|Ils aident en secret|Lutin/lutins/elfe/les lutins/les elfes|Le syndicat des lutins n’a pas commenté.
no|Un grincheux|Du vert|Qui-ville|Il vole Noël|Grinch/le grinch|Le livre date de 1957.
no|Un papier brillant|Un pétard|Une citation|Un chocolat|Papillote/papillotes/les papillotes/une papillote|Une invention lyonnaise.
`).forEach(([t,a,b,c,d,r,e])=>BANK[8].push({t:T[t],q:'Qu’est-ce qui relie ces indices ?',c:[a,b,c,d],a:r.split('/'),e}));
// La bombe : thème|catégorie|réponses des joueurs simulés
L(`
ge|Pays d’Afrique|Sénégal,Kenya,Mali,Égypte,Ghana,Togo,Tunisie,Bénin,Gabon,Tchad
ge|Pays d’Asie|Vietnam,Inde,Népal,Laos,Chine,Japon,Thaïlande,Mongolie,Indonésie
ge|Fleuves et rivières|Loire,Nil,Danube,Vilaine,Tamise,Rhin,Amazone,Garonne,Odet
ge|Îles|Corse,Bali,Groix,Cuba,Malte,Sicile,Ouessant,Madère,Tahiti
ge|Pays commençant par B|Belgique,Brésil,Bolivie,Bulgarie,Bénin,Bhoutan,Botswana,Bahreïn
ge|Pays commençant par C|Canada,Chili,Cuba,Chine,Colombie,Croatie,Chypre,Cameroun,Costa Rica
ge|Départements français|Finistère,Gers,Landes,Var,Orne,Morbihan,Creuse,Ain,Savoie
ge|Montagnes et sommets|Mont Blanc,Everest,Ventoux,Fuji,Etna,Cervin,Vésuve,Canigou
vo|Villes d’Italie|Rome,Milan,Naples,Turin,Pise,Venise,Sienne,Bari,Palerme
vo|Villes des États-Unis|Boston,Miami,Chicago,Dallas,Seattle,Austin,Denver,Detroit
vo|Choses qu’on met dans une valise|Maillot,Chaussettes,Chargeur,Livre,Crème solaire,Pyjama,Passeport
vo|Moyens de transport|Train,Vélo,Tram,Ferry,Trottinette,Avion,Métro,Van,Téléphérique
vo|Choses qu’on trouve à la plage|Sable,Parasol,Coquillage,Serviette,Mouette,Glacière,Algues
vo|Villes portuaires|Marseille,Brest,Anvers,Gênes,Hambourg,Le Havre,Lorient
vo|Monuments célèbres|Colisée,Tour Eiffel,Taj Mahal,Big Ben,Parthénon,Alhambra
ar|Mots de l’architecture|Voûte,Façade,Pilier,Arche,Corniche,Fronton,Verrière,Patio
ar|Matériaux de construction|Béton,Bois,Brique,Verre,Acier,Ardoise,Plâtre,Chaux
ar|Pièces d’une maison|Cuisine,Salon,Grenier,Cave,Chambre,Buanderie,Véranda
ar|Meubles|Table,Chaise,Buffet,Canapé,Commode,Lit,Tabouret,Étagère
ar|Outils de bricolage|Marteau,Scie,Perceuse,Pince,Rabot,Tournevis,Niveau,Ponceuse
ga|Fromages|Comté,Brie,Chèvre,Roquefort,Gouda,Morbier,Reblochon,Feta
ga|Desserts|Tiramisu,Flan,Éclair,Mousse,Crumble,Far,Profiteroles,Clafoutis
ga|Légumes|Carotte,Poireau,Navet,Courgette,Radis,Chou,Panais,Fenouil
ga|Fruits|Pomme,Mangue,Kiwi,Prune,Litchi,Figue,Cassis,Ananas
ga|Cocktails|Mojito,Spritz,Margarita,Negroni,Daïquiri,Bellini,Cosmopolitan
ga|Épices et herbes|Cumin,Basilic,Curry,Thym,Paprika,Cannelle,Menthe,Safran
ga|Plats français|Blanquette,Cassoulet,Ratatouille,Pot-au-feu,Quiche,Potée
ga|Garnitures de pizza|Olives,Jambon,Champignons,Chorizo,Câpres,Ananas,Anchois
ga|Garnitures de crêpe ou galette|Beurre-sucre,Œuf,Saucisse,Miel,Champignons,Caramel
ga|Aliments jaunes|Banane,Citron,Maïs,Moutarde,Ananas,Beurre,Polenta
ga|Poissons et fruits de mer|Sardine,Bar,Huître,Crevette,Lieu,Moule,Thon,Sole
ga|Choses qu’on mange avec les doigts|Frites,Huîtres,Cerises,Chips,Sushi,Pop-corn,Tapas
no|Décorations de Noël|Boule,Guirlande,Étoile,Couronne,Crèche,Bougie,Ange
no|Films de Noël|Love Actually,Le Grinch,Klaus,Gremlins,Elf,Le Pôle Express
no|Chansons de Noël|Petit papa Noël,Jingle Bells,Mon beau sapin,Last Christmas,Vive le vent
no|Mauvais cadeaux de Noël|Chaussettes,Balance,Bougie,Cravate,Agenda,Vide-poche
na|Bonnes résolutions|Sport,Dormir,Lire,Moins d’écran,Voyager,Économiser
na|Choses qu’on voit à un réveillon|Paillettes,Confettis,Champagne,Bisous,Cotillons,Serpentins
na|Souhaits de bonne année|Santé,Amour,Argent,Bonheur,Réussite,Voyages
cg|Animaux de la ferme|Vache,Poule,Chèvre,Canard,Âne,Oie,Dindon,Mouton
cg|Animaux de la savane|Lion,Zèbre,Girafe,Hyène,Gnou,Rhinocéros,Phacochère
cg|Animaux marins|Dauphin,Poulpe,Phoque,Requin,Méduse,Orque,Raie
cg|Races de chien|Labrador,Teckel,Beagle,Husky,Caniche,Boxer,Colley
cg|Oiseaux|Merle,Mouette,Aigle,Pie,Hibou,Moineau,Cigogne,Macareux
cg|Métiers|Menuisier,Boulanger,Avocat,Facteur,Pilote,Fleuriste,Ergothérapeute
cg|Sports olympiques|Judo,Natation,Escrime,Voile,Aviron,Surf,Boxe,Tir à l’arc
cg|Parties du corps|Coude,Genou,Cheville,Nuque,Orteil,Pouce,Épaule
cg|Couleurs plus précises que rouge ou bleu|Turquoise,Ocre,Bordeaux,Fuchsia,Lilas,Kaki,Corail
cg|Langues étrangères|Espagnol,Suédois,Turc,Russe,Arabe,Grec,Finnois
cg|Prénoms masculins|Paul,Lucas,Hugo,Antoine,Marc,Émile,Gabin,Yann
cg|Marques de vêtements|Zara,Levi’s,Nike,Lacoste,Uniqlo,Petit Bateau
cg|Jeux de société|Uno,Cluedo,Risk,Dixit,Scrabble,Monopoly,Catan,Mikado
cg|Objets d’une trousse|Stylo,Gomme,Règle,Compas,Colle,Ciseaux,Taille-crayon
cg|Rois et reines|Louis XIV,Cléopâtre,Élisabeth II,François Ier,Aliénor,Victoria
cg|Fleurs|Rose,Tulipe,Pivoine,Dahlia,Iris,Lilas,Hortensia,Coquelicot
mu|Instruments de musique|Harpe,Violon,Tuba,Batterie,Flûte,Banjo,Biniou,Piano
mu|Chanteuses françaises|Piaf,Barbara,Clara Luciani,Zaz,Juliette Armanet,Dalida
mu|Groupes de rock|Queen,U2,AC/DC,Nirvana,The Doors,Téléphone,Indochine
mu|Chansons de Johnny Hallyday|Allumer le feu,Que je t’aime,Gabrielle,Marie,Laura
mu|Chansons avec un prénom|Michèle,Gabrielle,Aline,Roxanne,Billie Jean,Félicie
mu|Styles de musique|Jazz,Rap,Disco,Techno,Reggae,Blues,Zouk,Rock
ci|Films avec Louis de Funès|Rabbi Jacob,Le Corniaud,Oscar,Hibernatus,Fantômas
ci|Séries télé|Lost,Friends,Lupin,Dix pour cent,Dexter,Kaamelott
ci|Personnages Disney|Simba,Ariel,Mulan,Dumbo,Belle,Baloo,Stitch
ci|Super-héros|Batman,Thor,Hulk,Wonder Woman,Spider-Man,Flash
ci|Actrices|Marion Cotillard,Julia Roberts,Emma Stone,Isabelle Huppert
ci|Personnages de Harry Potter|Ron,Dobby,Rogue,Hagrid,Luna,Neville,Dumbledore
ci|Méchants de films|Voldemort,Joker,Scar,Dark Vador,Ursula,Hannibal Lecter
br|Villes bretonnes|Vannes,Dinan,Morlaix,Fougères,Auray,Redon,Roscoff
br|Îles bretonnes|Groix,Sein,Bréhat,Ouessant,Houat,Hoëdic,Batz
br|Spécialités bretonnes|Kouign-amann,Far,Chouchen,Kig ha farz,Palet,Andouille
br|Mots ou prénoms bretons|Kenavo,Yann,Trugarez,Gwenn,Demat,Nolwenn
br|Choses qu’on voit sur le GR34|Phare,Ajoncs,Mouette,Falaise,Crique,Randonneur
bz|Lieux de Rennes|Les Lices,Thabor,République,Sainte-Anne,Le parlement
bz|Lieux de Brest|Rue de Siam,Capucins,Océanopolis,Recouvrance,Tour Tanguy
pe|Peintres|Monet,Picasso,Dalí,Matisse,Vermeer,Klimt,Kahlo
pe|Écrivains et écrivaines|Hugo,Zola,Colette,Proust,Duras,Camus,Nothomb
pe|Sportifs et sportives|Zidane,Parker,Manaudou,Riner,Mbappé,Mauresmo
pe|Humoristes|Foresti,Gad Elmaleh,Coluche,Desproges,Devos,Gardin
hu|Excuses pour arriver en retard|Bouchons,Réveil,Clés perdues,Train,Chat malade
hu|Choses qu’on perd tout le temps|Clés,Chaussettes,Patience,Parapluie,Lunettes
hu|Choses à ne pas dire à un premier rendez-vous|Mon ex,Maman m’attend,Tu ronfles ?,On se marie ?
hu|Choses qui font du bruit la nuit|Moustique,Frigo,Voisin,Parquet,Chat,Volet
hu|Choses qu’on trouve au fond d’un sac|Tickets,Miettes,Chewing-gum,Stylo sec,Mouchoir
hu|Surnoms amoureux|Mon cœur,Doudou,Bébé,Mon chat,Trésor,Loulou
hu|Choses qui collent|Miel,Scotch,Chewing-gum,Confiture,Ventouse
hu|Choses qu’on fait en cachette|Manger du chocolat,Chanter,Lire les messages,Danser
in|Choses rondes|Ballon,Lune,Pizza,Roue,Bouton,Œil,Assiette
in|Choses qui volent|Avion,Cerf-volant,Abeille,Drone,Fusée,Frisbee
in|Choses froides|Glaçon,Neige,Sorbet,Banquise,Mer en Bretagne
in|Choses plus petites qu’un pouce|Fourmi,Bague,Perle,Punaise,Lentille,Confetti
tr|Fêtes de l’année|Halloween,Pâques,Chandeleur,14 Juillet,Épiphanie,Carnaval
tr|Danses du monde|Tango,Valse,Flamenco,Salsa,An dro,Haka,Samba
na|Choses qui font pop, bang ou boum|Bouchon,Pétard,Ballon,Pop-corn,Feu d’artifice,Cracker
na|Choses à faire avant minuit|Trinquer,Se recoiffer,Trouver son verre,Allumer la télé,Appeler sa mère
na|Villes où l’on aimerait passer le Nouvel An|New York,Sydney,Rio,Tokyo,Édimbourg,Reykjavik
na|Chansons qui font danser au réveillon|Dancing Queen,Alexandrie Alexandra,Freed from Desire,YMCA,Les Démons de minuit
na|Choses qu’on boit ce soir|Champagne,Jus de pomme,Cidre,Ti-punch,Eau pétillante,Kir
na|Choses qu’on retrouve le lendemain|Confettis,Verres vides,Un manteau oublié,Des miettes,Une chaussette
na|Prénoms de quelqu’un qui fait la fête|Sylvestre,Jo,Dédé,Nina,Paulo,Coco
na|Choses à accomplir dans l’année|Un voyage,Repeindre,Apprendre à nager,Ranger la cave,Adopter un chat
na|Amuse-bouches|Verrine,Gougère,Blini,Toast,Feuilleté,Olive,Mini-quiche
na|Choses qui brillent|Paillettes,Étoile,Boule à facettes,Bague,Bougie,Lune
na|Excuses pour ne pas danser|Mal au genou,Je digère,Pas ma chanson,Je garde les verres
na|Mots qu’on dit à minuit|Bonne année,Santé,Bisous,Youpi,Déjà,Enfin
no|Choses qu’on trouve sous le sapin|Cadeaux,Épines,Crèche,Chaussons,Le chat,Ruban
no|Personnages de Noël|Lutin,Rodolphe,Père Noël,Grinch,Rois mages,Scrooge
no|Mots qui riment avec Noël|Ciel,Miel,Gabriel,Sel,Ficelle,Caramel
no|Desserts de fête|Bûche,Panettone,Stollen,Pain d’épices,Macarons
no|Cadeaux qu’on aimerait recevoir|Voyage,Vélo,Parfum,Livre,Concert,Montre
no|Choses qu’on achète au marché de Noël|Vin chaud,Bougie,Bonnet,Santons,Savon,Churros
no|Choses de l’hiver|Neige,Bonnet,Soupe,Moufles,Verglas,Luge,Écharpe
no|Choses qu’on dit en ouvrant un cadeau raté|Fallait pas !,C’est original,Il y a le ticket ?,J’en rêvais
`).forEach(([t,q,r])=>BANK[9].push({t:T[t],q,r:r.split(',')}));
}
