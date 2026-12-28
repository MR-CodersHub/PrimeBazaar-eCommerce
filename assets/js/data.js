/* ==========================================================================
   PrimeBazaar Shared Catalog & Content Data (Single Source of Truth)
   - 6 required categories, 36 verified products with local studio photography
   - STRICT RULE: isOutfit === true ONLY on Fashion & Clothing outfit products.
     All Electronics, Beauty, Home, Grocery & Sports items have isOutfit: false.
   ========================================================================== */
(function (global) {
  'use strict';

  const CATEGORIES = [
    {
      id: 'fashion',
      slug: 'fashion',
      name: 'Fashion & Clothing',
      shortName: 'Fashion',
      page: 'category-fashion.html',
      image: 'assets/images/model-fitting-alt.jpg',
      banner: 'assets/images/extra-fashion-hero.jpg',
      subtitle: 'Architectural silhouettes, breathable organic knits and tailored essentials — eligible outfits include our interactive AI Fitting Room preview.',
      highlights: ['AI Fitting Room Ready', 'Organic & Tailored Fabrics', 'Free 30-Day Size Exchange']
    },
    {
      id: 'electronics',
      slug: 'electronics',
      name: 'Electronics & Gadgets',
      shortName: 'Electronics',
      page: 'category-electronics.html',
      image: 'assets/images/prod-elec-headphones.jpg',
      banner: 'assets/images/prod-elec-headphones.jpg',
      subtitle: 'Calm industrial design meets everyday performance — wireless audio, smart wearables, tablets and clean desk tech.',
      highlights: ['1-Year Official Warranty', 'Verified Spec Sheets', 'Insured Express Shipping']
    },
    {
      id: 'beauty',
      slug: 'beauty',
      name: 'Beauty & Personal Care',
      shortName: 'Beauty',
      page: 'category-beauty.html',
      image: 'assets/images/prod-beauty-cleanser-chk.jpg',
      banner: 'assets/images/prod-beauty-cleanser-chk.jpg',
      subtitle: 'Dermatologist-minded barrier care, gentle botanical cleansers, lightweight serums and clean modern fragrances.',
      highlights: ['Cruelty-Free Formulas', 'Clear Ingredient Lists', 'Sealed Hygiene Packaging']
    },
    {
      id: 'home',
      slug: 'home',
      name: 'Home & Furniture',
      shortName: 'Home',
      page: 'category-home.html',
      image: 'assets/images/prod-home-chair2.jpg',
      banner: 'assets/images/prod-home-chair2.jpg',
      subtitle: 'Quiet Scandinavian forms for calmer spaces — sculptural seating, architectural lighting and soft-blue stoneware.',
      highlights: ['Curated Craftsmanship', 'White-Glove Packaging', '14-Day Home Trial']
    },
    {
      id: 'grocery',
      slug: 'grocery',
      name: 'Grocery & Daily Essentials',
      shortName: 'Grocery',
      page: 'category-grocery.html',
      image: 'assets/images/prod-groc-matcha.jpg',
      banner: 'assets/images/prod-groc-matcha.jpg',
      subtitle: 'Small-batch coffee roasts, ceremonial Uji matcha, cold-pressed olive oils, raw honey and calm herbal infusions.',
      highlights: ['Fresh-Batch Dates', 'Ethically Sourced', 'Recyclable Pantry Packs']
    },
    {
      id: 'sports',
      slug: 'sports',
      name: 'Sports, Lifestyle & Accessories',
      shortName: 'Sports',
      page: 'category-sports.html',
      image: 'assets/images/prod-sport-sneakers.jpg',
      banner: 'assets/images/prod-sport-sneakers.jpg',
      subtitle: 'Built for daily movement — insulated steel hydration, studio yoga gear, waterproof commuter packs and minimalist footwear.',
      highlights: ['Durable Daily Gear', 'Moisture & Weather Ready', 'Easy Returns']
    }
  ];

  const PRODUCTS = [
    /* ==================== FASHION & CLOTHING (9 OUTFITS — isOutfit: true) ==================== */
    {
      id: 'prod-fashion-01',
      sku: 'PB-FSH-101',
      name: 'Atelier Ribbed Knit & Trouser Set',
      brand: 'PrimeAtelier',
      category: 'fashion',
      isOutfit: true,
      price: 4999,
      mrp: 6499,
      rating: 4.9,
      reviewsCount: 142,
      inStock: true,
      featured: true,
      bestseller: true,
      isNew: true,
      tags: ['knit', 'trousers', 'pastel blue', 'set', 'minimal', 'winter', 'outfit'],
      image: 'assets/images/model-fitting-alt.jpg',
      gallery: [
        'assets/images/model-fitting-alt.jpg',
        'assets/images/extra-knit.jpg',
        'assets/images/extra-fashion-hero.jpg',
        'assets/images/extra-pants.jpg'
      ],
      fittingImage: 'assets/images/model-fitting-alt.jpg',
      fabricImage: 'assets/images/extra-knit.jpg',
      garmentSlot: 'Full Outfit',
      hotspots: [
        { x: 50, y: 31, label: 'Ribbed Knit Sweater', targetId: 'prod-fashion-06' },
        { x: 50, y: 63, label: 'Powder-Blue Trousers', targetId: 'prod-fashion-08' }
      ],
      meta: 'Merino blend · Relaxed tailored fit',
      colors: [
        { name: 'Oatmeal & Powder Blue', hex: '#AFC9D8', filter: 'none' },
        { name: 'Slate Mist', hex: '#58798C', filter: 'saturate(0.8) hue-rotate(8deg) brightness(0.95)' },
        { name: 'Stone Grey', hex: '#B9BDC2', filter: 'saturate(0.25)' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'Our signature two-piece uniform pairs an ultra-soft ribbed crewneck knit with crisp high-rise wide-leg trousers in soft powder blue. Designed for effortless weekday-to-weekend polish.',
      specs: {
        'Fabric': '65% Organic Cotton, 25% Merino Wool, 10% Recycled Poly',
        'Fit': 'Relaxed top, straight wide-leg trouser',
        'Neckline': 'Structured ribbed crew',
        'Care': 'Cold gentle machine wash; dry flat',
        'Origin': 'Responsibly milled & finished'
      },
      materialsNote: 'OEKO-TEX certified breathable knit with zero-itch interior seams and soft-blue enzyme wash.',
      storeAvailability: 'In stock online · Ready for click-and-collect in Chennai, Bengaluru & Mumbai.',
      deliveryNote: 'Free express shipping above ₹1,499 · Easy 30-day size exchange or return.'
    },
    {
      id: 'prod-fashion-02',
      sku: 'PB-FSH-102',
      name: 'Cloud Heavyweight Pullover Hoodie',
      brand: 'PrimeAtelier',
      category: 'fashion',
      isOutfit: true,
      price: 2799,
      mrp: 3599,
      rating: 4.8,
      reviewsCount: 98,
      inStock: true,
      featured: true,
      bestseller: true,
      isNew: false,
      tags: ['hoodie', 'sweatshirt', 'white', 'fleece', 'streetwear', 'outfit'],
      image: 'assets/images/prod-fashion-hoodie.jpg',
      gallery: [
        'assets/images/prod-fashion-hoodie.jpg',
        'assets/images/prod-fashion-tshirt.jpg',
        'assets/images/extra-fashion-hero.jpg',
        'assets/images/model-fitting-alt.jpg'
      ],
      fittingImage: 'assets/images/prod-fashion-hoodie.jpg',
      fabricImage: 'assets/images/prod-fashion-hoodie.jpg',
      garmentSlot: 'Outerwear / Top',
      meta: '420 GSM organic fleece · Boxy fit',
      colors: [
        { name: 'Frost White', hex: '#F1F3F5', filter: 'none' },
        { name: 'Mist Blue', hex: '#AFC9D8', filter: 'sepia(0.25) hue-rotate(175deg) saturate(1.2) brightness(0.96)' },
        { name: 'Charcoal', hex: '#2B2F34', filter: 'brightness(0.45) contrast(1.1)' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'Cut from 420 GSM brushed organic loopback cotton, the Cloud Pullover holds a clean architectural drape wash after wash without pilling or shrinking.',
      specs: {
        'Fabric': '100% Organic Combed Cotton (420 GSM)',
        'Fit': 'Dropped-shoulder boxy silhouette',
        'Finish': 'Pre-shrunk, double-lined hood',
        'Care': 'Machine wash cold inside out',
        'Model Info': 'Height 174 cm wearing size M'
      },
      materialsNote: 'GOTS-certified heavyweight cotton fleece brushed for soft cloud-like warmth.',
      storeAvailability: 'Available across all flagship pickup counters.',
      deliveryNote: 'Dispatched within 24 hours · 30-day returns.'
    },
    {
      id: 'prod-fashion-03',
      sku: 'PB-FSH-103',
      name: 'Nordic Chambray Shirt Dress',
      brand: 'NordLine',
      category: 'fashion',
      isOutfit: true,
      price: 3499,
      mrp: 4499,
      rating: 4.7,
      reviewsCount: 64,
      inStock: true,
      featured: true,
      bestseller: false,
      isNew: true,
      tags: ['dress', 'blue', 'chambray', 'denim', 'summer', 'outfit'],
      image: 'assets/images/extra-blazer2.jpg',
      gallery: [
        'assets/images/extra-blazer2.jpg',
        'assets/images/extra-fashion-hero.jpg',
        'assets/images/model-fitting-alt.jpg',
        'assets/images/extra-knit.jpg'
      ],
      fittingImage: 'assets/images/extra-blazer2.jpg',
      fabricImage: 'assets/images/extra-blazer2.jpg',
      garmentSlot: 'Dress',
      meta: 'Breathable soft denim · Button front',
      colors: [
        { name: 'Soft Sky Wash', hex: '#94B3C7', filter: 'none' },
        { name: 'Deep Indigo', hex: '#466176', filter: 'brightness(0.8) saturate(1.25)' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      description: 'Lightly structured mid-length shirt dress in airy washed chambray. Tailored waist seaming and brushed-silver snap buttons create an effortless daytime silhouette.',
      specs: {
        'Fabric': '100% Tencel-Cotton Chambray',
        'Length': 'Below-knee A-line cut',
        'Closure': 'Full front metallic snap placket',
        'Pockets': 'Two hidden side-seam pockets',
        'Care': 'Gentle wash cold, steam lightly'
      },
      materialsNote: 'Low-water dye process with smooth breathable drape ideal for warm climates.',
      storeAvailability: 'Low stock at Mumbai · Full stock online.',
      deliveryNote: 'Free delivery above ₹1,499 · Hassle-free exchanges.'
    },
    {
      id: 'prod-fashion-04',
      sku: 'PB-FSH-104',
      name: 'Structured Noir Moto Jacket',
      brand: 'Monarch Form',
      category: 'fashion',
      isOutfit: true,
      price: 5999,
      mrp: 7999,
      rating: 4.9,
      reviewsCount: 83,
      inStock: true,
      featured: false,
      bestseller: true,
      isNew: false,
      tags: ['jacket', 'black', 'moto', 'outerwear', 'vegan leather', 'outfit'],
      image: 'assets/images/extra-jacket.jpg',
      gallery: [
        'assets/images/extra-jacket.jpg',
        'assets/images/extra-blazer.jpg',
        'assets/images/extra-fashion-hero.jpg',
        'assets/images/prod-fashion-tshirt.jpg'
      ],
      fittingImage: 'assets/images/extra-jacket.jpg',
      fabricImage: 'assets/images/extra-jacket.jpg',
      garmentSlot: 'Outerwear',
      meta: 'Supple vegan leather · Cropped fit',
      colors: [
        { name: 'Obsidian Black', hex: '#17191C', filter: 'none' },
        { name: 'Deep Slate', hex: '#3D505E', filter: 'sepia(0.3) hue-rotate(175deg) brightness(1.08)' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'Crisp notched lapels, brushed gunmetal hardware and a smooth matte-grain shell make this cropped moto jacket an instant anchor over tees, dresses or knitwear.',
      specs: {
        'Shell': 'Premium pebble-grain polyurethane (vegan)',
        'Lining': 'Breathable matte twill viscose',
        'Hardware': 'Brushed gunmetal YKK zippers',
        'Fit': 'Tailored cropped hip length',
        'Care': 'Wipe clean with damp soft cloth'
      },
      materialsNote: '100% animal-free supple outer crafted to age smoothly without cracking.',
      storeAvailability: 'In stock online and at Bengaluru Studio.',
      deliveryNote: 'Protective garment-box dispatch · 30-day returns.'
    },
    {
      id: 'prod-fashion-05',
      sku: 'PB-FSH-105',
      name: 'Essential Organic Cotton Tee',
      brand: 'PrimeAtelier',
      category: 'fashion',
      isOutfit: true,
      price: 999,
      mrp: 1399,
      rating: 4.8,
      reviewsCount: 214,
      inStock: true,
      featured: false,
      bestseller: true,
      isNew: false,
      tags: ['tshirt', 't-shirt', 'white', 'basic', 'cotton', 'outfit'],
      image: 'assets/images/prod-fashion-tshirt.jpg',
      gallery: [
        'assets/images/prod-fashion-tshirt.jpg',
        'assets/images/prod-fashion-hoodie.jpg',
        'assets/images/extra-fashion-hero.jpg',
        'assets/images/model-fitting-alt.jpg'
      ],
      fittingImage: 'assets/images/prod-fashion-tshirt.jpg',
      fabricImage: 'assets/images/prod-fashion-tshirt.jpg',
      garmentSlot: 'Top',
      meta: '240 GSM combed cotton · Air-feel drape',
      colors: [
        { name: 'Optic White', hex: '#FFFFFF', filter: 'none' },
        { name: 'Ice Blue', hex: '#CFE0EA', filter: 'sepia(0.28) hue-rotate(175deg) saturate(1.1)' },
        { name: 'Near Black', hex: '#17191C', filter: 'invert(0.88)' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      description: 'The foundation piece of a minimalist wardrobe. Knitted from dense long-staple 240 GSM cotton for an opaque, breathable, anti-curl crew collar that layers cleanly.',
      specs: {
        'Fabric': '100% Long-Staple Organic Cotton',
        'Weight': '240 GSM mid-heavy jersey',
        'Collar': 'Reinforced 2.2 cm rib trim',
        'Finish': 'Enzyme bio-wash for silky hand feel',
        'Care': 'Machine wash cold; hang dry'
      },
      materialsNote: 'Breathable air-feel weave resists twisting and fading over 50+ washes.',
      storeAvailability: 'In stock across all sizes.',
      deliveryNote: 'Standard 3–5 days or Express next-day.'
    },
    {
      id: 'prod-fashion-06',
      sku: 'PB-FSH-106',
      name: 'Heritage Fair-Isle Knit Sweater',
      brand: 'NordLine',
      category: 'fashion',
      isOutfit: true,
      price: 3899,
      mrp: 4999,
      rating: 4.9,
      reviewsCount: 57,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: true,
      tags: ['sweater', 'knit', 'winter', 'blue', 'cream', 'outfit'],
      image: 'assets/images/extra-knit.jpg',
      gallery: [
        'assets/images/extra-knit.jpg',
        'assets/images/model-fitting-alt.jpg',
        'assets/images/prod-fashion-hoodie.jpg',
        'assets/images/extra-fashion-hero.jpg'
      ],
      fittingImage: 'assets/images/model-fitting-alt.jpg',
      fabricImage: 'assets/images/extra-knit.jpg',
      garmentSlot: 'Top / Knit',
      meta: 'Soft wool-cotton blend · Slate weave',
      colors: [
        { name: 'Slate & Oat', hex: '#58798C', filter: 'none' },
        { name: 'Frost Grey', hex: '#D2D8DF', filter: 'saturate(0.35)' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      description: 'Intricately patterned with slate-blue, sand and frost-white yarns, this cozy Fair-Isle jumper brings tactile warmth without bulky layering.',
      specs: {
        'Composition': '50% Recycled Wool, 35% Organic Cotton, 15% Nylon',
        'Gauge': '7-gauge textured jacquard knit',
        'Fit': 'Easy unisex pullover',
        'Care': 'Hand wash cold or dry clean'
      },
      materialsNote: 'Spun from traceable recycled wool blends for breathable insulation.',
      storeAvailability: 'Limited seasonal batch — ready to ship.',
      deliveryNote: 'Free shipping · 30-day size swap.'
    },
    {
      id: 'prod-fashion-07',
      sku: 'PB-FSH-107',
      name: 'Tailored Utility Bomber Jacket',
      brand: 'Monarch Form',
      category: 'fashion',
      isOutfit: true,
      price: 4299,
      mrp: 5499,
      rating: 4.6,
      reviewsCount: 49,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['bomber', 'jacket', 'coat', 'minimal', 'outerwear', 'outfit'],
      image: 'assets/images/extra-coat.jpg',
      gallery: [
        'assets/images/extra-coat.jpg',
        'assets/images/extra-jacket.jpg',
        'assets/images/extra-fashion-hero.jpg',
        'assets/images/prod-fashion-tshirt.jpg'
      ],
      fittingImage: 'assets/images/extra-coat.jpg',
      fabricImage: 'assets/images/extra-coat.jpg',
      garmentSlot: 'Outerwear',
      meta: 'Water-repellent twill · Minimal zip',
      colors: [
        { name: 'Warm Clay', hex: '#B48470', filter: 'none' },
        { name: 'Deep Slate', hex: '#58798C', filter: 'hue-rotate(185deg) saturate(0.8)' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      description: 'Clean-lined everyday bomber finished with a PFC-free water-repellent shell, concealed side zip pockets and softly ribbed cuffs.',
      specs: {
        'Shell': 'Matte recycled nylon-cotton twill',
        'Weather': 'Light rain water-repellent finish',
        'Pockets': '2 welt side pockets + 1 inner zip',
        'Care': 'Machine wash cold gentle cycle'
      },
      materialsNote: 'Lightweight breathable shell engineered for transitional weather.',
      storeAvailability: 'In stock online.',
      deliveryNote: 'Express dispatch within 24–48 hours.'
    },
    {
      id: 'prod-fashion-08',
      sku: 'PB-FSH-108',
      name: 'Sculpted High-Waist Lounge Trousers',
      brand: 'PrimeAtelier',
      category: 'fashion',
      isOutfit: true,
      price: 2499,
      mrp: 3199,
      rating: 4.7,
      reviewsCount: 72,
      inStock: false,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['trousers', 'pants', 'joggers', 'minimal', 'outfit'],
      image: 'assets/images/extra-pants.jpg',
      gallery: [
        'assets/images/extra-pants.jpg',
        'assets/images/model-fitting-alt.jpg',
        'assets/images/extra-fashion-hero.jpg',
        'assets/images/prod-fashion-hoodie.jpg'
      ],
      fittingImage: 'assets/images/extra-pants.jpg',
      fabricImage: 'assets/images/extra-pants.jpg',
      garmentSlot: 'Bottoms',
      meta: 'Stretch cotton twill · Tapered ankle',
      colors: [
        { name: 'Soft Blush Stone', hex: '#D8BEB5', filter: 'none' },
        { name: 'Powder Blue', hex: '#AFC9D8', filter: 'hue-rotate(190deg) saturate(0.95)' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      description: 'Clean tapered utility trousers designed with soft elastic back-waist comfort, structured patch pockets and breathable stretch cotton twill.',
      specs: {
        'Fabric': '97% Organic Cotton, 3% Elastane',
        'Rise': 'High-waist tailored cut',
        'Hem': 'Gathered tapered cuff',
        'Care': 'Cold wash, tumble dry low'
      },
      materialsNote: 'Currently restocking — save to wishlist for restock alerts.',
      storeAvailability: 'Restocking next week.',
      deliveryNote: 'Notify-me via wishlist supported.'
    },
    {
      id: 'prod-fashion-09',
      sku: 'PB-FSH-109',
      name: 'Atelier Tailored Single-Breasted Blazer',
      brand: 'Monarch Form',
      category: 'fashion',
      isOutfit: true,
      price: 6299,
      mrp: 7999,
      rating: 4.9,
      reviewsCount: 61,
      inStock: true,
      featured: true,
      bestseller: false,
      isNew: true,
      tags: ['blazer', 'suit', 'formal', 'black', 'tailored', 'outfit'],
      image: 'assets/images/extra-blazer.jpg',
      gallery: [
        'assets/images/extra-blazer.jpg',
        'assets/images/extra-jacket.jpg',
        'assets/images/extra-fashion-hero.jpg',
        'assets/images/prod-fashion-tshirt.jpg'
      ],
      fittingImage: 'assets/images/extra-blazer.jpg',
      fabricImage: 'assets/images/extra-blazer.jpg',
      garmentSlot: 'Outerwear / Blazer',
      meta: 'Italian crepe wool · Sharp lapel',
      colors: [
        { name: 'Jet Black', hex: '#17191C', filter: 'none' },
        { name: 'Slate Navy', hex: '#3B5666', filter: 'sepia(0.4) hue-rotate(175deg) brightness(1.15)' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      description: 'Architectural single-breasted blazer tailored with lightly padded shoulders, clean satin-piped lining and crisp waist contouring.',
      specs: {
        'Fabric': '68% Virgin Wool, 30% Viscose, 2% Elastane',
        'Lining': 'Breathable cupro twill',
        'Closure': 'Single matte-horn button',
        'Care': 'Dry clean only'
      },
      materialsNote: 'Crease-resistant tailoring suited for travel and workdays.',
      storeAvailability: 'Available online & flagship fitting rooms.',
      deliveryNote: 'Complimentary garment hanger & cover.'
    },

    /* ==================== ELECTRONICS & GADGETS (7 — isOutfit: false) ==================== */
    {
      id: 'prod-elec-01',
      sku: 'PB-ELC-201',
      name: 'Aero Studio Wireless ANC Headphones',
      brand: 'Kinetix Audio',
      category: 'electronics',
      isOutfit: false,
      price: 8999,
      mrp: 11999,
      rating: 4.9,
      reviewsCount: 286,
      inStock: true,
      featured: true,
      bestseller: true,
      isNew: true,
      tags: ['headphones', 'audio', 'wireless', 'anc', 'bluetooth', 'slate blue'],
      image: 'assets/images/prod-elec-headphones.jpg',
      gallery: [
        'assets/images/prod-elec-headphones.jpg',
        'assets/images/prod-elec-earbuds2-chk.jpg',
        'assets/images/extra-airpods.jpg',
        'assets/images/extra-speaker.jpg'
      ],
      meta: 'Hybrid ANC · 48 hr battery · USB-C',
      colors: [
        { name: 'Slate Blue / Silver', hex: '#6D889C' },
        { name: 'Warm Sand', hex: '#C9C0B5' }
      ],
      sizes: ['Standard'],
      description: 'Precision-tuned 40 mm drivers housed inside anodized matte aluminum earcups with soft memory-foam cushions. Adaptive noise cancellation quiets commutes while multipoint Bluetooth switches seamlessly between devices.',
      specs: {
        'Driver Size': '40 mm custom neodymium',
        'Noise Cancellation': 'Hybrid Active ANC up to -42 dB',
        'Battery Life': '48 hrs ANC off / 36 hrs ANC on',
        'Connectivity': 'Bluetooth 5.4, 3.5 mm AUX, USB-C',
        'Weight': '248 g'
      }
    },
    {
      id: 'prod-elec-02',
      sku: 'PB-ELC-202',
      name: 'Pulse Minimal Aluminum Smartwatch',
      brand: 'Velo Tech',
      category: 'electronics',
      isOutfit: false,
      price: 6499,
      mrp: 8499,
      rating: 4.8,
      reviewsCount: 164,
      inStock: true,
      featured: true,
      bestseller: true,
      isNew: true,
      tags: ['smartwatch', 'watch', 'wearable', 'fitness', 'blue'],
      image: 'assets/images/prod-elec-smartwatch.jpg',
      gallery: [
        'assets/images/prod-elec-smartwatch.jpg',
        'assets/images/prod-elec-headphones.jpg',
        'assets/images/extra-tablet.jpg',
        'assets/images/extra-airpods.jpg'
      ],
      meta: 'AMOLED display · 10-day battery · 5ATM',
      colors: [
        { name: 'Mist Blue / Silver', hex: '#AFC9D8' },
        { name: 'Graphite Black', hex: '#23272C' }
      ],
      sizes: ['41 mm', '45 mm'],
      description: 'Edge-to-edge sapphire-coated glass meets a featherweight bead-blasted aluminum case. Track sleep stages, continuous heart rate, SpO2 and daily workouts with distraction-free minimal watch faces.',
      specs: {
        'Display': '1.78" LTPO AMOLED (1000 nits)',
        'Water Resistance': '5 ATM swim-ready',
        'Battery': 'Up to 10 days typical use',
        'Compatibility': 'iOS 15+ & Android 10+',
        'Strap': 'Quick-release fluoroelastomer'
      }
    },
    {
      id: 'prod-elec-03',
      sku: 'PB-ELC-203',
      name: 'Nimbus Pro True Wireless Earbuds',
      brand: 'Kinetix Audio',
      category: 'electronics',
      isOutfit: false,
      price: 4999,
      mrp: 6999,
      rating: 4.7,
      reviewsCount: 193,
      inStock: true,
      featured: true,
      bestseller: false,
      isNew: false,
      tags: ['earbuds', 'wireless', 'audio', 'white', 'bluetooth'],
      image: 'assets/images/extra-airpods.jpg',
      gallery: [
        'assets/images/extra-airpods.jpg',
        'assets/images/prod-elec-earbuds-chk.jpg',
        'assets/images/prod-elec-headphones.jpg',
        'assets/images/extra-speaker.jpg'
      ],
      meta: 'Spatial audio · 32 hr case · IPX5',
      colors: [
        { name: 'Pearl White', hex: '#FFFFFF' },
        { name: 'Cool Grey', hex: '#C8CED4' }
      ],
      sizes: ['Standard'],
      description: 'Featherweight stem earbuds engineered with dual-mic beamformed voice clarity, wireless Qi charging case and quick 10-minute top-up delivering 3 hours of listening.',
      specs: {
        'Total Playback': '32 hrs with charging case',
        'Rating': 'IPX5 sweat & splash resistant',
        'Charging': 'USB-C & Qi wireless pad',
        'Codecs': 'AAC, SBC, LC3 low-latency'
      }
    },
    {
      id: 'prod-elec-04',
      sku: 'PB-ELC-204',
      name: 'Arcadia Studio Over-Ear Headset',
      brand: 'Kinetix Audio',
      category: 'electronics',
      isOutfit: false,
      price: 7299,
      mrp: 9499,
      rating: 4.8,
      reviewsCount: 74,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: true,
      tags: ['headphones', 'sand', 'beige', 'wireless', 'audio'],
      image: 'assets/images/prod-elec-earbuds2-chk.jpg',
      gallery: [
        'assets/images/prod-elec-earbuds2-chk.jpg',
        'assets/images/prod-elec-headphones.jpg',
        'assets/images/extra-airpods.jpg',
        'assets/images/extra-speaker.jpg'
      ],
      meta: 'Neutral studio tuning · 40 hr battery',
      colors: [
        { name: 'Warm Sand', hex: '#CFC5B9' },
        { name: 'Slate Silver', hex: '#94AAB8' }
      ],
      sizes: ['Standard'],
      description: 'Calm, flat-reference audio signature crafted for editing, deep focus and late-night vinyl sessions with zero clamping fatigue.',
      specs: {
        'Drivers': '45 mm studio reference',
        'Battery': '40 hours continuous',
        'Cable Included': 'Braided 1.5 m audio lead'
      }
    },
    {
      id: 'prod-elec-05',
      sku: 'PB-ELC-205',
      name: 'SoundCube Portable Bluetooth Speaker',
      brand: 'Kinetix Audio',
      category: 'electronics',
      isOutfit: false,
      price: 3999,
      mrp: 5299,
      rating: 4.6,
      reviewsCount: 118,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['speaker', 'bluetooth', 'portable', 'waterproof'],
      image: 'assets/images/extra-speaker.jpg',
      gallery: [
        'assets/images/extra-speaker.jpg',
        'assets/images/prod-elec-headphones.jpg',
        'assets/images/extra-airpods.jpg',
        'assets/images/extra-kb2.jpg'
      ],
      meta: '360° room sound · IP67 · 16 hr',
      colors: [{ name: 'Matte Black', hex: '#1E2125' }],
      sizes: ['Standard'],
      description: 'Rugged acoustic fabric enclosure delivering deep low-end clarity indoors or outdoors with stereo pairing across two units.',
      specs: {
        'Output': '24 W RMS dual passive radiators',
        'Protection': 'IP67 dust & waterproof',
        'Battery': '16 hrs playback'
      }
    },
    {
      id: 'prod-elec-06',
      sku: 'PB-ELC-206',
      name: 'Slate Pro 11" Creator Tablet',
      brand: 'Velo Tech',
      category: 'electronics',
      isOutfit: false,
      price: 29999,
      mrp: 35999,
      rating: 4.9,
      reviewsCount: 91,
      inStock: true,
      featured: false,
      bestseller: true,
      isNew: true,
      tags: ['tablet', 'ipad', 'stylus', 'work', 'screen'],
      image: 'assets/images/extra-tablet.jpg',
      gallery: [
        'assets/images/extra-tablet.jpg',
        'assets/images/extra-kb2.jpg',
        'assets/images/prod-elec-smartwatch.jpg',
        'assets/images/prod-elec-headphones.jpg'
      ],
      meta: '120Hz Liquid display · 256 GB · Stylus ready',
      colors: [
        { name: 'Space Slate', hex: '#4B5660' },
        { name: 'Silver Frost', hex: '#DCE1E6' }
      ],
      sizes: ['128 GB', '256 GB'],
      description: 'Ultra-thin unibody aluminum tablet built for sketching, reading, split-screen productivity and streaming with quad calibrated speakers.',
      specs: {
        'Display': '11" 120 Hz 2.8K IPS panel',
        'Storage': '128 GB / 256 GB NVMe',
        'Battery': '12 hrs active screen time',
        'In the Box': 'Tablet, USB-C cable & magnetic stylus'
      }
    },
    {
      id: 'prod-elec-07',
      sku: 'PB-ELC-207',
      name: 'TypeOne Wireless Compact Keyboard',
      brand: 'Velo Tech',
      category: 'electronics',
      isOutfit: false,
      price: 3499,
      mrp: 4299,
      rating: 4.8,
      reviewsCount: 147,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['keyboard', 'desk', 'silver', 'white', 'wireless'],
      image: 'assets/images/extra-kb2.jpg',
      gallery: [
        'assets/images/extra-kb2.jpg',
        'assets/images/extra-tablet.jpg',
        'assets/images/extra-speaker.jpg',
        'assets/images/prod-elec-headphones.jpg'
      ],
      meta: 'Multi-device BT · Scissor switches',
      colors: [{ name: 'Anodized Silver / White', hex: '#DCE1E6' }],
      sizes: ['Standard'],
      description: 'Whisper-quiet low-profile keys mounted in a rigid aluminum deck for crisp typing across Mac, Windows and tablets simultaneously.',
      specs: {
        'Layout': '75% compact tenkeyless',
        'Switching': 'Pair up to 3 Bluetooth devices',
        'Battery': 'Up to 6 weeks per charge'
      }
    },

    /* ==================== BEAUTY & PERSONAL CARE (6 — isOutfit: false) ==================== */
    {
      id: 'prod-beauty-01',
      sku: 'PB-BTY-301',
      name: 'Barrier Repair Daily Skincare Trio',
      brand: 'Luma Pure',
      category: 'beauty',
      isOutfit: false,
      price: 1899,
      mrp: 2499,
      rating: 4.9,
      reviewsCount: 175,
      inStock: true,
      featured: true,
      bestseller: true,
      isNew: true,
      tags: ['skincare', 'cream', 'serum', 'cleanser', 'set', 'beauty'],
      image: 'assets/images/prod-beauty-cleanser-chk.jpg',
      gallery: [
        'assets/images/prod-beauty-cleanser-chk.jpg',
        'assets/images/prod-beauty-cream2-chk.jpg',
        'assets/images/extra-cleanser.jpg',
        'assets/images/extra-skincare.jpg'
      ],
      meta: 'Fragrance-free · Ceramides & squalane',
      colors: [{ name: 'Unscented', hex: '#F1F3F5' }],
      sizes: ['Travel Set', 'Full Size Set'],
      description: 'Three minimalist dermatologist-tested essentials — gentle cream cleanser, cushiony barrier moisturizer and hydrating serum — balanced for sensitive daily routines.',
      specs: {
        'Skin Type': 'All skin types, incl. sensitive',
        'Key Actives': 'Ceramide NP, Squalane, Panthenol',
        'Free From': 'Parabens, silicones, synthetic fragrance',
        'Certification': 'Cruelty-free & vegan'
      }
    },
    {
      id: 'prod-beauty-02',
      sku: 'PB-BTY-302',
      name: 'HydraDrop Multi-Weight Hyaluronic Serum',
      brand: 'Luma Pure',
      category: 'beauty',
      isOutfit: false,
      price: 1299,
      mrp: 1699,
      rating: 4.8,
      reviewsCount: 132,
      inStock: true,
      featured: false,
      bestseller: true,
      isNew: false,
      tags: ['serum', 'hydrating', 'skincare', 'hyaluronic', 'beauty'],
      image: 'assets/images/prod-beauty-cream2-chk.jpg',
      gallery: [
        'assets/images/prod-beauty-cream2-chk.jpg',
        'assets/images/prod-beauty-cleanser-chk.jpg',
        'assets/images/extra-cleanser.jpg',
        'assets/images/extra-sunscreen.jpg'
      ],
      meta: '30 ml · Vitamin B5 · Non-sticky glow',
      colors: [{ name: 'Clear Dew', hex: '#DCEBF3' }],
      sizes: ['30 ml', '50 ml'],
      description: 'Three molecular weights of hyaluronic acid lock deep hydration across skin layers for a smooth, dewy glass finish under moisturizer or sunscreen.',
      specs: {
        'Volume': '30 ml / 50 ml glass dropper',
        'pH': '5.5 skin-balanced',
        'Texture': 'Weightless fast-absorbing gel'
      }
    },
    {
      id: 'prod-beauty-03',
      sku: 'PB-BTY-303',
      name: 'CloudClean Gentle Whipped Cleanser',
      brand: 'Luma Pure',
      category: 'beauty',
      isOutfit: false,
      price: 749,
      mrp: 999,
      rating: 4.7,
      reviewsCount: 94,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['cleanser', 'face wash', 'skincare', 'gentle'],
      image: 'assets/images/extra-skincare.jpg',
      gallery: [
        'assets/images/extra-skincare.jpg',
        'assets/images/extra-cleanser.jpg',
        'assets/images/extra-sunscreen.jpg',
        'assets/images/prod-beauty-cleanser-chk.jpg'
      ],
      meta: '120 ml · Amino surfactants · pH 5.5',
      colors: [{ name: 'Mild Oat', hex: '#ECEFF2' }],
      sizes: ['120 ml', '240 ml'],
      description: 'Sulfate-free whipped cream cleanser lifts daily SPF and impurities without stripping natural moisture lipids.',
      specs: {
        'Volume': '120 ml recyclable tube',
        'Formula': 'Non-stripping cream-to-foam',
        'Skin Type': 'Dry to combination'
      }
    },
    {
      id: 'prod-beauty-04',
      sku: 'PB-BTY-304',
      name: 'Velvet Shield Treatment & Fluid Duo',
      brand: 'Solvay Skin',
      category: 'beauty',
      isOutfit: false,
      price: 1599,
      mrp: 2099,
      rating: 4.8,
      reviewsCount: 79,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: true,
      tags: ['sunscreen', 'moisturizer', 'duo', 'skincare', 'spf'],
      image: 'assets/images/extra-sunscreen.jpg',
      gallery: [
        'assets/images/extra-sunscreen.jpg',
        'assets/images/extra-skincare.jpg',
        'assets/images/prod-beauty-cleanser-chk.jpg',
        'assets/images/extra-cleanser.jpg'
      ],
      meta: 'AM / PM pair · Zero white cast',
      colors: [{ name: 'Sheer Natural', hex: '#F4F6F8' }],
      sizes: ['Standard Duo'],
      description: 'Day-to-night pairing featuring a silky invisible fluid protector and soothing overnight niacinamide treatment.',
      specs: {
        'Set Includes': 'Daily fluid 50 ml + Night tube 50 ml',
        'Finish': 'Soft-matte velvet'
      }
    },
    {
      id: 'prod-beauty-05',
      sku: 'PB-BTY-305',
      name: 'Aura Mist White Tea Eau de Parfum',
      brand: 'Atelier Scent',
      category: 'beauty',
      isOutfit: false,
      price: 2899,
      mrp: 3699,
      rating: 4.9,
      reviewsCount: 112,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['perfume', 'fragrance', 'mist', 'unisex', 'beauty'],
      image: 'assets/images/prod-beauty-perfume-chk.jpg',
      gallery: [
        'assets/images/prod-beauty-perfume-chk.jpg',
        'assets/images/prod-beauty-cleanser-chk.jpg',
        'assets/images/extra-cleanser.jpg',
        'assets/images/prod-beauty-cream2-chk.jpg'
      ],
      meta: '50 ml · Bergamot, white tea & cedar',
      colors: [{ name: 'Clear Glass', hex: '#DCE5EB' }],
      sizes: ['30 ml', '50 ml', '100 ml'],
      description: 'An airy gender-neutral skin scent opening with chilled bergamot and silver white tea over clean musk and soft cedarwood.',
      specs: {
        'Top Notes': 'Bergamot, White Tea, Neroli',
        'Base Notes': 'Clean Musk, Cashmere Wood',
        'Longevity': '6–8 hours soft projection'
      }
    },
    {
      id: 'prod-beauty-06',
      sku: 'PB-BTY-306',
      name: 'Ceramide Calm Gel Emulsion',
      brand: 'Solvay Skin',
      category: 'beauty',
      isOutfit: false,
      price: 1099,
      mrp: 1399,
      rating: 4.7,
      reviewsCount: 58,
      inStock: false,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['gel', 'moisturizer', 'calm', 'skincare'],
      image: 'assets/images/extra-cleanser.jpg',
      gallery: [
        'assets/images/extra-cleanser.jpg',
        'assets/images/extra-skincare.jpg',
        'assets/images/prod-beauty-cream2-chk.jpg',
        'assets/images/prod-beauty-cleanser-chk.jpg'
      ],
      meta: '75 ml · Cooling lightweight gel',
      colors: [{ name: 'Sheer Clear', hex: '#E3EDF3' }],
      sizes: ['75 ml'],
      description: 'Oil-free cooling emulsion formulated with Centella and 5% Panthenol to instantly soothe redness and humid-day dehydration.',
      specs: {
        'Volume': '75 ml',
        'Status': 'Restocking soon'
      }
    },

    /* ==================== HOME & FURNITURE (4 — isOutfit: false) ==================== */
    {
      id: 'prod-home-01',
      sku: 'PB-HOM-401',
      name: 'Nordic Tufted Accent Lounge Chair',
      brand: 'FormHaus',
      category: 'home',
      isOutfit: false,
      price: 14999,
      mrp: 18999,
      rating: 4.9,
      reviewsCount: 68,
      inStock: true,
      featured: true,
      bestseller: true,
      isNew: true,
      tags: ['chair', 'furniture', 'lounge', 'ivory', 'living room', 'home'],
      image: 'assets/images/prod-home-chair2.jpg',
      gallery: [
        'assets/images/prod-home-chair2.jpg',
        'assets/images/prod-home-lamp.jpg',
        'assets/images/prod-home-lamp2.jpg',
        'assets/images/prod-home-vase2.jpg'
      ],
      meta: 'Linen-weave upholstery · Solid wood legs',
      colors: [
        { name: 'Chalk Ivory', hex: '#F3F1ED' },
        { name: 'Mist Blue', hex: '#AFC9D8' }
      ],
      sizes: ['Single Armchair'],
      description: 'Curved diamond-tufted backrest wrapped in stain-resistant ivory weave, poised on turned matte-white solid hardwood legs for reading corners and serene living rooms.',
      specs: {
        'Dimensions': '74 W × 76 D × 84 H cm',
        'Frame': 'Kiln-dried solid ash & hardwood',
        'Load Capacity': '140 kg',
        'Assembly': '10-minute leg attach (tools included)'
      }
    },
    {
      id: 'prod-home-02',
      sku: 'PB-HOM-402',
      name: 'Monolith Adjustable Task Desk Lamp',
      brand: 'FormHaus',
      category: 'home',
      isOutfit: false,
      price: 2999,
      mrp: 3899,
      rating: 4.8,
      reviewsCount: 109,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['lamp', 'lighting', 'desk', 'minimal', 'slate grey', 'home'],
      image: 'assets/images/prod-home-lamp.jpg',
      gallery: [
        'assets/images/prod-home-lamp.jpg',
        'assets/images/prod-home-lamp2.jpg',
        'assets/images/prod-home-chair2.jpg',
        'assets/images/prod-home-vase2.jpg'
      ],
      meta: 'Powder-coated steel · Warm LED dimmer',
      colors: [{ name: 'Matte Graphite', hex: '#525860' }],
      sizes: ['Standard'],
      description: 'Counter-balanced architect arm lamp crafted in matte powder-coated steel with flicker-free warm LED illumination suited for studios and bedside reading.',
      specs: {
        'Light Source': 'E27 warm LED (2700K included)',
        'Height': '54 cm max reach',
        'Cord': '1.8 m braided fabric cable'
      }
    },
    {
      id: 'prod-home-03',
      sku: 'PB-HOM-403',
      name: 'Horizon Matte Dome Pendant Lamp',
      brand: 'FormHaus',
      category: 'home',
      isOutfit: false,
      price: 3499,
      mrp: 4299,
      rating: 4.7,
      reviewsCount: 54,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: true,
      tags: ['lamp', 'pendant', 'ceiling', 'lighting', 'white', 'home'],
      image: 'assets/images/prod-home-lamp2.jpg',
      gallery: [
        'assets/images/prod-home-lamp2.jpg',
        'assets/images/prod-home-lamp.jpg',
        'assets/images/prod-home-vase2.jpg',
        'assets/images/prod-home-chair2.jpg'
      ],
      meta: '32 cm spun shade · Soft diffused glow',
      colors: [{ name: 'Matte Cloud White', hex: '#F3F5F7' }],
      sizes: ['32 cm', '42 cm'],
      description: 'Timeless Scandinavian spun-aluminum pendant light casts a focused yet gentle pool of warm glow across dining tables and kitchen islands.',
      specs: {
        'Shade Diameter': '32 cm / 42 cm',
        'Finish': 'Matte exterior, reflective white inner',
        'Drop Length': 'Adjustable 1.5 m cord'
      }
    },
    {
      id: 'prod-home-04',
      sku: 'PB-HOM-404',
      name: 'Glaze Artisan Ceramic Plate Set (4 pcs)',
      brand: 'Hearth Studio',
      category: 'home',
      isOutfit: false,
      price: 2199,
      mrp: 2799,
      rating: 4.9,
      reviewsCount: 146,
      inStock: true,
      featured: true,
      bestseller: true,
      isNew: true,
      tags: ['ceramic', 'plates', 'tableware', 'soft blue', 'kitchen', 'home'],
      image: 'assets/images/prod-home-vase2.jpg',
      gallery: [
        'assets/images/prod-home-vase2.jpg',
        'assets/images/prod-home-chair2.jpg',
        'assets/images/prod-home-lamp.jpg',
        'assets/images/prod-groc-matcha.jpg'
      ],
      meta: 'Powder-blue reactive glaze · Dishwasher safe',
      colors: [{ name: 'Soft Sky Glaze', hex: '#AFC9D8' }],
      sizes: ['Set of 4', 'Set of 8'],
      description: 'Hand-dipped stoneware dinner plates finished in a subtle powder-blue reactive glaze with warm rim speckles. Microwave and dishwasher safe for everyday meals.',
      specs: {
        'Material': 'High-fired lead-free stoneware',
        'Diameter': '26.5 cm dinner plate',
        'Care': 'Dishwasher & microwave safe'
      }
    },

    /* ==================== GROCERY & DAILY ESSENTIALS (6 — isOutfit: false) ==================== */
    {
      id: 'prod-groc-01',
      sku: 'PB-GRC-501',
      name: 'Single-Origin Highland Whole Bean Coffee',
      brand: 'Roast & Still',
      category: 'grocery',
      isOutfit: false,
      price: 649,
      mrp: 799,
      rating: 4.9,
      reviewsCount: 204,
      inStock: true,
      featured: true,
      bestseller: true,
      isNew: false,
      tags: ['coffee', 'beans', 'roast', 'pantry', 'grocery'],
      image: 'assets/images/prod-groc-coffee.jpg',
      gallery: [
        'assets/images/prod-groc-coffee.jpg',
        'assets/images/prod-groc-coffee2-chk.jpg',
        'assets/images/prod-groc-matcha.jpg',
        'assets/images/prod-groc-tea-chk.jpg'
      ],
      meta: '250 g · Medium roast · Chocolate & citrus',
      colors: [{ name: 'Whole Bean', hex: '#5A4032' }],
      sizes: ['250 g', '500 g', '1 kg'],
      description: 'High-elevation Arabica beans roasted in small weekly batches for smooth bittersweet cocoa notes, toasted almond sweetness and a bright citrus finish.',
      specs: {
        'Altitude': '1,450–1,650 m Chikmagalur estate',
        'Roast Profile': 'Medium (Filter & Espresso)',
        'Packaging': 'Nitrogen-flushed recyclable valve pouch',
        'Shelf Life': '6 months from roast date'
      }
    },
    {
      id: 'prod-groc-02',
      sku: 'PB-GRC-502',
      name: 'Morning Crema Ground Espresso Blend',
      brand: 'Roast & Still',
      category: 'grocery',
      isOutfit: false,
      price: 549,
      mrp: 699,
      rating: 4.7,
      reviewsCount: 88,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['espresso', 'coffee', 'ground', 'grocery'],
      image: 'assets/images/prod-groc-coffee2-chk.jpg',
      gallery: [
        'assets/images/prod-groc-coffee2-chk.jpg',
        'assets/images/prod-groc-coffee.jpg',
        'assets/images/prod-groc-tea-chk.jpg',
        'assets/images/prod-groc-matcha.jpg'
      ],
      meta: '250 g · Fine grind · Rich caramel crema',
      colors: [{ name: 'Fine Grind', hex: '#4A3428' }],
      sizes: ['250 g', '500 g'],
      description: 'Dialled-in balanced blend optimized for moka pots, AeroPress and home espresso machines.',
      specs: {
        'Grind': 'Fine espresso / moka pot',
        'Intensity': '8 / 10 bold smooth'
      }
    },
    {
      id: 'prod-groc-03',
      sku: 'PB-GRC-503',
      name: 'Ceremonial Uji Matcha Green Tea Tin',
      brand: 'Koto Pantry',
      category: 'grocery',
      isOutfit: false,
      price: 1199,
      mrp: 1499,
      rating: 4.9,
      reviewsCount: 121,
      inStock: true,
      featured: false,
      bestseller: true,
      isNew: true,
      tags: ['matcha', 'tea', 'green tea', 'organic', 'grocery'],
      image: 'assets/images/prod-groc-matcha.jpg',
      gallery: [
        'assets/images/prod-groc-matcha.jpg',
        'assets/images/prod-groc-tea-chk.jpg',
        'assets/images/prod-groc-coffee2-chk.jpg',
        'assets/images/prod-home-vase2.jpg'
      ],
      meta: '40 g · First-harvest shade-grown',
      colors: [{ name: 'Emerald Tin', hex: '#7FA174' }],
      sizes: ['40 g', '80 g'],
      description: 'Stone-ground first-harvest Uji tencha leaves yielding naturally sweet umami depth and vibrant jade foam for lattes or traditional whisked bowls.',
      specs: {
        'Harvest': 'First flush spring harvest',
        'Grade': 'Ceremonial pure shade-grown',
        'Storage': 'Airtight light-blocking tin'
      }
    },
    {
      id: 'prod-groc-04',
      sku: 'PB-GRC-504',
      name: 'Cold-Pressed Reserve Extra Virgin Olive Oil',
      brand: 'Koto Pantry',
      category: 'grocery',
      isOutfit: false,
      price: 949,
      mrp: 1199,
      rating: 4.8,
      reviewsCount: 96,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['olive oil', 'cooking', 'organic', 'pantry', 'grocery'],
      image: 'assets/images/prod-groc-oliveoil.jpg',
      gallery: [
        'assets/images/prod-groc-oliveoil.jpg',
        'assets/images/extra-honey.jpg',
        'assets/images/prod-home-vase2.jpg',
        'assets/images/prod-groc-tea-chk.jpg'
      ],
      meta: '500 ml · First cold press · Peppery finish',
      colors: [{ name: 'Glass Bottle', hex: '#8A8B42' }],
      sizes: ['250 ml', '500 ml'],
      description: 'Unfiltered early-harvest olives pressed within 4 hours of picking for bright herbaceous aroma perfect over salads, sourdough and roasting.',
      specs: {
        'Acidity': '< 0.3% free fatty acid',
        'Volume': '500 ml UV-tinted glass bottle'
      }
    },
    {
      id: 'prod-groc-05',
      sku: 'PB-GRC-505',
      name: 'Raw Wildflower Amber Honey',
      brand: 'Meadow Hive',
      category: 'grocery',
      isOutfit: false,
      price: 599,
      mrp: 749,
      rating: 4.8,
      reviewsCount: 152,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['honey', 'raw', 'organic', 'breakfast', 'grocery'],
      image: 'assets/images/extra-honey.jpg',
      gallery: [
        'assets/images/extra-honey.jpg',
        'assets/images/prod-groc-tea-chk.jpg',
        'assets/images/prod-groc-matcha.jpg',
        'assets/images/prod-groc-oliveoil.jpg'
      ],
      meta: '350 g · Unheated · Single-apiary',
      colors: [{ name: 'Golden Amber', hex: '#C89238' }],
      sizes: ['350 g', '700 g'],
      description: 'Pure unpasteurized floral honey harvested sustainably from high-meadow blossoms — preserving delicate pollen aroma and rich caramel finish.',
      specs: {
        'Processing': 'Cold-extracted, zero added sugar',
        'Jar': 'Reusable glass jar'
      }
    },
    {
      id: 'prod-groc-06',
      sku: 'PB-GRC-506',
      name: 'Calm Evening Herbal Loose-Leaf Tea',
      brand: 'Koto Pantry',
      category: 'grocery',
      isOutfit: false,
      price: 449,
      mrp: 549,
      rating: 4.7,
      reviewsCount: 63,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: false,
      tags: ['tea', 'herbal', 'chamomile', 'caffeine-free', 'grocery'],
      image: 'assets/images/prod-groc-tea-chk.jpg',
      gallery: [
        'assets/images/prod-groc-tea-chk.jpg',
        'assets/images/prod-groc-matcha.jpg',
        'assets/images/extra-honey.jpg',
        'assets/images/prod-groc-coffee2-chk.jpg'
      ],
      meta: '20 compostable sachets · Caffeine-free',
      colors: [{ name: 'Chamomile & Mint', hex: '#A4A77D' }],
      sizes: ['20 Sachets', '40 Sachets'],
      description: 'Whole chamomile blossoms, lemongrass and cooling spearmint packed in biodegradable mesh pyramids for soothing wind-down rituals.',
      specs: {
        'Caffeine': '0% naturally caffeine-free',
        'Pack': '20 plastic-free pyramid sachets'
      }
    },

    /* ==================== SPORTS, LIFESTYLE & ACCESSORIES (4 — isOutfit: false) ==================== */
    {
      id: 'prod-sport-01',
      sku: 'PB-SPT-601',
      name: 'ThermoLite Insulated Steel Bottle',
      brand: 'StrideLab',
      category: 'sports',
      isOutfit: false,
      price: 1199,
      mrp: 1599,
      rating: 4.9,
      reviewsCount: 230,
      inStock: true,
      featured: true,
      bestseller: true,
      isNew: false,
      tags: ['bottle', 'hydration', 'steel', 'gym', 'fitness', 'sports'],
      image: 'assets/images/prod-sport-bottle.jpg',
      gallery: [
        'assets/images/prod-sport-bottle.jpg',
        'assets/images/prod-sport-mat.jpg',
        'assets/images/prod-sport-duffel.jpg',
        'assets/images/prod-sport-sneakers.jpg'
      ],
      meta: '750 ml · 24 hr cold · Leak-proof matte',
      colors: [
        { name: 'Sage Slate', hex: '#638073' },
        { name: 'Powder Blue', hex: '#AFC9D8' }
      ],
      sizes: ['500 ml', '750 ml', '1 L'],
      description: 'Double-wall vacuum-insulated 18/8 stainless steel flask keeps drinks icy cold for 24 hours or steaming hot for 12 with zero condensation.',
      specs: {
        'Material': 'BPA-free 18/8 food-grade steel',
        'Retention': '24 hr cold / 12 hr hot',
        'Finish': 'Scratch-resistant powder coat'
      }
    },
    {
      id: 'prod-sport-02',
      sku: 'PB-SPT-602',
      name: 'GripFlow Natural Rubber Yoga Mat',
      brand: 'StrideLab',
      category: 'sports',
      isOutfit: false,
      price: 2199,
      mrp: 2899,
      rating: 4.8,
      reviewsCount: 141,
      inStock: true,
      featured: false,
      bestseller: false,
      isNew: true,
      tags: ['yoga', 'mat', 'pilates', 'fitness', 'sports'],
      image: 'assets/images/prod-sport-mat.jpg',
      gallery: [
        'assets/images/prod-sport-mat.jpg',
        'assets/images/prod-sport-bottle.jpg',
        'assets/images/prod-sport-duffel.jpg',
        'assets/images/prod-sport-sneakers.jpg'
      ],
      meta: '5 mm cushion · Non-slip wet grip',
      colors: [
        { name: 'Deep Teal Slate', hex: '#4C707D' },
        { name: 'Mist Grey', hex: '#B4BCC4' }
      ],
      sizes: ['183 × 66 cm'],
      description: 'Dense open-cell eco-rubber cushions wrists and knees while maintaining locked-in traction through dynamic vinyasa and strength sessions.',
      specs: {
        'Thickness': '5 mm joint-support core',
        'Material': 'Biodegradable tree rubber + PU top',
        'Includes': 'Cotton carry strap'
      }
    },
    {
      id: 'prod-sport-03',
      sku: 'PB-SPT-603',
      name: 'Transit Waterproof Commuter Backpack',
      brand: 'StrideLab',
      category: 'sports',
      isOutfit: false,
      price: 3299,
      mrp: 4299,
      rating: 4.8,
      reviewsCount: 115,
      inStock: true,
      featured: false,
      bestseller: true,
      isNew: false,
      tags: ['bag', 'backpack', 'duffel', 'travel', 'commute', 'sports'],
      image: 'assets/images/prod-sport-duffel.jpg',
      gallery: [
        'assets/images/prod-sport-duffel.jpg',
        'assets/images/prod-sport-bottle.jpg',
        'assets/images/prod-sport-sneakers.jpg',
        'assets/images/extra-tablet.jpg'
      ],
      meta: '24 L · 16" laptop sleeve · Weatherproof',
      colors: [{ name: 'Deep Navy', hex: '#2F3B4D' }],
      sizes: ['24 L'],
      description: 'Structured minimalist carryall uniting gym gear and office tech with a padded 16" laptop vault, quick-access bottle slot and breathable back channels.',
      specs: {
        'Capacity': '24 Litres',
        'Fabric': 'Recycled matte ballistic nylon',
        'Weather': 'Seam-taped water resistant'
      }
    },
    {
      id: 'prod-sport-04',
      sku: 'PB-SPT-604',
      name: 'Stride Air Minimal Court Sneakers',
      brand: 'StrideLab',
      category: 'sports',
      isOutfit: false,
      price: 4599,
      mrp: 5999,
      rating: 4.8,
      reviewsCount: 189,
      inStock: true,
      featured: true,
      bestseller: true,
      isNew: true,
      tags: ['sneakers', 'shoes', 'white', 'running', 'minimal', 'sports'],
      image: 'assets/images/prod-sport-sneakers.jpg',
      gallery: [
        'assets/images/prod-sport-sneakers.jpg',
        'assets/images/prod-sport-duffel.jpg',
        'assets/images/prod-sport-bottle.jpg',
        'assets/images/model-fitting-alt.jpg'
      ],
      meta: 'Crisp matte leather · Cushion midsole',
      colors: [{ name: 'Triple White', hex: '#FFFFFF' }],
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'],
      description: 'All-day minimalist low-top sneakers with perforated breathability, shock-absorbing heel pod and high-grip tonal cupsole.',
      specs: {
        'Upper': 'Smooth coated leather & recycled mesh',
        'Midsole': 'Responsive EVA comfort footbed',
        'Care': 'Wipe clean with mild foam'
      }
    }
  ];

  const COUPONS = [
    { code: 'PRIME10', type: 'percent', value: 10, maxDiscount: 1500, minOrder: 1000, desc: '10% off orders above ₹1,000 (up to ₹1,500).' },
    { code: 'WELCOME200', type: 'flat', value: 200, minOrder: 999, desc: 'Flat ₹200 off your first PrimeBazaar order.' },
    { code: 'STYLE15', type: 'percent', value: 15, maxDiscount: 2000, minOrder: 2500, desc: '15% off seasonal outfits & essentials above ₹2,500.' },
    { code: 'FREESHIP', type: 'flat', value: 99, minOrder: 499, desc: 'Waives standard ₹99 shipping on orders above ₹499.' }
  ];

  const BLOGS = [
    {
      id: 'blog-1',
      title: 'Building a Calm 9-Piece Capsule Wardrobe for Every Season',
      category: 'Fashion Guide',
      date: '2026-12-22',
      readTime: '5 min read',
      author: 'Meera Nair',
      image: 'assets/images/extra-fashion-hero.jpg',
      excerpt: 'How neutral silhouettes, breathable weights and soft powder-blue accents replace closet clutter with effortless outfits.',
      content: [
        'A modern capsule wardrobe is less about restriction and more about visual harmony. When every knit, trouser and layer shares a restrained palette — crisp white, near-black, warm oatmeal and soft slate blue — mornings get faster without sacrificing style.',
        'Start with three foundational silhouettes: a structured outer layer (like a single-breasted blazer or cropped moto jacket), a heavyweight 240 GSM organic tee that holds its neckline, and relaxed tailored trousers that move from desk to dinner.',
        'Fabric weight matters more than trend cycles. Look for natural blends like organic cotton-merino for breathability and enzyme washes that prevent twisting after repeated laundering.',
        'Before committing to a new piece online, preview your measurements and pairing ideas inside the PrimeBazaar AI Fitting Room prototype — available strictly on eligible fashion and outfit items.'
      ]
    },
    {
      id: 'blog-2',
      title: 'Active Noise Cancellation Explained: Over-Ear vs. True Wireless',
      category: 'Buying Guide',
      date: '2026-12-18',
      readTime: '6 min read',
      author: 'Arjun Menon',
      image: 'assets/images/prod-elec-headphones.jpg',
      excerpt: 'Deciding between 48-hour over-ear immersion and pocketable earbuds? Here is how drivers, seals and battery compare.',
      content: [
        'Acoustic isolation starts with physical seal before a single digital filter switches on. Over-ear headphones naturally cover the pinna with memory-foam cushions, cancelling steady low-frequency hums on flights and trains more comfortably over long sessions.',
        'True wireless earbuds win for portability, workouts and rapid calls. With IPX5 splash protection and compact Qi charging cases, they fit into any pocket while still offering crisp voice-beamforming microphones.',
        'If your day mixes deep desktop work with commuting, look for Bluetooth 5.4 multipoint pairing so audio transitions cleanly from laptop video calls to mobile playlists without digging through settings.'
      ]
    },
    {
      id: 'blog-3',
      title: 'The Minimalist 3-Step Barrier Skincare Routine',
      category: 'Beauty & Care',
      date: '2026-12-12',
      readTime: '4 min read',
      author: 'Dr. Kavya Rao',
      image: 'assets/images/prod-beauty-cleanser-chk.jpg',
      excerpt: 'Why gentle pH-balanced cleansing, multi-weight hydration and ceramides often outperform crowded 10-step shelves.',
      content: [
        'Over-exfoliating and layering harsh fragrances weakens the lipid barrier, causing redness even on oily skin types. A simplified three-step morning and evening cadence allows actives to work calmly and consistently.',
        'Step 1: Cleanse with amino-acid surfactants at pH 5.5 so your skin never feels tight. Step 2: Press hyaluronic serum onto damp skin to lock hydration beneath the surface. Step 3: Seal with ceramides and daily broad-spectrum UV protection.',
        'Consistency beats intensity. Give gentle formulations four to six weeks to settle before evaluating changes in texture and tone.'
      ]
    },
    {
      id: 'blog-4',
      title: 'Designing Quiet Living Corners with Lighting & Stoneware',
      category: 'Home & Living',
      date: '2026-12-04',
      readTime: '5 min read',
      author: 'Rohan Kulkarni',
      image: 'assets/images/prod-home-chair2.jpg',
      excerpt: 'Warm 2700K task lamps, tactile ivory upholstery and pale-blue glazes can turn a small nook into your favourite daily pause.',
      content: [
        'A calming interior rarely depends on large square footage. Start with one anchor chair positioned near natural window light, then layer warm indirect lighting around 2700K to keep evenings restful.',
        'Contrasting matte finishes — powder-coated steel, unglazed stoneware rims and woven linen — stop neutral rooms from feeling sterile. Introduce one restrained hue like muted powder blue across tableware or textiles to tie the room together.'
      ]
    },
    {
      id: 'blog-5',
      title: 'Small-Batch Coffee vs. Ceremonial Matcha: Morning Ritual Guide',
      category: 'Pantry Tips',
      date: '2026-11-26',
      readTime: '4 min read',
      author: 'Divya Subramanian',
      image: 'assets/images/prod-groc-matcha.jpg',
      excerpt: 'Compare caffeine curves, brewing temperatures and simple gear to upgrade your morning cup at home.',
      content: [
        'Freshly ground highland Arabica delivers bright aromatics and a brisk lift, best brewed between 92°C and 96°C for pour-over or immersion.',
        'Ceremonial Uji matcha offers steady focus thanks to naturally occurring L-theanine alongside caffeine. Whisk with 75°C–80°C water — never boiling — to preserve its sweet emerald clarity without bitterness.'
      ]
    },
    {
      id: 'blog-6',
      title: 'Comparison: Insulated Steel Flasks vs. Everyday Plastic Bottles',
      category: 'Comparison',
      date: '2026-11-19',
      readTime: '3 min read',
      author: 'Siddharth Iyer',
      image: 'assets/images/prod-sport-bottle.jpg',
      excerpt: 'Thermal retention, hygiene, sustainability and long-term cost breakdown for daily gym and commute carry.',
      content: [
        'Double-wall 18/8 stainless steel bottles resist flavour transfer, stay completely free of condensation inside laptop bags and keep water chilled up to 24 hours.',
        'Although the initial purchase is slightly higher than disposable bottles, switching cuts waste dramatically and maintains hygienic, odour-free hydration for years.'
      ]
    }
  ];

  const REVIEWS = [
    {
      id: 'r-1',
      productId: 'prod-fashion-01',
      author: 'Priya Sundaram',
      city: 'Chennai',
      rating: 5,
      verified: true,
      date: '2026-12-20',
      title: 'The powder-blue trousers drape beautifully',
      text: 'I tried the size recommender in the AI Fitting Room prototype before ordering M — the fit is spot on and the knit feels luxuriously soft against the skin.'
    },
    {
      id: 'r-2',
      productId: 'prod-elec-01',
      author: 'Vikram Deshmukh',
      city: 'Bengaluru',
      rating: 5,
      verified: true,
      date: '2026-12-18',
      title: 'Whisper-quiet ANC on flights',
      text: 'Battery easily lasted my entire round-trip week without charging. The slate-blue anodized finish feels far above its price bracket.'
    },
    {
      id: 'r-3',
      productId: 'prod-beauty-01',
      author: 'Nisha Patel',
      city: 'Mumbai',
      rating: 5,
      verified: true,
      date: '2026-12-15',
      title: 'Zero irritation on sensitive skin',
      text: 'Finally a fragrance-free trio that actually hydrates without greasiness. Clean packaging and super fast delivery.'
    },
    {
      id: 'r-4',
      productId: 'prod-home-04',
      author: 'Karthik Raj',
      city: 'Coimbatore',
      rating: 5,
      verified: true,
      date: '2026-12-11',
      title: 'Calm soft-blue dinnerware',
      text: 'The matte glaze plates arrived double-boxed with zero chips. Every dish looks restaurant-styled on them.'
    },
    {
      id: 'r-5',
      productId: 'prod-groc-01',
      author: 'Aisha Rahman',
      city: 'Hyderabad',
      rating: 5,
      verified: true,
      date: '2026-12-09',
      title: 'Noticeably fresh roast date',
      text: 'Rich cocoa aroma the moment I opened the valve pouch. Smooth enough to drink black every morning.'
    },
    {
      id: 'r-6',
      productId: 'prod-sport-01',
      author: 'Aditya Verma',
      city: 'Pune',
      rating: 5,
      verified: true,
      date: '2026-12-05',
      title: 'Ice stayed solid overnight',
      text: 'Zero sweating inside my commuter backpack and the matte coat still looks brand new after two weeks at the gym.'
    }
  ];

  const FAQS = [
    {
      group: 'Orders & Payments',
      q: 'Which payment methods are supported on PrimeBazaar?',
      a: 'Our checkout UI presents UPI, Debit/Credit Cards, Net Banking and Cash on Delivery options. In this frontend demo build, order placement is simulated and no real payment card data is stored or charged.'
    },
    {
      group: 'Orders & Payments',
      q: 'Can I apply a coupon code after adding items to my cart?',
      a: 'Yes! On the Shopping Cart and Checkout pages you can enter coupon codes like PRIME10, WELCOME200, STYLE15 or FREESHIP. Discounts calculate immediately once minimum order conditions are met.'
    },
    {
      group: 'Shipping & Delivery',
      q: 'How long does shipping take and when is it free?',
      a: 'Orders above ₹1,499 qualify for free standard shipping (3–5 business days). Express next-day delivery is available during checkout on supported metro PIN codes.'
    },
    {
      group: 'Returns & Refunds',
      q: 'What is your return and size-exchange policy?',
      a: 'Eligible fashion items include free 30-day size exchanges and returns. Electronics, beauty (unopened/sealed) and home decor support 14-day return requests from the Customer Account dashboard.'
    },
    {
      group: 'Product & AI Fitting Room',
      q: 'Which products have the AI Fitting Room feature?',
      a: 'Per PrimeBazaar specifications, the AI Fitting Room is exclusively enabled for eligible Fashion & Clothing outfit products. Electronics, Beauty, Home, Grocery and non-outfit Sports items display only the standard product-detail layout.'
    },
    {
      group: 'Product & AI Fitting Room',
      q: 'Does the AI Fitting Room send my photo to an external server?',
      a: 'No. This interactive UI prototype runs strictly inside your browser. Optional local photo previews stay on your device only after explicit consent and are never uploaded — ready to connect cleanly to an approved try-on API in production.'
    },
    {
      group: 'Product & Warranty',
      q: 'Are electronics covered under manufacturer warranty?',
      a: 'Yes, all electronics & gadgets come with a standard 1-year official warranty against manufacturing defects. Download your invoice from Order Confirmation or My Account for warranty claims.'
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
