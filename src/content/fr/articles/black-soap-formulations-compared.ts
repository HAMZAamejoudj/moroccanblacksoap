import type { ArticleContent } from '../../types';

const article: ArticleContent = {
  slug: 'black-soap-formulations-compared',
  category: 'knowledge',
  "metaTitle": "Quel savon noir marocain pour votre activité ?",
  title: 'Nature, eucalyptus, argan, floral ou rhassoul : quel savon noir pour votre activité ?',
  description:
    "Comparez cinq savons noirs marocains — nature, eucalyptus, argan, rose et fleur d’oranger, rhassoul — par arôme, texture, usage et positionnement.",
  excerpt:
    "Cinq savons noirs, une même base d'olive. Comment la qualité nature se compare aux versions eucalyptus, argan, florale et rhassoul — et laquelle choisir pour un spa, une boutique ou une marque.",
  image: '/image/about-range.webp',
  imageAlt: "Cinq pots de savon noir marocain aux parfums différents sur une étagère en bois, avec herbes et pétales",
  date: '2026-12-10',
  relatedProducts: ['natural-beldi-soap', 'eucalyptus-black-soap', 'rhassoul-black-soap'],
  relatedArticles: ['hammam-products-for-professional-spas', 'private-label-black-soap-launch-guide', 'what-is-moroccan-black-soap'],
  body: [
    {
      t: 'p',
      text: "En bref : choisissez le **savon beldi nature** pour une offre traditionnelle ou sans parfum, l'**eucalyptus** pour les salles de vapeur et les soins spa « fraîcheur », l'**huile d'argan** pour la vente premium et les cadeaux, la **rose et fleur d'oranger** pour les gammes cadeaux florales et les boutiques, et le **rhassoul** pour les rituels autour de l'argile. Les cinq partagent la même base de savon à l'olive et nettoient donc de la même façon ; la différence tient au parfum, à la texture et à l'histoire que vous racontez.",
    },
    { t: 'h2', id: 'same-base', text: 'Une base, cinq finitions' },
    {
      t: 'p',
      text: "Chaque savon de notre gamme part du même savon de potassium à l'huile et à la pulpe d'olive. Un seul ingrédient est ensuite ajouté. La qualité reste ainsi homogène dans toute la gamme et le choix est plus clair : vous ne choisissez pas tant entre des savons différents qu'entre différentes expériences d'un même savon.",
    },
    { t: 'h2', id: 'comparison', text: 'Tableau comparatif' },
    {
      t: 'table',
      head: ['Formulation', 'Ajout', 'Arôme', 'Texture', 'Idéal pour'],
      rows: [
        ['Beldi nature', 'Aucun', "Olive douce", 'Pâte lisse', 'Hammams traditionnels, formulateurs, gammes sans parfum'],
        ['Eucalyptus', "Huile essentielle d'eucalyptus", 'Frais, camphré', 'Pâte lisse', 'Salles de vapeur, soins spa « fraîcheur » ou signature'],
        ["Huile d'argan", "Huile d'argan", 'Olive, légère note de noisette', 'Pâte lisse', 'Vente premium, coffrets cadeaux, revente en spa'],
        ["Rose et fleur d'oranger", 'Parfum floral', "Rose et fleur d'oranger", 'Pâte lisse', 'Gammes cadeaux, boutiques et saisonnières'],
        ['Rhassoul', 'Argile rhassoul', 'Olive et minéral', 'Pâte plus dense', "Rituels à l'argile, gammes à thème minéral"],
      ],
    },
    { t: 'h2', id: 'natural-vs-eucalyptus', text: 'Nature ou eucalyptus : le choix le plus courant' },
    {
      t: 'p',
      text: "La plupart des spas commencent par ces deux-là. Le [savon beldi nature](/products/natural-beldi-soap) est la référence authentique : sans parfum ajouté, adapté aux clients qui évitent les fragrances, et base évidente pour qui souhaite formuler. Le [savon noir à l'eucalyptus](/products/eucalyptus-black-soap) ajoute un parfum frais qui s'épanouit dans la vapeur et donne à un second soin une identité distincte.",
    },
    {
      t: 'ul',
      items: [
        "Choisissez **nature** si votre carte, votre marque ou votre marché met l'accent sur la tradition, la simplicité ou les produits sans parfum.",
        "Choisissez **eucalyptus** si vous voulez une signature sensorielle pour une salle de vapeur ou une carte bien-être.",
        "Proposez **les deux** si vous avez plus d'un soin hammam — le contraste est facile à comprendre pour les clients.",
      ],
    },
    {
      t: 'note',
      title: "Le parfum change l'expérience, pas le nettoyage",
      text: "L'eucalyptus, les notes florales et l'huile d'argan ne rendent pas le savon « plus fort » ni « plus efficace ». Évitez les allégations attribuant des bienfaits cutanés spécifiques à un ajout, sauf si vous pouvez les justifier.",
    },
    { t: 'h2', id: 'argan', text: "Huile d'argan : pour un positionnement premium" },
    {
      t: 'p',
      text: "Le [savon noir à l'huile d'argan](/products/argan-oil-black-soap) réunit dans un même pot les deux ingrédients de beauté les plus connus du Maroc. C'est un excellent produit de vente et de cadeau, et un partenaire naturel d'une huile d'argan vendue séparément dans les coffrets hammam. Si votre étiquette mentionne le pourcentage d'huile d'argan ou un statut biologique, assurez-vous que les documents du fournisseur le justifient.",
    },
    { t: 'h2', id: 'floral', text: "Rose et fleur d'oranger : pour les cadeaux et les boutiques" },
    {
      t: 'p',
      text: "Le [savon noir floral](/products/rose-orange-blossom-black-soap) est le plus orienté vente au détail. Il convient aux coffrets cadeaux, aux cadeaux d'accueil en hôtellerie et aux boutiques qui vendent déjà des produits à la rose ou à la fleur d'oranger. C'est le moins adapté à un positionnement sans parfum, et des allergènes de parfum peuvent devoir figurer sur votre étiquette.",
    },
    { t: 'h2', id: 'rhassoul', text: "Rhassoul : pour les rituels à l'argile" },
    {
      t: 'p',
      text: "Le [savon noir au rhassoul](/products/rhassoul-black-soap) associe deux ingrédients du hammam. L'argile rend la pâte plus dense et plus terreuse ; elle demande un rinçage soigneux. Il convient aux spas qui construisent un rituel centré sur l'argile et aux marques à l'univers minéral — décrit honnêtement, sans promesse « détox ».",
    },
    { t: 'h2', id: 'by-business', text: "Recommandations par type d'activité" },
    {
      t: 'table',
      head: ['Activité', 'Commencer par', 'Ajouter ensuite'],
      rows: [
        ['Hammam traditionnel', 'Beldi nature (seaux en vrac)', 'Eucalyptus'],
        ['Hôtel ou day spa', 'Nature + eucalyptus', 'Rhassoul pour un rituel signature'],
        ['Distributeur beauté / e-commerce', "Huile d'argan ou nature (pots)", 'Floral pour les saisons cadeaux'],
        ['Marque en marque blanche', "Un savon phare (nature ou argan)", 'Un second parfum une fois le premier bien vendu'],
        ['Formulateur', 'Beldi nature (en vrac)', 'Formulation sur mesure si nécessaire'],
      ],
    },
    { t: 'h2', id: 'testing', text: 'Testez avant de décider' },
    {
      t: 'p',
      text: "Commandez des échantillons de deux ou trois formulations et utilisez-les en conditions réelles — dans votre salle de vapeur, avec vos praticiens ou auprès de quelques clients. Comparez le parfum à la chaleur, la texture, le rinçage et les retours. Construisez ensuite votre gamme. Si aucune ne convient, notre [service de formulation sur mesure](/products/custom-formulations) peut adapter la base pour un projet en marque blanche.",
    },
  ],
  faq: [
    { q: 'Quel savon noir convient le mieux aux peaux sensibles ?', a: "Aucun savon ne peut être garanti pour toutes les peaux sensibles. La qualité nature non parfumée évite les ingrédients parfumants, ce qui en fait le choix le plus prudent. Faites d'abord un test sur une petite zone." },
    { q: 'Puis-je mélanger plusieurs formulations dans une commande ?', a: 'Oui. Chaque savon est conditionné et étiqueté séparément avec son propre numéro de lot, et les quantités sont regroupées dans une même expédition.' },
    { q: "D'autres formulations sont-elles disponibles ?", a: "Outre ces cinq savons, notre gamme comprend le [savon noir vert classique](/products/green-black-soap), le [savon noir à l’aker fassi](/products/aker-fassi-black-soap) et le [savon noir à la nila](/products/nila-black-soap). D'autres parfums ou ajouts sont possibles en formulation sur mesure pour la marque blanche, sur devis par projet." },
  ],
  cta: {
    title: 'Comparez-les vous-même',
    text: 'Demandez des échantillons de deux ou trois formulations et testez-les en conditions réelles.',
    label: 'Demander des échantillons',
    href: '/contact',
  },
};

export default article;
