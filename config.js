/**
 * ============================================================================
 * RESTRO GROWTH LANDING PAGE — SINGLE-FILE RESTAURANT CONFIGURATION
 * ============================================================================
 * Edit the values below (or use the Live Customizer in pitch.html) to
 * instantly rebrand this landing page for any local restaurant.
 */
window.DEFAULT_RESTRO_CONFIG = {
  // Brand & Identity
  restaurantName: "Saffron & Ember",
  shortBadge: "Wood-Fired Kitchen & Bistro",
  tagline: "Fresh Off the Grill. Ready When You Walk In.",
  heroSubtext:
    "Skip the 30% delivery app markups. Enjoy sizzling chef platters, cozy evening tables, and instant WhatsApp table holds — just 2 minutes from City Center.",
  city: "Indiranagar, Bengaluru",
  address: "14, 100 Feet Road, Near Metro Pillar 42, Indiranagar",
  landmarkHint: "2 min walk from Metro Station • Free Valet & Street Parking",
  currency: "₹",

  // Contact & Conversion Links
  whatsappNumber: "919876543210", // Country code + number, no + or spaces
  phoneDisplay: "+91 98765 43210",
  googleMapsUrl: "https://maps.google.com/?q=Indiranagar+100+Feet+Road",
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJN1t_tDeuEmsRUsoyG83frY4",
  googleRating: "4.9",
  googleReviewCount: "380+",

  // Hours (24h format for live Open/Closed badge)
  openHour: 11,
  closeHour: 23,
  hoursDisplay: "Daily: 11:00 AM – 11:00 PM",

  // Walk-In Magnet Offer
  walkInOffer: {
    badge: "Walk-In Welcome Gift",
    title: "Show This Screen at Your Table for a FREE Crispy Starter",
    subtitle: "Valid on dine-in orders above ₹599 • No app download needed",
    code: "WALKIN-FREE"
  },

  // Visual Assets (local generated photography)
  images: {
    hero: "assets/hero-feast.jpg",
    signature: "assets/dish-signature.jpg",
    drinks: "assets/dish-drinks.jpg",
    interior: "assets/interior-cozy.jpg"
  },

  // Menu Items (Editable per restaurant)
  menuItems: [
    {
      id: "ember-platter",
      category: "Chef's Specials",
      name: "Ember-Charred Signature Grill Platter",
      description:
        "Smoky herb-marinated skewers, garlic butter flatbread, pickled shallots & house mint chutney served sizzling hot.",
      price: 499,
      tag: "Walk-In #1 Favorite",
      diet: "Signature",
      image: "assets/dish-signature.jpg"
    },
    {
      id: "saffron-feast",
      category: "Combos & Feasts",
      name: "Family Table Feast (Serves 3–4)",
      description:
        "2 sizzling grill mains, buttered artisan naan basket, spiced rice bowl, crispy starters & 2 craft coolers.",
      price: 1199,
      tag: "Best Value • Save ₹320",
      diet: "Combo",
      image: "assets/hero-feast.jpg"
    },
    {
      id: "truffle-bites",
      category: "Starters & Bites",
      name: "Crispy Herb & Truffle Loaded Bites",
      description:
        "Golden crunch outside, tender spiced center, tossed with roasted garlic oil and tangy house dip.",
      price: 279,
      tag: "Popular Starter",
      diet: "Veg",
      image: "assets/dish-drinks.jpg"
    },
    {
      id: "citrus-coolers",
      category: "Drinks & Desserts",
      name: "Sunset Citrus & Mint Craft Coolers (Pair)",
      description:
        "Freshly muddled blood orange, garden mint, crushed ice and spiced fizz made fresh at our bar.",
      price: 249,
      tag: "Refreshing",
      diet: "Veg",
      image: "assets/dish-drinks.jpg"
    },
    {
      id: "garlic-skillet",
      category: "Chef's Specials",
      name: "Sizzling Butter-Garlic Herb Skillet",
      description:
        "Slow-roasted house specialty finished over open flame with toasted sesame and warm sourdough.",
      price: 429,
      tag: "Chef Recommended",
      diet: "Signature",
      image: "assets/dish-signature.jpg"
    },
    {
      id: "date-night-combo",
      category: "Combos & Feasts",
      name: "Cozy Dinner for Two",
      description:
        "1 Crispy Starter, 2 Signature Mains, 2 Craft Coolers & complimentary warm brownie share plate.",
      price: 899,
      tag: "Evening Special",
      diet: "Combo",
      image: "assets/hero-feast.jpg"
    }
  ],

  // Featured Google Reviews
  reviews: [
    {
      name: "Aarav Mehta",
      source: "Google Local Guide • 2 days ago",
      stars: 5,
      text: "Walked in on a random Tuesday night and was blown away. Food came out piping hot in 12 minutes and the WhatsApp table hold saved us any wait."
    },
    {
      name: "Priya Nair",
      source: "Verified Diner • Last week",
      stars: 5,
      text: "So much fresher and cheaper than ordering online! Showed the welcome screen from their site and got a complimentary starter on the house."
    },
    {
      name: "Rohan & Sneha",
      source: "Google Review • 2 weeks ago",
      stars: 5,
      text: "Booked a birthday table for 8 directly on WhatsApp. They decorated the corner table and had our platters ready on time. Best neighborhood gem."
    }
  ]
};

/**
 * Loads active config, merging any live preview overrides saved from pitch.html
 */
window.getRestroConfig = function () {
  const base = JSON.parse(JSON.stringify(window.DEFAULT_RESTRO_CONFIG));
  try {
    const saved = localStorage.getItem("restro_custom_override");
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.assign(base, parsed);
      if (parsed.walkInOfferTitle) {
        base.walkInOffer.title = parsed.walkInOfferTitle;
      }
    }
  } catch (e) {
    // Ignore storage issues
  }
  return base;
};
