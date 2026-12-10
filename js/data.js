/* ==========================================================================
   DEE'S APPAREL — BRAND CONFIG, PRODUCT CATALOG, SITE COPY & LIVE CMS LAYER
   Supports instant local edits from admin.html + 1-click export back to data.js
   ========================================================================== */

window.DEES_DATA = (() => {
  const CMS_KEY = "dees_cms_override_v1";

  const DEFAULT_BRAND = {
    name: "DEE'S APPAREL",
    shortName: "DEE'S",
    handle: "@dees_apparell",
    instagramUrl: "https://www.instagram.com/dees_apparell/",
    whatsappNumber: "201064222897",
    instapayPhone: "0106 422 2897",
    instapayHandle: "deesapparel@instapay",
    instapayAccountName: "DEE'S APPAREL",
    adminPin: "2026",
    email: "concierge@deesapparel.eg",
    location: "Cairo, Egypt • Winter Studio",
    coordinates: "30.04° N, 31.23° E • CAIRO WINTER AW26",
    freeShippingEGP: 3500,
    usdRate: 0.021,
    promoCodes: {
      DEES10: { percent: 10, label: "10% Welcome Discount" },
      WINTER15: { percent: 15, label: "15% Cairo Winter VIP Discount" },
      COAST15: { percent: 15, label: "15% Inner Circle Discount" },
      SAHEL20: { percent: 20, label: "20% Founding Member Discount" }
    }
  };

  const DEFAULT_SITE_COPY = {
    heroTag: "CAIRO WINTER AW26 • HEAVYWEIGHT EDIT LIVE",
    heroTitle: "Rooted in Egypt,<br><span class=\"serif-italic\">Tailored</span> for Winter.",
    heroDesc: "Built for crisp Cairo evenings and sunlit winter afternoons — 320 GSM Nile Delta combed cotton, thermal-feel waffle-rib trousers, and layered Egyptian overshirts.",
    featuredEyebrow: "AW26 Studio Collection",
    featuredTitle: "The Cairo <span class=\"serif-italic\">Winter</span> Edit",
    chapterEyebrow: "Chapter 01 • Warmth & Heritage",
    chapterTitle: "Heavyweight <span class=\"serif-italic\">Egyptian</span> Craft, Built for Crisp Nights.",
    chapterQuote: "“Egypt clothed the ancient world in fine natural fibers. This winter, we carry that same devotion to weight, warmth, and quiet luxury into thick 320 GSM cotton, waffle-ribbed trousers, and layered silhouettes cut for modern Cairo evenings.”",
    craftEyebrow: "Egyptian Atelier Standards",
    craftTitle: "Local <span class=\"serif-italic\">Pride</span>, Global Precision.",
    newsletterTitle: "Private Drop Access & 15% Off",
    newsletterDesc: "Step inside Egypt's new-wave style circle for early drop links, Cairo pop-up invites, and 15% off your first order.",
    footerBio: "Where millennia of Egyptian cotton and flax heritage meet warm, architectural winter tailoring. Crafted in Cairo for crisp evenings and modern everyday movement.",
    aboutManifesto: "For thousands of years, Egyptian cotton and flax set the world's standard for natural luxury. We didn't look abroad for winter warmth — we looked home. From crisp Zamalek evenings to the golden light of Cairo winters, Dee's Apparel redefines Egyptian craftsmanship for the modern era: heavier in weight, warmer in tone, unapologetically local."
  };

  const DEFAULT_PRODUCTS = [
    {
      id: "botanical-boxy-tee",
      sku: "DA-AW26-T01",
      name: "Botanical Crest Heavyweight Tee",
      category: "tees",
      categoryLabel: "Heavyweight Layering Tees",
      collection: "winter-01",
      priceEGP: 1450,
      compareEGP: null,
      color: "Oatmeal Ecru",
      colorHex: "#ECE4D6",
      badge: "320 GSM",
      badgeType: "dark",
      fitTag: "✓ True to size — Boxy fit",
      stockNote: "Low stock in L — 4 pieces left",
      sizes: ["S", "M", "L", "XL"],
      packshot: "assets/images/prod-tee-ecru.jpg",
      modelImage: "assets/images/tee-cream-front.jpg",
      images: [
        "assets/images/prod-tee-ecru.jpg",
        "assets/images/tee-cream-front.jpg",
        "assets/images/tee-cream-back.jpg"
      ],
      tagline: "Dense 320 GSM Egyptian combed cotton built as a warm standalone or winter base layer.",
      description: "Crafted from substantial 320 GSM Nile Delta combed cotton that holds warmth and architectural structure through crisp Cairo evenings. Finished with a thick ribbed collar, dropped boxy shoulders, and a subtle warm-taupe botanical crest printed vertically down the chest.",
      fabric: "100% Long-Staple Egyptian Combed Cotton • 320 GSM Heavyweight Brushed-Feel Jersey • Pre-shrunk.",
      fit: "Relaxed Boxy Silhouette built for solo wear or effortless layering under coats and overshirts. Model is 184cm / 78kg wearing size L.",
      care: "Cold gentle wash inside out. Lay flat to dry to preserve heavyweight shoulder structure.",
      related: ["obsidian-ribbed-pants", "sand-resort-linen-shirt", "monochrome-coastal-set", "ivory-coastal-pants"]
    },
    {
      id: "obsidian-ribbed-pants",
      sku: "DA-AW26-P01",
      name: "Obsidian Waffle-Rib Wide Pants",
      category: "pants",
      categoryLabel: "Heavy Ribbed Trousers",
      collection: "core",
      priceEGP: 1850,
      compareEGP: null,
      color: "Midnight Obsidian",
      colorHex: "#181B20",
      badge: "WINTER CORE",
      badgeType: "dark",
      fitTag: "✓ True to size",
      stockNote: "In stock — Express 24–48h dispatch",
      sizes: ["S", "M", "L", "XL"],
      packshot: "assets/images/prod-pants-obsidian.jpg",
      modelImage: "assets/images/pants-black-front.jpg",
      images: [
        "assets/images/prod-pants-obsidian.jpg",
        "assets/images/pants-black-front.jpg",
        "assets/images/pants-black-back.jpg"
      ],
      tagline: "Substantial 290 GSM vertical waffle-ribbed knit designed for crisp Egyptian winter nights.",
      description: "Our signature winter-ready wide-leg trouser in deep obsidian. Knitted in a cozy, insulating vertical waffle-rib texture that drapes cleanly over sneakers or boots from afternoon Zamalek coffee to late-night Cairo breezes.",
      fabric: "78% Combed Egyptian Cotton, 22% Heavy Micro-Ribbed Thermal Blend • 290 GSM Vertical Waffle Knit.",
      fit: "Relaxed Straight-to-Wide Leg with full-length structured stack. Model is 184cm / 78kg wearing size L.",
      care: "Gentle cold wash with darks. Reshape while damp and dry flat.",
      related: ["ivory-coastal-pants", "botanical-boxy-tee", "chalk-resort-linen-shirt", "monochrome-coastal-set"]
    },
    {
      id: "ivory-coastal-pants",
      sku: "DA-AW26-P02",
      name: "Alabaster Drawstring Wide Pants",
      category: "pants",
      categoryLabel: "Heavy Ribbed Trousers",
      collection: "winter-01",
      priceEGP: 1850,
      compareEGP: null,
      color: "Warm Alabaster",
      colorHex: "#E8DFCF",
      badge: "NEW DROP",
      badgeType: "default",
      fitTag: "✓ True to size",
      stockNote: "Limited batch — 6 pieces left",
      sizes: ["S", "M", "L", "XL"],
      packshot: "assets/images/prod-pants-ivory.jpg",
      modelImage: "assets/images/pants-cream-front.jpg",
      images: [
        "assets/images/prod-pants-ivory.jpg",
        "assets/images/pants-cream-front.jpg",
        "assets/images/pants-black-back.jpg"
      ],
      tagline: "Warm creamy-ivory woven trousers cut for tonal winter minimalism.",
      description: "Bringing soft winter warmth to pale Egyptian limestone tones. Tailored on our wide-leg block in substantial 280 GSM cotton-flax weave with a knotted tonal drawcord, deep side pockets, and a fluid drape that pairs effortlessly with navy winter knits.",
      fabric: "80% Heavy Egyptian Cotton, 20% Brushed Natural Flax • 280 GSM Soft-Washed Twill.",
      fit: "Fluid Wide-Leg Fit with elasticized drawstring waist. Model is 184cm wearing size L.",
      care: "Cold delicate cycle with light tones. Steam lightly.",
      related: ["obsidian-ribbed-pants", "sand-resort-linen-shirt", "botanical-boxy-tee", "chalk-resort-linen-shirt"]
    },
    {
      id: "sand-resort-linen-shirt",
      sku: "DA-AW26-S01",
      name: "Dune Camp-Collar Overshirt",
      category: "shirts",
      categoryLabel: "Tailored Overshirts",
      collection: "winter-01",
      priceEGP: 1950,
      compareEGP: null,
      color: "Creamy Sand",
      colorHex: "#E4D7C5",
      badge: "LIMITED",
      badgeType: "dark",
      fitTag: "✦ Relaxed layering fit",
      stockNote: "Trending — 19 people viewing today",
      sizes: ["S", "M", "L", "XL"],
      packshot: "assets/images/prod-shirt-sand.jpg",
      modelImage: "assets/images/linen-duo-2.jpg",
      images: [
        "assets/images/prod-shirt-sand.jpg",
        "assets/images/linen-duo-2.jpg",
        "assets/images/linen-duo-1.jpg"
      ],
      tagline: "Heavy stone-washed Egyptian flax cut for warm winter layering over tees.",
      description: "Built for Egypt's mild sunny winter afternoons and layered evening styling. Tailored in warm Creamy Sand with an open camp collar, boxy straight hem, and tonal matte buttons — wear buttoned solo under winter sun or open over our 320 GSM heavyweight tee.",
      fabric: "100% Pure Stone-Washed Egyptian Flax Linen • 185 GSM Structured Weave.",
      fit: "Relaxed Boxy Layering Cut. True to size; size down for a sharper tailored line.",
      care: "Cold gentle machine wash or dry clean. Hang dry and steam gently.",
      related: ["chalk-resort-linen-shirt", "resort-duo-linen-bundle", "obsidian-ribbed-pants", "ivory-coastal-pants"]
    },
    {
      id: "chalk-resort-linen-shirt",
      sku: "DA-AW26-S02",
      name: "Chalk Camp-Collar Overshirt",
      category: "shirts",
      categoryLabel: "Tailored Overshirts",
      collection: "core",
      priceEGP: 1950,
      compareEGP: null,
      color: "Creamy White",
      colorHex: "#FAF8F3",
      badge: "SIGNATURE",
      badgeType: "default",
      fitTag: "✦ Relaxed layering fit",
      stockNote: "In stock — Ready to dispatch",
      sizes: ["S", "M", "L", "XL"],
      packshot: "assets/images/prod-shirt-chalk.jpg",
      modelImage: "assets/images/linen-duo-1.jpg",
      images: [
        "assets/images/prod-shirt-chalk.jpg",
        "assets/images/linen-duo-1.jpg",
        "assets/images/linen-duo-2.jpg"
      ],
      tagline: "Crisp creamy-white Egyptian linen overshirt with clean architectural seams.",
      description: "A year-round Egyptian wardrobe anchor. Cut in crisp Creamy White with French interior seams, balanced dropped shoulders, and natural flax breathability that layers cleanly beneath navy coats or structured jackets during Cairo winters.",
      fabric: "100% Pure Air-Spun Egyptian Flax Linen • 185 GSM Opaque Weave.",
      fit: "Relaxed Boxy Cut with straight hem and side vents. Model is 186cm wearing size L.",
      care: "Wash separately on cold delicate cycle. Line dry and steam lightly.",
      related: ["sand-resort-linen-shirt", "resort-duo-linen-bundle", "obsidian-ribbed-pants", "ivory-coastal-pants"]
    },
    {
      id: "crimson-crest-swim",
      sku: "DA-AW26-W01",
      name: "Monogram Crest Tailored Shorts",
      category: "swim",
      categoryLabel: "Tailored Shorts",
      collection: "winter-01",
      priceEGP: 1350,
      compareEGP: null,
      color: "Winter Crimson",
      colorHex: "#A93422",
      badge: "ARCHIVE",
      badgeType: "accent",
      fitTag: "✓ True to size",
      stockNote: "Limited pieces remaining",
      sizes: ["S", "M", "L", "XL"],
      packshot: "assets/images/prod-shorts-crimson.jpg",
      modelImage: "assets/images/linen-duo-2.jpg",
      images: [
        "assets/images/prod-shorts-crimson.jpg",
        "assets/images/linen-duo-2.jpg",
        "assets/images/tee-cream-back.jpg"
      ],
      tagline: "Deep terracotta-crimson matte twill shorts with raised embroidered Gothic crest.",
      description: "Designed for winter escapes to Gouna, Sokhna, and the Red Sea sun. Constructed in matte brushed micro-twill with an elasticized waist, breathable inner brief, and crisp white embroidered monogram crest on the left hem.",
      fabric: "100% Matte Brushed Micro-Twill • Quick-Dry & Sun-Fade Resistant Finish.",
      fit: "5.5-inch Mid-Thigh Tailored Cut with internal drawstring.",
      care: "Cold gentle rinse after wear. Line dry in shade.",
      related: ["sand-resort-linen-shirt", "botanical-boxy-tee", "chalk-resort-linen-shirt", "ivory-coastal-pants"]
    },
    {
      id: "monochrome-coastal-set",
      sku: "DA-AW26-SET01",
      name: "The Cairo Winter Monochrome Set",
      category: "sets",
      categoryLabel: "Curated Winter Sets",
      collection: "sets",
      priceEGP: 2950,
      compareEGP: 3300,
      color: "Ecru & Obsidian",
      colorHex: "#1E2633",
      badge: "SAVE 350 EGP",
      badgeType: "accent",
      fitTag: "✓ True to size — 2-Piece Set",
      stockNote: "Winter Bundle — Both pieces included",
      sizes: ["S", "M", "L", "XL"],
      packshot: "assets/images/prod-set-monochrome.jpg",
      modelImage: "assets/images/tee-cream-front.jpg",
      images: [
        "assets/images/prod-set-monochrome.jpg",
        "assets/images/tee-cream-front.jpg",
        "assets/images/pants-black-front.jpg"
      ],
      tagline: "320 GSM Oatmeal Botanical Tee + 290 GSM Obsidian Waffle-Rib Pants.",
      description: "Our signature Cairo uniform paired together at curated bundle pricing. Combines the heavyweight 320 GSM Botanical Crest Tee with our thermal-feel vertical waffle-ribbed Obsidian Wide-Leg Pants for effortless winter layering.",
      fabric: "320 GSM Egyptian Combed Cotton Tee + 290 GSM Vertical Waffle-Rib Trousers.",
      fit: "Relaxed Boxy Top + Fluid Wide-Leg Bottom.",
      care: "Wash pieces separately (lights & darks) on cold gentle cycle.",
      related: ["resort-duo-linen-bundle", "botanical-boxy-tee", "obsidian-ribbed-pants", "ivory-coastal-pants"]
    },
    {
      id: "resort-duo-linen-bundle",
      sku: "DA-AW26-SET02",
      name: "The Heritage Overshirt Duo Pack",
      category: "sets",
      categoryLabel: "Curated Winter Sets",
      collection: "sets",
      priceEGP: 3450,
      compareEGP: 3900,
      color: "Sand & Chalk",
      colorHex: "#DFD3C2",
      badge: "SAVE 450 EGP",
      badgeType: "accent",
      fitTag: "✦ Relaxed fit — 2-Shirt Pack",
      stockNote: "Two Pure Linen Overshirts — Bundle Value",
      sizes: ["S", "M", "L", "XL"],
      packshot: "assets/images/prod-set-duo.jpg",
      modelImage: "assets/images/linen-duo-2.jpg",
      images: [
        "assets/images/prod-set-duo.jpg",
        "assets/images/linen-duo-2.jpg",
        "assets/images/linen-duo-1.jpg"
      ],
      tagline: "Both signature Egyptian camp-collar overshirts (Creamy Sand + Creamy White).",
      description: "Own both timeless tonal palettes in one bundle. Includes our Creamy Sand and Creamy White camp-collar overshirts crafted from pure stone-washed Egyptian flax for seamless layered styling across all seasons.",
      fabric: "2× 100% Pure Stone-Washed Egyptian Flax Linen Overshirts (185 GSM).",
      fit: "Relaxed Modern Boxy Cut on both pieces.",
      care: "Cold gentle wash or dry clean. Hang dry.",
      related: ["sand-resort-linen-shirt", "chalk-resort-linen-shirt", "monochrome-coastal-set", "ivory-coastal-pants"]
    }
  ];

  const LOOKBOOK = [
    {
      id: "look-01",
      num: "01",
      title: "Golden Hour Flax — The Duo",
      location: "Egyptian Coast • Late Sun",
      mood: "linen",
      layout: "wide",
      image: "assets/images/linen-duo-2.jpg",
      caption: "Centuries of Egyptian flax craft recut for modern layering — Creamy Sand and Creamy White camp-collar overshirts.",
      products: ["sand-resort-linen-shirt", "chalk-resort-linen-shirt", "crimson-crest-swim"]
    },
    {
      id: "look-02",
      num: "02",
      title: "Alabaster Horizon",
      location: "Warm Sandbar • Golden Light",
      mood: "lounge",
      layout: "tall",
      image: "assets/images/pants-cream-front.jpg",
      caption: "Warm Alabaster drawstring wide-leg trousers echoing the timeless limestone tones of Egypt.",
      products: ["ivory-coastal-pants"]
    },
    {
      id: "look-03",
      num: "03",
      title: "Cairo Monochrome Uniform",
      location: "Winter Edit • Natural Light",
      mood: "tees",
      layout: "half",
      image: "assets/images/tee-cream-front.jpg",
      caption: "320 GSM Nile Delta combed cotton boxy tee paired over 290 GSM Obsidian vertical-ribbed trousers.",
      products: ["botanical-boxy-tee", "obsidian-ribbed-pants", "monochrome-coastal-set"]
    },
    {
      id: "look-04",
      num: "04",
      title: "Heavyweight Back Drape",
      location: "Egypt • Architectural Cut",
      mood: "tees",
      layout: "half",
      image: "assets/images/tee-cream-back.jpg",
      caption: "Structured 320 GSM dropped-shoulder fall crafted to hold warmth and form through every season.",
      products: ["botanical-boxy-tee", "crimson-crest-swim"]
    },
    {
      id: "look-05",
      num: "05",
      title: "Obsidian Waffle-Rib — Front",
      location: "Winter Core • Texture Study",
      mood: "lounge",
      layout: "third",
      image: "assets/images/pants-black-front.jpg",
      caption: "Substantial vertical waffle-rib knit trousers offering cozy winter texture with clean modern drape.",
      products: ["obsidian-ribbed-pants"]
    },
    {
      id: "look-06",
      num: "06",
      title: "Obsidian Waffle-Rib — Rear",
      location: "Winter Core • Tailoring",
      mood: "lounge",
      layout: "third",
      image: "assets/images/pants-black-back.jpg",
      caption: "Wide-leg volume finished with a structured right rear patch pocket.",
      products: ["obsidian-ribbed-pants"]
    },
    {
      id: "look-07",
      num: "07",
      title: "Twin Heritage Collars",
      location: "Egypt • Golden Hour",
      mood: "linen",
      layout: "third",
      image: "assets/images/linen-duo-1.jpg",
      caption: "Creamy Sand and Creamy White camp-collar overshirts designed for sunlit winter afternoons and layered evenings.",
      products: ["chalk-resort-linen-shirt", "sand-resort-linen-shirt", "resort-duo-linen-bundle"]
    }
  ];

  const DEFAULT_REVIEWS = [
    {
      id: "rev-1",
      productId: "botanical-boxy-tee",
      author: "Youssef M.",
      city: "Zamalek, Cairo",
      rating: 5,
      date: "November 2026",
      text: "The 320 GSM Egyptian cotton feels thick, warm, and genuinely luxury under a jacket. Proud to wear a local Cairo house with this level of finish."
    },
    {
      id: "rev-2",
      productId: "obsidian-ribbed-pants",
      author: "Karim E.",
      city: "Maadi, Cairo",
      rating: 5,
      date: "November 2026",
      text: "Perfect winter weight — the waffle-rib texture keeps you cozy on crisp nights while still keeping that sharp wide-leg silhouette."
    },
    {
      id: "rev-3",
      productId: "sand-resort-linen-shirt",
      author: "Omar H.",
      city: "New Cairo",
      rating: 5,
      date: "December 2026",
      text: "Super clean layered over a heavyweight tee during Cairo winter days. The Creamy Sand tone looks rich and refined in person."
    }
  ];

  /* ---- Merge Live Admin Panel Overrides from localStorage ---- */
  let override = {};
  try {
    const raw = localStorage.getItem(CMS_KEY);
    if (raw) override = JSON.parse(raw);
  } catch {
    override = {};
  }

  const BRAND = Object.assign({}, DEFAULT_BRAND, override.brand || {});
  const SITE_COPY = Object.assign({}, DEFAULT_SITE_COPY, override.siteCopy || {});
  const PRODUCTS = Array.isArray(override.products) && override.products.length > 0
    ? override.products
    : DEFAULT_PRODUCTS;

  function saveCmsOverride(nextData) {
    localStorage.setItem(CMS_KEY, JSON.stringify(nextData));
  }

  function clearCmsOverride() {
    localStorage.removeItem(CMS_KEY);
  }

  return {
    CMS_KEY,
    BRAND,
    SITE_COPY,
    PRODUCTS,
    LOOKBOOK,
    DEFAULT_REVIEWS,
    DEFAULT_BRAND,
    DEFAULT_SITE_COPY,
    DEFAULT_PRODUCTS,
    saveCmsOverride,
    clearCmsOverride
  };
})();
