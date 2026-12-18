import type { ArticleContent } from '../../types';

const article: ArticleContent = {
  slug: "hammam-products-for-professional-spas",
  category: "ritual",
  "metaTitle": "Moroccan Hammam Products for Spas and Hotels",
  title: "Essential Moroccan Hammam Products for Professional Spas and Hotels",
  description:
    "Build a hammam menu around Moroccan black soap: the core kit, how soap and kessa glove work together, treatment flow, back-bar hygiene and stock planning.",
  excerpt:
    "The core kit, treatment flow, hygiene routines and stock planning behind a professional hammam menu built around Moroccan black soap.",
  image: "/image/about-hammam-scene.webp",
  imageAlt:
    "Copper bowl of dark Moroccan black soap paste, a black kessa exfoliating glove and an amber bottle on a marble slab in a steam-filled hammam with green zellige tiles",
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
      text: "A professional hammam treatment needs fewer products than most spa menus, but each one has a defined job. At its centre is Moroccan black soap, a soft olive-oil potassium soap paste that cleanses and softens the skin in the warmth of the steam room. Around it sit the kessa glove for mechanical exfoliation, rhassoul clay, a body oil, linen and a few bowls. This guide explains how those elements fit together, how to run the back bar hygienically and how to plan soap stock from your own data.",
    },
    {
      t: "note",
      title: "Our focus",
      text: "We supply black soap only. Kessa gloves, clay, oils and textiles are described here as part of the ritual so you can build a complete menu; source them from suppliers you trust.",
    },

    { t: "h2", text: "The core hammam kit", id: "core-kit" },
    {
      t: "table",
      head: ["Item", "Role in the treatment", "Back-bar note"],
      rows: [
        ["Moroccan black soap", "Cleanses and softens the skin before exfoliation", "Portioned from a bulk tub into a single-client bowl"],
        ["Kessa glove", "Mechanical exfoliation after the soap has been rinsed", "One glove per client, or a laundering protocol you can document"],
        ["Rhassoul clay", "Optional mask or wrap step after exfoliation", "Mix per client; do not store mixed clay"],
        ["Argan or other body oil", "Closing massage or finishing step", "Dispense from a pump or decanter, never by dipping"],
        ["Fouta and towels", "Draping, warmth and drying", "Fresh linen per client"],
        ["Bowls and spatulas", "Portioning and mixing", "Washed and dried between clients"],
      ],
    },

    { t: "h2", text: "How the soap and the glove divide the work", id: "soap-and-glove" },
    {
      t: "p",
      text: "Clients often assume the soap is the exfoliant. It is not. Black soap is applied to warm, damp skin and left on for a few minutes so that it cleanses and softens the surface. It is then rinsed off, and the **kessa glove** does the mechanical exfoliation. Explaining this to therapists matters for two reasons: it sets realistic client expectations, and it stops staff from scrubbing with soap on the skin, which makes the glove step less controlled.",
    },
    {
      t: "p",
      text: "Like all true soaps, Moroccan black soap is alkaline; the exact pH of each lot appears on its certificate of analysis. That is normal for soap, and it is one reason the product is rinsed off thoroughly rather than left on. For the client-facing version of the ritual, see our guide on [how to use Moroccan black soap in the hammam](/blog/how-to-use-moroccan-black-soap-hammam).",
    },

    { t: "h2", text: "Building the treatment sequence", id: "treatment-sequence" },
    {
      t: "p",
      text: "Every spa adapts the ritual to its facilities and timings. The sequence below reflects common practice and gives therapists a shared starting point, not a fixed rule:",
    },
    {
      t: "ol",
      items: [
        "**Warm-up:** time in the steam room or a warm shower so the skin is warm and damp.",
        "**Soap application:** a thin layer of black soap spread over the body with the hands, avoiding the eyes and any broken skin.",
        "**Resting time:** the client relaxes while the soap works; many spas leave it for a few minutes and adjust to the client's comfort.",
        "**Rinse:** thorough rinsing with warm water until the skin no longer feels slippery.",
        "**Kessa exfoliation:** long strokes with the glove on damp skin, pressure adjusted to the client and the body area.",
        "**Rinse again**, then an optional rhassoul mask or wrap, rinsed in turn.",
        "**Finish:** body oil, rest and water or tea.",
      ],
    },
    { t: "h3", text: "Menu positions" },
    {
      t: "p",
      text: "A short express ritual can stop after the kessa step; a signature ritual adds clay, massage and a longer rest. Keeping the same soap and sequence across durations makes training simpler and stock easier to forecast.",
    },

    { t: "h2", text: "Choosing a formulation for each menu position", id: "choosing-formulations" },
    {
      t: "table",
      head: ["Formulation", "Character", "Where it fits on the menu"],
      rows: [
        ["[Natural Beldi Soap](/products/natural-beldi-soap)", "Olive-oil base, no added scent", "Default for every ritual; the simplest choice when clients ask for fragrance-free"],
        ["[Eucalyptus Black Soap](/products/eucalyptus-black-soap)", "Fresh scent from eucalyptus essential oil", "Signature or seasonal ritual where the aroma is part of the experience"],
        ["[Rhassoul Black Soap](/products/rhassoul-black-soap)", "Olive base with rhassoul clay", "Rituals themed around Moroccan clay, or a premium upgrade"],
      ],
    },
    {
      t: "p",
      text: "Many spas keep the natural version as the house product and add one scented option, so therapists can switch if a client prefers no fragrance. Essential oils add fragrance allergens, so record which formulation each client received. Our [formulations comparison](/blog/black-soap-formulations-compared) goes into texture and scent differences.",
    },

    { t: "h2", text: "Back-bar hygiene", id: "back-bar-hygiene" },
    {
      t: "p",
      text: "Black soap is a water-containing paste, and the bulk tub is opened many times a day in a warm, humid room. Water and fingers are both recognised routes for contaminating cosmetics, so the rules are simple and should be written down:",
    },
    {
      t: "ul",
      items: [
        "**Portion, don't dip.** Take the soap out of the bulk tub with a clean, dry spatula into a single-client bowl. Never put hands, wet or dry, into the tub.",
        "**No water into the tub.** Do not dilute soap in the original container and do not leave the lid open in the steam room.",
        "**Leftovers are discarded.** Soap left in a client's bowl does not go back into the tub.",
        "**Labelled decanters.** If you transfer soap into smaller containers for treatment rooms, label each with product name, lot number and date of transfer, and clean the decanter before refilling.",
        "**Store the tub outside the wet area.** Keep it closed, in a cool, dry place, away from direct heat and sunlight.",
        "**Record lot numbers** of the tubs in use, so you can trace any client query to a lot.",
      ],
    },

    { t: "h2", text: "Briefing staff on client contraindications", id: "contraindications" },
    {
      t: "p",
      text: "The consultation should be done before the client enters the hammam. Train therapists to skip or adapt the soap and kessa steps when a client reports or shows:",
    },
    {
      t: "ul",
      items: [
        "broken, cut, irritated or inflamed skin in the area to be treated;",
        "sunburn or very recent sun exposure;",
        "recent aesthetic procedures such as peels, laser treatments, waxing or shaving in the area;",
        "a skin condition under medical care, or a known sensitivity to soap or any listed ingredient.",
      ],
    },
    {
      t: "p",
      text: "When in doubt, the therapist should leave the area untreated and suggest the client checks with their doctor. If your protocol includes a patch test, apply a small amount to a discreet area such as the inner forearm, rinse, and do not proceed if redness, itching or burning appears. Stop the treatment and rinse immediately if a client reports discomfort. Avoid claiming that the ritual suits every skin; a cleansing soap followed by exfoliation is not right for everyone on every day.",
    },

    { t: "h2", text: "Planning soap stock from your own data", id: "stock-planning" },
    {
      t: "p",
      text: "Consumption varies with body size, the thickness of the layer and how each therapist works, so the most reliable figure is the one you measure yourself. Run a trial week:",
    },
    {
      t: "ol",
      items: [
        "Weigh the bulk tub at the start of each day.",
        "Log the number of rituals by type (express, signature, couple).",
        "Weigh the tub again at the end of the day and divide the grams used by the number of treatments.",
        "Average across therapists and days to get a working grams-per-treatment figure for each ritual.",
        "Multiply by forecast bookings, add a safety margin, and compare with tub sizes.",
      ],
    },
    {
      t: "p",
      text: "Professional tubs come in 2, 5, 10 and 25 kg, and [bulk orders](/bulk-order) start at 5 kg. Smaller tubs are opened and emptied faster, which helps hygiene in low-volume spas; larger tubs suit busy hotel hammams that portion into decanters. Allow for preparation, usually 7–21 days depending on volume and labelling, plus transit, when you set your reorder point. Our article on [bulk vs retail-ready black soap](/blog/bulk-vs-retail-ready-black-soap) helps if you also want to sell jars at reception.",
    },
    {
      t: "p",
      text: "Samples of 250–500 g are available on request, with conditions confirmed in your quote, which is enough to train therapists and run part of a trial. [Contact us](/contact) with your treatment volume and the formulations you are considering.",
    },
  ],
  faq: [
    {
      q: "Can I offer black soap in the retail area as well as on the back bar?",
      a: "Yes. Many spas use bulk tubs in the treatment rooms and sell the same formulation in retail jars, which lets clients repeat the ritual at home. Retail jars can also be ordered under your own brand through private label.",
    },
    {
      q: "Should therapists wear gloves when applying black soap?",
      a: "That is a decision for your own hygiene policy. Whatever you choose, portion the soap with a clean spatula before application so hands never touch the bulk tub.",
    },
    {
      q: "Does the soap change if the tub is exposed to steam?",
      a: "Water entering the tub can change texture and raises the risk of microbial contamination, which is why the tub should stay closed and outside the wet area. Discard product that has visibly changed and note the lot number.",
    },
  ],
  sources: [
    {
      label: "Microbiological Safety and Cosmetics (U.S. FDA)",
      url: "https://www.fda.gov/cosmetics/potential-contaminants-cosmetics/microbiological-safety-and-cosmetics",
    },
    {
      label: "Use cosmetics safely (Health Canada)",
      url: "https://www.canada.ca/en/health-canada/services/cosmetics/cosmetics-safety.html",
    },
  ],
  cta: {
    title: "Supply your hammam back bar",
    text: "Tell us your treatment volume and preferred formulations. We will confirm tub sizes, sample conditions and preparation time in a written quote.",
    label: "Request a Wholesale Quote",
    href: "/bulk-order",
  },
};

export default article;
