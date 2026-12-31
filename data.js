// Banque de contenu de la maquette. s = source vérifiée ; sans s, la correction affiche « Source à compléter ».
const THEMES=['Voyages et destinations','Géographie','Noël','Nouvel An','Traditions du monde','Culture générale','Musique','Cinéma et séries','Gastronomie','Questions insolites','Architecture et monuments','Bretagne','Brest et Rennes','Personnalités','Humour'];
const [VO,GE,NO,NA,TR,CG,MU,CI,GA,IN,AR,BR,BZ,PE,HU]=THEMES;
const BANK=[
[ // 0 Le plus rapide (a = index de la bonne réponse)
{t:NO,q:'Dans quel pays manger du KFC à Noël est-il devenu une tradition populaire ?',o:['Japon','Australie','Corée du Sud','États-Unis'],a:0,e:'Tout part d’une campagne publicitaire lancée en 1974.',s:'Smithsonian Magazine'},
{t:NA,q:'En Espagne, que mange-t-on aux douze coups de minuit le 31 décembre ?',o:['Douze grains de raisin','Douze olives','Douze amandes','Douze churros'],a:0,e:'Un grain par coup de cloche, pour porter chance toute l’année.',s:'Swissinfo, Liligo'},
{t:NA,q:'Que jettent les Danois devant la porte de leurs amis au Nouvel An ?',o:['De la vaisselle','Du sel','Des chaussures','Des boules de neige'],a:0,e:'Plus le tas d’assiettes cassées est haut, plus on est aimé.',s:'Swissinfo'},
{t:BR,q:'Quel phare breton est le plus haut d’Europe ?',o:['L’île Vierge','Eckmühl','La Jument','Le Créac’h'],a:0,e:'Il mesure 82,5 mètres, tout en pierre de taille, au large de Plouguerneau.',s:'Ministère de la Mer'},
{t:BZ,q:'Quel cours d’eau le téléphérique de Brest survole-t-il ?',o:['La Penfeld','L’Elorn','La Vilaine','L’Aulne'],a:0,e:'Mis en service en novembre 2016, il relie le centre-ville aux Capucins.',s:'Commission européenne'},
{t:AR,q:'Qui a dessiné le musée Guggenheim de Bilbao ?',o:['Frank Gehry','Zaha Hadid','Renzo Piano','Jean Nouvel'],a:0,e:'Le musée a ouvert en 1997.'},
{t:MU,q:'Combien de touches compte un piano standard ?',o:['88','76','92','100'],a:0,e:'52 blanches et 36 noires.'},
{t:CI,q:'Quel pays a servi de décor à la trilogie du Seigneur des anneaux ?',o:['Nouvelle-Zélande','Irlande','Islande','Canada'],a:0,e:'Le réalisateur Peter Jackson est lui-même néo-zélandais.'},
{t:GA,q:'De quelle ville bretonne le kouign-amann est-il originaire ?',o:['Douarnenez','Quimper','Saint-Malo','Vannes'],a:0,e:'Il y serait né vers 1860.'}
],
[ // 1 Au plus proche (a = valeur, u = unité, d = dispersion des joueurs simulés)
{t:AR,q:'Combien de mètres mesure la tour Eiffel, antennes comprises ?',u:'mètres',a:330,d:35,e:'Elle a gagné 6 mètres en mars 2022 grâce à une nouvelle antenne.',s:'Ville de Paris'},
{t:VO,q:'Combien de kilomètres séparent Rennes de Tokyo, à vol d’oiseau ?',u:'kilomètres',a:9940,d:1800,e:'Distance de centre à centre, arrondie à la dizaine.',s:'Calcul sur coordonnées GPS'},
{t:BZ,q:'Combien d’habitants compte la ville de Rennes ?',u:'habitants',a:230890,d:35000,e:'Population municipale en vigueur en 2026, sans la métropole.',s:'Banatic, ministère de l’Intérieur'},
{t:AR,q:'Combien de marches faut-il gravir pour aller du parvis au sommet de la tour Eiffel ?',u:'marches',a:1665,d:450,e:'En passant par l’escalier du pilier Est.',s:'Dossier de presse de la tour Eiffel'},
{t:GE,q:'Quelle est la longueur totale du pont de Normandie ?',u:'mètres',a:2141,d:600,e:'Dont 856 mètres de portée entre ses deux pylônes.',s:'Structurae'},
{t:VO,q:'Combien de mètres mesure la tour Burj Khalifa, à Dubaï ?',u:'mètres',a:828,d:110,e:'Soit deux tours Eiffel et demie.'}
],
[ // 2 Le bluffeur (a = vraie réponse, f = fausses réponses simulées)
{t:NO,q:'En Suède, que regardent des millions de gens à la télévision le 24 décembre à 15 h ?',a:'Des dessins animés de Donald Duck',f:['Un train qui traverse la Laponie','Le discours du roi en pyjama','La finale du championnat de curling','Un feu de cheminée commenté en direct'],e:'Le programme s’appelle Kalle Anka, le nom suédois de Donald.',s:'The Local Suède'},
{t:NO,q:'À Caracas, comment se rend-on traditionnellement à la messe de l’aube avant Noël ?',a:'En patins à roulettes',f:['À reculons','Avec une casserole sur la tête','En pyjama rouge','À dos d’âne'],e:'Des rues sont même fermées aux voitures pour laisser passer les patineurs.',s:'Atlas Obscura'},
{t:IN,q:'Quel est l’animal national de l’Écosse ?',a:'La licorne',f:['Le mouton à tête noire','Le monstre du Loch Ness','Le macareux','Le blaireau'],e:'Elle figure sur les armoiries écossaises depuis des siècles.',s:'National Trust for Scotland'},
{t:NA,q:'En Italie, que porte-t-on le soir du réveillon pour attirer la chance ?',a:'Des sous-vêtements rouges',f:['Une gousse d’ail dans la poche','Deux chaussettes différentes','Une cravate à l’envers','Des lentilles dans les chaussures'],e:'Ils sont censés apporter chance et bonheur.',s:'Liligo'}
],
[ // 3 Zoom mystère (z = centre du zoom en %, a = réponses acceptées)
{t:IN,q:'Quel animal se cache ici ?',i:'chat.jpg',s:'domaine public',z:[38,38],a:['Chat','chatte','matou','félin','minou'],e:'Un chat tigré, photographié en gros plan.'},
{t:GA,q:'De quoi s’agit-il ?',i:'cafe.jpg',s:'domaine public',z:[52,33],a:['Café','expresso','espresso','tasse de café','tasse','cappuccino'],e:'Un expresso dans sa tasse, avec sa petite cuillère.'},
{t:AR,q:'Quel type de monument est-ce ?',i:'pagode.jpg',s:'dany13, licence CC BY',z:[33,33],a:['Pagode','temple','temple chinois','tour chinoise','palais d’été'],e:'Une tour du palais d’Été, à Pékin.'},
{t:IN,q:'Quel animal se cache ici ?',i:'raton.jpg',s:'domaine public',z:[66,45],a:['Raton laveur','raton','ratonlaveur'],e:'Son masque noir le trahit toujours.'},
{t:IN,q:'Quelle famille de fleurs est-ce ?',i:'dahlia.jpg',s:'vultilion, licence CC BY',z:[47,48],a:['Dahlia','dalia'],e:'Un dahlia pompon, aux pétales presque géométriques.'},
{t:CG,q:'Qu’est-ce qui se dresse ici ?',i:'fusee.jpg',s:'SpaceX, domaine public',z:[51,42],a:['Fusée','lanceur','fusée spatiale','navette','falcon'],e:'Une fusée sur son pas de tir, à la tombée de la nuit.'}
],
[], // 4 jeu retiré
[ // 5 Dans le bon ordre (l = [élément, valeur] dans le bon ordre)
{t:BR,q:'De la ville la plus proche à la plus éloignée de Rennes',h:['Près','Loin'],l:[['Nantes','100 km'],['Brest','210 km'],['Paris','308 km'],['Lyon','559 km'],['Marseille','765 km']],e:'Distances à vol d’oiseau.',s:'Calcul sur coordonnées GPS'},
{t:AR,q:'Du monument le plus ancien au plus récent',h:['Ancien','Récent'],l:[['Pyramide de Khéops','vers -2560'],['Parthénon','-438'],['Colisée','80'],['Notre-Dame de Paris','1163'],['Tour Eiffel','1889']],e:'Dates d’achèvement, sauf Notre-Dame : début du chantier.'},
{t:CI,q:'Du film le plus ancien au plus récent',h:['Ancien','Récent'],l:[['E.T.','1982'],['Titanic','1997'],['Amélie Poulain','2001'],['Intouchables','2011'],['La La Land','2016']],e:'Années de première sortie.'},
{t:GE,q:'Du plus grand au plus petit pays',h:['Grand','Petit'],l:[['Russie','17,1 M km²'],['Canada','10 M km²'],['Brésil','8,5 M km²'],['Australie','7,7 M km²'],['Argentine','2,8 M km²']],e:'Superficies arrondies.'},
{t:NA,q:'De la première à la dernière ville à passer à la nouvelle année',h:['Première','Dernière'],l:[['Auckland','UTC +13'],['Tokyo','UTC +9'],['Dubaï','UTC +4'],['Paris','UTC +1'],['New York','UTC -5']],e:'Heures locales au 31 décembre.'}
],
[ // 6 La majorité
{t:VO,q:'Si vous pouviez tous partir demain, quelle destination choisiriez-vous ?',o:['New York','Tokyo','Islande','Maldives']},
{t:NA,q:'La meilleure façon de passer minuit ?',o:['Sur la piste de danse','À table','Dehors, sous les feux d’artifice','Déjà au lit']},
{t:GA,q:'Un seul plat pour toute la vie ?',o:['Raclette','Pizza','Galette-saucisse','Sushis']},
{t:HU,q:'Le superpouvoir le plus utile au quotidien ?',o:['Se téléporter','Arrêter le temps','Lire dans les pensées','Être invisible']},
{t:CI,q:'Le film qu’on peut revoir cent fois ?',o:['Un Harry Potter','Astérix et Cléopâtre','Love Actually','Le Père Noël est une ordure']},
{t:MU,q:'La chanson qui fait lever tout le monde ?',o:['Un tube des années 80','Du disco','De la variété française','Un morceau de l’année']}
],
[ // 7 L’intrus
{t:AR,q:'Lequel de ces monuments ne se situe pas dans une capitale ?',o:['La Sagrada Família','La tour Eiffel','Le Colisée','Big Ben'],a:0,e:'Elle est à Barcelone, et la capitale de l’Espagne est Madrid.'},
{t:IN,q:'Trouve l’intrus parmi ces photos',o:['Fusée','Chat','Dahlia','Raton laveur'],im:['fusee.jpg','chat.jpg','dahlia.jpg','raton.jpg'],a:0,e:'C’est la seule qui ne soit pas vivante.'},
{t:BR,q:'Lequel de ces lieux n’est pas en Bretagne ?',o:['Le Mont-Saint-Michel','Saint-Malo','Les alignements de Carnac','La pointe du Raz','Le fort La Latte'],a:0,e:'Il est en Normandie. Désolé.'},
{t:GA,q:'Quel dessert n’est pas breton ?',o:['Le cannelé','Le kouign-amann','Le far','Le gâteau breton'],a:0,e:'Le cannelé vient de Bordeaux.'},
{t:PE,q:'Qui n’est pas architecte ?',o:['Gustav Klimt','Le Corbusier','Zaha Hadid','Renzo Piano'],a:0,e:'Klimt était peintre, figure de la Sécession viennoise.'},
{t:MU,q:'Quel instrument n’est pas de la même famille ?',o:['La clarinette','Le violon','L’alto','Le violoncelle','La contrebasse'],a:0,e:'C’est un instrument à vent, les autres sont à cordes.'},
{t:GE,q:'Laquelle de ces villes n’est pas une capitale ?',o:['Sydney','Ottawa','Wellington','Brasilia'],a:0,e:'La capitale de l’Australie est Canberra.'}
],
[ // 8 Le point commun (c = indices, du plus difficile au plus facile)
{t:VO,q:'Qu’est-ce qui relie ces indices ?',c:['Un cheval de Dalécarlie','Une brioche à la cannelle','Une photo de Stockholm','Une enseigne IKEA'],a:['Suède','la suede','suédois','Sweden'],e:'Le cheval de bois peint de Dalécarlie en est l’un des symboles.'},
{t:CG,q:'Qu’est-ce qui relie ces indices ?',c:['L’île de Murano','La pantoufle de Cendrillon','La pyramide du Louvre','Une fenêtre'],a:['Verre','le verre','vitre'],e:'Murano est l’île des maîtres verriers, à Venise.'},
{t:NA,q:'Qu’est-ce qui relie ces indices ?',c:['La ville d’Épernay','Une veuve nommée Clicquot','Des bulles','Un bouchon qui saute à minuit'],a:['Champagne','le champagne'],e:'La veuve Clicquot a dirigé sa maison de Reims au 19e siècle.'},
{t:CI,q:'Qu’est-ce qui relie ces indices ?',c:['Un film de Méliès','Les marées','Un loup-garou','Neil Armstrong'],a:['Lune','la lune','pleine lune'],e:'Le Voyage dans la Lune de Méliès date de 1902.'},
{t:BZ,q:'Qu’est-ce qui relie ces indices ?',c:['Les portes Mordelaises','Les Trans Musicales','Le parlement de Bretagne','Un club de foot en rouge et noir'],a:['Rennes','ville de rennes'],e:'Les portes Mordelaises étaient l’entrée principale de la ville fortifiée.'}
],
[ // 9 La bombe (q = catégorie, r = réponses que disent les joueurs simulés)
{t:GE,q:'Capitales européennes',r:['Lisbonne','Oslo','Vienne','Madrid','Prague','Athènes','Dublin','Varsovie','Rome','Helsinki','Berne','Tallinn','Budapest','Sofia']},
{t:NO,q:'Aliments que l’on trouve à Noël',r:['Bûche','Huîtres','Foie gras','Marrons','Dinde','Clémentines','Saumon fumé','Papillotes','Pain d’épices','Chapon','Truffes','Coquilles Saint-Jacques']},
{t:CG,q:'Marques de voitures',r:['Renault','Fiat','Toyota','Volvo','Peugeot','Ford','Mini','Skoda','Audi','Dacia','Kia','Citroën','Seat','Jaguar']},
{t:GE,q:'Villes françaises',r:['Nantes','Lille','Quimper','Nice','Metz','Bordeaux','Annecy','Tours','Dijon','Bayonne','Reims','Lorient','Grenoble','Ajaccio']},
{t:CI,q:'Dessins animés',r:['Le Roi lion','Ratatouille','Les Aristochats','Shrek','Mulan','Kirikou','Totoro','Vaiana','Bambi','Là-haut','Dumbo','Nemo']},
{t:GE,q:'Pays commençant par la lettre M',r:['Maroc','Mexique','Mali','Malte','Mongolie','Madagascar','Monaco','Malaisie','Moldavie','Mauritanie','Mozambique']},
{t:CG,q:'Prénoms féminins',r:['Jeanne','Louise','Alice','Nina','Chloé','Inès','Manon','Zoé','Rose','Julie','Emma','Sarah','Anna','Lucie']}
]];
