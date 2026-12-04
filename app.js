const STORAGE_KEYS = {
  PRODUCTS: "kk_store_products_v2",
  CART: "kk_store_cart_v2",
  WISHLIST: "kk_store_wishlist_v2",
  SETTINGS: "kk_store_settings_v2"
};

const DEFAULT_SETTINGS = {
  whatsapp: "923297104332",
  easypaisa: "03297104332",
  jazzcash: "03034340995",
  heroVideo: ""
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

const DEFAULT_PRODUCTS = [
  {
    id: "kk-101",
    title: "Ultra Run Pro Running Shoes",
    category: "Shoes",
    price: 4500,
    oldPrice: 6200,
    rating: 4.9,
    reviews: 128,
    colors: ["Mint/White", "Jet Black", "Sky Blue"],
    sizes: ["7", "8", "8.5", "9", "10"],
    desc: "Built for speed and endurance. Superior cushioning, breathable mesh & anti-slip sole.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160'><path d='M30 110 C60 115, 160 115, 210 95 C220 90, 215 118, 195 122 C135 130, 55 128, 25 118 Z' fill='%231db978'/><path d='M35 108 L65 65 L98 78 C125 88, 160 68, 195 82 L208 96 C165 112, 75 112, 35 108 Z' fill='%23ffffff' stroke='%230d3b2e' stroke-width='4'/><path d='M85 88 C115 95, 145 90, 175 76' stroke='%230d3b2e' stroke-width='7' fill='none' stroke-linecap='round'/></svg>",
    images: [],
    video: ""
  },
  {
    id: "kk-102",
    title: "Velocity Boost 2.0",
    category: "Shoes",
    price: 4200,
    oldPrice: 5500,
    rating: 4.8,
    reviews: 94,
    colors: ["Black/Mint", "Charcoal"],
    sizes: ["7", "8", "9", "10"],
    desc: "Lightweight men's running & gym shoes with responsive foam sole.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160'><path d='M25 112 C70 118, 165 118, 212 96 C220 110, 200 124, 175 126 C110 130, 45 126, 25 112 Z' fill='%231db978'/><path d='M32 108 L60 64 L95 75 L185 82 L208 96 L32 108 Z' fill='%2318231f' stroke='%231db978' stroke-width='3'/></svg>",
    images: [],
    video: ""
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
    desc: "Active noise cancellation, 36-hour battery backup & fast Type-C charging.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect x='50' y='35' width='100' height='90' rx='26' fill='%230d3b2e'/><rect x='50' y='35' width='100' height='30' rx='15' fill='%231db978'/><circle cx='100' cy='88' r='6' fill='%23ffffff'/></svg>",
    images: [],
    video: ""
  },
  {
    id: "kk-104",
    title: "AMOLED Smart Watch Series 9",
    category: "Watches",
    price: 5400,
    oldPrice: 7500,
    rating: 4.9,
    reviews: 165,
    colors: ["Dark Green", "Silver", "Black"],
    sizes: ["44mm", "46mm"],
    desc: "Bluetooth calling, heart rate monitor, IP68 waterproof & 7 days battery.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect x='80' y='12' width='40' height='136' rx='10' fill='%230d3b2e'/><rect x='62' y='40' width='76' height='80' rx='20' fill='%2318231f' stroke='%231db978' stroke-width='4'/><text x='100' y='86' font-size='20' font-weight='bold' text-anchor='middle' fill='%235ef0ad'>12:45</text></svg>",
    images: [],
    video: ""
  },
  {
    id: "kk-105",
    title: "Premium Cotton Winter Hoodie",
    category: "Fashion",
    price: 2300,
    oldPrice: 3200,
    rating: 4.6,
    reviews: 82,
    colors: ["Forest Green", "Black", "Cream"],
    sizes: ["S", "M", "L", "XL"],
    desc: "Soft fleece-lined unisex hoodie perfect for winter comfort.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><path d='M55 45 L145 45 L170 85 L150 96 L138 74 L138 135 L62 135 L62 74 L50 96 L30 85 Z' fill='%230d3b2e'/><circle cx='100' cy='45' r='18' fill='%23145a44'/></svg>",
    images: [],
    video: ""
  },
  {
    id: "kk-106",
    title: "LED Touch Desk Lamp",
    category: "Home",
    price: 1750,
    oldPrice: 2400,
    rating: 4.7,
    reviews: 53,
    colors: ["White", "Mint"],
    sizes: ["Standard"],
    desc: "Rechargeable LED lamp with 3 brightness levels and built-in phone stand.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect x='60' y='122' width='80' height='16' rx='8' fill='%230d3b2e'/><path d='M95 122 L95 55 L135 45' stroke='%231db978' stroke-width='8' fill='none' stroke-linecap='round'/><rect x='115' y='35' width='40' height='14' rx='7' fill='%230d3b2e'/></svg>",
    images: [],
    video: ""
  }
];

let state = {
  products: [...DEFAULT_PRODUCTS],
  cart: safeJSON(STORAGE_KEYS.CART, []),
  wishlist: safeJSON(STORAGE_KEYS.WISHLIST, []),
  settings: safeJSON(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS),
  category: "All",
  search: "",
  sort: "featured",
  activeProduct: null,
  selectedColor: "",
  selectedSize: "",
  deferredPrompt: null
};

function safeJSON(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch { return fallback; }
}

window.kkApp = {
  state,
  STORAGE_KEYS,
  DEFAULT_PRODUCTS,
  renderAll,
  showToast,
  loadProducts
};

document.addEventListener("DOMContentLoaded", async () => {
  renderAll();
  registerPWA();
  setupEventListeners();
  setupSecret10TapAdmin();
  await loadProducts();
  renderAll();
});

async function loadProducts() {
  const localProds = safeJSON(STORAGE_KEYS.PRODUCTS, null);
  if (Array.isArray(localProds) && localProds.length > 0) {
    state.products = localProds;
  } else {
    try {
      const res = await fetch(`./products.json?t=${Date.now()}`);
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json) && json.length > 0) {
          state.products = json;
        }
      }
    } catch {}
  }

  if (!Array.isArray(state.products) || state.products.length === 0) {
    state.products = [...DEFAULT_PRODUCTS];
  }
}

function renderAll() {
  renderHero();
  renderCategories();
  renderProducts();
  updateBadges();
}

function renderHero() {
  const img = document.getElementById("heroShowcaseImg");
  const vid = document.getElementById("heroPromoVideo");
  const ifr = document.getElementById("heroPromoIframe");
  const muteBtn = document.getElementById("heroMuteBtn");
  if (!img || !vid || !ifr) return;

  const firstWithVideo = state.products.find(p => p.video && p.video.trim());
  const heroVideoSrc = (state.settings.heroVideo || "").trim() || (firstWithVideo ? firstWithVideo.video : "");

  if (heroVideoSrc) {
    const ytMatch = heroVideoSrc.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
    img.style.display = "none";
    if (ytMatch) {
      vid.style.display = "none";
      muteBtn.style.display = "none";
      ifr.style.display = "block";
      ifr.src = `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&mute=1&loop=1&playlist=${ytMatch[1]}`;
    } else {
      ifr.style.display = "none";
      vid.style.display = "block";
      muteBtn.style.display = "block";
      if (vid.src !== heroVideoSrc) vid.src = heroVideoSrc;
      vid.play().catch(() => {});
    }
  } else {
    vid.style.display = "none";
    ifr.style.display = "none";
    muteBtn.style.display = "none";
    img.style.display = "block";
    if (state.products.length > 0) {
      img.src = state.products[0].image || (state.products[0].images && state.products[0].images[0]) || "";
    }
  }
}

function renderCategories() {
  const bar = document.getElementById("categoryBar");
  if (!bar) return;
  bar.innerHTML = CATEGORIES.map(c => `
    <button class="cat-pill ${state.category === c.name ? "active" : ""}" type="button" onclick="selectCategory('${c.name}')">
      <div class="cat-icon-box">${c.icon}</div>
      <span>${c.name === "All" ? "Popular" : c.name}</span>
    </button>
  `).join("");
}

window.selectCategory = function (cat) {
  state.category = cat;
  const titleEl = document.getElementById("currentCategoryTitle");
  if (titleEl) titleEl.textContent = cat === "All" ? "Top Picks" : cat;
  renderCategories();
  renderProducts();
};

function getFilteredProducts() {
  let list = [...state.products];

  if (state.category === "WishlistOnly") {
    list = list.filter(p => state.wishlist.includes(p.id));
  } else if (state.category !== "All") {
    list = list.filter(p => (p.category || "").toLowerCase() === state.category.toLowerCase());
  }

  if (state.search.trim()) {
    const q = state.search.toLowerCase();
    list = list.filter(p =>
      (p.title || "").toLowerCase().includes(q) ||
      (p.category || "").toLowerCase().includes(q) ||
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
  const countEl = document.getElementById("productCountText");
  if (!grid) return;

  const list = getFilteredProducts();
  if (countEl) countEl.textContent = `${list.length} items available`;

  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:30px;color:#516860;">No products found in this category.</p>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const isWish = state.wishlist.includes(p.id);
    const thumb = p.image || (p.images && p.images[0]) || DEFAULT_PRODUCTS[0].image;
    const discount = p.oldPrice && p.oldPrice > p.price
      ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
      : 0;

    return `
      <article class="product-card" onclick="openProductDetail('${p.id}')">
        <div class="card-media">
          ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ""}
          ${p.video ? `<span class="video-tag">▶ Video</span>` : ""}
          <button class="card-wish-btn" type="button" onclick="event.stopPropagation(); toggleWishlist('${p.id}')">
            ${isWish ? "❤️" : "🤍"}
          </button>
          <img src="${thumb}" alt="${p.title}" loading="lazy" />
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
            <button class="quick-add-btn" type="button" onclick="event.stopPropagation(); quickAddToCart('${p.id}')">+</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

window.openProductDetail = function (id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;

  state.activeProduct = p;
  state.selectedColor = (p.colors && p.colors[0]) || "Default";
  state.selectedSize = (p.sizes && p.sizes[0]) || "Standard";

  document.getElementById("detailTitle").textContent = p.title;
  document.getElementById("detailCategory").textContent = p.category;
  document.getElementById("detailPrice").textContent = `Rs. ${Number(p.price).toLocaleString()}`;
  document.getElementById("detailOldPrice").textContent = p.oldPrice ? `Rs. ${Number(p.oldPrice).toLocaleString()}` : "";
  document.getElementById("detailRating").textContent = `★ ${p.rating || 4.8} (${p.reviews || 128})`;
  document.getElementById("detailDesc").textContent = p.desc || "Premium quality product from kk.store.";
  document.getElementById("detailWishBtn").textContent = state.wishlist.includes(p.id) ? "❤️" : "♡";

  renderDetailMedia(p);
  renderDetailOptions();
  document.getElementById("productModal").classList.add("open");
};

function renderDetailMedia(p) {
  const allImages = Array.from(new Set([p.image, ...(p.images || [])].filter(Boolean)));
  const stage = document.getElementById("detailMediaStage");
  const thumbs = document.getElementById("detailThumbs");

  const showImg = (src, btn) => {
    stage.innerHTML = `<img src="${src}" alt="${p.title}" />`;
    thumbs.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
  };

  const showVid = (vidUrl, btn) => {
    const ytMatch = vidUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
    if (ytMatch) {
      stage.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytMatch[1]}" allowfullscreen></iframe>`;
    } else {
      stage.innerHTML = `<video controls autoplay playsinline src="${vidUrl}"></video>`;
    }
    thumbs.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
  };

  thumbs.innerHTML = "";
  allImages.forEach((imgSrc, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `thumb-btn ${idx === 0 ? "active" : ""}`;
    btn.innerHTML = `<img src="${imgSrc}" alt="" />`;
    btn.onclick = () => showImg(imgSrc, btn);
    thumbs.appendChild(btn);
  });

  if (p.video) {
    const vBtn = document.createElement("button");
    vBtn.type = "button";
    vBtn.className = "thumb-btn";
    vBtn.textContent = "▶ Video";
    vBtn.onclick = () => showVid(p.video, vBtn);
    thumbs.appendChild(vBtn);
  }

  if (allImages[0]) showImg(allImages[0], thumbs.firstChild);
}

function renderDetailOptions() {
  const p = state.activeProduct;
  const colors = p.colors && p.colors.length ? p.colors : ["Standard"];
  const sizes = p.sizes && p.sizes.length ? p.sizes : ["Standard"];

  document.getElementById("detailColors").innerHTML = colors.map(c => `
    <button type="button" class="swatch-pill ${state.selectedColor === c ? "active" : ""}" onclick="pickColor('${c}')">${c}</button>
  `).join("");

  document.getElementById("detailSizes").innerHTML = sizes.map(s => `
    <button type="button" class="size-pill ${state.selectedSize === s ? "active" : ""}" onclick="pickSize('${s}')">${s}</button>
  `).join("");
}

window.pickColor = function (c) { state.selectedColor = c; renderDetailOptions(); };
window.pickSize = function (s) { state.selectedSize = s; renderDetailOptions(); };

window.toggleWishlist = function (id) {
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

window.quickAddToCart = function (id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  addItemToCart(p, (p.colors && p.colors[0]) || "Default", (p.sizes && p.sizes[0]) || "Standard");
};

function addItemToCart(p, color, size) {
  const img = p.image || (p.images && p.images[0]) || "";
  const existing = state.cart.find(i => i.id === p.id && i.color === color && i.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: p.id, title: p.title, price: Number(p.price), image: img, color, size, qty: 1 });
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
  const dc = document.getElementById("desktopCartCount");
  const mc = document.getElementById("mobileCartCount");
  const dw = document.getElementById("desktopWishCount");
  if (dc) dc.textContent = totalQty;
  if (mc) mc.textContent = totalQty;
  if (dw) dw.textContent = state.wishlist.length;
}

function openCart() {
  renderCart();
  document.getElementById("cartModal").classList.add("open");
}

function renderCart() {
  const listEl = document.getElementById("cartItemsList");
  const checkoutEl = document.getElementById("checkoutPanel");

  if (!state.cart.length) {
    listEl.innerHTML = `<p style="text-align:center;padding:24px;color:#516860;">Your cart is empty.</p>`;
    checkoutEl.style.display = "none";
    return;
  }

  checkoutEl.style.display = "block";
  listEl.innerHTML = state.cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.title}" />
      <div class="cart-item-info">
        <h5>${item.title}</h5>
        <small>${item.color} • ${item.size} • Rs. ${(item.price * item.qty).toLocaleString()}</small>
      </div>
      <div class="qty-controls">
        <button type="button" onclick="changeQty(${idx}, -1)">-</button>
        <span>${item.qty}</span>
        <button type="button" onclick="changeQty(${idx}, 1)">+</button>
        <button type="button" class="remove-item-btn" onclick="removeCartItem(${idx})" title="Remove">✕</button>
      </div>
    </div>
  `).join("");

  const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById("cartTotalAmount").textContent = `Rs. ${total.toLocaleString()}`;
}

window.changeQty = function (idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
};

window.removeCartItem = function (idx) {
  state.cart.splice(idx, 1);
  saveCart();
};

function setupEventListeners() {
  document.getElementById("heroShopBtn")?.addEventListener("click", () => {
    document.getElementById("productsSection")?.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("heroMuteBtn")?.addEventListener("click", () => {
    const vid = document.getElementById("heroPromoVideo");
    const btn = document.getElementById("heroMuteBtn");
    if (!vid) return;
    vid.muted = !vid.muted;
    btn.textContent = vid.muted ? "🔇" : "🔊";
  });

  document.getElementById("mobileSearchInput")?.addEventListener("input", e => {
    state.search = e.target.value;
    renderProducts();
  });
  document.getElementById("desktopSearchInput")?.addEventListener("input", e => {
    state.search = e.target.value;
    renderProducts();
  });
  document.getElementById("desktopSearchBtn")?.addEventListener("click", () => {
    state.search = document.getElementById("desktopSearchInput").value;
    renderProducts();
  });

  document.getElementById("sortSelect")?.addEventListener("change", e => {
    state.sort = e.target.value;
    renderProducts();
  });

  document.getElementById("closeProductModal")?.addEventListener("click", () => {
    document.getElementById("detailMediaStage").innerHTML = "";
    document.getElementById("productModal").classList.remove("open");
  });
  document.getElementById("detailWishBtn")?.addEventListener("click", () => {
    if (state.activeProduct) toggleWishlist(state.activeProduct.id);
  });
  document.getElementById("detailAddToCartBtn")?.addEventListener("click", () => {
    if (state.activeProduct) {
      addItemToCart(state.activeProduct, state.selectedColor, state.selectedSize);
      document.getElementById("productModal").classList.remove("open");
    }
  });
  document.getElementById("detailQuickWaBtn")?.addEventListener("click", () => {
    if (state.activeProduct) {
      addItemToCart(state.activeProduct, state.selectedColor, state.selectedSize);
      document.getElementById("productModal").classList.remove("open");
      openCart();
    }
  });

  document.getElementById("shareProductBtn")?.addEventListener("click", async () => {
    if (!state.activeProduct) return;
    if (navigator.share) {
      await navigator.share({ title: state.activeProduct.title, text: `Check ${state.activeProduct.title} on kk.store!`, url: location.href });
    } else {
      navigator.clipboard?.writeText(location.href);
      showToast("Product link copied!");
    }
  });

  document.getElementById("desktopCartBtn")?.addEventListener("click", openCart);
  document.getElementById("mobileCartBtn")?.addEventListener("click", openCart);
  document.getElementById("closeCartModal")?.addEventListener("click", () => {
    document.getElementById("cartModal").classList.remove("open");
  });
  document.getElementById("clearCartBtn")?.addEventListener("click", () => {
    state.cart = [];
    saveCart();
    showToast("Cart cleared!");
  });

  document.querySelectorAll(".copy-num-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      navigator.clipboard?.writeText(btn.dataset.copy);
      showToast(`Copied: ${btn.dataset.copy}`);
    });
  });

  // WhatsApp Order Submit (Works on Mobile PWA + PC)
  document.getElementById("checkoutForm")?.addEventListener("submit", e => {
    e.preventDefault();
    if (!state.cart.length) {
      showToast("Cart is empty!");
      return;
    }

    const nameEl = document.getElementById("custName");
    const phoneEl = document.getElementById("custPhone");
    const addrEl = document.getElementById("custAddress");

    const name = nameEl.value.trim();
    const phone = phoneEl.value.trim();
    const address = addrEl.value.trim();

    if (!name || !phone || !address) {
      showToast("Name, Phone aur Address zaroor likhein!");
      if (!name) nameEl.focus();
      else if (!phone) phoneEl.focus();
      else addrEl.focus();
      return;
    }

    const tid = document.getElementById("custTid").value.trim();
    const payMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || "Cash on Delivery";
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
    const waUrl = `https://api.whatsapp.com/send?phone=${waNumber}&text=${encodeURIComponent(msg)}`;

    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      window.location.href = waUrl;
    } else {
      window.open(waUrl, "_blank", "noopener");
    }
  });

  document.getElementById("desktopWishlistBtn")?.addEventListener("click", () => {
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
        document.getElementById("mobileSearchInput")?.focus();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (nav === "wishlist") {
        state.category = "WishlistOnly";
        document.getElementById("currentCategoryTitle").textContent = "My Wishlist";
        renderProducts();
      } else if (nav === "orders") {
        openInfoModal("Payment & Support", `
          <p><strong>Easypaisa:</strong> ${state.settings.easypaisa}</p>
          <p><strong>JazzCash:</strong> ${state.settings.jazzcash}</p>
          <p><strong>WhatsApp Order:</strong> +${state.settings.whatsapp}</p>
        `);
      }
    });
  });

  document.getElementById("menuToggleBtn")?.addEventListener("click", () => {
    openInfoModal("Categories", CATEGORIES.map(c =>
      `<button type="button" class="admin-sec-btn" style="margin:4px;" onclick="selectCategory('${c.name}'); document.getElementById('infoModal').classList.remove('open');">${c.icon} ${c.name}</button>`
    ).join(""));
  });

  document.getElementById("closeInfoModal")?.addEventListener("click", () => {
    document.getElementById("infoModal").classList.remove("open");
  });

  [document.getElementById("downloadAppBtn"), document.getElementById("mobileStripInstallBtn"), document.getElementById("heroAppBtn")].forEach(btn => {
    btn?.addEventListener("click", triggerAppInstall);
  });
}

function openInfoModal(title, html) {
  document.getElementById("infoModalTitle").textContent = title;
  document.getElementById("infoModalBody").innerHTML = html;
  document.getElementById("infoModal").classList.add("open");
}

function setupSecret10TapAdmin() {
  const logo = document.getElementById("brandLogo");
  if (!logo) return;
  let tapCount = 0;
  let resetTimer = null;

  logo.addEventListener("click", () => {
    tapCount += 1;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { tapCount = 0; }, 3500);

    if (tapCount >= 10) {
      tapCount = 0;
      if (typeof window.openAdminPanel === "function") {
        window.openAdminPanel();
      }
    }
  });
}

function registerPWA() {
  try {
    const c = document.createElement("canvas");
    c.width = 180; c.height = 180;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0d3b2e";
    ctx.fillRect(0, 0, 180, 180);
    ctx.fillStyle = "#5ef0ad";
    ctx.font = "bold 76px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("kk", 90, 92);
    const link = document.createElement("link");
    link.rel = "apple-touch-icon";
    link.href = c.toDataURL("image/png");
    document.head.appendChild(link);
  } catch {}

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  const isInstalledApp =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isInstalledApp) hideInstallButtons();

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    state.deferredPrompt = e;
    const hdrBtn = document.getElementById("downloadAppBtn");
    if (hdrBtn) hdrBtn.querySelector("span").textContent = "Install App";
  });

  window.addEventListener("appinstalled", () => {
    state.deferredPrompt = null;
    hideInstallButtons();
    showToast("✓ kk.store App Installed!");
  });
}

function hideInstallButtons() {
  document.getElementById("downloadAppBtn")?.style.setProperty("display", "none", "important");
  document.querySelector(".app-install-strip")?.style.setProperty("display", "none", "important");
  document.getElementById("heroAppBtn")?.style.setProperty("display", "none", "important");
}

async function triggerAppInstall() {
  if (typeof navigator.install === "function") {
    try { await navigator.install(); return; } catch {}
  }

  if (state.deferredPrompt) {
    state.deferredPrompt.prompt();
    const { outcome } = await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    if (outcome === "accepted") {
      hideInstallButtons();
      showToast("Installing kk.store App...");
    }
    return;
  }

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  if (isIOS) {
    openInfoModal("kk.store App", `
      <div style="text-align:center;padding:8px;">
        <img src="icon.svg" style="width:68px;height:68px;border-radius:16px;margin-bottom:10px;" />
        <h4>kk.store Official App</h4>
        <p style="font-size:0.88rem;color:#516860;margin:8px 0 12px;">
          Neeche <b>Share ⎋</b> button dabayein aur <b>"Add to Home Screen"</b> par tap karein.
        </p>
      </div>
    `);
  } else {
    showToast("Address bar ke Install icon par click karein!");
  }
}

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}