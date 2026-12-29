/* ==========================================================================
   PrimeBazaar Shared Catalog & Content Data (Single Source of Truth)
   - 6 required categories × 30 unique products = 180 products total
   - STRICT RULE 1: ZERO repeated primary product images across all 180 items
   - STRICT RULE 2: isOutfit === true ONLY on Fashion & Clothing products (30).
     All 150 non-fashion products have isOutfit: false.
   - Fashion outfits carry gender (male|female|unisex), garmentSlot (top|bottom|dress|full),
     garmentType & isolated garment color palettes for the Boy/Girl Mannequin Fitting Room.
   ========================================================================== */
(function (global) {
  'use strict';

  const CATEGORIES = [
  {
    "id": "fashion",
    "slug": "fashion",
    "name": "Fashion & Clothing",
    "shortName": "Fashion",
    "page": "category-fashion.html",
    "image": "assets/images/model-fitting-alt.jpg",
    "banner": "assets/images/extra-fashion-hero.jpg",
    "subtitle": "Architectural silhouettes, breathable organic knits and tailored essentials — eligible outfits include our interactive AI Fitting Room preview.",
    "highlights": [
      "AI Fitting Room Ready",
      "Organic & Tailored Fabrics",
      "Free 30-Day Size Exchange"
    ]
  },
  {
    "id": "electronics",
    "slug": "electronics",
    "name": "Electronics & Gadgets",
    "shortName": "Electronics",
    "page": "category-electronics.html",
    "image": "assets/images/prod-elec-headphones.jpg",
    "banner": "assets/images/prod-elec-headphones.jpg",
    "subtitle": "Calm industrial design meets everyday performance — wireless audio, smart wearables, tablets and clean desk tech.",
    "highlights": [
      "1-Year Official Warranty",
      "Verified Spec Sheets",
      "Insured Express Shipping"
    ]
  },
  {
    "id": "beauty",
    "slug": "beauty",
    "name": "Beauty & Personal Care",
    "shortName": "Beauty",
    "page": "category-beauty.html",
    "image": "assets/images/prod-beauty-cleanser-chk.jpg",
    "banner": "assets/images/prod-beauty-cleanser-chk.jpg",
    "subtitle": "Dermatologist-minded barrier care, gentle botanical cleansers, lightweight serums and clean modern fragrances.",
    "highlights": [
      "Cruelty-Free Formulas",
      "Clear Ingredient Lists",
      "Sealed Hygiene Packaging"
    ]
  },
  {
    "id": "home",
    "slug": "home",
    "name": "Home & Furniture",
    "shortName": "Home",
    "page": "category-home.html",
    "image": "assets/images/prod-home-chair2.jpg",
    "banner": "assets/images/prod-home-chair2.jpg",
    "subtitle": "Quiet Scandinavian forms for calmer spaces — sculptural seating, architectural lighting and soft-blue stoneware.",
    "highlights": [
      "Curated Craftsmanship",
      "White-Glove Packaging",
      "14-Day Home Trial"
    ]
  },
  {
    "id": "grocery",
    "slug": "grocery",
    "name": "Grocery & Daily Essentials",
    "shortName": "Grocery",
    "page": "category-grocery.html",
    "image": "assets/images/prod-groc-matcha.jpg",
    "banner": "assets/images/prod-groc-matcha.jpg",
    "subtitle": "Small-batch coffee roasts, ceremonial Uji matcha, cold-pressed olive oils, raw honey and calm herbal infusions.",
    "highlights": [
      "Fresh-Batch Dates",
      "Ethically Sourced",
      "Recyclable Pantry Packs"
    ]
  },
  {
    "id": "sports",
    "slug": "sports",
    "name": "Sports, Lifestyle & Accessories",
    "shortName": "Sports",
    "page": "category-sports.html",
    "image": "assets/images/prod-sport-sneakers.jpg",
    "banner": "assets/images/prod-sport-sneakers.jpg",
    "subtitle": "Built for daily movement — insulated steel hydration, studio yoga gear, waterproof commuter packs and minimalist footwear.",
    "highlights": [
      "Durable Daily Gear",
      "Moisture & Weather Ready",
      "Easy Returns"
    ]
  }
];

  const PRODUCTS = [
  {
    "id": "prod-fashion-01",
    "sku": "PB-FSH-101",
    "name": "Atelier Ribbed Knit & Trouser Set",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 4999,
    "mrp": 6499,
    "rating": 4.9,
    "reviewsCount": 142,
    "inStock": true,
    "featured": true,
    "bestseller": true,
    "isNew": true,
    "tags": [
      "knit",
      "trousers",
      "pastel blue",
      "set",
      "minimal",
      "winter",
      "outfit"
    ],
    "image": "assets/images/model-fitting-alt.jpg",
    "gallery": [
      "assets/images/model-fitting-alt.jpg",
      "assets/images/extra-knit.jpg",
      "assets/images/extra-fashion-hero.jpg",
      "assets/images/extra-pants.jpg"
    ],
    "fittingImage": "assets/images/model-fitting-alt.jpg",
    "fabricImage": "assets/images/extra-knit.jpg",
    "garmentSlot": "full",
    "hotspots": [
      {
        "x": 50,
        "y": 31,
        "label": "Ribbed Knit Sweater",
        "targetId": "prod-fashion-06"
      },
      {
        "x": 50,
        "y": 63,
        "label": "Powder-Blue Trousers",
        "targetId": "prod-fashion-08"
      }
    ],
    "meta": "Merino blend · Relaxed tailored fit",
    "colors": [
      {
        "name": "Oatmeal & Powder Blue",
        "hex": "#AFC9D8",
        "topHex": "#DED5C7",
        "bottomHex": "#AFC9D8"
      },
      {
        "name": "Frost & Slate",
        "hex": "#58798C",
        "topHex": "#F1F3F5",
        "bottomHex": "#58798C"
      },
      {
        "name": "Sage & Stone",
        "hex": "#8AA294",
        "topHex": "#E5E2DC",
        "bottomHex": "#8AA294"
      },
      {
        "name": "Charcoal & Cream",
        "hex": "#2B2F34",
        "topHex": "#F3EFE8",
        "bottomHex": "#2B2F34"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "Our signature two-piece uniform pairs an ultra-soft ribbed crewneck knit with crisp high-rise wide-leg trousers in soft powder blue. Designed for effortless weekday-to-weekend polish.",
    "specs": {
      "Fabric": "65% Organic Cotton, 25% Merino Wool, 10% Recycled Poly",
      "Fit": "Relaxed top, straight wide-leg trouser",
      "Neckline": "Structured ribbed crew",
      "Care": "Cold gentle machine wash; dry flat",
      "Origin": "Responsibly milled & finished"
    },
    "materialsNote": "OEKO-TEX certified breathable knit with zero-itch interior seams and soft-blue enzyme wash.",
    "storeAvailability": "In stock online · Ready for click-and-collect in Chennai, Bengaluru & Mumbai.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day size exchange or return.",
    "gender": "female",
    "garmentType": "knit-set",
    "tryonCategory": "overall",
    "garmentLength": "full",
    "neckline": "crew",
    "sleeves": "long-sleeve",
    "garmentDetails": "Two-piece oatmeal ribbed knit sweater with soft powder-blue tailored trousers"
  },
  {
    "id": "prod-fashion-02",
    "sku": "PB-FSH-102",
    "name": "Cloud Heavyweight Pullover Hoodie",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 2799,
    "mrp": 3599,
    "rating": 4.8,
    "reviewsCount": 98,
    "inStock": true,
    "featured": true,
    "bestseller": true,
    "isNew": false,
    "tags": [
      "hoodie",
      "sweatshirt",
      "white",
      "fleece",
      "streetwear",
      "outfit"
    ],
    "image": "assets/images/prod-fashion-hoodie.jpg",
    "gallery": [
      "assets/images/prod-fashion-hoodie.jpg",
      "assets/images/prod-fashion-tshirt.jpg",
      "assets/images/extra-fashion-hero.jpg",
      "assets/images/model-fitting-alt.jpg"
    ],
    "fittingImage": "assets/images/prod-fashion-hoodie.jpg",
    "fabricImage": "assets/images/prod-fashion-hoodie.jpg",
    "garmentSlot": "top",
    "meta": "420 GSM organic fleece · Boxy fit",
    "colors": [
      {
        "name": "Frost White",
        "hex": "#ECEFF2"
      },
      {
        "name": "Mist Blue",
        "hex": "#AFC9D8"
      },
      {
        "name": "Deep Slate",
        "hex": "#58798C"
      },
      {
        "name": "Charcoal",
        "hex": "#2B2F34"
      },
      {
        "name": "Warm Sand",
        "hex": "#CBBBA6"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "Cut from 420 GSM brushed organic loopback cotton, the Cloud Pullover holds a clean architectural drape wash after wash without pilling or shrinking.",
    "specs": {
      "Fabric": "100% Organic Combed Cotton (420 GSM)",
      "Fit": "Dropped-shoulder boxy silhouette",
      "Finish": "Pre-shrunk, double-lined hood",
      "Care": "Machine wash cold inside out",
      "Model Info": "Height 174 cm wearing size M"
    },
    "materialsNote": "GOTS-certified heavyweight cotton fleece brushed for soft cloud-like warmth.",
    "storeAvailability": "Available across all flagship pickup counters.",
    "deliveryNote": "Dispatched within 24 hours · 30-day returns.",
    "gender": "unisex",
    "garmentType": "hoodie",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "hooded",
    "sleeves": "long-sleeve",
    "garmentDetails": "Relaxed heavyweight pullover hoodie with drawstring hood & kangaroo pocket"
  },
  {
    "id": "prod-fashion-03",
    "sku": "PB-FSH-103",
    "name": "Nordic Chambray Shirt Dress",
    "brand": "NordLine",
    "category": "fashion",
    "isOutfit": true,
    "price": 3499,
    "mrp": 4499,
    "rating": 4.7,
    "reviewsCount": 64,
    "inStock": true,
    "featured": true,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "dress",
      "blue",
      "chambray",
      "denim",
      "summer",
      "outfit"
    ],
    "image": "assets/images/extra-blazer2.jpg",
    "gallery": [
      "assets/images/extra-blazer2.jpg",
      "assets/images/extra-fashion-hero.jpg",
      "assets/images/model-fitting-alt.jpg",
      "assets/images/extra-knit.jpg"
    ],
    "fittingImage": "assets/images/extra-blazer2.jpg",
    "fabricImage": "assets/images/extra-blazer2.jpg",
    "garmentSlot": "dress",
    "meta": "Breathable soft denim · Button front",
    "colors": [
      {
        "name": "Soft Sky Wash",
        "hex": "#8FB1C6"
      },
      {
        "name": "Deep Indigo",
        "hex": "#435F75"
      },
      {
        "name": "Pearl White",
        "hex": "#EDF0F2"
      },
      {
        "name": "Olive Mist",
        "hex": "#8C9B8A"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "description": "Lightly structured mid-length shirt dress in airy washed chambray. Tailored waist seaming and brushed-silver snap buttons create an effortless daytime silhouette.",
    "specs": {
      "Fabric": "100% Tencel-Cotton Chambray",
      "Length": "Below-knee A-line cut",
      "Closure": "Full front metallic snap placket",
      "Pockets": "Two hidden side-seam pockets",
      "Care": "Gentle wash cold, steam lightly"
    },
    "materialsNote": "Low-water dye process with smooth breathable drape ideal for warm climates.",
    "storeAvailability": "Low stock at Mumbai · Full stock online.",
    "deliveryNote": "Free delivery above ₹1,499 · Hassle-free exchanges.",
    "gender": "female",
    "garmentType": "chambray-dress",
    "tryonCategory": "dresses",
    "garmentLength": "knee",
    "neckline": "collared",
    "sleeves": "short-sleeve",
    "garmentDetails": "One-piece light-wash denim A-line shirt dress with snap-button front, chest flap pockets & gathered waist"
  },
  {
    "id": "prod-fashion-04",
    "sku": "PB-FSH-104",
    "name": "Structured Noir Moto Jacket",
    "brand": "Monarch Form",
    "category": "fashion",
    "isOutfit": true,
    "price": 5999,
    "mrp": 7999,
    "rating": 4.9,
    "reviewsCount": 83,
    "inStock": true,
    "featured": false,
    "bestseller": true,
    "isNew": false,
    "tags": [
      "jacket",
      "black",
      "moto",
      "outerwear",
      "vegan leather",
      "outfit"
    ],
    "image": "assets/images/extra-jacket.jpg",
    "gallery": [
      "assets/images/extra-jacket.jpg",
      "assets/images/extra-blazer.jpg",
      "assets/images/extra-fashion-hero.jpg",
      "assets/images/prod-fashion-tshirt.jpg"
    ],
    "fittingImage": "assets/images/extra-jacket.jpg",
    "fabricImage": "assets/images/extra-jacket.jpg",
    "garmentSlot": "top",
    "meta": "Supple vegan leather · Cropped fit",
    "colors": [
      {
        "name": "Obsidian Black",
        "hex": "#1E2126"
      },
      {
        "name": "Deep Slate",
        "hex": "#3D5363"
      },
      {
        "name": "Espresso Brown",
        "hex": "#5A4035"
      },
      {
        "name": "Burgundy",
        "hex": "#6E323C"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "Crisp notched lapels, brushed gunmetal hardware and a smooth matte-grain shell make this cropped moto jacket an instant anchor over tees, dresses or knitwear.",
    "specs": {
      "Shell": "Premium pebble-grain polyurethane (vegan)",
      "Lining": "Breathable matte twill viscose",
      "Hardware": "Brushed gunmetal YKK zippers",
      "Fit": "Tailored cropped hip length",
      "Care": "Wipe clean with damp soft cloth"
    },
    "materialsNote": "100% animal-free supple outer crafted to age smoothly without cracking.",
    "storeAvailability": "In stock online and at Bengaluru Studio.",
    "deliveryNote": "Protective garment-box dispatch · 30-day returns.",
    "gender": "female",
    "garmentType": "moto-jacket",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "lapel-zip",
    "sleeves": "long-sleeve",
    "garmentDetails": "Structured faux-leather moto jacket with asymmetrical zip & lapel collar"
  },
  {
    "id": "prod-fashion-05",
    "sku": "PB-FSH-105",
    "name": "Essential Organic Cotton Tee",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 999,
    "mrp": 1399,
    "rating": 4.8,
    "reviewsCount": 214,
    "inStock": true,
    "featured": false,
    "bestseller": true,
    "isNew": false,
    "tags": [
      "tshirt",
      "t-shirt",
      "white",
      "basic",
      "cotton",
      "outfit"
    ],
    "image": "assets/images/prod-fashion-tshirt.jpg",
    "gallery": [
      "assets/images/prod-fashion-tshirt.jpg",
      "assets/images/prod-fashion-hoodie.jpg",
      "assets/images/extra-fashion-hero.jpg",
      "assets/images/model-fitting-alt.jpg"
    ],
    "fittingImage": "assets/images/prod-fashion-tshirt.jpg",
    "fabricImage": "assets/images/prod-fashion-tshirt.jpg",
    "garmentSlot": "top",
    "meta": "240 GSM combed cotton · Air-feel drape",
    "colors": [
      {
        "name": "Optic White",
        "hex": "#F5F7F9"
      },
      {
        "name": "Ice Blue",
        "hex": "#C5DAE6"
      },
      {
        "name": "Near Black",
        "hex": "#1E2126"
      },
      {
        "name": "Muted Sage",
        "hex": "#94A99B"
      },
      {
        "name": "Warm Oat",
        "hex": "#DDD1BE"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The foundation piece of a minimalist wardrobe. Knitted from dense long-staple 240 GSM cotton for an opaque, breathable, anti-curl crew collar that layers cleanly.",
    "specs": {
      "Fabric": "100% Long-Staple Organic Cotton",
      "Weight": "240 GSM mid-heavy jersey",
      "Collar": "Reinforced 2.2 cm rib trim",
      "Finish": "Enzyme bio-wash for silky hand feel",
      "Care": "Machine wash cold; hang dry"
    },
    "materialsNote": "Breathable air-feel weave resists twisting and fading over 50+ washes.",
    "storeAvailability": "In stock across all sizes.",
    "deliveryNote": "Standard 3–5 days or Express next-day.",
    "gender": "unisex",
    "garmentType": "tshirt",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "crew",
    "sleeves": "short-sleeve",
    "garmentDetails": "Classic relaxed organic cotton crew-neck t-shirt"
  },
  {
    "id": "prod-fashion-06",
    "sku": "PB-FSH-106",
    "name": "Heritage Fair-Isle Knit Sweater",
    "brand": "NordLine",
    "category": "fashion",
    "isOutfit": true,
    "price": 3899,
    "mrp": 4999,
    "rating": 4.9,
    "reviewsCount": 57,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "sweater",
      "knit",
      "winter",
      "blue",
      "cream",
      "outfit"
    ],
    "image": "assets/images/extra-knit.jpg",
    "gallery": [
      "assets/images/extra-knit.jpg",
      "assets/images/model-fitting-alt.jpg",
      "assets/images/prod-fashion-hoodie.jpg",
      "assets/images/extra-fashion-hero.jpg"
    ],
    "fittingImage": "assets/images/model-fitting-alt.jpg",
    "fabricImage": "assets/images/extra-knit.jpg",
    "garmentSlot": "top",
    "meta": "Soft wool-cotton blend · Slate weave",
    "colors": [
      {
        "name": "Slate & Oat",
        "hex": "#58798C"
      },
      {
        "name": "Powder Blue & Cream",
        "hex": "#97B8CB"
      },
      {
        "name": "Charcoal & Frost",
        "hex": "#3A424B"
      },
      {
        "name": "Terracotta & Oat",
        "hex": "#A9715B"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "Intricately patterned with slate-blue, sand and frost-white yarns, this cozy Fair-Isle jumper brings tactile warmth without bulky layering.",
    "specs": {
      "Composition": "50% Recycled Wool, 35% Organic Cotton, 15% Nylon",
      "Gauge": "7-gauge textured jacquard knit",
      "Fit": "Easy unisex pullover",
      "Care": "Hand wash cold or dry clean"
    },
    "materialsNote": "Spun from traceable recycled wool blends for breathable insulation.",
    "storeAvailability": "Limited seasonal batch — ready to ship.",
    "deliveryNote": "Free shipping · 30-day size swap.",
    "gender": "unisex",
    "garmentType": "fair-isle",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "crew",
    "sleeves": "long-sleeve",
    "garmentDetails": "Patterned heritage Fair-Isle knit pullover sweater"
  },
  {
    "id": "prod-fashion-07",
    "sku": "PB-FSH-107",
    "name": "Tailored Utility Bomber Jacket",
    "brand": "Monarch Form",
    "category": "fashion",
    "isOutfit": true,
    "price": 4299,
    "mrp": 5499,
    "rating": 4.6,
    "reviewsCount": 49,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "bomber",
      "jacket",
      "coat",
      "minimal",
      "outerwear",
      "outfit"
    ],
    "image": "assets/images/extra-coat.jpg",
    "gallery": [
      "assets/images/extra-coat.jpg",
      "assets/images/extra-jacket.jpg",
      "assets/images/extra-fashion-hero.jpg",
      "assets/images/prod-fashion-tshirt.jpg"
    ],
    "fittingImage": "assets/images/extra-coat.jpg",
    "fabricImage": "assets/images/extra-coat.jpg",
    "garmentSlot": "top",
    "meta": "Water-repellent twill · Minimal zip",
    "colors": [
      {
        "name": "Warm Clay",
        "hex": "#B48470"
      },
      {
        "name": "Deep Slate",
        "hex": "#58798C"
      },
      {
        "name": "Forest Sage",
        "hex": "#5D7265"
      },
      {
        "name": "Obsidian",
        "hex": "#23272D"
      }
    ],
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "Clean-lined everyday bomber finished with a PFC-free water-repellent shell, concealed side zip pockets and softly ribbed cuffs.",
    "specs": {
      "Shell": "Matte recycled nylon-cotton twill",
      "Weather": "Light rain water-repellent finish",
      "Pockets": "2 welt side pockets + 1 inner zip",
      "Care": "Machine wash cold gentle cycle"
    },
    "materialsNote": "Lightweight breathable shell engineered for transitional weather.",
    "storeAvailability": "In stock online.",
    "deliveryNote": "Express dispatch within 24–48 hours.",
    "gender": "unisex",
    "garmentType": "bomber",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "stand-collar",
    "sleeves": "long-sleeve",
    "garmentDetails": "Utility bomber jacket with zip front & ribbed cuffs"
  },
  {
    "id": "prod-fashion-08",
    "sku": "PB-FSH-108",
    "name": "Sculpted High-Waist Lounge Trousers",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 2499,
    "mrp": 3199,
    "rating": 4.7,
    "reviewsCount": 72,
    "inStock": false,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "trousers",
      "pants",
      "joggers",
      "minimal",
      "outfit"
    ],
    "image": "assets/images/extra-pants.jpg",
    "gallery": [
      "assets/images/extra-pants.jpg",
      "assets/images/model-fitting-alt.jpg",
      "assets/images/extra-fashion-hero.jpg",
      "assets/images/prod-fashion-hoodie.jpg"
    ],
    "fittingImage": "assets/images/extra-pants.jpg",
    "fabricImage": "assets/images/extra-pants.jpg",
    "garmentSlot": "bottom",
    "meta": "Stretch cotton twill · Tapered ankle",
    "colors": [
      {
        "name": "Soft Blush Stone",
        "hex": "#D8BEB5"
      },
      {
        "name": "Powder Blue",
        "hex": "#AFC9D8"
      },
      {
        "name": "Charcoal",
        "hex": "#30363E"
      },
      {
        "name": "Sage Grey",
        "hex": "#9BA8A1"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "description": "Clean tapered utility trousers designed with soft elastic back-waist comfort, structured patch pockets and breathable stretch cotton twill.",
    "specs": {
      "Fabric": "97% Organic Cotton, 3% Elastane",
      "Rise": "High-waist tailored cut",
      "Hem": "Gathered tapered cuff",
      "Care": "Cold wash, tumble dry low"
    },
    "materialsNote": "Currently restocking — save to wishlist for restock alerts.",
    "storeAvailability": "Restocking next week.",
    "deliveryNote": "Notify-me via wishlist supported.",
    "gender": "female",
    "garmentType": "joggers",
    "tryonCategory": "lower_body",
    "garmentLength": "ankle",
    "neckline": "waistband",
    "sleeves": "none",
    "garmentDetails": "Soft blush high-waist lounge joggers with patch pockets & elastic ankle cuffs"
  },
  {
    "id": "prod-fashion-09",
    "sku": "PB-FSH-109",
    "name": "Atelier Tailored Single-Breasted Blazer",
    "brand": "Monarch Form",
    "category": "fashion",
    "isOutfit": true,
    "price": 6299,
    "mrp": 7999,
    "rating": 4.9,
    "reviewsCount": 61,
    "inStock": true,
    "featured": true,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "blazer",
      "suit",
      "formal",
      "black",
      "tailored",
      "outfit"
    ],
    "image": "assets/images/extra-blazer.jpg",
    "gallery": [
      "assets/images/extra-blazer.jpg",
      "assets/images/extra-jacket.jpg",
      "assets/images/extra-fashion-hero.jpg",
      "assets/images/prod-fashion-tshirt.jpg"
    ],
    "fittingImage": "assets/images/extra-blazer.jpg",
    "fabricImage": "assets/images/extra-blazer.jpg",
    "garmentSlot": "top",
    "meta": "Italian crepe wool · Sharp lapel",
    "colors": [
      {
        "name": "Jet Black",
        "hex": "#1D2025"
      },
      {
        "name": "Slate Navy",
        "hex": "#3B5666"
      },
      {
        "name": "Powder Blue",
        "hex": "#AFC9D8"
      },
      {
        "name": "Warm Ivory",
        "hex": "#EAE5DC"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "description": "Architectural single-breasted blazer tailored with lightly padded shoulders, clean satin-piped lining and crisp waist contouring.",
    "specs": {
      "Fabric": "68% Virgin Wool, 30% Viscose, 2% Elastane",
      "Lining": "Breathable cupro twill",
      "Closure": "Single matte-horn button",
      "Care": "Dry clean only"
    },
    "materialsNote": "Crease-resistant tailoring suited for travel and workdays.",
    "storeAvailability": "Available online & flagship fitting rooms.",
    "deliveryNote": "Complimentary garment hanger & cover.",
    "gender": "female",
    "garmentType": "blazer",
    "tryonCategory": "upper_body",
    "garmentLength": "low-hip",
    "neckline": "notch-lapel",
    "sleeves": "long-sleeve",
    "garmentDetails": "Tailored single-breasted blazer with notch lapel"
  },
  {
    "id": "prod-elec-01",
    "sku": "PB-ELC-201",
    "name": "Aero Studio Wireless ANC Headphones",
    "brand": "Kinetix Audio",
    "category": "electronics",
    "isOutfit": false,
    "price": 8999,
    "mrp": 11999,
    "rating": 4.9,
    "reviewsCount": 286,
    "inStock": true,
    "featured": true,
    "bestseller": true,
    "isNew": true,
    "tags": [
      "headphones",
      "audio",
      "wireless",
      "anc",
      "bluetooth",
      "slate blue"
    ],
    "image": "assets/images/prod-elec-headphones.jpg",
    "gallery": [
      "assets/images/prod-elec-headphones.jpg",
      "assets/images/prod-elec-earbuds2-chk.jpg",
      "assets/images/extra-airpods.jpg",
      "assets/images/extra-speaker.jpg"
    ],
    "meta": "Hybrid ANC · 48 hr battery · USB-C",
    "colors": [
      {
        "name": "Slate Blue / Silver",
        "hex": "#6D889C"
      },
      {
        "name": "Warm Sand",
        "hex": "#C9C0B5"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Precision-tuned 40 mm drivers housed inside anodized matte aluminum earcups with soft memory-foam cushions. Adaptive noise cancellation quiets commutes while multipoint Bluetooth switches seamlessly between devices.",
    "specs": {
      "Driver Size": "40 mm custom neodymium",
      "Noise Cancellation": "Hybrid Active ANC up to -42 dB",
      "Battery Life": "48 hrs ANC off / 36 hrs ANC on",
      "Connectivity": "Bluetooth 5.4, 3.5 mm AUX, USB-C",
      "Weight": "248 g"
    }
  },
  {
    "id": "prod-elec-02",
    "sku": "PB-ELC-202",
    "name": "Pulse Minimal Aluminum Smartwatch",
    "brand": "Velo Tech",
    "category": "electronics",
    "isOutfit": false,
    "price": 6499,
    "mrp": 8499,
    "rating": 4.8,
    "reviewsCount": 164,
    "inStock": true,
    "featured": true,
    "bestseller": true,
    "isNew": true,
    "tags": [
      "smartwatch",
      "watch",
      "wearable",
      "fitness",
      "blue"
    ],
    "image": "assets/images/prod-elec-smartwatch.jpg",
    "gallery": [
      "assets/images/prod-elec-smartwatch.jpg",
      "assets/images/prod-elec-headphones.jpg",
      "assets/images/extra-tablet.jpg",
      "assets/images/extra-airpods.jpg"
    ],
    "meta": "AMOLED display · 10-day battery · 5ATM",
    "colors": [
      {
        "name": "Mist Blue / Silver",
        "hex": "#AFC9D8"
      },
      {
        "name": "Graphite Black",
        "hex": "#23272C"
      }
    ],
    "sizes": [
      "41 mm",
      "45 mm"
    ],
    "description": "Edge-to-edge sapphire-coated glass meets a featherweight bead-blasted aluminum case. Track sleep stages, continuous heart rate, SpO2 and daily workouts with distraction-free minimal watch faces.",
    "specs": {
      "Display": "1.78\" LTPO AMOLED (1000 nits)",
      "Water Resistance": "5 ATM swim-ready",
      "Battery": "Up to 10 days typical use",
      "Compatibility": "iOS 15+ & Android 10+",
      "Strap": "Quick-release fluoroelastomer"
    }
  },
  {
    "id": "prod-elec-03",
    "sku": "PB-ELC-203",
    "name": "Nimbus Pro True Wireless Earbuds",
    "brand": "Kinetix Audio",
    "category": "electronics",
    "isOutfit": false,
    "price": 4999,
    "mrp": 6999,
    "rating": 4.7,
    "reviewsCount": 193,
    "inStock": true,
    "featured": true,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "earbuds",
      "wireless",
      "audio",
      "white",
      "bluetooth"
    ],
    "image": "assets/images/extra-airpods.jpg",
    "gallery": [
      "assets/images/extra-airpods.jpg",
      "assets/images/prod-elec-earbuds-chk.jpg",
      "assets/images/prod-elec-headphones.jpg",
      "assets/images/extra-speaker.jpg"
    ],
    "meta": "Spatial audio · 32 hr case · IPX5",
    "colors": [
      {
        "name": "Pearl White",
        "hex": "#FFFFFF"
      },
      {
        "name": "Cool Grey",
        "hex": "#C8CED4"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Featherweight stem earbuds engineered with dual-mic beamformed voice clarity, wireless Qi charging case and quick 10-minute top-up delivering 3 hours of listening.",
    "specs": {
      "Total Playback": "32 hrs with charging case",
      "Rating": "IPX5 sweat & splash resistant",
      "Charging": "USB-C & Qi wireless pad",
      "Codecs": "AAC, SBC, LC3 low-latency"
    }
  },
  {
    "id": "prod-elec-04",
    "sku": "PB-ELC-204",
    "name": "Arcadia Studio Over-Ear Headset",
    "brand": "Kinetix Audio",
    "category": "electronics",
    "isOutfit": false,
    "price": 7299,
    "mrp": 9499,
    "rating": 4.8,
    "reviewsCount": 74,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "headphones",
      "sand",
      "beige",
      "wireless",
      "audio"
    ],
    "image": "assets/images/prod-elec-earbuds2-chk.jpg",
    "gallery": [
      "assets/images/prod-elec-earbuds2-chk.jpg",
      "assets/images/prod-elec-headphones.jpg",
      "assets/images/extra-airpods.jpg",
      "assets/images/extra-speaker.jpg"
    ],
    "meta": "Neutral studio tuning · 40 hr battery",
    "colors": [
      {
        "name": "Warm Sand",
        "hex": "#CFC5B9"
      },
      {
        "name": "Slate Silver",
        "hex": "#94AAB8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Calm, flat-reference audio signature crafted for editing, deep focus and late-night vinyl sessions with zero clamping fatigue.",
    "specs": {
      "Drivers": "45 mm studio reference",
      "Battery": "40 hours continuous",
      "Cable Included": "Braided 1.5 m audio lead"
    }
  },
  {
    "id": "prod-elec-05",
    "sku": "PB-ELC-205",
    "name": "SoundCube Portable Bluetooth Speaker",
    "brand": "Kinetix Audio",
    "category": "electronics",
    "isOutfit": false,
    "price": 3999,
    "mrp": 5299,
    "rating": 4.6,
    "reviewsCount": 118,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "speaker",
      "bluetooth",
      "portable",
      "waterproof"
    ],
    "image": "assets/images/extra-speaker.jpg",
    "gallery": [
      "assets/images/extra-speaker.jpg",
      "assets/images/prod-elec-headphones.jpg",
      "assets/images/extra-airpods.jpg",
      "assets/images/extra-kb2.jpg"
    ],
    "meta": "360° room sound · IP67 · 16 hr",
    "colors": [
      {
        "name": "Matte Black",
        "hex": "#1E2125"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Rugged acoustic fabric enclosure delivering deep low-end clarity indoors or outdoors with stereo pairing across two units.",
    "specs": {
      "Output": "24 W RMS dual passive radiators",
      "Protection": "IP67 dust & waterproof",
      "Battery": "16 hrs playback"
    }
  },
  {
    "id": "prod-elec-06",
    "sku": "PB-ELC-206",
    "name": "Slate Pro 11\" Creator Tablet",
    "brand": "Velo Tech",
    "category": "electronics",
    "isOutfit": false,
    "price": 29999,
    "mrp": 35999,
    "rating": 4.9,
    "reviewsCount": 91,
    "inStock": true,
    "featured": false,
    "bestseller": true,
    "isNew": true,
    "tags": [
      "tablet",
      "ipad",
      "stylus",
      "work",
      "screen"
    ],
    "image": "assets/images/extra-tablet.jpg",
    "gallery": [
      "assets/images/extra-tablet.jpg",
      "assets/images/extra-kb2.jpg",
      "assets/images/prod-elec-smartwatch.jpg",
      "assets/images/prod-elec-headphones.jpg"
    ],
    "meta": "120Hz Liquid display · 256 GB · Stylus ready",
    "colors": [
      {
        "name": "Space Slate",
        "hex": "#4B5660"
      },
      {
        "name": "Silver Frost",
        "hex": "#DCE1E6"
      }
    ],
    "sizes": [
      "128 GB",
      "256 GB"
    ],
    "description": "Ultra-thin unibody aluminum tablet built for sketching, reading, split-screen productivity and streaming with quad calibrated speakers.",
    "specs": {
      "Display": "11\" 120 Hz 2.8K IPS panel",
      "Storage": "128 GB / 256 GB NVMe",
      "Battery": "12 hrs active screen time",
      "In the Box": "Tablet, USB-C cable & magnetic stylus"
    }
  },
  {
    "id": "prod-elec-07",
    "sku": "PB-ELC-207",
    "name": "TypeOne Wireless Compact Keyboard",
    "brand": "Velo Tech",
    "category": "electronics",
    "isOutfit": false,
    "price": 3499,
    "mrp": 4299,
    "rating": 4.8,
    "reviewsCount": 147,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "keyboard",
      "desk",
      "silver",
      "white",
      "wireless"
    ],
    "image": "assets/images/extra-kb2.jpg",
    "gallery": [
      "assets/images/extra-kb2.jpg",
      "assets/images/extra-tablet.jpg",
      "assets/images/extra-speaker.jpg",
      "assets/images/prod-elec-headphones.jpg"
    ],
    "meta": "Multi-device BT · Scissor switches",
    "colors": [
      {
        "name": "Anodized Silver / White",
        "hex": "#DCE1E6"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Whisper-quiet low-profile keys mounted in a rigid aluminum deck for crisp typing across Mac, Windows and tablets simultaneously.",
    "specs": {
      "Layout": "75% compact tenkeyless",
      "Switching": "Pair up to 3 Bluetooth devices",
      "Battery": "Up to 6 weeks per charge"
    }
  },
  {
    "id": "prod-beauty-01",
    "sku": "PB-BTY-301",
    "name": "Barrier Repair Daily Skincare Trio",
    "brand": "Luma Pure",
    "category": "beauty",
    "isOutfit": false,
    "price": 1899,
    "mrp": 2499,
    "rating": 4.9,
    "reviewsCount": 175,
    "inStock": true,
    "featured": true,
    "bestseller": true,
    "isNew": true,
    "tags": [
      "skincare",
      "cream",
      "serum",
      "cleanser",
      "set",
      "beauty"
    ],
    "image": "assets/images/prod-beauty-cleanser-chk.jpg",
    "gallery": [
      "assets/images/prod-beauty-cleanser-chk.jpg",
      "assets/images/prod-beauty-cream2-chk.jpg",
      "assets/images/extra-cleanser.jpg",
      "assets/images/extra-skincare.jpg"
    ],
    "meta": "Fragrance-free · Ceramides & squalane",
    "colors": [
      {
        "name": "Unscented",
        "hex": "#F1F3F5"
      }
    ],
    "sizes": [
      "Travel Set",
      "Full Size Set"
    ],
    "description": "Three minimalist dermatologist-tested essentials — gentle cream cleanser, cushiony barrier moisturizer and hydrating serum — balanced for sensitive daily routines.",
    "specs": {
      "Skin Type": "All skin types, incl. sensitive",
      "Key Actives": "Ceramide NP, Squalane, Panthenol",
      "Free From": "Parabens, silicones, synthetic fragrance",
      "Certification": "Cruelty-free & vegan"
    }
  },
  {
    "id": "prod-beauty-02",
    "sku": "PB-BTY-302",
    "name": "HydraDrop Multi-Weight Hyaluronic Serum",
    "brand": "Luma Pure",
    "category": "beauty",
    "isOutfit": false,
    "price": 1299,
    "mrp": 1699,
    "rating": 4.8,
    "reviewsCount": 132,
    "inStock": true,
    "featured": false,
    "bestseller": true,
    "isNew": false,
    "tags": [
      "serum",
      "hydrating",
      "skincare",
      "hyaluronic",
      "beauty"
    ],
    "image": "assets/images/prod-beauty-cream2-chk.jpg",
    "gallery": [
      "assets/images/prod-beauty-cream2-chk.jpg",
      "assets/images/prod-beauty-cleanser-chk.jpg",
      "assets/images/extra-cleanser.jpg",
      "assets/images/extra-sunscreen.jpg"
    ],
    "meta": "30 ml · Vitamin B5 · Non-sticky glow",
    "colors": [
      {
        "name": "Clear Dew",
        "hex": "#DCEBF3"
      }
    ],
    "sizes": [
      "30 ml",
      "50 ml"
    ],
    "description": "Three molecular weights of hyaluronic acid lock deep hydration across skin layers for a smooth, dewy glass finish under moisturizer or sunscreen.",
    "specs": {
      "Volume": "30 ml / 50 ml glass dropper",
      "pH": "5.5 skin-balanced",
      "Texture": "Weightless fast-absorbing gel"
    }
  },
  {
    "id": "prod-beauty-03",
    "sku": "PB-BTY-303",
    "name": "CloudClean Gentle Whipped Cleanser",
    "brand": "Luma Pure",
    "category": "beauty",
    "isOutfit": false,
    "price": 749,
    "mrp": 999,
    "rating": 4.7,
    "reviewsCount": 94,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "cleanser",
      "face wash",
      "skincare",
      "gentle"
    ],
    "image": "assets/images/extra-skincare.jpg",
    "gallery": [
      "assets/images/extra-skincare.jpg",
      "assets/images/extra-cleanser.jpg",
      "assets/images/extra-sunscreen.jpg",
      "assets/images/prod-beauty-cleanser-chk.jpg"
    ],
    "meta": "120 ml · Amino surfactants · pH 5.5",
    "colors": [
      {
        "name": "Mild Oat",
        "hex": "#ECEFF2"
      }
    ],
    "sizes": [
      "120 ml",
      "240 ml"
    ],
    "description": "Sulfate-free whipped cream cleanser lifts daily SPF and impurities without stripping natural moisture lipids.",
    "specs": {
      "Volume": "120 ml recyclable tube",
      "Formula": "Non-stripping cream-to-foam",
      "Skin Type": "Dry to combination"
    }
  },
  {
    "id": "prod-beauty-04",
    "sku": "PB-BTY-304",
    "name": "Velvet Shield Treatment & Fluid Duo",
    "brand": "Solvay Skin",
    "category": "beauty",
    "isOutfit": false,
    "price": 1599,
    "mrp": 2099,
    "rating": 4.8,
    "reviewsCount": 79,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "sunscreen",
      "moisturizer",
      "duo",
      "skincare",
      "spf"
    ],
    "image": "assets/images/extra-sunscreen.jpg",
    "gallery": [
      "assets/images/extra-sunscreen.jpg",
      "assets/images/extra-skincare.jpg",
      "assets/images/prod-beauty-cleanser-chk.jpg",
      "assets/images/extra-cleanser.jpg"
    ],
    "meta": "AM / PM pair · Zero white cast",
    "colors": [
      {
        "name": "Sheer Natural",
        "hex": "#F4F6F8"
      }
    ],
    "sizes": [
      "Standard Duo"
    ],
    "description": "Day-to-night pairing featuring a silky invisible fluid protector and soothing overnight niacinamide treatment.",
    "specs": {
      "Set Includes": "Daily fluid 50 ml + Night tube 50 ml",
      "Finish": "Soft-matte velvet"
    }
  },
  {
    "id": "prod-beauty-05",
    "sku": "PB-BTY-305",
    "name": "Aura Mist White Tea Eau de Parfum",
    "brand": "Atelier Scent",
    "category": "beauty",
    "isOutfit": false,
    "price": 2899,
    "mrp": 3699,
    "rating": 4.9,
    "reviewsCount": 112,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "perfume",
      "fragrance",
      "mist",
      "unisex",
      "beauty"
    ],
    "image": "assets/images/prod-beauty-perfume-chk.jpg",
    "gallery": [
      "assets/images/prod-beauty-perfume-chk.jpg",
      "assets/images/prod-beauty-cleanser-chk.jpg",
      "assets/images/extra-cleanser.jpg",
      "assets/images/prod-beauty-cream2-chk.jpg"
    ],
    "meta": "50 ml · Bergamot, white tea & cedar",
    "colors": [
      {
        "name": "Clear Glass",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "30 ml",
      "50 ml",
      "100 ml"
    ],
    "description": "An airy gender-neutral skin scent opening with chilled bergamot and silver white tea over clean musk and soft cedarwood.",
    "specs": {
      "Top Notes": "Bergamot, White Tea, Neroli",
      "Base Notes": "Clean Musk, Cashmere Wood",
      "Longevity": "6–8 hours soft projection"
    }
  },
  {
    "id": "prod-beauty-06",
    "sku": "PB-BTY-306",
    "name": "Ceramide Calm Gel Emulsion",
    "brand": "Solvay Skin",
    "category": "beauty",
    "isOutfit": false,
    "price": 1099,
    "mrp": 1399,
    "rating": 4.7,
    "reviewsCount": 58,
    "inStock": false,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "gel",
      "moisturizer",
      "calm",
      "skincare"
    ],
    "image": "assets/images/extra-cleanser.jpg",
    "gallery": [
      "assets/images/extra-cleanser.jpg",
      "assets/images/extra-skincare.jpg",
      "assets/images/prod-beauty-cream2-chk.jpg",
      "assets/images/prod-beauty-cleanser-chk.jpg"
    ],
    "meta": "75 ml · Cooling lightweight gel",
    "colors": [
      {
        "name": "Sheer Clear",
        "hex": "#E3EDF3"
      }
    ],
    "sizes": [
      "75 ml"
    ],
    "description": "Oil-free cooling emulsion formulated with Centella and 5% Panthenol to instantly soothe redness and humid-day dehydration.",
    "specs": {
      "Volume": "75 ml",
      "Status": "Restocking soon"
    }
  },
  {
    "id": "prod-home-01",
    "sku": "PB-HOM-401",
    "name": "Nordic Tufted Accent Lounge Chair",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 14999,
    "mrp": 18999,
    "rating": 4.9,
    "reviewsCount": 68,
    "inStock": true,
    "featured": true,
    "bestseller": true,
    "isNew": true,
    "tags": [
      "chair",
      "furniture",
      "lounge",
      "ivory",
      "living room",
      "home"
    ],
    "image": "assets/images/prod-home-chair2.jpg",
    "gallery": [
      "assets/images/prod-home-chair2.jpg",
      "assets/images/prod-home-lamp.jpg",
      "assets/images/prod-home-lamp2.jpg",
      "assets/images/prod-home-vase2.jpg"
    ],
    "meta": "Linen-weave upholstery · Solid wood legs",
    "colors": [
      {
        "name": "Chalk Ivory",
        "hex": "#F3F1ED"
      },
      {
        "name": "Mist Blue",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Single Armchair"
    ],
    "description": "Curved diamond-tufted backrest wrapped in stain-resistant ivory weave, poised on turned matte-white solid hardwood legs for reading corners and serene living rooms.",
    "specs": {
      "Dimensions": "74 W × 76 D × 84 H cm",
      "Frame": "Kiln-dried solid ash & hardwood",
      "Load Capacity": "140 kg",
      "Assembly": "10-minute leg attach (tools included)"
    }
  },
  {
    "id": "prod-home-02",
    "sku": "PB-HOM-402",
    "name": "Monolith Adjustable Task Desk Lamp",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 2999,
    "mrp": 3899,
    "rating": 4.8,
    "reviewsCount": 109,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "lamp",
      "lighting",
      "desk",
      "minimal",
      "slate grey",
      "home"
    ],
    "image": "assets/images/prod-home-lamp.jpg",
    "gallery": [
      "assets/images/prod-home-lamp.jpg",
      "assets/images/prod-home-lamp2.jpg",
      "assets/images/prod-home-chair2.jpg",
      "assets/images/prod-home-vase2.jpg"
    ],
    "meta": "Powder-coated steel · Warm LED dimmer",
    "colors": [
      {
        "name": "Matte Graphite",
        "hex": "#525860"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Counter-balanced architect arm lamp crafted in matte powder-coated steel with flicker-free warm LED illumination suited for studios and bedside reading.",
    "specs": {
      "Light Source": "E27 warm LED (2700K included)",
      "Height": "54 cm max reach",
      "Cord": "1.8 m braided fabric cable"
    }
  },
  {
    "id": "prod-home-03",
    "sku": "PB-HOM-403",
    "name": "Horizon Matte Dome Pendant Lamp",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 3499,
    "mrp": 4299,
    "rating": 4.7,
    "reviewsCount": 54,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "lamp",
      "pendant",
      "ceiling",
      "lighting",
      "white",
      "home"
    ],
    "image": "assets/images/prod-home-lamp2.jpg",
    "gallery": [
      "assets/images/prod-home-lamp2.jpg",
      "assets/images/prod-home-lamp.jpg",
      "assets/images/prod-home-vase2.jpg",
      "assets/images/prod-home-chair2.jpg"
    ],
    "meta": "32 cm spun shade · Soft diffused glow",
    "colors": [
      {
        "name": "Matte Cloud White",
        "hex": "#F3F5F7"
      }
    ],
    "sizes": [
      "32 cm",
      "42 cm"
    ],
    "description": "Timeless Scandinavian spun-aluminum pendant light casts a focused yet gentle pool of warm glow across dining tables and kitchen islands.",
    "specs": {
      "Shade Diameter": "32 cm / 42 cm",
      "Finish": "Matte exterior, reflective white inner",
      "Drop Length": "Adjustable 1.5 m cord"
    }
  },
  {
    "id": "prod-home-04",
    "sku": "PB-HOM-404",
    "name": "Glaze Artisan Ceramic Plate Set (4 pcs)",
    "brand": "Hearth Studio",
    "category": "home",
    "isOutfit": false,
    "price": 2199,
    "mrp": 2799,
    "rating": 4.9,
    "reviewsCount": 146,
    "inStock": true,
    "featured": true,
    "bestseller": true,
    "isNew": true,
    "tags": [
      "ceramic",
      "plates",
      "tableware",
      "soft blue",
      "kitchen",
      "home"
    ],
    "image": "assets/images/prod-home-vase2.jpg",
    "gallery": [
      "assets/images/prod-home-vase2.jpg",
      "assets/images/prod-home-chair2.jpg",
      "assets/images/prod-home-lamp.jpg",
      "assets/images/prod-groc-matcha.jpg"
    ],
    "meta": "Powder-blue reactive glaze · Dishwasher safe",
    "colors": [
      {
        "name": "Soft Sky Glaze",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Set of 4",
      "Set of 8"
    ],
    "description": "Hand-dipped stoneware dinner plates finished in a subtle powder-blue reactive glaze with warm rim speckles. Microwave and dishwasher safe for everyday meals.",
    "specs": {
      "Material": "High-fired lead-free stoneware",
      "Diameter": "26.5 cm dinner plate",
      "Care": "Dishwasher & microwave safe"
    }
  },
  {
    "id": "prod-groc-01",
    "sku": "PB-GRC-501",
    "name": "Single-Origin Highland Whole Bean Coffee",
    "brand": "Roast & Still",
    "category": "grocery",
    "isOutfit": false,
    "price": 649,
    "mrp": 799,
    "rating": 4.9,
    "reviewsCount": 204,
    "inStock": true,
    "featured": true,
    "bestseller": true,
    "isNew": false,
    "tags": [
      "coffee",
      "beans",
      "roast",
      "pantry",
      "grocery"
    ],
    "image": "assets/images/prod-groc-coffee.jpg",
    "gallery": [
      "assets/images/prod-groc-coffee.jpg",
      "assets/images/prod-groc-coffee2-chk.jpg",
      "assets/images/prod-groc-matcha.jpg",
      "assets/images/prod-groc-tea-chk.jpg"
    ],
    "meta": "250 g · Medium roast · Chocolate & citrus",
    "colors": [
      {
        "name": "Whole Bean",
        "hex": "#5A4032"
      }
    ],
    "sizes": [
      "250 g",
      "500 g",
      "1 kg"
    ],
    "description": "High-elevation Arabica beans roasted in small weekly batches for smooth bittersweet cocoa notes, toasted almond sweetness and a bright citrus finish.",
    "specs": {
      "Altitude": "1,450–1,650 m Chikmagalur estate",
      "Roast Profile": "Medium (Filter & Espresso)",
      "Packaging": "Nitrogen-flushed recyclable valve pouch",
      "Shelf Life": "6 months from roast date"
    }
  },
  {
    "id": "prod-groc-02",
    "sku": "PB-GRC-502",
    "name": "Morning Crema Ground Espresso Blend",
    "brand": "Roast & Still",
    "category": "grocery",
    "isOutfit": false,
    "price": 549,
    "mrp": 699,
    "rating": 4.7,
    "reviewsCount": 88,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "espresso",
      "coffee",
      "ground",
      "grocery"
    ],
    "image": "assets/images/prod-groc-coffee2-chk.jpg",
    "gallery": [
      "assets/images/prod-groc-coffee2-chk.jpg",
      "assets/images/prod-groc-coffee.jpg",
      "assets/images/prod-groc-tea-chk.jpg",
      "assets/images/prod-groc-matcha.jpg"
    ],
    "meta": "250 g · Fine grind · Rich caramel crema",
    "colors": [
      {
        "name": "Fine Grind",
        "hex": "#4A3428"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Dialled-in balanced blend optimized for moka pots, AeroPress and home espresso machines.",
    "specs": {
      "Grind": "Fine espresso / moka pot",
      "Intensity": "8 / 10 bold smooth"
    }
  },
  {
    "id": "prod-groc-03",
    "sku": "PB-GRC-503",
    "name": "Ceremonial Uji Matcha Green Tea Tin",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 1199,
    "mrp": 1499,
    "rating": 4.9,
    "reviewsCount": 121,
    "inStock": true,
    "featured": false,
    "bestseller": true,
    "isNew": true,
    "tags": [
      "matcha",
      "tea",
      "green tea",
      "organic",
      "grocery"
    ],
    "image": "assets/images/prod-groc-matcha.jpg",
    "gallery": [
      "assets/images/prod-groc-matcha.jpg",
      "assets/images/prod-groc-tea-chk.jpg",
      "assets/images/prod-groc-coffee2-chk.jpg",
      "assets/images/prod-home-vase2.jpg"
    ],
    "meta": "40 g · First-harvest shade-grown",
    "colors": [
      {
        "name": "Emerald Tin",
        "hex": "#7FA174"
      }
    ],
    "sizes": [
      "40 g",
      "80 g"
    ],
    "description": "Stone-ground first-harvest Uji tencha leaves yielding naturally sweet umami depth and vibrant jade foam for lattes or traditional whisked bowls.",
    "specs": {
      "Harvest": "First flush spring harvest",
      "Grade": "Ceremonial pure shade-grown",
      "Storage": "Airtight light-blocking tin"
    }
  },
  {
    "id": "prod-groc-04",
    "sku": "PB-GRC-504",
    "name": "Cold-Pressed Reserve Extra Virgin Olive Oil",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 949,
    "mrp": 1199,
    "rating": 4.8,
    "reviewsCount": 96,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "olive oil",
      "cooking",
      "organic",
      "pantry",
      "grocery"
    ],
    "image": "assets/images/prod-groc-oliveoil.jpg",
    "gallery": [
      "assets/images/prod-groc-oliveoil.jpg",
      "assets/images/extra-honey.jpg",
      "assets/images/prod-home-vase2.jpg",
      "assets/images/prod-groc-tea-chk.jpg"
    ],
    "meta": "500 ml · First cold press · Peppery finish",
    "colors": [
      {
        "name": "Glass Bottle",
        "hex": "#8A8B42"
      }
    ],
    "sizes": [
      "250 ml",
      "500 ml"
    ],
    "description": "Unfiltered early-harvest olives pressed within 4 hours of picking for bright herbaceous aroma perfect over salads, sourdough and roasting.",
    "specs": {
      "Acidity": "< 0.3% free fatty acid",
      "Volume": "500 ml UV-tinted glass bottle"
    }
  },
  {
    "id": "prod-groc-05",
    "sku": "PB-GRC-505",
    "name": "Raw Wildflower Amber Honey",
    "brand": "Meadow Hive",
    "category": "grocery",
    "isOutfit": false,
    "price": 599,
    "mrp": 749,
    "rating": 4.8,
    "reviewsCount": 152,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "honey",
      "raw",
      "organic",
      "breakfast",
      "grocery"
    ],
    "image": "assets/images/extra-honey.jpg",
    "gallery": [
      "assets/images/extra-honey.jpg",
      "assets/images/prod-groc-tea-chk.jpg",
      "assets/images/prod-groc-matcha.jpg",
      "assets/images/prod-groc-oliveoil.jpg"
    ],
    "meta": "350 g · Unheated · Single-apiary",
    "colors": [
      {
        "name": "Golden Amber",
        "hex": "#C89238"
      }
    ],
    "sizes": [
      "350 g",
      "700 g"
    ],
    "description": "Pure unpasteurized floral honey harvested sustainably from high-meadow blossoms — preserving delicate pollen aroma and rich caramel finish.",
    "specs": {
      "Processing": "Cold-extracted, zero added sugar",
      "Jar": "Reusable glass jar"
    }
  },
  {
    "id": "prod-groc-06",
    "sku": "PB-GRC-506",
    "name": "Calm Evening Herbal Loose-Leaf Tea",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 449,
    "mrp": 549,
    "rating": 4.7,
    "reviewsCount": 63,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "tea",
      "herbal",
      "chamomile",
      "caffeine-free",
      "grocery"
    ],
    "image": "assets/images/prod-groc-tea-chk.jpg",
    "gallery": [
      "assets/images/prod-groc-tea-chk.jpg",
      "assets/images/prod-groc-matcha.jpg",
      "assets/images/extra-honey.jpg",
      "assets/images/prod-groc-coffee2-chk.jpg"
    ],
    "meta": "20 compostable sachets · Caffeine-free",
    "colors": [
      {
        "name": "Chamomile & Mint",
        "hex": "#A4A77D"
      }
    ],
    "sizes": [
      "20 Sachets",
      "40 Sachets"
    ],
    "description": "Whole chamomile blossoms, lemongrass and cooling spearmint packed in biodegradable mesh pyramids for soothing wind-down rituals.",
    "specs": {
      "Caffeine": "0% naturally caffeine-free",
      "Pack": "20 plastic-free pyramid sachets"
    }
  },
  {
    "id": "prod-sport-01",
    "sku": "PB-SPT-601",
    "name": "ThermoLite Insulated Steel Bottle",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 1199,
    "mrp": 1599,
    "rating": 4.9,
    "reviewsCount": 230,
    "inStock": true,
    "featured": true,
    "bestseller": true,
    "isNew": false,
    "tags": [
      "bottle",
      "hydration",
      "steel",
      "gym",
      "fitness",
      "sports"
    ],
    "image": "assets/images/prod-sport-bottle.jpg",
    "gallery": [
      "assets/images/prod-sport-bottle.jpg",
      "assets/images/prod-sport-mat.jpg",
      "assets/images/prod-sport-duffel.jpg",
      "assets/images/prod-sport-sneakers.jpg"
    ],
    "meta": "750 ml · 24 hr cold · Leak-proof matte",
    "colors": [
      {
        "name": "Sage Slate",
        "hex": "#638073"
      },
      {
        "name": "Powder Blue",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "500 ml",
      "750 ml",
      "1 L"
    ],
    "description": "Double-wall vacuum-insulated 18/8 stainless steel flask keeps drinks icy cold for 24 hours or steaming hot for 12 with zero condensation.",
    "specs": {
      "Material": "BPA-free 18/8 food-grade steel",
      "Retention": "24 hr cold / 12 hr hot",
      "Finish": "Scratch-resistant powder coat"
    }
  },
  {
    "id": "prod-sport-02",
    "sku": "PB-SPT-602",
    "name": "GripFlow Natural Rubber Yoga Mat",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 2199,
    "mrp": 2899,
    "rating": 4.8,
    "reviewsCount": 141,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "yoga",
      "mat",
      "pilates",
      "fitness",
      "sports"
    ],
    "image": "assets/images/prod-sport-mat.jpg",
    "gallery": [
      "assets/images/prod-sport-mat.jpg",
      "assets/images/prod-sport-bottle.jpg",
      "assets/images/prod-sport-duffel.jpg",
      "assets/images/prod-sport-sneakers.jpg"
    ],
    "meta": "5 mm cushion · Non-slip wet grip",
    "colors": [
      {
        "name": "Deep Teal Slate",
        "hex": "#4C707D"
      },
      {
        "name": "Mist Grey",
        "hex": "#B4BCC4"
      }
    ],
    "sizes": [
      "183 × 66 cm"
    ],
    "description": "Dense open-cell eco-rubber cushions wrists and knees while maintaining locked-in traction through dynamic vinyasa and strength sessions.",
    "specs": {
      "Thickness": "5 mm joint-support core",
      "Material": "Biodegradable tree rubber + PU top",
      "Includes": "Cotton carry strap"
    }
  },
  {
    "id": "prod-sport-03",
    "sku": "PB-SPT-603",
    "name": "Transit Waterproof Commuter Backpack",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 3299,
    "mrp": 4299,
    "rating": 4.8,
    "reviewsCount": 115,
    "inStock": true,
    "featured": false,
    "bestseller": true,
    "isNew": false,
    "tags": [
      "bag",
      "backpack",
      "duffel",
      "travel",
      "commute",
      "sports"
    ],
    "image": "assets/images/prod-sport-duffel.jpg",
    "gallery": [
      "assets/images/prod-sport-duffel.jpg",
      "assets/images/prod-sport-bottle.jpg",
      "assets/images/prod-sport-sneakers.jpg",
      "assets/images/extra-tablet.jpg"
    ],
    "meta": "24 L · 16\" laptop sleeve · Weatherproof",
    "colors": [
      {
        "name": "Deep Navy",
        "hex": "#2F3B4D"
      }
    ],
    "sizes": [
      "24 L"
    ],
    "description": "Structured minimalist carryall uniting gym gear and office tech with a padded 16\" laptop vault, quick-access bottle slot and breathable back channels.",
    "specs": {
      "Capacity": "24 Litres",
      "Fabric": "Recycled matte ballistic nylon",
      "Weather": "Seam-taped water resistant"
    }
  },
  {
    "id": "prod-sport-04",
    "sku": "PB-SPT-604",
    "name": "Stride Air Minimal Court Sneakers",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 4599,
    "mrp": 5999,
    "rating": 4.8,
    "reviewsCount": 189,
    "inStock": true,
    "featured": true,
    "bestseller": true,
    "isNew": true,
    "tags": [
      "sneakers",
      "shoes",
      "white",
      "running",
      "minimal",
      "sports"
    ],
    "image": "assets/images/prod-sport-sneakers.jpg",
    "gallery": [
      "assets/images/prod-sport-sneakers.jpg",
      "assets/images/prod-sport-duffel.jpg",
      "assets/images/prod-sport-bottle.jpg",
      "assets/images/model-fitting-alt.jpg"
    ],
    "meta": "Crisp matte leather · Cushion midsole",
    "colors": [
      {
        "name": "Triple White",
        "hex": "#FFFFFF"
      }
    ],
    "sizes": [
      "UK 6",
      "UK 7",
      "UK 8",
      "UK 9",
      "UK 10"
    ],
    "description": "All-day minimalist low-top sneakers with perforated breathability, shock-absorbing heel pod and high-grip tonal cupsole.",
    "specs": {
      "Upper": "Smooth coated leather & recycled mesh",
      "Midsole": "Responsive EVA comfort footbed",
      "Care": "Wipe clean with mild foam"
    }
  },
  {
    "id": "prod-fsh-10",
    "sku": "PB-FSH-110",
    "name": "Blue & Black Check Shirt",
    "brand": "Fashion Trends",
    "category": "fashion",
    "isOutfit": true,
    "price": 2549,
    "mrp": 2999,
    "rating": 4.5,
    "reviewsCount": 189,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "clothing",
      "men's shirts",
      "fashion",
      "fashion trends"
    ],
    "image": "assets/images/catalog/dj-fashion-83.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-83.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Royal Blue Check",
        "hex": "#4F779B"
      },
      {
        "name": "Powder Blue Check",
        "hex": "#9CBBD0"
      },
      {
        "name": "Charcoal Check",
        "hex": "#3E4650"
      },
      {
        "name": "Forest Check",
        "hex": "#4C6B5D"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Blue & Black Check Shirt is a stylish and comfortable men's shirt featuring a classic check pattern. Made from high-quality fabric, it's suitable for both casual and semi-formal occasions.",
    "specs": {
      "Brand": "Fashion Trends",
      "Category": "Fashion",
      "SKU": "MEN-FAS-BLU-083",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "30 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-83.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-83.webp",
    "garmentSlot": "top",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "male",
    "garmentType": "check-shirt",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "collared",
    "sleeves": "long-sleeve",
    "garmentDetails": "Blue, black & white plaid button-down dress shirt with crisp collar & cuffs"
  },
  {
    "id": "prod-fsh-11",
    "sku": "PB-FSH-111",
    "name": "Gigabyte Aorus Men Tshirt",
    "brand": "Gigabyte",
    "category": "fashion",
    "isOutfit": true,
    "price": 2099,
    "mrp": 2399,
    "rating": 4.5,
    "reviewsCount": 206,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "men's t-shirts",
      "fashion",
      "gigabyte"
    ],
    "image": "assets/images/catalog/dj-fashion-84.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-84.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Optic White Print",
        "hex": "#F3F5F7"
      },
      {
        "name": "Steel Blue",
        "hex": "#58798C"
      },
      {
        "name": "Graphite Black",
        "hex": "#22262C"
      },
      {
        "name": "Navy Slate",
        "hex": "#2D3E52"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Gigabyte Aorus Men Tshirt is a cool and casual shirt for gaming enthusiasts. With the Aorus logo and sleek design, it's perfect for expressing your gaming style.",
    "specs": {
      "Brand": "Gigabyte",
      "Category": "Fashion",
      "SKU": "MEN-GIG-GIG-084",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "30 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-84.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-84.webp",
    "garmentSlot": "top",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "male",
    "garmentType": "graphic-tee",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "crew",
    "sleeves": "short-sleeve",
    "garmentDetails": "White crew-neck short-sleeve tee with black geometric eagle print"
  },
  {
    "id": "prod-fsh-12",
    "sku": "PB-FSH-112",
    "name": "Man Plaid Shirt",
    "brand": "Classic Wear",
    "category": "fashion",
    "isOutfit": true,
    "price": 2949,
    "mrp": 3699,
    "rating": 4.5,
    "reviewsCount": 43,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "men's shirts",
      "fashion",
      "classic wear"
    ],
    "image": "assets/images/catalog/dj-fashion-85.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-85.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Crimson Plaid",
        "hex": "#9E1B1F"
      },
      {
        "name": "Slate Plaid",
        "hex": "#5E788B"
      },
      {
        "name": "Olive Plaid",
        "hex": "#5C6D59"
      },
      {
        "name": "Indigo Plaid",
        "hex": "#354962"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Man Plaid Shirt is a timeless and versatile men's shirt with a classic plaid pattern. Its comfortable fit and casual style make it a wardrobe essential for various occasions.",
    "specs": {
      "Brand": "Classic Wear",
      "Category": "Fashion",
      "SKU": "MEN-CLA-PLA-085",
      "Warranty / Quality": "1 week warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "7 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-85.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-85.webp",
    "garmentSlot": "top",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "male",
    "garmentType": "plaid-shirt",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "collared",
    "sleeves": "long-sleeve",
    "garmentDetails": "Red & black buffalo-plaid button-down flannel shirt"
  },
  {
    "id": "prod-fsh-13",
    "sku": "PB-FSH-113",
    "name": "Man Short Sleeve Shirt",
    "brand": "Casual Comfort",
    "category": "fashion",
    "isOutfit": true,
    "price": 1699,
    "mrp": 1949,
    "rating": 4.5,
    "reviewsCount": 60,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "men's shirts",
      "fashion",
      "casual comfort"
    ],
    "image": "assets/images/catalog/dj-fashion-86.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-86.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Powder Blue",
        "hex": "#A9C4D5"
      },
      {
        "name": "Crisp White",
        "hex": "#F4F6F8"
      },
      {
        "name": "Soft Sage",
        "hex": "#95ABA0"
      },
      {
        "name": "Stone Sand",
        "hex": "#D6CCB9"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Man Short Sleeve Shirt is a breezy and stylish option for warm days. With a comfortable fit and short sleeves, it's perfect for a laid-back yet polished look.",
    "specs": {
      "Brand": "Casual Comfort",
      "Category": "Fashion",
      "SKU": "MEN-CAS-SHO-086",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "30 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-86.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-86.webp",
    "garmentSlot": "top",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "male",
    "garmentType": "short-shirt",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "collared",
    "sleeves": "short-sleeve",
    "garmentDetails": "Navy & powder-blue hibiscus floral short-sleeve button-down shirt"
  },
  {
    "id": "prod-fsh-14",
    "sku": "PB-FSH-114",
    "name": "Men Check Shirt",
    "brand": "Urban Chic",
    "category": "fashion",
    "isOutfit": true,
    "price": 2399,
    "mrp": 2749,
    "rating": 4.5,
    "reviewsCount": 77,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "men's shirts",
      "fashion",
      "urban chic"
    ],
    "image": "assets/images/catalog/dj-fashion-87.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-87.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Sage Teal Check",
        "hex": "#5D8C8B"
      },
      {
        "name": "Navy Check",
        "hex": "#364F6B"
      },
      {
        "name": "Mist Blue Check",
        "hex": "#AFC9D8"
      },
      {
        "name": "Charcoal Check",
        "hex": "#434A53"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Men Check Shirt is a classic and versatile shirt featuring a stylish check pattern. Suitable for various occasions, it adds a smart and polished touch to your wardrobe.",
    "specs": {
      "Brand": "Urban Chic",
      "Category": "Fashion",
      "SKU": "MEN-URB-CHE-087",
      "Warranty / Quality": "No warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "30 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-87.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-87.webp",
    "garmentSlot": "top",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "male",
    "garmentType": "check-shirt",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "collared",
    "sleeves": "long-sleeve",
    "garmentDetails": "Sage, teal & white tartan button-down shirt with button-down collar"
  },
  {
    "id": "prod-fsh-15",
    "sku": "PB-FSH-115",
    "name": "Blue Frock",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 2549,
    "mrp": 2899,
    "rating": 4.2,
    "reviewsCount": 92,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "clothing",
      "dresses",
      "fashion",
      "primeatelier"
    ],
    "image": "assets/images/catalog/dj-fashion-162.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-162.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Sky Dots / White",
        "hex": "#F3F6F9",
        "accentHex": "#6A9BC2"
      },
      {
        "name": "Powder Blue",
        "hex": "#AFC9D8",
        "accentHex": "#3B5666"
      },
      {
        "name": "Blush Cream",
        "hex": "#F4E5E6",
        "accentHex": "#B86E78"
      },
      {
        "name": "Lavender Mist",
        "hex": "#E4E2F0",
        "accentHex": "#7A73A8"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Blue Frock is a charming and stylish dress for various occasions. With a vibrant blue color and a comfortable design, it adds a touch of elegance to your wardrobe.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Category": "Fashion",
      "SKU": "TOP-BRD-BLU-162",
      "Warranty / Quality": "Lifetime warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "60 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-162.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-162.webp",
    "garmentSlot": "dress",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "female",
    "garmentType": "polka-frock",
    "tryonCategory": "dresses",
    "garmentLength": "knee",
    "neckline": "crew",
    "sleeves": "cap-sleeve",
    "garmentDetails": "White & blue painterly polka-dot cap-sleeve frock with pleated tiered skirt"
  },
  {
    "id": "prod-fsh-16",
    "sku": "PB-FSH-116",
    "name": "Girl Summer Dress",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 1699,
    "mrp": 2099,
    "rating": 4.8,
    "reviewsCount": 109,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "girls' dresses",
      "fashion",
      "primeatelier"
    ],
    "image": "assets/images/catalog/dj-fashion-163.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-163.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Palm Ivory & Black",
        "hex": "#ECECEB"
      },
      {
        "name": "Pastel Sky",
        "hex": "#B7D3E3"
      },
      {
        "name": "Dusty Rose",
        "hex": "#DDAAB1"
      },
      {
        "name": "Mint Dew",
        "hex": "#BBD7CC"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Girl Summer Dress is a cute and breezy dress designed for warm weather. With playful patterns and lightweight fabric, it's perfect for keeping cool and stylish during the summer.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Category": "Fashion",
      "SKU": "TOP-BRD-GIR-163",
      "Warranty / Quality": "Lifetime warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "60 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-163.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-163.webp",
    "garmentSlot": "dress",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "female",
    "garmentType": "summer-dress",
    "tryonCategory": "dresses",
    "garmentLength": "maxi",
    "neckline": "off-shoulder",
    "sleeves": "off-shoulder",
    "garmentDetails": "Off-white & black palm-leaf botanical maxi dress with thin straps & draped flounce"
  },
  {
    "id": "prod-fsh-17",
    "sku": "PB-FSH-117",
    "name": "Gray Dress",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 2949,
    "mrp": 3449,
    "rating": 4.5,
    "reviewsCount": 126,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "dresses",
      "fashion",
      "primeatelier"
    ],
    "image": "assets/images/catalog/dj-fashion-164.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-164.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Stone Sage",
        "hex": "#B4B5AA"
      },
      {
        "name": "Deep Slate",
        "hex": "#4D6777"
      },
      {
        "name": "Obsidian Black",
        "hex": "#1F2328"
      },
      {
        "name": "Powder Blue",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Gray Dress is a versatile and chic option for various occasions. With a neutral gray color, it can be dressed up or down, making it a wardrobe staple for any fashion-forward individual.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Category": "Fashion",
      "SKU": "TOP-BRD-GRA-164",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "90 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-164.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-164.webp",
    "garmentSlot": "dress",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "female",
    "garmentType": "button-midi-dress",
    "tryonCategory": "dresses",
    "garmentLength": "midi",
    "neckline": "scoop",
    "sleeves": "sleeveless",
    "garmentDetails": "Sleeveless stone-sage button-front belted midi dress"
  },
  {
    "id": "prod-fsh-18",
    "sku": "PB-FSH-118",
    "name": "Short Frock",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 2099,
    "mrp": 2399,
    "rating": 4.5,
    "reviewsCount": 143,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "dresses",
      "fashion",
      "primeatelier"
    ],
    "image": "assets/images/catalog/dj-fashion-165.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-165.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Ice Blue",
        "hex": "#B9D1DF"
      },
      {
        "name": "Rose Petal",
        "hex": "#E3B4BC"
      },
      {
        "name": "Classic Black",
        "hex": "#23262C"
      },
      {
        "name": "Vanilla White",
        "hex": "#F4F1EB"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Short Frock is a playful and trendy dress with a shorter length. Ideal for casual outings or special occasions, it combines style and comfort for a fashionable look.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Category": "Fashion",
      "SKU": "TOP-BRD-SHO-165",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "30 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-165.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-165.webp",
    "garmentSlot": "dress",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "female",
    "garmentType": "strapless-mini-dress",
    "tryonCategory": "dresses",
    "garmentLength": "mini",
    "neckline": "strapless",
    "sleeves": "sleeveless",
    "garmentDetails": "Strapless sage textured tiered mini dress with front tie bow"
  },
  {
    "id": "prod-fsh-19",
    "sku": "PB-FSH-119",
    "name": "Tartan Dress",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 3399,
    "mrp": 3899,
    "rating": 4,
    "reviewsCount": 160,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "dresses",
      "fashion",
      "primeatelier"
    ],
    "image": "assets/images/catalog/dj-fashion-166.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-166.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Monochrome Plaid",
        "hex": "#D8D8D8"
      },
      {
        "name": "Navy Tartan",
        "hex": "#344B63"
      },
      {
        "name": "Forest Tartan",
        "hex": "#3E5E4F"
      },
      {
        "name": "Slate Tartan",
        "hex": "#58798C"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Tartan Dress features a classic tartan pattern, bringing a timeless and sophisticated touch to your wardrobe. Perfect for fall and winter, it adds a hint of traditional charm.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Category": "Fashion",
      "SKU": "TOP-BRD-TAR-166",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "No return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-166.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-166.webp",
    "garmentSlot": "dress",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "female",
    "garmentType": "plaid-mini-dress",
    "tryonCategory": "dresses",
    "garmentLength": "mini",
    "neckline": "crew",
    "sleeves": "sleeveless",
    "garmentDetails": "Sleeveless monochrome plaid mini dress with black satin waist bow"
  },
  {
    "id": "prod-fsh-20",
    "sku": "PB-FSH-120",
    "name": "Black Women's Gown",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 11049,
    "mrp": 12549,
    "rating": 4.5,
    "reviewsCount": 167,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "clothing",
      "gowns",
      "fashion",
      "primeatelier"
    ],
    "image": "assets/images/catalog/dj-fashion-177.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-177.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Noir Black",
        "hex": "#191C21"
      },
      {
        "name": "Midnight Blue",
        "hex": "#26384C"
      },
      {
        "name": "Deep Wine",
        "hex": "#5D2430"
      },
      {
        "name": "Emerald Slate",
        "hex": "#2C4A46"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Black Women's Gown is an elegant and timeless evening gown. With a sleek black design, it's perfect for formal events and special occasions, exuding sophistication and style.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Category": "Fashion",
      "SKU": "WOM-BRD-BLA-177",
      "Warranty / Quality": "Lifetime warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "No return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-177.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-177.webp",
    "garmentSlot": "dress",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "female",
    "garmentType": "offshoulder-floral-gown",
    "tryonCategory": "dresses",
    "garmentLength": "maxi",
    "neckline": "off-shoulder",
    "sleeves": "off-shoulder",
    "garmentDetails": "Floor-length off-shoulder black floral rose maxi gown"
  },
  {
    "id": "prod-fsh-21",
    "sku": "PB-FSH-121",
    "name": "Corset Leather With Skirt",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 7649,
    "mrp": 9099,
    "rating": 4.5,
    "reviewsCount": 184,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "corsets",
      "skirts",
      "fashion",
      "primeatelier"
    ],
    "image": "assets/images/catalog/dj-fashion-178.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-178.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Crimson Leather",
        "hex": "#A81F1A"
      },
      {
        "name": "Espresso",
        "hex": "#4E3930"
      },
      {
        "name": "Deep Slate",
        "hex": "#3B5666"
      },
      {
        "name": "Oxblood",
        "hex": "#5F2B34"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Corset Leather With Skirt is a bold and edgy ensemble that combines a stylish corset with a matching skirt. Ideal for fashion-forward individuals, it makes a statement at any event.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Category": "Fashion",
      "SKU": "WOM-BRD-COR-178",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "30 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-178.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-178.webp",
    "garmentSlot": "dress",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "female",
    "garmentType": "strapless-corset-maxi",
    "tryonCategory": "dresses",
    "garmentLength": "maxi",
    "neckline": "strapless",
    "sleeves": "sleeveless",
    "garmentDetails": "Strapless crimson leather lace-up corset bodice with flowing maxi skirt"
  },
  {
    "id": "prod-fsh-22",
    "sku": "PB-FSH-122",
    "name": "Corset With Black Skirt",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 6799,
    "mrp": 7999,
    "rating": 4.5,
    "reviewsCount": 201,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "corsets",
      "skirts",
      "fashion",
      "primeatelier"
    ],
    "image": "assets/images/catalog/dj-fashion-179.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-179.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Noir Leather",
        "hex": "#1D1E22"
      },
      {
        "name": "Espresso",
        "hex": "#4E3930"
      },
      {
        "name": "Deep Slate",
        "hex": "#3B5666"
      },
      {
        "name": "Oxblood",
        "hex": "#5F2B34"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Corset With Black Skirt is a chic and versatile outfit that pairs a fashionable corset with a classic black skirt. It offers a trendy and coordinated look for various occasions.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Category": "Fashion",
      "SKU": "WOM-BRD-COR-179",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "No return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-179.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-179.webp",
    "garmentSlot": "dress",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "female",
    "garmentType": "strapless-corset-maxi",
    "tryonCategory": "dresses",
    "garmentLength": "maxi",
    "neckline": "strapless",
    "sleeves": "sleeveless",
    "garmentDetails": "Strapless noir leather lace-up corset bodice with flowing maxi skirt"
  },
  {
    "id": "prod-fsh-23",
    "sku": "PB-FSH-123",
    "name": "Dress Pea",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 4249,
    "mrp": 5199,
    "rating": 4.9,
    "reviewsCount": 38,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "dresses",
      "fashion",
      "primeatelier"
    ],
    "image": "assets/images/catalog/dj-fashion-180.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-180.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Ivory & Crimson Dot",
        "hex": "#EFECE8"
      },
      {
        "name": "Soft Blue",
        "hex": "#AFC9D8"
      },
      {
        "name": "Warm Cream",
        "hex": "#EFE9DD"
      },
      {
        "name": "Muted Terracotta",
        "hex": "#BD8672"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Dress Pea is a stylish and comfortable dress with a pea pattern. Perfect for casual outings, it adds a playful and fun element to your wardrobe, making it a great choice for day-to-day wear.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Category": "Fashion",
      "SKU": "WOM-BRD-DRE-180",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "90 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-180.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-180.webp",
    "garmentSlot": "dress",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "female",
    "garmentType": "strapless-polka-midi",
    "tryonCategory": "dresses",
    "garmentLength": "midi",
    "neckline": "strapless",
    "sleeves": "sleeveless",
    "garmentDetails": "Strapless white & red polka-dot midi dress with side waist bow"
  },
  {
    "id": "prod-fsh-24",
    "sku": "PB-FSH-124",
    "name": "Marni Red & Black Suit",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 15299,
    "mrp": 18899,
    "rating": 4.5,
    "reviewsCount": 55,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "clothing",
      "suits",
      "fashion",
      "primeatelier"
    ],
    "image": "assets/images/catalog/dj-fashion-181.webp",
    "gallery": [
      "assets/images/catalog/dj-fashion-181.webp"
    ],
    "meta": "Tailored apparel · Fitting room ready",
    "colors": [
      {
        "name": "Burgundy / Colorblock",
        "hex": "#4D0812"
      },
      {
        "name": "Slate & Noir",
        "hex": "#58798C"
      },
      {
        "name": "Powder Blue",
        "hex": "#AFC9D8"
      },
      {
        "name": "Classic Charcoal",
        "hex": "#353B43"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The Marni Red & Black Suit is a sophisticated and fashion-forward suit ensemble. With a combination of red and black tones, it showcases a modern design for a bold and confident look.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Category": "Fashion",
      "SKU": "WOM-BRD-MAR-181",
      "Warranty / Quality": "5 year warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "90 days return policy"
    },
    "fittingImage": "assets/images/catalog/dj-fashion-181.webp",
    "fabricImage": "assets/images/catalog/dj-fashion-181.webp",
    "garmentSlot": "dress",
    "materialsNote": "Breathable tailored fabric curated for everyday wear. Preview size guidance inside AI Fitting Room.",
    "storeAvailability": "In stock online · Eligible for 30-day size exchange.",
    "deliveryNote": "Free express shipping above ₹1,499 · Easy 30-day returns.",
    "gender": "female",
    "garmentType": "colorblock-maxi",
    "tryonCategory": "dresses",
    "garmentLength": "maxi",
    "neckline": "crew",
    "sleeves": "long-sleeve",
    "garmentDetails": "Long-sleeve colorblock maxi dress — burgundy body, magenta right sleeve & cream left sleeve"
  },
  {
    "id": "prod-fsh-25",
    "sku": "PB-FSH-125",
    "name": "Field Utility Cotton Jacket",
    "brand": "NordLine",
    "category": "fashion",
    "isOutfit": true,
    "price": 3799,
    "mrp": 4849,
    "rating": 4.9,
    "reviewsCount": 142,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fashion",
      "outfit",
      "outerwear",
      "nordline"
    ],
    "image": "assets/images/catalog/fs-fashion-3.jpg",
    "gallery": [
      "assets/images/catalog/fs-fashion-3.jpg"
    ],
    "fittingImage": "assets/images/catalog/fs-fashion-3.jpg",
    "fabricImage": "assets/images/catalog/fs-fashion-3.jpg",
    "garmentSlot": "top",
    "meta": "Structured twill · Sand khaki",
    "colors": [
      {
        "name": "Sand Khaki",
        "hex": "#BEA88C"
      },
      {
        "name": "Deep Slate",
        "hex": "#4C6475"
      },
      {
        "name": "Olive Drab",
        "hex": "#636E59"
      },
      {
        "name": "Charcoal",
        "hex": "#2F353C"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.",
    "specs": {
      "Brand": "NordLine",
      "Garment Type": "Outerwear",
      "Fit": "True to size · Tailored silhouette",
      "Care": "Cold gentle wash; dry in shade"
    },
    "materialsNote": "Selected everyday fabric with clean seams. Preview sizing inside AI Fitting Room.",
    "storeAvailability": "In stock online.",
    "deliveryNote": "Free delivery above ₹1,499 · 30-day size exchanges.",
    "gender": "male",
    "garmentType": "field-jacket",
    "tryonCategory": "upper_body",
    "garmentLength": "low-hip",
    "neckline": "stand-collar",
    "sleeves": "long-sleeve",
    "garmentDetails": "Sand-khaki zip utility field jacket with buttoned flap pockets & shoulder tabs"
  },
  {
    "id": "prod-fsh-26",
    "sku": "PB-FSH-126",
    "name": "Minimalist Slate Long-Sleeve Tee",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 1499,
    "mrp": 1899,
    "rating": 2.6,
    "reviewsCount": 171,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "fashion",
      "outfit",
      "top",
      "primeatelier"
    ],
    "image": "assets/images/catalog/fs-fashion-4.jpg",
    "gallery": [
      "assets/images/catalog/fs-fashion-4.jpg"
    ],
    "fittingImage": "assets/images/catalog/fs-fashion-4.jpg",
    "fabricImage": "assets/images/catalog/fs-fashion-4.jpg",
    "garmentSlot": "top",
    "meta": "Combed cotton · Slim regular fit",
    "colors": [
      {
        "name": "Steel Blue",
        "hex": "#526D82"
      },
      {
        "name": "Powder Blue",
        "hex": "#AFC9D8"
      },
      {
        "name": "Near Black",
        "hex": "#1F2328"
      },
      {
        "name": "Heather Grey",
        "hex": "#B4BBC2"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "The color could be slightly different between on the screen and in practice. / Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Garment Type": "Top",
      "Fit": "True to size · Tailored silhouette",
      "Care": "Cold gentle wash; dry in shade"
    },
    "materialsNote": "Selected everyday fabric with clean seams. Preview sizing inside AI Fitting Room.",
    "storeAvailability": "In stock online.",
    "deliveryNote": "Free delivery above ₹1,499 · 30-day size exchanges.",
    "gender": "male",
    "garmentType": "long-tee",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "v-neck",
    "sleeves": "long-sleeve",
    "garmentDetails": "Steel-blue slim long-sleeve V-neck jersey tee"
  },
  {
    "id": "prod-fsh-27",
    "sku": "PB-FSH-127",
    "name": "Hooded Noir Moto Layer Jacket",
    "brand": "Monarch Form",
    "category": "fashion",
    "isOutfit": true,
    "price": 4699,
    "mrp": 5999,
    "rating": 3.4,
    "reviewsCount": 99,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fashion",
      "outfit",
      "outerwear",
      "monarch form"
    ],
    "image": "assets/images/catalog/fs-fashion-16.jpg",
    "gallery": [
      "assets/images/catalog/fs-fashion-16.jpg"
    ],
    "fittingImage": "assets/images/catalog/fs-fashion-16.jpg",
    "fabricImage": "assets/images/catalog/fs-fashion-16.jpg",
    "garmentSlot": "top",
    "meta": "Removable hood · Matte faux leather",
    "colors": [
      {
        "name": "Matte Black",
        "hex": "#202328"
      },
      {
        "name": "Steel Navy",
        "hex": "#384B5C"
      },
      {
        "name": "Deep Cocoa",
        "hex": "#543D34"
      },
      {
        "name": "Plum Slate",
        "hex": "#5D3C4A"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "100% POLYURETHANE(shell) 100% POLYESTER(lining) 75% POLYESTER 25% COTTON (SWEATER), Faux leather material for style and comfort / 2 pockets of front, 2-For-One Hooded denim style faux leather jacket, Button detail on waist / Detail stitching at sides, HAND WASH ONLY / DO NOT BLEACH / LINE DRY / DO NOT IRON",
    "specs": {
      "Brand": "Monarch Form",
      "Garment Type": "Outerwear",
      "Fit": "True to size · Tailored silhouette",
      "Care": "Cold gentle wash; dry in shade"
    },
    "materialsNote": "Selected everyday fabric with clean seams. Preview sizing inside AI Fitting Room.",
    "storeAvailability": "In stock online.",
    "deliveryNote": "Free delivery above ₹1,499 · 30-day size exchanges.",
    "gender": "female",
    "garmentType": "hooded-moto",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "hooded-zip",
    "sleeves": "long-sleeve",
    "garmentDetails": "Matte black hooded moto zip jacket with quilted shoulder panels"
  },
  {
    "id": "prod-fsh-28",
    "sku": "PB-FSH-128",
    "name": "Coastal Striped-Lining Rain Trench",
    "brand": "NordLine",
    "category": "fashion",
    "isOutfit": true,
    "price": 3999,
    "mrp": 5099,
    "rating": 4.3,
    "reviewsCount": 128,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "fashion",
      "outfit",
      "outerwear",
      "nordline"
    ],
    "image": "assets/images/catalog/fs-fashion-17.jpg",
    "gallery": [
      "assets/images/catalog/fs-fashion-17.jpg"
    ],
    "fittingImage": "assets/images/catalog/fs-fashion-17.jpg",
    "fabricImage": "assets/images/catalog/fs-fashion-17.jpg",
    "garmentSlot": "top",
    "meta": "Water-resistant shell · Navy",
    "colors": [
      {
        "name": "Coastal Navy",
        "hex": "#2E465E"
      },
      {
        "name": "Classic Stone",
        "hex": "#C6BAA8"
      },
      {
        "name": "Mist Blue",
        "hex": "#8FAEC2"
      },
      {
        "name": "Sage Pine",
        "hex": "#546B60"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "Lightweight perfet for trip or casual wear---Long sleeve with hooded, adjustable drawstring waist design. Button and zipper front closure raincoat, fully stripes Lined and The Raincoat has 2 side pockets are a good size to hold all kinds of things, it covers the hips, and the hood is generous but doesn't overdo it.Attached Cotton Lined Hood with Adjustable Drawstrings give it a real styled look.",
    "specs": {
      "Brand": "NordLine",
      "Garment Type": "Outerwear",
      "Fit": "True to size · Tailored silhouette",
      "Care": "Cold gentle wash; dry in shade"
    },
    "materialsNote": "Selected everyday fabric with clean seams. Preview sizing inside AI Fitting Room.",
    "storeAvailability": "In stock online.",
    "deliveryNote": "Free delivery above ₹1,499 · 30-day size exchanges.",
    "gender": "female",
    "garmentType": "trench",
    "tryonCategory": "upper_body",
    "garmentLength": "mid-thigh",
    "neckline": "collared",
    "sleeves": "long-sleeve",
    "garmentDetails": "Coastal navy rain trench coat with striped cotton lining & turn-back cuffs"
  },
  {
    "id": "prod-fsh-29",
    "sku": "PB-FSH-129",
    "name": "Draped Ivory Boat-Neck Top",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 1299,
    "mrp": 1649,
    "rating": 4.9,
    "reviewsCount": 157,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fashion",
      "outfit",
      "top",
      "primeatelier"
    ],
    "image": "assets/images/catalog/fs-fashion-18.jpg",
    "gallery": [
      "assets/images/catalog/fs-fashion-18.jpg"
    ],
    "fittingImage": "assets/images/catalog/fs-fashion-18.jpg",
    "fabricImage": "assets/images/catalog/fs-fashion-18.jpg",
    "garmentSlot": "top",
    "meta": "Soft stretch jersey · Everyday drape",
    "colors": [
      {
        "name": "Soft Ivory",
        "hex": "#F4F5F7"
      },
      {
        "name": "Powder Blue",
        "hex": "#AFC9D8"
      },
      {
        "name": "Blush Mist",
        "hex": "#E6CDD1"
      },
      {
        "name": "Charcoal",
        "hex": "#2C3138"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "95% RAYON 5% SPANDEX, Made in USA or Imported, Do Not Bleach, Lightweight fabric with great stretch for comfort, Ribbed on sleeves and neckline / Double stitching on bottom hem",
    "specs": {
      "Brand": "PrimeAtelier",
      "Garment Type": "Top",
      "Fit": "True to size · Tailored silhouette",
      "Care": "Cold gentle wash; dry in shade"
    },
    "materialsNote": "Selected everyday fabric with clean seams. Preview sizing inside AI Fitting Room.",
    "storeAvailability": "In stock online.",
    "deliveryNote": "Free delivery above ₹1,499 · 30-day size exchanges.",
    "gender": "female",
    "garmentType": "boatneck",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "boat-neck",
    "sleeves": "short-sleeve",
    "garmentDetails": "Draped ivory boat-neck short-sleeve top with ruched side waist"
  },
  {
    "id": "prod-fsh-30",
    "sku": "PB-FSH-130",
    "name": "Raglan Two-Tone Henley Shirt",
    "brand": "PrimeAtelier",
    "category": "fashion",
    "isOutfit": true,
    "price": 1399,
    "mrp": 1799,
    "rating": 4.6,
    "reviewsCount": 113,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "fashion",
      "outfit",
      "top",
      "primeatelier"
    ],
    "image": "assets/images/catalog/fs-fashion-2.jpg",
    "gallery": [
      "assets/images/catalog/fs-fashion-2.jpg"
    ],
    "fittingImage": "assets/images/catalog/fs-fashion-2.jpg",
    "fabricImage": "assets/images/catalog/fs-fashion-2.jpg",
    "garmentSlot": "top",
    "meta": "Contrast sleeves · Breathable knit",
    "colors": [
      {
        "name": "Heather & Black",
        "hex": "#D0D5DA",
        "accentHex": "#20242A"
      },
      {
        "name": "White & Slate",
        "hex": "#F3F5F7",
        "accentHex": "#4C6B80"
      },
      {
        "name": "Oat & Navy",
        "hex": "#E4DDD0",
        "accentHex": "#2B3E54"
      },
      {
        "name": "Mist & Charcoal",
        "hex": "#C2D5E0",
        "accentHex": "#353A40"
      }
    ],
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
    "specs": {
      "Brand": "PrimeAtelier",
      "Garment Type": "Top",
      "Fit": "True to size · Tailored silhouette",
      "Care": "Cold gentle wash; dry in shade"
    },
    "materialsNote": "Selected everyday fabric with clean seams. Preview sizing inside AI Fitting Room.",
    "storeAvailability": "In stock online.",
    "deliveryNote": "Free delivery above ₹1,499 · 30-day size exchanges.",
    "gender": "male",
    "garmentType": "raglan",
    "tryonCategory": "upper_body",
    "garmentLength": "hip",
    "neckline": "henley",
    "sleeves": "three-quarter",
    "garmentDetails": "Heather-grey & black raglan 3/4-sleeve button-placket henley shirt"
  },
  {
    "id": "prod-elc-08",
    "sku": "PB-ELC-108",
    "name": "Apple MacBook Pro 14 Inch Space Grey",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 127399,
    "mrp": 144749,
    "rating": 4.5,
    "reviewsCount": 104,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "laptops",
      "apple",
      "electronics"
    ],
    "image": "assets/images/catalog/dj-electronics-78.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-78.webp"
    ],
    "meta": "Apple · laptops",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The MacBook Pro 14 Inch in Space Grey is a powerful and sleek laptop, featuring Apple's M1 Pro chip for exceptional performance and a stunning Retina display.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "LAP-APP-APP-078",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-elc-09",
    "sku": "PB-ELC-109",
    "name": "Asus Zenbook Pro Dual Screen Laptop",
    "brand": "Asus",
    "category": "electronics",
    "isOutfit": false,
    "price": 127399,
    "mrp": 144749,
    "rating": 4,
    "reviewsCount": 121,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "laptops",
      "electronics",
      "asus"
    ],
    "image": "assets/images/catalog/dj-electronics-79.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-79.webp"
    ],
    "meta": "Asus · laptops",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Asus Zenbook Pro Dual Screen Laptop is a high-performance device with dual screens, providing productivity and versatility for creative professionals.",
    "specs": {
      "Brand": "Asus",
      "Category": "Electronics",
      "SKU": "LAP-ASU-ASU-079",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-elc-10",
    "sku": "PB-ELC-110",
    "name": "Huawei Matebook X Pro",
    "brand": "Huawei",
    "category": "electronics",
    "isOutfit": false,
    "price": 118999,
    "mrp": 135249,
    "rating": 4.9,
    "reviewsCount": 138,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "laptops",
      "electronics",
      "huawei"
    ],
    "image": "assets/images/catalog/dj-electronics-80.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-80.webp"
    ],
    "meta": "Huawei · laptops",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Huawei Matebook X Pro is a slim and stylish laptop with a high-resolution touchscreen display, offering a premium experience for users on the go.",
    "specs": {
      "Brand": "Huawei",
      "Category": "Electronics",
      "SKU": "LAP-HUA-HUA-080",
      "Warranty / Quality": "No warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-elc-11",
    "sku": "PB-ELC-111",
    "name": "Lenovo Yoga 920",
    "brand": "Lenovo",
    "category": "electronics",
    "isOutfit": false,
    "price": 93499,
    "mrp": 106249,
    "rating": 4.5,
    "reviewsCount": 155,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "laptops",
      "electronics",
      "lenovo"
    ],
    "image": "assets/images/catalog/dj-electronics-81.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-81.webp"
    ],
    "meta": "Lenovo · laptops",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Lenovo Yoga 920 is a 2-in-1 convertible laptop with a flexible hinge, allowing you to use it as a laptop or tablet, offering versatility and portability.",
    "specs": {
      "Brand": "Lenovo",
      "Category": "Electronics",
      "SKU": "LAP-LEN-LEN-081",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-elc-12",
    "sku": "PB-ELC-112",
    "name": "New DELL XPS 13 9300 Laptop",
    "brand": "Dell",
    "category": "electronics",
    "isOutfit": false,
    "price": 127399,
    "mrp": 144749,
    "rating": 4.5,
    "reviewsCount": 172,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "laptops",
      "electronics",
      "dell"
    ],
    "image": "assets/images/catalog/dj-electronics-82.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-82.webp"
    ],
    "meta": "Dell · laptops",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The New DELL XPS 13 9300 Laptop is a compact and powerful device, featuring a virtually borderless InfinityEdge display and high-end performance for various tasks.",
    "specs": {
      "Brand": "Dell",
      "Category": "Electronics",
      "SKU": "LAP-DEL-DEL-082",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-elc-13",
    "sku": "PB-ELC-113",
    "name": "Amazon Echo Plus",
    "brand": "Amazon",
    "category": "electronics",
    "isOutfit": false,
    "price": 8499,
    "mrp": 9649,
    "rating": 4.9,
    "reviewsCount": 101,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "electronics",
      "smart speakers",
      "amazon"
    ],
    "image": "assets/images/catalog/dj-electronics-99.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-99.webp"
    ],
    "meta": "Amazon · mobile accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Amazon Echo Plus is a smart speaker with built-in Alexa voice control. It features premium sound quality and serves as a hub for controlling smart home devices.",
    "specs": {
      "Brand": "Amazon",
      "Category": "Electronics",
      "SKU": "MOB-AMA-AMA-099",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-elc-14",
    "sku": "PB-ELC-114",
    "name": "Apple Airpods",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 11049,
    "mrp": 13149,
    "rating": 4.2,
    "reviewsCount": 118,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "electronics",
      "wireless earphones",
      "apple"
    ],
    "image": "assets/images/catalog/dj-electronics-100.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-100.webp"
    ],
    "meta": "Apple · mobile accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Apple Airpods offer a seamless wireless audio experience. With easy pairing, high-quality sound, and Siri integration, they are perfect for on-the-go listening.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "MOB-APP-APP-100",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-elc-15",
    "sku": "PB-ELC-115",
    "name": "Apple AirPods Max Silver",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 46749,
    "mrp": 54349,
    "rating": 4.5,
    "reviewsCount": 135,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "electronics",
      "over-ear headphones",
      "apple"
    ],
    "image": "assets/images/catalog/dj-electronics-101.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-101.webp"
    ],
    "meta": "Apple · mobile accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Apple AirPods Max in Silver are premium over-ear headphones with high-fidelity audio, adaptive EQ, and active noise cancellation. Experience immersive sound in style.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "MOB-APP-APP-101",
      "Warranty / Quality": "No warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-elc-16",
    "sku": "PB-ELC-116",
    "name": "Apple Airpower Wireless Charger",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 6799,
    "mrp": 7749,
    "rating": 4.5,
    "reviewsCount": 152,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "electronics",
      "wireless chargers",
      "apple"
    ],
    "image": "assets/images/catalog/dj-electronics-102.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-102.webp"
    ],
    "meta": "Apple · mobile accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Apple AirPower Wireless Charger provides a convenient way to charge your compatible Apple devices wirelessly. Simply place your devices on the charging mat for effortless charging.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "MOB-APP-APP-102",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-elc-17",
    "sku": "PB-ELC-117",
    "name": "Apple HomePod Mini Cosmic Grey",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 8499,
    "mrp": 10349,
    "rating": 4.6,
    "reviewsCount": 169,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "electronics",
      "smart speakers",
      "apple"
    ],
    "image": "assets/images/catalog/dj-electronics-103.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-103.webp"
    ],
    "meta": "Apple · mobile accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Apple HomePod Mini in Cosmic Grey is a compact smart speaker that delivers impressive audio and integrates seamlessly with the Apple ecosystem for a smart home experience.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "MOB-APP-APP-103",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-elc-18",
    "sku": "PB-ELC-118",
    "name": "Apple iPhone Charger",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 1699,
    "mrp": 2099,
    "rating": 4.2,
    "reviewsCount": 186,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "electronics",
      "chargers",
      "apple"
    ],
    "image": "assets/images/catalog/dj-electronics-104.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-104.webp"
    ],
    "meta": "Apple · mobile accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Apple iPhone Charger is a high-quality charger designed for fast and efficient charging of your iPhone. Ensure your device stays powered up and ready to go.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "MOB-APP-APP-104",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-elc-19",
    "sku": "PB-ELC-119",
    "name": "Apple MagSafe Battery Pack",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 8499,
    "mrp": 10249,
    "rating": 4.5,
    "reviewsCount": 203,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "electronics",
      "power banks",
      "apple"
    ],
    "image": "assets/images/catalog/dj-electronics-105.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-105.webp"
    ],
    "meta": "Apple · mobile accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Apple MagSafe Battery Pack is a portable and convenient way to add extra battery life to your MagSafe-compatible iPhone. Attach it magnetically for a secure connection.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "MOB-APP-APP-105",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-elc-20",
    "sku": "PB-ELC-120",
    "name": "Apple Watch Series 4 Gold",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 29749,
    "mrp": 33799,
    "rating": 4.5,
    "reviewsCount": 40,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "electronics",
      "smartwatches",
      "apple"
    ],
    "image": "assets/images/catalog/dj-electronics-106.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-106.webp"
    ],
    "meta": "Apple · mobile accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Apple Watch Series 4 in Gold is a stylish and advanced smartwatch with features like heart rate monitoring, fitness tracking, and a beautiful Retina display.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "MOB-APP-APP-106",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-elc-21",
    "sku": "PB-ELC-121",
    "name": "Beats Flex Wireless Earphones",
    "brand": "Beats",
    "category": "electronics",
    "isOutfit": false,
    "price": 4249,
    "mrp": 4849,
    "rating": 4.2,
    "reviewsCount": 57,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "electronics",
      "wireless earphones",
      "beats"
    ],
    "image": "assets/images/catalog/dj-electronics-107.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-107.webp"
    ],
    "meta": "Beats · mobile accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Beats Flex Wireless Earphones offer a comfortable and versatile audio experience. With magnetic earbuds and up to 12 hours of battery life, they are ideal for everyday use.",
    "specs": {
      "Brand": "Beats",
      "Category": "Electronics",
      "SKU": "MOB-BEA-BEA-107",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-elc-22",
    "sku": "PB-ELC-122",
    "name": "iPhone 12 Silicone Case with MagSafe Plum",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 2549,
    "mrp": 2949,
    "rating": 4.5,
    "reviewsCount": 74,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "electronics",
      "phone accessories",
      "apple"
    ],
    "image": "assets/images/catalog/dj-electronics-108.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-108.webp"
    ],
    "meta": "Apple · mobile accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The iPhone 12 Silicone Case with MagSafe in Plum is a stylish and protective case designed for the iPhone 12. It features MagSafe technology for easy attachment of accessories.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "MOB-APP-IPH-108",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-elc-23",
    "sku": "PB-ELC-123",
    "name": "iPhone 13 Pro",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 89999,
    "mrp": 102249,
    "rating": 4.1,
    "reviewsCount": 149,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "smartphones",
      "apple",
      "electronics"
    ],
    "image": "assets/images/catalog/dj-electronics-123.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-123.webp"
    ],
    "meta": "Apple · smartphones",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The iPhone 13 Pro is a cutting-edge smartphone with a powerful camera system, high-performance chip, and stunning display. It offers advanced features for users who demand top-notch technology.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "SMA-APP-IPH-123",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-elc-24",
    "sku": "PB-ELC-124",
    "name": "iPhone X",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 76499,
    "mrp": 95599,
    "rating": 4.5,
    "reviewsCount": 166,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "smartphones",
      "apple",
      "electronics"
    ],
    "image": "assets/images/catalog/dj-electronics-124.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-124.webp"
    ],
    "meta": "Apple · smartphones",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The iPhone X is a flagship smartphone featuring a bezel-less OLED display, facial recognition technology (Face ID), and impressive performance. It represents a milestone in iPhone design and innovation.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "SMA-APP-IPH-124",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-elc-25",
    "sku": "PB-ELC-125",
    "name": "Oppo F19 Pro Plus",
    "brand": "Oppo",
    "category": "electronics",
    "isOutfit": false,
    "price": 33999,
    "mrp": 41949,
    "rating": 4.5,
    "reviewsCount": 200,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "smartphones",
      "oppo",
      "electronics"
    ],
    "image": "assets/images/catalog/dj-electronics-126.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-126.webp"
    ],
    "meta": "Oppo · smartphones",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Oppo F19 Pro Plus is a feature-rich smartphone with a focus on camera capabilities. It boasts advanced photography features and a powerful performance for a premium user experience.",
    "specs": {
      "Brand": "Oppo",
      "Category": "Electronics",
      "SKU": "SMA-OPP-OPP-126",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-elc-26",
    "sku": "PB-ELC-126",
    "name": "Realme X",
    "brand": "Realme",
    "category": "electronics",
    "isOutfit": false,
    "price": 25499,
    "mrp": 28999,
    "rating": 4.5,
    "reviewsCount": 71,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "smartphones",
      "realme",
      "electronics"
    ],
    "image": "assets/images/catalog/dj-electronics-129.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-129.webp"
    ],
    "meta": "Realme · smartphones",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Realme X is a mid-range smartphone known for its sleek design and impressive display. It offers a good balance of performance and camera capabilities for users seeking a quality device.",
    "specs": {
      "Brand": "Realme",
      "Category": "Electronics",
      "SKU": "SMA-REA-REA-129",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-elc-27",
    "sku": "PB-ELC-127",
    "name": "Realme XT",
    "brand": "Realme",
    "category": "electronics",
    "isOutfit": false,
    "price": 29749,
    "mrp": 33799,
    "rating": 4.6,
    "reviewsCount": 88,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "smartphones",
      "realme",
      "electronics"
    ],
    "image": "assets/images/catalog/dj-electronics-130.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-130.webp"
    ],
    "meta": "Realme · smartphones",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Realme XT is a feature-rich smartphone with a focus on camera technology. It comes equipped with advanced camera sensors, delivering high-quality photos and videos for photography enthusiasts.",
    "specs": {
      "Brand": "Realme",
      "Category": "Electronics",
      "SKU": "SMA-REA-REA-130",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-elc-28",
    "sku": "PB-ELC-128",
    "name": "Samsung Galaxy S10",
    "brand": "Samsung",
    "category": "electronics",
    "isOutfit": false,
    "price": 59499,
    "mrp": 67599,
    "rating": 4.5,
    "reviewsCount": 139,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "smartphones",
      "samsung galaxy",
      "electronics",
      "samsung"
    ],
    "image": "assets/images/catalog/dj-electronics-133.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-133.webp"
    ],
    "meta": "Samsung · smartphones",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Samsung Galaxy S10 is a flagship device featuring a dynamic AMOLED display, versatile camera system, and powerful performance. It represents innovation and excellence in smartphone technology.",
    "specs": {
      "Brand": "Samsung",
      "Category": "Electronics",
      "SKU": "SMA-SAM-SAM-133",
      "Warranty / Quality": "No warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-elc-29",
    "sku": "PB-ELC-129",
    "name": "iPad Mini 2021 Starlight",
    "brand": "Apple",
    "category": "electronics",
    "isOutfit": false,
    "price": 42499,
    "mrp": 48299,
    "rating": 4.5,
    "reviewsCount": 41,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "electronics",
      "tablets",
      "apple"
    ],
    "image": "assets/images/catalog/dj-electronics-159.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-159.webp"
    ],
    "meta": "Apple · tablets",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The iPad Mini 2021 in Starlight is a compact and powerful tablet from Apple. Featuring a stunning Retina display, powerful A-series chip, and a sleek design, it offers a premium tablet experience.",
    "specs": {
      "Brand": "Apple",
      "Category": "Electronics",
      "SKU": "TAB-APP-IPA-159",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-elc-30",
    "sku": "PB-ELC-130",
    "name": "Samsung Galaxy Tab S8 Plus Grey",
    "brand": "Samsung",
    "category": "electronics",
    "isOutfit": false,
    "price": 50999,
    "mrp": 58599,
    "rating": 4.7,
    "reviewsCount": 58,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "electronics",
      "tablets",
      "samsung"
    ],
    "image": "assets/images/catalog/dj-electronics-160.webp",
    "gallery": [
      "assets/images/catalog/dj-electronics-160.webp"
    ],
    "meta": "Samsung · tablets",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Samsung Galaxy Tab S8 Plus in Grey is a high-performance Android tablet by Samsung. With a large AMOLED display, powerful processor, and S Pen support, it's ideal for productivity and entertainment.",
    "specs": {
      "Brand": "Samsung",
      "Category": "Electronics",
      "SKU": "TAB-SAM-SAM-160",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-bty-07",
    "sku": "PB-BTY-107",
    "name": "Essence Mascara Lash Princess",
    "brand": "Essence",
    "category": "beauty",
    "isOutfit": false,
    "price": 849,
    "mrp": 949,
    "rating": 4.5,
    "reviewsCount": 55,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beauty",
      "mascara",
      "essence"
    ],
    "image": "assets/images/catalog/dj-beauty-1.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-1.webp"
    ],
    "meta": "Essence · beauty",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
    "specs": {
      "Brand": "Essence",
      "Category": "Beauty",
      "SKU": "BEA-ESS-ESS-001",
      "Warranty / Quality": "1 week warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-bty-08",
    "sku": "PB-BTY-108",
    "name": "Eyeshadow Palette with Mirror",
    "brand": "Glamour Beauty",
    "category": "beauty",
    "isOutfit": false,
    "price": 1699,
    "mrp": 2049,
    "rating": 4.5,
    "reviewsCount": 72,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beauty",
      "eyeshadow",
      "glamour beauty"
    ],
    "image": "assets/images/catalog/dj-beauty-2.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-2.webp"
    ],
    "meta": "Glamour Beauty · beauty",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.",
    "specs": {
      "Brand": "Glamour Beauty",
      "Category": "Beauty",
      "SKU": "BEA-GLA-EYE-002",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-bty-09",
    "sku": "PB-BTY-109",
    "name": "Powder Canister",
    "brand": "Velvet Touch",
    "category": "beauty",
    "isOutfit": false,
    "price": 1249,
    "mrp": 1399,
    "rating": 4.6,
    "reviewsCount": 89,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beauty",
      "face powder",
      "velvet touch"
    ],
    "image": "assets/images/catalog/dj-beauty-3.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-3.webp"
    ],
    "meta": "Velvet Touch · beauty",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "The Powder Canister is a finely milled setting powder designed to set makeup and control shine. With a lightweight and translucent formula, it provides a smooth and matte finish.",
    "specs": {
      "Brand": "Velvet Touch",
      "Category": "Beauty",
      "SKU": "BEA-VEL-POW-003",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-bty-10",
    "sku": "PB-BTY-110",
    "name": "Red Lipstick",
    "brand": "Chic Cosmetics",
    "category": "beauty",
    "isOutfit": false,
    "price": 1099,
    "mrp": 1249,
    "rating": 4.4,
    "reviewsCount": 106,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "beauty",
      "lipstick",
      "chic cosmetics"
    ],
    "image": "assets/images/catalog/dj-beauty-4.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-4.webp"
    ],
    "meta": "Chic Cosmetics · beauty",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "The Red Lipstick is a classic and bold choice for adding a pop of color to your lips. With a creamy and pigmented formula, it provides a vibrant and long-lasting finish.",
    "specs": {
      "Brand": "Chic Cosmetics",
      "Category": "Beauty",
      "SKU": "BEA-CHI-LIP-004",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-bty-11",
    "sku": "PB-BTY-111",
    "name": "Red Nail Polish",
    "brand": "Nail Couture",
    "category": "beauty",
    "isOutfit": false,
    "price": 749,
    "mrp": 849,
    "rating": 4.3,
    "reviewsCount": 123,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beauty",
      "nail polish",
      "nail couture"
    ],
    "image": "assets/images/catalog/dj-beauty-5.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-5.webp"
    ],
    "meta": "Nail Couture · beauty",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails. With a quick-drying formula, it provides a salon-quality finish at home.",
    "specs": {
      "Brand": "Nail Couture",
      "Category": "Beauty",
      "SKU": "BEA-NAI-NAI-005",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-bty-12",
    "sku": "PB-BTY-112",
    "name": "Calvin Klein CK One",
    "brand": "Calvin Klein",
    "category": "beauty",
    "isOutfit": false,
    "price": 4249,
    "mrp": 4849,
    "rating": 4.4,
    "reviewsCount": 140,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fragrances",
      "perfumes",
      "beauty",
      "calvin klein"
    ],
    "image": "assets/images/catalog/dj-beauty-6.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-6.webp"
    ],
    "meta": "Calvin Klein · fragrances",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It's a versatile fragrance suitable for everyday wear.",
    "specs": {
      "Brand": "Calvin Klein",
      "Category": "Beauty",
      "SKU": "FRA-CAL-CAL-006",
      "Warranty / Quality": "1 week warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-bty-13",
    "sku": "PB-BTY-113",
    "name": "Chanel Coco Noir Eau De",
    "brand": "Chanel",
    "category": "beauty",
    "isOutfit": false,
    "price": 11049,
    "mrp": 13299,
    "rating": 4.3,
    "reviewsCount": 157,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fragrances",
      "perfumes",
      "beauty",
      "chanel"
    ],
    "image": "assets/images/catalog/dj-beauty-7.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-7.webp"
    ],
    "meta": "Chanel · fragrances",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "Coco Noir by Chanel is an elegant and mysterious fragrance, featuring notes of grapefruit, rose, and sandalwood. Perfect for evening occasions.",
    "specs": {
      "Brand": "Chanel",
      "Category": "Beauty",
      "SKU": "FRA-CHA-CHA-007",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-bty-14",
    "sku": "PB-BTY-114",
    "name": "Dior J'adore",
    "brand": "Dior",
    "category": "beauty",
    "isOutfit": false,
    "price": 7649,
    "mrp": 8999,
    "rating": 3.8,
    "reviewsCount": 174,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fragrances",
      "perfumes",
      "beauty",
      "dior"
    ],
    "image": "assets/images/catalog/dj-beauty-8.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-8.webp"
    ],
    "meta": "Dior · fragrances",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "J'adore by Dior is a luxurious and floral fragrance, known for its blend of ylang-ylang, rose, and jasmine. It embodies femininity and sophistication.",
    "specs": {
      "Brand": "Dior",
      "Category": "Beauty",
      "SKU": "FRA-DIO-DIO-008",
      "Warranty / Quality": "1 week warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-bty-15",
    "sku": "PB-BTY-115",
    "name": "Dolce Shine Eau de",
    "brand": "Dolce & Gabbana",
    "category": "beauty",
    "isOutfit": false,
    "price": 5949,
    "mrp": 6749,
    "rating": 4,
    "reviewsCount": 191,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "fragrances",
      "perfumes",
      "beauty",
      "dolce & gabbana"
    ],
    "image": "assets/images/catalog/dj-beauty-9.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-9.webp"
    ],
    "meta": "Dolce & Gabbana · fragrances",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "Dolce Shine by Dolce & Gabbana is a vibrant and fruity fragrance, featuring notes of mango, jasmine, and blonde woods. It's a joyful and youthful scent.",
    "specs": {
      "Brand": "Dolce & Gabbana",
      "Category": "Beauty",
      "SKU": "FRA-DOL-DOL-009",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-bty-16",
    "sku": "PB-BTY-116",
    "name": "Gucci Bloom Eau de",
    "brand": "Gucci",
    "category": "beauty",
    "isOutfit": false,
    "price": 6799,
    "mrp": 7899,
    "rating": 4.5,
    "reviewsCount": 208,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fragrances",
      "perfumes",
      "beauty",
      "gucci"
    ],
    "image": "assets/images/catalog/dj-beauty-10.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-10.webp"
    ],
    "meta": "Gucci · fragrances",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "Gucci Bloom by Gucci is a floral and captivating fragrance, with notes of tuberose, jasmine, and Rangoon creeper. It's a modern and romantic scent.",
    "specs": {
      "Brand": "Gucci",
      "Category": "Beauty",
      "SKU": "FRA-GUC-GUC-010",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-bty-17",
    "sku": "PB-BTY-117",
    "name": "Attitude Super Leaves Hand Soap",
    "brand": "Attitude",
    "category": "beauty",
    "isOutfit": false,
    "price": 749,
    "mrp": 899,
    "rating": 4.5,
    "reviewsCount": 64,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "personal care",
      "hand soap",
      "beauty",
      "attitude"
    ],
    "image": "assets/images/catalog/dj-beauty-118.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-118.webp"
    ],
    "meta": "Attitude · skin care",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "Attitude Super Leaves Hand Soap is a natural and nourishing hand soap enriched with the goodness of super leaves. It cleanses and moisturizes your hands, leaving them feeling fresh and soft.",
    "specs": {
      "Brand": "Attitude",
      "Category": "Beauty",
      "SKU": "SKI-ATT-ATT-118",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-bty-18",
    "sku": "PB-BTY-118",
    "name": "Olay Ultra Moisture Shea Butter Body Wash",
    "brand": "Olay",
    "category": "beauty",
    "isOutfit": false,
    "price": 1099,
    "mrp": 1299,
    "rating": 4.5,
    "reviewsCount": 81,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "personal care",
      "body wash",
      "beauty",
      "olay"
    ],
    "image": "assets/images/catalog/dj-beauty-119.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-119.webp"
    ],
    "meta": "Olay · skin care",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "Olay Ultra Moisture Shea Butter Body Wash is a luxurious body wash that hydrates and nourishes your skin with the moisturizing power of shea butter. Enjoy a rich lather and silky-smooth skin.",
    "specs": {
      "Brand": "Olay",
      "Category": "Beauty",
      "SKU": "SKI-OLA-OLA-119",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-bty-19",
    "sku": "PB-BTY-119",
    "name": "Vaseline Men Body and Face Lotion",
    "brand": "Vaseline",
    "category": "beauty",
    "isOutfit": false,
    "price": 849,
    "mrp": 999,
    "rating": 4.5,
    "reviewsCount": 98,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "personal care",
      "body lotion",
      "beauty",
      "vaseline"
    ],
    "image": "assets/images/catalog/dj-beauty-120.webp",
    "gallery": [
      "assets/images/catalog/dj-beauty-120.webp"
    ],
    "meta": "Vaseline · skin care",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "50 ml",
      "100 ml"
    ],
    "description": "Vaseline Men Body and Face Lotion is a specially formulated lotion designed to provide long-lasting moisture to men's skin. It absorbs quickly and helps keep the skin hydrated and healthy.",
    "specs": {
      "Brand": "Vaseline",
      "Category": "Beauty",
      "SKU": "SKI-VAS-VAS-120",
      "Warranty / Quality": "Lifetime warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-bty-20",
    "sku": "PB-BTY-120",
    "name": "Botanical Minimal Body Lotion",
    "brand": "Luma Pure",
    "category": "beauty",
    "isOutfit": false,
    "price": 1199,
    "mrp": 1499,
    "rating": 4.7,
    "reviewsCount": 264,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beauty",
      "skincare",
      "cosmetics",
      "luma pure"
    ],
    "image": "assets/images/catalog/bty-u-1.jpg",
    "gallery": [
      "assets/images/catalog/bty-u-1.jpg"
    ],
    "meta": "250 ml · Fragrance-free · Niacinamide",
    "colors": [
      {
        "name": "Standard",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Fast-absorbing daily body lotion formulated with vitamins B3, C and E to restore moisture balance without greasiness.",
    "specs": {
      "Brand": "Luma Pure",
      "Formula": "Cruelty-free & dermatologically minded",
      "Packaging": "Sealed hygiene pack"
    }
  },
  {
    "id": "prod-bty-21",
    "sku": "PB-BTY-121",
    "name": "Calm Hydration Facial Care Edit",
    "brand": "Solvay Skin",
    "category": "beauty",
    "isOutfit": false,
    "price": 2499,
    "mrp": 3099,
    "rating": 4.7,
    "reviewsCount": 275,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "beauty",
      "skincare",
      "cosmetics",
      "solvay skin"
    ],
    "image": "assets/images/catalog/bty-u-3.jpg",
    "gallery": [
      "assets/images/catalog/bty-u-3.jpg"
    ],
    "meta": "Multi-step kit · Roller & balm",
    "colors": [
      {
        "name": "Standard",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Complete soothing edit combining daily moisturizer, gel mask, botanical mist and jade sculpting roller.",
    "specs": {
      "Brand": "Solvay Skin",
      "Formula": "Cruelty-free & dermatologically minded",
      "Packaging": "Sealed hygiene pack"
    }
  },
  {
    "id": "prod-bty-22",
    "sku": "PB-BTY-122",
    "name": "Bamboo Fibers Strength Shampoo",
    "brand": "Botanica Hair",
    "category": "beauty",
    "isOutfit": false,
    "price": 899,
    "mrp": 1099,
    "rating": 4.7,
    "reviewsCount": 286,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beauty",
      "skincare",
      "cosmetics",
      "botanica hair"
    ],
    "image": "assets/images/catalog/bty-u-4.jpg",
    "gallery": [
      "assets/images/catalog/bty-u-4.jpg"
    ],
    "meta": "385 ml · Sulfate-free · Volume care",
    "colors": [
      {
        "name": "Standard",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Lightweight botanical cleanser infused with bamboo extract and aloe to fortify weak, flat hair strands.",
    "specs": {
      "Brand": "Botanica Hair",
      "Formula": "Cruelty-free & dermatologically minded",
      "Packaging": "Sealed hygiene pack"
    }
  },
  {
    "id": "prod-bty-23",
    "sku": "PB-BTY-123",
    "name": "Custom Routine Cleanser & Cream Set",
    "brand": "Solvay Skin",
    "category": "beauty",
    "isOutfit": false,
    "price": 1799,
    "mrp": 2249,
    "rating": 4.7,
    "reviewsCount": 297,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beauty",
      "skincare",
      "cosmetics",
      "solvay skin"
    ],
    "image": "assets/images/catalog/bty-u-5.jpg",
    "gallery": [
      "assets/images/catalog/bty-u-5.jpg"
    ],
    "meta": "3-piece set · Sensitive skin",
    "colors": [
      {
        "name": "Standard",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Clean minimalist daily cleanser, barrier moisturizer and targeted treatment trio packaged in recyclable tubes.",
    "specs": {
      "Brand": "Solvay Skin",
      "Formula": "Cruelty-free & dermatologically minded",
      "Packaging": "Sealed hygiene pack"
    }
  },
  {
    "id": "prod-bty-24",
    "sku": "PB-BTY-124",
    "name": "Satin Sheer Lip & Nail Duo",
    "brand": "Atelier Beauty",
    "category": "beauty",
    "isOutfit": false,
    "price": 1399,
    "mrp": 1749,
    "rating": 4.7,
    "reviewsCount": 308,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "beauty",
      "skincare",
      "cosmetics",
      "atelier beauty"
    ],
    "image": "assets/images/catalog/bty-u-6.jpg",
    "gallery": [
      "assets/images/catalog/bty-u-6.jpg"
    ],
    "meta": "High-pigment · Moisturizing finish",
    "colors": [
      {
        "name": "Standard",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Long-wearing creamy lipstick paired with chip-resistant gloss nail lacquer in harmonious rose tones.",
    "specs": {
      "Brand": "Atelier Beauty",
      "Formula": "Cruelty-free & dermatologically minded",
      "Packaging": "Sealed hygiene pack"
    }
  },
  {
    "id": "prod-bty-25",
    "sku": "PB-BTY-125",
    "name": "Restorative Night Cream & Elixir",
    "brand": "Luma Pure",
    "category": "beauty",
    "isOutfit": false,
    "price": 2199,
    "mrp": 2749,
    "rating": 4.7,
    "reviewsCount": 319,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beauty",
      "skincare",
      "cosmetics",
      "luma pure"
    ],
    "image": "assets/images/catalog/bty-u-7.jpg",
    "gallery": [
      "assets/images/catalog/bty-u-7.jpg"
    ],
    "meta": "50 ml + 15 ml · Overnight repair",
    "colors": [
      {
        "name": "Standard",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Rich comforting night cream and concentrated facial oil elixir crafted to replenish dry winter skin.",
    "specs": {
      "Brand": "Luma Pure",
      "Formula": "Cruelty-free & dermatologically minded",
      "Packaging": "Sealed hygiene pack"
    }
  },
  {
    "id": "prod-bty-26",
    "sku": "PB-BTY-126",
    "name": "Studio Neutral Eyeshadow Palette",
    "brand": "Atelier Beauty",
    "category": "beauty",
    "isOutfit": false,
    "price": 1999,
    "mrp": 2499,
    "rating": 4.7,
    "reviewsCount": 330,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beauty",
      "skincare",
      "cosmetics",
      "atelier beauty"
    ],
    "image": "assets/images/catalog/bty-u-8.jpg",
    "gallery": [
      "assets/images/catalog/bty-u-8.jpg"
    ],
    "meta": "18 matte & shimmer shades",
    "colors": [
      {
        "name": "Standard",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Finely milled crease-free eyeshadow collection spanning warm sands, soft taupes and velvet cocoa hues.",
    "specs": {
      "Brand": "Atelier Beauty",
      "Formula": "Cruelty-free & dermatologically minded",
      "Packaging": "Sealed hygiene pack"
    }
  },
  {
    "id": "prod-bty-27",
    "sku": "PB-BTY-127",
    "name": "Soft Focus Mineral Bronzer Compact",
    "brand": "Atelier Beauty",
    "category": "beauty",
    "isOutfit": false,
    "price": 1499,
    "mrp": 1849,
    "rating": 4.7,
    "reviewsCount": 341,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "beauty",
      "skincare",
      "cosmetics",
      "atelier beauty"
    ],
    "image": "assets/images/catalog/bty-u-9.jpg",
    "gallery": [
      "assets/images/catalog/bty-u-9.jpg"
    ],
    "meta": "Buildably sheer · Mirror compact",
    "colors": [
      {
        "name": "Standard",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Silky micro-milled pressed bronzer and complexion essentials delivering natural sunlit dimension.",
    "specs": {
      "Brand": "Atelier Beauty",
      "Formula": "Cruelty-free & dermatologically minded",
      "Packaging": "Sealed hygiene pack"
    }
  },
  {
    "id": "prod-bty-28",
    "sku": "PB-BTY-128",
    "name": "Velvet Plum Lipstick & Blending Brush",
    "brand": "Atelier Beauty",
    "category": "beauty",
    "isOutfit": false,
    "price": 1299,
    "mrp": 1599,
    "rating": 4.7,
    "reviewsCount": 352,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beauty",
      "skincare",
      "cosmetics",
      "atelier beauty"
    ],
    "image": "assets/images/catalog/bty-u-10.jpg",
    "gallery": [
      "assets/images/catalog/bty-u-10.jpg"
    ],
    "meta": "Satin matte · Vitamin E enriched",
    "colors": [
      {
        "name": "Standard",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Cushiony full-coverage plum lipstick accompanied by a dense vegan kabuki blending brush.",
    "specs": {
      "Brand": "Atelier Beauty",
      "Formula": "Cruelty-free & dermatologically minded",
      "Packaging": "Sealed hygiene pack"
    }
  },
  {
    "id": "prod-bty-29",
    "sku": "PB-BTY-129",
    "name": "Silk Tint Lipstick Collection Edit",
    "brand": "Atelier Beauty",
    "category": "beauty",
    "isOutfit": false,
    "price": 2299,
    "mrp": 2849,
    "rating": 4.7,
    "reviewsCount": 363,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beauty",
      "skincare",
      "cosmetics",
      "atelier beauty"
    ],
    "image": "assets/images/catalog/bty-u-11.jpg",
    "gallery": [
      "assets/images/catalog/bty-u-11.jpg"
    ],
    "meta": "6 curated shades · Hydrating core",
    "colors": [
      {
        "name": "Standard",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Architectural matte-case lip wardrobe spanning soft rose, warm terracotta and classic crimson.",
    "specs": {
      "Brand": "Atelier Beauty",
      "Formula": "Cruelty-free & dermatologically minded",
      "Packaging": "Sealed hygiene pack"
    }
  },
  {
    "id": "prod-bty-30",
    "sku": "PB-BTY-130",
    "name": "Dew Finish Stretch Concealer Pot",
    "brand": "Luma Pure",
    "category": "beauty",
    "isOutfit": false,
    "price": 1499,
    "mrp": 1849,
    "rating": 4.7,
    "reviewsCount": 374,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "beauty",
      "skincare",
      "cosmetics",
      "luma pure"
    ],
    "image": "assets/images/catalog/bty-gl-1.jpg",
    "gallery": [
      "assets/images/catalog/bty-gl-1.jpg"
    ],
    "meta": "Buildable medium · Glass jar",
    "colors": [
      {
        "name": "Standard",
        "hex": "#DCE5EB"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "Adaptable mineral pigment concealer that moves effortlessly with skin for undetectable fresh radiance.",
    "specs": {
      "Brand": "Luma Pure",
      "Formula": "Cruelty-free & dermatologically minded",
      "Packaging": "Sealed hygiene pack"
    }
  },
  {
    "id": "prod-hom-05",
    "sku": "PB-HOM-105",
    "name": "Annibale Colombo Bed",
    "brand": "Annibale Colombo",
    "category": "home",
    "isOutfit": false,
    "price": 49999,
    "mrp": 56799,
    "rating": 4.8,
    "reviewsCount": 45,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "furniture",
      "beds",
      "home",
      "annibale colombo"
    ],
    "image": "assets/images/catalog/dj-home-11.webp",
    "gallery": [
      "assets/images/catalog/dj-home-11.webp"
    ],
    "meta": "Annibale Colombo · furniture",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Annibale Colombo Bed is a luxurious and elegant bed frame, crafted with high-quality materials for a comfortable and stylish bedroom.",
    "specs": {
      "Brand": "Annibale Colombo",
      "Category": "Home",
      "SKU": "FUR-ANN-ANN-011",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-hom-06",
    "sku": "PB-HOM-106",
    "name": "Annibale Colombo Sofa",
    "brand": "Annibale Colombo",
    "category": "home",
    "isOutfit": false,
    "price": 49999,
    "mrp": 58149,
    "rating": 3.9,
    "reviewsCount": 62,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "furniture",
      "sofas",
      "home",
      "annibale colombo"
    ],
    "image": "assets/images/catalog/dj-home-12.webp",
    "gallery": [
      "assets/images/catalog/dj-home-12.webp"
    ],
    "meta": "Annibale Colombo · furniture",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Annibale Colombo Sofa is a sophisticated and comfortable seating option, featuring exquisite design and premium upholstery for your living room.",
    "specs": {
      "Brand": "Annibale Colombo",
      "Category": "Home",
      "SKU": "FUR-ANN-ANN-012",
      "Warranty / Quality": "Lifetime warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-hom-07",
    "sku": "PB-HOM-107",
    "name": "Bedside Table African Cherry",
    "brand": "Furniture Co.",
    "category": "home",
    "isOutfit": false,
    "price": 25499,
    "mrp": 31499,
    "rating": 4.5,
    "reviewsCount": 79,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "furniture",
      "bedside tables",
      "home",
      "furniture co."
    ],
    "image": "assets/images/catalog/dj-home-13.webp",
    "gallery": [
      "assets/images/catalog/dj-home-13.webp"
    ],
    "meta": "Furniture Co. · furniture",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Bedside Table in African Cherry is a stylish and functional addition to your bedroom, providing convenient storage space and a touch of elegance.",
    "specs": {
      "Brand": "Furniture Co.",
      "Category": "Home",
      "SKU": "FUR-FUR-BED-013",
      "Warranty / Quality": "5 year warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-hom-08",
    "sku": "PB-HOM-108",
    "name": "Knoll Saarinen Executive Conference Chair",
    "brand": "Knoll",
    "category": "home",
    "isOutfit": false,
    "price": 42499,
    "mrp": 48299,
    "rating": 4.9,
    "reviewsCount": 96,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "furniture",
      "office chairs",
      "home",
      "knoll"
    ],
    "image": "assets/images/catalog/dj-home-14.webp",
    "gallery": [
      "assets/images/catalog/dj-home-14.webp"
    ],
    "meta": "Knoll · furniture",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Knoll Saarinen Executive Conference Chair is a modern and ergonomic chair, perfect for your office or conference room with its timeless design.",
    "specs": {
      "Brand": "Knoll",
      "Category": "Home",
      "SKU": "FUR-KNO-KNO-014",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-hom-09",
    "sku": "PB-HOM-109",
    "name": "Wooden Bathroom Sink With Mirror",
    "brand": "Bath Trends",
    "category": "home",
    "isOutfit": false,
    "price": 49999,
    "mrp": 56799,
    "rating": 4.5,
    "reviewsCount": 113,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "furniture",
      "bathroom",
      "home",
      "bath trends"
    ],
    "image": "assets/images/catalog/dj-home-15.webp",
    "gallery": [
      "assets/images/catalog/dj-home-15.webp"
    ],
    "meta": "Bath Trends · furniture",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Wooden Bathroom Sink with Mirror is a unique and stylish addition to your bathroom, featuring a wooden sink countertop and a matching mirror.",
    "specs": {
      "Brand": "Bath Trends",
      "Category": "Home",
      "SKU": "FUR-BAT-WOO-015",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-hom-10",
    "sku": "PB-HOM-110",
    "name": "Decoration Swing",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 5099,
    "mrp": 5799,
    "rating": 4.5,
    "reviewsCount": 49,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "home decor",
      "swing",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-43.webp",
    "gallery": [
      "assets/images/catalog/dj-home-43.webp"
    ],
    "meta": "FormHaus · home decoration",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Decoration Swing is a charming addition to your home decor. Crafted with intricate details, it adds a touch of elegance and whimsy to any room.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "HOM-BRD-DEC-043",
      "Warranty / Quality": "1 week warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-hom-11",
    "sku": "PB-HOM-111",
    "name": "Family Tree Photo Frame",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 2549,
    "mrp": 2999,
    "rating": 4.5,
    "reviewsCount": 66,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "home decor",
      "photo frame",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-44.webp",
    "gallery": [
      "assets/images/catalog/dj-home-44.webp"
    ],
    "meta": "FormHaus · home decoration",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Family Tree Photo Frame is a sentimental and stylish way to display your cherished family memories. With multiple photo slots, it tells the story of your loved ones.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "HOM-BRD-FAM-044",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-hom-12",
    "sku": "PB-HOM-112",
    "name": "House Showpiece Plant",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 3399,
    "mrp": 3849,
    "rating": 4.7,
    "reviewsCount": 83,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "home decor",
      "artificial plants",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-45.webp",
    "gallery": [
      "assets/images/catalog/dj-home-45.webp"
    ],
    "meta": "FormHaus · home decoration",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The House Showpiece Plant is an artificial plant that brings a touch of nature to your home without the need for maintenance. It adds greenery and style to any space.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "HOM-BRD-HOU-045",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-hom-13",
    "sku": "PB-HOM-113",
    "name": "Plant Pot",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 1249,
    "mrp": 1399,
    "rating": 4.5,
    "reviewsCount": 100,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "home decor",
      "plant accessories",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-46.webp",
    "gallery": [
      "assets/images/catalog/dj-home-46.webp"
    ],
    "meta": "FormHaus · home decoration",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Plant Pot is a stylish container for your favorite plants. With a sleek design, it complements your indoor or outdoor garden, adding a modern touch to your plant display.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "HOM-BRD-PLA-046",
      "Warranty / Quality": "Lifetime warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-hom-14",
    "sku": "PB-HOM-114",
    "name": "Table Lamp",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 4249,
    "mrp": 4849,
    "rating": 4.5,
    "reviewsCount": 117,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "home decor",
      "lighting",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-47.webp",
    "gallery": [
      "assets/images/catalog/dj-home-47.webp"
    ],
    "meta": "FormHaus · home decoration",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Table Lamp is a functional and decorative lighting solution for your living space. With a modern design, it provides both ambient and task lighting, enhancing the atmosphere.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "HOM-BRD-TAB-047",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-hom-15",
    "sku": "PB-HOM-115",
    "name": "Bamboo Spatula",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 699,
    "mrp": 799,
    "rating": 4.5,
    "reviewsCount": 134,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "kitchen tools",
      "utensils",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-48.webp",
    "gallery": [
      "assets/images/catalog/dj-home-48.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Bamboo Spatula is a versatile kitchen tool made from eco-friendly bamboo. Ideal for flipping, stirring, and serving various dishes.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-BAM-048",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-hom-16",
    "sku": "PB-HOM-116",
    "name": "Black Aluminium Cup",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 499,
    "mrp": 599,
    "rating": 4.5,
    "reviewsCount": 151,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "drinkware",
      "cups",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-49.webp",
    "gallery": [
      "assets/images/catalog/dj-home-49.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Black Aluminium Cup is a stylish and durable cup suitable for both hot and cold beverages. Its sleek black design adds a modern touch to your drinkware collection.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-BLA-049",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-hom-17",
    "sku": "PB-HOM-117",
    "name": "Black Whisk",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 849,
    "mrp": 949,
    "rating": 3.9,
    "reviewsCount": 168,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "kitchen tools",
      "utensils",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-50.webp",
    "gallery": [
      "assets/images/catalog/dj-home-50.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Black Whisk is a kitchen essential for whisking and beating ingredients. Its ergonomic handle and sleek design make it a practical and stylish tool.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-BLA-050",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-hom-18",
    "sku": "PB-HOM-118",
    "name": "Boxed Blender",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 3399,
    "mrp": 3849,
    "rating": 4.6,
    "reviewsCount": 185,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "kitchen appliances",
      "blenders",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-51.webp",
    "gallery": [
      "assets/images/catalog/dj-home-51.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Boxed Blender is a powerful and compact blender perfect for smoothies, shakes, and more. Its convenient design and multiple functions make it a versatile kitchen appliance.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-BOX-051",
      "Warranty / Quality": "5 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-hom-19",
    "sku": "PB-HOM-119",
    "name": "Carbon Steel Wok",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 2549,
    "mrp": 2899,
    "rating": 4,
    "reviewsCount": 202,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "cookware",
      "woks",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-52.webp",
    "gallery": [
      "assets/images/catalog/dj-home-52.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Carbon Steel Wok is a versatile cooking pan suitable for stir-frying, sautéing, and deep frying. Its sturdy construction ensures even heat distribution for delicious meals.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-CAR-052",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-hom-20",
    "sku": "PB-HOM-120",
    "name": "Chopping Board",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 1099,
    "mrp": 1249,
    "rating": 4.5,
    "reviewsCount": 39,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "kitchen tools",
      "cutting boards",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-53.webp",
    "gallery": [
      "assets/images/catalog/dj-home-53.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Chopping Board is an essential kitchen accessory for food preparation. Made from durable material, it provides a safe and hygienic surface for cutting and chopping.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-CHO-053",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-hom-21",
    "sku": "PB-HOM-121",
    "name": "Electric Stove",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 4249,
    "mrp": 4949,
    "rating": 4.1,
    "reviewsCount": 90,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "kitchen appliances",
      "cooktops",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-56.webp",
    "gallery": [
      "assets/images/catalog/dj-home-56.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Electric Stove provides a portable and efficient cooking solution. Ideal for small kitchens or as an additional cooking surface for various culinary needs.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-ELE-056",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-hom-22",
    "sku": "PB-HOM-122",
    "name": "Fine Mesh Strainer",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 849,
    "mrp": 949,
    "rating": 4.5,
    "reviewsCount": 107,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "kitchen tools",
      "strainers",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-57.webp",
    "gallery": [
      "assets/images/catalog/dj-home-57.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Fine Mesh Strainer is a versatile tool for straining liquids and sifting dry ingredients. Its fine mesh ensures efficient filtering for smooth cooking and baking.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-FIN-057",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-hom-23",
    "sku": "PB-HOM-123",
    "name": "Glass",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 399,
    "mrp": 449,
    "rating": 4,
    "reviewsCount": 141,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "drinkware",
      "glasses",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-59.webp",
    "gallery": [
      "assets/images/catalog/dj-home-59.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Glass is a versatile and elegant drinking vessel suitable for a variety of beverages. Its clear design allows you to enjoy the colors and textures of your drinks.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-GLA-059",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-hom-24",
    "sku": "PB-HOM-124",
    "name": "Grater Black",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 949,
    "mrp": 1099,
    "rating": 4.5,
    "reviewsCount": 158,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "kitchen tools",
      "graters",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-60.webp",
    "gallery": [
      "assets/images/catalog/dj-home-60.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Grater in Black is a handy kitchen tool for grating cheese, vegetables, and more. Its sleek design and sharp blades make food preparation efficient and easy.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-GRA-060",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-hom-25",
    "sku": "PB-HOM-125",
    "name": "Hand Blender",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 2949,
    "mrp": 3549,
    "rating": 3.9,
    "reviewsCount": 175,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "kitchen appliances",
      "blenders",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-61.webp",
    "gallery": [
      "assets/images/catalog/dj-home-61.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Hand Blender is a versatile kitchen appliance for blending, pureeing, and mixing. Its compact design and powerful motor make it a convenient tool for various recipes.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-HAN-061",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-hom-26",
    "sku": "PB-HOM-126",
    "name": "Lunch Box",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 1099,
    "mrp": 1249,
    "rating": 4.9,
    "reviewsCount": 63,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "kitchen tools",
      "storage",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-65.webp",
    "gallery": [
      "assets/images/catalog/dj-home-65.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Lunch Box is a convenient and portable container for packing and carrying your meals. With compartments for different foods, it's perfect for on-the-go dining.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-LUN-065",
      "Warranty / Quality": "5 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-hom-27",
    "sku": "PB-HOM-127",
    "name": "Microwave Oven",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 7649,
    "mrp": 8699,
    "rating": 4.8,
    "reviewsCount": 80,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "kitchen appliances",
      "microwaves",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-66.webp",
    "gallery": [
      "assets/images/catalog/dj-home-66.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Microwave Oven is a versatile kitchen appliance for quick and efficient cooking, reheating, and defrosting. Its compact size makes it suitable for various kitchen setups.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-MIC-066",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-hom-28",
    "sku": "PB-HOM-128",
    "name": "Mug Tree Stand",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 1349,
    "mrp": 1549,
    "rating": 4.5,
    "reviewsCount": 97,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "kitchen tools",
      "organization",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-67.webp",
    "gallery": [
      "assets/images/catalog/dj-home-67.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Mug Tree Stand is a stylish and space-saving solution for organizing your mugs. Keep your favorite mugs easily accessible and neatly displayed in your kitchen.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-TRE-067",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-hom-29",
    "sku": "PB-HOM-129",
    "name": "Pan",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 2099,
    "mrp": 2399,
    "rating": 4.5,
    "reviewsCount": 114,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "cookware",
      "pans",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-68.webp",
    "gallery": [
      "assets/images/catalog/dj-home-68.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Pan is a versatile and essential cookware item for frying, sautéing, and cooking various dishes. Its non-stick coating ensures easy food release and cleanup.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-PRD-068",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-hom-30",
    "sku": "PB-HOM-130",
    "name": "Plate",
    "brand": "FormHaus",
    "category": "home",
    "isOutfit": false,
    "price": 399,
    "mrp": 449,
    "rating": 4.5,
    "reviewsCount": 131,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "dinnerware",
      "plates",
      "home",
      "formhaus"
    ],
    "image": "assets/images/catalog/dj-home-69.webp",
    "gallery": [
      "assets/images/catalog/dj-home-69.webp"
    ],
    "meta": "FormHaus · kitchen accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Plate is a classic and essential dishware item for serving meals. Its durable and stylish design makes it suitable for everyday use or special occasions.",
    "specs": {
      "Brand": "FormHaus",
      "Category": "Home",
      "SKU": "KIT-BRD-PLA-069",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-grc-07",
    "sku": "PB-GRC-107",
    "name": "Apple",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 149,
    "mrp": 349,
    "rating": 4.2,
    "reviewsCount": 130,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fruits",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-16.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-16.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Fresh and crisp apples, perfect for snacking or incorporating into various recipes.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-APP-016",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-grc-08",
    "sku": "PB-GRC-108",
    "name": "Beef Steak",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 1099,
    "mrp": 1249,
    "rating": 4.5,
    "reviewsCount": 147,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "meat",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-17.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-17.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "High-quality beef steak, great for grilling or cooking to your preferred level of doneness.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-BEE-017",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-grc-09",
    "sku": "PB-GRC-109",
    "name": "Chicken Meat",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 849,
    "mrp": 999,
    "rating": 4.5,
    "reviewsCount": 181,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "meat",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-19.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-19.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Fresh and tender chicken meat, suitable for various culinary preparations.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-CHI-019",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-grc-10",
    "sku": "PB-GRC-110",
    "name": "Cooking Oil",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 399,
    "mrp": 449,
    "rating": 4.8,
    "reviewsCount": 198,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "cooking essentials",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-20.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-20.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Versatile cooking oil suitable for frying, sautéing, and various culinary applications.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-COO-020",
      "Warranty / Quality": "Lifetime warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-grc-11",
    "sku": "PB-GRC-111",
    "name": "Cucumber",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 149,
    "mrp": 349,
    "rating": 4.1,
    "reviewsCount": 215,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "vegetables",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-21.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-21.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Crisp and hydrating cucumbers, ideal for salads, snacks, or as a refreshing side.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-CUC-021",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-grc-12",
    "sku": "PB-GRC-112",
    "name": "Eggs",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 249,
    "mrp": 299,
    "rating": 4.5,
    "reviewsCount": 69,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "dairy",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-23.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-23.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Fresh eggs, a versatile ingredient for baking, cooking, or breakfast.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-EGG-023",
      "Warranty / Quality": "1 week warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-grc-13",
    "sku": "PB-GRC-113",
    "name": "Fish Steak",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 1249,
    "mrp": 1399,
    "rating": 4.5,
    "reviewsCount": 86,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "seafood",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-24.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-24.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Quality fish steak, suitable for grilling, baking, or pan-searing.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-FIS-024",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-grc-14",
    "sku": "PB-GRC-114",
    "name": "Green Bell Pepper",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 149,
    "mrp": 349,
    "rating": 4.5,
    "reviewsCount": 103,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "vegetables",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-25.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-25.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Fresh and vibrant green bell pepper, perfect for adding color and flavor to your dishes.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-GRE-025",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-grc-15",
    "sku": "PB-GRC-115",
    "name": "Green Chili Pepper",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 149,
    "mrp": 349,
    "rating": 4.5,
    "reviewsCount": 120,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "vegetables",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-26.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-26.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Spicy green chili pepper, ideal for adding heat to your favorite recipes.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-GRE-026",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-grc-16",
    "sku": "PB-GRC-116",
    "name": "Honey Jar",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 599,
    "mrp": 699,
    "rating": 4,
    "reviewsCount": 137,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "condiments",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-27.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-27.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Pure and natural honey in a convenient jar, perfect for sweetening beverages or drizzling over food.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-HON-027",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-grc-17",
    "sku": "PB-GRC-117",
    "name": "Ice Cream",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 449,
    "mrp": 499,
    "rating": 4.5,
    "reviewsCount": 154,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "desserts",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-28.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-28.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Creamy and delicious ice cream, available in various flavors for a delightful treat.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-CRE-028",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-grc-18",
    "sku": "PB-GRC-118",
    "name": "Juice",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 349,
    "mrp": 399,
    "rating": 3.9,
    "reviewsCount": 171,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beverages",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-29.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-29.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Refreshing fruit juice, packed with vitamins and great for staying hydrated.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-JUI-029",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-grc-19",
    "sku": "PB-GRC-119",
    "name": "Kiwi",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 199,
    "mrp": 249,
    "rating": 4.9,
    "reviewsCount": 188,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fruits",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-30.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-30.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Nutrient-rich kiwi, perfect for snacking or adding a tropical twist to your dishes.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-KIW-030",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-grc-20",
    "sku": "PB-GRC-120",
    "name": "Lemon",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 149,
    "mrp": 349,
    "rating": 4.5,
    "reviewsCount": 205,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "fruits",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-31.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-31.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Zesty and tangy lemons, versatile for cooking, baking, or making refreshing beverages.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-LEM-031",
      "Warranty / Quality": "No warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-grc-21",
    "sku": "PB-GRC-121",
    "name": "Milk",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 299,
    "mrp": 349,
    "rating": 4.5,
    "reviewsCount": 42,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "dairy",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-32.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-32.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Fresh and nutritious milk, a staple for various recipes and daily consumption.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-MIL-032",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-grc-22",
    "sku": "PB-GRC-122",
    "name": "Mulberry",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 399,
    "mrp": 449,
    "rating": 4.9,
    "reviewsCount": 59,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fruits",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-33.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-33.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Sweet and juicy mulberries, perfect for snacking or adding to desserts and cereals.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-MUL-033",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-grc-23",
    "sku": "PB-GRC-123",
    "name": "Nescafe Coffee",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 699,
    "mrp": 799,
    "rating": 4.8,
    "reviewsCount": 76,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beverages",
      "coffee",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-34.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-34.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Quality coffee from Nescafe, available in various blends for a rich and satisfying cup.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-NES-034",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-grc-24",
    "sku": "PB-GRC-124",
    "name": "Potatoes",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 199,
    "mrp": 249,
    "rating": 4.8,
    "reviewsCount": 93,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "vegetables",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-35.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-35.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Versatile and starchy potatoes, great for roasting, mashing, or as a side dish.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-POT-035",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-grc-25",
    "sku": "PB-GRC-125",
    "name": "Protein Powder",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 1699,
    "mrp": 1949,
    "rating": 4.2,
    "reviewsCount": 110,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "health supplements",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-36.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-36.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Nutrient-packed protein powder, ideal for supplementing your diet with essential proteins.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-PRO-036",
      "Warranty / Quality": "1 week warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-grc-26",
    "sku": "PB-GRC-126",
    "name": "Red Onions",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 149,
    "mrp": 349,
    "rating": 4.2,
    "reviewsCount": 127,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "vegetables",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-37.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-37.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Flavorful and aromatic red onions, perfect for adding depth to your savory dishes.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-ONI-037",
      "Warranty / Quality": "1 month warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-grc-27",
    "sku": "PB-GRC-127",
    "name": "Rice",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 499,
    "mrp": 549,
    "rating": 4.5,
    "reviewsCount": 144,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "grains",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-38.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-38.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "High-quality rice, a staple for various cuisines and a versatile base for many dishes.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-RIC-038",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-grc-28",
    "sku": "PB-GRC-128",
    "name": "Soft Drinks",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 149,
    "mrp": 199,
    "rating": 4.8,
    "reviewsCount": 161,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "beverages",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-39.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-39.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Assorted soft drinks in various flavors, perfect for refreshing beverages.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-SOF-039",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-grc-29",
    "sku": "PB-GRC-129",
    "name": "Strawberry",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 349,
    "mrp": 399,
    "rating": 4.5,
    "reviewsCount": 178,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fruits",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-40.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-40.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Sweet and succulent strawberries, great for snacking, desserts, or blending into smoothies.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-STR-040",
      "Warranty / Quality": "1 week warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-grc-30",
    "sku": "PB-GRC-130",
    "name": "Water",
    "brand": "Koto Pantry",
    "category": "grocery",
    "isOutfit": false,
    "price": 149,
    "mrp": 199,
    "rating": 4.9,
    "reviewsCount": 212,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "beverages",
      "grocery",
      "koto pantry"
    ],
    "image": "assets/images/catalog/dj-grocery-42.webp",
    "gallery": [
      "assets/images/catalog/dj-grocery-42.webp"
    ],
    "meta": "Koto Pantry · groceries",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "250 g",
      "500 g"
    ],
    "description": "Pure and refreshing bottled water, essential for staying hydrated throughout the day.",
    "specs": {
      "Brand": "Koto Pantry",
      "Category": "Grocery",
      "SKU": "GRO-BRD-WAT-042",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-spt-05",
    "sku": "PB-SPT-105",
    "name": "American Football",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 1699,
    "mrp": 1949,
    "rating": 4.9,
    "reviewsCount": 207,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "sports equipment",
      "american football",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-137.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-137.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The American Football is a classic ball used in American football games. It is designed for throwing and catching, making it an essential piece of equipment for the sport.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-AME-137",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-spt-06",
    "sku": "PB-SPT-106",
    "name": "Baseball Ball",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 749,
    "mrp": 849,
    "rating": 4.5,
    "reviewsCount": 44,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "baseball",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-138.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-138.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Baseball Ball is a standard baseball used in baseball games. It features a durable leather cover and is designed for pitching, hitting, and fielding in the game of baseball.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-BAS-138",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-spt-07",
    "sku": "PB-SPT-107",
    "name": "Baseball Glove",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 2099,
    "mrp": 2399,
    "rating": 4,
    "reviewsCount": 61,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "baseball",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-139.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-139.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Baseball Glove is a protective glove worn by baseball players. It is designed to catch and field the baseball, providing players with comfort and control during the game.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-BAS-139",
      "Warranty / Quality": "Lifetime warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-spt-08",
    "sku": "PB-SPT-108",
    "name": "Basketball",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 1249,
    "mrp": 1399,
    "rating": 4.7,
    "reviewsCount": 78,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "basketball",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-140.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-140.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Basketball is a standard ball used in basketball games. It is designed for dribbling, shooting, and passing in the game of basketball, suitable for both indoor and outdoor play.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-BAS-140",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-spt-09",
    "sku": "PB-SPT-109",
    "name": "Basketball Rim",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 3399,
    "mrp": 3849,
    "rating": 4.6,
    "reviewsCount": 95,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "basketball",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-141.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-141.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Basketball Rim is a sturdy hoop and net assembly mounted on a basketball backboard. It provides a target for shooting and scoring in the game of basketball.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-BAS-141",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-spt-10",
    "sku": "PB-SPT-110",
    "name": "Cricket Ball",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 1099,
    "mrp": 1249,
    "rating": 4.5,
    "reviewsCount": 112,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "sports equipment",
      "cricket",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-142.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-142.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Cricket Ball is a hard leather ball used in the sport of cricket. It is bowled and batted in the game, and its hardness and seam contribute to the dynamics of cricket play.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-CRI-142",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-spt-11",
    "sku": "PB-SPT-111",
    "name": "Cricket Bat",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 2549,
    "mrp": 2899,
    "rating": 4.5,
    "reviewsCount": 129,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "cricket",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-143.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-143.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Cricket Bat is an essential piece of cricket equipment used by batsmen to hit the cricket ball. It is made of wood and comes in various sizes and designs.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-CRI-143",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-spt-12",
    "sku": "PB-SPT-112",
    "name": "Cricket Helmet",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 3799,
    "mrp": 4299,
    "rating": 4.7,
    "reviewsCount": 146,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "cricket",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-144.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-144.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Cricket Helmet is a protective headgear worn by cricket players, especially batsmen and wicketkeepers. It provides protection against fast bowling and bouncers.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-CRI-144",
      "Warranty / Quality": "Lifetime warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-spt-13",
    "sku": "PB-SPT-113",
    "name": "Feather Shuttlecock",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 499,
    "mrp": 549,
    "rating": 4.5,
    "reviewsCount": 180,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "badminton",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-146.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-146.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Feather Shuttlecock is used in the sport of badminton. It features natural feathers and is designed for high-speed play, providing stability and accuracy during matches.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-FEA-146",
      "Warranty / Quality": "3 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "60 days return policy"
    }
  },
  {
    "id": "prod-spt-14",
    "sku": "PB-SPT-114",
    "name": "Football",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 1549,
    "mrp": 1749,
    "rating": 4.5,
    "reviewsCount": 197,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "football",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-147.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-147.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Football, also known as a soccer ball, is the standard ball used in the sport of football (soccer). It is designed for kicking and passing in the game.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-FOO-147",
      "Warranty / Quality": "Lifetime warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-spt-15",
    "sku": "PB-SPT-115",
    "name": "Golf Ball",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 849,
    "mrp": 999,
    "rating": 4.3,
    "reviewsCount": 214,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "sports equipment",
      "golf",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-148.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-148.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Golf Ball is a small ball used in the sport of golf. It features dimples on its surface, providing aerodynamic lift and distance when struck by a golf club.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-GOL-148",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-spt-16",
    "sku": "PB-SPT-116",
    "name": "Iron Golf",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 4249,
    "mrp": 4849,
    "rating": 4.4,
    "reviewsCount": 51,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "golf",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-149.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-149.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Iron Golf is a type of golf club designed for various golf shots. It features a solid metal head and is used for approach shots, chipping, and other golfing techniques.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-IRO-149",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships in 2 weeks",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-spt-17",
    "sku": "PB-SPT-117",
    "name": "Tennis Ball",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 599,
    "mrp": 699,
    "rating": 4.1,
    "reviewsCount": 85,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "tennis",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-151.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-151.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Tennis Ball is a standard ball used in the sport of tennis. It is designed for bouncing and hitting with tennis rackets during matches or practice sessions.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-TEN-151",
      "Warranty / Quality": "5 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-spt-18",
    "sku": "PB-SPT-118",
    "name": "Tennis Racket",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 4249,
    "mrp": 5299,
    "rating": 4,
    "reviewsCount": 102,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "tennis",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-152.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-152.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Tennis Racket is an essential piece of equipment used in the sport of tennis. It features a frame with strings and a grip, allowing players to hit the tennis ball.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-TEN-152",
      "Warranty / Quality": "5 year warranty",
      "Shipping": "Ships overnight",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-spt-19",
    "sku": "PB-SPT-119",
    "name": "Volleyball",
    "brand": "StrideLab",
    "category": "sports",
    "isOutfit": false,
    "price": 999,
    "mrp": 1149,
    "rating": 3.8,
    "reviewsCount": 119,
    "inStock": false,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "sports equipment",
      "volleyball",
      "sports",
      "stridelab"
    ],
    "image": "assets/images/catalog/dj-sports-153.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-153.webp"
    ],
    "meta": "StrideLab · sports accessories",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Volleyball is a standard ball used in the sport of volleyball. It is designed for passing, setting, and spiking over the net during volleyball matches.",
    "specs": {
      "Brand": "StrideLab",
      "Category": "Sports",
      "SKU": "SPO-BRD-VOL-153",
      "Warranty / Quality": "1 week warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-spt-20",
    "sku": "PB-SPT-120",
    "name": "Nike Air Jordan 1 Red And Black",
    "brand": "Nike",
    "category": "sports",
    "isOutfit": false,
    "price": 12749,
    "mrp": 14499,
    "rating": 4.8,
    "reviewsCount": 94,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "footwear",
      "athletic shoes",
      "sports",
      "nike"
    ],
    "image": "assets/images/catalog/dj-sports-88.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-88.webp"
    ],
    "meta": "Nike · mens shoes",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Nike Air Jordan 1 in Red and Black is an iconic basketball sneaker known for its stylish design and high-performance features, making it a favorite among sneaker enthusiasts and athletes.",
    "specs": {
      "Brand": "Nike",
      "Category": "Sports",
      "SKU": "MEN-NIK-NIK-088",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "No return policy"
    }
  },
  {
    "id": "prod-spt-21",
    "sku": "PB-SPT-121",
    "name": "Puma Future Rider Trainers",
    "brand": "Puma",
    "category": "sports",
    "isOutfit": false,
    "price": 7649,
    "mrp": 8699,
    "rating": 4.9,
    "reviewsCount": 128,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "footwear",
      "casual shoes",
      "sports",
      "puma"
    ],
    "image": "assets/images/catalog/dj-sports-90.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-90.webp"
    ],
    "meta": "Puma · mens shoes",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Puma Future Rider Trainers offer a blend of retro style and modern comfort. Perfect for casual wear, these trainers provide a fashionable and comfortable option for everyday use.",
    "specs": {
      "Brand": "Puma",
      "Category": "Sports",
      "SKU": "MEN-PUM-PUM-090",
      "Warranty / Quality": "5 year warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-spt-22",
    "sku": "PB-SPT-122",
    "name": "Sports Sneakers Off White & Red",
    "brand": "Off White",
    "category": "sports",
    "isOutfit": false,
    "price": 10199,
    "mrp": 11599,
    "rating": 4.8,
    "reviewsCount": 145,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "footwear",
      "athletic shoes",
      "sports",
      "off white"
    ],
    "image": "assets/images/catalog/dj-sports-91.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-91.webp"
    ],
    "meta": "Off White · mens shoes",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Sports Sneakers in Off White and Red combine style and functionality, making them a fashionable choice for sports enthusiasts. The red and off-white color combination adds a bold and energetic touch.",
    "specs": {
      "Brand": "Off White",
      "Category": "Sports",
      "SKU": "MEN-OFF-SPO-091",
      "Warranty / Quality": "1 week warranty",
      "Shipping": "Ships in 3-5 business days",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-spt-23",
    "sku": "PB-SPT-123",
    "name": "Brown Leather Belt Watch",
    "brand": "Fashion Timepieces",
    "category": "sports",
    "isOutfit": false,
    "price": 7649,
    "mrp": 8699,
    "rating": 4.2,
    "reviewsCount": 179,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "watches",
      "leather watches",
      "sports",
      "fashion timepieces"
    ],
    "image": "assets/images/catalog/dj-sports-93.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-93.webp"
    ],
    "meta": "Fashion Timepieces · mens watches",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Brown Leather Belt Watch is a stylish timepiece with a classic design. Featuring a genuine leather strap and a sleek dial, it adds a touch of sophistication to your look.",
    "specs": {
      "Brand": "Fashion Timepieces",
      "Category": "Sports",
      "SKU": "MEN-FAS-BRO-093",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "30 days return policy"
    }
  },
  {
    "id": "prod-spt-24",
    "sku": "PB-SPT-124",
    "name": "Longines Master Collection",
    "brand": "Longines",
    "category": "sports",
    "isOutfit": false,
    "price": 49999,
    "mrp": 60249,
    "rating": 3.9,
    "reviewsCount": 196,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "watches",
      "luxury watches",
      "sports",
      "longines"
    ],
    "image": "assets/images/catalog/dj-sports-94.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-94.webp"
    ],
    "meta": "Longines · mens watches",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Longines Master Collection is an elegant and refined watch known for its precision and craftsmanship. With a timeless design, it's a symbol of luxury and sophistication.",
    "specs": {
      "Brand": "Longines",
      "Category": "Sports",
      "SKU": "MEN-LON-LON-094",
      "Warranty / Quality": "1 week warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-spt-25",
    "sku": "PB-SPT-125",
    "name": "Rolex Cellini Date Black Dial",
    "brand": "Rolex",
    "category": "sports",
    "isOutfit": false,
    "price": 49999,
    "mrp": 56799,
    "rating": 4.9,
    "reviewsCount": 213,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "watches",
      "luxury watches",
      "sports",
      "rolex"
    ],
    "image": "assets/images/catalog/dj-sports-95.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-95.webp"
    ],
    "meta": "Rolex · mens watches",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Rolex Cellini Date with Black Dial is a classic and prestigious watch. With a black dial and date complication, it exudes sophistication and is a symbol of Rolex's heritage.",
    "specs": {
      "Brand": "Rolex",
      "Category": "Sports",
      "SKU": "MEN-ROL-ROL-095",
      "Warranty / Quality": "3 months warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-spt-26",
    "sku": "PB-SPT-126",
    "name": "Rolex Datejust",
    "brand": "Rolex",
    "category": "sports",
    "isOutfit": false,
    "price": 49999,
    "mrp": 56799,
    "rating": 4.5,
    "reviewsCount": 67,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "watches",
      "luxury watches",
      "sports",
      "rolex"
    ],
    "image": "assets/images/catalog/dj-sports-97.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-97.webp"
    ],
    "meta": "Rolex · mens watches",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Rolex Datejust is an iconic and versatile timepiece with a date window. Known for its timeless design and reliability, it's a symbol of Rolex's watchmaking excellence.",
    "specs": {
      "Brand": "Rolex",
      "Category": "Sports",
      "SKU": "MEN-ROL-ROL-097",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-spt-27",
    "sku": "PB-SPT-127",
    "name": "Black Sun Glasses",
    "brand": "Fashion Shades",
    "category": "sports",
    "isOutfit": false,
    "price": 2549,
    "mrp": 2899,
    "rating": 4.4,
    "reviewsCount": 136,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "eyewear",
      "sunglasses",
      "sports",
      "fashion shades"
    ],
    "image": "assets/images/catalog/dj-sports-154.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-154.webp"
    ],
    "meta": "Fashion Shades · sunglasses",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Black Sun Glasses are a classic and stylish choice, featuring a sleek black frame and tinted lenses. They provide both UV protection and a fashionable look.",
    "specs": {
      "Brand": "Fashion Shades",
      "Category": "Sports",
      "SKU": "SUN-FAS-BLA-154",
      "Warranty / Quality": "No warranty",
      "Shipping": "Ships in 1-2 business days",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-spt-28",
    "sku": "PB-SPT-128",
    "name": "Classic Sun Glasses",
    "brand": "Fashion Shades",
    "category": "sports",
    "isOutfit": false,
    "price": 2099,
    "mrp": 2399,
    "rating": 3.9,
    "reviewsCount": 153,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "eyewear",
      "sunglasses",
      "sports",
      "fashion shades"
    ],
    "image": "assets/images/catalog/dj-sports-155.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-155.webp"
    ],
    "meta": "Fashion Shades · sunglasses",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Classic Sun Glasses offer a timeless design with a neutral frame and UV-protected lenses. These sunglasses are versatile and suitable for various occasions.",
    "specs": {
      "Brand": "Fashion Shades",
      "Category": "Sports",
      "SKU": "SUN-FAS-CLA-155",
      "Warranty / Quality": "6 months warranty",
      "Shipping": "Ships in 1 month",
      "Return Policy": "90 days return policy"
    }
  },
  {
    "id": "prod-spt-29",
    "sku": "PB-SPT-129",
    "name": "Blue Women's Handbag",
    "brand": "Fashionista",
    "category": "sports",
    "isOutfit": false,
    "price": 4249,
    "mrp": 5199,
    "rating": 4.5,
    "reviewsCount": 82,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": false,
    "tags": [
      "fashion accessories",
      "handbags",
      "sports",
      "fashionista"
    ],
    "image": "assets/images/catalog/dj-sports-172.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-172.webp"
    ],
    "meta": "Fashionista · womens bags",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The Blue Women's Handbag is a stylish and spacious accessory for everyday use. With a vibrant blue color and multiple compartments, it combines fashion and functionality.",
    "specs": {
      "Brand": "Fashionista",
      "Category": "Sports",
      "SKU": "WOM-FAS-BLU-172",
      "Warranty / Quality": "1 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "7 days return policy"
    }
  },
  {
    "id": "prod-spt-30",
    "sku": "PB-SPT-130",
    "name": "White Faux Leather Backpack",
    "brand": "Urban Chic",
    "category": "sports",
    "isOutfit": false,
    "price": 3399,
    "mrp": 3999,
    "rating": 4.5,
    "reviewsCount": 133,
    "inStock": true,
    "featured": false,
    "bestseller": false,
    "isNew": true,
    "tags": [
      "fashion accessories",
      "backpacks",
      "sports",
      "urban chic"
    ],
    "image": "assets/images/catalog/dj-sports-175.webp",
    "gallery": [
      "assets/images/catalog/dj-sports-175.webp"
    ],
    "meta": "Urban Chic · womens bags",
    "colors": [
      {
        "name": "Signature Finish",
        "hex": "#AFC9D8"
      }
    ],
    "sizes": [
      "Standard"
    ],
    "description": "The White Faux Leather Backpack is a trendy and practical backpack for the modern woman. With a sleek white design and ample storage space, it's perfect for both casual and on-the-go styles.",
    "specs": {
      "Brand": "Urban Chic",
      "Category": "Sports",
      "SKU": "WOM-URB-WHI-175",
      "Warranty / Quality": "2 year warranty",
      "Shipping": "Ships in 1 week",
      "Return Policy": "90 days return policy"
    }
  }
];

  const COUPONS = [
  {
    "code": "PRIME10",
    "type": "percent",
    "value": 10,
    "maxDiscount": 1500,
    "minOrder": 1000,
    "desc": "10% off orders above ₹1,000 (up to ₹1,500)."
  },
  {
    "code": "WELCOME200",
    "type": "flat",
    "value": 200,
    "minOrder": 999,
    "desc": "Flat ₹200 off your first PrimeBazaar order."
  },
  {
    "code": "STYLE15",
    "type": "percent",
    "value": 15,
    "maxDiscount": 2000,
    "minOrder": 2500,
    "desc": "15% off seasonal outfits & essentials above ₹2,500."
  },
  {
    "code": "FREESHIP",
    "type": "flat",
    "value": 99,
    "minOrder": 499,
    "desc": "Waives standard ₹99 shipping on orders above ₹499."
  }
];

  const BLOGS = [
  {
    "id": "blog-1",
    "title": "Building a Calm 9-Piece Capsule Wardrobe for Every Season",
    "category": "Fashion Guide",
    "date": "2026-12-22",
    "readTime": "5 min read",
    "author": "Meera Nair",
    "image": "assets/images/extra-fashion-hero.jpg",
    "excerpt": "How neutral silhouettes, breathable weights and soft powder-blue accents replace closet clutter with effortless outfits.",
    "content": [
      "A modern capsule wardrobe is less about restriction and more about visual harmony. When every knit, trouser and layer shares a restrained palette — crisp white, near-black, warm oatmeal and soft slate blue — mornings get faster without sacrificing style.",
      "Start with three foundational silhouettes: a structured outer layer (like a single-breasted blazer or cropped moto jacket), a heavyweight 240 GSM organic tee that holds its neckline, and relaxed tailored trousers that move from desk to dinner.",
      "Fabric weight matters more than trend cycles. Look for natural blends like organic cotton-merino for breathability and enzyme washes that prevent twisting after repeated laundering.",
      "Before committing to a new piece online, preview your measurements and pairing ideas inside the PrimeBazaar AI Fitting Room prototype — available strictly on eligible fashion and outfit items."
    ]
  },
  {
    "id": "blog-2",
    "title": "Active Noise Cancellation Explained: Over-Ear vs. True Wireless",
    "category": "Buying Guide",
    "date": "2026-12-18",
    "readTime": "6 min read",
    "author": "Arjun Menon",
    "image": "assets/images/prod-elec-headphones.jpg",
    "excerpt": "Deciding between 48-hour over-ear immersion and pocketable earbuds? Here is how drivers, seals and battery compare.",
    "content": [
      "Acoustic isolation starts with physical seal before a single digital filter switches on. Over-ear headphones naturally cover the pinna with memory-foam cushions, cancelling steady low-frequency hums on flights and trains more comfortably over long sessions.",
      "True wireless earbuds win for portability, workouts and rapid calls. With IPX5 splash protection and compact Qi charging cases, they fit into any pocket while still offering crisp voice-beamforming microphones.",
      "If your day mixes deep desktop work with commuting, look for Bluetooth 5.4 multipoint pairing so audio transitions cleanly from laptop video calls to mobile playlists without digging through settings."
    ]
  },
  {
    "id": "blog-3",
    "title": "The Minimalist 3-Step Barrier Skincare Routine",
    "category": "Beauty & Care",
    "date": "2026-12-12",
    "readTime": "4 min read",
    "author": "Dr. Kavya Rao",
    "image": "assets/images/prod-beauty-cleanser-chk.jpg",
    "excerpt": "Why gentle pH-balanced cleansing, multi-weight hydration and ceramides often outperform crowded 10-step shelves.",
    "content": [
      "Over-exfoliating and layering harsh fragrances weakens the lipid barrier, causing redness even on oily skin types. A simplified three-step morning and evening cadence allows actives to work calmly and consistently.",
      "Step 1: Cleanse with amino-acid surfactants at pH 5.5 so your skin never feels tight. Step 2: Press hyaluronic serum onto damp skin to lock hydration beneath the surface. Step 3: Seal with ceramides and daily broad-spectrum UV protection.",
      "Consistency beats intensity. Give gentle formulations four to six weeks to settle before evaluating changes in texture and tone."
    ]
  },
  {
    "id": "blog-4",
    "title": "Designing Quiet Living Corners with Lighting & Stoneware",
    "category": "Home & Living",
    "date": "2026-12-04",
    "readTime": "5 min read",
    "author": "Rohan Kulkarni",
    "image": "assets/images/prod-home-chair2.jpg",
    "excerpt": "Warm 2700K task lamps, tactile ivory upholstery and pale-blue glazes can turn a small nook into your favourite daily pause.",
    "content": [
      "A calming interior rarely depends on large square footage. Start with one anchor chair positioned near natural window light, then layer warm indirect lighting around 2700K to keep evenings restful.",
      "Contrasting matte finishes — powder-coated steel, unglazed stoneware rims and woven linen — stop neutral rooms from feeling sterile. Introduce one restrained hue like muted powder blue across tableware or textiles to tie the room together."
    ]
  },
  {
    "id": "blog-5",
    "title": "Small-Batch Coffee vs. Ceremonial Matcha: Morning Ritual Guide",
    "category": "Pantry Tips",
    "date": "2026-11-26",
    "readTime": "4 min read",
    "author": "Divya Subramanian",
    "image": "assets/images/prod-groc-matcha.jpg",
    "excerpt": "Compare caffeine curves, brewing temperatures and simple gear to upgrade your morning cup at home.",
    "content": [
      "Freshly ground highland Arabica delivers bright aromatics and a brisk lift, best brewed between 92°C and 96°C for pour-over or immersion.",
      "Ceremonial Uji matcha offers steady focus thanks to naturally occurring L-theanine alongside caffeine. Whisk with 75°C–80°C water — never boiling — to preserve its sweet emerald clarity without bitterness."
    ]
  },
  {
    "id": "blog-6",
    "title": "Comparison: Insulated Steel Flasks vs. Everyday Plastic Bottles",
    "category": "Comparison",
    "date": "2026-11-19",
    "readTime": "3 min read",
    "author": "Siddharth Iyer",
    "image": "assets/images/prod-sport-bottle.jpg",
    "excerpt": "Thermal retention, hygiene, sustainability and long-term cost breakdown for daily gym and commute carry.",
    "content": [
      "Double-wall 18/8 stainless steel bottles resist flavour transfer, stay completely free of condensation inside laptop bags and keep water chilled up to 24 hours.",
      "Although the initial purchase is slightly higher than disposable bottles, switching cuts waste dramatically and maintains hygienic, odour-free hydration for years."
    ]
  }
];

  const REVIEWS = [
  {
    "id": "r-1",
    "productId": "prod-fashion-01",
    "author": "Priya Sundaram",
    "city": "Chennai",
    "rating": 5,
    "verified": true,
    "date": "2026-12-20",
    "title": "The powder-blue trousers drape beautifully",
    "text": "I tried the size recommender in the AI Fitting Room prototype before ordering M — the fit is spot on and the knit feels luxuriously soft against the skin."
  },
  {
    "id": "r-2",
    "productId": "prod-elec-01",
    "author": "Vikram Deshmukh",
    "city": "Bengaluru",
    "rating": 5,
    "verified": true,
    "date": "2026-12-18",
    "title": "Whisper-quiet ANC on flights",
    "text": "Battery easily lasted my entire round-trip week without charging. The slate-blue anodized finish feels far above its price bracket."
  },
  {
    "id": "r-3",
    "productId": "prod-beauty-01",
    "author": "Nisha Patel",
    "city": "Mumbai",
    "rating": 5,
    "verified": true,
    "date": "2026-12-15",
    "title": "Zero irritation on sensitive skin",
    "text": "Finally a fragrance-free trio that actually hydrates without greasiness. Clean packaging and super fast delivery."
  },
  {
    "id": "r-4",
    "productId": "prod-home-04",
    "author": "Karthik Raj",
    "city": "Coimbatore",
    "rating": 5,
    "verified": true,
    "date": "2026-12-11",
    "title": "Calm soft-blue dinnerware",
    "text": "The matte glaze plates arrived double-boxed with zero chips. Every dish looks restaurant-styled on them."
  },
  {
    "id": "r-5",
    "productId": "prod-groc-01",
    "author": "Aisha Rahman",
    "city": "Hyderabad",
    "rating": 5,
    "verified": true,
    "date": "2026-12-09",
    "title": "Noticeably fresh roast date",
    "text": "Rich cocoa aroma the moment I opened the valve pouch. Smooth enough to drink black every morning."
  },
  {
    "id": "r-6",
    "productId": "prod-sport-01",
    "author": "Aditya Verma",
    "city": "Pune",
    "rating": 5,
    "verified": true,
    "date": "2026-12-05",
    "title": "Ice stayed solid overnight",
    "text": "Zero sweating inside my commuter backpack and the matte coat still looks brand new after two weeks at the gym."
  }
];

  const FAQS = [
  {
    "group": "Orders & Payments",
    "q": "Which payment methods are supported on PrimeBazaar?",
    "a": "Our checkout UI presents UPI, Debit/Credit Cards, Net Banking and Cash on Delivery options. In this frontend demo build, order placement is simulated and no real payment card data is stored or charged."
  },
  {
    "group": "Orders & Payments",
    "q": "Can I apply a coupon code after adding items to my cart?",
    "a": "Yes! On the Shopping Cart and Checkout pages you can enter coupon codes like PRIME10, WELCOME200, STYLE15 or FREESHIP. Discounts calculate immediately once minimum order conditions are met."
  },
  {
    "group": "Shipping & Delivery",
    "q": "How long does shipping take and when is it free?",
    "a": "Orders above ₹1,499 qualify for free standard shipping (3–5 business days). Express next-day delivery is available during checkout on supported metro PIN codes."
  },
  {
    "group": "Returns & Refunds",
    "q": "What is your return and size-exchange policy?",
    "a": "Eligible fashion items include free 30-day size exchanges and returns. Electronics, beauty (unopened/sealed) and home decor support 14-day return requests from the Customer Account dashboard."
  },
  {
    "group": "Product & AI Fitting Room",
    "q": "Which products have the AI Fitting Room feature?",
    "a": "Per PrimeBazaar specifications, the AI Fitting Room is exclusively enabled for eligible Fashion & Clothing outfit products. Electronics, Beauty, Home, Grocery and non-outfit Sports items display only the standard product-detail layout."
  },
  {
    "group": "Product & AI Fitting Room",
    "q": "Does the AI Fitting Room send my photo to an external server?",
    "a": "No. This interactive UI prototype runs strictly inside your browser. Optional local photo previews stay on your device only after explicit consent and are never uploaded — ready to connect cleanly to an approved try-on API in production."
  },
  {
    "group": "Product & Warranty",
    "q": "Are electronics covered under manufacturer warranty?",
    "a": "Yes, all electronics & gadgets come with a standard 1-year official warranty against manufacturing defects. Download your invoice from Order Confirmation or My Account for warranty claims."
  }
];

  global.PB = global.PB || {};
  global.PB.DATA = {
    categories: CATEGORIES,
    products: PRODUCTS,
    coupons: COUPONS,
    blogs: BLOGS,
    reviews: REVIEWS,
    faqs: FAQS
  };
})(window);
