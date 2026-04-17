const NovaCartData = (() => {
  const storageKeys = {
    products: "novacart-products",
    cart: "novacart-cart",
    wishlist: "novacart-wishlist",
  };

  const categoryMeta = {
    Electronics: {
      label: "Electronics",
      description: "Smart devices, audio, TVs, laptops, and connected gear with strong deal value.",
      icon: "E",
      color: "#0f6ee9",
    },
    Fashion: {
      label: "Fashion",
      description: "Wardrobe updates, sneakers, jackets, and everyday accessories with trend-first appeal.",
      icon: "F",
      color: "#ff7a18",
    },
    Beauty: {
      label: "Beauty",
      description: "Skincare, self-care, makeup, and personal care bundles trending with repeat buyers.",
      icon: "B",
      color: "#f45d87",
    },
    Appliances: {
      label: "Appliances",
      description: "Kitchen and home appliances designed to save time and lift the daily routine.",
      icon: "P",
      color: "#0d2240",
    },
    Grocery: {
      label: "Grocery",
      description: "Pantry staples, daily essentials, and quick home restocks in one dependable aisle.",
      icon: "G",
      color: "#21a55a",
    },
  };

  const defaultProducts = [
    {
      id: "electronics-1",
      name: "NeoPods Sound Edition",
      category: "Electronics",
      price: 4999,
      originalPrice: 7999,
      rating: 4.4,
      reviews: 1268,
      delivery: "Today",
      stock: "In stock",
      highlight: "Fast pairing audio favorite",
      description:
        "Wireless earbuds with rich bass, low-latency performance, and a pocket-ready charging case for daily listening.",
      imageSrc: "./electronics1.jpg",
      imageAlt: "Electronics product image for wireless audio category",
      featured: "none",
      gradient: "linear-gradient(160deg, #1d2f55, #507fca)",
    },
    {
      id: "electronics-2",
      name: "RegalView UHD TV",
      category: "Electronics",
      price: 46999,
      originalPrice: 62999,
      rating: 4.7,
      reviews: 2114,
      delivery: "Tomorrow",
      stock: "In stock",
      highlight: "Living room upgrade deal",
      description:
        "Ultra HD smart television with vivid contrast, immersive sound, and a slim-edge design for modern entertainment setups.",
      imageSrc: "./tv.webp",
      imageAlt: "Electronics product image for smart TV",
      featured: "none",
      gradient: "linear-gradient(160deg, #1a6ce8, #102442)",
    },
    {
      id: "electronics-3",
      name: "AeroBook Creator Pro",
      category: "Electronics",
      price: 72999,
      originalPrice: 91999,
      rating: 4.8,
      reviews: 1782,
      delivery: "Tomorrow",
      stock: "Few left",
      highlight: "Premium productivity launch offer",
      description:
        "High-performance laptop with a crisp display, fast multitasking power, and premium build quality for work and creative flow.",
      imageSrc: "./laptop.webp",
      imageAlt: "Featured premium laptop product image",
      featured: "hero",
      gradient: "linear-gradient(160deg, #0d1d35, #305b9f)",
    },
    {
      id: "electronics-4",
      name: "PixelRush 5G Phone",
      category: "Electronics",
      price: 29999,
      originalPrice: 37999,
      rating: 4.6,
      reviews: 3420,
      delivery: "Today",
      stock: "In stock",
      highlight: "Flash deal on 5G performance",
      description:
        "Power-packed smartphone with sharp camera output, long battery life, and fluid everyday speed for heavy mobile users.",
      imageSrc: "./Google-Pixel-10-Pro-5G-.webp",
      imageAlt: "Featured smartphone product image",
      featured: "flash",
      gradient: "linear-gradient(160deg, #15366d, #1b84ff)",
    },
    {
      id: "electronics-5",
      name: "HaloFit AMOLED Watch",
      category: "Electronics",
      price: 3499,
      originalPrice: 5599,
      rating: 4.5,
      reviews: 1542,
      delivery: "Today",
      stock: "In stock",
      highlight: "Fitness tracking and calling support",
      description:
        "AMOLED smartwatch with health insights, Bluetooth calling, and a battery built to keep up with busy days.",
      imageSrc: "./electronics2.avif",
      imageAlt: "Electronics product image for smartwatch",
      featured: "none",
      gradient: "linear-gradient(160deg, #101c30, #2f6ec7)",
    },
    {
      id: "fashion-1",
      name: "LuxeCarry Studio Tote",
      category: "Fashion",
      price: 2299,
      originalPrice: 3599,
      rating: 4.5,
      reviews: 812,
      delivery: "Tomorrow",
      stock: "In stock",
      highlight: "Weekend style favorite",
      description:
        "Structured carry bag with premium finish, roomy compartments, and a polished silhouette for daily styling.",
      imageSrc: "./fashion1.avif",
      imageAlt: "Fashion product image for premium tote bag",
      featured: "none",
      gradient: "linear-gradient(160deg, #8a5b36, #d3a370)",
    },
    {
      id: "fashion-2",
      name: "StreetForm Denim Jacket",
      category: "Fashion",
      price: 2399,
      originalPrice: 3899,
      rating: 4.6,
      reviews: 1064,
      delivery: "Tomorrow",
      stock: "Few left",
      highlight: "Layering staple for daily wear",
      description:
        "Classic denim outerwear with clean structure, easy comfort, and a versatile fit that works across seasons.",
      imageSrc: "./images.jpg",
      imageAlt: "Fashion product image for denim jacket",
      featured: "none",
      gradient: "linear-gradient(160deg, #284276, #6c8bc8)",
    },
    {
      id: "fashion-3",
      name: "CloudStep Runner Sneakers",
      category: "Fashion",
      price: 2799,
      originalPrice: 4299,
      rating: 4.4,
      reviews: 1888,
      delivery: "Today",
      stock: "In stock",
      highlight: "Top-rated sneaker drop",
      description:
        "Comfort-first sneakers with cushioned support, breathable build, and a versatile look for on-the-go movement.",
      imageSrc: "./fashion5.avif",
      imageAlt: "Fashion product image for sneakers",
      featured: "none",
      gradient: "linear-gradient(160deg, #232f48, #7a93c6)",
    },
    {
      id: "fashion-4",
      name: "MetroLine Everyday Shirt",
      category: "Fashion",
      price: 1499,
      originalPrice: 2299,
      rating: 4.3,
      reviews: 632,
      delivery: "Tomorrow",
      stock: "In stock",
      highlight: "Sharp casual wardrobe pick",
      description:
        "Tailored everyday shirt with a clean finish, lightweight comfort, and easy styling for work or outings.",
      imageSrc: "./fashion2.avif",
      imageAlt: "Fashion product image for everyday apparel",
      featured: "none",
      gradient: "linear-gradient(160deg, #2a3550, #9d6e53)",
    },
    {
      id: "fashion-5",
      name: "UrbanLayer Relaxed Hoodie",
      category: "Fashion",
      price: 1899,
      originalPrice: 2799,
      rating: 4.5,
      reviews: 944,
      delivery: "Tomorrow",
      stock: "In stock",
      highlight: "Comfortwear best seller",
      description:
        "Soft hoodie with relaxed styling, premium fabric feel, and a versatile street-ready shape for everyday comfort.",
      imageSrc: "./hoodie.webp",
      imageAlt: "Fashion product image for casual hoodie",
      featured: "none",
      gradient: "linear-gradient(160deg, #50545a, #9c8474)",
    },
    {
      id: "beauty-1",
      name: "GlowCanvas Skincare Ritual",
      category: "Beauty",
      price: 1699,
      originalPrice: 2599,
      rating: 4.5,
      reviews: 1235,
      delivery: "Today",
      stock: "Limited units",
      highlight: "Beauty routine starter pick",
      description:
        "Complete skincare combo with cleanser, serum, and hydration care for a smooth, balanced daily routine.",
      imageSrc: "./beauty4.avif",
      imageAlt: "Beauty product image for skincare set",
      featured: "mini",
      gradient: "linear-gradient(160deg, #ff8daf, #ffc7d6)",
    },
    {
      id: "beauty-2",
      name: "VelvetBloom Lip Collection",
      category: "Beauty",
      price: 899,
      originalPrice: 1499,
      rating: 4.4,
      reviews: 986,
      delivery: "Today",
      stock: "In stock",
      highlight: "Trending beauty color edit",
      description:
        "Soft matte lip set with smooth application, long-wear finish, and everyday shades designed for easy styling.",
      imageSrc: "./beauty3.avif",
      imageAlt: "Beauty product image for makeup collection",
      featured: "none",
      gradient: "linear-gradient(160deg, #ee6188, #ffb3c6)",
    },
    {
      id: "beauty-3",
      name: "PureMist Body Care Kit",
      category: "Beauty",
      price: 1299,
      originalPrice: 1999,
      rating: 4.2,
      reviews: 548,
      delivery: "Tomorrow",
      stock: "In stock",
      highlight: "Self-care value combo",
      description:
        "Body care essentials curated for fresh mornings, smooth skin, and an easy personal care routine through the week.",
      imageSrc: "./beauty1.avif",
      imageAlt: "Beauty product image for personal care bundle",
      featured: "none",
      gradient: "linear-gradient(160deg, #f490a4, #ffd4dd)",
    },
    {
      id: "beauty-4",
      name: "SilkPress Hair Styling Tool",
      category: "Beauty",
      price: 2199,
      originalPrice: 3299,
      rating: 4.3,
      reviews: 714,
      delivery: "Tomorrow",
      stock: "In stock",
      highlight: "Salon-like finish at home",
      description:
        "Compact styling tool with quick heat-up and smooth control for polished daily looks without the salon wait.",
      imageSrc: "./beauty2.avif",
      imageAlt: "Beauty product image for styling tool",
      featured: "none",
      gradient: "linear-gradient(160deg, #e86078, #ffb8c8)",
    },
    {
      id: "beauty-5",
      name: "RadiantSkin Care Stack",
      category: "Beauty",
      price: 1499,
      originalPrice: 2399,
      rating: 4.4,
      reviews: 804,
      delivery: "Today",
      stock: "Limited units",
      highlight: "Glow-focused skin bundle",
      description:
        "Skin-first care set built around cleansing, repair, and everyday glow with textures that feel light and fresh.",
      imageSrc: "./skincare.jpg",
      imageAlt: "Beauty product image for skincare bundle",
      featured: "none",
      gradient: "linear-gradient(160deg, #ff98b0, #ffd4dd)",
    },
    {
      id: "appliances-1",
      name: "CrispChef Air Fryer",
      category: "Appliances",
      price: 6299,
      originalPrice: 8999,
      rating: 4.6,
      reviews: 1412,
      delivery: "Tomorrow",
      stock: "In stock",
      highlight: "Kitchen upgrade best seller",
      description:
        "Digital air fryer with crisp cooking presets, spacious basket capacity, and a quick-clean finish for busy kitchens.",
      imageSrc: "./Appliences2.avif",
      imageAlt: "Appliance product image for air fryer",
      featured: "none",
      gradient: "linear-gradient(160deg, #ff9042, #cb4d20)",
    },
    {
      id: "appliances-2",
      name: "BlendPro Mixer Station",
      category: "Appliances",
      price: 3599,
      originalPrice: 5499,
      rating: 4.4,
      reviews: 1108,
      delivery: "Tomorrow",
      stock: "In stock",
      highlight: "Fast prep kitchen essential",
      description:
        "Multi-use mixer system for smoothies, spice blends, and daily prep with reliable performance and compact storage.",
      imageSrc: "./mixi.jpg",
      imageAlt: "Appliance product image for mixer grinder",
      featured: "none",
      gradient: "linear-gradient(160deg, #223b62, #6f90bb)",
    },
    {
      id: "appliances-3",
      name: "SteamEase Garment Press",
      category: "Appliances",
      price: 1899,
      originalPrice: 2799,
      rating: 4.2,
      reviews: 638,
      delivery: "Today",
      stock: "In stock",
      highlight: "Daily wardrobe care helper",
      description:
        "Quick-heat garment care appliance designed for smooth finishing, easy handling, and everyday fabric confidence.",
      imageSrc: "./iron.webp",
      imageAlt: "Appliance product image for garment care",
      featured: "none",
      gradient: "linear-gradient(160deg, #344360, #90a0b7)",
    },
    {
      id: "appliances-4",
      name: "CoolBreeze Desk Fan",
      category: "Appliances",
      price: 1499,
      originalPrice: 2199,
      rating: 4.1,
      reviews: 405,
      delivery: "Tomorrow",
      stock: "In stock",
      highlight: "Compact summer essential",
      description:
        "Personal cooling fan with space-saving design, quiet airflow, and reliable everyday comfort for work corners and bedrooms.",
      imageSrc: "./fan.jpg",
      imageAlt: "Appliance product image for personal fan",
      featured: "none",
      gradient: "linear-gradient(160deg, #3a567f, #98b9d8)",
    },
    {
      id: "appliances-5",
      name: "BrewNest Coffee Maker",
      category: "Appliances",
      price: 4599,
      originalPrice: 6699,
      rating: 4.5,
      reviews: 578,
      delivery: "Tomorrow",
      stock: "Few left",
      highlight: "Morning routine premium pick",
      description:
        "Coffee maker with quick brew control, clean countertop styling, and dependable performance for home cafe moments.",
      imageSrc: "./coffee.webp",
      imageAlt: "Appliance product image for coffee maker",
      featured: "none",
      gradient: "linear-gradient(160deg, #2b2522, #907567)",
    },
    {
      id: "grocery-1",
      name: "Campbell’s Condensed Tomato Soup",
      category: "Grocery",
      price: 899,
      originalPrice: 1299,
      rating: 4.5,
      reviews: 732,
      delivery: "Today",
      stock: "Fresh stock",
      highlight: "Warm, homestyle goodness made simple",
      description:
        "Classic, rich tomato soup with a smooth, comforting taste, easy pantry storage, and quick preparation for everyday warmth and satisfaction.",
      imageSrc: "./Grocery1.avif",
      imageAlt: "Grocery product image for pantry staples combo",
      featured: "mini",
      gradient: "linear-gradient(160deg, #4c9639, #8ec46f)",
    },
    {
      id: "grocery-2",
      name: "Family Breakfast Bundle",
      category: "Grocery",
      price: 749,
      originalPrice: 1099,
      rating: 4.3,
      reviews: 466,
      delivery: "Today",
      stock: "Fresh stock",
      highlight: "Quick morning meal saver",
      description:
        "Breakfast essentials packed for convenience, taste, and easy family mornings with dependable delivery freshness.",
      imageSrc: "./Grocery2.avif",
      imageAlt: "Grocery product image for breakfast pack",
      featured: "none",
      gradient: "linear-gradient(160deg, #5b8030, #b8d37c)",
    },
    {
      id: "grocery-3",
      name: "The Great Jamaican Spicy Ginger Beer",
      category: "Grocery",
      price: 599,
      originalPrice: 899,
      rating: 4.2,
      reviews: 514,
      delivery: "Today",
      stock: "Fresh stock",
      highlight: "Top snack bundle this week",
      description:
        " a bold, non-alcoholic carbonated beverage inspired by traditional Jamaican recipes.",
      imageSrc: "./Grocery3.avif",
      imageAlt: "The Great Jamaican Spicy Ginger Beer",
      featured: "none",
      gradient: "linear-gradient(160deg, #6c8d35, #d2b36b)",
    },
    {
      id: "grocery-4",
      name: "Kariz 100% Natural Orange Juice",
      category: "Grocery",
      price: 1099,
      originalPrice: 1499,
      rating: 4.4,
      reviews: 388,
      delivery: "Tomorrow",
      stock: "Fresh stock",
      highlight: "Pure, fruity refreshment for any time of day",
      description:
        "Refreshing citrus drink made from real oranges, packed with natural flavor and everyday vitality in every sip.",
      imageSrc: "./Grocery4.avif",
      imageAlt: "Grocery product image for kitchen essentials",
      featured: "none",
      gradient: "linear-gradient(160deg, #4d7b2c, #9cc66d)",
    },
    {
      id: "grocery-5",
      name: "Pepsi Zero Sugar",
      category: "Grocery",
      price: 1299,
      originalPrice: 1799,
      rating: 4.5,
      reviews: 623,
      delivery: "Tomorrow",
      stock: "Fresh stock",
      highlight: "All the fizz, none of the compromise",
      description:
        "Bold cola taste with zero sugar and zero calories, delivering the classic Pepsi kick without the guilt.",
      imageSrc: "./Grocery5.avif",
      imageAlt: "Grocery product image for household basket",
      featured: "none",
      gradient: "linear-gradient(160deg, #3c6a2e, #9fd093)",
    },
  ];

  function cloneProducts(products) {
    return products.map((product) => ({ ...product }));
  }

  function sanitizeNumber(value, fallback) {
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }

  function sanitizeString(value, fallback = "") {
    return typeof value === "string" && value.trim() ? value.trim() : fallback;
  }

  function sanitizeFeatured(value) {
    return ["none", "hero", "flash", "mini"].includes(value) ? value : "none";
  }

  function normalizeProduct(product, index = 0) {
    const safeCategory = sanitizeString(product.category, "Electronics");
    const meta = categoryMeta[safeCategory] ? safeCategory : "Electronics";

    return {
      id: sanitizeString(product.id, `product-${Date.now()}-${index}`),
      name: sanitizeString(product.name, `NovaCart Product ${index + 1}`),
      category: meta,
      price: sanitizeNumber(product.price, 999),
      originalPrice: Math.max(
        sanitizeNumber(product.originalPrice, sanitizeNumber(product.price, 999) + 500),
        sanitizeNumber(product.price, 999)
      ),
      rating: Math.min(5, Math.max(1, sanitizeNumber(product.rating, 4.2))),
      reviews: Math.max(0, Math.round(sanitizeNumber(product.reviews, 100))),
      delivery: sanitizeString(product.delivery, "Tomorrow"),
      stock: sanitizeString(product.stock, "In stock"),
      highlight: sanitizeString(product.highlight, "Top marketplace pick"),
      description: sanitizeString(
        product.description,
        "A curated NovaCart product selected for value, visual appeal, and dependable everyday shopping."
      ),
      imageSrc: sanitizeString(product.imageSrc, "./electronics1.avif"),
      imageAlt: sanitizeString(product.imageAlt, "NovaCart product image"),
      featured: sanitizeFeatured(product.featured),
      gradient: sanitizeString(
        product.gradient,
        "linear-gradient(160deg, #15366d, #1b84ff)"
      ),
    };
  }

  function loadState(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState(key, value) {
    window.localStorage.setItem(key, JSON.stringify(value));
  }

  function loadProducts() {
    const saved = loadState(storageKeys.products, null);
    if (!Array.isArray(saved) || !saved.length) {
      return cloneProducts(defaultProducts);
    }

    return saved.map((product, index) => normalizeProduct(product, index));
  }

  function saveProducts(products) {
    const normalized = products.map((product, index) => normalizeProduct(product, index));
    saveState(storageKeys.products, normalized);
    return normalized;
  }

  function resetProducts() {
    const defaults = cloneProducts(defaultProducts);
    saveProducts(defaults);
    return defaults;
  }

  function getCategoryConfig(products = []) {
    const categoriesInUse = new Set(products.map((product) => product.category));
    const categories = Object.entries(categoryMeta)
      .filter(([category]) => categoriesInUse.size === 0 || categoriesInUse.has(category))
      .map(([id, meta]) => ({
        id,
        label: meta.label,
        description: meta.description,
        icon: meta.icon,
        color: meta.color,
      }));

    return [
      {
        id: "All",
        label: "All products",
        description: "A complete storefront mix of premium launches, daily picks, and category favorites.",
        icon: "A",
        color: "#1b84ff",
      },
      ...categories,
    ];
  }

  function generateProductId(name = "product") {
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
      .slice(0, 24);
    return `${slug || "product"}-${Date.now()}`;
  }

  return {
    storageKeys,
    categoryMeta,
    defaultProducts: cloneProducts(defaultProducts),
    loadState,
    saveState,
    loadProducts,
    saveProducts,
    resetProducts,
    getCategoryConfig,
    generateProductId,
    normalizeProduct,
  };
})();

window.NovaCartData = NovaCartData;
