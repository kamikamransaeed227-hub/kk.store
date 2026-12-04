const STORAGE_KEYS = {
  PRODUCTS: "kk_store_products",
  CART: "kk_store_cart",
  WISHLIST: "kk_store_wishlist",
  SETTINGS: "kk_store_settings",
  GH_CONFIG: "kk_store_gh_config"
};

const DEFAULT_SETTINGS = {
  whatsapp: "923297104332",
  easypaisa: "03297104332",
  jazzcash: "03034340995"
};

const CATEGORIES = [
  { name: "All", icon: "⚡" },
  { name: "Shoes", icon: "👟" },
  { name: "Electronics", icon: "🎧" },
  { name: "Fashion", icon: "👕" },
  { name: "Watches", icon: "⌚" },
  { name: "Home", icon: "🏠" },
  { name: "Beauty", icon: "✨" },
  { name: "Sports", icon: "🏆" }
];

// Fallback products if opened offline via file://
const FALLBACK_PRODUCTS = [
  {
    id: "kk-101",
    title: "Ultra Run Pro Shoes",
    category: "Shoes",
    price: 4500,
    oldPrice: 6200,
    rating: 4.9,
    reviews: 128,
    colors: ["Mint/White", "Jet Black", "Sky Blue"],
    sizes: ["7", "8", "8.5", "9", "10"],
    desc: "Built for speed and endurance. Superior cushioning, breathability, and support.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160'><path d='M30 110 C60 115, 160 115, 210 95 C220 90, 215 118, 195 122 C135 130, 55 128, 25 118 Z' fill='%231db978'/><path d='M35 108 L65 65 L98 78 C125 88, 160 68, 195 82 L208 96 C165 112, 75 112, 35 108 Z' fill='%23ffffff' stroke='%230d3b2e' stroke-width='4'/></svg>"
  },
  {
    id: "kk-103",
    title: "kk Pro ANC Wireless Earbuds",
    category: "Electronics",
    price: 2850,
    oldPrice: 4000,
    rating: 4.7,
    reviews: 210,
    colors: ["Emerald", "White", "Matte Black"],
    sizes: ["Standard"],
    desc: "Active noise cancellation, 36-hour battery backup & deep bass sound.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect x='50' y='35' width='100' height='90' rx='26' fill='%230d3b2e'/><rect x='50' y='35' width='100' height='30' rx='15' fill='%231db978'/></svg>"
  }
];

let state = {
  products: [],
  cart: JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || "[]"),
  wishlist: JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST) || "[]"),
  settings: JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || JSON.stringify(DEFAULT_SETTINGS)),
  category: "All",
  search: "",
  sort: "featured",
  activeProduct: null,
  selectedColor: "",
  selectedSize: "",
  deferredPrompt: null
};

// Expose globally for admin.js
window.kkApp = {
  state,
  STORAGE_KEYS,
  renderAll,
  showToast,
  loadProducts
};

document.addEventListener("DOMContentLoaded", async () => {
  registerPWA();
  setupEventListeners();
  setupSecret10TapAdmin();
  await loadProducts();
  renderAll();
});

async function loadProducts() {
  const ghCfg = JSON.parse(localStorage.getItem(STORAGE_KEYS.GH_CONFIG) || "null");

  // 1. Try direct GitHub raw if configured
  if (ghCfg && ghCfg.owner && ghCfg.repo) {
    try {
      const rawUrl = `https://raw.githubusercontent.com/${ghCfg.owner}/${ghCfg.repo}/${ghCfg.branch || "main"}/${ghCfg.path || "products.json"}?t=${Date.now()}`;
      const res = await fetch(rawUrl);
      if (res.ok) {
        state.products = await res.json();
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(state.products));
        return;
      }
    } catch (e) { /* fallback below */ }
  }

  // 2. Try local products.json (works on GitHub Pages / localhost)
  try {
    const res = await fetch(`./products.json?t=${Date.now()}`);
    if (res.ok) {
      state.products = await res.json();
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(state.products));
      return;
    }
  } catch (e) { /* fallback below */ }

  // 3. Fallback to localStorage or built-in products
  const cached = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS) || "null");
  state.products = cached && cached.length ? cached : FALLBACK_PRODUCTS;
}

function renderAll() {
  renderHero();
  renderCategories();
  renderProducts();
  updateBadges();
}

function renderHero() {
  const img = document.getElementById("heroShowcaseImg");
  if (img && state.products.length > 0) {
    img.src = state.products[0].image;
  }
}

function renderCategories() {
  const bar = document.getElementById("categoryBar");
  bar.innerHTML = CATEGORIES.map(c => `
    <button class="cat-pill ${state.category === c.name ? "active" : ""}" onclick="selectCategory('${c.name}')">
      <div class="cat-icon-box">${c.icon}</div>
      <span>${c.name === "All" ? "Popular" : c.name}</span>
    </button>
  `).join("");
}

window.selectCategory = function(cat) {
  state.category = cat;
  document.getElementById("currentCategoryTitle").textContent = cat === "All" ? "Top Picks" : cat;
  renderCategories();
  renderProducts();
};

function getFilteredProducts() {
  let list = [...state.products];

  if (state.category === "WishlistOnly") {
    list = list.filter(p => state.wishlist.includes(p.id));
  } else if (state.category !== "All") {
    list = list.filter(p => p.category.toLowerCase() === state.category.toLowerCase());
  }

  if (state.search.trim()) {
    const q = state.search.toLowerCase();
    list = list.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.desc || "").toLowerCase().includes(q)
    );
  }

  if (state.sort === "low") list.sort((a, b) => a.price - b.price);
  if (state.sort === "high") list.sort((a, b) => b.price - a.price);
  if (state.sort === "rating") list.sort((a, b) => (b.rating || 4.5) - (a.rating || 4.5));

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const list = getFilteredProducts();
  document.getElementById("productCountText").textContent = `${list.length} items available`;

  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:30px;color:#667871;">No products found.</p>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const isWish = state.wishlist.includes(p.id);
    const discount = p.oldPrice && p.oldPrice > p.price
      ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
      : 0;

    return `
      <article class="product-card" onclick="openProductDetail('${p.id}')">
        <div class="card-media">
          ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ""}
          <button class="card-wish-btn" onclick="event.stopPropagation(); toggleWishlist('${p.id}')">
            ${isWish ? "❤️" : "🤍"}
          </button>
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
        </div>
        <div class="card-body">
          <span class="card-cat">${p.category}</span>
          <h3 class="card-title">${p.title}</h3>
          <div class="card-rating">★ ${p.rating || 4.8} (${p.reviews || 45})</div>
          <div class="card-footer">
            <div>
              <span class="card-price">Rs. ${Number(p.price).toLocaleString()}</span>
              ${p.oldPrice ? `<span class="card-old-price">Rs. ${Number(p.oldPrice).toLocaleString()}</span>` : ""}
            </div>
            <button class="quick-add-btn" onclick="event.stopPropagation(); quickAddToCart('${p.id}')">+</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

window.openProductDetail = function(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;

  state.activeProduct = p;
  state.selectedColor = (p.colors && p.colors[0]) || "Default";
  state.selectedSize = (p.sizes && p.sizes[0]) || "Standard";

  document.getElementById("detailTitle").textContent = p.title;
  document.getElementById("detailCategory").textContent = p.category;
  document.getElementById("detailImage").src = p.image;
  document.getElementById("detailPrice").textContent = `Rs. ${Number(p.price).toLocaleString()}`;
  document.getElementById("detailOldPrice").textContent = p.oldPrice ? `Rs. ${Number(p.oldPrice).toLocaleString()}` : "";
  document.getElementById("detailRating").textContent = `★ ${p.rating || 4.8} (${p.reviews || 128})`;
  document.getElementById("detailDesc").textContent = p.desc || "Premium quality product from kk.store.";
  document.getElementById("detailWishBtn").textContent = state.wishlist.includes(p.id) ? "❤️" : "♡";

  renderDetailOptions();
  document.getElementById("productModal").classList.add("open");
};

function renderDetailOptions() {
  const p = state.activeProduct;
  const colors = p.colors && p.colors.length ? p.colors : ["Standard"];
  const sizes = p.sizes && p.sizes.length ? p.sizes : ["Standard"];

  document.getElementById("detailColors").innerHTML = colors.map(c => `
    <button class="swatch-pill ${state.selectedColor === c ? "active" : ""}" onclick="pickColor('${c}')">${c}</button>
  `).join("");

  document.getElementById("detailSizes").innerHTML = sizes.map(s => `
    <button class="size-pill ${state.selectedSize === s ? "active" : ""}" onclick="pickSize('${s}')">${s}</button>
  `).join("");
}

window.pickColor = function(c) { state.selectedColor = c; renderDetailOptions(); };
window.pickSize = function(s) { state.selectedSize = s; renderDetailOptions(); };

window.toggleWishlist = function(id) {
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter(x => x !== id);
    showToast("Removed from Wishlist");
  } else {
    state.wishlist.push(id);
    showToast("Added to Wishlist");
  }
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
  renderProducts();
  updateBadges();
  if (state.activeProduct && state.activeProduct.id === id) {
    document.getElementById("detailWishBtn").textContent = state.wishlist.includes(id) ? "❤️" : "♡";
  }
};

window.quickAddToCart = function(id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  addItemToCart(p, (p.colors && p.colors[0]) || "Default", (p.sizes && p.sizes[0]) || "Standard");
};

function addItemToCart(p, color, size) {
  const existing = state.cart.find(i => i.id === p.id && i.color === color && i.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: p.id, title: p.title, price: Number(p.price), image: p.image, color, size, qty: 1 });
  }
  saveCart();
  showToast(`${p.title} added to cart!`);
}

function saveCart() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  updateBadges();
  renderCart();
}

function updateBadges() {
  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById("desktopCartCount").textContent = totalQty;
  document.getElementById("mobileCartCount").textContent = totalQty;
  document.getElementById("desktopWishCount").textContent = state.wishlist.length;
}

function openCart() {
  renderCart();
  document.getElementById("cartModal").classList.add("open");
}

function renderCart() {
  const listEl = document.getElementById("cartItemsList");
  const checkoutEl = document.getElementById("checkoutPanel");

  if (!state.cart.length) {
    listEl.innerHTML = `<p style="text-align:center;padding:24px;color:#667871;">Your cart is empty.</p>`;
    checkoutEl.style.display = "none";
    return;
  }

  checkoutEl.style.display = "block";
  listEl.innerHTML = state.cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}" />
      <div class="cart-item-info">
        <h5>${item.title}</h5>
        <small>${item.color} • ${item.size} • Rs. ${item.price.toLocaleString()}</small>
      </div>
      <div class="qty-controls">
        <button onclick="changeQty(${idx}, -1)">-</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${idx}, 1)">+</button>
      </div>
    </div>
  `).join("");

  const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById("cartTotalAmount").textContent = `Rs. ${total.toLocaleString()}`;
}

window.changeQty = function(idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
};

function setupEventListeners() {
  // Search
  document.getElementById("mobileSearchInput").addEventListener("input", e => {
    state.search = e.target.value;
    renderProducts();
  });
  document.getElementById("desktopSearchInput").addEventListener("input", e => {
    state.search = e.target.value;
    renderProducts();
  });
  document.getElementById("desktopSearchBtn").addEventListener("click", () => {
    state.search = document.getElementById("desktopSearchInput").value;
    renderProducts();
  });

  // Sort
  document.getElementById("sortSelect").addEventListener("change", e => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Modals
  document.getElementById("closeProductModal").addEventListener("click", () => {
    document.getElementById("productModal").classList.remove("open");
  });
  document.getElementById("detailWishBtn").addEventListener("click", () => {
    if (state.activeProduct) toggleWishlist(state.activeProduct.id);
  });
  document.getElementById("detailAddToCartBtn").addEventListener("click", () => {
    if (state.activeProduct) {
      addItemToCart(state.activeProduct, state.selectedColor, state.selectedSize);
      document.getElementById("productModal").classList.remove("open");
    }
  });
  document.getElementById("detailQuickWaBtn").addEventListener("click", () => {
    if (state.activeProduct) {
      addItemToCart(state.activeProduct, state.selectedColor, state.selectedSize);
      document.getElementById("productModal").classList.remove("open");
      openCart();
    }
  });

  document.getElementById("shareProductBtn").addEventListener("click", async () => {
    if (!state.activeProduct) return;
    if (navigator.share) {
      await navigator.share({ title: state.activeProduct.title, text: `Check ${state.activeProduct.title} on kk.store!`, url: location.href });
    } else {
      navigator.clipboard?.writeText(location.href);
      showToast("Product link copied!");
    }
  });

  // Cart triggers
  document.getElementById("desktopCartBtn").addEventListener("click", openCart);
  document.getElementById("mobileCartBtn").addEventListener("click", openCart);
  document.getElementById("closeCartModal").addEventListener("click", () => {
    document.getElementById("cartModal").classList.remove("open");
  });

  // Copy Easypaisa / JazzCash numbers
  document.querySelectorAll(".copy-num-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      navigator.clipboard?.writeText(btn.dataset.copy);
      showToast(`Copied: ${btn.dataset.copy}`);
    });
  });

  // WhatsApp Order Submit
  document.getElementById("checkoutForm").addEventListener("submit", e => {
    e.preventDefault();
    if (!state.cart.length) return;

    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const address = document.getElementById("custAddress").value.trim();
    const tid = document.getElementById("custTid").value.trim();
    const payMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);

    const itemsText = state.cart.map((i, idx) =>
      `${idx + 1}. ${i.title} (${i.color}, ${i.size}) x${i.qty} = Rs. ${(i.price * i.qty).toLocaleString()}`
    ).join("\n");

    const msg =
`*NEW ORDER - kk.store*
------------------------
*Items:*
${itemsText}

*Total:* Rs. ${total.toLocaleString()}
*Payment:* ${payMethod}${tid ? `\n*Transaction ID:* ${tid}` : ""}
------------------------
*Customer:* ${name}
*Phone:* ${phone}
*Address:* ${address}`;

    const waNumber = (state.settings.whatsapp || "923297104332").replace(/\D/g, "");
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank");
  });

  // Mobile Bottom Nav & Desktop Wishlist
  document.getElementById("desktopWishlistBtn").addEventListener("click", () => {
    state.category = "WishlistOnly";
    document.getElementById("currentCategoryTitle").textContent = "My Wishlist";
    renderProducts();
  });

  document.querySelectorAll(".mobile-bottom-nav .nav-item").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mobile-bottom-nav .nav-item").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const nav = btn.dataset.nav;
      if (nav === "home") {
        selectCategory("All");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (nav === "search") {
        document.getElementById("mobileSearchInput").focus();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (nav === "wishlist") {
        state.category = "WishlistOnly";
        document.getElementById("currentCategoryTitle").textContent = "My Wishlist";
        renderProducts();
      } else if (nav === "orders") {
        openInfoModal("Payment & Support", `
          <p><strong>Easypaisa:</strong> ${state.settings.easypaisa}</p>
          <p><strong>JazzCash:</strong> ${state.settings.jazzcash}</p>
          <p><strong>WhatsApp Help:</strong> +${state.settings.whatsapp}</p>
          <br/><p style="color:#667871;font-size:0.85rem;">Tap any product, add to cart and checkout directly via WhatsApp!</p>
        `);
      }
    });
  });

  document.getElementById("menuToggleBtn").addEventListener("click", () => {
    openInfoModal("kk.store Categories", CATEGORIES.map(c =>
      `<button class="admin-sec-btn" style="margin:4px;" onclick="selectCategory('${c.name}'); document.getElementById('infoModal').classList.remove('open');">${c.icon} ${c.name}</button>`
    ).join(""));
  });

  document.getElementById("closeInfoModal").addEventListener("click", () => {
    document.getElementById("infoModal").classList.remove("open");
  });

  // App Download Buttons
  [document.getElementById("downloadAppBtn"), document.getElementById("mobileStripInstallBtn"), document.getElementById("heroAppBtn")].forEach(btn => {
    if (btn) btn.addEventListener("click", triggerAppInstall);
  });
}

function openInfoModal(title, html) {
  document.getElementById("infoModalTitle").textContent = title;
  document.getElementById("infoModalBody").innerHTML = html;
  document.getElementById("infoModal").classList.add("open");
}

// 10-Tap Secret Trigger on "kk.store" Logo
function setupSecret10TapAdmin() {
  const logo = document.getElementById("brandLogo");
  let tapCount = 0;
  let resetTimer = null;

  logo.addEventListener("click", () => {
    tapCount += 1;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { tapCount = 0; }, 3000);

    if (tapCount >= 10) {
      tapCount = 0;
      if (typeof window.openAdminPanel === "function") {
        window.openAdminPanel();
      }
    }
  });
}

// PWA Install Logic
function registerPWA() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    state.deferredPrompt = e;
  });
}

async function triggerAppInstall() {
  if (state.deferredPrompt) {
    state.deferredPrompt.prompt();
    await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
  } else {
    openInfoModal("Install kk.store App", `
      <p><strong>Android Chrome:</strong> Browser ke top-right <b>⋮</b> menu par click karein aur <b>"Install App" / "Add to Home Screen"</b> dabayein.</p>
      <br/>
      <p><strong>iPhone Safari:</strong> Neeche <b>Share</b> icon par tap karein aur <b>"Add to Home Screen"</b> select karein.</p>
    `);
  }
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}