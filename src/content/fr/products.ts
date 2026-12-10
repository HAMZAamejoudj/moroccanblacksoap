import type { ProductContent } from '../types';

const products: ProductContent[] = [
  {
    slug: 'natural-beldi-soap',
    name: "Savon beldi naturel",
    tagline: "La qualité de référence : pâte de savon à l’olive, sans parfum ajouté.",
    intro:
      "Notre savon noir marocain traditionnel, non parfumé — la qualité que hammams et formulateurs utilisent comme référence. Une pâte de savon à l’olive, sombre, à l’odeur naturelle douce, livrée en seaux en vrac dès 5 kg ou en pots pour la vente au détail et la marque blanche.",
    metaTitle: "Savon beldi naturel en gros | Savon noir sans parfum",
    metaDescription:
      "Savon noir marocain traditionnel sans parfum (savon beldi) en seaux dès 5 kg et en pots marque blanche dès 50 pièces. COA, FDS et fiche INCI sur demande.",
    imageAlt: "Pot de savon beldi naturel, pâte de savon sombre à l’olive, avec olives vertes et feuilles d’olivier",
    galleryAlts: [
      "Pâte de savon beldi prélevée dans un pot avec une cuillère en bois, montrant sa texture brillante, proche du miel",
      "Olives noires, huile d’olive et pâte de savon noir dans des bols en terre cuite sur une table en bois",
    ],
    overview: [
      "Le savon beldi naturel est le savon noir marocain dans sa forme la plus simple : huile d’olive et pulpe d’olive saponifiées en un savon mou au potassium, puis affinées jusqu’à obtenir une pâte épaisse et facile à étaler. Rien n’est ajouté pour le parfum ou la couleur ; la teinte brun foncé et l’odeur douce, légèrement végétale, proviennent des olives elles-mêmes.",
      "Sans parfum, c’est la qualité que nous recommandons lorsque vous avez besoin d’une base neutre : un hammam qui souhaite l’expérience traditionnelle, un formulateur qui prévoit d’ajouter ses propres actifs, ou un revendeur qui veut un savon noir « original » à côté des versions parfumées.",
      "Il se comporte au hammam comme un vrai savon beldi : il s’étale facilement sur une peau chaude et humide, mousse peu et se rince proprement, laissant la peau prête pour le gant kessa.",
    ],
    identity: [
      { label: "Type de produit", value: "Pâte de savon mou au potassium (savon noir marocain, savon beldi)" },
      { label: "Base", value: "Huile d’olive et pulpe d’olive, saponifiées à l’hydroxyde de potassium (entièrement réagi dans le savon fini)" },
      { label: "Ingrédients ajoutés", value: "Aucun — ni parfum, ni colorant, ni huile essentielle" },
      { label: "Déclaration INCI", value: "Indiquée sur la fiche technique fournie avec votre devis" },
    ],
    character: [
      { label: "Texture", value: "Pâte-gel épaisse et lisse ; s’assouplit rapidement à l’eau chaude" },
      { label: "Aspect", value: "Brun ambré foncé à presque noir, légèrement brillant" },
      { label: "Parfum", value: "Odeur naturelle d’olive, douce, sans parfum ajouté" },
      { label: "Mousse", value: "Faible — caractéristique du savon beldi traditionnel" },
    ],
    difference:
      "Tous les autres savons de notre gamme partent de cette même base à l’olive. Le savon beldi naturel est la version sans ajout : choisissez-le si vous recherchez le profil sensoriel traditionnel, si vos clients ou vos praticiens préfèrent les produits sans parfum, ou si vous comptez personnaliser le savon vous-même.",
    traditional:
      "Dans les foyers marocains comme dans les hammams publics, le savon noir nature s’applique après que le corps s’est réchauffé dans la salle de vapeur ; on le laisse poser quelques minutes, on rince, puis on frotte énergiquement au gant kessa. C’est le savon que la plupart des Marocains reconnaissent comme le « sabon beldi ».",
    applications: [
      "Savon cabine pour les soins traditionnels de hammam et de bain de vapeur",
      "Base pour gels douche, gommages ou coffrets hammam dans votre propre formulation (sous réserve de votre évaluation de la sécurité)",
      "Produit de référence « original » sans parfum dans une gamme de vente au détail ou e-commerce",
      "Rituels spa en hôtel ou riad, pour une clientèle susceptible d’être sensible aux parfums",
    ],
    usage: [
      "Réchauffez et humidifiez la peau, idéalement après 10–15 minutes en salle de vapeur ou sous une douche chaude.",
      "Appliquez une fine couche de savon sur le corps avec les mains, en évitant les yeux.",
      "Laissez poser quelques minutes tant que la peau reste chaude et humide.",
      "Rincez abondamment à l’eau chaude, puis exfoliez au gant kessa si vous le souhaitez.",
      "Rincez de nouveau et appliquez une huile ou un soin hydratant pour le corps.",
    ],
    precautions: [
      "Usage externe uniquement. Éviter le contact avec les yeux ; en cas de contact, rincer abondamment à l’eau.",
      "Comme tout vrai savon, il est alcalin. Ne pas utiliser sur une peau lésée, irritée ou brûlée par le soleil.",
      "Les personnes à la peau sensible ou réactive doivent d’abord faire un essai sur une petite zone.",
      "Tenir hors de portée des enfants.",
    ],
    bulkFormats: ["Seaux professionnels de 2, 5, 10 et 25 kg", "Cartons de 25–50 kg et fûts pour les volumes conteneur"],
    retailFormats: ["Pots de 100 g, 200 g, 250 g, 500 g et 1 kg", "Sans étiquette pour les reconditionneurs, ou avec votre étiquette en marque blanche"],
    privateLabel:
      "Disponible en produit prêt à personnaliser dès 50 pièces sur nos pots standard. Votre étiquette, notre savon : le moyen le plus simple de lancer une ligne en marque blanche.",
    storage:
      "Gardez le couvercle fermé, stockez au frais et au sec, à l’abri de la lumière directe du soleil, et ne laissez jamais d’eau pénétrer dans le contenant — utilisez une spatule propre et sèche. La durée de conservation est indiquée sur la fiche technique.",
    faq: [
      {
        q: "Le savon beldi naturel contient-il un parfum ou une huile essentielle ?",
        a: "Non. Sa seule odeur provient des matières premières issues de l’olive. Si vous souhaitez une version parfumée, découvrez nos savons à l’eucalyptus, à la rose et fleur d’oranger ou à l’huile d’argan, ou renseignez-vous sur une formulation sur mesure.",
      },
      {
        q: "Est-ce la même chose que le savon noir africain ?",
        a: "Non. Le savon beldi marocain est une pâte molle à l’huile d’olive. Le savon noir d’Afrique de l’Ouest est généralement un savon solide ou friable, fabriqué avec de la cendre de plantain ou de cabosse de cacao et des huiles de palme ou de karité. Notre article [Savon beldi ou savon noir africain](/blog/beldi-soap-vs-african-black-soap) détaille les différences.",
      },
      {
        q: "Quelle est la commande minimum ?",
        a: "L’approvisionnement en gros commence à 5 kg. Les pots en marque blanche commencent à 50 pièces sur nos conditionnements standard.",
      },
    ],
  },
  {
    slug: 'eucalyptus-black-soap',
    name: "Savon noir à l’eucalyptus",
    tagline: "Pâte beldi à l’olive et huile essentielle d’eucalyptus — le favori des salles de vapeur.",
    intro:
      "Savon noir marocain traditionnel à l’huile essentielle d’eucalyptus, au parfum frais et camphré qui s’épanouit dans la chaleur du hammam. Un second soin très apprécié des spas qui proposent déjà la version naturelle.",
    metaTitle: "Savon noir à l’eucalyptus en gros | Savon de hammam",
    metaDescription:
      "Savon noir marocain à l’huile essentielle d’eucalyptus pour hammams, spas et revendeurs. Seaux dès 5 kg, marque blanche dès 50 pièces. Documents sur demande.",
    imageAlt: "Pot de savon noir à l’eucalyptus entouré de feuilles d’eucalyptus fraîches",
    galleryAlts: [
      "Pot étiqueté de savon noir marocain à l’eucalyptus à côté d’un gant de hammam orange",
      "Praticienne appliquant du savon noir sur une cliente allongée sur une table en marbre chauffée de hammam",
    ],
    overview: [
      "Le savon noir à l’eucalyptus part de la même pâte beldi à l’olive que notre version naturelle. L’huile essentielle d’eucalyptus est ajoutée en fin de fabrication et donne au savon un parfum net, frais et légèrement camphré.",
      "C’est son parfum qui le distingue. Dans la chaleur et l’humidité du hammam, il se perçoit sans s’imposer ; de nombreux spas le proposent ainsi comme option « fraîcheur » ou « signature » à côté du soin au savon beldi nature.",
      "La texture et l’utilisation restent les mêmes : une pâte souple, peu moussante, appliquée sur la peau chaude, rincée, puis suivie du gant kessa.",
    ],
    identity: [
      { label: "Type de produit", value: "Pâte de savon mou au potassium (savon noir marocain)" },
      { label: "Base", value: "Huile d’olive et pulpe d’olive, saponifiées" },
      { label: "Ingrédient ajouté", value: "Huile essentielle d’eucalyptus" },
      { label: "Allergènes du parfum", value: "Les huiles essentielles contiennent naturellement des allergènes ; ceux à déclarer figurent sur la fiche technique" },
      { label: "Déclaration INCI", value: "Indiquée sur la fiche technique fournie avec votre devis" },
    ],
    character: [
      { label: "Texture", value: "Pâte lisse et épaisse, au toucher identique à la version naturelle" },
      { label: "Aspect", value: "Brun foncé, brillant" },
      { label: "Parfum", value: "Eucalyptus frais et camphré sur une légère note d’olive" },
      { label: "Intensité du parfum", value: "Équilibrée pour un usage en salle de vapeur ; ajustable dans un projet en marque blanche" },
    ],
    difference:
      "Par rapport au savon beldi naturel, seule l’huile essentielle d’eucalyptus change : le choix porte donc sur l’expérience sensorielle et le positionnement, pas sur le pouvoir lavant. Il ne convient pas aux clients ni aux marchés qui exigent des produits sans parfum.",
    traditional:
      "Les Marocains parfument depuis longtemps les produits du hammam avec des plantes locales. L’eucalyptus pousse largement au Maroc, et son arôme frais est aujourd’hui étroitement associé à la salle de vapeur.",
    applications: [
      "Soin signature ou « fraîcheur » à la carte d’un spa ou du hammam d’un hôtel",
      "Savon cabine pour salles de vapeur et centres de bien-être",
      "Pot de vente au détail pour une clientèle qui préfère un savon noir parfumé",
      "Coffrets cadeaux associant savon et gant kessa",
    ],
    usage: [
      "Réchauffez la peau en salle de vapeur ou sous une douche chaude.",
      "Appliquez une fine couche sur la peau humide, en évitant le visage et les yeux.",
      "Laissez poser quelques minutes tant que la peau reste chaude.",
      "Rincez bien, puis exfoliez au gant kessa si vous le souhaitez.",
      "Terminez par un rinçage et une huile ou un lait pour le corps.",
    ],
    precautions: [
      "Contient de l’huile essentielle d’eucalyptus : éviter le visage et les yeux, et ne pas utiliser chez les bébés et les jeunes enfants.",
      "Ne pas utiliser sur une peau lésée, irritée ou brûlée par le soleil. Faire un essai sur une petite zone en cas de peau sensible.",
      "Usage externe uniquement. Tenir hors de portée des enfants.",
    ],
    bulkFormats: ["Seaux professionnels de 2, 5, 10 et 25 kg", "Cartons et fûts pour les volumes plus importants"],
    retailFormats: ["Pots de 100 g à 1 kg", "Sans étiquette ou avec votre étiquette en marque blanche"],
    privateLabel:
      "Prêt à personnaliser dès 50 pièces sur pots standard. Une autre intensité de parfum ou un mélange d’huiles essentielles relève d’une formulation sur mesure, chiffrée par projet.",
    storage:
      "Refermez le couvercle après chaque utilisation pour préserver le parfum, conservez au frais et au sec, à l’abri du soleil, et ne laissez pas d’eau entrer dans le contenant. La durée de conservation est indiquée sur la fiche technique.",
    faq: [
      {
        q: "L’eucalyptus modifie-t-il le pouvoir lavant du savon ?",
        a: "Non. Le lavage est assuré par le savon à l’olive lui-même. L’eucalyptus change le parfum et l’expérience, c’est pourquoi les spas le proposent comme un soin distinct.",
      },
      {
        q: "Pouvez-vous rendre le parfum d’eucalyptus plus intense ou plus léger ?",
        a: "Oui, dans les limites de l’évaluation de la sécurité du produit, sous forme de formulation sur mesure en marque blanche. Contactez-nous en précisant votre marché cible.",
      },
      {
        q: "Puis-je commander du savon naturel et du savon à l’eucalyptus dans le même envoi ?",
        a: "Oui. Chaque savon est conditionné et étiqueté séparément, avec son propre numéro de lot et ses documents.",
      },
    ],
  },
  {
    slug: 'argan-oil-black-soap',
    name: "Savon noir à l’huile d’argan",
    tagline: "Pâte beldi à l’olive et huile d’argan du Maroc, pour les gammes premium.",
    intro:
      "Savon noir marocain enrichi en huile d’argan — l’association que recherchent de nombreux acheteurs pour construire une gamme « rituel marocain ». Même pâte traditionnelle, même usage, avec l’huile cosmétique la plus célèbre du Maroc dans la liste des ingrédients.",
    metaTitle: "Savon noir à l’huile d’argan en gros | Marque blanche",
    metaDescription:
      "Savon noir marocain à l’huile d’argan pour la vente premium, les coffrets cadeaux et la boutique des spas. En gros dès 5 kg ; marque blanche dès 50 pièces.",
    imageAlt: "Pot de savon noir à l’huile d’argan avec des noix d’argan et une goutte d’huile",
    galleryAlts: [
      "Pot ouvert de savon noir marocain à l’huile d’argan, étiquette en anglais et en arabe, à côté de noix d’argan",
      "Savon noir en pots de plusieurs tailles et seau en vrac, avec un gant kessa et des noix d’argan",
    ],
    overview: [
      "Le savon noir à l’huile d’argan associe la pâte beldi à l’olive à l’huile d’argan, pressée à partir des amandons de l’arganier qui pousse dans le sud-ouest du Maroc.",
      "Cet ajout concerne surtout l’histoire du produit et sa liste d’ingrédients : l’huile d’argan est l’ingrédient marocain que les consommateurs connaissent déjà le mieux, et elle trouve naturellement sa place dans les pots premium, les coffrets cadeaux et les kits hammam. Le savon conserve sa texture souple, peu moussante, et son usage habituel au hammam.",
      "Pour votre étiquette, la teneur en huile d’argan et sa déclaration INCI figurent sur la fiche technique, afin que vos allégations restent exactes et cohérentes d’un lot à l’autre.",
    ],
    identity: [
      { label: "Type de produit", value: "Pâte de savon mou au potassium (savon noir marocain)" },
      { label: "Base", value: "Huile d’olive et pulpe d’olive, saponifiées" },
      { label: "Ingrédient ajouté", value: "Huile d’argan (Argania spinosa kernel oil)" },
      { label: "Déclaration INCI", value: "Indiquée sur la fiche technique fournie avec votre devis" },
    ],
    character: [
      { label: "Texture", value: "Pâte souple et lisse" },
      { label: "Aspect", value: "Brun ambré foncé" },
      { label: "Parfum", value: "Odeur douce d’olive avec une légère note de fruit sec" },
      { label: "Positionnement", value: "Vente premium, cadeaux, boutiques de spa" },
    ],
    difference:
      "Le lavage et l’usage sont les mêmes que pour le savon beldi naturel. Ce qui change, c’est la présence d’huile d’argan dans la formule et sur l’étiquette, qui soutient un positionnement premium et typiquement marocain. Nous n’affirmons pas que l’huile ajoutée rend le savon plus hydratant ; si vous souhaitez faire une telle allégation, elle doit reposer sur vos propres justificatifs.",
    traditional:
      "Au hammam marocain, savon noir et huile d’argan constituent généralement deux étapes distinctes : le savon avant le gant kessa, l’huile après. Les réunir dans un même pot est un format de produit moderne.",
    applications: [
      "Pots pour la vente premium en magasin et en ligne",
      "Coffrets cadeaux hammam avec gant kessa et huile pour le corps",
      "Boutiques de spa, pour les clients qui souhaitent prolonger le soin chez eux",
      "Produits d’accueil hôteliers et programmes boutique",
    ],
    usage: [
      "Appliquez une fine couche sur la peau chaude et humide, en évitant les yeux.",
      "Laissez poser quelques minutes, puis rincez abondamment à l’eau chaude.",
      "Exfoliez au gant kessa si vous le souhaitez, puis rincez de nouveau.",
      "Terminez par de l’huile d’argan ou un soin hydratant pour un rituel complet.",
    ],
    precautions: [
      "Usage externe uniquement ; éviter le contact avec les yeux.",
      "Ne pas utiliser sur une peau lésée, irritée ou brûlée par le soleil ; faire un essai sur une petite zone en cas de peau sensible.",
      "Les personnes ayant une allergie connue aux fruits à coque doivent vérifier la liste des ingrédients et demander conseil avant utilisation.",
    ],
    bulkFormats: ["Seaux de 2, 5, 10 et 25 kg pour l’usage cabine et le réassort en spa"],
    retailFormats: ["Pots de 100 g, 200 g, 250 g et 500 g", "Conditionnement en coffret cadeau pour les projets en marque blanche"],
    privateLabel:
      "L’un des produits les plus demandés en marque blanche. Prêt à personnaliser dès 50 pièces ; un pourcentage précis d’huile d’argan ou une huile d’argan certifiée bio relève d’une formulation sur mesure, chiffrée par projet.",
    storage:
      "Conservez fermé, au frais et au sec, à l’abri de la lumière et de la chaleur, qui peuvent accélérer le vieillissement des huiles ajoutées. Utilisez une spatule sèche. La durée de conservation est indiquée sur la fiche technique.",
    faq: [
      {
        q: "Quelle quantité d’huile d’argan le savon contient-il ?",
        a: "Le pourcentage figure sur la fiche technique jointe à votre devis. Si votre étiquette nécessite une teneur précise, nous pouvons la chiffrer en formulation sur mesure.",
      },
      {
        q: "L’huile d’argan est-elle certifiée bio ?",
        a: "Nous ne revendiquons aucune certification biologique sur ce site. Si votre marché exige une huile d’argan certifiée bio, dites-le-nous : nous vous confirmerons ce qui peut être documenté pour ce produit précis avant votre commande.",
      },
      {
        q: "Puis-je le vendre comme savon pour le visage ?",
        a: "Le savon noir est traditionnellement un produit pour le corps. Si vous souhaitez le commercialiser pour le visage, l’évaluation de la sécurité de votre produit et votre étiquetage doivent couvrir cet usage.",
      },
    ],
  },
  {
    slug: 'rose-orange-blossom-black-soap',
    name: "Savon noir rose et fleur d’oranger",
    tagline: "Un savon beldi floral pour les coffrets cadeaux, boutiques et collections saisonnières.",
    intro:
      "Savon noir traditionnel à l’olive aux notes florales de rose et de fleur d’oranger — deux parfums profondément liés à la culture beauté marocaine. Conçu pour les rayons, les coffrets cadeaux et les boutiques de spa en quête d’une alternative florale plus douce.",
    metaTitle: "Savon noir rose et fleur d’oranger | Gros et marque blanche",
    metaDescription:
      "Savon noir marocain floral à la rose et à la fleur d’oranger pour coffrets cadeaux, boutiques et marque blanche. En gros dès 5 kg, pots dès 50 pièces.",
    imageAlt: "Pot de savon noir rose et fleur d’oranger avec pétales de rose et fleurs d’oranger",
    galleryAlts: [
      "Coffret cadeau de quatre pots de savon noir marocain dans du papier froissé, avec une carte produit",
      "Cinq pots de savon noir marocain aux parfums différents alignés sur une étagère en bois",
    ],
    overview: [
      "Ce savon conserve la base beldi à l’olive et y ajoute un profil floral construit autour de la rose et de la fleur d’oranger, deux des parfums les plus reconnaissables de la beauté marocaine, des vallées des roses du Sud à l’eau de fleur d’oranger présente dans chaque foyer.",
      "Il est pensé pour des produits achetés autant pour leur parfum et leur présentation que pour leur usage : coffrets cadeaux, cadeaux de mariage et d’accueil, présentoirs de boutique et collections saisonnières.",
      "Le parfum est dosé pour que le produit reste, à l’usage, un savon noir — une pâte souple pour le hammam, et non un gel douche parfumé.",
    ],
    identity: [
      { label: "Type de produit", value: "Pâte de savon mou au potassium (savon noir marocain)" },
      { label: "Base", value: "Huile d’olive et pulpe d’olive, saponifiées" },
      { label: "Ingrédients ajoutés", value: "Senteur rose et fleur d’oranger — les ingrédients exacts (eau florale, huile essentielle ou parfum) sont indiqués sur la fiche technique" },
      { label: "Allergènes du parfum", value: "Listés sur la fiche technique lorsqu’ils dépassent les seuils d’étiquetage" },
    ],
    character: [
      { label: "Texture", value: "Pâte souple" },
      { label: "Aspect", value: "Brun foncé" },
      { label: "Parfum", value: "Rose florale avec une note fraîche de fleur d’oranger" },
      { label: "Positionnement", value: "Cadeaux, boutiques, collections saisonnières et hôtellerie" },
    ],
    difference:
      "Son profil floral en fait le savon le plus orienté « vente au détail » de notre gamme. C’est le choix naturel à côté de produits à la rose ou à la fleur d’oranger, et le moins adapté à un positionnement sans parfum ou dermo-cosmétique.",
    traditional:
      "L’eau de rose et l’eau de fleur d’oranger font partie du quotidien de la beauté et de l’hospitalité marocaines. Associer leurs parfums au savon noir est une interprétation contemporaine de cet héritage.",
    applications: [
      "Coffrets et paniers cadeaux",
      "Présentoirs beauté en boutique et en grand magasin",
      "Cadeaux de mariage, d’hôtel et d’entreprise",
      "Option de soin floral à la carte d’un spa",
    ],
    usage: [
      "Appliquez sur la peau chaude et humide ; le parfum se développe avec la chaleur et l’humidité.",
      "Laissez poser quelques minutes, en évitant les yeux.",
      "Rincez abondamment, puis passez au gant kessa si vous le souhaitez.",
      "Hydratez la peau après le dernier rinçage.",
    ],
    precautions: [
      "Contient des ingrédients parfumants : faire un essai sur une petite zone en cas de peau sensible ou réactive.",
      "Usage externe uniquement ; éviter le contact avec les yeux.",
      "Ne pas utiliser sur une peau lésée, irritée ou brûlée par le soleil.",
    ],
    bulkFormats: ["Seaux de 2, 5, 10 et 25 kg"],
    retailFormats: ["Pots de 100 g à 1 kg", "Coffrets cadeaux pour les projets en marque blanche"],
    privateLabel:
      "Prêt à personnaliser dès 50 pièces. Une version uniquement rose ou uniquement fleur d’oranger relève d’une formulation sur mesure, chiffrée par projet.",
    storage:
      "Gardez le pot bien fermé pour préserver les notes florales, conservez au frais et au sec, à l’abri du soleil direct, et ne laissez pas d’eau entrer dans le pot. La durée de conservation est indiquée sur la fiche technique.",
    faq: [
      {
        q: "Est-il fabriqué avec de la vraie rose et de la vraie fleur d’oranger ?",
        a: "Les ingrédients parfumants exacts sont indiqués sur la fiche technique. Nous les décrivons avec précision sur ce document plutôt que sur une étiquette marketing, afin que votre liste INCI et vos allégations correspondent au produit.",
      },
      {
        q: "Puis-je avoir uniquement la rose ou uniquement la fleur d’oranger ?",
        a: "Oui, sous forme de formulation sur mesure en marque blanche. Indiquez-nous le parfum visé et votre marché.",
      },
      {
        q: "Fournissez-vous des coffrets cadeaux ?",
        a: "Des coffrets cadeaux peuvent être intégrés à un projet en marque blanche. Envoyez-nous votre idée et la quantité, nous vous ferons un devis.",
      },
    ],
  },
  {
    slug: 'rhassoul-black-soap',
    name: "Savon noir au rhassoul",
    tagline: "Pâte beldi et argile de rhassoul (ghassoul) du Maroc — deux incontournables du hammam réunis.",
    intro:
      "Savon noir marocain mélangé au rhassoul, l’argile minérale du Moyen Atlas également utilisée au hammam. Une pâte plus dense et plus terreuse, pour les soins autour de l’argile et les gammes au positionnement minéral.",
    metaTitle: "Savon noir au rhassoul (ghassoul) en gros | Hammam",
    metaDescription:
      "Savon noir marocain mélangé à l’argile de rhassoul (ghassoul) pour les soins de hammam et les gammes corps minérales. En gros dès 5 kg, pots dès 50 pièces.",
    imageAlt: "Pot de savon noir au rhassoul à côté de morceaux et de poudre d’argile de rhassoul",
    galleryAlts: [
      "Bol de savon noir avec une cuillère en bois, un gant kessa noir et des olives",
      "Bras exfolié au gant kessa noir dans un hammam",
    ],
    overview: [
      "Le rhassoul (aussi écrit ghassoul) est une argile extraite dans la région du Moyen Atlas, au Maroc. Au hammam, on le mélange traditionnellement à de l’eau — souvent de l’eau de rose ou de fleur d’oranger — pour l’utiliser en masque pour le corps ou les cheveux.",
      "Dans ce savon, le rhassoul est incorporé à la pâte beldi à l’olive. L’argile donne plus de corps à la pâte, avec un toucher et une odeur légèrement terreux, et permet à un spa ou à une marque de réunir deux ingrédients emblématiques du hammam dans un seul produit.",
      "Il s’utilise comme les autres savons noirs — appliqué sur la peau chaude, rincé, puis suivi du gant kessa — et s’intègre naturellement aux soins autour de l’argile.",
    ],
    identity: [
      { label: "Type de produit", value: "Pâte de savon mou au potassium avec argile" },
      { label: "Base", value: "Huile d’olive et pulpe d’olive, saponifiées" },
      { label: "Ingrédient ajouté", value: "Argile de rhassoul (ghassoul) du Maroc" },
      { label: "Déclaration INCI", value: "Indiquée sur la fiche technique fournie avec votre devis" },
    ],
    character: [
      { label: "Texture", value: "Pâte plus dense, au corps fin d’argile" },
      { label: "Aspect", value: "Brun, au ton mat et terreux" },
      { label: "Parfum", value: "Olive et minéral, sans parfum ajouté" },
      { label: "Rinçage", value: "Rincer abondamment — les particules d’argile demandent un peu plus d’eau" },
    ],
    difference:
      "C’est le seul savon de notre gamme contenant un ingrédient minéral. Il convient aux soins centrés sur l’argile et aux univers produits « minéraux ». Sa texture plus dense le rend un peu moins fluide que la version naturelle ; nous n’affirmons pas qu’il détoxifie ni qu’il purifie au-delà d’un lavage normal.",
    traditional:
      "Le rhassoul est utilisé dans les hammams marocains depuis des générations, généralement en masque séparé. Savon noir et rhassoul se retrouvent souvent lors d’une même visite au hammam, d’où l’idée de les associer.",
    applications: [
      "Rituels de hammam et cartes de spa autour de l’argile",
      "Gammes de soins du corps au thème minéral ou terre",
      "Pots de vente au détail à côté du rhassoul seul et des gants kessa",
      "Soins signature des spas d’hôtels et de riads",
    ],
    usage: [
      "Appliquez une fine couche sur la peau chaude et humide, en évitant les yeux.",
      "Laissez poser quelques minutes tant que la peau reste chaude.",
      "Rincez abondamment à l’eau chaude jusqu’à ce qu’il ne reste plus d’argile.",
      "Exfoliez au gant kessa si vous le souhaitez, rincez, puis hydratez.",
    ],
    precautions: [
      "Usage externe uniquement ; éviter le contact avec les yeux.",
      "Ne pas utiliser sur une peau lésée, irritée ou brûlée par le soleil ; faire d’abord un essai sur peau sensible.",
      "Bien rincer douches et sols — les résidus d’argile peuvent rendre les surfaces glissantes.",
    ],
    bulkFormats: ["Seaux de 2, 5, 10 et 25 kg"],
    retailFormats: ["Pots de 100 g à 1 kg"],
    privateLabel:
      "Prêt à personnaliser dès 50 pièces sur pots standard. Une autre proportion d’argile relève d’une formulation sur mesure, chiffrée par projet.",
    storage:
      "Conservez fermé, au frais et au sec ; l’argile peut absorber l’humidité, n’ajoutez donc jamais d’eau dans le pot. Mélangez doucement avec une spatule sèche si un peu d’huile apparaît en surface. La durée de conservation est indiquée sur la fiche technique.",
    faq: [
      {
        q: "Est-ce la même chose qu’un masque au rhassoul ?",
        a: "Non. C’est un savon qui contient de l’argile. Un masque au rhassoul est de l’argile pure mélangée à de l’eau et laissée sur la peau. Certains spas proposent les deux dans un même rituel.",
      },
      {
        q: "L’argile rend-elle le savon « détox » ?",
        a: "Nous ne faisons aucune allégation détox. Le savon nettoie la peau comme tout savon ; l’argile modifie sa texture et son profil sensoriel.",
      },
      {
        q: "Vendez-vous l’argile de rhassoul seule ?",
        a: "Ce site est consacré au savon noir. Si vous avez besoin de rhassoul seul pour un soin, interrogez notre équipe et nous vous dirons ce que nous pouvons fournir.",
      },
    ],
  },
  {
    slug: 'custom-formulations',
    name: "Formulations de savon noir sur mesure",
    tagline: "Un service de développement : votre parfum, vos actifs et votre emballage sur une base beldi authentique.",
    intro:
      "Un service et non un produit en stock : nous adaptons la base beldi à l’olive à votre cahier des charges — huiles essentielles, ajouts botaniques, intensité du parfum, emballage — et la produisons sous votre marque après validation des échantillons.",
    metaTitle: "Savon noir sur mesure | Formulation en marque blanche",
    metaDescription:
      "Créez votre savon noir marocain : parfums, enrichissements et emballages sur mesure sur une base beldi authentique. Échantillons d’abord, devis par projet.",
    imageAlt: "Huit pots de formulations de savon noir sur mesure aux couleurs et textures différentes",
    galleryAlts: [
      "Mains gantées remplissant un pot de savon noir sur une balance de précision",
      "Opératrice apposant des étiquettes sur des pots de savon noir sur une table de conditionnement",
    ],
    overview: [
      "La formulation sur mesure s’adresse aux marques qui ont besoin de ce que notre gamme standard ne propose pas : un mélange précis d’huiles essentielles, un ajout botanique, une autre intensité de parfum, ou une version sans parfum pour une allégation particulière.",
      "Nous partons toujours d’une pâte beldi authentique à l’olive. Chaque modification est évaluée au regard de la stabilité et de ce dont l’évaluation de la sécurité de votre produit aura besoin, puis réalisée sous forme d’échantillons. Vous validez texture, parfum et emballage avant toute production en volume.",
      "Chaque projet étant différent, nous ne publions ni spécifications, ni prix, ni délais fixes pour le sur-mesure. Ils sont confirmés par écrit après le cahier des charges et la série d’échantillons.",
    ],
    identity: [
      { label: "Type de service", value: "Adaptation de formule et production en marque blanche" },
      { label: "Base", value: "Pâte de savon beldi authentique à l’olive" },
      { label: "Modifications possibles", value: "Huiles essentielles, intensité du parfum, ajouts botaniques, argile, emballage et étiquetage" },
      { label: "Livrables", value: "Échantillons validés, puis production avec documentation de lot" },
    ],
    character: [
      { label: "Quantité minimum", value: "Chiffrée par projet — généralement 200–500 pièces" },
      { label: "Série d’échantillons", value: "Oui, avant tout engagement de production" },
      { label: "Calendrier", value: "Confirmé après validation des échantillons" },
      { label: "Documents", value: "Fiche technique (avec INCI), COA par lot, FDS" },
    ],
    difference:
      "Nos cinq savons standard peuvent être proposés en marque blanche dès 50 pièces, sans modification de formule. La formulation sur mesure n’est la bonne voie que lorsque la formule elle-même doit changer — elle demande plus de temps et des quantités plus importantes.",
    traditional:
      "Les familles marocaines ont toujours adapté le savon noir avec des plantes locales comme l’eucalyptus. La formulation sur mesure reprend cette idée avec des recettes documentées et reproductibles.",
    applications: [
      "Marques qui recherchent un parfum signature absent de notre gamme",
      "Positionnement sans parfum ou attentif aux allergènes nécessitant une formule spécifique",
      "Groupes de spas souhaitant un savon de soin exclusif",
      "Revendeurs constituant une collection multi-parfums sous une seule marque",
    ],
    usage: [
      "Envoyez votre cahier des charges : marché cible, canal de vente, parfum ou ajouts, taille de pot, quantité et langues de l’étiquette.",
      "Nous confirmons la faisabilité et proposons une base et des options.",
      "Vous recevez des échantillons et validez texture, parfum et emballage.",
      "Vous validez la maquette et la déclaration INCI de votre étiquette.",
      "Nous produisons, contrôlons le lot, conditionnons et préparons les documents d’export.",
    ],
    precautions: [
      "L’évaluation de la sécurité de votre produit et sa notification réglementaire sur votre marché (par exemple la personne responsable et le CPNP dans l’UE) restent sous votre responsabilité ; nous fournissons les informations techniques nécessaires.",
      "Certaines huiles essentielles font l’objet de limites ou de restrictions d’usage ; nous vous indiquerons si une demande ne peut pas être produite telle quelle.",
    ],
    bulkFormats: ["Les formules validées peuvent aussi être livrées en seaux pour l’usage cabine en spa"],
    retailFormats: ["Pots de 100 g à 1 kg en plastique ou en verre, avec votre étiquette ; cartons et calages sur demande"],
    privateLabel:
      "La formulation sur mesure est toujours produite sous votre marque. Les quantités et les délais sont confirmés après la série d’échantillons.",
    storage:
      "Les conditions de stockage et la durée de conservation sont définies pour chaque formule validée sur sa fiche technique.",
    faq: [
      {
        q: "Quel est le minimum pour une formulation sur mesure ?",
        a: "Cela dépend de la modification et de l’emballage. La plupart des projets démarrent entre 200 et 500 pièces ; nous le confirmons par écrit après réception de votre cahier des charges.",
      },
      {
        q: "Pouvez-vous reproduire un savon que je vends déjà ?",
        a: "Nous pouvons travailler vers une cible décrite dans votre cahier des charges ou un échantillon que vous nous envoyez, mais nous ne produisons que ce que nous pouvons documenter et reproduire. Nous vous dirons honnêtement ce qui est possible.",
      },
      {
        q: "À qui appartient la formule ?",
        a: "La propriété et l’exclusivité sont convenues par écrit au démarrage du projet.",
      },
    ],
  },
];

export default products;
