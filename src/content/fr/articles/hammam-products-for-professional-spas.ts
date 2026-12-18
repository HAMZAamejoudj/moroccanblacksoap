import type { ArticleContent } from '../../types';

const article: ArticleContent = {
  slug: "hammam-products-for-professional-spas",
  category: "ritual",
  "metaTitle": "Produits de hammam marocain pour spas et hôtels",
  title: "Les produits de hammam marocain indispensables pour les spas et hôtels professionnels",
  description:
    "Construire une carte hammam autour du savon noir marocain : kit de base, savon et gant kessa, déroulé du soin, hygiène en cabine et stock en gros.",
  excerpt:
    "Le kit de base, le déroulé du soin, les règles d'hygiène et la gestion du stock d'une carte hammam professionnelle construite autour du savon noir marocain.",
  image: "/image/about-hammam-scene.webp",
  imageAlt:
    "Bol en cuivre de pâte de savon noir marocain, gant exfoliant kessa noir et flacon ambré sur une dalle de marbre, dans un hammam embué aux zelliges verts",
  date: "2026-12-10",
  relatedProducts: ["natural-beldi-soap", "eucalyptus-black-soap", "rhassoul-black-soap"],
  relatedArticles: [
    "how-to-use-moroccan-black-soap-hammam",
    "black-soap-formulations-compared",
    "bulk-vs-retail-ready-black-soap",
  ],
  body: [
    {
      t: "p",
      text: "Un soin hammam professionnel nécessite moins de produits que la plupart des cartes de spa, mais chacun a un rôle bien défini. Au centre se trouve le savon noir marocain, une pâte de savon de potassium souple à l'huile d'olive qui nettoie et assouplit la peau dans la chaleur du bain de vapeur. Autour de lui : le gant kessa pour l'exfoliation mécanique, le rhassoul (ghassoul), une huile corporelle, du linge et quelques bols. Ce guide explique comment ces éléments s'articulent, comment tenir la cabine de façon hygiénique et comment planifier le stock de savon à partir de vos propres données.",
    },
    {
      t: "note",
      title: "Notre périmètre",
      text: "Nous fournissons uniquement du savon noir. Les gants kessa, l'argile, les huiles et le linge sont décrits ici comme éléments du rituel pour vous aider à composer une carte complète ; approvisionnez-vous auprès de fournisseurs de confiance.",
    },

    { t: "h2", text: "Le kit hammam de base", id: "core-kit" },
    {
      t: "table",
      head: ["Article", "Rôle dans le soin", "Remarque pour la cabine"],
      rows: [
        ["Savon noir marocain", "Nettoie et assouplit la peau avant l'exfoliation", "Portionné depuis un seau en vrac dans un bol individuel"],
        ["Gant kessa", "Exfoliation mécanique après rinçage du savon", "Un gant par client, ou un protocole de lavage que vous pouvez documenter"],
        ["Rhassoul", "Étape facultative de masque ou d'enveloppement après l'exfoliation", "Préparer pour chaque client ; ne pas conserver l'argile préparée"],
        ["Huile d'argan ou autre huile corporelle", "Massage final ou étape de finition", "Distribuer par pompe ou carafe, jamais en y trempant les doigts"],
        ["Fouta et serviettes", "Drapage, chaleur et séchage", "Linge propre pour chaque client"],
        ["Bols et spatules", "Portionnement et mélange", "Lavés et séchés entre chaque client"],
      ],
    },

    { t: "h2", text: "Comment le savon et le gant se partagent le travail", id: "soap-and-glove" },
    {
      t: "p",
      text: "Les clients pensent souvent que le savon est l'exfoliant. Ce n'est pas le cas. Le savon noir s'applique sur une peau chaude et humide et pose quelques minutes pour en nettoyer et assouplir la surface. Il est ensuite rincé, et c'est le **gant kessa** qui assure l'exfoliation mécanique. L'expliquer aux praticiens est important pour deux raisons : cela fixe des attentes réalistes chez les clients, et cela évite que le personnel frotte avec le savon sur la peau, ce qui rend l'étape du gant moins maîtrisée.",
    },
    {
      t: "p",
      text: "Comme tout vrai savon, le savon noir marocain est alcalin ; le pH exact de chaque lot figure sur son certificat d'analyse. C'est normal pour un savon, et c'est l'une des raisons pour lesquelles le produit est soigneusement rincé plutôt que laissé sur la peau. Pour la version du rituel destinée aux clients, consultez notre guide [comment utiliser le savon noir marocain au hammam](/blog/how-to-use-moroccan-black-soap-hammam).",
    },

    { t: "h2", text: "Construire le déroulé du soin", id: "treatment-sequence" },
    {
      t: "p",
      text: "Chaque spa adapte le rituel à ses installations et à ses durées. La séquence ci-dessous reflète la pratique courante et offre aux praticiens un point de départ commun, pas une règle figée :",
    },
    {
      t: "ol",
      items: [
        "**Mise en chaleur :** un temps en salle de vapeur ou sous une douche chaude pour que la peau soit chaude et humide.",
        "**Application du savon :** une fine couche de savon noir étalée sur le corps à la main, en évitant les yeux et toute peau lésée.",
        "**Temps de pose :** le client se détend pendant que le savon agit ; beaucoup de spas le laissent quelques minutes et ajustent selon le confort du client.",
        "**Rinçage :** rinçage soigneux à l'eau chaude jusqu'à ce que la peau ne soit plus glissante.",
        "**Exfoliation à la kessa :** longs mouvements avec le gant sur peau humide, pression adaptée au client et à la zone du corps.",
        "**Nouveau rinçage**, puis masque ou enveloppement au rhassoul facultatif, rincé à son tour.",
        "**Finition :** huile corporelle, repos et eau ou thé.",
      ],
    },
    { t: "h3", text: "Positionnement sur la carte" },
    {
      t: "p",
      text: "Un rituel express court peut s'arrêter après l'étape de la kessa ; un rituel signature ajoute l'argile, un massage et un repos plus long. Conserver le même savon et la même séquence quelle que soit la durée simplifie la formation et facilite les prévisions de stock.",
    },

    { t: "h2", text: "Choisir une formulation pour chaque soin de la carte", id: "choosing-formulations" },
    {
      t: "table",
      head: ["Formulation", "Caractère", "Place sur la carte"],
      rows: [
        ["[Savon beldi nature](/products/natural-beldi-soap)", "Base huile d'olive, sans parfum ajouté", "Choix par défaut pour tous les rituels ; le plus simple lorsque les clients demandent un produit sans parfum"],
        ["[Savon noir à l'eucalyptus](/products/eucalyptus-black-soap)", "Parfum frais apporté par l'huile essentielle d'eucalyptus", "Rituel signature ou saisonnier où l'arôme fait partie de l'expérience"],
        ["[Savon noir au rhassoul](/products/rhassoul-black-soap)", "Base olive avec argile rhassoul", "Rituels autour de l'argile marocaine, ou montée en gamme premium"],
      ],
    },
    {
      t: "p",
      text: "Beaucoup de spas gardent la version nature comme produit maison et ajoutent une option parfumée, afin que les praticiens puissent changer si un client préfère éviter les parfums. Les huiles essentielles apportent des allergènes de parfum : notez quelle formulation chaque client a reçue. Notre [comparatif des formulations](/blog/black-soap-formulations-compared) détaille les différences de texture et de parfum.",
    },

    { t: "h2", text: "Hygiène en cabine", id: "back-bar-hygiene" },
    {
      t: "p",
      text: "Le savon noir est une pâte qui contient de l'eau, et le seau en vrac est ouvert de nombreuses fois par jour dans une pièce chaude et humide. L'eau et les doigts sont deux voies reconnues de contamination des cosmétiques ; les règles sont donc simples et doivent être consignées par écrit :",
    },
    {
      t: "ul",
      items: [
        "**Portionner, ne pas puiser.** Prélevez le savon du seau en vrac avec une spatule propre et sèche dans un bol individuel. Ne mettez jamais les mains, mouillées ou sèches, dans le seau.",
        "**Pas d'eau dans le seau.** Ne diluez pas le savon dans le contenant d'origine et ne laissez pas le couvercle ouvert dans la salle de vapeur.",
        "**Les restes sont jetés.** Le savon restant dans le bol d'un client ne retourne pas dans le seau.",
        "**Contenants de transvasement étiquetés.** Si vous transférez le savon dans des contenants plus petits pour les cabines, étiquetez chacun avec le nom du produit, le numéro de lot et la date de transfert, et nettoyez le contenant avant de le remplir à nouveau.",
        "**Stockez le seau hors de la zone humide.** Gardez-le fermé, dans un endroit frais et sec, à l'abri de la chaleur directe et du soleil.",
        "**Consignez les numéros de lot** des seaux en cours d'utilisation, afin de pouvoir relier toute question d'un client à un lot.",
      ],
    },

    { t: "h2", text: "Informer le personnel des contre-indications", id: "contraindications" },
    {
      t: "p",
      text: "L'entretien préalable doit avoir lieu avant que le client n'entre au hammam. Formez les praticiens à supprimer ou adapter les étapes du savon et de la kessa lorsqu'un client signale ou présente :",
    },
    {
      t: "ul",
      items: [
        "une peau lésée, coupée, irritée ou enflammée sur la zone à traiter ;",
        "un coup de soleil ou une exposition au soleil très récente ;",
        "des actes esthétiques récents tels que peeling, laser, épilation à la cire ou rasage sur la zone ;",
        "une affection cutanée faisant l'objet d'un suivi médical, ou une sensibilité connue au savon ou à l'un des ingrédients listés.",
      ],
    },
    {
      t: "p",
      text: "En cas de doute, le praticien doit laisser la zone sans soin et suggérer au client de consulter son médecin. Si votre protocole prévoit un test cutané, appliquez une petite quantité sur une zone discrète comme l'intérieur de l'avant-bras, rincez, et n'allez pas plus loin en cas de rougeur, de démangeaison ou de brûlure. Arrêtez le soin et rincez immédiatement si un client signale une gêne. Évitez d'affirmer que le rituel convient à toutes les peaux : un savon nettoyant suivi d'une exfoliation ne convient pas à tout le monde, ni tous les jours.",
    },

    { t: "h2", text: "Planifier le stock de savon à partir de vos propres données", id: "stock-planning" },
    {
      t: "p",
      text: "La consommation varie selon la corpulence, l'épaisseur de la couche et la façon de travailler de chaque praticien : le chiffre le plus fiable est celui que vous mesurez vous-même. Organisez une semaine test :",
    },
    {
      t: "ol",
      items: [
        "Pesez le seau en vrac au début de chaque journée.",
        "Notez le nombre de rituels par type (express, signature, duo).",
        "Pesez de nouveau le seau en fin de journée et divisez les grammes utilisés par le nombre de soins.",
        "Faites la moyenne sur l'ensemble des praticiens et des jours pour obtenir un chiffre de travail en grammes par soin pour chaque rituel.",
        "Multipliez par les réservations prévues, ajoutez une marge de sécurité et comparez avec les tailles de seaux.",
      ],
    },
    {
      t: "p",
      text: "Les seaux professionnels existent en 2, 5, 10 et 25 kg, et les [commandes en gros](/bulk-order) démarrent à 5 kg. Les petits seaux sont ouverts et vidés plus rapidement, ce qui favorise l'hygiène dans les spas à faible volume ; les grands seaux conviennent aux hammams d'hôtels très fréquentés qui portionnent dans des contenants de transvasement. Tenez compte du délai de préparation, généralement de 7–21 jours selon le volume et l'étiquetage, ainsi que du transport, pour fixer votre seuil de réapprovisionnement. Notre article [savon noir en vrac ou prêt à la vente](/blog/bulk-vs-retail-ready-black-soap) vous aidera si vous souhaitez aussi vendre des pots à l'accueil.",
    },
    {
      t: "p",
      text: "Des échantillons de 250–500 g sont disponibles sur demande, conditions confirmées dans votre devis, ce qui suffit pour former les praticiens et mener une partie de l'essai. [Contactez-nous](/contact) en indiquant votre volume de soins et les formulations envisagées.",
    },
  ],
  faq: [
    {
      q: "Puis-je proposer le savon noir à la vente en plus de l'utiliser en cabine ?",
      a: "Oui. Beaucoup de spas utilisent des seaux en vrac en cabine et vendent la même formulation en pots prêts à la vente, ce qui permet aux clients de reproduire le rituel chez eux. Les pots peuvent aussi être commandés sous votre propre marque, en marque blanche.",
    },
    {
      q: "Les praticiens doivent-ils porter des gants pour appliquer le savon noir ?",
      a: "Cela relève de votre propre politique d'hygiène. Quel que soit votre choix, portionnez le savon avec une spatule propre avant l'application, afin que les mains ne touchent jamais le seau en vrac.",
    },
    {
      q: "Le savon s'altère-t-il si le seau est exposé à la vapeur ?",
      a: "L'eau qui pénètre dans le seau peut modifier la texture et augmente le risque de contamination microbienne : c'est pourquoi le seau doit rester fermé et hors de la zone humide. Jetez tout produit visiblement altéré et notez le numéro de lot.",
    },
  ],
  sources: [
    {
      label: "Microbiological Safety and Cosmetics (U.S. FDA)",
      url: "https://www.fda.gov/cosmetics/potential-contaminants-cosmetics/microbiological-safety-and-cosmetics",
    },
    {
      label: "Use cosmetics safely (Santé Canada)",
      url: "https://www.canada.ca/en/health-canada/services/cosmetics/cosmetics-safety.html",
    },
  ],
  cta: {
    title: "Approvisionnez la cabine de votre hammam",
    text: "Indiquez-nous votre volume de soins et vos formulations préférées. Nous confirmerons par écrit les tailles de seaux, les conditions d'échantillonnage et le délai de préparation dans un devis.",
    label: "Demander un devis en gros",
    href: "/bulk-order",
  },
};

export default article;
