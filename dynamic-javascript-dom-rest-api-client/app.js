const productGrid = document.querySelector("#product-grid");
const categoryTabs = document.querySelector("#category-tabs");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const resultsCount = document.querySelector("#results-count");
const errorBanner = document.querySelector("#error-banner");
const errorMessage = document.querySelector("#error-message");
const retryButton = document.querySelector("#retry-button");
const cartCount = document.querySelector("#cart-count");
const toast = document.querySelector("#toast");

let products = [];
let activeCategory = "all";
let cart = loadCart();

function loadCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem("shoplite-cart"));
    return Array.isArray(savedCart) ? savedCart : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("shoplite-cart", JSON.stringify(cart));
  cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function showLoading() {
  productGrid.setAttribute("aria-busy", "true");
  productGrid.innerHTML = Array.from({ length: 8 }, () => `
    <div class="skeleton-card" aria-hidden="true">
      <div class="skeleton-image"></div><div class="skeleton-line"></div><div class="skeleton-line short"></div>
    </div>`).join("");
  resultsCount.textContent = "Loading products...";
  errorBanner.hidden = true;
}

async function loadProducts() {
  showLoading();
  try {
    const [productData, categoryData] = await Promise.all([fetchProducts(), fetchCategories()]);
    products = productData;
    renderCategories(categoryData);
    renderProducts();
    errorBanner.hidden = true;
  } catch (error) {
    productGrid.innerHTML = "";
    resultsCount.textContent = "Products unavailable";
    errorMessage.textContent = error.message || "Please check your internet connection and try again.";
    errorBanner.hidden = false;
  } finally {
    productGrid.setAttribute("aria-busy", "false");
  }
}

function renderCategories(categories) {
  categoryTabs.innerHTML = "";
  const allCategories = ["all", ...categories];
  allCategories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `category-tab${category === activeCategory ? " active" : ""}`;
    button.dataset.category = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.textContent = category === "all" ? "All products" : category;
    button.addEventListener("click", () => {
      activeCategory = category;
      renderCategories(categories);
      renderProducts();
    });
    categoryTabs.append(button);
  });
}

function getVisibleProducts() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = product.title.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  switch (sortSelect.value) {
    case "title-asc":
      visible = [...visible].sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "price-asc":
      visible = [...visible].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      visible = [...visible].sort((a, b) => b.price - a.price);
      break;
    default:
      break;
  }
  return visible;
}

function renderProducts() {
  const visibleProducts = getVisibleProducts();
  resultsCount.textContent = `${visibleProducts.length} product${visibleProducts.length === 1 ? "" : "s"} found`;
  productGrid.innerHTML = "";

  if (visibleProducts.length === 0) {
    productGrid.innerHTML = '<p class="empty-state">No products match your search. Try another keyword or category.</p>';
    return;
  }

  visibleProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "product-image-wrap";
    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image;
    image.alt = product.title;
    image.loading = "lazy";
    imageWrap.append(image);

    const info = document.createElement("div");
    info.className = "product-info";
    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;
    const title = document.createElement("h3");
    title.className = "product-title";
    title.textContent = product.title;
    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;

    const bottom = document.createElement("div");
    bottom.className = "product-bottom";
    const price = document.createElement("span");
    price.className = "price";
    price.textContent = `$${Number(product.price).toFixed(2)}`;
    const addButton = document.createElement("button");
    addButton.className = "add-button";
    addButton.type = "button";
    addButton.textContent = "Add to cart";
    addButton.setAttribute("aria-label", `Add ${product.title} to cart`);
    addButton.addEventListener("click", () => addToCart(product));
    bottom.append(price, addButton);
    info.append(category, title, description, bottom);
    card.append(imageWrap, info);
    productGrid.append(card);
  });
}

function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, title: product.title, price: product.price, quantity: 1 });
  }
  saveCart();
  showToast(`${product.title} added to cart`);
}

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);
retryButton.addEventListener("click", loadProducts);

saveCart();
loadProducts();
