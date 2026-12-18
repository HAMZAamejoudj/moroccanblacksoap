import type { ArticleContent } from '../../types';

const article: ArticleContent = {
  slug: 'bulk-vs-retail-ready-black-soap',
  category: 'sourcing',
  "metaTitle": "Savon noir marocain en vrac ou prêt à la vente ?",
  title: 'Savon noir marocain en vrac ou prêt à la vente : quel format pour votre activité ?',
  description:
    "Seaux en vrac, pots prêts à la vente ou marque blanche ? Comparez les formats de savon noir marocain : usage, reconditionnement, quantités, transport.",
  excerpt:
    "Les seaux au kilo conviennent aux cabines de soin et aux reconditionneurs ; les pots, aux rayons et à l'e-commerce. Voici comment choisir, prévoir les quantités et éviter les pièges du reconditionnement.",
  image: '/image/about-bulk-sizes.webp',
  imageAlt:
    "Savon noir marocain en pot ambré de 200 g, en pot ambré de 1 kg et en seau blanc de 5 kg, avec un pot ouvert de pâte de savon foncée, un gant kessa noir, des noix d'argan et des branches d'olivier",
  date: '2026-12-10',
  relatedProducts: ['natural-beldi-soap', 'eucalyptus-black-soap', 'rhassoul-black-soap'],
  relatedArticles: [
    'hammam-products-for-professional-spas',
    'private-label-black-soap-launch-guide',
    'choose-moroccan-black-soap-supplier',
  ],
  body: [
    {
      t: 'p',
      text: "Choisissez les **seaux en vrac au kilo** si le savon est utilisé par votre personnel en soin, entre dans vos propres formules ou sert à remplir des distributeurs. Choisissez les **pots prêts à la vente** si le savon est vendu tel quel au client final. Choisissez les **pots en marque blanche** si vous voulez vendre sous votre propre marque sans mettre en place vous-même le remplissage et l'étiquetage. La bonne réponse dépend moins du volume que de la personne qui ouvre le contenant et de ce que vous assumez juridiquement en le faisant.",
    },
    { t: 'h2', text: 'Les trois formats en un coup d’œil', id: 'formats-at-a-glance' },
    { t: 'h3', text: 'Seaux et fûts en vrac' },
    {
      t: 'p',
      text: "Le vrac se vend au poids. Nos [commandes en gros](/bulk-order) démarrent à 5 kg, en seaux professionnels de 2, 5, 10 et 25 kg conditionnés en cartons de 25–50 kg, avec des fûts disponibles sur demande pour les volumes plus importants. Ce format convient aux hammams et spas, aux formulateurs qui utilisent la pâte comme base, aux boutiques de recharge et aux entreprises qui reconditionnent sous leur propre nom.",
    },
    { t: 'h3', text: 'Pots prêts à la vente' },
    {
      t: 'p',
      text: "Les pots de 100 g, 200 g, 250 g, 500 g et 1 kg arrivent remplis, scellés et étiquetés, prêts pour un rayon, une boutique en ligne ou la boutique d'un hôtel. Vous évitez de manipuler la pâte, mais vous payez l'emballage et la main-d'œuvre à chaque kilo.",
    },
    { t: 'h3', text: 'Pots en marque blanche' },
    {
      t: 'p',
      text: "En [marque blanche](/private-label), le pot porte votre marque. C'est possible à partir de 50 pièces sur nos pots standard, l'emballage personnalisé est disponible à partir de 100 pièces, et les formulations sur mesure font l'objet d'un devis par projet (généralement 200–500 pièces). Vous devenez le propriétaire de la marque qui met le produit sur le marché, avec les obligations que cela implique.",
    },
    { t: 'h2', text: "Tableau de décision par type d'activité", id: 'decision-table' },
    {
      t: 'table',
      head: ["Type d'activité", 'Meilleur format', 'Pourquoi', 'Points de vigilance'],
      rows: [
        [
          'Hammam ou day spa',
          'Seaux en vrac (5–25 kg)',
          "Coût d'emballage par soin le plus bas ; le personnel dose depuis le seau",
          'Utilisez des spatules propres, jamais les mains mouillées ; refermez le seau entre deux clients',
        ],
        [
          'Spa hôtelier avec boutique',
          'Seaux en vrac pour les soins et pots prêts à la vente pour la revente',
          'Les besoins des soins et de la vente sont des produits différents',
          'Séparez le stock de vente du stock cabine',
        ],
        [
          'Formulateur ou fabricant de cosmétiques',
          'Seaux ou fûts en vrac',
          'La pâte est une matière première pour votre propre produit',
          'Il vous faut la fiche technique, le COA et la FDS de chaque lot pour votre dossier de sécurité',
        ],
        [
          'Boutique de recharge ou zéro déchet',
          'Seaux en vrac',
          'Les clients apportent leurs contenants ; moins de pots',
          'Remplir signifie que vous manipulez le produit et l’étiquetez au point de vente',
        ],
        [
          'Boutique beauté ou e-commerçant',
          'Pots prêts à la vente',
          'Prêts à être référencés ; étiquetés par le fournisseur',
          'Vérifiez que l’étiquette respecte les règles de votre marché avant de vendre',
        ],
        [
          'Marque de beauté émergente',
          'Pots en marque blanche',
          'Sa propre marque sans ligne de remplissage',
          'Vous êtes responsable des allégations, de la notification et du dossier produit',
        ],
        [
          'Reconditionneur ou distributeur doté d’un site de remplissage',
          'Seaux ou fûts en vrac',
          'Maîtrise du pot, de l’étiquette et du format',
          'Vous assumez les BPF, l’étiquetage et les obligations de personne responsable',
        ],
      ],
      caption: 'Des points de départ, pas des règles. Beaucoup d’acheteurs combinent plusieurs formats.',
    },
    { t: 'h2', text: 'Coût, manipulation et stockage', id: 'cost-handling-storage' },
    {
      t: 'p',
      text: "Nous ne publions pas de prix ici, car ils dépendent de la formule, du format et du volume, et sont confirmés dans votre devis écrit. Ce qui change d'un format à l'autre est néanmoins prévisible :",
    },
    {
      t: 'ul',
      items: [
        "**Part de l'emballage :** dans un seau de 25 kg, vous payez surtout du savon ; dans un pot de 100 g, le pot, le couvercle, l'étiquette et le remplissage représentent une part bien plus importante.",
        "**Main-d'œuvre de votre côté :** le vrac transfère à votre équipe le travail de dosage, de transvasement ou de remplissage. Comptez ce temps avant de comparer les devis.",
        "**Espace de stockage :** les seaux s'empilent de façon compacte en réserve ; les pots de vente demandent de l'espace en rayon et en présentoir, mais pas de zone de transvasement.",
        "**Durée de conservation après ouverture :** un grand seau ouvert chaque jour est exposé plus longtemps à l'air et aux manipulations. Adaptez la taille du seau à votre rythme d'utilisation.",
        "**Fret :** le vrac expédie plus de savon par carton et par palette ; les pots ajoutent du poids et du volume en verre ou en plastique.",
      ],
    },
    {
      t: 'p',
      text: "Stockez tous les formats fermés, dans un endroit frais et sec, à l'abri du soleil direct. Évitez toute entrée d'eau dans le contenant : quelques gouttes venant de mains mouillées ou d'une spatule humide peuvent favoriser l'altération.",
    },
    { t: 'h2', text: 'Reconditionnement : ce que vous assumez', id: 'repacking-responsibilities' },
    {
      t: 'p',
      text: "Acheter en vrac pour remplir vos propres pots change votre rôle. Selon la réglementation cosmétique de l'UE, un distributeur qui met un produit sur le marché sous son propre nom, ou qui le modifie d'une manière susceptible d'affecter sa conformité, devient la personne responsable. En pratique, **celui qui remplit, étiquette et vend le pot répond de l'étiquette**.",
    },
    { t: 'h3', text: 'Hygiène et BPF' },
    {
      t: 'p',
      text: "Dans l'UE, les produits cosmétiques doivent être fabriqués selon les bonnes pratiques de fabrication, la conformité étant présumée lorsque la norme harmonisée pertinente est respectée. La norme de référence est l'**ISO 22716**, qui fournit des lignes directrices pour la production, le contrôle, le stockage et l'expédition des cosmétiques. Pour une petite activité de reconditionnement, cela implique au minimum :",
    },
    {
      t: 'ul',
      items: [
        'Une zone de remplissage propre et dédiée, ainsi que des ustensiles et contenants nettoyés et secs.',
        "Des gants et des règles d'hygiène pour le personnel qui manipule le produit ouvert.",
        'Un dossier de lot reliant chaque pot rempli au numéro de lot du fournisseur et à son COA.',
        "Des échantillons conservés et un registre des réclamations pour pouvoir enquêter ultérieurement sur un problème.",
      ],
    },
    { t: 'h3', text: "Obligations d'étiquetage" },
    {
      t: 'p',
      text: "Dans l'UE, l'étiquette doit indiquer le nom et l'adresse de la personne responsable, le contenu nominal, une indication de durabilité (date de durabilité minimale ou période après ouverture, selon le cas), les précautions d'emploi, un numéro de lot, la fonction si elle ne ressort pas de la présentation et la liste des ingrédients en dénominations INCI. Le produit doit également être notifié via le CPNP avant sa commercialisation. Les autres marchés ont leurs propres règles : vérifiez localement. Notre [guide des allégations](/blog/black-soap-marketing-claims-guide) précise ce que votre étiquette peut dire.",
    },
    { t: 'h2', text: 'Comment prévoir les quantités', id: 'planning-quantities' },
    {
      t: 'p',
      text: "La consommation varie selon le praticien, le soin et le client : tout chiffre général vous induirait en erreur. Mesurez la vôtre :",
    },
    {
      t: 'ol',
      items: [
        "Commandez un échantillon ou la quantité minimale en vrac dans la formule que vous utiliserez.",
        'Pesez le seau avant et après un nombre défini de soins réels, puis divisez pour obtenir les grammes par soin.',
        "Multipliez par le nombre de soins prévus par mois, puis ajoutez une marge de sécurité pour les pics et les pertes.",
        "Ajoutez le délai de préparation (généralement 7–21 jours selon le volume et l'étiquetage) et le délai de transport pour fixer votre seuil de réapprovisionnement.",
        "Choisissez la taille du seau de sorte qu'un seau ouvert soit entièrement utilisé dans un délai raisonnable, plutôt que de rester à moitié plein.",
      ],
    },
    {
      t: 'p',
      text: "Pour la vente au détail, appliquez la même logique à l'écoulement des ventes : commencez avec un petit assortiment de tailles de pots, suivez celles qui se vendent, puis réassortissez par taille. Notre [guide pour les spas professionnels](/blog/hammam-products-for-professional-spas) détaille la planification du stock cabine.",
    },
    { t: 'h2', text: 'Remarques sur le transport', id: 'shipping-notes' },
    {
      t: 'ul',
      items: [
        "**Chaleur :** la pâte se ramollit à haute température et peut se déplacer dans le contenant. Ne laissez pas les envois dans des véhicules chauds ou sur des quais exposés au soleil, et laissez le savon revenir à température ambiante avant d'en juger la texture.",
        "**Couvercles scellés :** vérifiez que chaque couvercle est fermé et scellé avant la mise en carton, et contrôlez l'absence de fuite à l'arrivée.",
        "**Infiltration d'eau :** tenez les cartons à l'écart des sols mouillés et protégez les palettes de la pluie ou de la condensation. L'eau dans le contenant est un risque d'altération.",
        "**Orientation :** gardez les seaux debout et évitez d'empiler des cartons plus lourds sur les pots de vente.",
        "**Documents :** demandez le COA du lot et le certificat d'origine avec l'envoi pour pouvoir rapprocher la marchandise des documents à la réception.",
      ],
    },
    {
      t: 'p',
      text: "Vous hésitez sur le format ? Dites-nous comment le savon sera utilisé et nous vous suggérerons un format pour votre [demande de devis](/contact). Les détails de la formule de base figurent sur la page du [savon beldi nature](/products/natural-beldi-soap).",
    },
  ],
  faq: [
    {
      q: 'Puis-je combiner seaux en vrac et pots prêts à la vente dans une même commande ?',
      a: "Oui, de nombreux spas hôteliers le font. Le devis présente séparément le vrac en kilos et les pots en pièces, pour que chaque ligne soit claire.",
    },
    {
      q: 'Est-il moins cher d’acheter en vrac et de remplir mes propres pots ?',
      a: "Le coût du savon au kilo est généralement plus bas, mais vous ajoutez les pots, les étiquettes, la main-d'œuvre, les mesures d'hygiène et le travail réglementaire. Comparez le coût de revient complet par pot fini, et pas seulement le prix au kilo.",
    },
    {
      q: 'Un hammam peut-il transvaser le savon en vrac dans de petits bols pour chaque client ?',
      a: "Oui, c'est une bonne pratique : cela évite de remettre des ustensiles utilisés ou des mains mouillées dans le seau principal. Jetez ce qui reste dans le bol après le soin.",
    },
  ],
  sources: [
    {
      label: 'ISO 22716:2007 — Cosmétiques — Bonnes pratiques de fabrication (BPF) (ISO)',
      url: 'https://www.iso.org/standard/36437.html',
    },
    {
      label: 'Règlement (CE) n° 1223/2009 du Parlement européen et du Conseil relatif aux produits cosmétiques (EUR-Lex)',
      url: 'https://eur-lex.europa.eu/eli/reg/2009/1223/oj',
    },
    {
      label: 'GOV.UK — Making cosmetic products available to consumers in Great Britain',
      url: 'https://www.gov.uk/guidance/making-cosmetic-products-available-to-consumers-in-great-britain',
    },
  ],
  cta: {
    title: 'Obtenez un devis dans le bon format',
    text: "Indiquez-nous si vous avez besoin de seaux au kilo, de pots prêts à la vente ou de votre propre étiquette, ainsi que les formules envisagées. Nous confirmerons par écrit les formats, le délai de préparation et les documents.",
    label: 'Demander un devis en gros',
    href: '/bulk-order',
  },
};

export default article;
