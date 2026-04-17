const storageKeys = {
  cart: "novacart-cart",
  wishlist: "novacart-wishlist",
};

const products = [
  {
    id: "p1",
    name: "RegalView QLED Smart TV",
    category: "Electronics",
    price: 52999,
    originalPrice: 68999,
    rating: 4.8,
    reviews: 1842,
    delivery: "Tomorrow",
    stock: "In stock",
    highlight: "Premium entertainment launch offer",
    description:
      "Cinema-scale 4K QLED TV with Dolby audio, smart voice controls, and a premium bezel-light design for standout living rooms.",
    imageSrc: "./premium_photo.avif",
    imageAlt: "Premium featured electronic product for NovaCart hero section",
    featured: "hero",
    gradient: "linear-gradient(160deg, #1e82ff, #12336d)",
  },
  {
    id: "p2",
    name: "Velocity X Pro Laptop",
    category: "Electronics",
    price: 74999,
    originalPrice: 92999,
    rating: 4.7,
    reviews: 1264,
    delivery: "Tomorrow",
    stock: "Few left",
    highlight: "Flash deal on premium performance",
    description:
      "Slim high-performance laptop with immersive display, rapid multitasking power, and all-day battery for work and play.",
    imageSrc: "./premium_photo2.avif",
    imageAlt: "Premium featured product for NovaCart flash sale",
    featured: "flash",
    gradient: "linear-gradient(160deg, #0d1d35, #384e73)",
  },
  {
    id: "p3",
    name: "ModeNest Accent Chair",
    category: "Home",
    price: 8999,
    originalPrice: 12499,
    rating: 4.4,
    reviews: 638,
    delivery: "Tomorrow",
    stock: "In stock",
    highlight: "Top-rated living room refresh",
    description:
      "Statement accent seating with plush comfort, designer lines, and a premium finish made for contemporary interiors.",
    imageSrc: "./photo.avif",
    imageAlt: "Modern home furnishing product card image",
    gradient: "linear-gradient(160deg, #7e5d45, #d7b08d)",
  },
  {
    id: "p4",
    name: "UrbanStride Sneaker Edit",
    category: "Fashion",
    price: 2699,
    originalPrice: 3999,
    rating: 4.5,
    reviews: 902,
    delivery: "Today",
    stock: "In stock",
    highlight: "Street style favorite this week",
    description:
      "Bold everyday sneakers with soft cushioning, lightweight comfort, and an easy match for casual wardrobes.",
    imageSrc: "./photo1.avif",
    imageAlt: "Fashion footwear product card image",
    gradient: "linear-gradient(160deg, #2e3c55, #9aa6bb)",
  },
  {
    id: "p5",
    name: "ChefMaster Air Fryer Pro",
    category: "Appliances",
    price: 6299,
    originalPrice: 8799,
    rating: 4.6,
    reviews: 1437,
    delivery: "Tomorrow",
    stock: "In stock",
    highlight: "Kitchen upgrade deal",
    description:
      "Digital air fryer with crisp-cook presets, large basket capacity, and energy-saving performance for modern kitchens.",
    imageSrc: "./photo2.avif",
    imageAlt: "Small appliance product card image",
    gradient: "linear-gradient(160deg, #ff8b39, #d74718)",
  },
  {
    id: "p6",
    name: "GlowMist Beauty Ritual Kit",
    category: "Beauty",
    price: 1599,
    originalPrice: 2499,
    rating: 4.3,
    reviews: 511,
    delivery: "Today",
    stock: "Limited units",
    highlight: "Beauty combo on special offer",
    description:
      "Curated skincare set with cleanser, serum, and hydration essentials for a polished day-to-night self-care routine.",
    imageSrc: "./photo3.avif",
    imageAlt: "Beauty and skincare product card image",
    featured: "mini",
    gradient: "linear-gradient(160deg, #ffb1c5, #ff6f91)",
  },
  {
    id: "p7",
    name: "NeoSound Wireless Earbuds",
    category: "Electronics",
    price: 4799,
    originalPrice: 6999,
    rating: 4.6,
    reviews: 1544,
    delivery: "Today",
    stock: "In stock",
    highlight: "Audio best seller with fast pairing",
    description:
      "True wireless earbuds with clear calls, punchy bass, and all-day comfort for streaming, gaming, and travel.",
    imageSrc: "./photo4.avif",
    imageAlt: "Wireless audio product card image",
    gradient: "linear-gradient(160deg, #11315d, #0f6cc6)",
  },
  {
    id: "p8",
    name: "Harvest Pantry Saver Pack",
    category: "Grocery",
    price: 999,
    originalPrice: 1399,
    rating: 4.4,
    reviews: 728,
    delivery: "Today",
    stock: "Fresh stock",
    highlight: "Everyday grocery value combo",
    description:
      "Essential pantry bundle with staple ingredients and kitchen favorites designed for quick household restocking.",
    imageSrc: "./photo5.avif",
    imageAlt: "Grocery combo product card image",
    gradient: "linear-gradient(160deg, #45a645, #1f6d3b)",
  },
  {
    id: "p9",
    name: "CloudRest Premium Sheet Set",
    category: "Home",
    price: 1999,
    originalPrice: 2899,
    rating: 4.4,
    reviews: 812,
    delivery: "2 days",
    stock: "In stock",
    highlight: "Soft-touch bedroom essential",
    description:
      "Breathable premium bedding set with soft fabric finish and easy-care comfort for a cleaner, cozier room setup.",
    imageSrc: "./photo6.avif",
    imageAlt: "Home linen product card image",
    featured: "mini",
    gradient: "linear-gradient(160deg, #6cb7ff, #7de4cf)",
  },
  {
    id: "p10",
    name: "MetroDial AMOLED Smartwatch",
    category: "Electronics",
    price: 3499,
    originalPrice: 5599,
    rating: 4.5,
    reviews: 1678,
    delivery: "Today",
    stock: "In stock",
    highlight: "Fitness tracking and calling support",
    description:
      "AMOLED smartwatch with wellness tracking, Bluetooth calling, and an all-day battery in a sleek everyday design.",
    imageSrc: "./photo7.avif",
    imageAlt: "Smartwatch product card image",
    gradient: "linear-gradient(160deg, #102442, #1a85ff)",
  },
  {
    id: "p11",
    name: "Denim District Jacket",
    category: "Fashion",
    price: 2299,
    originalPrice: 3699,
    rating: 4.6,
    reviews: 844,
    delivery: "Tomorrow",
    stock: "Few left",
    highlight: "Layering favorite for daily wear",
    description:
      "Classic denim outerwear with a clean silhouette, soft structure, and reliable comfort for casual styling.",
    imageSrc: "./photo8.avif",
    imageAlt: "Fashion apparel product card image",
    gradient: "linear-gradient(160deg, #355a9b, #14294f)",
  },
];

const categoryConfig = [
  {
    id: "All",
    label: "All products",
    description: "A cross-store mix of trending picks, daily needs, and best-value essentials.",
    icon: "A",
    color: "#1b84ff",
  },
  {
    id: "Electronics",
    label: "Electronics",
    description: "Phones, wearables, accessories, and audio products with bank offers and fast shipping.",
    icon: "E",
    color: "#0f6ee9",
  },
  {
    id: "Fashion",
    label: "Fashion",
    description: "Everyday style, footwear, and standout wardrobe upgrades for men and women.",
    icon: "F",
    color: "#ff7a18",
  },
  {
    id: "Home",
    label: "Home",
    description: "Furniture, decor, lighting, and comfort picks for a cleaner and smarter space.",
    icon: "H",
    color: "#14a0a5",
  },
  {
    id: "Appliances",
    label: "Appliances",
    description: "Small kitchen and home appliances designed for quicker routines and better value.",
    icon: "P",
    color: "#0d2240",
  },
  {
    id: "Beauty",
    label: "Beauty",
    description: "Curated skincare and self-care items that are trending with repeat buyers.",
    icon: "B",
    color: "#f45d87",
  },
  {
    id: "Grocery",
    label: "Grocery",
    description: "Fresh and fast essentials for the kitchen, stocked with everyday convenience in mind.",
    icon: "G",
    color: "#21a55a",
  },
];

const heroPanel = document.querySelector(".hero-panel");
const heroProduct = products.find((product) => product.featured === "hero") || products[0];
const flashProduct = products.find((product) => product.featured === "flash") || products[1];
const flashDeals = [
  flashProduct,
  ...products
    .filter((product) => product.id !== heroProduct.id && product.id !== flashProduct.id)
    .slice(0, 5),
];

const searchForm = document.querySelector(".search-bar");
const searchInput = document.querySelector("#site-search");
const categoryGrid = document.querySelector("[data-category-grid]");
const dealGrid = document.querySelector("[data-deal-grid]");
const productGrid = document.querySelector("[data-product-grid]");
const filterChips = document.querySelector("[data-filter-chips]");
const resultsCount = document.querySelector("[data-results-count]");
const cartCount = document.querySelector("[data-cart-count]");
const wishlistCount = document.querySelector("[data-wishlist-count]");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const wishlistDrawer = document.querySelector("[data-wishlist-drawer]");
const cartItems = document.querySelector("[data-cart-items]");
const wishlistItems = document.querySelector("[data-wishlist-items]");
const cartSubtotal = document.querySelector("[data-cart-subtotal]");
const cartShipping = document.querySelector("[data-cart-shipping]");
const cartTotal = document.querySelector("[data-cart-total]");
const backdrop = document.querySelector("[data-backdrop]");
const quickView = document.querySelector("[data-quick-view]");
const quickViewContent = document.querySelector("[data-quick-view-content]");
const navToggle = document.querySelector(".nav-toggle");
const siteHeader = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const revealItems = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

let activeCategory = "All";
let searchQuery = "";
let cart = loadState(storageKeys.cart, []);
let wishlist = loadState(storageKeys.wishlist, []);

function loadState(key, fallback) {
  try {
    const saved = window.localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function formatPrice(value) {
  return currency.format(value).replace("?", "Rs. ");
}

function getFilteredProducts() {
  return products.filter((product) => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesQuery =
      normalizedQuery.length === 0 ||
      `${product.name} ${product.category} ${product.highlight}`
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
}

function getProductById(productId) {
  return products.find((product) => product.id === productId);
}

function getDiscountPercent(product) {
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
}

function createVisualMarkup(product, badgeText) {
  return `
    <div class="visual-badge">${badgeText}</div>
    <img
      class="visual-image"
      src="${product.imageSrc}"
      alt="${product.imageAlt}"
      loading="lazy"
      decoding="async"
    />
  `;
}

function renderHeroFeature() {
  if (!heroPanel || !heroProduct) {
    return;
  }

  const miniProducts = products.filter((product) => product.featured === "mini").slice(0, 2);

  heroPanel.innerHTML = `
    <div class="hero-panel-top">
      <p class="panel-label">Deal of the day</p>
      <span class="deal-badge">Save ${getDiscountPercent(heroProduct)}%</span>
    </div>
    <div class="hero-product-card">
      <div class="hero-product-media">
        <img
          src="${heroProduct.imageSrc}"
          alt="${heroProduct.imageAlt}"
          loading="eager"
          decoding="async"
        />
      </div>
      <div class="hero-panel-copy">
        <h2>${heroProduct.name}</h2>
        <p>${heroProduct.description}</p>
      </div>
    </div>

    <div class="hero-offer-grid">
      <div class="offer-card orange">
        <span>Launch price</span>
        <strong>${formatPrice(heroProduct.price)}</strong>
      </div>
      <div class="offer-card blue">
        <span>Regular price</span>
        <strong>${formatPrice(heroProduct.originalPrice)}</strong>
      </div>
      <div class="offer-card dark">
        <span>Delivery</span>
        <strong>${heroProduct.delivery}</strong>
      </div>
    </div>

    <div class="hero-mini-products">
      ${miniProducts
        .map(
          (product) => `
            <article>
              <img
                class="hero-mini-image"
                src="${product.imageSrc}"
                alt="${product.imageAlt}"
                loading="lazy"
                decoding="async"
              />
              <div>
                <strong>${product.name}</strong>
                <small>${product.highlight}</small>
              </div>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function renderCategories() {
  categoryGrid.innerHTML = categoryConfig
    .map((category) => {
      const matchingCount =
        category.id === "All"
          ? products.length
          : products.filter((product) => product.category === category.id).length;

      return `
        <article class="category-card" style="color: ${category.color}" data-category-card="${category.id}">
          <span style="background: ${category.color}">${category.icon}</span>
          <h3>${category.label}</h3>
          <p>${category.description}</p>
          <strong>${matchingCount} products live</strong>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll("[data-category-card]").forEach((card) => {
    card.addEventListener("click", () => {
      activeCategory = card.dataset.categoryCard;
      renderFilterChips();
      renderProducts();
      document.querySelector("#catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderDeals() {
  dealGrid.innerHTML = flashDeals
    .map(
      (product) => `
        <article class="deal-card">
          <div class="deal-visual" style="background: ${product.gradient}">
            ${createVisualMarkup(product, product.highlight)}
          </div>
          <div class="deal-copy">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="price-line">
              <strong>${formatPrice(product.price)}</strong>
              <span>${formatPrice(product.originalPrice)}</span>
            </div>
            <div class="deal-meta">
              <span>${product.category}</span>
              <span>${product.delivery} delivery</span>
              <span>${product.rating} rating</span>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderFilterChips() {
  filterChips.innerHTML = categoryConfig
    .map(
      (category) => `
        <button
          class="chip-button ${category.id === activeCategory ? "is-active" : ""}"
          type="button"
          data-filter-chip="${category.id}"
        >
          ${category.label}
        </button>
      `
    )
    .join("");

  document.querySelectorAll("[data-filter-chip]").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeCategory = chip.dataset.filterChip;
      renderFilterChips();
      renderProducts();
    });
  });
}

function wireProductActions() {
  document.querySelectorAll("[data-add-cart]").forEach((button) => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.addCart);
      openDrawer(cartDrawer);
    });
  });

  document.querySelectorAll("[data-toggle-wishlist]").forEach((button) => {
    button.addEventListener("click", () => toggleWishlist(button.dataset.toggleWishlist));
  });

  document.querySelectorAll("[data-quick-view]").forEach((button) => {
    button.addEventListener("click", () => openQuickView(button.dataset.quickView));
  });
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();
  resultsCount.textContent = String(filteredProducts.length);

  if (!filteredProducts.length) {
    productGrid.innerHTML = `
      <div class="empty-state">
        <h3>No products matched your search.</h3>
        <p>Try another keyword or switch back to a broader category filter.</p>
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filteredProducts
    .map((product) => {
      const isWishlisted = wishlist.includes(product.id);
      return `
        <article class="product-card">
          <div class="product-visual" style="background: ${product.gradient}">
            ${createVisualMarkup(product, product.highlight)}
          </div>
          <div class="product-copy">
            <div class="product-card-head">
              <span class="category-pill">${product.category}</span>
              <span class="rating-pill">${product.rating} / 5</span>
            </div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="price-line">
              <strong>${formatPrice(product.price)}</strong>
              <span>${formatPrice(product.originalPrice)}</span>
            </div>
            <div class="product-meta">
              <span>${product.reviews.toLocaleString("en-IN")} reviews</span>
              <span>${product.delivery} delivery</span>
              <span class="stock-pill">${product.stock}</span>
            </div>
            <div class="product-actions">
              <button class="button button-primary" type="button" data-add-cart="${product.id}">
                Add to cart
              </button>
              <button
                class="action-secondary ${isWishlisted ? "is-active" : ""}"
                type="button"
                data-toggle-wishlist="${product.id}"
              >
                ${isWishlisted ? "Saved" : "Wishlist"}
              </button>
            </div>
            <div class="product-actions">
              <button class="action-secondary" type="button" data-quick-view="${product.id}">
                Quick view
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  wireProductActions();
}

function addToCart(productId) {
  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveState(storageKeys.cart, cart);
  renderCart();
}

function updateCartQuantity(productId, change) {
  cart = cart
    .map((item) =>
      item.id === productId ? { ...item, quantity: Math.max(0, item.quantity + change) } : item
    )
    .filter((item) => item.quantity > 0);

  saveState(storageKeys.cart, cart);
  renderCart();
}

function toggleWishlist(productId) {
  wishlist = wishlist.includes(productId)
    ? wishlist.filter((id) => id !== productId)
    : [...wishlist, productId];

  saveState(storageKeys.wishlist, wishlist);
  renderWishlist();
  renderProducts();
}

function renderCart() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = String(itemCount);

  if (!cart.length) {
    cartItems.innerHTML = `
      <div class="empty-state">
        <h3>Your cart is empty.</h3>
        <p>Add a few products to see totals, delivery costs, and checkout details here.</p>
      </div>
    `;
    cartSubtotal.textContent = formatPrice(0);
    cartShipping.textContent = formatPrice(0);
    cartTotal.textContent = formatPrice(0);
    return;
  }

  const detailedItems = cart
    .map((item) => ({
      ...item,
      product: getProductById(item.id),
    }))
    .filter((item) => item.product);

  const subtotal = detailedItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;

  cartItems.innerHTML = detailedItems
    .map(
      ({ product, quantity }) => `
        <article class="drawer-card">
          <div class="cart-row">
            <div>
              <h3>${product.name}</h3>
              <p>${product.category} | ${product.delivery} delivery</p>
            </div>
            <strong>${formatPrice(product.price * quantity)}</strong>
          </div>
          <div class="cart-line">
            <button class="icon-button" type="button" data-cart-change="${product.id}" data-delta="-1">-</button>
            <span>Qty ${quantity}</span>
            <button class="icon-button" type="button" data-cart-change="${product.id}" data-delta="1">+</button>
          </div>
        </article>
      `
    )
    .join("");

  cartSubtotal.textContent = formatPrice(subtotal);
  cartShipping.textContent = formatPrice(shipping);
  cartTotal.textContent = formatPrice(total);

  document.querySelectorAll("[data-cart-change]").forEach((button) => {
    button.addEventListener("click", () => {
      updateCartQuantity(button.dataset.cartChange, Number(button.dataset.delta));
    });
  });
}

function renderWishlist() {
  wishlistCount.textContent = String(wishlist.length);

  if (!wishlist.length) {
    wishlistItems.innerHTML = `
      <div class="empty-state">
        <h3>No saved items yet.</h3>
        <p>Use the wishlist button on any product card to keep favorites within reach.</p>
      </div>
    `;
    return;
  }

  const wishlistedProducts = wishlist
    .map((productId) => getProductById(productId))
    .filter(Boolean);

  wishlistItems.innerHTML = wishlistedProducts
    .map(
      (product) => `
        <article class="drawer-card">
          <div class="cart-row">
            <div>
              <h3>${product.name}</h3>
              <p>${product.category} | ${product.highlight}</p>
            </div>
            <strong>${formatPrice(product.price)}</strong>
          </div>
          <div class="product-actions">
            <button class="button button-primary" type="button" data-add-cart="${product.id}">
              Add to cart
            </button>
            <button class="action-secondary is-active" type="button" data-toggle-wishlist="${product.id}">
              Remove
            </button>
          </div>
        </article>
      `
    )
    .join("");

  wishlistItems.querySelectorAll("[data-add-cart]").forEach((button) => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.addCart);
      openDrawer(cartDrawer);
    });
  });

  wishlistItems.querySelectorAll("[data-toggle-wishlist]").forEach((button) => {
    button.addEventListener("click", () => toggleWishlist(button.dataset.toggleWishlist));
  });
}

function openDrawer(drawer) {
  closeDrawers();
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.hidden = false;
  document.body.classList.add("drawer-open");
}

function closeDrawers() {
  [cartDrawer, wishlistDrawer].forEach((drawer) => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  });

  if (!quickView.open) {
    backdrop.hidden = true;
    document.body.classList.remove("drawer-open");
  }
}

function openQuickView(productId) {
  const product = getProductById(productId);
  if (!product) {
    return;
  }

  const isWishlisted = wishlist.includes(product.id);

  quickViewContent.innerHTML = `
    <div class="quick-view-visual" style="background: ${product.gradient}">
      ${createVisualMarkup(product, product.highlight)}
    </div>
    <div class="quick-view-copy">
      <span class="category-pill">${product.category}</span>
      <h2>${product.name}</h2>
      <p>${product.description}</p>
      <div class="quick-meta">
        <span class="rating-pill">${product.rating} / 5</span>
        <span>${product.reviews.toLocaleString("en-IN")} reviews</span>
        <span class="stock-pill">${product.stock}</span>
      </div>
      <div class="quick-price">
        <strong>${formatPrice(product.price)}</strong>
        <span>${formatPrice(product.originalPrice)}</span>
      </div>
      <p>${product.delivery} delivery available. ${product.highlight} and secure checkout supported.</p>
      <div class="quick-actions">
        <button class="button button-primary" type="button" data-quick-add-cart="${product.id}">
          Add to cart
        </button>
        <button
          class="action-secondary ${isWishlisted ? "is-active" : ""}"
          type="button"
          data-toggle-wishlist="${product.id}"
        >
          ${isWishlisted ? "Saved to wishlist" : "Save to wishlist"}
        </button>
      </div>
    </div>
  `;

  if (!quickView.open) {
    quickView.showModal();
  }

  backdrop.hidden = false;
  document.body.classList.add("drawer-open");

  quickViewContent.querySelector("[data-quick-add-cart]")?.addEventListener("click", () => {
    addToCart(product.id);
    quickView.close();
    openDrawer(cartDrawer);
  });

  quickViewContent.querySelector("[data-toggle-wishlist]")?.addEventListener("click", () => {
    toggleWishlist(product.id);
    openQuickView(product.id);
  });
}

function closeQuickView() {
  if (quickView.open) {
    quickView.close();
  }

  if (!cartDrawer.classList.contains("is-open") && !wishlistDrawer.classList.contains("is-open")) {
    backdrop.hidden = true;
    document.body.classList.remove("drawer-open");
  }
}

function initializeCountdown() {
  const dayLabel = document.querySelector("[data-days]");
  const hourLabel = document.querySelector("[data-hours]");
  const minuteLabel = document.querySelector("[data-minutes]");
  const secondLabel = document.querySelector("[data-seconds]");
  const saleDeadline = Date.now() + 1000 * 60 * 60 * 36;

  const tick = () => {
    const difference = Math.max(0, saleDeadline - Date.now());
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    dayLabel.textContent = String(days).padStart(2, "0");
    hourLabel.textContent = String(hours).padStart(2, "0");
    minuteLabel.textContent = String(minutes).padStart(2, "0");
    secondLabel.textContent = String(seconds).padStart(2, "0");
  };

  tick();
  window.setInterval(tick, 1000);
}

function initializeNavigation() {
  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteHeader.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      siteHeader.classList.remove("nav-open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  if (!sections.length) {
    return;
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visibleSection) {
        return;
      }

      navLinks.forEach((link) => {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === `#${visibleSection.target.id}`
        );
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

function initializeReveal() {
  if (prefersReducedMotion.matches) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

function initializeSearch() {
  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    searchQuery = searchInput.value;
    renderProducts();
    document.querySelector("#catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  searchInput?.addEventListener("input", () => {
    searchQuery = searchInput.value;
    renderProducts();
  });
}

function initializeDrawers() {
  document.querySelector("[data-open-cart]")?.addEventListener("click", () => openDrawer(cartDrawer));
  document
    .querySelector("[data-open-wishlist]")
    ?.addEventListener("click", () => openDrawer(wishlistDrawer));
  document.querySelector("[data-close-cart]")?.addEventListener("click", closeDrawers);
  document.querySelector("[data-close-wishlist]")?.addEventListener("click", closeDrawers);
  document.querySelector("[data-close-quick-view]")?.addEventListener("click", closeQuickView);
  backdrop?.addEventListener("click", () => {
    closeDrawers();
    closeQuickView();
  });
  quickView?.addEventListener("close", closeQuickView);
}

function init() {
  renderHeroFeature();
  renderCategories();
  renderDeals();
  renderFilterChips();
  renderProducts();
  renderCart();
  renderWishlist();
  initializeCountdown();
  initializeNavigation();
  initializeReveal();
  initializeSearch();
  initializeDrawers();
}

init();
