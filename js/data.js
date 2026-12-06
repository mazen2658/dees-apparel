/* ==========================================================================
   DEE'S APPAREL — BRAND CONFIG, PRODUCT CATALOG & LOOKBOOK DATA
   Modern Egyptian Heritage × Contemporary Coastal Streetwear
   ========================================================================== */

window.DEES_DATA = (() => {
  const BRAND = {
    name: "DEE'S APPAREL",
    shortName: "DEE'S",
    handle: "@dees_apparell",
    instagramUrl: "https://www.instagram.com/dees_apparell/",
    whatsappNumber: "201000000000", // Replace with official WhatsApp Business number
    email: "concierge@deesapparel.eg",
    location: "Cairo & North Coast, Egypt",
    coordinates: "30.04° N, 31.23° E • CAIRO TO SAHEL",
    freeShippingEGP: 3500,
    usdRate: 0.021,
    promoCodes: {
      DEES10: { percent: 10, label: "10% Welcome Discount" },
      COAST15: { percent: 15, label: "15% New-Wave VIP Discount" },
      SAHEL20: { percent: 20, label: "20% Founding Member Discount" }
    }
  };

  const PRODUCTS = [
    {
      id: "botanical-boxy-tee",
      sku: "DA-SS26-T01",
      name: "Botanical Crest Boxy Tee",
      category: "tees",
      categoryLabel: "Heavyweight Tees",
      collection: "drop-01",
      priceEGP: 1450,
      compareEGP: null,
      color: "Limestone Ecru",
      colorHex: "#EFEAE0",
      badge: "DROP 01",
      badgeType: "dark",
      stockNote: "Low stock in L — 4 pieces left",
      sizes: ["S", "M", "L", "XL"],
      images: [
        "assets/images/tee-cream-front.jpg",
        "assets/images/tee-cream-back.jpg"
      ],
      tagline: "320 GSM Nile Delta combed cotton with a subtle lotus-inspired tonal crest.",
      description: "A modern Egyptian icon built on our finest local cotton. Engineered with an architectural dropped shoulder and crisp boxy hem, the Botanical Crest Boxy Tee honors Egypt's heritage of fine natural textiles while moving effortlessly from Zamalek coffee runs to golden hour in Sahel.",
      fabric: "100% Long-Staple Egyptian Combed Cotton • 320 GSM Heavy Jersey • Pre-shrunk & enzyme stone-washed.",
      fit: "Relaxed Boxy Silhouette. Dropped shoulders, wide half-sleeves, structured 2.8cm ribbed collar. Model is 184cm / 78kg wearing size L.",
      care: "Cold gentle machine wash inside out. Lay flat to dry in shade. Warm iron on reverse.",
      related: ["obsidian-ribbed-pants", "sand-resort-linen-shirt", "monochrome-coastal-set", "crimson-crest-swim"]
    },
    {
      id: "obsidian-ribbed-pants",
      sku: "DA-SS26-P01",
      name: "Obsidian Ribbed Wide-Leg Pants",
      category: "pants",
      categoryLabel: "Modern Lounge Pants",
      collection: "core",
      priceEGP: 1850,
      compareEGP: null,
      color: "Obsidian Black",
      colorHex: "#151515",
      badge: "BESTSELLER",
      badgeType: "accent",
      stockNote: "In stock — Ships within 24–48h",
      sizes: ["S", "M", "L", "XL"],
      images: [
        "assets/images/pants-black-front.jpg",
        "assets/images/pants-black-back.jpg",
        "assets/images/tee-cream-front.jpg"
      ],
      tagline: "Vertical micro-ribbed textured knit built for Cairo nights and Sahel breezes.",
      description: "Our signature modern trouser in deep basalt obsidian. Crafted from a breathable vertical waffle-rib knit that carries effortless flow in Egyptian summer heat while keeping a razor-clean silhouette. Finished with an encased tonal drawstring waistband, deep pockets, and a structured right back patch pocket.",
      fabric: "78% Breathable Egyptian Combed Cotton, 22% Micro-Textured Linen Blend • 290 GSM Vertical Rib Knit.",
      fit: "Relaxed Straight-to-Wide Leg with full-length effortless stack. Model is 184cm / 78kg wearing size L.",
      care: "Gentle cold wash with dark colors. Reshape while damp and dry flat.",
      related: ["ivory-coastal-pants", "botanical-boxy-tee", "chalk-resort-linen-shirt", "monochrome-coastal-set"]
    },
    {
      id: "ivory-coastal-pants",
      sku: "DA-SS26-P02",
      name: "Ivory Nile Drawstring Pants",
      category: "pants",
      categoryLabel: "Modern Lounge Pants",
      collection: "drop-01",
      priceEGP: 1850,
      compareEGP: null,
      color: "Alabaster Ivory",
      colorHex: "#EAE2D3",
      badge: "NEW DROP",
      badgeType: "default",
      stockNote: "Limited batch — 6 pieces left",
      sizes: ["S", "M", "L", "XL"],
      images: [
        "assets/images/pants-cream-front.jpg",
        "assets/images/pants-black-back.jpg"
      ],
      tagline: "Sun-bleached alabaster drape inspired by timeless Egyptian limestone and sand.",
      description: "Cut on our signature wide-leg block in luminous Alabaster Ivory — echoing the natural tones of Egyptian limestone and sunlit dunes. Woven for airy movement with an unlined breathable handfeel, knotted cotton drawcord, and relaxed drape made for barefoot shore walks or warm city evenings.",
      fabric: "80% Egyptian Cotton, 20% Natural Flax Linen • 280 GSM Soft-Washed Weave.",
      fit: "Fluid Wide-Leg Fit. Elasticized waist with custom cotton drawcord. Model is 184cm wearing size L.",
      care: "Cold delicate cycle with light colors. Do not bleach. Steam lightly.",
      related: ["obsidian-ribbed-pants", "sand-resort-linen-shirt", "botanical-boxy-tee", "chalk-resort-linen-shirt"]
    },
    {
      id: "sand-resort-linen-shirt",
      sku: "DA-SS26-S01",
      name: "Sahel Camp-Collar Linen Shirt",
      category: "shirts",
      categoryLabel: "Egyptian Linen Shirts",
      collection: "drop-01",
      priceEGP: 1950,
      compareEGP: null,
      color: "Dune Sand",
      colorHex: "#E3DAC8",
      badge: "LIMITED",
      badgeType: "dark",
      stockNote: "Trending — 19 people viewing today",
      sizes: ["S", "M", "L", "XL"],
      images: [
        "assets/images/linen-duo-2.jpg",
        "assets/images/linen-duo-1.jpg"
      ],
      tagline: "Centuries of Egyptian flax mastery re-cut into an open modern camp collar.",
      description: "Linen has belonged to Egypt for over four thousand years — we simply cut it for the new generation. Tailored with an open camp collar, boxy straight hem, and tonal matte buttons in warm Dune Sand. Light enough for midday Sahel sun, sharp enough for Cairo dinner plans.",
      fabric: "100% Pure Air-Spun Egyptian Flax Linen • 185 GSM Stone-Washed Resort Grade.",
      fit: "Relaxed Boxy Fit with wide elbow-grazing sleeves. True to size; size down for a trimmer cut.",
      care: "Hand wash cold or gentle machine wash. Hang dry; embrace natural linen character or steam lightly.",
      related: ["chalk-resort-linen-shirt", "crimson-crest-swim", "resort-duo-linen-bundle", "ivory-coastal-pants"]
    },
    {
      id: "chalk-resort-linen-shirt",
      sku: "DA-SS26-S02",
      name: "Sahel Camp-Collar Linen — Chalk",
      category: "shirts",
      categoryLabel: "Egyptian Linen Shirts",
      collection: "core",
      priceEGP: 1950,
      compareEGP: null,
      color: "Chalk White",
      colorHex: "#F9F9F7",
      badge: "SIGNATURE",
      badgeType: "default",
      stockNote: "In stock — Ready to dispatch",
      sizes: ["S", "M", "L", "XL"],
      images: [
        "assets/images/linen-duo-1.jpg",
        "assets/images/linen-duo-2.jpg"
      ],
      tagline: "Pure sunlit white linen cut with crisp modern architectural ease.",
      description: "Clean, luminous, and unmistakably Egyptian summer. Our Chalk White camp-collar shirt pairs ancient breathable flax craft with a sharp contemporary boxy shoulder, French interior seams, and effortless day-to-night versatility.",
      fabric: "100% Pure Air-Spun Egyptian Flax Linen • 185 GSM Opaque Weave.",
      fit: "Relaxed Boxy Cut with straight hem and side vents. Model is 186cm wearing size L.",
      care: "Wash separately on cold delicate cycle. Line dry in shade; warm steam while slightly damp.",
      related: ["sand-resort-linen-shirt", "resort-duo-linen-bundle", "obsidian-ribbed-pants", "ivory-coastal-pants"]
    },
    {
      id: "crimson-crest-swim",
      sku: "DA-SS26-W01",
      name: "Monogram Crest Swim Shorts",
      category: "swim",
      categoryLabel: "Coastal Swimwear",
      collection: "drop-01",
      priceEGP: 1350,
      compareEGP: null,
      color: "Crimson Red",
      colorHex: "#C43728",
      badge: "DROP 01",
      badgeType: "accent",
      stockNote: "Low stock — Selling fast",
      sizes: ["S", "M", "L", "XL"],
      images: [
        "assets/images/linen-duo-2.jpg",
        "assets/images/tee-cream-back.jpg"
      ],
      tagline: "Tailored mid-thigh swim trunks finished with raised embroidered crest.",
      description: "Built for the bright turquoise waters of Sidi Abdelrahman and the Red Sea. Constructed in matte quick-dry brushed micro-twill with an ultra-soft breathable mesh brief, drainage eyelet back pocket, and bold white monogram embroidery on the left hem.",
      fabric: "100% Recycled Quick-Dry Matte Poly-Twill • Salt-Water & Sun-Fade Resistant Finish.",
      fit: "5.5-inch Mid-Thigh Tailored Cut. Elastic waistband with metal-tipped internal drawstring.",
      care: "Rinse in fresh cold water after sea or pool swim. Line dry in shade.",
      related: ["sand-resort-linen-shirt", "botanical-boxy-tee", "chalk-resort-linen-shirt", "ivory-coastal-pants"]
    },
    {
      id: "monochrome-coastal-set",
      sku: "DA-SS26-SET01",
      name: "The Cairo-to-Coast Monochrome Set",
      category: "sets",
      categoryLabel: "Curated Sets",
      collection: "sets",
      priceEGP: 2950,
      compareEGP: 3300,
      color: "Ecru & Obsidian",
      colorHex: "#2A2825",
      badge: "SAVE 350 EGP",
      badgeType: "accent",
      stockNote: "Bundle Deal — Both pieces included",
      sizes: ["S", "M", "L", "XL"],
      images: [
        "assets/images/tee-cream-front.jpg",
        "assets/images/pants-black-front.jpg",
        "assets/images/tee-cream-back.jpg"
      ],
      tagline: "Our signature modern Egyptian uniform: Botanical Boxy Tee + Obsidian Ribbed Pants.",
      description: "The silhouette defining Egypt's new wave of understated luxury. Combines the 320 GSM Limestone Ecru Botanical Crest Tee with our vertical-ribbed Obsidian Wide-Leg Pants at curated bundle value.",
      fabric: "320 GSM Egyptian Combed Cotton Tee + 290 GSM Vertical-Ribbed Wide-Leg Trousers.",
      fit: "Relaxed Boxy Top + Fluid Wide-Leg Bottom. Select one size for a coordinated uniform fit.",
      care: "Wash pieces separately (lights & darks) on cold gentle cycle.",
      related: ["resort-duo-linen-bundle", "botanical-boxy-tee", "obsidian-ribbed-pants", "ivory-coastal-pants"]
    },
    {
      id: "resort-duo-linen-bundle",
      sku: "DA-SS26-SET02",
      name: "The Sahel Duo Linen Pack",
      category: "sets",
      categoryLabel: "Curated Sets",
      collection: "sets",
      priceEGP: 3450,
      compareEGP: 3900,
      color: "Sand & Chalk",
      colorHex: "#ECE6DA",
      badge: "SAVE 450 EGP",
      badgeType: "accent",
      stockNote: "Two Pure Linen Shirts — Limited Pack",
      sizes: ["S", "M", "L", "XL"],
      images: [
        "assets/images/linen-duo-2.jpg",
        "assets/images/linen-duo-1.jpg"
      ],
      tagline: "Both signature Egyptian linen camp-collar shirts (Dune Sand + Chalk White).",
      description: "Own the complete North Coast linen rotation in one pack. Includes both the Dune Sand and Chalk White Sahel Camp-Collar Shirts, crafted for back-to-back summer weekends and modern city styling.",
      fabric: "2× 100% Pure Air-Spun Egyptian Flax Linen Shirts (185 GSM).",
      fit: "Relaxed Modern Boxy Fit on both shirts.",
      care: "Cold gentle wash or dry clean. Hang dry.",
      related: ["sand-resort-linen-shirt", "chalk-resort-linen-shirt", "monochrome-coastal-set", "crimson-crest-swim"]
    }
  ];

  const LOOKBOOK = [
    {
      id: "look-01",
      num: "01",
      title: "Surf & Flax — The Sahel Duo",
      location: "North Coast, Egypt • 16:40",
      mood: "linen",
      layout: "wide",
      image: "assets/images/linen-duo-2.jpg",
      caption: "Ancient Egyptian flax craft re-imagined for modern summer — Dune Sand and Chalk White camp-collar shirts in the Mediterranean surf.",
      products: ["sand-resort-linen-shirt", "chalk-resort-linen-shirt", "crimson-crest-swim"]
    },
    {
      id: "look-02",
      num: "02",
      title: "Alabaster Horizon",
      location: "El Alamein Sandbar • 15:15",
      mood: "lounge",
      layout: "tall",
      image: "assets/images/pants-cream-front.jpg",
      caption: "Alabaster Ivory drawstring wide-leg trousers mirroring the pale limestone light of Egypt's northern shore.",
      products: ["ivory-coastal-pants"]
    },
    {
      id: "look-03",
      num: "03",
      title: "New-Wave Monochrome",
      location: "Marassi Cove • 14:20",
      mood: "tees",
      layout: "half",
      image: "assets/images/tee-cream-front.jpg",
      caption: "320 GSM Nile Delta combed cotton boxy tee balanced over Obsidian vertical-ribbed trousers — built for Cairo to Sahel.",
      products: ["botanical-boxy-tee", "obsidian-ribbed-pants", "monochrome-coastal-set"]
    },
    {
      id: "look-04",
      num: "04",
      title: "Architectural Back Drape",
      location: "Sidi Abdelrahman • 14:55",
      mood: "tees",
      layout: "half",
      image: "assets/images/tee-cream-back.jpg",
      caption: "Dropped shoulder structure and crisp heavyweight Egyptian cotton fall facing the turquoise horizon.",
      products: ["botanical-boxy-tee", "crimson-crest-swim"]
    },
    {
      id: "look-05",
      num: "05",
      title: "Obsidian Texture — Front",
      location: "Hacienda Bay Shore • 13:45",
      mood: "lounge",
      layout: "third",
      image: "assets/images/pants-black-front.jpg",
      caption: "Modern minimalist contrast against white sand — breathable vertical waffle-rib knit trousers.",
      products: ["obsidian-ribbed-pants"]
    },
    {
      id: "look-06",
      num: "06",
      title: "Obsidian Texture — Rear Detail",
      location: "Hacienda Bay Shore • 13:50",
      mood: "lounge",
      layout: "third",
      image: "assets/images/pants-black-back.jpg",
      caption: "Tailored wide-leg volume finished with a clean single right rear patch pocket.",
      products: ["obsidian-ribbed-pants"]
    },
    {
      id: "look-07",
      num: "07",
      title: "Twin Egyptian Collars",
      location: "Mediterranean Coast • 17:05",
      mood: "linen",
      layout: "third",
      image: "assets/images/linen-duo-1.jpg",
      caption: "Pure sunlit linen tailoring in Chalk White and Dune Sand designed for Egypt's golden hour.",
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
      date: "May 2026",
      text: "Real 320 GSM Egyptian cotton you can feel the second you put it on. Proud to see a local Egyptian house hitting international luxury quality."
    },
    {
      id: "rev-2",
      productId: "obsidian-ribbed-pants",
      author: "Karim E.",
      city: "Alexandria",
      rating: 5,
      date: "May 2026",
      text: "Wore these from Cairo straight to Sahel — super breathable in the heat and the wide-leg drape looks effortlessly modern."
    },
    {
      id: "rev-3",
      productId: "sand-resort-linen-shirt",
      author: "Omar H.",
      city: "New Cairo",
      rating: 5,
      date: "June 2026",
      text: "Cleanest linen cut made in Egypt right now. The camp collar sits flat, zero stiffness, and the Dune Sand tone hits differently in sunlight."
    }
  ];

  return {
    BRAND,
    PRODUCTS,
    LOOKBOOK,
    DEFAULT_REVIEWS
  };
})();
