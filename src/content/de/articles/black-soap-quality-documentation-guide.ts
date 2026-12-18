import type { ArticleContent } from '../../types';

const article: ArticleContent = {
  slug: "black-soap-quality-documentation-guide",
  category: "quality",
  "metaTitle": "Qualität und Unterlagen: Leitfaden für Einkäufer",
  title: "Qualität und Dokumentation marokkanischer schwarzer Seife richtig bewerten",
  description:
    "Prüfprotokoll für Einkäufer marokkanischer schwarzer Seife: Muster, Analysenzertifikat, SDB, technisches Datenblatt mit INCI, Ursprung, Rückverfolgbarkeit.",
  excerpt:
    "Wie professionelle Einkäufer Muster schwarzer Seife testen, CoA, SDB und technisches Datenblatt lesen, Zertifikate prüfen und Abnahmekriterien für jede Lieferung festlegen.",
  image: "/image/about-production-fill.webp",
  imageAlt:
    "Hände in Handschuhen füllen dunkle, olivbraune schwarze Seifenpaste aus einem Großgebinde in einen etikettierten Tiegel auf einer Digitalwaage, dahinter aufgereihte leere Tiegel",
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
      text: "Marokkanische schwarze Seife bewerten Sie auf zwei parallelen Wegen: was die Paste selbst im Test leistet und was die Unterlagen über die Charge belegen, die Sie erhalten werden. Ein gutes Muster mit schwachen Dokumenten ist ein Risiko – ebenso wie perfekte Dokumente für eine Charge, die nicht dem Muster entspricht. Dieser Leitfaden bietet ein wiederholbares Musterprotokoll, erklärt, worauf Sie bei Analysenzertifikat (CoA), Sicherheitsdatenblatt (SDB), technischem Datenblatt und Ursprungszeugnis achten sollten, zeigt, wie Sie Zertifizierungen prüfen, und schließt mit einer Abnahme-Checkliste, die Sie für den Wareneingang anpassen können.",
    },

    { t: "h2", text: "Ein Protokoll zur Musterbewertung", id: "sample-protocol" },
    {
      t: "p",
      text: "Fordern Sie Muster an (wir liefern 250–500 g auf Anfrage, die Bedingungen werden in Ihrem Angebot bestätigt) und, wenn möglich, zwei verschiedene Chargen derselben Rezeptur. Der Vergleich zweier Chargen sagt mehr über die Konstanz aus als ein einzelner Tiegel. Notieren Sie die Chargennummer jedes Musters, bevor Sie es öffnen.",
    },
    { t: "h3", text: "Prüfungen bei Raumtemperatur" },
    {
      t: "ul",
      items: [
        "**Aussehen und Farbe:** Beldi-Seife ist eine weiche, glänzende Paste, typischerweise dunkel olivbraun bis fast schwarz. Gewisse Unterschiede zwischen Olivenölchargen sind normal; dokumentieren Sie sie, statt sie sofort abzulehnen.",
        "**Textur und Verteilbarkeit:** Nehmen Sie einen Spatel Paste und verteilen Sie ihn auf dem Handrücken (mit Handschuh). Sie sollte sich glatt verteilen lassen, ohne Körnchen (sofern die Rezeptur keine Tonerde enthält) und ohne harte Klumpen.",
        "**Geruch:** Eine natürliche Variante hat den typischen Geruch von Olivenseife; parfümierte Varianten sollten nach ihren angegebenen Zusätzen riechen. Notieren Sie ranzige, saure oder unerwartet starke, lösungsmittelartige Noten.",
        "**Abscheidung:** Achten Sie auf Flüssigkeit an der Oberfläche oder am Tiegelrand, ölige Schlieren oder eine trockene Kruste. Etwas Oberflächenfeuchtigkeit nach dem Transport kann vorkommen; deutliche Abscheidung sollten Sie mit dem Lieferanten besprechen.",
      ],
    },
    { t: "h3", text: "Prüfungen in der Anwendung" },
    {
      t: "ul",
      items: [
        "**Verhalten in warmem Wasser:** Reiben Sie eine kleine Menge zwischen nassen Händen. Sie sollte schnell weich werden und den für Kaliseife typischen gleitfähigen, schwachen Schaum bilden.",
        "**Abspülen:** Sie sollte sich mit warmem Wasser abspülen lassen, ohne einen schweren Film zu hinterlassen.",
        "**Chargenvergleich:** Testen Sie beide Chargen nebeneinander mit gleicher Menge, Wassertemperatur und Testperson. Halten Sie die Ergebnisse in einer kurzen Tabelle fest, damit Einkauf und Therapeuten dasselbe Vokabular verwenden.",
      ],
    },
    {
      t: "p",
      text: "Bewahren Sie einen Teil jedes freigegebenen Musters versiegelt und gekennzeichnet als Referenz für künftige Lieferungen auf.",
    },

    { t: "h2", text: "Das Analysenzertifikat (CoA) lesen", id: "coa" },
    {
      t: "p",
      text: "Ein CoA gibt Prüfergebnisse für eine bestimmte Charge wieder. Es ist nur nützlich, wenn Sie es der erhaltenen Ware zuordnen können.",
    },
    {
      t: "ul",
      items: [
        "**Chargennummer**, die mit dem Etikett auf Gebinde oder Tiegel übereinstimmt, dazu Produktname und Analysedatum.",
        "**Parameter** wie Aussehen, Farbe, Geruch, pH-Wert sowie Feuchtigkeits- oder Feststoffgehalt; manche CoAs enthalten mikrobiologische Keimzahlen.",
        "**Spezifikationsgrenzen neben den Ergebnissen.** Ein CoA, das nur Ergebnisse ohne Akzeptanzbereich zeigt, sagt nicht aus, ob die Charge bestanden hat.",
        "**Methodenangaben**, sofern vorhanden, und wer die Prüfung durchgeführt hat (hausintern oder externes Labor).",
        "**Freigabe** mit Name oder Funktion und Datum.",
      ],
    },
    {
      t: "p",
      text: "Erwarten Sie einen alkalischen pH-Wert, wie bei jeder echten Seife; der Wert im CoA sollte innerhalb des in der Spezifikation festgelegten Bereichs liegen. Wenn Ihr Sicherheitsbewerter mikrobiologische Daten benötigt, fragen Sie vor der Bestellung, ob diese enthalten sind oder für Ihre Charge geprüft werden können.",
    },

    { t: "h2", text: "Sicherheitsdatenblatt (SDB)", id: "sds" },
    {
      t: "p",
      text: "Das SDB ist ein Arbeitsschutzdokument für Personen, die das Material lagern, handhaben und transportieren – nicht für Verbraucher. Es folgt einem standardisierten Aufbau mit 16 Abschnitten: Bezeichnung, mögliche Gefahren, Zusammensetzung, Erste Hilfe, Brandbekämpfung, Maßnahmen bei unbeabsichtigter Freisetzung, Handhabung und Lagerung, Expositionsbegrenzung, physikalische und chemische Eigenschaften, Stabilität, Toxikologie, Umwelt, Entsorgung, Transport, Rechtsvorschriften und sonstige Angaben. Prüfen Sie, ob Produktname und Lieferantenangaben übereinstimmen, ob das Überarbeitungsdatum aktuell ist und ob die Abschnitte 7 (Handhabung und Lagerung) und 8 (Expositionsbegrenzung) für Ihr Lager oder Spa praxistauglich sind.",
    },

    { t: "h2", text: "Technisches Datenblatt und INCI", id: "tds-inci" },
    {
      t: "p",
      text: "Das technische Datenblatt bzw. die Produktspezifikation beschreibt das Produkt allgemein: Beschreibung, Aussehen, typische Parameter mit Bereichen, Haltbarkeit, Lagerbedingungen, Verpackung und die INCI-Liste der Bestandteile. Aus diesem Dokument übernehmen Sie die Angaben für Ihr Etikett.",
    },
    {
      t: "p",
      text: "INCI-Bezeichnungen folgen festen Konventionen. Verseiftes Olivenöl in einer Kaliseife wird zum Beispiel üblicherweise als **Potassium Olivate** deklariert, Arganöl als **Argania Spinosa Kernel Oil**. Schreibweisen und Reihenfolge der Bestandteile hängen von der tatsächlichen Rezeptur ab; maßgeblich für das gekaufte Produkt ist daher das technische Datenblatt des Lieferanten. Die CosIng-Datenbank der Europäischen Kommission hilft bei der Prüfung der Schreibweise einer INCI-Bezeichnung, hat aber nur informativen Charakter: Dass ein Name dort erscheint, bedeutet nicht, dass ein Inhaltsstoff für eine bestimmte Verwendung zugelassen ist.",
    },

    { t: "h2", text: "Ursprungszeugnis", id: "certificate-of-origin" },
    {
      t: "p",
      text: "Ein Ursprungszeugnis ist ein Handelsdokument für den Zoll. Es gibt an, wo die Ware hergestellt wurde, und ist in der Regel einer bestimmten Sendung und Rechnung zugeordnet. Es kann für Zölle und Präferenzbehandlung relevant sein. Es ist kein Qualitätsdokument und sagt nichts über die Zusammensetzung der Seife aus.",
    },

    { t: "h2", text: "Zertifizierungen und Dokumente", id: "certifications" },
    {
      t: "p",
      text: "Dokumente wie CoA und SDB beschreiben ein Produkt oder eine Charge. Zertifizierungen werden von einer dritten Stelle für einen namentlich genannten Unternehmer und einen festgelegten Geltungsbereich ausgestellt. Behandeln Sie jede Zertifizierungsangabe als etwas, das zu prüfen ist:",
    },
    {
      t: "ul",
      items: [
        "Ein Bio-Zertifikat hat einen **Inhaber**, eine **Zertifikatsnummer**, einen **Geltungsbereich** mit den abgedeckten Produkten oder Tätigkeiten, eine **ausstellende Stelle** und ein **Ablauf- oder Gültigkeitsdatum**. Prüfen Sie, ob der Inhaber das Unternehmen ist, bei dem Sie kaufen, und ob schwarze Seife im Geltungsbereich liegt.",
        "Prüfen Sie das Zertifikat in der öffentlichen Datenbank der Zertifizierungsstelle oder direkt bei der Stelle, nicht nur anhand eines per E-Mail gesendeten PDFs.",
        "Eine **GMP-Erklärung** mit Bezug auf GMP für Kosmetik (ISO 22716) beschreibt Leitlinien für Herstellung, Kontrolle, Lagerung und Versand von Kosmetika. Fragen Sie, ob es sich um eine Eigenerklärung oder ein auditiertes Zertifikat handelt – und von wem.",
        "**Eine FDA-Registrierung des Betriebs ist keine Produktzulassung.** Die FDA stellt klar, dass Registrierung und Listung kein Zulassungsverfahren sind und eine Registrierungsnummer keine FDA-Zulassung des Betriebs oder seiner Produkte bedeutet.",
      ],
    },
    {
      t: "p",
      text: "Wir stellen CoA, SDB, technisches Datenblatt mit INCI und Ursprungszeugnis auf Anfrage bereit. Zertifizierungen zeigen wir auf dieser Website nur, wenn sie mit Inhaber, Nummer, Geltungsbereich und Ablaufdatum verifiziert wurden.",
    },

    { t: "h2", text: "Chargenrückverfolgbarkeit und Rückstellmuster", id: "traceability" },
    {
      t: "p",
      text: "Jeder Behälter, den Sie erhalten, sollte eine Chargennummer tragen, die mit dem CoA und den Lieferpapieren übereinstimmt. Erfassen Sie auf Ihrer Seite die Chargennummer beim Wareneingang und erneut, wenn ein Gebinde geöffnet oder umgefüllt wird. Bewahren Sie von jeder eingehenden Charge ein Rückstellmuster mindestens für die Haltbarkeitsdauer des Produkts auf, damit sich jede Kundenanfrage mit unberührtem Material abgleichen lässt. Fragen Sie Ihren Lieferanten, ob er ebenfalls Rückstellmuster aufbewahrt und wie schnell er eine chargenbezogene Frage beantworten kann.",
    },

    { t: "h2", text: "Lagerung und Haltbarkeit", id: "storage-shelf-life" },
    {
      t: "p",
      text: "Die Haltbarkeit ist im technischen Datenblatt und bei Verkaufstiegeln auf dem Etikett angegeben. Damit das Produkt innerhalb dieser Frist bleibt: Behälter verschlossen halten, kühl und trocken lagern, fern von direkter Wärme und Sonnenlicht, saubere, trockene Utensilien verwenden und niemals Wasser in Tiegel oder Gebinde geben. Warme, feuchte Lagerung und zugesetztes Wasser sind anerkannte Wege für mikrobielles Wachstum in Kosmetika. Verbrauchen Sie ältere Chargen zuerst.",
    },

    { t: "h2", text: "Abnahme-Checkliste für Einkäufer", id: "acceptance-checklist" },
    {
      t: "table",
      head: ["Prüfpunkt", "Annehmen, wenn", "Dokumentieren"],
      rows: [
        ["Verpackung", "Behälter versiegelt, unbeschädigt, Deckel intakt", "Fotos etwaiger Schäden"],
        ["Kennzeichnung", "Produktname, Nettogewicht und Chargennummer lesbar", "Erhaltene Chargennummern"],
        ["Dokumente", "CoA-Charge stimmt mit Behältern überein; technisches Datenblatt und SDB aktuell", "Dokumentenreferenzen"],
        ["CoA-Ergebnisse", "Alle Ergebnisse innerhalb der Spezifikationsgrenzen", "Etwaige Grenzwerte"],
        ["Aussehen und Geruch", "Entsprechen dem freigegebenen Referenzmuster", "Notizen im Vergleich zur Referenz"],
        ["Textur", "Glatt, gut verteilbar, keine deutliche Abscheidung", "Notizen im Vergleich zur Referenz"],
        ["Anwendungstest", "Wird in warmem Wasser weich, lässt sich sauber abspülen", "Testperson und Datum"],
        ["Rückstellmuster", "Entnommen und eingelagert", "Lagerort und Datum"],
      ],
      caption: "Passen Sie die Kriterien an Ihre eigene Spezifikation und Ihr Qualitätssystem an",
    },
    {
      t: "p",
      text: "Wenn Sie noch Lieferanten vergleichen, behandelt unser Leitfaden zur [Wahl eines Lieferanten für marokkanische schwarze Seife](/blog/choose-moroccan-black-soap-supplier) die kommerzielle Seite, und [Was ist marokkanische schwarze Seife?](/blog/what-is-moroccan-black-soap) erklärt das Produkt selbst. Für ein bestimmtes Produkt fordern Sie Dokumente zur [natürlichen Beldi-Seife](/products/natural-beldi-soap) an oder fragen Sie nach [individuellen Formulierungen](/products/custom-formulations) – über unsere [Kontaktseite](/contact).",
    },
  ],
  faq: [
    {
      q: "Kann ich das Analysenzertifikat (CoA) vor der Bestellung erhalten?",
      a: "In der Angebotsphase können Sie ein repräsentatives CoA und das technische Datenblatt anfordern, um Parameter und Grenzwerte zu prüfen. Fordern Sie vor dem Versand das CoA der Ihrer Bestellung zugeordneten Charge an und prüfen Sie, ob die Chargennummer mit den erhaltenen Behältern übereinstimmt.",
    },
    {
      q: "Warum unterscheidet sich die Farbe zwischen zwei Chargen leicht?",
      a: "Schwarze Seife wird aus Olivenöl hergestellt, das von Ernte zu Ernte natürlich variiert. Kleine Farbunterschiede sind zu erwarten; vereinbaren Sie mit Ihrem Lieferanten, welche Spanne akzeptabel ist, und beurteilen Sie anhand Ihres Referenzmusters.",
    },
    {
      q: "Ist ein CoA eines externen Labors besser als ein hausinternes?",
      a: "Nicht automatisch. Entscheidend ist, dass Methode, Grenzwerte und Charge klar sind. Für bestimmte Parameter, die Ihr Sicherheitsbewerter oder Kunde verlangt, können Sie eine externe Prüfung anfordern und vereinbaren, wer die Kosten trägt.",
    },
  ],
  sources: [
    {
      label: "Verordnung (EG) Nr. 1223/2009 über kosmetische Mittel (EUR-Lex)",
      url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32009R1223",
    },
    {
      label: "ISO 22716:2007 Kosmetik – Gute Herstellungspraxis (GMP) (ISO)",
      url: "https://www.iso.org/standard/36437.html",
    },
    {
      label: "CosIng: Datenbank kosmetischer Inhaltsstoffe (Europäische Kommission)",
      url: "https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-ingredient-database_en",
    },
    {
      label: "Registrierung und Listung von Kosmetikbetrieben und -produkten (U.S. FDA, englisch)",
      url: "https://www.fda.gov/cosmetics/registration-listing-cosmetic-product-facilities-and-products",
    },
    {
      label: "Mikrobiologische Sicherheit von Kosmetika (U.S. FDA, englisch)",
      url: "https://www.fda.gov/cosmetics/potential-contaminants-cosmetics/microbiological-safety-and-cosmetics",
    },
  ],
  cta: {
    title: "Produktdokumentation anfordern",
    text: "Fordern Sie zusammen mit Mustern CoA, SDB, technisches Datenblatt mit INCI und Ursprungszeugnis für die Rezepturen an, die Sie prüfen.",
    label: "Produktdokumentation anfordern",
    href: "/contact",
  },
};

export default article;
