import type { ArticleContent } from '../../types';

const article: ArticleContent = {
  slug: "black-soap-quality-documentation-guide",
  category: "quality",
  "metaTitle": "Qualité et documents du savon noir : guide acheteur",
  title: "Comment évaluer la qualité et la documentation d'un savon noir marocain",
  description:
    "Protocole acheteur pour évaluer échantillons et documents de savon noir marocain : COA, FDS, fiche technique et INCI, origine, certifications, traçabilité.",
  excerpt:
    "Comment les acheteurs professionnels testent les échantillons de savon noir, lisent un COA, une FDS et une fiche technique, vérifient les certificats et fixent des critères d'acceptation pour chaque livraison.",
  image: "/image/about-production-fill.webp",
  imageAlt:
    "Mains gantées transférant à la cuillère une pâte de savon noir brun olive foncé d'un seau en vrac vers un pot étiqueté posé sur une balance numérique, avec des pots vides alignés à l'arrière",
  date: "2026-12-10",
  relatedProducts: ["natural-beldi-soap", "custom-formulations"],
  relatedArticles: [
    "choose-moroccan-black-soap-supplier",
    "what-is-moroccan-black-soap",
    "private-label-black-soap-launch-guide",
  ],
  body: [
    {
      t: "p",
      text: "L'évaluation d'un savon noir marocain se mène sur deux plans parallèles : le comportement de la pâte elle-même sur le plan de travail, et ce que les documents prouvent sur le lot que vous recevrez. Un bon échantillon accompagné de documents faibles est un risque ; des documents parfaits pour un lot qui ne correspond pas à l'échantillon aussi. Ce guide propose un protocole d'échantillonnage reproductible, explique ce qu'il faut regarder dans un COA, une FDS, une fiche technique et un certificat d'origine, montre comment vérifier les certifications, et se termine par une check-list d'acceptation que vous pouvez adapter à votre contrôle à réception.",
    },

    { t: "h2", text: "Un protocole d'évaluation des échantillons", id: "sample-protocol" },
    {
      t: "p",
      text: "Demandez des échantillons (nous fournissons 250–500 g sur demande, conditions confirmées dans votre devis) et, si possible, deux lots différents de la même formulation. Comparer deux lots vous en apprend davantage sur la régularité qu'un pot isolé. Notez le numéro de lot de chaque échantillon avant de l'ouvrir.",
    },
    { t: "h3", text: "Contrôles à température ambiante" },
    {
      t: "ul",
      items: [
        "**Aspect et couleur :** le savon beldi est une pâte souple et brillante, généralement brun olive foncé à presque noir. Une certaine variation entre lots d'huile d'olive est normale ; consignez-la plutôt que de rejeter d'emblée.",
        "**Texture et étalement :** prélevez une spatule de pâte et étalez-la sur le dos d'une main gantée. Elle doit s'étaler de façon lisse, sans grains (sauf si la formulation contient de l'argile) ni grumeaux durs.",
        "**Odeur :** une version nature présente une odeur caractéristique de savon à l'olive ; les versions parfumées doivent sentir les ajouts déclarés. Notez toute note rance, aigre ou de type solvant anormalement forte.",
        "**Séparation :** recherchez du liquide en surface ou sur les bords du pot, des traînées huileuses ou une croûte sèche. Un peu d'humidité en surface après le transport peut se produire ; une séparation marquée doit être discutée avec le fournisseur.",
      ],
    },
    { t: "h3", text: "Contrôles à l'usage" },
    {
      t: "ul",
      items: [
        "**Comportement dans l'eau chaude :** frottez une petite quantité entre des mains mouillées. Elle doit s'assouplir rapidement et produire une mousse glissante et peu abondante, typique d'un savon de potassium.",
        "**Rinçage :** elle doit partir à l'eau chaude sans laisser de film épais.",
        "**Comparaison des lots :** testez les deux lots côte à côte avec la même quantité, la même température d'eau et le même testeur. Consignez les résultats dans un court tableau pour que votre équipe achats et vos praticiens utilisent le même vocabulaire.",
      ],
    },
    {
      t: "p",
      text: "Conservez une partie de chaque échantillon approuvé, scellée et étiquetée, comme référence pour les livraisons futures.",
    },

    { t: "h2", text: "Lire le certificat d'analyse (COA)", id: "coa" },
    {
      t: "p",
      text: "Un COA présente les résultats d'analyse d'un lot précis. Il n'est utile que si vous pouvez le relier à la marchandise reçue.",
    },
    {
      t: "ul",
      items: [
        "**Numéro de lot** correspondant à l'étiquette du seau ou du pot, ainsi que le nom du produit et la date d'analyse.",
        "**Paramètres** tels que l'aspect, la couleur, l'odeur, le pH et la teneur en eau ou en matière sèche ; certains COA incluent des dénombrements microbiologiques.",
        "**Limites de spécification à côté des résultats.** Un COA ne présentant que des résultats, sans plage d'acceptation, ne vous dit pas si le lot est conforme.",
        "**Références des méthodes** le cas échéant, et identité de l'opérateur (laboratoire interne ou externe).",
        "**Validation** avec un nom ou une fonction et une date.",
      ],
    },
    {
      t: "p",
      text: "Attendez-vous à un pH alcalin, comme pour tout vrai savon ; la valeur du COA doit se situer dans la plage fixée par la spécification. Si votre évaluateur de la sécurité a besoin de données microbiologiques, demandez avant de commander si elles sont incluses ou si votre lot peut être analysé.",
    },

    { t: "h2", text: "Fiche de données de sécurité (FDS)", id: "sds" },
    {
      t: "p",
      text: "La FDS est un document destiné au milieu professionnel, rédigé pour les personnes qui stockent, manipulent et transportent la matière, et non pour les consommateurs. Elle suit un format standard en 16 rubriques : identification, dangers, composition, premiers secours, lutte contre l'incendie, dispersion accidentelle, manipulation et stockage, contrôle de l'exposition, propriétés physiques et chimiques, stabilité, toxicologie, écologie, élimination, transport, informations réglementaires et autres informations. Vérifiez que le nom du produit et les coordonnées du fournisseur correspondent, que la date de révision est récente, et que les rubriques 7 (manipulation et stockage) et 8 (contrôle de l'exposition) sont applicables dans votre entrepôt ou votre spa.",
    },

    { t: "h2", text: "Fiche technique et INCI", id: "tds-inci" },
    {
      t: "p",
      text: "La fiche technique (TDS), ou spécification produit, décrit le produit de manière générale : description, aspect, paramètres types avec leurs plages, durée de conservation, conditions de stockage, conditionnement et liste des ingrédients INCI. C'est le document dont vous vous servez pour rédiger une étiquette.",
    },
    {
      t: "p",
      text: "Les dénominations INCI suivent des conventions établies. L'huile d'olive saponifiée dans un savon de potassium, par exemple, est couramment déclarée sous le nom **Potassium Olivate**, et l'huile d'argan sous **Argania Spinosa Kernel Oil**. L'orthographe et l'ordre des ingrédients varient selon la formulation réelle : la fiche technique du fournisseur fait donc foi pour le produit que vous achetez. La base de données CosIng de la Commission européenne est utile pour vérifier l'orthographe d'une dénomination INCI, mais elle n'a qu'une valeur informative : la présence d'un nom dans cette base ne signifie pas qu'un ingrédient est autorisé pour un usage donné.",
    },

    { t: "h2", text: "Certificat d'origine", id: "certificate-of-origin" },
    {
      t: "p",
      text: "Le certificat d'origine est un document commercial destiné aux douanes. Il indique où la marchandise a été produite et est généralement rattaché à une expédition et à une facture précises. Il peut avoir une incidence sur les droits de douane et le traitement tarifaire préférentiel. Ce n'est pas un document qualité et il ne dit rien de la composition du savon.",
    },

    { t: "h2", text: "Certifications et documents : la différence", id: "certifications" },
    {
      t: "p",
      text: "Des documents comme le COA et la FDS décrivent un produit ou un lot. Les certifications sont délivrées par un tiers à un opérateur nommément désigné, pour un périmètre défini. Toute certification revendiquée doit être vérifiée :",
    },
    {
      t: "ul",
      items: [
        "Un certificat biologique comporte un **titulaire**, un **numéro de certificat**, un **périmètre** listant les produits ou activités couverts, un **organisme émetteur** et une **date d'expiration ou de validité**. Vérifiez que le titulaire est bien l'entreprise auprès de laquelle vous achetez et que le savon noir entre dans le périmètre.",
        "Vérifiez le certificat dans la base de données publique de l'organisme certificateur ou en le contactant directement, et pas seulement à partir d'un PDF envoyé par e-mail.",
        "Une **déclaration BPF** faisant référence à l'ISO 22716 renvoie à des lignes directrices pour la production, le contrôle, le stockage et l'expédition des cosmétiques. Demandez s'il s'agit d'une auto-déclaration ou d'un certificat issu d'un audit, et par qui.",
        "**L'enregistrement d'un site auprès de la FDA n'est pas une approbation du produit.** La FDA indique que l'enregistrement et le référencement ne constituent pas un programme d'approbation et qu'un numéro d'enregistrement ne signifie pas que la FDA a approuvé le site ou ses produits.",
      ],
    },
    {
      t: "p",
      text: "Nous fournissons sur demande le COA, la FDS, la fiche technique avec INCI et le certificat d'origine. Nous n'affichons sur ce site aucune certification qui n'ait été vérifiée (titulaire, numéro, périmètre et date d'expiration).",
    },

    { t: "h2", text: "Traçabilité des lots et échantillons conservés", id: "traceability" },
    {
      t: "p",
      text: "Chaque contenant reçu doit porter un numéro de lot correspondant au COA et aux documents de livraison. De votre côté, enregistrez le numéro de lot à la réception, puis à nouveau à l'ouverture ou au transvasement d'un seau. Conservez un échantillon de chaque lot entrant au moins pendant la durée de conservation du produit, afin de pouvoir comparer toute réclamation client à une matière intacte. Demandez à votre fournisseur s'il conserve lui aussi des échantillons et dans quel délai il peut répondre à une question portant sur un lot précis.",
    },

    { t: "h2", text: "Stockage et durée de conservation", id: "storage-shelf-life" },
    {
      t: "p",
      text: "La durée de conservation est indiquée sur la fiche technique et, pour les pots destinés à la vente, sur l'étiquette. Pour que le produit la respecte : gardez les contenants fermés, stockez-les dans un endroit frais et sec, à l'abri de la chaleur directe et du soleil, utilisez des ustensiles propres et secs, et n'ajoutez jamais d'eau dans le pot ou le seau. Un stockage chaud et humide et l'ajout d'eau sont des voies reconnues de prolifération microbienne dans les cosmétiques. Utilisez d'abord les lots les plus anciens.",
    },

    { t: "h2", text: "Check-list d'acceptation de l'acheteur", id: "acceptance-checklist" },
    {
      t: "table",
      head: ["Contrôle", "Accepter si", "Consigner"],
      rows: [
        ["Emballage", "Contenants scellés, intacts, couvercles en bon état", "Photos de tout dommage"],
        ["Étiquetage", "Nom du produit, poids net et numéro de lot lisibles", "Numéros de lot reçus"],
        ["Documents", "Le lot du COA correspond aux contenants ; fiche technique et FDS à jour", "Références des documents"],
        ["Résultats du COA", "Tous les résultats dans les limites de spécification", "Valeurs limites éventuelles"],
        ["Aspect et odeur", "Conformes à l'échantillon de référence approuvé", "Notes par rapport à la référence"],
        ["Texture", "Lisse, facile à étaler, sans séparation marquée", "Notes par rapport à la référence"],
        ["Test d'usage", "S'assouplit dans l'eau chaude, se rince proprement", "Testeur et date"],
        ["Échantillon conservé", "Prélevé et stocké", "Emplacement et date"],
      ],
      caption: "Adaptez les critères à votre propre spécification et à votre système qualité",
    },
    {
      t: "p",
      text: "Si vous comparez encore des fournisseurs, notre guide pour [choisir un fournisseur de savon noir marocain](/blog/choose-moroccan-black-soap-supplier) traite de l'aspect commercial, et [qu'est-ce que le savon noir marocain](/blog/what-is-moroccan-black-soap) présente le produit lui-même. Pour un produit précis, demandez les documents du [savon beldi nature](/products/natural-beldi-soap) ou renseignez-vous sur les [formulations sur mesure](/products/custom-formulations) via notre page [contact](/contact).",
    },
  ],
  faq: [
    {
      q: "Puis-je obtenir le COA avant de passer commande ?",
      a: "Vous pouvez demander un COA représentatif et la fiche technique au stade du devis pour vérifier les paramètres et les limites. Avant l'expédition, demandez le COA du lot attribué à votre commande et vérifiez que son numéro de lot correspond aux contenants reçus.",
    },
    {
      q: "Pourquoi la couleur diffère-t-elle légèrement entre deux lots ?",
      a: "Le savon noir est fabriqué à partir d'huile d'olive, qui varie naturellement d'une récolte à l'autre. De légers écarts de couleur sont attendus ; convenez avec votre fournisseur de la plage acceptable et servez-vous de votre échantillon de référence conservé pour en juger.",
    },
    {
      q: "Un COA établi par un laboratoire externe vaut-il mieux qu'un COA interne ?",
      a: "Pas automatiquement. L'essentiel est que la méthode, les limites et le lot soient clairs. Pour des paramètres précis exigés par votre évaluateur de la sécurité ou votre client, vous pouvez demander une analyse externe et convenir de qui la prend en charge.",
    },
  ],
  sources: [
    {
      label: "Règlement (CE) n° 1223/2009 du Parlement européen et du Conseil relatif aux produits cosmétiques (EUR-Lex)",
      url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32009R1223",
    },
    {
      label: "ISO 22716:2007 Cosmétiques — Bonnes pratiques de fabrication (BPF) (ISO)",
      url: "https://www.iso.org/standard/36437.html",
    },
    {
      label: "CosIng : base de données des ingrédients cosmétiques (Commission européenne)",
      url: "https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-ingredient-database_en",
    },
    {
      label: "Registration and listing of cosmetic product facilities and products (U.S. FDA)",
      url: "https://www.fda.gov/cosmetics/registration-listing-cosmetic-product-facilities-and-products",
    },
    {
      label: "Microbiological Safety and Cosmetics (U.S. FDA)",
      url: "https://www.fda.gov/cosmetics/potential-contaminants-cosmetics/microbiological-safety-and-cosmetics",
    },
  ],
  cta: {
    title: "Demandez la documentation produit",
    text: "Demandez le COA, la FDS, la fiche technique avec INCI et le certificat d'origine des formulations que vous évaluez, ainsi que des échantillons.",
    label: "Demander la documentation produit",
    href: "/contact",
  },
};

export default article;
