const FALLBACK_PRODUCTS = [
  {
    title: "Built Different Oversized Tee",
    handle: "built-different-oversized-tee",
    desc: "Drop-shoulder oversized fit in 240 GSM heavyweight cotton. Boxy through the body with a wider neck rib that holds its shape wash after wash.",
    price: 1099,
    compareAt: 1499,
    tags: ["new-drops", "oversized"],
    images: ["assets/products/built-different-oversized-tee-1.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    color: "Black",
    fit: "Oversized Fit",
    category: "Oversized T-Shirts",
    theme: "Reaching Dreams",
    fabric: "Premium Heavy Gauge Fabric",
    url: "https://xu3h0v-gg.myshopify.com/products/built-different-oversized-tee"
  },
  {
    title: "Hustle Mode: On Classic Tee",
    handle: "hustle-mode-on-classic-tee",
    desc: "Everyday regular fit in 180 GSM bio-washed combed cotton. Soft from the first wear, no break-in period.",
    price: 899,
    compareAt: null,
    tags: ["graphic", "new-drops"],
    images: ["assets/products/hustle-mode-on-classic-tee-1.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    color: "Black",
    fit: "Oversized Fit",
    category: "T-Shirts",
    theme: "Hustle Club",
    fabric: "Bio-Washed Combed Cotton",
    url: "https://xu3h0v-gg.myshopify.com/products/hustle-mode-on-classic-tee"
  },
  {
    title: "0 to 1 Graphic Tee",
    handle: "0-to-1-graphic-tee",
    desc: "For the part nobody claps for. Screen-printed front graphic on 180 GSM combed cotton with a taped neck seam.",
    price: 949,
    compareAt: 1299,
    tags: ["bestsellers", "graphic"],
    images: ["assets/products/0-to-1-graphic-tee-1.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    color: "White",
    fit: "Relaxed Fit",
    category: "T-Shirts",
    theme: "Founder Era",
    fabric: "Combed Cotton",
    url: "https://xu3h0v-gg.myshopify.com/products/0-to-1-graphic-tee"
  },
  {
    title: "Ship It Oversized Tee",
    handle: "ship-it-oversized-tee",
    desc: "Built for the ones who post the work, not the plan. 240 GSM heavyweight cotton with a drop shoulder and boxy hem.",
    price: 1099,
    compareAt: null,
    tags: ["new-drops", "oversized"],
    images: ["assets/products/ship-it-oversized-tee-1.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    color: "Grey",
    fit: "Oversized Fit",
    category: "Oversized T-Shirts",
    theme: "Reaching Dreams",
    fabric: "Premium Heavy Gauge Fabric",
    url: "https://xu3h0v-gg.myshopify.com/products/ship-it-oversized-tee"
  },
  {
    title: "Chai & Code Classic Tee",
    handle: "chai-code-classic-tee",
    desc: "Two things that keep the night running. Regular fit, 180 GSM bio-washed combed cotton, side-seamed.",
    price: 899,
    compareAt: null,
    tags: ["bestsellers", "graphic"],
    images: ["assets/products/chai-code-classic-tee-1.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    color: "White",
    fit: "Relaxed Fit",
    category: "T-Shirts",
    theme: "Hustle Club",
    fabric: "Bio-Washed Combed Cotton",
    url: "https://xu3h0v-gg.myshopify.com/products/chai-code-classic-tee"
  },
  {
    title: "Founder Era Heavyweight Tee",
    handle: "founder-era-heavyweight-tee",
    desc: "The one you wear on the days that decide it. 240 GSM heavyweight cotton, drop shoulder, structured neck rib.",
    price: 1299,
    compareAt: 1699,
    tags: ["bestsellers", "oversized"],
    images: ["assets/products/founder-era-heavyweight-tee-1.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    color: "Black",
    fit: "Oversized Fit",
    category: "Oversized T-Shirts",
    theme: "Founder Era",
    fabric: "Premium Heavy Gauge Fabric",
    url: "https://xu3h0v-gg.myshopify.com/products/founder-era-heavyweight-tee"
  },
  {
    title: "Not Today Graphic Tee",
    handle: "not-today-graphic-tee",
    desc: "Quitting is scheduled for never. Screen-printed graphic on 180 GSM combed cotton, taped neck seam.",
    price: 799,
    compareAt: 1099,
    tags: ["graphic", "new-drops"],
    images: ["assets/products/not-today-graphic-tee-1.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    color: "Grey",
    fit: "Relaxed Fit",
    category: "T-Shirts",
    theme: "Hustle Club",
    fabric: "Combed Cotton",
    url: "https://xu3h0v-gg.myshopify.com/products/not-today-graphic-tee"
  },
  {
    title: "Dream Loud Oversized Tee",
    handle: "dream-loud-oversized-tee",
    desc: "Circle-crest print, washed finish. 240 GSM heavyweight cotton cut boxy with a drop shoulder.",
    price: 1049,
    compareAt: null,
    tags: ["bestsellers", "oversized"],
    images: ["assets/products/dream-loud-oversized-tee-1.jpg"],
    sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
    color: "Black",
    fit: "Oversized Fit",
    category: "Oversized T-Shirts",
    theme: "Reaching Dreams",
    fabric: "Premium Heavy Gauge Fabric",
    url: "https://xu3h0v-gg.myshopify.com/products/dream-loud-oversized-tee"
  }
];

const state = {
  products: [],
  filter: "all",
  wishlist: new Set(readStore("rd-wishlist", [])),
  cart: readStore("rd-cart", [])
};

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

const productGrid = document.querySelector("#product-grid");
const newGrid = document.querySelector("#new-grid");
const emptyState = document.querySelector("#empty-state");
const quickView = document.querySelector("#quick-view");
const quickContent = document.querySelector("#quick-content");
const searchDialog = document.querySelector("#search-dialog");
const searchInput = document.querySelector("#search-input");
const searchResults = document.querySelector("#search-results");
const cartDrawer = document.querySelector("#cart-drawer");
const cartItems = document.querySelector("#cart-items");
const toast = document.querySelector("#toast");

let revealObserver;
let toastTimer;

boot();

async function boot() {
  initializeHeroCutout();
  initializeInteractions();
  initializeMotion();

  try {
    const response = await fetch("products.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
    state.products = await response.json();
  } catch (error) {
    console.info("Using the embedded catalog fallback.", error);
    state.products = FALLBACK_PRODUCTS;
  }

  renderProducts();
  renderNewDrops();
  renderCart();
  updateCounts();

  if (location.hash) {
    setTimeout(() => {
      document.querySelector(location.hash)?.scrollIntoView({ block: "start" });
      requestAnimationFrame(revealVisibleItems);
    }, 120);
  }

}

function initializeHeroCutout() {
  const canvas = document.querySelector("#hero-model");
  if (!canvas) return;

  const context = canvas.getContext("2d", { willReadFrequently: true });
  const source = new Image();
  source.decoding = "async";

  source.addEventListener("load", () => {
    canvas.width = source.naturalWidth;
    canvas.height = source.naturalHeight;
    context.drawImage(source, 0, 0);

    const frame = context.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = frame.data;
    const width = canvas.width;
    const height = canvas.height;
    const pixelCount = width * height;
    const backdrop = new Uint8Array(pixelCount);
    const queue = new Int32Array(pixelCount);
    let head = 0;
    let tail = 0;

    const isBackdrop = (pixel) => {
      const offset = pixel * 4;
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      const luminance = red * .2126 + green * .7152 + blue * .0722;
      return luminance > 198 && Math.max(red, green, blue) - Math.min(red, green, blue) < 32;
    };

    const enqueue = (pixel) => {
      if (backdrop[pixel] || !isBackdrop(pixel)) return;
      backdrop[pixel] = 1;
      queue[tail++] = pixel;
    };

    for (let x = 0; x < width; x += 1) {
      enqueue(x);
      enqueue((height - 1) * width + x);
    }
    for (let y = 1; y < height - 1; y += 1) {
      enqueue(y * width);
      enqueue(y * width + width - 1);
    }

    while (head < tail) {
      const pixel = queue[head++];
      const x = pixel % width;
      if (x > 0) enqueue(pixel - 1);
      if (x < width - 1) enqueue(pixel + 1);
      if (pixel >= width) enqueue(pixel - width);
      if (pixel < pixelCount - width) enqueue(pixel + width);
    }

    for (let pixel = 0; pixel < pixelCount; pixel += 1) {
      if (backdrop[pixel]) pixels[pixel * 4 + 3] = 0;
    }

    context.putImageData(frame, 0, 0);
    canvas.classList.add("is-ready");
  }, { once: true });

  source.addEventListener("error", () => {
    console.warn("The hero cutout source could not be loaded.");
  }, { once: true });

  source.src = canvas.dataset.source;
}

function readStore(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function icon(name) {
  return `<svg aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
}

function discountFor(product) {
  if (!product.compareAt || product.compareAt <= product.price) return null;
  return Math.round((1 - product.price / product.compareAt) * 100);
}

function productCard(product, index, compact = false) {
  const discount = discountFor(product);
  const favorite = state.wishlist.has(product.handle);
  const tag = discount ? `${discount}% off` : product.tags?.includes("new-drops") ? "New" : product.fit;

  return `
    <article class="product-card reveal${compact ? " product-card-compact" : ""}" data-handle="${escapeHtml(product.handle)}" style="--card-index:${index}">
      <div class="product-media">
        <img src="${escapeHtml(product.images[0])}" alt="${escapeHtml(product.title)}" loading="lazy" width="900" height="1200">
        <span class="product-tag">${escapeHtml(tag)}</span>
        <button class="wish-button${favorite ? " active" : ""}" type="button" data-wish="${escapeHtml(product.handle)}" aria-label="${favorite ? "Remove" : "Add"} ${escapeHtml(product.title)} ${favorite ? "from" : "to"} wishlist" aria-pressed="${favorite}">
          ${icon("heart")}
        </button>
        <button class="quick-trigger" type="button" data-quick="${escapeHtml(product.handle)}">Quick view</button>
      </div>
      <div class="product-info">
        <h3><button class="card-title-button" type="button" data-quick="${escapeHtml(product.handle)}">${escapeHtml(product.title)}</button></h3>
        <span class="product-color">${escapeHtml(product.color)} · ${escapeHtml(product.fit)}</span>
        <span class="product-price">${currency.format(product.price)}${product.compareAt ? `<s>${currency.format(product.compareAt)}</s>` : ""}</span>
      </div>
    </article>`;
}

function filteredProducts() {
  if (state.filter === "all") return state.products;
  if (state.filter === "wishlist") return state.products.filter((product) => state.wishlist.has(product.handle));
  return state.products.filter((product) =>
    product.category === state.filter || product.tags?.includes(state.filter)
  );
}

function renderProducts() {
  const products = filteredProducts();
  productGrid.innerHTML = products.map((product, index) => productCard(product, index)).join("");
  emptyState.hidden = products.length > 0;
  bindImageFallbacks(productGrid);
  observeNewReveals();
}

function renderNewDrops() {
  const products = state.products.filter((product) => product.tags?.includes("new-drops"));
  newGrid.innerHTML = products.map((product, index) => productCard(product, index, true)).join("");
  bindImageFallbacks(newGrid);
  observeNewReveals();
}

function bindImageFallbacks(scope) {
  scope.querySelectorAll(".product-card img").forEach((image) => {
    image.addEventListener("error", () => {
      const card = image.closest(".product-card");
      image.src = `assets/cutouts/${card.dataset.handle}.png`;
    }, { once: true });
  });
}

function setFilter(filter) {
  state.filter = filter;
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
  renderProducts();
}

function findProduct(handle) {
  return state.products.find((product) => product.handle === handle);
}

function toggleWish(handle) {
  const product = findProduct(handle);
  if (!product) return;

  if (state.wishlist.has(handle)) {
    state.wishlist.delete(handle);
    showToast(`${product.title} removed from wishlist`);
  } else {
    state.wishlist.add(handle);
    showToast(`${product.title} saved to wishlist`);
  }

  writeStore("rd-wishlist", [...state.wishlist]);
  renderProducts();
  renderNewDrops();
  updateCounts();
}

function openQuickView(handle) {
  const product = findProduct(handle);
  if (!product) return;

  quickContent.innerHTML = `
    <div class="quick-layout">
      <div class="quick-image">
        <img src="${escapeHtml(product.images[0])}" alt="${escapeHtml(product.title)}">
      </div>
      <div class="quick-details">
        <span class="eyebrow">${escapeHtml(product.theme)} / ${escapeHtml(product.fabric)}</span>
        <h2 id="quick-title">${escapeHtml(product.title)}</h2>
        <div class="quick-price"><strong>${currency.format(product.price)}</strong>${product.compareAt ? `<s>${currency.format(product.compareAt)}</s>` : ""}</div>
        <p>${escapeHtml(product.desc)}</p>
        <form id="quick-form">
          <input type="hidden" name="handle" value="${escapeHtml(product.handle)}">
          <fieldset>
            <legend>Select size</legend>
            <div class="size-list">
              ${product.sizes.map((size, index) => `<label><input type="radio" name="size" value="${escapeHtml(size)}" ${index === 0 ? "checked" : ""}><span>${escapeHtml(size)}</span></label>`).join("")}
            </div>
          </fieldset>
          <div class="quick-actions">
            <button class="button button-dark" type="submit">Add to concept bag</button>
            <a class="text-link" href="${escapeHtml(product.url)}" target="_blank" rel="noreferrer">View on Shopify ${icon("arrow")}</a>
          </div>
        </form>
      </div>
    </div>`;

  const quickImage = quickContent.querySelector("img");
  quickImage.addEventListener("error", () => {
    quickImage.src = `assets/cutouts/${product.handle}.png`;
  }, { once: true });

  quickView.showModal();
}

function addToCart(handle, size) {
  const product = findProduct(handle);
  if (!product) return;

  const key = `${handle}:${size}`;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) existing.quantity += 1;
  else state.cart.push({ key, handle, size, quantity: 1 });

  writeStore("rd-cart", state.cart);
  renderCart();
  updateCounts();
  quickView.close();
  openCart();
  showToast(`${product.title} added to your concept bag`);
}

function removeFromCart(key) {
  state.cart = state.cart.filter((item) => item.key !== key);
  writeStore("rd-cart", state.cart);
  renderCart();
  updateCounts();
}

function renderCart() {
  if (!state.cart.length) {
    cartItems.innerHTML = `<div class="cart-empty"><p><strong>The bag is quiet.</strong>Add a piece from the collection.</p></div>`;
    document.querySelector("#cart-total").textContent = currency.format(0);
    return;
  }

  cartItems.innerHTML = state.cart.map((item) => {
    const product = findProduct(item.handle) || FALLBACK_PRODUCTS.find((entry) => entry.handle === item.handle);
    if (!product) return "";
    return `
      <article class="cart-item">
        <img src="${escapeHtml(product.images[0])}" alt="${escapeHtml(product.title)}">
        <div>
          <h3>${escapeHtml(product.title)}</h3>
          <p>Size ${escapeHtml(item.size)} · Qty ${item.quantity}</p>
          <button class="remove-item" type="button" data-remove-cart="${escapeHtml(item.key)}">Remove</button>
        </div>
        <strong>${currency.format(product.price * item.quantity)}</strong>
      </article>`;
  }).join("");

  const total = state.cart.reduce((sum, item) => {
    const product = findProduct(item.handle) || FALLBACK_PRODUCTS.find((entry) => entry.handle === item.handle);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);
  document.querySelector("#cart-total").textContent = currency.format(total);
}

function updateCounts() {
  const cartCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach((node) => {
    node.textContent = cartCount;
  });
  document.querySelectorAll("[data-wishlist-count]").forEach((node) => {
    node.textContent = state.wishlist.size;
  });
}

function openCart() {
  document.body.classList.add("cart-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartDrawer.querySelector("[data-close-cart]").focus();
}

function closeCart() {
  document.body.classList.remove("cart-open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function searchCatalog(query) {
  const term = query.trim().toLowerCase();
  if (!term) {
    searchResults.innerHTML = `<p>Try “oversized”, “black” or “Founder Era”.</p>`;
    return;
  }

  const matches = state.products.filter((product) => [
    product.title,
    product.desc,
    product.color,
    product.fit,
    product.category,
    product.theme,
    ...(product.tags || [])
  ].join(" ").toLowerCase().includes(term));

  searchResults.innerHTML = matches.length
    ? matches.map((product) => `
      <button class="search-result" type="button" data-quick="${escapeHtml(product.handle)}">
        <img src="${escapeHtml(product.images[0])}" alt="">
        <span><strong>${escapeHtml(product.title)}</strong><span>${currency.format(product.price)} · ${escapeHtml(product.color)}</span></span>
      </button>`).join("")
    : `<p>No pieces match “${escapeHtml(query)}”. Try another word.</p>`;
}

function initializeInteractions() {
  document.addEventListener("click", (event) => {
    const filterButton = event.target.closest("[data-filter]");
    if (filterButton) setFilter(filterButton.dataset.filter);

    const filterLink = event.target.closest("[data-filter-link]");
    if (filterLink) {
      event.preventDefault();
      setFilter(filterLink.dataset.filterLink);
      const target = document.querySelector(filterLink.getAttribute("href")) || document.querySelector("#shop");
      document.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());
      requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth", block: "start" }));
    }

    const wishButton = event.target.closest("[data-wish]");
    if (wishButton) toggleWish(wishButton.dataset.wish);

    const quickButton = event.target.closest("[data-quick]");
    if (quickButton) {
      if (quickButton.closest("#search-dialog")) searchDialog.close();
      openQuickView(quickButton.dataset.quick);
    }

    if (event.target.closest("[data-open-search]")) {
      searchDialog.showModal();
      requestAnimationFrame(() => searchInput.focus());
    }

    if (event.target.closest("[data-open-cart]")) openCart();
    if (event.target.closest("[data-close-cart]")) closeCart();

    const removeButton = event.target.closest("[data-remove-cart]");
    if (removeButton) removeFromCart(removeButton.dataset.removeCart);

    if (event.target.closest("[data-show-wishlist]")) {
      setFilter("wishlist");
      document.querySelector("#shop").scrollIntoView({ behavior: "smooth" });
    }

    const closeDialog = event.target.closest("[data-close-dialog]");
    if (closeDialog) closeDialog.closest("dialog")?.close();
  });

  document.querySelector(".menu-trigger").addEventListener("click", () => {
    document.querySelector("#mobile-menu").showModal();
  });

  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  quickContent.addEventListener("submit", (event) => {
    if (event.target.id !== "quick-form") return;
    event.preventDefault();
    const data = new FormData(event.target);
    addToCart(data.get("handle"), data.get("size"));
  });

  searchInput.addEventListener("input", () => searchCatalog(searchInput.value));

  document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = new FormData(event.target).get("email");
    event.target.reset();
    showToast(`You're on the list — welcome, ${email}`);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("cart-open")) closeCart();
  });
}

function initializeMotion() {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        if (entry.target.classList.contains("reveal")) revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8%", threshold: 0.08 });

  observeNewReveals();
  document.querySelectorAll(".campaign, .manifesto").forEach((section) => revealObserver.observe(section));

  const header = document.querySelector("#site-header");
  const progress = document.querySelector(".page-progress span");
  let ticking = false;

  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    progress.style.transform = `scaleX(${ratio})`;
    header.classList.toggle("scrolled", window.scrollY > 30);
    revealVisibleItems();
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }, { passive: true });
  updateScroll();

  const hero = document.querySelector(".hero");
  if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - .5) * 28;
      const y = ((event.clientY - rect.top) / rect.height - .5) * 18;
      hero.style.setProperty("--mx", `${x}px`);
      hero.style.setProperty("--my", `${y}px`);
    });
    hero.addEventListener("pointerleave", () => {
      hero.style.setProperty("--mx", "0px");
      hero.style.setProperty("--my", "0px");
    });

    document.querySelectorAll(".magnetic").forEach((button) => {
      button.addEventListener("pointermove", (event) => {
        const rect = button.getBoundingClientRect();
        button.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * .12}px, ${(event.clientY - rect.top - rect.height / 2) * .16}px)`;
      });
      button.addEventListener("pointerleave", () => { button.style.transform = ""; });
    });
  }
}

function observeNewReveals() {
  if (!revealObserver) return;
  document.querySelectorAll(".reveal:not(.in-view)").forEach((element) => revealObserver.observe(element));
  revealVisibleItems();
}

function revealVisibleItems() {
  document.querySelectorAll(".reveal:not(.in-view)").forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05 && rect.bottom > -40) element.classList.add("in-view");
  });
}
