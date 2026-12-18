import type { ArticleContent } from '../../types';

const article: ArticleContent = {
  slug: "what-is-moroccan-black-soap",
  category: "knowledge",
  "metaTitle": "Was ist marokkanische schwarze Seife? Herkunft & Nutzung",
  title: "Was ist marokkanische schwarze Seife? Herkunft, Inhaltsstoffe und traditionelle Anwendung",
  description:
    "Marokkanische schwarze Seife (Beldi-Seife) erklärt: Herstellung aus Olivenöl und Olivenmus, pastöse Textur, Anwendung im Hamam und Qualitätsmerkmale.",
  excerpt:
    "Eine weiche Olivenöl-Seifenpaste im Mittelpunkt des marokkanischen Hamams. Hier erfahren Sie, woraus sie besteht, warum sie so aussieht und wie sie traditionell angewendet wird.",
  image: "/image/home-olive-ingredients.webp",
  imageAlt: "Tonschalen mit schwarzen Oliven, Olivenöl und schwarzer Seifenpaste auf einem rustikalen Holztisch",
  date: "2026-12-10",
  relatedProducts: ["natural-beldi-soap", "eucalyptus-black-soap", "rhassoul-black-soap"],
  relatedArticles: ["beldi-soap-vs-african-black-soap", "how-to-use-moroccan-black-soap-hammam", "black-soap-quality-documentation-guide"],
  body: [
    {
      t: "p",
      text: "Marokkanische schwarze Seife ist eine weiche Seifenpaste, die durch Verseifung von Olivenöl und Olivenmus mit Kaliumhydroxid entsteht. In Marokko heißt sie **Sabon Beldi** („traditionelle“ oder „einheimische“ Seife), auf Französisch **Savon noir**. Dunkelbraun bis fast schwarz, glänzend und dickflüssig, wird sie im Hamam zur Reinigung des Körpers verwendet, bevor die Haut mit dem Kessa-Handschuh gepeelt wird.",
    },
    {
      t: "p",
      text: "Das Produkt ist einfach, doch die Details – die Öle, die Lauge, die Reifezeit – erklären, warum es sich so anders verhält als ein Seifenstück und warum die Qualität von Lieferant zu Lieferant so stark schwankt.",
    },
    { t: "h2", id: "names", text: "Ein Produkt, viele Namen" },
    {
      t: "p",
      text: "Einkäufer begegnen dieser Seife unter vielen Namen: marokkanische schwarze Seife, Beldi-Seife, schwarze Beldi-Seife, Savon noir marocain, Sabon Beldi oder auf Arabisch الصابون البلدي. Gemeint ist stets dieselbe Produktart – eine weiche Kaliseife auf Olivenölbasis. „Beldi“ bedeutet schlicht traditionell oder einheimisch, im Gegensatz zu importiert oder industriell.",
    },
    {
      t: "p",
      text: "Der Name sorgt häufig für eine Verwechslung: **Afrikanische schwarze Seife** aus Westafrika ist ein anderes Produkt, meist eine feste Seife aus Pflanzenasche und Palm- oder Sheaöl. Wir vergleichen beide in [Beldi-Seife vs. afrikanische schwarze Seife](/blog/beldi-soap-vs-african-black-soap).",
    },
    { t: "h2", id: "ingredients", text: "Woraus sie besteht" },
    { t: "p", text: "Traditionelle marokkanische schwarze Seife hat eine kurze Zutatenliste:" },
    {
      t: "ul",
      items: [
        "**Olivenöl** – der wichtigste Fettrohstoff. Olivenölseifen haben im Mittelmeerraum eine lange Geschichte.",
        "**Olivenmus** – eingeweichte schwarze Oliven, die zur dunklen Farbe und zum charakteristischen Geruch beitragen.",
        "**Kaliumhydroxid** – die Lauge, die Öl in Seife verwandelt. Sie wird bei der Reaktion verbraucht; in einer korrekt hergestellten Seife liegt sie nicht mehr als freies Alkali vor.",
        "**Wasser** – notwendig für die Reaktion und Bestandteil der fertigen Paste.",
      ],
    },
    {
      t: "p",
      text: "Parfümierte und angereicherte Varianten ergänzen diese Basis um einen weiteren Bestandteil – ein ätherisches Öl wie Eukalyptus, Arganöl, einen Blütenduft oder Rhassoul (Ghassoul). Auf einem Kosmetiketikett wird die Seifenbasis in der Regel mit INCI-Bezeichnungen wie Potassium Olivate angegeben; maßgeblich für jedes Produkt ist die Deklaration im technischen Datenblatt des Lieferanten.",
    },
    {
      t: "note",
      title: "Warum „Kalium“ den Unterschied macht",
      text: "Mit Natriumhydroxid hergestellte Seifen werden zu festen Stücken. Mit Kaliumhydroxid hergestellte Seifen bleiben weich. Allein diese Wahl der Lauge erklärt, warum Beldi-Seife eine Paste ist, die man aus dem Tiegel entnimmt.",
    },
    { t: "h2", id: "how-made", text: "Wie sie hergestellt wird" },
    {
      t: "p",
      text: "Die traditionelle Herstellung braucht Zeit. Öle und Olivenmus werden mit der Laugenlösung erhitzt und gerührt, bis die Verseifung abgeschlossen ist. Danach ruht und reift die Seife, bis eine glatte, homogene Paste entstanden ist. Die Hersteller beurteilen die Reife anhand von Textur, Farbe und dem Fehlen von abgesondertem Öl oder Wasser.",
    },
    {
      t: "p",
      text: "Abkürzungen zeigen sich im fertigen Produkt: eine wässrige oder flüssige Paste, Öl auf der Oberfläche, ein scharfer Geruch oder ein starkes Parfüm, das die Basis überdecken soll. Deshalb prüfen professionelle Einkäufer [Muster und Dokumente](/blog/black-soap-quality-documentation-guide), bevor sie größere Mengen bestellen.",
    },
    { t: "h2", id: "characteristics", text: "Woran Sie gute schwarze Seife erkennen" },
    {
      t: "table",
      head: ["Merkmal", "Was Sie erwarten können"],
      rows: [
        ["Textur", "Dicke, glatte Gelpaste, die mit warmem Wasser weicher wird"],
        ["Farbe", "Dunkles Bernsteinbraun bis fast Schwarz, leicht glänzend"],
        ["Geruch", "Mild und olivenartig, wenn unparfümiert"],
        ["Schaum", "Gering – kein schäumendes Duschgel"],
        ["Stabilität", "Kein Wasser oder Öl, das sich im Tiegel absetzt"],
        ["pH-Wert", "Alkalisch, wie jede echte Seife; je Charge im Analysenzertifikat (CoA) gemessen"],
      ],
    },
    { t: "h2", id: "traditional-use", text: "Traditionelle Anwendung im Hamam" },
    {
      t: "p",
      text: "In Marokko gehört schwarze Seife zum wöchentlichen Besuch im Hamam, dem öffentlichen Dampfbad. Nachdem sich der Körper in den Dampfräumen aufgewärmt hat, wird die Seife auf die feuchte Haut aufgetragen, einige Minuten einwirken gelassen und dann abgespült. Anschließend wird die Haut mit dem **Kessa-Handschuh**, einem groben Peelinghandschuh, abgerieben. Darauf können eine Maske mit Rhassoul (Ghassoul) und ein Öl folgen.",
    },
    {
      t: "p",
      text: "Wer diesen Ablauf kennt, vermeidet ein häufiges Missverständnis: Schwarze Seife ist selbst kein Peeling. Sie reinigt die Haut und macht ihre Oberfläche zusammen mit Wärme und Wasser weicher; das Peeling übernimmt der Handschuh. Unser [Hamam-Leitfaden](/blog/how-to-use-moroccan-black-soap-hammam) beschreibt jeden Schritt.",
    },
    { t: "h2", id: "today", text: "Wie schwarze Seife heute verwendet wird" },
    {
      t: "ul",
      items: [
        "In **Hamams und Spas** als Kabinenprodukt traditioneller und eigener Rituale.",
        "In **Hotels und Riads** als Teil von Hamam-Behandlungen und im Verkauf an Gäste.",
        "Im **Einzel- und Onlinehandel** als einzelner Tiegel oder in Hamam-Sets mit Kessa-Handschuh.",
        "In **Private-Label-Sortimenten (Eigenmarke)** als Leitprodukt für Marken mit marokkanischer oder naturnaher Geschichte.",
        "In der **Formulierung** als Seifenbasis für Peelings und Körperpflegeprodukte (vorbehaltlich der eigenen Sicherheitsbewertung der Marke).",
      ],
    },
    { t: "h2", id: "what-it-does-not-do", text: "Was sie leistet – und was nicht" },
    {
      t: "p",
      text: "Schwarze Seife reinigt und bereitet die Haut im Hamam auf den Handschuh vor. Viele verbreitete Versprechen gehen weiter – „Detox“, Anti-Aging, Behandlung von Akne oder Ekzemen – und sind für eine abzuspülende Seife nicht belegt. Wir prüfen sie einzeln auf unserer [Seite zu den Vorteilen](/benefits).",
    },
    { t: "h2", id: "choosing", text: "Die passende schwarze Seife wählen" },
    {
      t: "p",
      text: "Für ein traditionelles Erlebnis oder als neutrale Basis beginnen Sie mit einer unparfümierten Qualität wie unserer [natürlichen Beldi-Seife](/products/natural-beldi-soap). Für Dampfräume ist eine [Eukalyptus-Variante](/products/eucalyptus-black-soap) beliebt; für Behandlungen rund um Tonerde [schwarze Seife mit Rhassoul](/products/rhassoul-black-soap). Unser [Formulierungsvergleich](/blog/black-soap-formulations-compared) geht ins Detail.",
    },
  ],
  faq: [
    {
      q: "Ist marokkanische schwarze Seife wirklich schwarz?",
      a: "Sie ist sehr dunkelbraun. Die Farbe stammt vom Olivenmus und Olivenöl; Aktivkohle oder Farbstoffe sind nicht nötig.",
    },
    {
      q: "Enthält marokkanische schwarze Seife Lauge?",
      a: "Lauge (Kaliumhydroxid) wird zur Herstellung verwendet, aber bei der Verseifung verbraucht. Eine gut hergestellte Seife enthält Seife, Glycerin und Wasser, keine freie Lauge.",
    },
    {
      q: "Warum riecht meine schwarze Seife stark nach Parfüm?",
      a: "Unparfümierte Beldi-Seife riecht mild nach Oliven. Ein starkes Parfüm bedeutet, dass ein Duftstoff zugesetzt wurde – manchmal, um eine minderwertige Basis zu überdecken. Prüfen Sie die Zutatenliste.",
    },
  ],
  sources: [
    { label: "Europäische Kommission, CosIng-Datenbank (INCI-Bezeichnungen)", url: "https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-ingredient-database_en" },
    { label: "U.S. FDA – Seife (Definition und Regulierung)", url: "https://www.fda.gov/cosmetics/cosmetics-laws-regulations/it-cosmetic-drug-or-both-or-it-soap" },
  ],
  cta: {
    title: "Testen Sie unsere Beldi-Seife",
    text: "Fordern Sie ein Muster unserer natürlichen Qualität an und prüfen Sie Textur, Farbe und Geruch anhand dieses Leitfadens.",
    label: "Produktmuster anfordern",
    href: "/contact",
  },
};

export default article;
