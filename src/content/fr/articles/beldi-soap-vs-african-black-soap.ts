import type { ArticleContent } from '../../types';

const article: ArticleContent = {
  slug: 'beldi-soap-vs-african-black-soap',
  category: 'knowledge',
  "metaTitle": "Savon beldi ou savon noir africain : les différences",
  title: 'Savon beldi marocain ou savon noir africain : comprendre les différences',
  description:
    "Savon noir marocain (beldi) ou savon noir africain : même nom, mais huiles, alcali, texture et usage différents. Comparatif pour acheteurs, spas, marques.",
  excerpt:
    "Même nom, savons différents. Ce qui distingue la pâte beldi marocaine du savon noir d'Afrique de l'Ouest en matière d'ingrédients, de forme, d'usage et d'étiquetage — et pourquoi c'est important pour les acheteurs.",
  image: '/image/home-beldi-soap-jar.webp',
  imageAlt: "Pâte de savon beldi marocain brillante coulant d'une cuillère en bois dans un pot",
  date: '2026-12-10',
  relatedProducts: ['natural-beldi-soap', 'argan-oil-black-soap'],
  relatedArticles: ['what-is-moroccan-black-soap', 'black-soap-marketing-claims-guide', 'choose-moroccan-black-soap-supplier'],
  body: [
    {
      t: 'p',
      text: "Le savon beldi marocain et le savon noir africain sont deux produits différents. Le savon noir marocain est une pâte souple fabriquée à partir d'huile d'olive et de pulpe d'olive avec de l'hydroxyde de potassium, utilisée au hammam avant le gant kessa. Le savon noir d'Afrique de l'Ouest est généralement un savon solide ou friable, fabriqué à partir de cendres de végétaux comme les peaux de plantain ou les cabosses de cacao, associées à des huiles telles que l'huile de palmiste, de coco ou le beurre de karité. Leur fabrication, leur usage et leur étiquetage diffèrent.",
    },
    { t: 'h2', id: 'why-confusion', text: 'Pourquoi les confond-on ?' },
    {
      t: 'p',
      text: "Tous deux sont foncés, tous deux sont traditionnels, et tous deux sont vendus en anglais sous le nom de « black soap ». Les places de marché et les résultats de recherche les mélangent allègrement, et certaines fiches produit empruntent les allégations de l'un pour vendre l'autre. Pour un acheteur, la première question est donc simple : de quel savon s'agit-il ?",
    },
    { t: 'h2', id: 'side-by-side', text: 'Comparatif côte à côte' },
    {
      t: 'table',
      head: ['', 'Savon beldi marocain', "Savon noir d'Afrique de l'Ouest"],
      rows: [
        ['Région', "Maroc (Afrique du Nord)", "Ghana, Nigeria et pays voisins (Afrique de l'Ouest)"],
        ['Noms locaux', 'Sabon beldi, savon noir', 'Alata samina, ose dudu, entre autres'],
        ['Principales matières grasses', "Huile d'olive et pulpe d'olive", 'Variables : huile de palmiste, huile de coco, beurre de karité, beurre de cacao'],
        ['Alcali', 'Hydroxyde de potassium', 'Traditionnellement, une lessive obtenue à partir de cendres végétales'],
        ['Forme', 'Pâte souple et brillante', 'Pain solide, souvent friable et irrégulier, ou savon en vrac'],
        ['Couleur', 'Brun ambré foncé à presque noir', 'Brun clair à foncé, parfois marbré'],
        ['Usage type', 'Nettoyage du corps au hammam, avant le gant kessa', 'Toilette quotidienne du corps, des mains et souvent du visage'],
        ['Conditionnement', 'Pots et seaux', 'Pains ou blocs emballés'],
      ],
    },
    { t: 'h2', id: 'chemistry', text: 'La chimie en termes simples' },
    {
      t: 'p',
      text: "Tous les savons sont obtenus en faisant réagir des matières grasses avec un alcali. L'alcali et les matières grasses déterminent le résultat :",
    },
    {
      t: 'ul',
      items: [
        '**Les savons de potassium** (savon noir marocain) restent souples, en pâte.',
        "**Les savons à base de cendres** (savon noir africain) utilisent un alcali extrait de matières végétales brûlées ; le résultat est plus ferme et sa composition varie selon les plantes et les huiles employées.",
        "**L'huile d'olive** donne au savon marocain sa mousse lente et peu abondante ; **les huiles de coco et de palmiste** de nombreux savons africains produisent davantage de mousse.",
      ],
    },
    {
      t: 'p',
      text: "Ce sont tous deux de vrais savons, donc alcalins. Aucun n'est « à pH neutre », quoi qu'en disent certaines étiquettes.",
    },
    { t: 'h2', id: 'use', text: "L'usage de chacun" },
    {
      t: 'p',
      text: "Le savon noir marocain est un produit rituel : il s'applique sur la peau chaude et humide dans la vapeur, pose quelques minutes, se rince, puis laisse place au gant kessa (voir notre [guide du hammam](/blog/how-to-use-moroccan-black-soap-hammam)). Le savon noir africain s'utilise généralement comme n'importe quel savon — on le fait mousser avec de l'eau puis on rince — et il est souvent vendu pour le visage autant que pour le corps.",
    },
    { t: 'h2', id: 'buyers', text: 'Ce que cela implique pour les acheteurs et les marques' },
    { t: 'h3', text: 'Décrire le bon produit' },
    {
      t: 'p',
      text: "Si vous vendez du savon noir marocain, décrivez-le comme une pâte de savon à l'huile d'olive originaire du Maroc. N'empruntez pas les descriptions — ni les allégations — rédigées pour le savon noir africain, et inversement. Votre liste INCI, établie à partir de la fiche technique du fournisseur, doit correspondre au produit que vous vendez réellement.",
    },
    { t: 'h3', text: 'Vérifier soigneusement les allégations' },
    {
      t: 'p',
      text: "Les deux savons attirent en ligne des allégations exagérées, de la « détox » à la guérison de l'acné ou de l'eczéma. Elles ne sont étayées pour aucun des deux produits et donneraient à un cosmétique l'apparence d'un médicament. Notre [guide des allégations](/blog/black-soap-marketing-claims-guide) propose des formulations plus sûres.",
    },
    { t: 'h3', text: 'Poser les bonnes questions au fournisseur' },
    {
      t: 'ul',
      items: [
        'Quelles huiles et quel alcali sont utilisés ?',
        "Le produit est-il une pâte ou un pain ?",
        "Pouvez-vous envoyer une fiche technique avec la déclaration INCI et un certificat d'analyse (COA) du lot ?",
        "Où est-il fabriqué, et pouvez-vous émettre un certificat d'origine ?",
      ],
    },
    { t: 'h2', id: 'which', text: 'Lequel vous convient ?' },
    {
      t: 'p',
      text: "Choisissez le savon beldi marocain si vous construisez un soin hammam, une gamme de vente à thème marocain ou un produit autour du rituel de la kessa. Le savon noir africain trouve sa place dans des gammes axées sur l'héritage ouest-africain et les pains de toilette quotidienne. Les deux peuvent cohabiter dans une même boutique — sous leur nom exact.",
    },
    {
      t: 'p',
      text: "Nous fournissons uniquement du savon noir marocain. Commencez par notre [savon beldi nature](/products/natural-beldi-soap) ou parcourez [tous nos savons noirs](/products).",
    },
  ],
  faq: [
    { q: 'Le savon noir africain est-il plus fort que le savon noir marocain ?', a: "Ce sont des produits différents ; leur « force » dépend de la composition de chaque savon. Tous deux sont alcalins. Choisissez selon l'usage prévu et testez sur une petite zone." },
    { q: 'Puis-je appeler le savon noir marocain « savon noir africain » ?', a: "Le Maroc est en Afrique, mais l'expression « savon noir africain » désigne généralement le produit d'Afrique de l'Ouest. L'employer pour le savon beldi crée de la confusion chez les clients. Utilisez « savon noir marocain » ou « savon beldi »." },
    { q: 'Ont-ils la même odeur ?', a: "Non. Le savon beldi non parfumé a une légère odeur d'olive ; le savon noir africain présente souvent une note terreuse et fumée due aux cendres et aux huiles utilisées." },
  ],
  cta: {
    title: 'Approvisionnez-vous en authentique savon noir marocain',
    text: 'Seaux en vrac à partir de 5 kg ou pots en marque blanche à partir de 50 pièces, documents techniques sur demande.',
    label: 'Demander un devis en gros',
    href: '/contact',
  },
};

export default article;
