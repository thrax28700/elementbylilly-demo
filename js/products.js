// Catalogue ELEMENT by Lilly — genere depuis le site actuel (photos et prix reels)
// Champs optionnels :
//   "status": "vendu" ou "reserve"  -> la piece reste visible mais ne peut plus etre achetee
//   "dimensions": "18 x 12 x 9 cm"   -> affiche sur la fiche (sinon : « sur demande »)
//   "price": null                    -> « Prix sur demande » : bouton vers le formulaire de contact
//   "serie": "dessins"                -> illustration rangee dans la partie « Les dessins » de la galerie
//   "custom": "panneau"              -> fiche avec configurateur (planches, textes, couleurs) : voir js/panneaux.js
// Apres modification : node outils/generer-fiches.js
const PRODUCTS = [
  {
    "id": "le-phare-des-marees",
    "category": "decorations-a-poser",
    "name": "Le Phare des marées",
    "price": 90,
    "image": "assets/img/products/le-phare-des-marees-1.jpg",
    "gallery": [
      "assets/img/products/le-phare-des-marees-1.jpg",
      "assets/img/products/le-phare-des-marees-2.jpg",
      "assets/img/products/le-phare-des-marees-3.jpg",
      "assets/img/products/le-phare-des-marees-4.jpg",
      "assets/img/products/le-phare-des-marees-5.jpg",
      "assets/img/products/le-phare-des-marees-6.jpg"
    ],
    "elements": [
      "terre",
      "eau",
      "feu"
    ],
    "description": [
      "Entièrement façonnée à la main à partir d’une souche de chêne, cette sculpture unique invite à l’évasion et à la rêverie. Au sommet d’une falaise sculptée par la nature se dresse un phare aux teintes douces, veillant sur un petit village côtier niché dans les reliefs du bois.",
      "Chaque détail a été minutieusement travaillé : les petites maisons blotties dans la roche, les escaliers qui serpentent le long de la falaise, les chemins de galets et les nuances de bleu et de blanc évoquant l’écume des vagues venant caresser le rivage.",
      "Cette création artisanale est une invitation au voyage, un hommage aux paysages marins et à la beauté des matières naturelles. Elle trouvera sa place dans un intérieur chaleureux, une maison de bord de mer ou chez tous ceux qui aiment les objets décoratifs porteurs d’une âme et d’une histoire.",
      "Parce qu’aucune souche ne ressemble à une autre, cette œuvre est une pièce unique, façonnée avec patience, imagination et passion.",
      "Pièce unique réalisée à la main."
    ]
  },
  {
    "id": "maison-en-bois",
    "category": "decorations-a-poser",
    "name": "Maison en bois",
    "price": 80,
    "image": "assets/img/products/maison-en-bois-1.jpg",
    "gallery": [
      "assets/img/products/maison-en-bois-1.jpg",
      "assets/img/products/maison-en-bois-2.jpg",
      "assets/img/products/maison-en-bois-3.jpg",
      "assets/img/products/maison-en-bois-4.jpg"
    ],
    "elements": [
      "terre"
    ],
    "description": [
      "Décoration en bois recyclé fabriquée à la main : des pièces uniques, écologiques et artisanales pour un intérieur chaleureux, durable et responsable"
    ]
  },
  {
    "id": "navire-en-bois-flotte",
    "category": "decorations-a-poser",
    "name": "Navire en bois flotté",
    "price": 79,
    "image": "assets/img/products/navire-en-bois-flotte-1.jpg",
    "gallery": [
      "assets/img/products/navire-en-bois-flotte-1.jpg",
      "assets/img/products/navire-en-bois-flotte-2.jpg",
      "assets/img/products/navire-en-bois-flotte-3.jpg",
      "assets/img/products/navire-en-bois-flotte-4.jpg",
      "assets/img/products/navire-en-bois-flotte-5.jpg"
    ],
    "dimensions": "Longueur 38cm - Hauteur 33cm",
    "elements": [
      "terre",
      "air"
    ],
    "description": [
      "Apportez une touche d’évasion et de voyage à votre intérieur avec ce superbe bateau décoratif en bois flotté.",
      "Entièrement travaillé à la main, il mêle cordages naturels, voiles cousues et détails marins authentiques pour recréer l’univers de la mer.",
      "Caractéristiques :",
      "- Matériaux : bois flotté, corde, tissu, liège à imprimé doré",
      "- Détails marins : boussole imprimée sur la voile, filet décoratif, petits accessoires nautiques",
      "- Style : artisanal, bord de mer, ambiance marine",
      "- Pièce unique / fait main",
      "Idéal pour :",
      "- Une décoration bord de mer dans le salon, la chambre ou la salle de bain",
      "- Offrir un cadeau original aux amoureux de la mer et des voyages",
      "- Apporter une ambiance authentique et chaleureuse à votre intérieur"
    ]
  },
  {
    "id": "phare-cotier-en-bois-flotte",
    "category": "decorations-a-poser",
    "name": "Phare côtier en bois flotté",
    "price": 60,
    "image": "assets/img/products/phare-cotier-en-bois-flotte-1.jpg",
    "gallery": [
      "assets/img/products/phare-cotier-en-bois-flotte-1.jpg",
      "assets/img/products/phare-cotier-en-bois-flotte-2.jpg",
      "assets/img/products/phare-cotier-en-bois-flotte-3.jpg",
      "assets/img/products/phare-cotier-en-bois-flotte-4.jpg"
    ],
    "dimensions": "Longueur 25cm - Hauteur 19cm",
    "elements": [
      "terre",
      "eau",
      "feu"
    ],
    "description": [
      "Cette pièce artisanale met en scène un magnifique phare accompagné de son église, tous deux réalisés à la main à partir de bois flotté et de matériaux naturels.",
      "Le phare, orné de ses bandes peintes et de ses petites fenêtres, veille sur le rivage tandis que l’église miniature apporte une touche de sérénité et d’authenticité à l’ensemble.",
      "Les détails soignés – escalier, banc miniature, textures naturelles du bois – donnent vie à une création poétique qui rappelle les paysages côtiers et les villages marins.",
      "Idéal pour une décoration bord de mer, bohème ou artisanale, ce duo phare-église est une pièce unique qui apportera caractère et chaleur à votre intérieur.",
      "Caractéristiques :",
      "- Matériaux : bois flotté, corde, peinture acrylique, éléments décoratifs",
      "- Fabrication artisanale, pièce unique",
      "- Décoration parfaite pour un intérieur marin, rustique ou poétique"
    ]
  },
  {
    "id": "port-cotier",
    "category": "decorations-a-poser",
    "name": "Port côtier",
    "price": 100,
    "image": "assets/img/products/port-cotier-1.jpg",
    "gallery": [
      "assets/img/products/port-cotier-1.jpg",
      "assets/img/products/port-cotier-2.jpg",
      "assets/img/products/port-cotier-3.jpg",
      "assets/img/products/port-cotier-4.jpg",
      "assets/img/products/port-cotier-5.jpg"
    ],
    "dimensions": "Longueur 18cm - Hauteur 23cm - Largeur 18cm",
    "elements": [
      "terre",
      "eau",
      "feu"
    ],
    "description": [
      "Ajoutez une touche originale et chaleureuse à votre intérieur avec ce port de pêche.",
      "Entièrement réalisée à la main à partir de bois et de matériaux récupérés, cette pièce unique évoque le charme des villages côtiers.",
      "Le décor inclut un phare, un carrelet, un bateau, une boutique, et différents éléments marins pour une ambiance authentique.",
      "Pièce unique, fait main",
      "Caractéristiques :",
      "- Matériaux : bois brut, métal, corde, peinture",
      "- Ambiance marine, parfaite pour une décoration bord de mer",
      "Idéal pour :",
      "- Idée cadeau originale pour passionnés de maquettes ou amoureux du littoral",
      "- Une décoration bord de mer",
      "- Apporter une ambiance authentique et chaleureuse à votre intérieur"
    ]
  },
  {
    "id": "village-cotier",
    "category": "decorations-a-poser",
    "name": "Village côtier",
    "price": 80,
    "image": "assets/img/products/village-cotier-1.jpg",
    "gallery": [
      "assets/img/products/village-cotier-1.jpg",
      "assets/img/products/village-cotier-2.jpg",
      "assets/img/products/village-cotier-3.jpg",
      "assets/img/products/village-cotier-4.jpg",
      "assets/img/products/village-cotier-5.jpg"
    ],
    "dimensions": "Longueur 27cm - Hauteur 23cm - Largeur 8cm",
    "elements": [
      "terre",
      "eau"
    ],
    "description": [
      "Plongez dans l’univers marin avec ce village côtier miniature aux tons bleu et bois, entièrement façonné et décoré à la main.",
      "La scène met en valeur un phare, une barque et quatre maisons, entourés d’éléments marins soigneusement travaillés : une échelle rustique, un filet de pêche, des pierres naturelles et une barrière en fil de fer réalisée avec des clous.",
      "Les poissons suspendus à une corde, la breloque représentant une bouée et les poissons peints à la main sur la bûche apportent un réalisme et une poésie uniques.",
      "Chaque détail raconte une histoire, rappelant les petits villages de pêcheurs du littoral.",
      "Une création artisanale chaleureuse et authentique, parfaite pour une décoration bord de mer, bohème ou rustique.",
      "Caractéristiques :",
      "- Matériaux : bois, liège, fil de fer, corde, pierres naturelles, peinture acrylique",
      "- Base : gros morceau de bois type bûche avec décor peint à la main",
      "- Pièce artisanale et unique"
    ]
  },
  {
    "id": "village-de-pecheurs-en-bois-flotte",
    "category": "decorations-a-poser",
    "name": "Village de pêcheurs en bois flotté",
    "price": 100,
    "image": "assets/img/products/village-de-pecheurs-en-bois-flotte-1.jpg",
    "gallery": [
      "assets/img/products/village-de-pecheurs-en-bois-flotte-1.jpg",
      "assets/img/products/village-de-pecheurs-en-bois-flotte-2.jpg",
      "assets/img/products/village-de-pecheurs-en-bois-flotte-3.jpg",
      "assets/img/products/village-de-pecheurs-en-bois-flotte-4.jpg",
      "assets/img/products/village-de-pecheurs-en-bois-flotte-5.jpg"
    ],
    "dimensions": "Longueur 27cm - Hauteur 17cm - Largeur 13cm",
    "elements": [
      "terre",
      "air",
      "feu"
    ],
    "description": [
      "Plongez dans l’univers marin avec ce village côtier miniature, entièrement réalisé à la main à partir de matériaux naturels et recyclés.",
      "La scène met en valeur un phare veillant sur deux charmantes maisons, un carrelet typique des bords de mer, ainsi qu’une banderole qui apporte une touche festive.",
      "Le sable, les coquillages, les pierres et la végétation donnent un réalisme saisissant, tandis que la corde et le grand morceau de bois en arrière-plan évoquent les rochers battus par les vagues.",
      "Chaque détail – du petit carrelet suspendu aux tissus en triangle flottant – reflète un savoir-faire artisanal et un amour du littoral.",
      "Caractéristiques :",
      "- Matériaux : bois flotté, sable, coquillages, corde, peinture acrylique",
      "- Pièce artisanale, création unique",
      "- Décoration parfaite pour un intérieur marin ou rustique"
    ]
  },
  {
    "id": "voilier-en-bois-flotte-et-voile-en-toile-de-lin",
    "status": "vendu",
    "category": "decorations-a-poser",
    "name": "Voilier en bois flotté et voile en toile de lin",
    "price": 120,
    "image": "assets/img/products/voilier-en-bois-flotte-et-voile-en-toile-de-lin-1.jpg",
    "gallery": [
      "assets/img/products/voilier-en-bois-flotte-et-voile-en-toile-de-lin-1.jpg",
      "assets/img/products/voilier-en-bois-flotte-et-voile-en-toile-de-lin-2.jpg",
      "assets/img/products/voilier-en-bois-flotte-et-voile-en-toile-de-lin-3.jpg",
      "assets/img/products/voilier-en-bois-flotte-et-voile-en-toile-de-lin-4.jpg"
    ],
    "elements": [
      "terre",
      "air"
    ],
    "description": [
      "Voilier décoratif en bois flotté et toile en lin, entièrement réalisé à la main avec une structure en bois façonnée par la nature.",
      "Pièce unique au style bord de mer, ce bateau associe un assemblage naturel et épuré, filet de pêche et bouées et ancre marine pour un rendu chaleureux et authentique.",
      "Idéal pour une décoration marine dans le salon, une chambre d'enfant ou une salle de bain, il apporte une touche de voyage et d'évasion tout en restant très doux visuellement.",
      "Parfait en centre de table, sur une étagère ou une commode, seul ou accompagné d'autres éléments marins comme des galets ou des coquillages...",
      "Matériaux : bois flotté, lin, corde, liège.",
      "Pièce artisannale légère à manipuler avec soin."
    ]
  },
  {
    "id": "hotel-en-bois",
    "category": "decorations-a-poser",
    "name": "Hôtel en bois",
    "price": 75,
    "image": "assets/img/products/hotel-en-bois-1.jpg",
    "gallery": [
      "assets/img/products/hotel-en-bois-1.jpg",
      "assets/img/products/hotel-en-bois-2.jpg",
      "assets/img/products/hotel-en-bois-3.jpg"
    ],
    "dimensions": "Largeur 14 cm - Hauteur 17cm - Épaisseur 7.5cm",
    "elements": [
      "terre"
    ],
    "description": [
      "Découvrez cette magnifique maquette miniature, réalisée en bois avec un souci du détail remarquable.",
      "Chaque pièce est travaillée à la main avec ses petites fenêtres rondes et carrées qui évoquent le charme rustique des maisons de bord de mer.",
      "Cette pièce décorative unique est idéale pour les collectionneurs ou les passionnés d'artisanat.",
      "Parfaite pour décorer une étagère, un bureau ou comme idée cadeau originale.",
      "Caractéristiques :",
      "- Matériaux : bois, liège, fil métallique, peinture acrylique",
      "- Fabrication artisanale, chaque pièce est unique",
      "- Idéal comme idée cadeau ou élément déco",
      "- Poids léger, facile à déplacer",
      "Offrez-vous ce petit bijou d'artisanat pour une ambiance cosy et authentique."
    ]
  },
  {
    "id": "panneau-personnalise",
    "category": "panneaux",
    "custom": "panneau",
    "name": "Panneau indicateur personnalisé",
    "price": 15,
    "dimensions": "40 cm × 6 cm par planche",
    "image": "assets/img/products/panneau-personnalise-1.jpg",
    "gallery": [
      "assets/img/products/panneau-personnalise-1.jpg",
      "assets/img/products/panneau-personnalise-2.jpg"
    ],
    "elements": [
      "terre",
      "eau"
    ],
    "description": [
      "Des flèches en bois peint, comme un poteau indicateur de bord de mer : vous choisissez les mots, les couleurs et, si vous le souhaitez, un petit dessin. Émilie peint chaque planche à la main, lettres au pochoir comprises.",
      "Pour le jardin, la terrasse, l'entrée ou la maison de vacances : « Océan », « Plage », « Potager », « Ker Breizh », le prénom des enfants ou le nom de la maison… tout est possible.",
      "Composez votre panneau :",
      "- De 1 à 6 planches",
      "- Un texte, une couleur et le sens de la flèche pour chaque planche",
      "Tarifs :",
      "- 15 € la planche, sans vernis et sans logo",
      "- Vernis en option : +2 € par planche",
      "- Logo ou dessin en option : +5 € par planche"
    ]
  },
  {
    "id": "portique-d-eveil",
    "category": "enfant",
    "name": "Portique d'éveil en bois",
    "price": null,
    "image": "assets/img/products/portique-d-eveil-1.jpg",
    "gallery": [
      "assets/img/products/portique-d-eveil-1.jpg",
      "assets/img/products/portique-d-eveil-2.jpg"
    ],
    "dimensions": "H 50 cm × L 60 cm",
    "elements": [
      "terre",
      "air"
    ],
    "description": [
      "Un portique d'éveil pour bébé, en bois naturel aux pieds teintés de rose poudré. Quatre suspensions de perles en bois et de pompons de feutrine et/ou de laine aux tons orange, moutarde et crème accompagnent de petits animaux en bois : oiseau, éléphant, cheval à bascule et ourson.",
      "Une pièce douce et naturelle, pensée pour éveiller la curiosité des tout-petits et décorer joliment leur chambre.",
      "Matériaux :",
      "- Bois, perles en bois, pompons de feutrine et/ou de laine",
      "- Couleurs personnalisables sur demande"
    ]
  },
  {
    "id": "insouciance",
    "category": "illustrations",
    "name": "Insouciance",
    "price": 210,
    "image": "assets/img/products/insouciance-1.jpg",
    "gallery": [
      "assets/img/products/insouciance-1.jpg",
      "assets/img/products/insouciance-2.jpg"
    ],
    "dimensions": "19/29 - format A4",
    "elements": [
      "air",
      "terre",
      "ether"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Œuvre signée ELEMENT by Lilly, ce dessin détaillé représente un lapin expressif entouré de fleurs généreuses, symbole de douceur, d'innocence et de renouveau.",
      "Le travail minutieux de pointillisme apporte relief et finesse, tandis que les touches de couleur pêche pastel réchauffent la composition pour un rendu élégant et apaisant.",
      "Parfait comme cadeau de naissance, pour Pâques ou pour tous les amoureux des animaux et de la nature, cette pièce unique apportera une note chaleureuse à votre intérieur.",
      "Technique : pointillage, marqueur alcool.",
      "Support : feuille blanche Marker Heavy Weight - Bleedproof - 160g/m - Winsor et Newton.",
      "Année de création : 2026."
    ]
  },
  {
    "id": "intuition",
    "category": "illustrations",
    "name": "Intuition",
    "price": 210,
    "image": "assets/img/products/intuition-1.jpg",
    "gallery": [
      "assets/img/products/intuition-1.jpg",
      "assets/img/products/intuition-2.jpg"
    ],
    "dimensions": "19/29 - format A4",
    "elements": [
      "terre",
      "ether"
    ],
    "description": [
      "Œuvre signée ELEMENT by Lilly, cette illustration met en valeur la silhouette noble du renard, symbole d'intuition et de finesse, blotti au milieu de fleurs généreuses.",
      "Le travail minutieux du pointillisme apport profondeur et texture, tandis que les touches de pêche rosé réchauffent la composition et adoucissent le regard du renard.",
      "Idéale pour les amoureux des animaux et des ambiances bohèmes, cette pièce unique apportera du caractère et de la poésie à votre intérieur.",
      "Technique : pointillage, marqueur alcool.",
      "Support : feuille blanche Marker Heavy Weight - Bleedproof - 160g/m - Winsor et Newton.",
      "Année de création : 2026."
    ]
  },
  {
    "id": "resilience",
    "status": "vendu",
    "category": "illustrations",
    "name": "Résilience",
    "price": 210,
    "image": "assets/img/products/resilience-1.jpg",
    "dimensions": "19/29 - format A4",
    "elements": [
      "air",
      "eau",
      "ether"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Œuvre manuscrite par l'artiste ELEMENT by Lilly, ce tableau capture l'essence de la grâce naturelle : la délicatesse d'un moineau entourée de fleurs éclatantes, symbole de paix et de renouveau.",
      "Le style détaillé et aéré invite à la contemplation, parfait pour sublimer un intérieur cosy ou offrir comme cadeau chargé d'émotion.",
      "Technique : pointillage, marqueur alcool et dorure aquarelle.",
      "Support : feuille blanche Marker Heavy Weight - Bleedproof - 160g/m - Winsor et Newton.",
      "Année de création : 2026."
    ]
  },
  {
    "id": "eucalyptus",
    "category": "illustrations",
    "name": "Eucalyptus",
    "price": 210,
    "image": "assets/img/products/eucalyptus-1.jpg",
    "gallery": [
      "assets/img/products/eucalyptus-1.jpg",
      "assets/img/products/eucalyptus-2.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "terre",
      "air"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Des branches d'eucalyptus peintes à l'aquarelle, dans des verts d'eau tout en transparence. Les feuilles rondes se superposent légèrement, avec de fines nervures laissées en blanc.",
      "Présentée sous passe-partout, une touche de nature douce et apaisante pour un salon, une chambre ou une entrée.",
      "Technique : aquarelle."
    ]
  },
  {
    "id": "mandala-ocean-de-perles",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Mandala « Océan de perles »",
    "price": 210,
    "image": "assets/img/products/mandala-ocean-de-perles-1.jpg",
    "gallery": [
      "assets/img/products/mandala-ocean-de-perles-1.jpg",
      "assets/img/products/mandala-ocean-de-perles-2.jpg",
      "assets/img/products/mandala-ocean-de-perles-3.jpg",
      "assets/img/products/mandala-ocean-de-perles-4.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "eau"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Un grand mandala aux bleus profonds, construit autour d'un cœur de galets bleus et d'une étoile à six branches. Des fleurs ocre, des cercles remplis de bulles et des rayons de perles qui s'échappent sur le papier blanc.",
      "Chaque bulle reçoit son petit reflet blanc : le dessin semble mouillé, comme une poignée de perles sorties de l'eau.",
      "Technique : feutres à alcool et encre noire."
    ]
  },
  {
    "id": "mandala-rose-des-vents",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Mandala « Rose des vents »",
    "price": 210,
    "image": "assets/img/products/mandala-rose-des-vents-1.jpg",
    "gallery": [
      "assets/img/products/mandala-rose-des-vents-1.jpg",
      "assets/img/products/mandala-rose-des-vents-2.jpg",
      "assets/img/products/mandala-rose-des-vents-3.jpg",
      "assets/img/products/mandala-rose-des-vents-4.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "eau",
      "air"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Au centre, une rose des vents bleu nuit ; autour, des vagues qui s'enroulent, des bulles et des plumes turquoise, dans un écrin bronze et doré.",
      "Le cadre dessiné reprend les mêmes éventails bleus et dorés : un hommage aux voyages en mer et à l'élément Eau.",
      "Technique : feutres à alcool et encre."
    ]
  },
  {
    "id": "mandala-fleur-de-vie",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Mandala « Fleur de vie »",
    "price": 210,
    "image": "assets/img/products/mandala-fleur-de-vie-1.jpg",
    "gallery": [
      "assets/img/products/mandala-fleur-de-vie-1.jpg",
      "assets/img/products/mandala-fleur-de-vie-2.jpg",
      "assets/img/products/mandala-fleur-de-vie-3.jpg",
      "assets/img/products/mandala-fleur-de-vie-4.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "terre",
      "feu"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Une fleur de vie orange vif sur fond vert olive, entourée de pavés cuivrés, de feuilles rayées et de petites fleurs vert d'eau. Huit branches ornées de perles rayonnent vers l'extérieur.",
      "Un dessin chaleureux et apaisant, aux couleurs de la terre et des feuilles d'automne.",
      "Technique : feutres à alcool et encre noire."
    ]
  },
  {
    "id": "mandala-soleil-turquoise",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Mandala « Soleil turquoise »",
    "price": 210,
    "image": "assets/img/products/mandala-soleil-turquoise-1.jpg",
    "gallery": [
      "assets/img/products/mandala-soleil-turquoise-1.jpg",
      "assets/img/products/mandala-soleil-turquoise-2.jpg",
      "assets/img/products/mandala-soleil-turquoise-3.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "feu",
      "eau"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Un soleil éclatant : cœur rouge et noir, pétales jaune d'or, couronnes de perles turquoise et pointes dorées qui tournent comme une roue.",
      "Damiers, plumes de paon et petites flammes orange : c'est le dessin le plus vibrant de la série, une ode au Feu.",
      "Technique : feutres à alcool et encre noire."
    ]
  },
  {
    "id": "mandala-spirale-de-terre",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Mandala « Spirale de terre »",
    "price": 210,
    "image": "assets/img/products/mandala-spirale-de-terre-1.jpg",
    "gallery": [
      "assets/img/products/mandala-spirale-de-terre-1.jpg",
      "assets/img/products/mandala-spirale-de-terre-2.jpg",
      "assets/img/products/mandala-spirale-de-terre-3.jpg",
      "assets/img/products/mandala-spirale-de-terre-4.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "terre"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Un mandala décalé, en deux moitiés qui se décollent comme les cernes d'un tronc. Galets rose poudré, damiers cuivrés, pois vert olive et grands cercles chocolat s'enroulent vers un centre en spirale.",
      "Un jeu d'illusion tout en tons de terre, de cuivre et de bois.",
      "Technique : feutres à alcool, encre et touches cuivrées."
    ]
  },
  {
    "id": "mandala-noir-et-or",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Mandala « Noir et or »",
    "price": 210,
    "image": "assets/img/products/mandala-noir-et-or-1.jpg",
    "gallery": [
      "assets/img/products/mandala-noir-et-or-1.jpg",
      "assets/img/products/mandala-noir-et-or-2.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "ether",
      "feu"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Un mandala en noir, gris et blanc, découpé en parts qui semblent glisser les unes sur les autres. Le pointillisme dessine les ombres, et de fines touches dorées viennent éclairer les motifs.",
      "Une pièce élégante et sobre, qui se marie avec tous les intérieurs.",
      "Technique : encre noire, pointillisme et touches dorées."
    ]
  },
  {
    "id": "mandala-jardin-d-ete",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Mandala « Jardin d'été »",
    "price": 210,
    "image": "assets/img/products/mandala-jardin-d-ete-1.jpg",
    "gallery": [
      "assets/img/products/mandala-jardin-d-ete-1.jpg",
      "assets/img/products/mandala-jardin-d-ete-2.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "terre",
      "air"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Des pétales vert émeraude et jaune soleil, des feuilles ciselées et des éventails noir et blanc, dans un double cercle doré.",
      "Une grande fleur lumineuse, comme un jardin en plein été.",
      "Technique : feutres à alcool, encre et cercle doré."
    ]
  },
  {
    "id": "elephant-fleur-de-vie",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Éléphant à la fleur de vie",
    "price": 210,
    "image": "assets/img/products/elephant-fleur-de-vie-1.jpg",
    "gallery": [
      "assets/img/products/elephant-fleur-de-vie-1.jpg",
      "assets/img/products/elephant-fleur-de-vie-2.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "terre",
      "ether"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Un éléphant majestueux, entièrement paré de motifs : fleurs dorées, frises rouges, damiers et rosaces. Derrière lui, une fleur de vie turquoise et or cerclée de rouge, comme un soleil.",
      "Symbole de sagesse et de force tranquille.",
      "Technique : feutres à alcool et encre noire."
    ]
  },
  {
    "id": "elephant-de-fete",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Éléphant de fête",
    "price": 210,
    "image": "assets/img/products/elephant-de-fete-1.jpg",
    "gallery": [
      "assets/img/products/elephant-de-fete-1.jpg",
      "assets/img/products/elephant-de-fete-2.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "terre",
      "feu"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Un éléphant habillé pour la fête : coiffe brodée de perles, grand tapis rouge et brun à pompons, bracelets dorés aux chevilles. Autour de lui, des branches fleuries et des baies rouges.",
      "Le cadre de carreaux en forme de fleurs, rouges, orange et bleus, rappelle les tissus imprimés indiens.",
      "Technique : feutres à alcool et encre noire."
    ]
  },
  {
    "id": "paon",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Le Paon",
    "price": 210,
    "image": "assets/img/products/paon-1.jpg",
    "gallery": [
      "assets/img/products/paon-1.jpg",
      "assets/img/products/paon-2.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "air",
      "ether"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Un paon bleu nuit au corps décoré de frises vertes et dorées, porté par une traîne de plumes bleues et de volutes ocre. Au cœur de son aile, une fleur vert d'eau sur un soleil jaune.",
      "Le cadre géométrique noir, turquoise et or encadre la scène comme une mosaïque.",
      "Technique : feutres à alcool et encre noire."
    ]
  },
  {
    "id": "corbeau",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Le Corbeau",
    "price": 210,
    "image": "assets/img/products/corbeau-1.jpg",
    "gallery": [
      "assets/img/products/corbeau-1.jpg",
      "assets/img/products/corbeau-2.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "air",
      "ether"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Un corbeau dessiné plume par plume, posé sur une branche devant une lune bleue et dorée. Des milliers de petits traits et de points donnent tout le relief du plumage.",
      "En arrière-plan, deux sommets à peine esquissés au crayon : une ambiance calme et mystérieuse.",
      "Technique : encre noire, crayon, aquarelle bleue et dorée."
    ]
  },
  {
    "id": "femme-aux-fleurs",
    "category": "illustrations",
    "serie": "dessins",
    "name": "La Femme aux fleurs",
    "price": 210,
    "image": "assets/img/products/femme-aux-fleurs-1.jpg",
    "gallery": [
      "assets/img/products/femme-aux-fleurs-1.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "ether",
      "terre"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Un profil de femme au teint gris perle, une rose pâle dans les cheveux. Sa chevelure se déploie en grands rubans de tissus imprimés aux tons corail, rose et vert, et quelques mèches dessinées au crayon s'envolent.",
      "Le cadre tressé, cuivre et blanc, prolonge la douceur de la composition.",
      "Technique : feutres à alcool, crayon et encre."
    ]
  },
  {
    "id": "france",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Carte « France »",
    "price": 210,
    "image": "assets/img/products/france-1.jpg",
    "gallery": [
      "assets/img/products/france-1.jpg",
      "assets/img/products/france-2.jpg",
      "assets/img/products/france-3.jpg",
      "assets/img/products/france-4.jpg",
      "assets/img/products/france-5.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "terre",
      "feu"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Une affiche gourmande et pleine d'humour qui rassemble tout ce qu'on aime en France : la tour Eiffel, le coq, la 2 CV rouge, la baguette, les macarons, le croissant, la lavande, le raisin, la montgolfière, l'escargot à béret…",
      "Le tout dans un cadre qui rappelle les bords dentelés d'un timbre. Une belle idée de cadeau pour les amoureux de la France ou les amis de l'étranger.",
      "Technique : feutres à alcool et encre noire."
    ]
  },
  {
    "id": "italie",
    "category": "illustrations",
    "serie": "dessins",
    "name": "Carte « Italie »",
    "price": 210,
    "image": "assets/img/products/italie-1.jpg",
    "gallery": [
      "assets/img/products/italie-1.jpg",
      "assets/img/products/italie-2.jpg",
      "assets/img/products/italie-3.jpg",
      "assets/img/products/italie-4.jpg",
      "assets/img/products/italie-5.jpg"
    ],
    "dimensions": "format A3",
    "elements": [
      "terre",
      "feu"
    ],
    "description": [
      "Pièce unique artisanale.",
      "Le pendant italien : le Colisée, la gondole de Venise, la Vespa rouge, la pizza, les citrons, la mandoline, l'huile d'olive, le casque romain, le masque du carnaval… et un « Ciao Bella » pour finir.",
      "Un cadre timbre aux couleurs du drapeau, vert, blanc et rouge. Une invitation au voyage à accrocher chez soi.",
      "Technique : feutres à alcool et encre noire."
    ]
  },
  {
    "id": "boucles-d-oreilles-bleu-de-glace-1",
    "status": "vendu",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Bleu de glace »",
    "price": 28,
    "image": "assets/img/products/boucles-d-oreilles-bleu-de-glace-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-bleu-de-glace-1.jpg",
      "assets/img/products/boucles-d-oreilles-bleu-de-glace-2.jpg",
      "assets/img/products/boucles-d-oreilles-bleu-de-glace-3.jpg"
    ],
    "elements": [
      "eau"
    ],
    "description": [
      "Affirmez votre style avec ces boucles d'oreilles originales et graphiques.",
      "Elles combinent des triangles en pâte polymère texturée dans des tons bleu profond et turquoise, rehaussés de délicats motifs de flocons de neige.",
      "Ces boucles d'oreilles sont parfaites pour ajouter une touche de couleur à votre tenue, exprimer votre personnalité créative ou encore offrir un cadeau unique et fait main.",
      "Caractéristiques:",
      "- Création unique faite à la main en France",
      "- Matériaux : pâte polymère, métal argenté",
      "- Couleurs : Bleu, turquoise, argenté",
      "- Légères et agréables à porter au quotidien comme en soirée",
      "- Attaches hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-creole-bohemian-1",
    "category": "bijoux",
    "name": "Boucles d'oreilles créole « Bohémian »",
    "price": 15,
    "image": "assets/img/products/boucles-d-oreilles-creole-bohemian-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-creole-bohemian-1.jpg",
      "assets/img/products/boucles-d-oreilles-creole-bohemian-2.jpg"
    ],
    "elements": [
      "terre",
      "air"
    ],
    "description": [
      "Inspirées par un style bohème, ces boucles d'oreilles \"créoles\" se distinguent par leur originalité.",
      "Faite de perles de rocailles aux teintes harmonieuses de blanc et d'or. Les perles métallisées dorés apportent une touche d'éclat et de sophistication.",
      "La combinaison de couleurs crée un contraste saisissant qui met en valeur votre visage tout en créant une harmonie et de la douceur par sa forme ronde.",
      "Détails du produit :",
      "- Forme : ronde",
      "- Couleurs : Blanc, or",
      "- Matières : perles de rocailles et laiton doré",
      "- Fermoir : Tige hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-eclat-celeste",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Éclat Céleste »",
    "price": 30,
    "image": "assets/img/products/boucles-d-oreilles-eclat-celeste-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-eclat-celeste-1.jpg",
      "assets/img/products/boucles-d-oreilles-eclat-celeste-2.jpg",
      "assets/img/products/boucles-d-oreilles-eclat-celeste-3.jpg"
    ],
    "elements": [
      "eau",
      "ether"
    ],
    "description": [
      "Laissez-vous emporter dans un rêve étoilé avec ces boucles d'oreilles uniques. Chaque pièce est une œuvre d'art miniature, combinant des teintes bleu céleste avec des accents dorés étincelants.",
      "Design Envoûtant : Un disque délicat orné d'un motif de lune et d'étoile suspendu au dessus d'une pièce en filigrane avec une petite goutte de résine.",
      "Élégance Raffinée : Parfaites pour ajouter une touche de magie à votre tenue de soirée ou pour illuminer votre look quotidien.",
      "- Création unique faite à la main en France",
      "- Matériaux : résine, pâte polymère, laiton doré, acier inoxydable doré",
      "- Légères et agréables à porter au quotidien comme en soirée",
      "- Attaches hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-eclats-d-azur-1",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Éclats d'azur »",
    "price": 30,
    "image": "assets/img/products/boucles-d-oreilles-eclats-d-azur-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-eclats-d-azur-1.jpg",
      "assets/img/products/boucles-d-oreilles-eclats-d-azur-2.jpg",
      "assets/img/products/boucles-d-oreilles-eclats-d-azur-3.jpg"
    ],
    "elements": [
      "eau"
    ],
    "description": [
      "Laissez-vous envoûter par la magie des \"Éclats d'Azur\", des boucles d'oreilles uniques qui captent la lumière et l'attention.",
      "Trois délicates formes géométriques en résine, ornées d'un motif marbré bleu azur captivant, ponctué de touches doré scintillantes.",
      "Malgré leur apparence sophistiquée, ces boucles d'oreilles sont incroyablement légères et agréables à porter tout au long de la journée.",
      "Parfaites pour rehausser une tenue décontractée ou compléter une robe de soirée, elles s'adaptent à toutes les occasions.",
      "- Création unique faite à la main en France",
      "- Matériaux : résine, laiton doré, acier inoxydable doré",
      "- Légères et agréables à porter au quotidien comme en soirée",
      "- Attaches hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-egyptian",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Egyptian »",
    "price": 20,
    "image": "assets/img/products/boucles-d-oreilles-egyptian-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-egyptian-1.jpg",
      "assets/img/products/boucles-d-oreilles-egyptian-2.jpg",
      "assets/img/products/boucles-d-oreilles-egyptian-3.jpg"
    ],
    "elements": [
      "terre",
      "feu"
    ],
    "description": [
      "Inspirées par un style ethnique revisité, ces boucles d'oreilles se distinguent par leur cascade de perles de rocailles aux teintes harmonieuses de noir, blanc et or.",
      "Les perles allongées métallisées apportent une touche d'éclat et de sophistication.",
      "La combinaison de couleurs crée un contraste saisissant qui met en valeur votre visage.",
      "Détails du produit :",
      "- Forme : 3 brins de perles",
      "- Couleurs : Blanc, noir, or",
      "- Matières : perles de rocailles et laiton doré",
      "- Fermoir : Tige hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-egyptian-bleu",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Egyptian bleu »",
    "price": 20,
    "image": "assets/img/products/boucles-d-oreilles-egyptian-bleu-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-egyptian-bleu-1.jpg",
      "assets/img/products/boucles-d-oreilles-egyptian-bleu-2.jpg",
      "assets/img/products/boucles-d-oreilles-egyptian-bleu-3.jpg"
    ],
    "elements": [
      "terre",
      "feu"
    ],
    "description": [
      "Inspirées par un style ethnique revisité, ces boucles d'oreilles se distinguent par leur cascade de perles de rocailles aux teintes harmonieuses de noir, blanc, bleu et or.",
      "Les perles transparente bleues apportent une touche d'éclat et de sophistication.",
      "La combinaison de couleurs crée un contraste saisissant qui met en valeur votre visage.",
      "Détails du produit :",
      "- Forme : 3 brins de perles",
      "- Couleurs : Blanc, noir, bleu transparente, or",
      "- Matières : perles de rocailles et laiton doré",
      "- Fermoir : Tige hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-elegance-1",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Élégance »",
    "price": 28,
    "image": "assets/img/products/boucles-d-oreilles-elegance-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-elegance-1.jpg",
      "assets/img/products/boucles-d-oreilles-elegance-2.jpg",
      "assets/img/products/boucles-d-oreilles-elegance-3.jpg"
    ],
    "elements": [
      "eau"
    ],
    "description": [
      "Laissez-vous envoûter par la profondeur de cet effet marbré. Ces boucles d'oreilles, véritables fragments de marbre bleu, illumineront votre visage d'une touche d'élégance audacieuse.",
      "Capturant l'essence d'un rêve bleu, les boucles d'oreilles \"élégance\" sont une ode à l'art et à l'originalité.",
      "Pièce unique, avec ses propres nuances de bleu, ses marbrures délicates et ses éclats dorés subtils.",
      "Leur forme ronde, à la fois moderne et intemporelle, sublime la beauté et l'élégance naturelle de chaque femme.",
      "Détails du produit :",
      "- Forme : ronde",
      "- Couleur : bleu marbré avec contour doré",
      "- Matière : Résine pâte polymère et laiton doré",
      "- Fermoir : Tige hypoallergéniques et sans nickel pour oreilles percées",
      "- Fabrication artisanale",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-fleur-de-marbre-bleu-1",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Fleur de marbre bleu »",
    "price": 30,
    "image": "assets/img/products/boucles-d-oreilles-fleur-de-marbre-bleu-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-fleur-de-marbre-bleu-1.jpg",
      "assets/img/products/boucles-d-oreilles-fleur-de-marbre-bleu-2.jpg",
      "assets/img/products/boucles-d-oreilles-fleur-de-marbre-bleu-3.jpg"
    ],
    "elements": [
      "eau",
      "air"
    ],
    "description": [
      "Laissez-vous emporter dans un rêve avec ces boucles d'oreilles uniques. Chaque pièce est une œuvre d'art miniature, combinant des teintes bleu céleste avec des accents dorés étincelants.",
      "Design Envoûtant : Deux disques délicats ornés d'un motif effet marbré bleu et doré, un disque au motif de fleur translucide laissant passer la lumière.",
      "Élégance Raffinée : Parfaites pour ajouter une touche de magie à votre tenue de soirée ou pour illuminer votre look quotidien.",
      "- Création unique faite à la main en France",
      "- Matériaux : résine, pâte polymère, laiton doré, acier inoxydable doré",
      "- Légères et agréables à porter au quotidien comme en soirée",
      "- Attaches hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-marbre-dore-1",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Marbre doré »",
    "price": 28,
    "image": "assets/img/products/boucles-d-oreilles-marbre-dore-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-marbre-dore-1.jpg",
      "assets/img/products/boucles-d-oreilles-marbre-dore-2.jpg",
      "assets/img/products/boucles-d-oreilles-marbre-dore-3.jpg"
    ],
    "elements": [
      "terre",
      "feu"
    ],
    "description": [
      "Laissez-vous séduire par l’harmonie entre nature et élégance avec ces boucles d’oreilles Demi-Lune Nature &amp; Goutte Dorée signées Element by Lilly.",
      "Chaque pièce marie subtilement des nuances blanches, vert d’eau et beige au sein d’un motif organique rappelant les minéraux naturels, surmonté d’une goutte dorée brossée qui capte la lumière avec finesse.",
      "Détails du produit :",
      "- Forme : Demi-lune et goutte pendante",
      "- Couleurs : Blanc, vert d’eau, beige et doré",
      "- Matières : Résine et laiton doré brossé",
      "- Fermoir : Tige hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux.",
      "À la croisée du design contemporain et de l’artisanat, ces boucles d’oreilles incarnent la philosophie Element by Lilly : Quand l’art brise les frontières."
    ]
  },
  {
    "id": "boucles-d-oreilles-ocean-d-or-1",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Océan d'or »",
    "price": 30,
    "image": "assets/img/products/boucles-d-oreilles-ocean-d-or-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-ocean-d-or-1.jpg",
      "assets/img/products/boucles-d-oreilles-ocean-d-or-2.jpg",
      "assets/img/products/boucles-d-oreilles-ocean-d-or-3.jpg"
    ],
    "elements": [
      "eau",
      "feu"
    ],
    "description": [
      "Sublimez votre style avec ces boucles d’oreilles aux formes géométriques et accents précieux.",
      "Chaque boucle associe un triangle en résine aux nuances de bleu océan et de blanc, rehaussé de fines touches dorées scintillantes.",
      "Un joli ornement fleur Mandala en laiton doré habille le haut de la boucle, apportant une note délicate et raffinée.",
      "En bas, une pampille goutte en résine bleu profond, incrustée d’une étoile dorée, complète harmonieusement ce bijou original.",
      "- Création unique faite à la main en France",
      "- Matériaux : résine, laiton doré, acier inoxydable doré",
      "- Légères et agréables à porter au quotidien comme en soirée",
      "- Attaches hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-pastel-d-eau-1",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Pastel d'eau »",
    "price": 28,
    "image": "assets/img/products/boucles-d-oreilles-pastel-d-eau-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-pastel-d-eau-1.jpg",
      "assets/img/products/boucles-d-oreilles-pastel-d-eau-2.jpg",
      "assets/img/products/boucles-d-oreilles-pastel-d-eau-3.jpg"
    ],
    "elements": [
      "eau",
      "terre"
    ],
    "description": [
      "Laissez-vous séduire par l’harmonie entre nature et élégance avec ces boucles d’oreilles Pastel d'eau signées Element by Lilly.",
      "Chaque pièce marie subtilement des nuances blanches, vert d’eau et beige au sein d’un motif organique rappelant les minéraux naturels, surmonté d’un bâton dorée brossée qui capte la lumière avec finesse.",
      "Détails du produit :",
      "- Forme : ronde et bâton pendant",
      "- Couleurs : Blanc, vert d’eau, beige et doré",
      "- Matières : Résine, pâte polymère et laiton doré brossé",
      "- Fermoir : Tige hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux.",
      "À la croisée du design contemporain et de l’artisanat, ces boucles d’oreilles incarnent la philosophie Element by Lilly : Quand l’art brise les frontières."
    ]
  },
  {
    "id": "boucles-d-oreilles-reve-azur",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Rêve azur »",
    "price": 25,
    "image": "assets/img/products/boucles-d-oreilles-reve-azur-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-reve-azur-1.jpg",
      "assets/img/products/boucles-d-oreilles-reve-azur-2.jpg",
      "assets/img/products/boucles-d-oreilles-reve-azur-3.jpg"
    ],
    "elements": [
      "eau",
      "ether"
    ],
    "description": [
      "Laissez-vous envoûter par la profondeur de l'azur. Ces boucles d'oreilles, véritables fragments de ciel étoilé, illumineront votre visage d'une touche d'élégance audacieuse.",
      "Capturant l'essence d'un rêve bleu, les boucles d'oreilles \"Azure Rêve\" sont une ode à l'art et à l'originalité. Pièce unique, avec ses propres nuances de bleu, ses marbrures délicates et ses éclats dorés subtils.",
      "Leur forme de goutte, à la fois moderne et intemporelle, sublime la beauté naturelle de chaque femme.",
      "Détails du produit :",
      "- Forme : Goutte",
      "- Couleur : bleu marbré avec contour doré",
      "- Matière : Résine, pâte polymère et laiton doré",
      "- Fermoir : Tige hypoallergéniques et sans nickel pour oreilles percées",
      "- Fabrication artisanale",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-rosee-du-matin-1",
    "status": "vendu",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Rosée du matin »",
    "price": 15,
    "image": "assets/img/products/boucles-d-oreilles-rosee-du-matin-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-rosee-du-matin-1.jpg",
      "assets/img/products/boucles-d-oreilles-rosee-du-matin-2.jpg",
      "assets/img/products/boucles-d-oreilles-rosee-du-matin-3.jpg"
    ],
    "elements": [
      "terre",
      "air"
    ],
    "description": [
      "Apportez une touche de douceur et d’élégance à votre style avec ces magnifiques boucles d’oreilles en forme de cœur signées Element by Lilly.",
      "Fabriquées à la main, elles associent délicatement un cœur en résine blanche nuancée de rose poudré à un contour doré raffiné, pour un rendu à la fois moderne et romantique.",
      "Détails du produit :",
      "- Forme : Cœur",
      "- Couleur : Blanc et rose marbré avec contour doré",
      "- Matière : Résine et laiton doré",
      "- Fermoir : Tige hypoallergéniques et sans nickel pour oreilles percées",
      "- Fabrication artisanale",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux.",
      "Ces boucles d’oreilles sont parfaites pour illuminer vos tenues du quotidien comme vos looks de soirée, tout en incarnant l’esprit poétique et intemporel de la marque."
    ]
  },
  {
    "id": "boucles-d-oreilles-serenite",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Sérénité »",
    "price": 30,
    "image": "assets/img/products/boucles-d-oreilles-serenite-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-serenite-1.jpg",
      "assets/img/products/boucles-d-oreilles-serenite-2.jpg",
      "assets/img/products/boucles-d-oreilles-serenite-3.jpg"
    ],
    "elements": [
      "eau",
      "ether"
    ],
    "description": [
      "Laissez-vous envoûter par cet effet marbré de vert et de blanc.",
      "Ces boucles d'oreilles \"sérénité\" illumineront votre visage d'une touche d'élégance audacieuse.",
      "Pièce unique, avec ses propres nuances de vert et de blanc, ses marbrures délicates et ses éclats dorés subtils.",
      "Leur forme ronde, à la fois moderne et intemporelle, sublime la beauté et l'élégance naturelle de chaque femme.",
      "Détails du produit :",
      "- Forme : ronde",
      "- Couleur : vert marbré, blanc avec contour doré",
      "- Matière : Résine pâte polymère et laiton doré",
      "- Fermoir : Tige hypoallergéniques et sans nickel pour oreilles percées",
      "- Fabrication artisanale",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-terre-de-lune-1",
    "category": "bijoux",
    "name": "Boucles d’oreilles « Terre de lune »",
    "price": 30,
    "image": "assets/img/products/boucles-d-oreilles-terre-de-lune-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-terre-de-lune-1.jpg",
      "assets/img/products/boucles-d-oreilles-terre-de-lune-2.jpg",
      "assets/img/products/boucles-d-oreilles-terre-de-lune-3.jpg"
    ],
    "elements": [
      "terre",
      "eau"
    ],
    "description": [
      "Laisse-toi séduire par l’élégance naturelle de ces boucles d’oreilles originales, dessinées pour celles qui aiment porter des pièces uniques et artisanales.",
      "Chaque boucle d’oreille est composée de deux demi-lunes : l’une en liège véritable, offrant une touche organique et chaude, l’autre en résine teintée de bleu turquoise, parsemée de subtils éclats d'or pour un effet précieux et lumineux.",
      "Trois petites perles dorées ajoutent une note raffinée et féminine.",
      "- Pièce artisanale unique, fabriquée à la main en France",
      "- Matériaux : liège naturel, résine, pâte polymère et perles en métal doré",
      "- Légères à porter, parfaites au quotidien ou pour sublimer vos tenues de soirée",
      "- Fermoir : Crochet en or 18 carats",
      "- Hypoallergéniques et sans nickel",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-tri-pastel",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Tri-pastel »",
    "price": 28,
    "image": "assets/img/products/boucles-d-oreilles-tri-pastel-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-tri-pastel-1.jpg",
      "assets/img/products/boucles-d-oreilles-tri-pastel-2.jpg",
      "assets/img/products/boucles-d-oreilles-tri-pastel-3.jpg"
    ],
    "elements": [
      "eau",
      "air"
    ],
    "description": [
      "Affirmez votre style avec ces boucles d'oreilles originales et graphiques.",
      "Elles combinent deux triangles en pâte polymère texturée dans des tons bleu pastel et blanc, séparé par une ligne texturée en feuille d'or et une mini triangle à damier.",
      "Ces boucles d'oreilles sont parfaites pour ajouter une touche de couleur à votre tenue, exprimer votre personnalité créative ou encore offrir un cadeau unique et fait main.",
      "Caractéristiques:",
      "- Création unique faite à la main en France",
      "- Matériaux : résine, pâte polymère, feuille doré",
      "- Couleurs : Bleu, blanc, doré",
      "- Légères et agréables à porter au quotidien comme en soirée",
      "- Attaches hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  },
  {
    "id": "boucles-d-oreilles-triangle-bleu",
    "category": "bijoux",
    "name": "Boucles d'oreilles « Triangle bleu »",
    "price": 28,
    "image": "assets/img/products/boucles-d-oreilles-triangle-bleu-1.jpg",
    "gallery": [
      "assets/img/products/boucles-d-oreilles-triangle-bleu-1.jpg",
      "assets/img/products/boucles-d-oreilles-triangle-bleu-2.jpg",
      "assets/img/products/boucles-d-oreilles-triangle-bleu-3.jpg"
    ],
    "elements": [
      "eau",
      "ether"
    ],
    "description": [
      "Affirmez votre style avec ces boucles d'oreilles originales et graphiques.",
      "Elles combinent deux triangles en pâte polymère texturée dans des tons bleu profonds et blanc, séparé par une ligne texturée en feuille d'or et un cercle effet marbré bleu cerné par un alliage doré.",
      "Ces boucles d'oreilles sont parfaites pour ajouter une touche de couleur à votre tenue, exprimer votre personnalité créative ou encore offrir un cadeau unique et fait main.",
      "Caractéristiques:",
      "- Création unique faite à la main en France",
      "- Matériaux : résine, pâte polymère, feuille doré",
      "- Couleurs : Bleu, blanc, doré",
      "- Légères et agréables à porter au quotidien comme en soirée",
      "- Attaches hypoallergéniques et sans nickel pour oreilles percées",
      "Conseils d'entretien :",
      "- Évitez le contact avec l'eau et les produits chimiques.",
      "- Rangez vos boucles d'oreilles dans un endroit sec et à l'abri de la lumière directe du soleil.",
      "- Nettoyez délicatement avec un chiffon doux."
    ]
  }
];

// Les illustrations ne sont pas dans la boutique : elles sont presentees (et commandees) depuis la galerie
const CATEGORY_ORDER = ["decorations-a-poser", "panneaux", "enfant", "bijoux"];

// Les cinq elements de la marque — chaque creation est rattachee a ceux qui l'ont inspiree
const ELEMENT_ORDER = ["eau", "terre", "feu", "air", "ether"];
