const {
  loadProducts,
  saveProducts,
  resetProducts,
  getCategoryConfig,
  categoryMeta,
  generateProductId,
  normalizeProduct,
} = window.NovaCartData;

const form = document.querySelector("[data-product-form]");
const formTitle = document.querySelector("[data-form-title]");
const submitButton = document.querySelector("[data-submit-button]");
const deleteCurrentButton = document.querySelector("[data-delete-current]");
const clearFormButton = document.querySelector("[data-clear-form]");
const resetProductsButton = document.querySelector("[data-reset-products]");
const imagePreview = document.querySelector("[data-image-preview]");
const productList = document.querySelector("[data-product-list]");
const searchProductsInput = document.querySelector("[data-search-products]");
const filterCategorySelect = document.querySelector("[data-filter-category]");
const metricProducts = document.querySelector("[data-metric-products]");
const metricCategories = document.querySelector("[data-metric-categories]");
const metricFeatured = document.querySelector("[data-metric-featured]");
const metricLowStock = document.querySelector("[data-metric-low-stock]");

const formFields = {
  id: form.elements.id,
  name: form.elements.name,
  category: form.elements.category,
  price: form.elements.price,
  originalPrice: form.elements.originalPrice,
  rating: form.elements.rating,
  reviews: form.elements.reviews,
  featured: form.elements.featured,
  delivery: form.elements.delivery,
  stock: form.elements.stock,
  highlight: form.elements.highlight,
  description: form.elements.description,
  imageSrc: form.elements.imageSrc,
  imageAlt: form.elements.imageAlt,
  gradient: form.elements.gradient,
  imageFile: form.elements.imageFile,
};

const state = {
  products: loadProducts(),
  editingId: null,
  searchQuery: "",
  activeCategory: "All",
};

function renderCategoryOptions() {
  const options = Object.keys(categoryMeta)
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");

  formFields.category.innerHTML = options;
}

function renderFilterOptions() {
  const options = getCategoryConfig(state.products)
    .map((category) => `<option value="${category.id}">${category.label}</option>`)
    .join("");

  filterCategorySelect.innerHTML = options;
  filterCategorySelect.value = state.activeCategory;
}

function updateImagePreview(src, alt) {
  imagePreview.src = src || "";
  imagePreview.alt = alt || "Selected product preview";
}

function getEmptyProduct() {
  return {
    id: "",
    name: "",
    category: Object.keys(categoryMeta)[0],
    price: 999,
    originalPrice: 1499,
    rating: 4.2,
    reviews: 120,
    featured: "none",
    delivery: "Tomorrow",
    stock: "In stock",
    highlight: "",
    description: "",
    imageSrc: "",
    imageAlt: "",
    gradient: "linear-gradient(160deg, #15366d, #1b84ff)",
  };
}

function fillForm(product) {
  const values = product || getEmptyProduct();

  formFields.id.value = values.id || "";
  formFields.name.value = values.name || "";
  formFields.category.value = values.category || Object.keys(categoryMeta)[0];
  formFields.price.value = values.price || 999;
  formFields.originalPrice.value = values.originalPrice || 1499;
  formFields.rating.value = values.rating || 4.2;
  formFields.reviews.value = values.reviews || 120;
  formFields.featured.value = values.featured || "none";
  formFields.delivery.value = values.delivery || "Tomorrow";
  formFields.stock.value = values.stock || "In stock";
  formFields.highlight.value = values.highlight || "";
  formFields.description.value = values.description || "";
  formFields.imageSrc.value = values.imageSrc || "";
  formFields.imageAlt.value = values.imageAlt || "";
  formFields.gradient.value = values.gradient || "linear-gradient(160deg, #15366d, #1b84ff)";
  formFields.imageFile.value = "";

  updateImagePreview(values.imageSrc, values.imageAlt);
}

function setFormMode(editing) {
  if (editing) {
    formTitle.textContent = "Edit product";
    submitButton.textContent = "Update product";
    deleteCurrentButton.hidden = false;
  } else {
    formTitle.textContent = "Create a new product";
    submitButton.textContent = "Save product";
    deleteCurrentButton.hidden = true;
  }
}

function clearForm() {
  state.editingId = null;
  fillForm();
  setFormMode(false);
}

function collectFormProduct() {
  const baseProduct = {
    id: formFields.id.value || generateProductId(formFields.name.value),
    name: formFields.name.value,
    category: formFields.category.value,
    price: Number(formFields.price.value),
    originalPrice: Number(formFields.originalPrice.value),
    rating: Number(formFields.rating.value),
    reviews: Number(formFields.reviews.value),
    featured: formFields.featured.value,
    delivery: formFields.delivery.value,
    stock: formFields.stock.value,
    highlight: formFields.highlight.value,
    description: formFields.description.value,
    imageSrc: formFields.imageSrc.value,
    imageAlt: formFields.imageAlt.value,
    gradient: formFields.gradient.value,
  };

  return normalizeProduct(baseProduct, 0);
}

function applyFeaturedRules(nextProducts, activeProduct) {
  if (!["hero", "flash"].includes(activeProduct.featured)) {
    return nextProducts;
  }

  return nextProducts.map((product) =>
    product.id !== activeProduct.id && product.featured === activeProduct.featured
      ? { ...product, featured: "none" }
      : product
  );
}

function persistProducts(nextProducts) {
  state.products = saveProducts(nextProducts);
  renderDashboard();
}

function handleFormSubmit(event) {
  event.preventDefault();

  const product = collectFormProduct();
  const exists = state.products.some((item) => item.id === product.id);

  let nextProducts = exists
    ? state.products.map((item) => (item.id === product.id ? product : item))
    : [product, ...state.products];

  nextProducts = applyFeaturedRules(nextProducts, product);
  persistProducts(nextProducts);
  state.editingId = product.id;
  fillForm(product);
  setFormMode(true);
}

function editProduct(productId) {
  const product = state.products.find((item) => item.id === productId);
  if (!product) {
    return;
  }

  state.editingId = productId;
  fillForm(product);
  setFormMode(true);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteProduct(productId) {
  const product = state.products.find((item) => item.id === productId);
  if (!product) {
    return;
  }

  const confirmed = window.confirm(`Delete "${product.name}" from the catalog?`);
  if (!confirmed) {
    return;
  }

  const nextProducts = state.products.filter((item) => item.id !== productId);
  persistProducts(nextProducts);

  if (state.editingId === productId) {
    clearForm();
  }
}

function getFilteredProducts() {
  return state.products.filter((product) => {
    const matchesCategory =
      state.activeCategory === "All" || product.category === state.activeCategory;
    const query = state.searchQuery.trim().toLowerCase();
    const matchesQuery =
      !query ||
      `${product.name} ${product.category} ${product.highlight} ${product.description}`
        .toLowerCase()
        .includes(query);

    return matchesCategory && matchesQuery;
  });
}

function renderMetrics() {
  const uniqueCategories = new Set(state.products.map((product) => product.category));
  const featuredCount = state.products.filter((product) => product.featured !== "none").length;
  const lowStockCount = state.products.filter((product) =>
    /few|limited/i.test(product.stock)
  ).length;

  metricProducts.textContent = String(state.products.length);
  metricCategories.textContent = String(uniqueCategories.size);
  metricFeatured.textContent = String(featuredCount);
  metricLowStock.textContent = String(lowStockCount);
}

function renderProductList() {
  const filtered = getFilteredProducts();

  if (!filtered.length) {
    productList.innerHTML = `
      <div class="empty-state">
        <h3>No products match the current search.</h3>
        <p>Change the category filter or search text to see more inventory items.</p>
      </div>
    `;
    return;
  }

  productList.innerHTML = filtered
    .map(
      (product) => `
        <article class="inventory-card">
          <div class="inventory-media">
            <img src="${product.imageSrc}" alt="${product.imageAlt}" loading="lazy" decoding="async" />
          </div>
          <div class="inventory-body">
            <div class="inventory-top">
              <div>
                <h3>${product.name}</h3>
                <p>${product.description}</p>
              </div>
            </div>
            <div class="inventory-badges">
              <span class="badge category">${product.category}</span>
              ${
                product.featured !== "none"
                  ? `<span class="badge featured">${product.featured}</span>`
                  : ""
              }
              <span class="badge stock">${product.stock}</span>
            </div>
            <div class="inventory-meta">
              <span>Price: Rs. ${Number(product.price).toLocaleString("en-IN")}</span>
              <span>MRP: Rs. ${Number(product.originalPrice).toLocaleString("en-IN")}</span>
              <span>Rating: ${product.rating}</span>
              <span>Reviews: ${Number(product.reviews).toLocaleString("en-IN")}</span>
            </div>
            <div class="inventory-actions">
              <button class="ghost-button" type="button" data-edit-product="${product.id}">Edit</button>
              <button class="ghost-button danger-button" type="button" data-delete-product="${product.id}">
                Delete
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  productList.querySelectorAll("[data-edit-product]").forEach((button) => {
    button.addEventListener("click", () => editProduct(button.dataset.editProduct));
  });

  productList.querySelectorAll("[data-delete-product]").forEach((button) => {
    button.addEventListener("click", () => deleteProduct(button.dataset.deleteProduct));
  });
}

function renderDashboard() {
  renderFilterOptions();
  renderMetrics();
  renderProductList();
}

function handleImageUpload(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === "string") {
      formFields.imageSrc.value = reader.result;
      updateImagePreview(reader.result, formFields.imageAlt.value || formFields.name.value);
    }
  };
  reader.readAsDataURL(file);
}

function initializeEvents() {
  form.addEventListener("submit", handleFormSubmit);
  clearFormButton.addEventListener("click", clearForm);
  deleteCurrentButton.addEventListener("click", () => {
    if (state.editingId) {
      deleteProduct(state.editingId);
    }
  });

  resetProductsButton.addEventListener("click", () => {
    const confirmed = window.confirm("Reset the whole catalog back to the demo product set?");
    if (!confirmed) {
      return;
    }

    state.products = resetProducts();
    state.activeCategory = "All";
    state.searchQuery = "";
    searchProductsInput.value = "";
    clearForm();
    renderDashboard();
  });

  formFields.imageSrc.addEventListener("input", () => {
    updateImagePreview(formFields.imageSrc.value, formFields.imageAlt.value || formFields.name.value);
  });

  formFields.imageAlt.addEventListener("input", () => {
    updateImagePreview(formFields.imageSrc.value, formFields.imageAlt.value);
  });

  formFields.imageFile.addEventListener("change", handleImageUpload);

  searchProductsInput.addEventListener("input", () => {
    state.searchQuery = searchProductsInput.value;
    renderProductList();
  });

  filterCategorySelect.addEventListener("change", () => {
    state.activeCategory = filterCategorySelect.value;
    renderProductList();
  });
}

function init() {
  renderCategoryOptions();
  clearForm();
  renderDashboard();
  initializeEvents();
}

init();
