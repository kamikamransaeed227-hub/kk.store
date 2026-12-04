const STORAGE_KEYS = {
  PRODUCTS: "kk_store_products_v2",
  CART: "kk_store_cart_v2",
  WISHLIST: "kk_store_wishlist_v2",
  SETTINGS: "kk_store_settings_v2",
  ORDERS: "kk_store_orders_v2",
  REVIEWS: "kk_store_reviews_v2",
  SERVER_SIG: "kk_store_server_sig_v2",
  LOCAL_DIRTY: "kk_store_local_dirty_v2"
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
    title: "Aurora Chrono Watch",
    category: "Watches",
    price: 5400,
    oldPrice: 7500,
    rating: 4.9,
    reviews: 165,
    colors: ["Emerald Gold", "Jet Black", "Silver"],
    sizes: ["44mm", "46mm"],
    desc: "Luxury emerald dial chronograph watch with sapphire glass & premium leather strap.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect x='80' y='12' width='40' height='136' rx='10' fill='%23051610' stroke='%231ef295' stroke-width='2'/><circle cx='100' cy='80' r='36' fill='%230a2b1e' stroke='%231ef295' stroke-width='4'/><line x1='100' y1='80' x2='100' y2='58' stroke='%23d6c37e' stroke-width='3' stroke-linecap='round'/><line x1='100' y1='80' x2='116' y2='86' stroke='%231ef295' stroke-width='3' stroke-linecap='round'/></svg>",
    images: [],
    video: ""
  },
  {
    id: "kk-102",
    title: "Velocity ANC Headphones",
    category: "Electronics",
    price: 3850,
    oldPrice: 5200,
    rating: 4.9,
    reviews: 210,
    colors: ["Matte Black", "Emerald"],
    sizes: ["Standard"],
    desc: "Active noise cancellation studio headphones with 40-hour battery & deep bass.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><path d='M55 95 C55 45, 145 45, 145 95' fill='none' stroke='%231ef295' stroke-width='9' stroke-linecap='round'/><rect x='42' y='82' width='24' height='46' rx='10' fill='%23092118' stroke='%231ef295' stroke-width='3'/><rect x='134' y='82' width='24' height='46' rx='10' fill='%23092118' stroke='%231ef295' stroke-width='3'/></svg>",
    images: [],
    video: ""
  },
  {
    id: "kk-103",
    title: "Ultra Run Pro Shoes",
    category: "Shoes",
    price: 4500,
    oldPrice: 6200,
    rating: 4.9,
    reviews: 128,
    colors: ["Mint/Black", "White", "Sky Blue"],
    sizes: ["7", "8", "8.5", "9", "10"],
    desc: "Built for speed and endurance. Superior cushioning & glowing sport sole.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160'><path d='M30 110 C60 115, 160 115, 210 95 C220 90, 215 118, 195 122 C135 130, 55 128, 25 118 Z' fill='%231ef295'/><path d='M35 108 L65 65 L98 78 C125 88, 160 68, 195 82 L208 96 C165 112, 75 112, 35 108 Z' fill='%230b261c' stroke='%231ef295' stroke-width='3'/></svg>",
    images: [],
    video: ""
  },
  {
    id: "kk-104",
    title: "Elite Leather Travel Bag",
    category: "Fashion",
    price: 3900,
    oldPrice: 5400,
    rating: 4.8,
    reviews: 95,
    colors: ["Black", "Dark Brown"],
    sizes: ["Standard"],
    desc: "Premium luxury leather travel duffle bag with waterproof lining.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect x='38' y='54' width='124' height='74' rx='18' fill='%23092118' stroke='%231ef295' stroke-width='3'/><path d='M75 54 C75 30, 125 30, 125 54' fill='none' stroke='%23d6c37e' stroke-width='5'/></svg>",
    images: [],
    video: ""
  },
  {
    id: "kk-105",
    title: "kk Pro ANC Earbuds",
    category: "Electronics",
    price: 2850,
    oldPrice: 4000,
    rating: 4.7,
    reviews: 180,
    colors: ["Emerald", "Black"],
    sizes: ["Standard"],
    desc: "Active noise cancellation, 36-hour battery & wireless fast charging.",
    image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect x='50' y='35' width='100' height='90' rx='26' fill='%23092118' stroke='%231ef295' stroke-width='3'/><rect x='50' y='35' width='100' height='28' rx='14' fill='%231ef295'/></svg>",
    images: [],
    video: ""
  }
];

const DEFAULT_REVIEWS = [
  { name: "Hamza Khan", stars: 5, text: "Original quality hai aur delivery 2 din mein mil gayi. Recommended!", date: "2 days ago" },
  { name: "Ayesha Tariq", stars: 5, text: "Bilkul waisa hi mila jaisa video aur photos mein tha. Zabardast!", date: "5 days ago" }
];

const IDB_NAME = "kk_store_db";
const IDB_STORE = "kv";
const blobUrlCache = {};

function idbSet(key, value) {
  return new Promise(resolve => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(value, key);
        tx.oncomplete = () => { db.close(); resolve(true); };
        tx.onerror = () => { db.close(); resolve(false); };
      };
      req.onerror = () => resolve(false);
    } catch { resolve(false); }
  });
}

function idbGet(key) {
  return new Promise(resolve => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction(IDB_STORE, "readonly");
        const getReq = tx.objectStore(IDB_STORE).get(key);
        getReq.onsuccess = () => { db.close(); resolve(getReq.result ?? null); };
        getReq.onerror = () => { db.close(); resolve(null); };
      };
      req.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
}

async function resolveMediaUrl(src) {
  if (!src) return "";
  if (!src.startsWith("idb://")) return src;
  if (blobUrlCache[src]) return blobUrlCache[src];
  const blob = await idbGet(src);
  if (blob instanceof Blob) {
    blobUrlCache[src] = URL.createObjectURL(blob);
    return blobUrlCache[src];
  }
  return "";
}

function extractYouTubeId(url) {
  const m = (url || "").match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  return m ? m[1] : null;
}

let state = {
  products: safeJSON(STORAGE_KEYS.PRODUCTS, null) || [...DEFAULT_PRODUCTS],
  cart: safeJSON(STORAGE_KEYS.CART, []),
  wishlist: safeJSON(STORAGE_KEYS.WISHLIST, []),
  settings: safeJSON(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS),
  orders: safeJSON(STORAGE_KEYS.ORDERS, []),
  reviewsMap: safeJSON(STORAGE_KEYS.REVIEWS, {}),
  category: "All",
  search: "",
  sort: "featured",
  activeProduct: null,
  selectedColor: "",
  selectedSize: "",
  deferredPrompt: null,
  lastOrderText: ""
};

function safeJSON(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch { return fallback; }
}

async function saveProducts(products, isLocalEdit = true) {
  state.products = products;
  if (isLocalEdit) {
    try { localStorage.setItem(STORAGE_KEYS.LOCAL_DIRTY, "1"); } catch {}
  }
  await idbSet(STORAGE_KEYS.PRODUCTS, products);
  try { localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products)); } catch {}
  renderAll();
}

async function saveSettings(newSettings) {
  state.settings = newSettings;
  await idbSet(STORAGE_KEYS.SETTINGS, newSettings);
  try { localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings)); } catch {}
  renderAll();
}

async function saveOrders(orders) {
  state.orders = orders;
  await idbSet(STORAGE_KEYS.ORDERS, orders);
  try { localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders)); } catch {}
  updateBadges();
}

window.kkApp = {
  state,
  STORAGE_KEYS,
  DEFAULT_PRODUCTS,
  renderAll,
  showToast,
  loadProducts,
  saveProducts,
  saveSettings,
  idbSet,
  idbGet
};

document.addEventListener("DOMContentLoaded", async () => {
  renderAll();
  registerPWA();
  setupEventListeners();
  setupSecret10TapAdmin();

  const prevCount = state.products.length;
  await Promise.all([loadSettings(), loadOrders(), loadLocalProductsFast()]);
  if (state.products.length !== prevCount) renderAll();

  syncFromServerJson(false);
});

async function loadSettings() {
  const s = await idbGet(STORAGE_KEYS.SETTINGS);
  if (s && typeof s === "object") {
    state.settings = { ...DEFAULT_SETTINGS, ...s };
  }
}

async function loadOrders() {
  const o = await idbGet(STORAGE_KEYS.ORDERS);
  if (Array.isArray(o)) state.orders = o;
}

async function loadLocalProductsFast() {
  const idbProds = await idbGet(STORAGE_KEYS.PRODUCTS);
  if (Array.isArray(idbProds) && idbProds.length > 0) {
    state.products = idbProds;
  }
}

async function loadProducts() {
  await loadLocalProductsFast();
  await syncFromServerJson(false);
}

window.forceSyncNow = function () {
  localStorage.removeItem(STORAGE_KEYS.SERVER_SIG);
  localStorage.removeItem(STORAGE_KEYS.LOCAL_DIRTY);
  showToast("Syncing products...");
  syncFromServerJson(true);
};

async function fetchJsonText(url) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.text();
}

async function syncFromServerJson(showResult = false) {
  try {
    let text = "";
    try {
      text = await fetchJsonText(`./products.json?t=${Date.now()}`);
    } catch {
      text = await fetchJsonText(`https://raw.githubusercontent.com/kamikamransaeed227-hub/kk.store/main/products.json?t=${Date.now()}`);
    }

    const serverProds = JSON.parse(text);
    if (!Array.isArray(serverProds) || serverProds.length === 0) {
      if (showResult) showToast("Server products.json empty hai!");
      return;
    }

    const serverSig = `${text.length}:${text.slice(0, 80)}:${text.slice(-80)}`;
    const lastSig = localStorage.getItem(STORAGE_KEYS.SERVER_SIG);
    const isDirty = localStorage.getItem(STORAGE_KEYS.LOCAL_DIRTY) === "1";

    if (showResult || serverSig !== lastSig || !isDirty || state.products.length !== serverProds.length) {
      if (isDirty && !showResult) {
        const serverIds = new Set(serverProds.map(p => p.id));
        const localExtras = state.products.filter(p => !serverIds.has(p.id) && !p.id.startsWith("kk-10"));
        state.products = [...localExtras, ...serverProds];
      } else {
        state.products = serverProds;
      }
      localStorage.setItem(STORAGE_KEYS.SERVER_SIG, serverSig);
      await idbSet(STORAGE_KEYS.PRODUCTS, state.products);
      try { localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(state.products)); } catch {}
      renderAll();
      if (showResult || state.products.length > 5) {
        showToast(`✓ ${state.products.length} Products Loaded!`);
      }
    }
  } catch (err) {
    if (showResult) showToast("Sync Error: " + (err.message || "Check Internet"));
  }
}

function renderAll() {
  renderHero();
  renderCategories();
  renderProducts();
  updateBadges();
}

async function renderHero() {
  const img = document.getElementById("heroShowcaseImg");
  const vid = document.getElementById("heroPromoVideo");
  const ifr = document.getElementById("heroPromoIframe");
  const muteBtn = document.getElementById("heroMuteBtn");
  if (!img || !vid || !ifr) return;

  const fallbackImg = () => {
    vid.style.display = "none";
    ifr.style.display = "none";
    muteBtn.style.display = "none";
    img.style.display = "block";
    if (state.products.length > 0) {
      img.src = state.products[0].image || (state.products[0].images && state.products[0].images[0]) || "";
    }
  };

  const firstWithVideo = state.products.find(p => p.video && p.video.trim());
  const heroVideoSrc = (state.settings.heroVideo || "").trim() || (firstWithVideo ? firstWithVideo.video : "");

  if (!heroVideoSrc) {
    fallbackImg();
    return;
  }

  const ytId = extractYouTubeId(heroVideoSrc);
  if (ytId) {
    img.style.display = "none";
    vid.style.display = "none";
    muteBtn.style.display = "none";
    ifr.style.display = "block";
    const embedUrl = `https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}`;
    if (ifr.src !== embedUrl) ifr.src = embedUrl;
    return;
  }

  const resolved = await resolveMediaUrl(heroVideoSrc);
  if (!resolved) {
    fallbackImg();
    return;
  }

  img.style.display = "none";
  ifr.style.display = "none";
  vid.style.display = "block";
  muteBtn.style.display = "block";
  vid.muted = true;
  vid.defaultMuted = true;
  vid.playsInline = true;
  vid.onerror = fallbackImg;

  if (vid.dataset.sourceKey !== heroVideoSrc) {
    vid.dataset.sourceKey = heroVideoSrc;
    vid.src = resolved;
    vid.load();
    vid.play().catch(() => {});
  }
}

function renderCategories() {
  const bar = document.getElementById("categoryBar");
  if (!bar) return;
  bar.innerHTML = CATEGORIES.map(c => `
    <button class="cat-pill ${state.category === c.name ? "active" : ""}" type="button" onclick="selectCategory('${c.name}')">
      <span class="cat-icon-box">${c.icon}</span>
      <span>${c.name === "All" ? "NEW ARRIVALS" : c.name.toUpperCase()}</span>
    </button>
  `).join("");
}

window.selectCategory = function (cat) {
  state.category = cat;
  const titleEl = document.getElementById("currentCategoryTitle");
  if (titleEl) titleEl.textContent = cat === "All" ? "Featured Collection" : cat;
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
  if (countEl) {
    countEl.innerHTML = `${list.length} items available <button type="button" onclick="forceSyncNow()" style="margin-left:8px;background:rgba(30,242,149,0.16);color:#1ef295;border:1px solid rgba(30,242,149,0.4);padding:2px 9px;border-radius:999px;font-size:0.72rem;font-weight:800;cursor:pointer;">↻ Sync</button>`;
  }

  if (!list.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:30px;color:#98bdb0;">No products found.</p>`;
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
            ${isWish ? "❤️" : "♡"}
          </button>
          <img src="${thumb}" alt="${p.title}" />
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3 class="card-title">${p.title}</h3>
            <span class="card-price">Rs. ${Number(p.price).toLocaleString()}</span>
          </div>
          <div class="card-stars">★★★★★</div>
          <span class="card-cat">${p.desc || p.category}</span>
          <div class="card-actions">
            <button class="btn-buy-now" type="button" onclick="event.stopPropagation(); buyNowProduct('${p.id}')">BUY NOW</button>
            <button class="btn-add-cart" type="button" onclick="event.stopPropagation(); quickAddToCart('${p.id}')">Add to Cart</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

window.buyNowProduct = function (id) {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  addItemToCart(p, (p.colors && p.colors[0]) || "Default", (p.sizes && p.sizes[0]) || "Standard");
  openCart();
};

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
  document.getElementById("detailDesc").textContent = p.desc || "Premium quality product from kk.store.";
  document.getElementById("detailWishBtn").textContent = state.wishlist.includes(p.id) ? "❤️" : "♡";

  renderDetailMedia(p);
  renderDetailOptions();
  renderDetailReviews(p);
  document.getElementById("productModal").classList.add("open");
};

function renderDetailReviews(p) {
  const card = document.querySelector(".detail-info-card");
  const bottomActions = document.querySelector(".detail-bottom-actions");
  if (!card || !bottomActions) return;

  let box = document.getElementById("detailReviewsBox");
  if (!box) {
    box = document.createElement("div");
    box.id = "detailReviewsBox";
    box.className = "detail-block";
    card.insertBefore(box, bottomActions);
  }

  const userReviews = state.reviewsMap[p.id] || [];
  const list = [...userReviews, ...DEFAULT_REVIEWS];
  const totalCount = (p.reviews || 40) + userReviews.length;
  document.getElementById("detailRating").textContent = `★ ${p.rating || 4.8} (${totalCount})`;

  box.innerHTML = `
    <h4>Customer Reviews (${totalCount})</h4>
    <div style="display:flex;flex-direction:column;gap:6px;max-height:130px;overflow-y:auto;margin-bottom:8px;">
      ${list.map(r => `
        <div style="background:#04150f;border:1px solid rgba(30,242,149,0.2);border-radius:10px;padding:8px;">
          <div style="display:flex;justify-content:space-between;font-size:0.76rem;margin-bottom:2px;">
            <strong style="color:#fff;">${r.name}</strong>
            <span style="color:#f6c445;">${"★".repeat(r.stars || 5)}</span>
          </div>
          <p style="font-size:0.78rem;color:#98bdb0;margin:0;">${r.text}</p>
        </div>
      `).join("")}
    </div>
    <div style="display:flex;flex-direction:column;gap:6px;background:#04150f;border:1px solid rgba(30,242,149,0.22);padding:8px;border-radius:12px;">
      <div style="display:flex;gap:6px;">
        <input id="revNameInput" type="text" placeholder="Your Name" style="flex:1;padding:7px 9px;border-radius:8px;border:1px solid rgba(30,242,149,0.25);background:#092118;color:#fff;font-size:0.8rem;" />
        <select id="revStarsInput" style="padding:7px;border-radius:8px;border:1px solid rgba(30,242,149,0.25);background:#092118;color:#f6c445;font-size:0.8rem;">
          <option value="5">★★★★★</option>
          <option value="4">★★★★</option>
          <option value="3">★★★</option>
          <option value="2">★★</option>
          <option value="1">★</option>
        </select>
      </div>
      <div style="display:flex;gap:6px;">
        <input id="revTextInput" type="text" placeholder="Apna review likhein..." style="flex:1;padding:7px 9px;border-radius:8px;border:1px solid rgba(30,242,149,0.25);background:#092118;color:#fff;font-size:0.8rem;" />
        <button type="button" onclick="submitProductReview('${p.id}')" style="background:#1ef295;color:#031810;border:none;padding:7px 12px;border-radius:8px;font-weight:800;font-size:0.78rem;cursor:pointer;">Post</button>
      </div>
    </div>
  `;
}

window.submitProductReview = function (productId) {
  const name = document.getElementById("revNameInput")?.value.trim() || "Verified Buyer";
  const stars = Number(document.getElementById("revStarsInput")?.value || 5);
  const text = document.getElementById("revTextInput")?.value.trim();
  if (!text) {
    showToast("Review likh kar Post dabayein!");
    return;
  }
  if (!state.reviewsMap[productId]) state.reviewsMap[productId] = [];
  state.reviewsMap[productId].unshift({ name, stars, text, date: "Just now" });
  try { localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(state.reviewsMap)); } catch {}
  renderDetailReviews(state.activeProduct);
  showToast("✓ Shukriya! Review post ho gaya.");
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

  const showVid = async (vidUrl, btn) => {
    thumbs.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
    stage.innerHTML = `<p style="color:#1ef295;font-weight:700;">Loading video...</p>`;

    const ytId = extractYouTubeId(vidUrl);
    if (ytId) {
      stage.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytId}" allowfullscreen></iframe>`;
      return;
    }

    const resolved = await resolveMediaUrl(vidUrl);
    if (!resolved) {
      stage.innerHTML = `<p style="color:#ff8a80;font-size:0.85rem;">Ye video sirf us device par chalegi jahan se upload ki gayi (online ke liye Video URL lagayein).</p>`;
      return;
    }
    stage.innerHTML = `<video controls autoplay playsinline src="${resolved}"></video>`;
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
  try { localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist)); } catch {}
  renderProducts();
  updateBadges();
  if (state.activeProduct && state.activeProduct.id === id) {
    document.getElementById("detailWishBtn").textContent = state.wishlist.includes(id) ? "❤️" : "♡";
  }
};

window.quickAddToCart = function (id) {
  const p = state.products.find(x => x.id === id);
  if (p) addItemToCart(p, (p.colors && p.colors[0]) || "Default", (p.sizes && p.sizes[0]) || "Standard");
};

function addItemToCart(p, color, size) {
  const img = p.image || (p.images && p.images[0]) || "";
  const existing = state.cart.find(i => i.id === p.id && i.color === color && i.size === size);
  if (existing) existing.qty += 1;
  else state.cart.push({ id: p.id, title: p.title, price: Number(p.price), image: img, color, size, qty: 1 });
  saveCart();
  showToast(`${p.title} added to cart!`);
}

function saveCart() {
  try { localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart)); } catch {}
  updateBadges();
  renderCart();
}

function updateBadges() {
  const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const dc = document.getElementById("desktopCartCount");
  const mc = document.getElementById("mobileCartCount");
  const dw = document.getElementById("desktopWishCount");
  const dor = document.getElementById("desktopOrdersCount");
  if (dc) dc.textContent = totalQty;
  if (mc) mc.textContent = totalQty;
  if (dw) dw.textContent = state.wishlist.length;
  if (dor) dor.textContent = state.orders.length;
}

function openCart() {
  document.getElementById("waErrorMsg").style.display = "none";
  document.getElementById("waFallbackBox").style.display = "none";
  renderCart();
  document.getElementById("cartModal").classList.add("open");
}

function renderCart() {
  const listEl = document.getElementById("cartItemsList");
  const checkoutEl = document.getElementById("checkoutPanel");
  if (!state.cart.length) {
    listEl.innerHTML = `<p style="text-align:center;padding:24px;color:#98bdb0;">Your cart is empty.</p>`;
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
        <button type="button" class="remove-item-btn" onclick="removeCartItem(${idx})">✕</button>
      </div>
    </div>
  `).join("");
  document.getElementById("cartTotalAmount").textContent = `Rs. ${state.cart.reduce((s, i) => s + i.price * i.qty, 0).toLocaleString()}`;
}

window.changeQty = function (idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  saveCart();
};
window.removeCartItem = function (idx) { state.cart.splice(idx, 1); saveCart(); };

function openOrderHistory() {
  if (!state.orders.length) {
    openInfoModal("Order History", `
      <p style="color:#98bdb0;text-align:center;padding:18px 0;">Abhi tak koi order nahi hua.</p>
      <div style="border-top:1px solid rgba(30,242,149,0.2);padding-top:12px;font-size:0.84rem;">
        <p><strong>Easypaisa:</strong> ${state.settings.easypaisa}</p>
        <p><strong>JazzCash:</strong> ${state.settings.jazzcash}</p>
        <p><strong>WhatsApp:</strong> +${state.settings.whatsapp}</p>
      </div>
    `);
    return;
  }
  const listHtml = state.orders.map((o, idx) => `
    <div style="background:#04150f;border:1px solid rgba(30,242,149,0.22);border-radius:14px;padding:12px;margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#98bdb0;margin-bottom:4px;">
        <strong>#${o.id}</strong><span>${o.date}</span>
      </div>
      <div style="font-size:0.84rem;color:#fff;margin-bottom:6px;">
        ${o.items.map(i => `${i.title} (${i.size}) x${i.qty}`).join(", ")}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.82rem;">
        <strong style="color:#1ef295;">Rs. ${Number(o.total).toLocaleString()} • ${o.payment}</strong>
        <button type="button" class="copy-num-btn" onclick="resendOrderWA(${idx})">Re-Send WA</button>
      </div>
    </div>
  `).join("");
  openInfoModal("Order History (" + state.orders.length + ")", `
    <div style="max-height:58vh;overflow-y:auto;">${listHtml}</div>
    <button type="button" class="admin-sec-btn" style="width:100%;margin-top:8px;color:#ff8a80;" onclick="clearOrderHistory()">Clear Order History</button>
  `);
}

window.resendOrderWA = function (idx) {
  const o = state.orders[idx];
  if (!o) return;
  const waNumber = (state.settings.whatsapp || "923297104332").replace(/\D/g, "");
  const a = document.createElement("a");
  a.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(o.msg)}`;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  a.remove();
};

window.clearOrderHistory = async function () {
  if (!confirm("Clear all order history?")) return;
  await saveOrders([]);
  openOrderHistory();
  showToast("Order history cleared!");
};

function setupEventListeners() {
  document.getElementById("heroShopBtn")?.addEventListener("click", () => {
    document.getElementById("productsSection")?.scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("heroMuteBtn")?.addEventListener("click", () => {
    const vid = document.getElementById("heroPromoVideo");
    const btn = document.getElementById("heroMuteBtn");
    if (vid) { vid.muted = !vid.muted; btn.textContent = vid.muted ? "🔇" : "🔊"; }
  });

  document.getElementById("mobileSearchInput")?.addEventListener("input", e => { state.search = e.target.value; renderProducts(); });
  document.getElementById("desktopSearchInput")?.addEventListener("input", e => { state.search = e.target.value; renderProducts(); });
  document.getElementById("desktopSearchBtn")?.addEventListener("click", () => { state.search = document.getElementById("desktopSearchInput").value; renderProducts(); });
  document.getElementById("sortSelect")?.addEventListener("change", e => { state.sort = e.target.value; renderProducts(); });

  document.getElementById("closeProductModal")?.addEventListener("click", () => {
    document.getElementById("detailMediaStage").innerHTML = "";
    document.getElementById("productModal").classList.remove("open");
  });
  document.getElementById("detailWishBtn")?.addEventListener("click", () => { if (state.activeProduct) toggleWishlist(state.activeProduct.id); });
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
    if (navigator.share) await navigator.share({ title: state.activeProduct.title, text: `Check ${state.activeProduct.title} on kk.store!`, url: location.href });
    else { navigator.clipboard?.writeText(location.href); showToast("Product link copied!"); }
  });

  document.getElementById("desktopOrdersBtn")?.addEventListener("click", openOrderHistory);
  document.getElementById("desktopCartBtn")?.addEventListener("click", openCart);
  document.getElementById("mobileCartBtn")?.addEventListener("click", openCart);
  document.getElementById("closeCartModal")?.addEventListener("click", () => document.getElementById("cartModal").classList.remove("open"));
  document.getElementById("clearCartBtn")?.addEventListener("click", () => { state.cart = []; saveCart(); showToast("Cart cleared!"); });
  document.querySelectorAll(".copy-num-btn").forEach(btn => {
    btn.addEventListener("click", e => { e.preventDefault(); navigator.clipboard?.writeText(btn.dataset.copy); showToast(`Copied: ${btn.dataset.copy}`); });
  });

  document.getElementById("waSubmitBtn")?.addEventListener("click", async () => {
    const errEl = document.getElementById("waErrorMsg");
    const fallbackBox = document.getElementById("waFallbackBox");
    errEl.style.display = "none";

    if (!state.cart.length) { errEl.textContent = "Aapki cart khali hai!"; errEl.style.display = "block"; return; }
    const nameEl = document.getElementById("custName");
    const phoneEl = document.getElementById("custPhone");
    const addrEl = document.getElementById("custAddress");
    const name = nameEl.value.trim(), phone = phoneEl.value.trim(), address = addrEl.value.trim();

    if (!name || !phone || !address) {
      errEl.textContent = "Meharbani karke Name, Phone Number aur Address likhein!";
      errEl.style.display = "block";
      if (!name) nameEl.focus(); else if (!phone) phoneEl.focus(); else addrEl.focus();
      return;
    }

    const tid = document.getElementById("custTid").value.trim();
    const payMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || "Cash on Delivery";
    const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const orderId = "KK" + String(Date.now()).slice(-6);
    const itemsText = state.cart.map((i, idx) => `${idx + 1}. ${i.title} (${i.color}, ${i.size}) x${i.qty} = Rs. ${(i.price * i.qty).toLocaleString()}`).join("\n");
    const msg = `*NEW ORDER #${orderId} - kk.store*\n------------------------\n*Items:*\n${itemsText}\n\n*Total:* Rs. ${total.toLocaleString()}\n*Payment:* ${payMethod}${tid ? `\n*Transaction ID:* ${tid}` : ""}\n------------------------\n*Customer:* ${name}\n*Phone:* ${phone}\n*Address:* ${address}`;

    await saveOrders([{ id: orderId, date: new Date().toLocaleString(), items: state.cart.map(i => ({ title: i.title, size: i.size, qty: i.qty, price: i.price })), total, payment: payMethod, msg }, ...state.orders]);
    state.lastOrderText = msg;
    const waNumber = (state.settings.whatsapp || "923297104332").replace(/\D/g, "");
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;

    document.getElementById("waDirectLink").href = waUrl;
    fallbackBox.style.display = "block";

    const a = document.createElement("a");
    a.href = waUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
  });

  document.getElementById("waCopyOrderBtn")?.addEventListener("click", () => {
    if (state.lastOrderText) { navigator.clipboard?.writeText(state.lastOrderText); showToast("Order copied!"); }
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
      if (nav === "home") { selectCategory("All"); window.scrollTo({ top: 0, behavior: "smooth" }); }
      else if (nav === "search") { document.getElementById("mobileSearchInput")?.focus(); window.scrollTo({ top: 0, behavior: "smooth" }); }
      else if (nav === "wishlist") { state.category = "WishlistOnly"; document.getElementById("currentCategoryTitle").textContent = "My Wishlist"; renderProducts(); }
      else if (nav === "orders") openOrderHistory();
    });
  });

  document.getElementById("menuToggleBtn")?.addEventListener("click", () => {
    openInfoModal("Categories", CATEGORIES.map(c => `<button type="button" class="admin-sec-btn" style="margin:4px;" onclick="selectCategory('${c.name}'); document.getElementById('infoModal').classList.remove('open');">${c.icon} ${c.name}</button>`).join(""));
  });
  document.getElementById("closeInfoModal")?.addEventListener("click", () => document.getElementById("infoModal").classList.remove("open"));
  [document.getElementById("downloadAppBtn"), document.getElementById("mobileStripInstallBtn"), document.getElementById("heroAppBtn")].forEach(btn => btn?.addEventListener("click", triggerAppInstall));
}

function openInfoModal(title, html) {
  document.getElementById("infoModalTitle").textContent = title;
  document.getElementById("infoModalBody").innerHTML = html;
  document.getElementById("infoModal").classList.add("open");
}

function setupSecret10TapAdmin() {
  const logo = document.getElementById("brandLogo");
  if (!logo) return;
  let tapCount = 0, resetTimer = null;
  logo.addEventListener("click", () => {
    tapCount += 1;
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { tapCount = 0; }, 3500);
    if (tapCount >= 10) {
      tapCount = 0;
      if (typeof window.openAdminPanel === "function") window.openAdminPanel();
    }
  });
}

function registerPWA() {
  try {
    const c = document.createElement("canvas"); c.width = 180; c.height = 180;
    const ctx = c.getContext("2d"); ctx.fillStyle = "#04150f"; ctx.fillRect(0, 0, 180, 180);
    ctx.fillStyle = "#1ef295"; ctx.font = "bold 76px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("kk", 90, 92);
    const link = document.createElement("link"); link.rel = "apple-touch-icon"; link.href = c.toDataURL("image/png"); document.head.appendChild(link);
  } catch {}
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").then(reg => reg.update().catch(() => {})).catch(() => {});
  }
  if (window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true) hideInstallButtons();
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); state.deferredPrompt = e; });
  window.addEventListener("appinstalled", () => { state.deferredPrompt = null; hideInstallButtons(); showToast("✓ kk.store App Installed!"); });
}

function hideInstallButtons() {
  document.getElementById("downloadAppBtn")?.style.setProperty("display", "none", "important");
  document.querySelector(".app-install-strip")?.style.setProperty("display", "none", "important");
  document.getElementById("heroAppBtn")?.style.setProperty("display", "none", "important");
}

async function triggerAppInstall() {
  if (typeof navigator.install === "function") { try { await navigator.install(); return; } catch {} }
  if (state.deferredPrompt) {
    state.deferredPrompt.prompt();
    const { outcome } = await state.deferredPrompt.userChoice;
    state.deferredPrompt = null;
    if (outcome === "accepted") { hideInstallButtons(); showToast("Installing kk.store App..."); }
    return;
  }

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isIOS) {
    openInfoModal("Install kk.store App", `<div style="text-align:center;padding:8px;"><img src="icon.svg" style="width:68px;height:68px;border-radius:16px;margin-bottom:10px;" /><h4>kk.store Official App</h4><p style="font-size:0.88rem;color:#98bdb0;margin:8px 0 12px;">Neeche <b>Share ⎋</b> button dabayein aur <b>"Add to Home Screen"</b> par tap karein.</p></div>`);
  } else if (isMobile) {
    openInfoModal("Install kk.store App", `<div style="text-align:center;padding:8px;line-height:1.5;"><img src="icon.svg" style="width:64px;height:64px;border-radius:16px;margin-bottom:10px;" /><h4>kk.store App Install Karein</h4><p style="font-size:0.86rem;color:#98bdb0;margin:8px 0;">1. Normal Chrome tab kholein (Incognito mein nahi).<br/>2. Upar right side <b>⋮ (3 dots)</b> dabayein aur <b>"Install app"</b> ya <b>"Add to Home screen"</b> select karein.</p></div>`);
  } else {
    showToast("PC Address bar ke right side Install icon par click karein!");
  }
}

function showToast(msg) {
  const t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}
