import type { ArticleContent } from '../../types';

const article: ArticleContent = {
  slug: "black-soap-quality-documentation-guide",
  category: "quality",
  "metaTitle": "Black Soap Quality and Documents: Buyer Guide",
  title: "How to Evaluate the Quality and Documentation of Moroccan Black Soap",
  description:
    "A buyer's protocol for judging Moroccan black soap samples and documents: COA, SDS, TDS with INCI, origin, certifications, traceability and storage.",
  excerpt:
    "How professional buyers test black soap samples, read a COA, SDS and TDS, verify certificates and set acceptance criteria for every delivery.",
  image: "/image/about-production-fill.webp",
  imageAlt:
    "Gloved hands spooning dark olive-brown black soap paste from a bulk tub into a labelled jar on a digital scale, with empty jars lined up behind",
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
      text: "You evaluate Moroccan black soap in two parallel tracks: what the paste itself does on the bench, and what the paperwork proves about the lot you will receive. A good sample with weak documents is a risk, and so are perfect documents for a lot that does not match the sample. This guide gives a repeatable sample protocol, explains what to look for in a COA, SDS, TDS and certificate of origin, shows how to verify certifications, and ends with an acceptance checklist you can adapt for incoming goods.",
    },

    { t: "h2", text: "A sample evaluation protocol", id: "sample-protocol" },
    {
      t: "p",
      text: "Request samples (we supply 250–500 g on request, with conditions confirmed in your quote) and, if possible, two different lots of the same formulation. Comparing two lots tells you more about consistency than any single jar. Note the lot number of each sample before you open it.",
    },
    { t: "h3", text: "Checks at room temperature" },
    {
      t: "ul",
      items: [
        "**Appearance and colour:** Beldi soap is a soft, glossy paste, typically dark olive-brown to near black. Some variation between olive-oil lots is normal; record it rather than reject it outright.",
        "**Texture and spreadability:** take a spatula of paste and spread it on the back of a gloved hand. It should spread smoothly without grit (unless the formulation contains clay) and without hard lumps.",
        "**Odour:** a natural version has a characteristic olive-soap smell; scented versions should smell of their declared additions. Note any rancid, sour or unexpectedly strong solvent-like notes.",
        "**Separation:** look for liquid pooling on the surface or at the edges of the jar, oily streaks or a dry crust. A little surface moisture after transport can occur; marked separation should be discussed with the supplier.",
      ],
    },
    { t: "h3", text: "Checks in use" },
    {
      t: "ul",
      items: [
        "**Behaviour in warm water:** rub a small amount between wet hands. It should soften quickly and produce a slippery, low lather typical of potassium soap.",
        "**Rinse:** it should rinse away with warm water without leaving a heavy film.",
        "**Lot comparison:** run both lots side by side with the same amount, water temperature and tester. Record results in a short table so your purchasing team and therapists use the same vocabulary.",
      ],
    },
    {
      t: "p",
      text: "Keep part of each approved sample, sealed and labelled, as your reference for future deliveries.",
    },

    { t: "h2", text: "Reading the certificate of analysis (COA)", id: "coa" },
    {
      t: "p",
      text: "A COA reports test results for one specific lot. It is only useful if you can link it to the goods you received.",
    },
    {
      t: "ul",
      items: [
        "**Batch number** that matches the label on the tub or jar, plus product name and date of analysis.",
        "**Parameters** such as appearance, colour, odour, pH, and moisture or solids content; some COAs include microbiological counts.",
        "**Specification limits next to results.** A COA showing only results, without the acceptance range, does not tell you whether the lot passed.",
        "**Method references** where given, and who performed the test (in-house or external laboratory).",
        "**Sign-off** with a name or function and a date.",
      ],
    },
    {
      t: "p",
      text: "Expect an alkaline pH, as with all true soaps; the value on the COA should fall within the range set in the specification. If you need microbiological data for your safety assessor, ask before ordering whether it is included or can be tested for your lot.",
    },

    { t: "h2", text: "Safety data sheet (SDS)", id: "sds" },
    {
      t: "p",
      text: "The SDS is a workplace document, written for people who store, handle and transport the material, not for consumers. It follows a standard 16-section format covering identification, hazards, composition, first aid, firefighting, accidental release, handling and storage, exposure controls, physical and chemical properties, stability, toxicology, ecology, disposal, transport, regulatory information and other information. Check that the product name and supplier details match, that the revision date is recent, and that sections 7 (handling and storage) and 8 (exposure controls) are practical for your warehouse or spa.",
    },

    { t: "h2", text: "Technical data sheet and INCI", id: "tds-inci" },
    {
      t: "p",
      text: "The TDS, or product specification, describes the product in general: description, appearance, typical parameters with ranges, shelf life, storage conditions, packaging and the INCI ingredient list. It is the document you copy from when writing a label.",
    },
    {
      t: "p",
      text: "INCI names follow established conventions. Saponified olive oil in a potassium soap, for example, is commonly declared as **Potassium Olivate**, and argan oil as **Argania Spinosa Kernel Oil**. Spellings and the order of ingredients vary with the actual formulation, so the supplier's TDS is authoritative for the product you buy. The European Commission's CosIng database is useful for checking how an INCI name is spelled, but it is informative only: a name appearing there does not mean an ingredient is approved for a given use.",
    },

    { t: "h2", text: "Certificate of origin", id: "certificate-of-origin" },
    {
      t: "p",
      text: "A certificate of origin is a trade document for customs. It states where the goods were produced and is typically linked to a specific shipment and invoice. It can matter for duties and preferential tariff treatment. It is not a quality document and says nothing about the composition of the soap.",
    },

    { t: "h2", text: "Certifications versus documents", id: "certifications" },
    {
      t: "p",
      text: "Documents such as the COA and SDS describe a product or lot. Certifications are issued by a third party to a named operator for a defined scope. Treat any certification claim as something to verify:",
    },
    {
      t: "ul",
      items: [
        "An organic certificate has a **holder**, a **certificate number**, a **scope** listing the products or activities covered, an **issuing body** and an **expiry or validity date**. Check that the holder is the company you are buying from and that black soap is within scope.",
        "Verify the certificate in the certifier's own public database or by contacting the certifier directly, not only from a PDF sent by email.",
        "A **GMP statement** referring to ISO 22716 describes guidelines for production, control, storage and shipment of cosmetics. Ask whether it is a self-declaration or an audited certificate, and by whom.",
        "**FDA facility registration is not product approval.** FDA states that registration and listing are not an approval programme and that a registration number does not indicate FDA approval of the facility or its products.",
      ],
    },
    {
      t: "p",
      text: "We provide COA, SDS, TDS with INCI and certificate of origin on request. We do not display certifications on this site unless they have been verified with holder, number, scope and expiry.",
    },

    { t: "h2", text: "Batch traceability and retained samples", id: "traceability" },
    {
      t: "p",
      text: "Every container you receive should carry a batch or lot number that matches the COA and the delivery documents. On your side, record the lot number at goods receipt and again when a tub is opened or decanted. Keep a retained sample of each incoming lot for at least the product's shelf life, so that any customer query can be compared against untouched material. Ask your supplier whether they also retain samples and how quickly they can answer a lot-specific question.",
    },

    { t: "h2", text: "Storage and shelf life", id: "storage-shelf-life" },
    {
      t: "p",
      text: "Shelf life is stated on the TDS and, for retail jars, on the label. To keep the product within it: keep containers closed, store them in a cool, dry place away from direct heat and sunlight, use clean dry tools, and never add water to the jar or tub. Warm, damp storage and added water are recognised routes to microbial growth in cosmetics. Use older lots first.",
    },

    { t: "h2", text: "Buyer's acceptance checklist", id: "acceptance-checklist" },
    {
      t: "table",
      head: ["Check", "Accept if", "Record"],
      rows: [
        ["Packaging", "Containers sealed, undamaged, lids intact", "Photos of any damage"],
        ["Labelling", "Product name, net weight and lot number legible", "Lot numbers received"],
        ["Documents", "COA lot matches containers; TDS and SDS current", "Document references"],
        ["COA results", "All results within specification limits", "Any borderline values"],
        ["Appearance and odour", "Consistent with approved reference sample", "Notes vs reference"],
        ["Texture", "Smooth, spreadable, no marked separation", "Notes vs reference"],
        ["Use test", "Softens in warm water, rinses cleanly", "Tester and date"],
        ["Retained sample", "Taken and stored", "Location and date"],
      ],
      caption: "Adapt the criteria to your own specification and quality system",
    },
    {
      t: "p",
      text: "If you are still comparing suppliers, our guide to [choosing a Moroccan black soap supplier](/blog/choose-moroccan-black-soap-supplier) covers the commercial side, and [what is Moroccan black soap](/blog/what-is-moroccan-black-soap) explains the product itself. For a specific product, request documents for [Natural Beldi Soap](/products/natural-beldi-soap) or ask about [custom formulations](/products/custom-formulations) through our [contact](/contact) page.",
    },
  ],
  faq: [
    {
      q: "Can I get the COA before I place an order?",
      a: "You can request a representative COA and the TDS at quotation stage to check the parameters and limits. Before shipment, ask for the COA of the lot allocated to your order and check that its batch number matches the containers you receive.",
    },
    {
      q: "Why does colour differ slightly between two lots?",
      a: "Black soap is made from olive oil, which varies naturally from harvest to harvest. Small colour differences are expected; agree with your supplier which range is acceptable and use your retained reference sample to judge.",
    },
    {
      q: "Is a COA from an external laboratory better than an in-house one?",
      a: "Not automatically. What matters is that the method, limits and lot are clear. For specific parameters your safety assessor or customer requires, you can ask for an external test and agree who pays for it.",
    },
  ],
  sources: [
    {
      label: "Regulation (EC) No 1223/2009 on cosmetic products (EUR-Lex)",
      url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32009R1223",
    },
    {
      label: "ISO 22716:2007 Cosmetics: Good Manufacturing Practices (ISO)",
      url: "https://www.iso.org/standard/36437.html",
    },
    {
      label: "CosIng: cosmetic ingredient database (European Commission)",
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
    title: "Request product documentation",
    text: "Ask for the COA, SDS, TDS with INCI and certificate of origin for the formulations you are evaluating, along with samples.",
    label: "Request Product Documentation",
    href: "/contact",
  },
};

export default article;
