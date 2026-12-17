/*!
 * site-config.js — the ONE file you edit to rebrand this template.
 * Everything on the page (brand, colours, contact details, services, areas,
 * reviews, FAQs, trust badges and feature switches) is driven from here.
 * Load order: site-config.js  ->  app.js
 */
window.SITE_CONFIG = {
  /* ------------------------------------------------------------------
   * TEMPLATE PREVIEW BANNER
   * Set enabled:false once the site belongs to a real client.
   * ---------------------------------------------------------------- */
  preview: {
    enabled: true,
    text: "WINJO Digital Template Preview — example business, numbers and reviews.",
  },

  /* ------------------------------------------------------------------
   * BRAND
   * ---------------------------------------------------------------- */
  brand: {
    name: "Vanguard House Removals",
    shortName: "Vanguard",
    tagline: "Removals & Storage",
    legalName: "Vanguard House Removals",
    region: "Lancashire & UK-Wide",
    // Optional logo image path (e.g. "assets/logo.svg"). Leave empty to use the built-in SVG mark.
    logo: "",
  },

  /* ------------------------------------------------------------------
   * THEME — mapped to CSS variables (--c-navy, --c-bg, --c-accent ...)
   * ---------------------------------------------------------------- */
  theme: {
    navy: "#0D1526",
    navySoft: "#16213A",
    background: "#F8FAFC",
    surface: "#FFFFFF",
    accent: "#F97316",
    accentDark: "#EA580C",
    text: "#0F172A",
    muted: "#475569",
    headingFont: "'Bricolage Grotesque', 'Inter', system-ui, sans-serif",
    bodyFont: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
  },

  /* ------------------------------------------------------------------
   * CONTACT (demo values — Ofcom reserved drama numbers)
   * ---------------------------------------------------------------- */
  contact: {
    phoneDisplay: "01253 496002",
    phoneTel: "+441253496002",
    whatsappDisplay: "07700 900102",
    whatsappNumber: "447700900102", // international format, digits only
    email: "hello@example.com",
    addressLocality: "Blackpool",
    addressRegion: "Lancashire",
    addressCountry: "GB",
    hours: "Mon–Sat 7am–7pm, Sun 9am–5pm",
  },

  site: {
    url: "https://template-removals.vercel.app",
    title: "Vanguard House Removals | House Removals & Storage in Lancashire & UK-Wide",
    description:
      "Careful, fully insured house removals, packing and storage across Lancashire and the UK. Get a free, no-obligation quote in under a minute.",
  },

  /* ------------------------------------------------------------------
   * FEATURE SWITCHES
   * ---------------------------------------------------------------- */
  features: {
    showWhatsApp: true,
    showStorage: true,
    showReviews: true,
    showAreas: true,
    showPricingGuide: true,
    showProcess: true,
    showFaq: true,
    showStickyBar: true,
    showGallery: true,
    // Show the "Send My Quote Request" button that emails the enquiry via /api/enquiry.
    showEmailForm: true,
    showTemplateBanner: true,
  },

  /* ------------------------------------------------------------------
   * HERO
   * ---------------------------------------------------------------- */
  hero: {
    eyebrow: "Lancashire & UK-Wide Removals",
    headline: "Stress-free house moves,",
    headlineAccent: "handled with care.",
    sub: "Fully insured removals, packing and storage from a friendly local crew. Tell us where you're moving and get a free quote in under a minute.",
    points: ["Free, no-obligation quotes", "Protective blankets & covers included", "Home or video survey available"],
    starterTitle: "Where are you moving?",
    starterCta: "Start My Free Quote",
    // Hero photo (local file in assets/images). Leave src empty to use the built-in SVG illustration.
    image: {
      src: "assets/images/removal-van-suburban-street.jpg",
      alt: "Removals driver carrying stacked cardboard boxes beside a van parked on a residential street",
    },
  },

  /* ------------------------------------------------------------------
   * PHOTO GALLERY (local royalty-free photos in assets/images)
   * Set features.showGallery:false to hide. Use 3 photos for a balanced row.
   * ---------------------------------------------------------------- */
  gallery: {
    eyebrow: "Careful Hands",
    title: "Packed, protected and moved with care",
    photos: [
      { src: "assets/images/movers-unloading-van.jpg", alt: "Two movers passing a cardboard box out of the back of a removals van" },
      { src: "assets/images/couple-packing-labelled-boxes.jpg", alt: "Couple packing and labelling cardboard boxes ready for moving day" },
      { src: "assets/images/packed-boxes-in-new-home.jpg", alt: "Labelled moving boxes and a taped packing box in a bright living room" },
    ],
  },

  /* ------------------------------------------------------------------
   * TRUST BAR
   * ---------------------------------------------------------------- */
  trust: [
    { icon: "shield", title: "Fully Insured", text: "Goods in Transit & Public Liability" },
    { icon: "blanket", title: "Blankets Included", text: "Furniture wrapped & protected" },
    { icon: "crew", title: "1–3 Man Crews", text: "The right team for your move" },
    { icon: "map", title: "UK-Wide Coverage", text: "Local, long-distance & nationwide" },
  ],

  /* ------------------------------------------------------------------
   * QUOTE WIZARD
   * ---------------------------------------------------------------- */
  quote: {
    storageKey: "vanguard-removals-quote-v1",
    moveSizes: [
      { id: "studio", label: "Studio / Bedsit", desc: "A few rooms' worth of boxes and small furniture", crew: "1–2 movers", van: "Small van (SWB)", time: "Approx. 2–3 hours", icon: "studio" },
      { id: "bed12", label: "1–2 Bed", desc: "Flat or small house", crew: "2 movers", van: "Medium van (LWB)", time: "Approx. 3–5 hours", icon: "flat" },
      { id: "bed3", label: "3 Bed", desc: "Typical family house", crew: "2–3 movers", van: "Large Luton van", time: "Approx. 5–8 hours", icon: "house" },
      { id: "bed4", label: "4+ Bed", desc: "Large family home", crew: "3 movers", van: "Luton van, possibly 2 trips", time: "Full day or more", icon: "bighouse" },
      { id: "office", label: "Office", desc: "Desks, chairs, IT and files", crew: "2–3 movers", van: "Luton van with tail lift", time: "Depends on size", icon: "office" },
    ],
    floors: ["Ground floor", "1st floor", "2nd floor", "3rd floor or higher", "Basement"],
    access: ["Easy parking outside", "Permit / restricted parking", "Long carry from van", "Narrow stairs or doorways"],
    flexibility: ["Exact date", "Flexible by a few days", "Flexible by a week or more", "Not sure yet"],
    extras: [
      { id: "full-packing", label: "Full Packing", desc: "We pack everything for you", icon: "box", storage: false },
      { id: "fragile-packing", label: "Fragile Packing", desc: "Glass, china, artwork & TVs", icon: "fragile", storage: false },
      { id: "dismantling", label: "Dismantling & Reassembly", desc: "Beds, wardrobes & flat-pack", icon: "tools", storage: false },
      { id: "storage", label: "Storage", desc: "Short or long-term storage", icon: "storage", storage: true },
    ],
  },

  /* ------------------------------------------------------------------
   * SERVICES (6 cards; Storage card hidden when features.showStorage=false)
   * ---------------------------------------------------------------- */
  services: [
    { icon: "house", title: "House Moves", text: "Complete home removals, from studio flats to large family houses, with careful loading and unloading." },
    { icon: "box", title: "Packing Service", text: "Full or partial packing using quality boxes, paper and wrap, so everything arrives as it left." },
    { icon: "tools", title: "Furniture Dismantling", text: "Beds, wardrobes and flat-pack furniture taken apart, moved safely and reassembled in your new home." },
    { icon: "sofa", title: "Single Items", text: "Sofas, appliances, wardrobes or marketplace buys collected and delivered with care." },
    { icon: "storage", title: "Storage", text: "Secure short and long-term storage for when your dates don't line up or you just need more space.", storage: true },
    { icon: "route", title: "Long-Distance UK Moves", text: "Planned, reliable moves anywhere in the UK, with clear communication from start to finish." },
  ],

  /* ------------------------------------------------------------------
   * HOW MOVING DAY WORKS
   * ---------------------------------------------------------------- */
  process: [
    { title: "Instant Quote", text: "Tell us your move size and postcodes in our quick quote form, or call us." },
    { title: "Home or Video Survey", text: "We check the details so your quote is accurate, with no surprises on the day." },
    { title: "Careful Pack & Load", text: "Furniture is wrapped in blankets, loaded securely and strapped in the van." },
    { title: "Unload & Settle In", text: "We place everything in the rooms you choose and reassemble any furniture." },
  ],

  /* ------------------------------------------------------------------
   * WHAT AFFECTS YOUR PRICE (no hard prices unless you add them)
   * ---------------------------------------------------------------- */
  pricing: {
    intro: "Every move is different, so we quote each one individually. These are the main things that shape your price:",
    factors: [
      { icon: "route", title: "Distance", text: "The mileage between your old and new home, including travel to and from our base." },
      { icon: "box", title: "Volume", text: "How much you're moving. A studio flat needs less time and space than a four-bed house." },
      { icon: "stairs", title: "Access", text: "Stairs, lifts, parking and how far the van can get to the door all affect loading time." },
      { icon: "fragile", title: "Packing & Extras", text: "Optional packing, dismantling, reassembly or storage are added only if you want them." },
      { icon: "calendar", title: "Date & Timing", text: "Month-ends, weekends and peak periods can be busier, so booking early helps." },
      { icon: "crew", title: "Crew Size", text: "Bigger moves need more hands. We recommend the right crew so the job runs efficiently." },
    ],
    note: "Once we've seen the details, you'll get a clear, written quote with no hidden extras.",
  },

  /* ------------------------------------------------------------------
   * REVIEWS — EXAMPLE ONLY. Replace with genuine, permissioned reviews.
   * ---------------------------------------------------------------- */
  reviews: {
    note: "Example reviews for template demonstration only — replace with genuine customer reviews.",
    items: [
      { name: "Example Customer A", location: "Blackpool", rating: 5, text: "The crew arrived on time, wrapped everything carefully and had us unloaded in no time. Brilliant service from start to finish." },
      { name: "Example Customer B", location: "Preston", rating: 5, text: "Really friendly team who took care of our furniture like it was their own. The quote was clear and there were no surprises." },
      { name: "Example Customer C", location: "Lytham St Annes", rating: 5, text: "They dismantled the beds and wardrobes and put them all back together in the new house. Made moving day so much easier." },
    ],
  },

  /* ------------------------------------------------------------------
   * AREAS COVERED
   * ---------------------------------------------------------------- */
  areas: {
    intro: "We cover Lancashire, the Fylde Coast and the North West, and take on long-distance moves anywhere in the UK.",
    towns: [
      "Blackpool", "Lytham St Annes", "Poulton-le-Fylde", "Cleveleys", "Fleetwood", "Preston",
      "Lancaster", "Morecambe", "Chorley", "Southport", "Ormskirk", "Garstang",
      "Kirkham", "Thornton", "Leyland", "UK-Wide",
    ],
  },

  /* ------------------------------------------------------------------
   * FAQS (also output as FAQPage structured data)
   * ---------------------------------------------------------------- */
  faqs: [
    { q: "How do I get a quote?", a: "Use our quick quote form to tell us your move size, postcodes and date, call us, or send your details on WhatsApp. We'll confirm a clear, written quote." },
    { q: "Are my belongings insured during the move?", a: "Yes. We carry Goods in Transit and Public Liability insurance. Ask us for full details of cover when you request your quote." },
    { q: "Do you provide packing materials?", a: "Yes. We can supply boxes, packing paper, bubble wrap and protective covers, and we can pack everything for you if you'd like." },
    { q: "Can you dismantle and reassemble furniture?", a: "Yes. Our crews dismantle beds, wardrobes and flat-pack furniture, move it safely and reassemble it in your new home." },
    { q: "Do you offer storage?", a: "Yes. We offer short and long-term storage, which is ideal if your moving dates don't line up or you're waiting for completion." },
    { q: "How far in advance should I book?", a: "As early as you can, especially for month-ends and weekends. If you need a last-minute move, get in touch and we'll do our best to help." },
    { q: "Do you move long distance?", a: "Yes. Alongside local moves across Lancashire and the Fylde Coast, we carry out long-distance removals anywhere in the UK." },
  ],

  footer: {
    about: "Careful, reliable house removals, packing and storage across Lancashire and the UK.",
    credit: "Website template by WINJO Digital",
  },
};
