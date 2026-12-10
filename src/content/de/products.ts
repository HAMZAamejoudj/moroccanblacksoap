import type { ProductContent } from '../types';

const products: ProductContent[] = [
  {
    slug: "natural-beldi-soap",
    name: "Natürliche Beldi-Seife",
    tagline: "Die Referenzqualität: Olivenseifenpaste ohne zugesetzten Duft.",
    intro:
      "Unsere unparfümierte, traditionelle marokkanische schwarze Seife – die Qualität, die Hamams und Hersteller als Ausgangspunkt nutzen. Eine dunkle Olivenseifenpaste mit mildem Eigengeruch, geliefert als lose Ware in Eimern ab 5 kg oder in Verkaufs- und Private-Label-Tiegeln.",
    metaTitle: "Natürliche Beldi-Seife Großhandel | ohne Parfüm",
    metaDescription:
      "Traditionelle marokkanische schwarze Seife (savon beldi) ohne Parfüm: Eimer ab 5 kg, Private-Label-Tiegel ab 50 Stück. CoA, SDB und INCI-Datenblatt auf Anfrage.",
    imageAlt: "Tiegel mit natürlicher Beldi-Seife, einer dunklen Olivenseifenpaste, mit grünen Oliven und Olivenblättern",
    galleryAlts: [
      "Beldi-Seifenpaste wird mit einem Holzlöffel aus einem Tiegel gehoben und zeigt ihre glänzende, honigartige Textur",
      "Schwarze Oliven, Olivenöl und schwarze Seifenpaste in Tonschalen auf einem Holztisch",
    ],
    overview: [
      "Natürliche Beldi-Seife ist marokkanische schwarze Seife in ihrer einfachsten Form: Olivenöl und Olivenfruchtfleisch, zu einer weichen Kaliseife verseift und gereift, bis eine dicke, streichfähige Paste entsteht. Für Duft oder Farbe wird nichts zugesetzt; der dunkelbraune Farbton und der milde, leicht pflanzliche Geruch stammen von den Oliven selbst.",
      "Da sie keinen Duftstoff enthält, empfehlen wir diese Qualität, wenn Sie einen neutralen Ausgangspunkt benötigen: für ein Hamam, das das traditionelle Erlebnis bieten möchte, für Hersteller, die eigene Wirkstoffe ergänzen wollen, oder für Händler, die neben duftenden Varianten eine „originale“ schwarze Seife anbieten möchten.",
      "Im Hamam verhält sie sich so, wie Beldi-Seife es soll: Sie lässt sich auf warmer, feuchter Haut leicht verteilen, schäumt wenig und lässt sich sauber abspülen – die Haut ist danach bereit für den Kessa-Handschuh.",
    ],
    identity: [
      { label: "Produktart", value: "Weiche Kaliseifenpaste (marokkanische schwarze Seife, savon beldi)" },
      { label: "Basis", value: "Olivenöl und Olivenfruchtfleisch, verseift mit Kaliumhydroxid (in der fertigen Seife vollständig abreagiert)" },
      { label: "Zugesetzte Inhaltsstoffe", value: "Keine – kein Duftstoff, Farbstoff oder ätherisches Öl zugesetzt" },
      { label: "INCI-Deklaration", value: "Angegeben im technischen Datenblatt, das Sie mit Ihrem Angebot erhalten" },
    ],
    character: [
      { label: "Textur", value: "Dicke, glatte Gelpaste; wird mit warmem Wasser schnell weich" },
      { label: "Aussehen", value: "Dunkles Bernsteinbraun bis fast Schwarz, leicht glänzend" },
      { label: "Duft", value: "Milder, natürlicher Olivengeruch, ohne Parfüm" },
      { label: "Schaum", value: "Gering – typisch für traditionelle Beldi-Seife" },
    ],
    difference:
      "Alle anderen Seifen unseres Sortiments basieren auf genau dieser Olivenbasis. Die natürliche Beldi-Seife ist die Version ohne Zugaben: Wählen Sie sie, wenn Sie das traditionelle sensorische Profil wünschen, wenn Ihre Kunden oder Therapeuten parfümfreie Produkte bevorzugen oder wenn Sie die Seife selbst weiterentwickeln möchten.",
    traditional:
      "In marokkanischen Haushalten und öffentlichen Hamams wird schlichte schwarze Seife aufgetragen, nachdem sich der Körper im Dampfbad aufgewärmt hat, einige Minuten belassen, abgespült und anschließend mit festen Zügen des Kessa-Handschuhs abgerieben. Diese Seife würden die meisten Marokkaner als „sabon beldi“ erkennen.",
    applications: [
      "Seife für traditionelle Hamam- und Dampfbadbehandlungen",
      "Basis für Duschpflege, Peelings oder Hamam-Sets in Ihrer eigenen Rezeptur (vorbehaltlich Ihrer Sicherheitsbewertung)",
      "Unparfümiertes „Original“ als Referenzprodukt im Einzel- oder Onlinehandel",
      "Spa-Rituale in Hotels und Riads, deren Gäste empfindlich auf Duftstoffe reagieren können",
    ],
    usage: [
      "Die Haut aufwärmen und befeuchten, idealerweise nach 10–15 Minuten im Dampfbad oder unter einer warmen Dusche.",
      "Eine dünne Schicht Seife mit den Händen auf den Körper auftragen, Augen aussparen.",
      "Einige Minuten einwirken lassen, während die Haut warm und feucht bleibt.",
      "Gründlich mit warmem Wasser abspülen, danach auf Wunsch mit dem Kessa-Handschuh ein Peeling machen.",
      "Erneut abspülen und ein Körperöl oder eine Feuchtigkeitspflege auftragen.",
    ],
    precautions: [
      "Nur zur äußerlichen Anwendung. Kontakt mit den Augen vermeiden; falls es dazu kommt, mit reichlich Wasser ausspülen.",
      "Wie alle echten Seifen ist sie alkalisch. Nicht auf verletzter, gereizter oder sonnenverbrannter Haut anwenden.",
      "Menschen mit empfindlicher oder reaktiver Haut sollten zuerst an einer kleinen Stelle testen.",
      "Außerhalb der Reichweite von Kindern aufbewahren.",
    ],
    bulkFormats: ["Profi-Eimer mit 2, 5, 10 und 25 kg", "Kartons mit 25–50 kg und Fässer für Containermengen"],
    retailFormats: ["Tiegel mit 100 g, 200 g, 250 g, 500 g und 1 kg", "Unetikettiert für Umfüller oder mit Ihrem Etikett als Private Label"],
    privateLabel:
      "Als Produkt zum Etikettieren ab 50 Stück in unseren Standardtiegeln erhältlich. Ihr Etikett, unsere Seife: der einfachste Weg zu einer eigenen Private-Label-Linie.",
    storage:
      "Deckel geschlossen halten, kühl, trocken und vor direktem Sonnenlicht geschützt lagern und niemals Wasser in den Behälter gelangen lassen – verwenden Sie einen sauberen, trockenen Spatel. Die Angabe zur Haltbarkeit finden Sie im technischen Datenblatt.",
    faq: [
      {
        q: "Enthält die natürliche Beldi-Seife Duftstoffe oder ätherische Öle?",
        a: "Nein. Ihr Geruch stammt allein von den Oliven-Rohstoffen. Wenn Sie eine duftende Variante benötigen, sehen Sie sich unsere Seifen mit Eukalyptus, Rose und Orangenblüte oder Arganöl an oder fragen Sie nach einer individuellen Rezeptur.",
      },
      {
        q: "Ist sie dasselbe wie afrikanische schwarze Seife?",
        a: "Nein. Marokkanische Beldi-Seife ist eine weiche Olivenölpaste. Afrikanische schwarze Seife aus Westafrika ist meist eine feste oder bröckelige Seife aus Kochbananen- oder Kakaoschalenasche mit Palm- oder Sheaöl. Unser Artikel [Beldi-Seife vs. afrikanische schwarze Seife](/blog/beldi-soap-vs-african-black-soap) erklärt die Unterschiede.",
      },
      {
        q: "Wie hoch ist die Mindestbestellmenge?",
        a: "Lose Ware ab 5 kg. Private-Label-Tiegel ab 50 Stück in unserer Standardverpackung.",
      },
    ],
  },
  {
    slug: "eucalyptus-black-soap",
    name: "Schwarze Seife mit Eukalyptus",
    tagline: "Beldi-Olivenpaste mit ätherischem Eukalyptusöl – der Klassiker im Dampfbad.",
    intro:
      "Traditionelle marokkanische schwarze Seife mit ätherischem Eukalyptusöl und einem frischen, kampferartigen Duft, der sich in der Wärme des Dampfbads entfaltet. Eine beliebte zweite Behandlung für Spas, die bereits die Naturvariante anbieten.",
    metaTitle: "Schwarze Seife mit Eukalyptus | Hamamseife Großhandel",
    metaDescription:
      "Marokkanische schwarze Seife mit ätherischem Eukalyptusöl für Dampfbad, Spa und Handel. Eimer ab 5 kg, Private-Label-Tiegel ab 50 Stück. Unterlagen auf Anfrage.",
    imageAlt: "Tiegel mit schwarzer Seife mit Eukalyptus, umgeben von frischen Eukalyptusblättern",
    galleryAlts: [
      "Etikettierter Tiegel marokkanischer schwarzer Seife mit Eukalyptus neben einem orangefarbenen Hamam-Handschuh",
      "Therapeutin trägt schwarze Seife bei einer Kundin auf, die auf einer warmen Marmorplatte im Hamam liegt",
    ],
    overview: [
      "Die schwarze Seife mit Eukalyptus basiert auf derselben Beldi-Olivenpaste wie unsere Naturvariante. Beim Finish wird ätherisches Eukalyptusöl zugesetzt, das der Seife einen klaren, frischen, leicht kampferartigen Duft verleiht.",
      "Der Duft ist das, was diese Seife ausmacht. In der Wärme und Feuchtigkeit eines Hamams ist er wahrnehmbar, ohne aufdringlich zu sein – deshalb führen viele Spas sie als „frische“ oder „Signature“-Option neben der klassischen Beldi-Behandlung.",
      "Textur und Anwendung bleiben unverändert: eine weiche, schaumarme Paste, die auf warme Haut aufgetragen, abgespült und von einem Peeling mit dem Kessa-Handschuh gefolgt wird.",
    ],
    identity: [
      { label: "Produktart", value: "Weiche Kaliseifenpaste (marokkanische schwarze Seife)" },
      { label: "Basis", value: "Olivenöl und Olivenfruchtfleisch, verseift" },
      { label: "Zugesetzter Inhaltsstoff", value: "Ätherisches Eukalyptusöl" },
      { label: "Duftstoffallergene", value: "Ätherische Öle enthalten natürlich vorkommende Allergene; die deklarationspflichtigen sind im technischen Datenblatt aufgeführt" },
      { label: "INCI-Deklaration", value: "Angegeben im technischen Datenblatt, das Sie mit Ihrem Angebot erhalten" },
    ],
    character: [
      { label: "Textur", value: "Glatte, dicke Paste, im Hautgefühl identisch mit der Naturvariante" },
      { label: "Aussehen", value: "Dunkelbraun, glänzend" },
      { label: "Duft", value: "Frischer, kampferartiger Eukalyptus über einer zarten Olivennote" },
      { label: "Duftintensität", value: "Auf den Einsatz im Dampfbad abgestimmt; im Private-Label-Projekt anpassbar" },
    ],
    difference:
      "Im Vergleich zur natürlichen Beldi-Seife ändert sich nur das ätherische Eukalyptusöl – die Wahl betrifft also das sensorische Erlebnis und die Positionierung, nicht die Reinigungsleistung. Für Kunden oder Märkte, die parfümfreie Produkte verlangen, ist sie nicht geeignet.",
    traditional:
      "In Marokko werden Hamamprodukte seit Langem mit heimischen Pflanzen beduftet. Eukalyptus wächst in Marokko weit verbreitet, und sein frisches Aroma ist eng mit dem Dampfbad verbunden.",
    applications: [
      "Signature- oder „frische“ Behandlung auf der Hamam-Karte eines Spas oder Hotels",
      "Seife für Dampfbäder und Wellnesszentren",
      "Verkaufstiegel für Kunden, die eine duftende schwarze Seife bevorzugen",
      "Geschenksets aus Seife und Kessa-Handschuh",
    ],
    usage: [
      "Die Haut im Dampfbad oder unter einer warmen Dusche aufwärmen.",
      "Eine dünne Schicht auf die feuchte Haut auftragen, Gesicht und Augen aussparen.",
      "Einige Minuten einwirken lassen, während die Haut warm bleibt.",
      "Gut abspülen, danach auf Wunsch mit dem Kessa-Handschuh ein Peeling machen.",
      "Zum Abschluss abspülen und ein Körperöl oder eine Lotion auftragen.",
    ],
    precautions: [
      "Enthält ätherisches Eukalyptusöl: Gesicht und Augen aussparen, nicht bei Babys oder Kleinkindern anwenden.",
      "Nicht auf verletzter, gereizter oder sonnenverbrannter Haut anwenden. Bei empfindlicher Haut zuerst an einer kleinen Stelle testen.",
      "Nur zur äußerlichen Anwendung. Außerhalb der Reichweite von Kindern aufbewahren.",
    ],
    bulkFormats: ["Profi-Eimer mit 2, 5, 10 und 25 kg", "Kartons und Fässer für größere Mengen"],
    retailFormats: ["Tiegel von 100 g bis 1 kg", "Unetikettiert oder mit Ihrem Etikett als Private Label"],
    privateLabel:
      "Zum Etikettieren ab 50 Stück in Standardtiegeln. Eine andere Duftintensität oder eine Mischung ätherischer Öle ist eine individuelle Rezeptur und wird projektbezogen kalkuliert.",
    storage:
      "Deckel nach jeder Verwendung schließen, damit der Duft nicht nachlässt; kühl, trocken und vor Sonnenlicht geschützt lagern und kein Wasser in den Behälter gelangen lassen. Die Haltbarkeit ist im technischen Datenblatt angegeben.",
    faq: [
      {
        q: "Verändert Eukalyptus die Reinigungswirkung der Seife?",
        a: "Nein. Die Reinigung kommt von der Olivenseife selbst. Eukalyptus verändert Duft und Erlebnis – deshalb bieten Spas sie als eigene Behandlung an.",
      },
      {
        q: "Können Sie den Eukalyptusduft stärker oder schwächer machen?",
        a: "Ja, im Rahmen der Sicherheitsbewertung des Produkts, als individuelle Rezeptur für Private Label. Nennen Sie uns dazu Ihren Zielmarkt.",
      },
      {
        q: "Kann ich Natur- und Eukalyptusseife in derselben Sendung bestellen?",
        a: "Ja. Jede Seife wird separat verpackt und etikettiert, mit eigener Chargennummer und eigenen Unterlagen.",
      },
    ],
  },
  {
    slug: "argan-oil-black-soap",
    name: "Schwarze Seife mit Arganöl",
    tagline: "Beldi-Olivenpaste mit marokkanischem Arganöl für Premium-Sortimente.",
    intro:
      "Marokkanische schwarze Seife mit zugesetztem Arganöl – die Kombination, die viele Einkäufer für ein Sortiment rund um das „marokkanische Ritual“ suchen. Gleiche traditionelle Paste, gleiche Anwendung, mit dem bekanntesten Kosmetiköl Marokkos auf der Inhaltsstoffliste.",
    metaTitle: "Schwarze Seife mit Arganöl | Großhandel & Private Label",
    metaDescription:
      "Marokkanische schwarze Seife mit Arganöl für Premium-Handel, Geschenksets und Spas. Lose Ware ab 5 kg, Private Label ab 50 Stück. Unterlagen auf Anfrage.",
    imageAlt: "Tiegel mit schwarzer Seife mit Arganöl, Arganfrüchten und einem Tropfen Öl",
    galleryAlts: [
      "Geöffneter Tiegel marokkanischer schwarzer Seife mit Arganöl, Etikett auf Englisch und Arabisch, neben Arganfrüchten",
      "Schwarze Seife in Tiegeln verschiedener Größen und ein Großgebinde-Eimer mit Kessa-Handschuh und Arganfrüchten",
    ],
    overview: [
      "Die schwarze Seife mit Arganöl verbindet die Beldi-Olivenpaste mit Arganöl, das aus den Kernen des im Südwesten Marokkos wachsenden Arganbaums gepresst wird.",
      "Die Zugabe betrifft vor allem die Produktgeschichte und die Inhaltsstoffliste: Arganöl ist die marokkanische Zutat, die die meisten Verbraucher bereits kennen, und passt daher selbstverständlich in Premium-Tiegel, Geschenkboxen und Hamam-Sets. Die Seife behält ihre weiche, schaumarme Textur und die übliche Anwendung im Hamam.",
      "Für Ihr Etikett sind der Arganölanteil und seine INCI-Deklaration im technischen Datenblatt angegeben, sodass Ihre Aussagen von Charge zu Charge korrekt und einheitlich bleiben.",
    ],
    identity: [
      { label: "Produktart", value: "Weiche Kaliseifenpaste (marokkanische schwarze Seife)" },
      { label: "Basis", value: "Olivenöl und Olivenfruchtfleisch, verseift" },
      { label: "Zugesetzter Inhaltsstoff", value: "Arganöl (Argania spinosa kernel oil)" },
      { label: "INCI-Deklaration", value: "Angegeben im technischen Datenblatt, das Sie mit Ihrem Angebot erhalten" },
    ],
    character: [
      { label: "Textur", value: "Weiche, glatte Paste" },
      { label: "Aussehen", value: "Dunkles Bernsteinbraun" },
      { label: "Duft", value: "Milder Olivengeruch mit leicht nussiger Note" },
      { label: "Positionierung", value: "Premium-Einzelhandel, Geschenke, Spa-Verkaufstheken" },
    ],
    difference:
      "Reinigung und Anwendung entsprechen der natürlichen Beldi-Seife. Neu ist das Arganöl in der Rezeptur und auf dem Etikett, was eine hochwertige, ausgeprägt marokkanische Positionierung unterstützt. Wir behaupten nicht, dass das zugesetzte Öl die Seife feuchtigkeitsspendender macht; wenn Sie eine solche Aussage treffen möchten, benötigen Sie dafür eigene Belege.",
    traditional:
      "Im marokkanischen Hamam sind schwarze Seife und Arganöl in der Regel zwei getrennte Schritte: die Seife vor dem Kessa-Handschuh, das Öl danach. Beides in einem Tiegel zu vereinen, ist ein modernes Produktformat.",
    applications: [
      "Premium-Tiegel für Einzel- und Onlinehandel",
      "Hamam-Geschenksets mit Kessa-Handschuh und Körperöl",
      "Spa-Verkaufstheken für Gäste, die die Behandlung zu Hause fortsetzen möchten",
      "Gästeartikel- und Boutique-Programme in Hotels",
    ],
    usage: [
      "Eine dünne Schicht auf warme, feuchte Haut auftragen, Augen aussparen.",
      "Einige Minuten einwirken lassen, dann gründlich mit warmem Wasser abspülen.",
      "Auf Wunsch mit dem Kessa-Handschuh ein Peeling machen und erneut abspülen.",
      "Anschließend Arganöl oder eine Feuchtigkeitspflege für ein vollständiges Ritual auftragen.",
    ],
    precautions: [
      "Nur zur äußerlichen Anwendung; Kontakt mit den Augen vermeiden.",
      "Nicht auf verletzter, gereizter oder sonnenverbrannter Haut anwenden; bei empfindlicher Haut zuerst an einer kleinen Stelle testen.",
      "Menschen mit bekannter Nussallergie sollten die Inhaltsstoffliste prüfen und sich vor der Anwendung beraten lassen.",
    ],
    bulkFormats: ["Eimer mit 2, 5, 10 und 25 kg für Spa-Behandlungen und zum Nachfüllen"],
    retailFormats: ["Tiegel mit 100 g, 200 g, 250 g und 500 g", "Verpackung in Geschenkboxen bei Private-Label-Projekten"],
    privateLabel:
      "Eines der meistgefragten Private-Label-Produkte. Zum Etikettieren ab 50 Stück; ein bestimmter Arganölanteil oder zertifiziertes Bio-Arganöl ist eine individuelle Rezeptur und wird projektbezogen kalkuliert.",
    storage:
      "Geschlossen, kühl und trocken lagern, geschützt vor Licht und Wärme, die zugesetzte Öle schneller altern lassen können. Einen trockenen Spatel verwenden. Die Haltbarkeit ist im technischen Datenblatt angegeben.",
    faq: [
      {
        q: "Wie viel Arganöl enthält die Seife?",
        a: "Der Anteil ist im technischen Datenblatt angegeben, das Sie mit Ihrem Angebot erhalten. Benötigt Ihr Etikett einen bestimmten Anteil, kalkulieren wir ihn als individuelle Rezeptur.",
      },
      {
        q: "Ist das Arganöl bio-zertifiziert?",
        a: "Auf dieser Website beanspruchen wir keine Bio-Zertifizierung. Wenn Ihr Markt zertifiziertes Bio-Arganöl verlangt, sagen Sie es uns – wir bestätigen vor Ihrer Bestellung, was sich für genau dieses Produkt belegen lässt.",
      },
      {
        q: "Kann ich sie als Gesichtsseife verkaufen?",
        a: "Schwarze Seife ist traditionell ein Körperprodukt. Wenn Sie sie für das Gesicht vermarkten möchten, müssen Ihre Sicherheitsbewertung und Ihr Etikett diese Anwendung abdecken.",
      },
    ],
  },
  {
    slug: "rose-orange-blossom-black-soap",
    name: "Schwarze Seife mit Rose und Orangenblüte",
    tagline: "Eine blumige Beldi-Seife für Geschenk-, Boutique- und Saisonsortimente.",
    intro:
      "Traditionelle schwarze Olivenseife mit blumigen Noten von Rose und Orangenblüte – zwei Düfte, die eng mit der marokkanischen Schönheitskultur verbunden sind. Entwickelt für Verkaufsregale, Geschenksets und Spa-Boutiquen, die eine sanftere, blumige Alternative suchen.",
    metaTitle: "Schwarze Seife Rose & Orangenblüte | Private Label",
    metaDescription:
      "Blumige marokkanische schwarze Seife mit Rose und Orangenblüte für Geschenksets, Boutiquen und Private Label. Lose Ware ab 5 kg, Tiegel ab 50 Stück. Unterlagen.",
    imageAlt: "Tiegel mit schwarzer Seife mit Rose und Orangenblüte, rosa Rosenblättern und Orangenblüten",
    galleryAlts: [
      "Geschenkbox mit vier Tiegeln marokkanischer schwarzer Seife in Knitterpapier und einer Produktkarte",
      "Fünf Tiegel marokkanischer schwarzer Seife in verschiedenen Duftrichtungen, aufgereiht auf einem Holzregal",
    ],
    overview: [
      "Diese Seife behält die Beldi-Olivenbasis und ergänzt ein blumiges Profil rund um Rose und Orangenblüte – zwei der bekanntesten Düfte der marokkanischen Schönheitspflege, von den Rosentälern des Südens bis zum Orangenblütenwasser, das in jedem Haushalt zu finden ist.",
      "Sie ist für Produkte gedacht, die ebenso wegen ihres Dufts und ihrer Optik wie wegen ihrer Anwendung gekauft werden: Geschenkboxen, Hochzeits- und Gastgeschenke, Boutique-Displays und Saisonkollektionen.",
      "Der Duft ist so ausbalanciert, dass das Produkt in der Anwendung klar als schwarze Seife erkennbar bleibt – eine weiche Paste für das Hamam, kein parfümiertes Duschgel.",
    ],
    identity: [
      { label: "Produktart", value: "Weiche Kaliseifenpaste (marokkanische schwarze Seife)" },
      { label: "Basis", value: "Olivenöl und Olivenfruchtfleisch, verseift" },
      { label: "Zugesetzte Inhaltsstoffe", value: "Duft von Rose und Orangenblüte – die genauen Inhaltsstoffe (Blütenwasser, ätherisches Öl oder Duftstoff) sind im technischen Datenblatt angegeben" },
      { label: "Duftstoffallergene", value: "Im technischen Datenblatt aufgeführt, wenn sie oberhalb der Kennzeichnungsschwellen enthalten sind" },
    ],
    character: [
      { label: "Textur", value: "Weiche Paste" },
      { label: "Aussehen", value: "Dunkelbraun" },
      { label: "Duft", value: "Blumige Rose mit frischer Orangenblütennote" },
      { label: "Positionierung", value: "Geschenke, Boutiquen, Saison- und Hotelleriesortimente" },
    ],
    difference:
      "Das blumige Profil macht sie zur ausgeprägtesten „Handels“-Seife unseres Sortiments. Sie ist die naheliegende Wahl neben Rosen- oder Orangenblütenprodukten und am wenigsten geeignet für eine parfümfreie oder klinische Positionierung.",
    traditional:
      "Rosenwasser und Orangenblütenwasser gehören in Marokko zur alltäglichen Schönheitspflege und Gastfreundschaft. Ihre Düfte mit schwarzer Seife zu verbinden, ist eine zeitgemäße Interpretation dieses Erbes.",
    applications: [
      "Geschenkboxen und Präsentkörbe",
      "Beauty-Displays in Boutiquen und Kaufhäusern",
      "Hochzeits-, Hotel- und Firmengeschenke",
      "Eine blumige Behandlungsoption auf der Spa-Karte",
    ],
    usage: [
      "Auf warme, feuchte Haut auftragen; der Duft entfaltet sich mit Wärme und Feuchtigkeit.",
      "Einige Minuten einwirken lassen, Augen aussparen.",
      "Gründlich abspülen, danach auf Wunsch mit dem Kessa-Handschuh fortfahren.",
      "Nach dem letzten Abspülen eine Feuchtigkeitspflege auftragen.",
    ],
    precautions: [
      "Enthält Duftstoffe: bei empfindlicher oder reaktiver Haut zuerst an einer kleinen Stelle testen.",
      "Nur zur äußerlichen Anwendung; Kontakt mit den Augen vermeiden.",
      "Nicht auf verletzter, gereizter oder sonnenverbrannter Haut anwenden.",
    ],
    bulkFormats: ["Eimer mit 2, 5, 10 und 25 kg"],
    retailFormats: ["Tiegel von 100 g bis 1 kg", "Geschenkkartons bei Private-Label-Projekten"],
    privateLabel:
      "Zum Etikettieren ab 50 Stück. Eine Variante nur mit Rose oder nur mit Orangenblüte ist eine individuelle Rezeptur und wird projektbezogen kalkuliert.",
    storage:
      "Fest verschlossen halten, damit die blumigen Noten erhalten bleiben, kühl, trocken und vor direkter Sonne geschützt lagern und kein Wasser in den Tiegel gelangen lassen. Die Haltbarkeit ist im technischen Datenblatt angegeben.",
    faq: [
      {
        q: "Wird sie mit echter Rose und Orangenblüte hergestellt?",
        a: "Die genauen Duftinhaltsstoffe sind im technischen Datenblatt aufgeführt. Wir beschreiben sie dort präzise statt auf einem Werbeetikett, damit Ihre INCI-Liste und Ihre Aussagen zum Produkt passen.",
      },
      {
        q: "Kann ich nur Rose oder nur Orangenblüte bekommen?",
        a: "Ja, als individuelle Rezeptur für Private Label. Nennen Sie uns den gewünschten Duft und Ihren Markt.",
      },
      {
        q: "Liefern Sie Geschenkboxen?",
        a: "Geschenkkartons können Teil eines Private-Label-Projekts sein. Senden Sie uns Ihre Idee und die Menge, und wir erstellen ein Angebot.",
      },
    ],
  },
  {
    slug: "rhassoul-black-soap",
    name: "Schwarze Seife mit Rhassoul-Tonerde",
    tagline: "Beldi-Paste mit marokkanischer Rhassoul-Tonerde (Ghassoul) – zwei Hamam-Klassiker in einem.",
    intro:
      "Marokkanische schwarze Seife, gemischt mit Rhassoul, der mineralischen Tonerde aus dem Mittleren Atlas, die ebenfalls im Hamam verwendet wird. Eine vollere, erdigere Paste für Tonerde-Behandlungen und mineralisch positionierte Sortimente.",
    metaTitle: "Schwarze Seife mit Rhassoul | Hamamseife Großhandel",
    metaDescription:
      "Marokkanische schwarze Seife mit Rhassoul-Tonerde (Ghassoul) für Hamam-Behandlungen und mineralische Körperpflege. Lose Ware ab 5 kg, Tiegel ab 50 Stück.",
    imageAlt: "Tiegel mit schwarzer Seife mit Rhassoul-Tonerde neben Rhassoul-Stücken und -Pulver",
    galleryAlts: [
      "Schale mit schwarzer Seife, Holzlöffel, schwarzem Kessa-Handschuh und Oliven",
      "Arm wird im Hamam mit einem schwarzen Kessa-Handschuh gepeelt",
    ],
    overview: [
      "Rhassoul (auch Ghassoul geschrieben) ist eine Tonerde, die in der Region des Mittleren Atlas in Marokko abgebaut wird. Im Hamam wird sie traditionell mit Wasser – oft mit Rosen- oder Orangenblütenwasser – angerührt und als Körper- oder Haarmaske verwendet.",
      "In dieser Seife ist Rhassoul in die Beldi-Olivenpaste eingearbeitet. Die Tonerde verleiht der Paste mehr Körper sowie ein leicht erdiges Hautgefühl und einen erdigen Geruch – und sie ermöglicht es einem Spa oder einer Marke, zwei typische Hamam-Zutaten in einem Produkt zu vereinen.",
      "Sie wird wie die anderen schwarzen Seifen angewendet – auf warme Haut aufgetragen, abgespült, gefolgt vom Kessa-Handschuh – und fügt sich selbstverständlich in Tonerde-Behandlungen ein.",
    ],
    identity: [
      { label: "Produktart", value: "Weiche Kaliseifenpaste mit Tonerde" },
      { label: "Basis", value: "Olivenöl und Olivenfruchtfleisch, verseift" },
      { label: "Zugesetzter Inhaltsstoff", value: "Rhassoul-Tonerde (Ghassoul) aus Marokko" },
      { label: "INCI-Deklaration", value: "Angegeben im technischen Datenblatt, das Sie mit Ihrem Angebot erhalten" },
    ],
    character: [
      { label: "Textur", value: "Dichtere Paste mit feinem Tonerde-Körper" },
      { label: "Aussehen", value: "Braun mit mattem, erdigem Ton" },
      { label: "Duft", value: "Olive und mineralisch, ohne zugesetztes Parfüm" },
      { label: "Abspülen", value: "Gründlich abspülen – Tonerdepartikel benötigen etwas mehr Wasser" },
    ],
    difference:
      "Sie ist die einzige Seife unseres Sortiments mit einem mineralischen Inhaltsstoff. Sie eignet sich für Tonerde-Behandlungen und „mineralische“ Produktgeschichten. Durch ihre dichtere Textur ist sie etwas weniger fließfähig als die Naturvariante; wir behaupten nicht, dass sie über die normale Reinigung hinaus entgiftet oder klärt.",
    traditional:
      "Rhassoul wird in marokkanischen Hamams seit Generationen verwendet, meist als separate Maske. Schwarze Seife und Rhassoul kommen häufig beim selben Hamambesuch zum Einsatz – das ist die Idee hinter ihrer Kombination.",
    applications: [
      "Hamam-Rituale und Spa-Karten rund um Tonerde",
      "Körperpflegesortimente mit mineralischem oder erdigem Thema",
      "Verkaufstiegel neben reinem Rhassoul und Kessa-Handschuhen",
      "Signature-Behandlungen in Hotel- und Riad-Spas",
    ],
    usage: [
      "Eine dünne Schicht auf warme, feuchte Haut auftragen, Augen aussparen.",
      "Einige Minuten einwirken lassen, während die Haut warm bleibt.",
      "Gründlich mit warmem Wasser abspülen, bis keine Tonerde mehr zurückbleibt.",
      "Auf Wunsch mit dem Kessa-Handschuh ein Peeling machen, abspülen und eine Feuchtigkeitspflege auftragen.",
    ],
    precautions: [
      "Nur zur äußerlichen Anwendung; Kontakt mit den Augen vermeiden.",
      "Nicht auf verletzter, gereizter oder sonnenverbrannter Haut anwenden; bei empfindlicher Haut zuerst testen.",
      "Duschen und Böden gut abspülen – Tonerderückstände können Oberflächen rutschig machen.",
    ],
    bulkFormats: ["Eimer mit 2, 5, 10 und 25 kg"],
    retailFormats: ["Tiegel von 100 g bis 1 kg"],
    privateLabel:
      "Zum Etikettieren ab 50 Stück in Standardtiegeln. Ein anderer Tonerdeanteil ist eine individuelle Rezeptur und wird projektbezogen kalkuliert.",
    storage:
      "Geschlossen, kühl und trocken lagern; die Tonerde kann Feuchtigkeit aufnehmen, daher niemals Wasser in den Tiegel geben. Tritt etwas Öl an der Oberfläche aus, vorsichtig mit einem trockenen Spatel umrühren. Die Haltbarkeit ist im technischen Datenblatt angegeben.",
    faq: [
      {
        q: "Ist das dasselbe wie eine Rhassoul-Maske?",
        a: "Nein. Es ist eine Seife, die Tonerde enthält. Eine Rhassoul-Maske besteht aus reiner, mit Wasser angerührter Tonerde, die auf der Haut belassen wird. Manche Spas bieten beides im selben Ritual an.",
      },
      {
        q: "Macht die Tonerde die Seife zu einem „Detox“-Produkt?",
        a: "Detox-Aussagen treffen wir nicht. Die Seife reinigt die Haut wie jede Seife; die Tonerde verändert ihre Textur und ihr sensorisches Profil.",
      },
      {
        q: "Verkaufen Sie auch reine Rhassoul-Tonerde?",
        a: "Diese Website konzentriert sich auf schwarze Seife. Wenn Sie reines Rhassoul für eine Behandlung benötigen, fragen Sie unser Team – wir sagen Ihnen, was wir liefern können.",
      },
    ],
  },
  {
    slug: "custom-formulations",
    name: "Individuelle Rezepturen für schwarze Seife",
    tagline: "Ein Entwicklungsservice: Ihr Duft, Ihre Zugaben, Ihre Verpackung auf authentischer Beldi-Basis.",
    intro:
      "Ein Service, kein Lagerprodukt: Wir passen die Beldi-Olivenbasis an Ihr Briefing an – ätherische Öle, pflanzliche Zugaben, Duftintensität, Verpackung – und produzieren nach Musterfreigabe unter Ihrer Marke.",
    metaTitle: "Individuelle Rezepturen | Schwarze Seife als Private Label",
    metaDescription:
      "Ihre eigene marokkanische schwarze Seife: individuelle Düfte, Zugaben und Verpackung auf authentischer Beldi-Basis. Musterfreigabe vorab, Angebot je Projekt.",
    imageAlt: "Acht Tiegel mit individuellen Rezepturen schwarzer Seife in verschiedenen Farben und Texturen",
    galleryAlts: [
      "Hände in Handschuhen füllen einen Tiegel schwarze Seife auf einer Präzisionswaage ab",
      "Mitarbeiter bringt an einem Packtisch Etiketten auf Tiegel mit schwarzer Seife an",
    ],
    overview: [
      "Individuelle Rezepturen richten sich an Marken, die etwas benötigen, das unser Standardsortiment nicht bietet: eine bestimmte Mischung ätherischer Öle, eine pflanzliche Zugabe, eine andere Duftintensität oder eine parfümfreie Version für eine bestimmte Aussage.",
      "Wir gehen immer von authentischer Beldi-Olivenpaste aus. Jede Änderung wird auf Stabilität und auf die Anforderungen Ihrer Sicherheitsbewertung geprüft und dann als Muster hergestellt. Sie geben Textur, Duft und Verpackung frei, bevor in größerer Menge produziert wird.",
      "Da jedes Projekt anders ist, veröffentlichen wir für individuelle Arbeiten keine festen Spezifikationen, Preise oder Lieferzeiten. Diese werden nach dem Briefing und der Musterrunde schriftlich bestätigt.",
    ],
    identity: [
      { label: "Art des Service", value: "Anpassung der Rezeptur und Private-Label-Produktion" },
      { label: "Basis", value: "Authentische Beldi-Olivenseifenpaste" },
      { label: "Mögliche Änderungen", value: "Ätherische Öle, Duftintensität, pflanzliche Zugaben, Tonerde, Verpackung und Etikettierung" },
      { label: "Ergebnis", value: "Freigegebene Muster, danach Produktion mit Chargenunterlagen" },
    ],
    character: [
      { label: "Mindestmenge", value: "Projektbezogen kalkuliert – in der Regel 200–500 Stück" },
      { label: "Musterrunde", value: "Ja, vor jeder Produktionszusage" },
      { label: "Zeitplan", value: "Nach Musterfreigabe bestätigt" },
      { label: "Unterlagen", value: "Technisches Datenblatt mit INCI, CoA je Charge, SDB" },
    ],
    difference:
      "Unsere fünf Standardseifen können ab 50 Stück ohne Rezepturänderung als Private Label angeboten werden. Eine individuelle Rezeptur ist nur dann der richtige Weg, wenn die Rezeptur selbst geändert werden muss – das dauert länger und erfordert größere Mengen.",
    traditional:
      "Marokkanische Familien haben schwarze Seife schon immer mit heimischen Pflanzen wie Eukalyptus abgewandelt. Individuelle Rezepturen greifen diese Idee mit dokumentierten, reproduzierbaren Rezepten auf.",
    applications: [
      "Marken, die einen Signature-Duft benötigen, der nicht in unserem Sortiment ist",
      "Parfümfreie oder allergenbewusste Positionierung, die eine bestimmte Rezeptur erfordert",
      "Spa-Gruppen, die eine exklusive Behandlungsseife wünschen",
      "Händler, die eine Kollektion mit mehreren Düften unter einer Marke aufbauen",
    ],
    usage: [
      "Senden Sie Ihr Briefing: Zielmarkt, Vertriebskanal, Duft oder Zugaben, Tiegelgröße, Menge und Etikettsprachen.",
      "Wir bestätigen die Machbarkeit und schlagen eine Basis und Optionen vor.",
      "Sie erhalten Muster und geben Textur, Duft und Verpackung frei.",
      "Sie bestätigen die Druckvorlage und die INCI-Deklaration für Ihr Etikett.",
      "Wir produzieren, prüfen die Charge, verpacken und bereiten die Exportunterlagen vor.",
    ],
    precautions: [
      "Die Sicherheitsbewertung Ihres Produkts und die behördliche Notifizierung in Ihrem Markt (zum Beispiel die verantwortliche Person in der EU und das CPNP) bleiben Ihre Verantwortung; wir liefern die dafür benötigten technischen Informationen.",
      "Für manche ätherischen Öle gelten Höchstmengen oder Beschränkungen; wir sagen Ihnen, wenn eine Anfrage nicht wie gewünscht umsetzbar ist.",
    ],
    bulkFormats: ["Freigegebene Rezepturen sind auch in Eimern für die Spa-Behandlung lieferbar"],
    retailFormats: ["Tiegel von 100 g bis 1 kg aus Kunststoff oder Glas, mit Ihrem Etikett; Kartons und Einlagen auf Anfrage"],
    privateLabel:
      "Individuelle Rezepturen werden immer unter Ihrer Marke produziert. Mengen und Zeitplan werden nach der Musterrunde bestätigt.",
    storage:
      "Angaben zu Lagerung und Haltbarkeit werden für jede freigegebene Rezeptur in ihrem technischen Datenblatt festgelegt.",
    faq: [
      {
        q: "Wie hoch ist die Mindestmenge für eine individuelle Rezeptur?",
        a: "Das hängt von der Änderung und der Verpackung ab. Die meisten Projekte beginnen bei 200 bis 500 Stück; wir bestätigen die Menge nach Ihrem Briefing schriftlich.",
      },
      {
        q: "Können Sie eine Seife nachbilden, die ich bereits verkaufe?",
        a: "Wir können uns einem in Ihrem Briefing beschriebenen Ziel oder einem von Ihnen gesendeten Muster annähern, produzieren aber nur, was wir dokumentieren und reproduzieren können. Wir sagen Ihnen ehrlich, was möglich ist.",
      },
      {
        q: "Wem gehört die Rezeptur?",
        a: "Eigentum und Exklusivität werden zu Projektbeginn schriftlich vereinbart.",
      },
    ],
  },
];

export default products;
