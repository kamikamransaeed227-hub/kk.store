(function () {
  const DEFAULT_PRODUCTS = [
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
      desc: "Active noise cancellation, 36-hour battery backup & deep bass.",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect x='50' y='35' width='100' height='90' rx='26' fill='%230d3b2e'/><rect x='50' y='35' width='100' height='30' rx='15' fill='%231db978'/><circle cx='100' cy='88' r='6' fill='%23ffffff'/></svg>"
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
      desc: "Bluetooth calling, heart rate monitor, waterproof IP68.",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect x='80' y='12' width='40' height='136' rx='10' fill='%230d3b2e'/><rect x='62' y='40' width='76' height='80' rx='20' fill='%2318231f' stroke='%231db978' stroke-width='4'/><text x='100' y='86' font-size='20' font-weight='bold' text-anchor='middle' fill='%235ef0ad'>12:45</text></svg>"
    },
    {
      id: "kk-106",
      title: "LED Touch Desk Lamp & Organizer",
      category: "Home",
      price: 1750,
      oldPrice: 2400,
      rating: 4.7,
      reviews: 53,
      colors: ["White", "Mint"],
      sizes: ["Standard"],
      desc: "Eye-care rechargeable LED lamp with 3 brightness levels.",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect x='60' y='122' width='80' height='16' rx='8' fill='%230d3b2e'/><path d='M95 122 L95 55 L135 45' stroke='%231db978' stroke-width='8' fill='none' stroke-linecap='round'/><rect x='115' y='35' width='40' height='14' rx='7' fill='%230d3b2e'/></svg>"
    }
  ];

  const CATEGORIES = [
    { key: "All", label: "⚡ NEW ARRIVALS" },
    { key: "Shoes", label: "👟 SHOES" },
    { key: "Electronics", label: "🎧 ELECTRONICS" },
    { key: "Fashion", label: "👕 FASHION" },
    { key: "Watches", label: "⌚ WATCHES" },
    { key: "Home", label: "🏠 HOME" },
    { key: "Beauty", label: "✨ BEAUTY" },
    { key: "Sports", label: "🏆 SPORTS" }
  ];

  const DB_NAME = "kk_store_db";
  const STORE_NAME = "kv";
  let dbPromise = null;
  let deferredInstallPrompt = null;
  let activeDetailProduct = null;
  let selectedColor = "";
  let selectedSize = "";

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(resolve => {
      if (!window.indexedDB) return resolve(null);
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          if (!req.result.objectStoreNames.contains(STORE_NAME)) {
            req.result.createObjectStore(STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function idbGet(key) {
    const db = await openDB();
    if (!db) return null;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(key);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function idbSet(key, val) {
    const db = await openDB();
    if (!db) return false;
    return new Promise(resolve => {
      try {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(val, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  function safeLsGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeLsSet(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      return false;
    }
  }

  function getYoutubeEmbed(url) {
    if (!url) return "";
    const m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return m ? `https://www.youtube.com/embed/${m[1]}?autoplay=1&mute=1&loop=1&playlist=${m[1]}&rel=0` : "";
  }

  function getProductImages(p) {
    const raw = [p.image, ...(Array.isArray(p.images) ? p.images : [])].filter(Boolean);
    return Array.from(new Set(raw));
  }

  function escHtml(str) {
    return String(str || "").replace(/[&<>"']/g, s => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[s]));
  }

  window.kkApp = {
    DEFAULT_PRODUCTS,
    idbGet,
    idbSet,
    state: {
      products: [],
      cart: [],
      wishlist: [],
      orders: [],
      currentCategory: "All",
      searchQuery: "",
      sortBy: "featured",
      settings: {
        whatsapp: "923297104332",
        easypaisa: "03297104332",
        jazzcash: "03034340995",
        heroVideo: ""
      }
    },

    init: async function () {
      this.registerSW();
      this.state.settings = { ...this.state.settings, ...safeLsGet("kk_settings", {}) };
      this.state.cart = safeLsGet("kk_cart", []);
      this.state.wishlist = safeLsGet("kk_wishlist", []);
      this.state.orders = safeLsGet("kk_orders", []);

      this.updateBadges();
      this.applySettingsUI();
      this.renderCategories();
      this.bindEvents();

      await this.loadProductsFast();
      this.renderHeroMedia();
    },

    registerSW: function () {
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      }
      window.addEventListener("beforeinstallprompt", e => {
        e.preventDefault();
        deferredInstallPrompt = e;
      });
    },

    loadProductsFast: async function () {
      const adminEdited = localStorage.getItem("kk_admin_edited") === "v14";
      const cachedIdb = await idbGet("kk_products");
      const cachedLs = safeLsGet("kk_products", null);
      const localData = (Array.isArray(cachedIdb) && cachedIdb.length) ? cachedIdb : cachedLs;

      if (localData && localData.length) {
        this.state.products = localData;
        this.renderProducts();
        if (adminEdited) return;
      }

      try {
        const res = await fetch(`./products.json?v=${Date.now()}`, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length) {
            this.state.products = data;
            await idbSet("kk_products", data);
            this.renderProducts();
            return;
          }
        }
      } catch {}

      if (!this.state.products.length) {
        this.state.products = [...DEFAULT_PRODUCTS];
        this.renderProducts();
      }
    },

    syncFromGitHub: async function () {
      this.showToast("Syncing products...");
      try {
        const res = await fetch(`./products.json?v=${Date.now()}`, { cache: "no-store" });
        if (!res.ok) throw new Error("Fetch failed");
        const data = await res.json();
        if (Array.isArray(data) && data.length) {
          localStorage.removeItem("kk_admin_edited");
          this.state.products = data;
          await idbSet("kk_products", data);
          this.renderProducts();
          this.renderHeroMedia();
          this.showToast(`✓ Synced ${data.length} products!`);
          return;
        }
      } catch {
        this.showToast("Online products.json load nahi ho saki");
      }
    },

    saveProducts: async function (products) {
      this.state.products = products;
      localStorage.setItem("kk_admin_edited", "v14");
      await idbSet("kk_products", products);
      try {
        const json = JSON.stringify(products);
        if (json.length < 2500000) localStorage.setItem("kk_products", json);
        else localStorage.removeItem("kk_products");
      } catch {}
      this.renderProducts();
      this.renderHeroMedia();
    },

    saveSettings: async function (newSettings) {
      this.state.settings = { ...this.state.settings, ...newSettings };
      safeLsSet("kk_settings", this.state.settings);
      this.applySettingsUI();
      this.renderHeroMedia();
    },

    applySettingsUI: function () {
      const s = this.state.settings;
      document.querySelectorAll(".copy-num-btn").forEach(btn => {
        if (btn.closest(".pay-box")?.innerHTML.includes("Easypaisa")) {
          btn.dataset.copy = s.easypaisa;
          btn.textContent = `Copy: ${s.easypaisa}`;
        } else if (btn.closest(".pay-box")?.innerHTML.includes("JazzCash")) {
          btn.dataset.copy = s.jazzcash;
          btn.textContent = `Copy: ${s.jazzcash}`;
        }
      });
    },

    renderHeroMedia: async function () {
      const videoEl = document.getElementById("heroPromoVideo");
      const iframeEl = document.getElementById("heroPromoIframe");
      const imgEl = document.getElementById("heroShowcaseImg");
      const muteBtn = document.getElementById("heroMuteBtn");
      if (!videoEl || !iframeEl || !imgEl) return;

      videoEl.style.display = "none";
      iframeEl.style.display = "none";
      imgEl.style.display = "none";
      if (muteBtn) muteBtn.style.display = "none";

      const hv = (this.state.settings.heroVideo || "").trim();
      const yt = getYoutubeEmbed(hv);

      if (yt) {
        iframeEl.src = yt;
        iframeEl.style.display = "block";
        return;
      }

      if (hv) {
        let src = hv;
        if (hv.startsWith("idb://")) {
          const blob = await idbGet(hv);
          if (blob) src = URL.createObjectURL(blob);
          else src = "";
        }
        if (src) {
          videoEl.src = src;
          videoEl.muted = true;
          videoEl.style.display = "block";
          if (muteBtn) {
            muteBtn.style.display = "block";
            muteBtn.textContent = "🔇";
          }
          videoEl.play().catch(() => {});
          return;
        }
      }

      const firstProd = this.state.products[0];
      const imgs = firstProd ? getProductImages(firstProd) : [];
      if (imgs[0]) {
        imgEl.src = imgs[0];
        imgEl.style.display = "block";
      }
    },

    renderCategories: function () {
      const bar = document.getElementById("categoryBar");
      if (!bar) return;
      bar.innerHTML = CATEGORIES.map(c => `
        <button type="button" class="cat-pill ${this.state.currentCategory === c.key ? "active" : ""}" data-category="${c.key}">
          ${c.label}
        </button>
      `).join("");

      bar.querySelectorAll(".cat-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          this.state.currentCategory = btn.dataset.category;
          this.renderCategories();
          this.renderProducts();
        });
      });
    },

    renderProducts: function () {
      const grid = document.getElementById("productsGrid");
      const title = document.getElementById("currentCategoryTitle");
      const countText = document.getElementById("productCountText");
      if (!grid) return;

      let list = [...this.state.products];

      if (this.state.currentCategory !== "All") {
        list = list.filter(p => (p.category || "").toLowerCase() === this.state.currentCategory.toLowerCase());
      }
      if (this.state.searchQuery) {
        const q = this.state.searchQuery.toLowerCase();
        list = list.filter(p =>
          (p.title || "").toLowerCase().includes(q) ||
          (p.category || "").toLowerCase().includes(q) ||
          (p.desc || "").toLowerCase().includes(q)
        );
      }

      if (this.state.sortBy === "low") list.sort((a, b) => Number(a.price) - Number(b.price));
      else if (this.state.sortBy === "high") list.sort((a, b) => Number(b.price) - Number(a.price));
      else if (this.state.sortBy === "rating") list.sort((a, b) => (b.rating || 5) - (a.rating || 5));

      if (title) title.textContent = this.state.currentCategory === "All" ? "Featured Collection" : this.state.currentCategory;

      if (countText) {
        countText.innerHTML = `<span class="sub-count-wrap"><span>${list.length} items available</span> <button type="button" id="syncProductsBtn" class="sync-pill-btn">↻ Sync</button></span>`;
        document.getElementById("syncProductsBtn")?.addEventListener("click", () => this.syncFromGitHub());
      }

      if (!list.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:34px 16px;color:var(--muted);">Koi product nahi mila! "Sync" ya doosri category try karein.</div>`;
        return;
      }

      grid.innerHTML = list.map(p => {
        const price = Number(p.price) || 0;
        const oldPrice = Number(p.oldPrice) || 0;
        const discount = oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
        const imgs = getProductImages(p);
        const mainImg = imgs[0] || DEFAULT_PRODUCTS[0].image;
        const wished = this.state.wishlist.includes(p.id);

        return `
          <article class="product-card" data-id="${escHtml(p.id)}">
            <div class="card-media">
              ${discount ? `<span class="discount-badge">-${discount}%</span>` : ""}
              ${p.video ? `<span class="video-tag">▶ Video</span>` : ""}
              <img src="${mainImg}" alt="${escHtml(p.title)}" loading="lazy" decoding="async" />
              <button type="button" class="card-wish-btn ${wished ? "wished" : ""}" data-wish="${escHtml(p.id)}" aria-label="Wishlist">${wished ? "♥" : "♡"}</button>
            </div>
            <div class="card-body">
              <div class="card-title">${escHtml(p.title)}</div>
              <div class="card-price-row">
                <span class="card-price">Rs. ${price.toLocaleString()}</span>
                ${oldPrice > price ? `<span class="card-old-price">Rs. ${oldPrice.toLocaleString()}</span>` : ""}
              </div>
              <div class="card-meta-row">
                <div class="card-stars">★ ${p.rating || 4.8} <span>(${p.reviews || 45})</span></div>
                <div class="card-cat">${escHtml(p.category)}</div>
              </div>
              <div class="card-actions">
                <button type="button" class="btn-buy-now" data-buy="${escHtml(p.id)}">BUY NOW</button>
                <button type="button" class="btn-add-cart" data-add="${escHtml(p.id)}">Add to Cart</button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    },

    openProductDetails: async function (id) {
      const p = this.state.products.find(x => x.id === id);
      if (!p) return;
      activeDetailProduct = p;

      const imgs = getProductImages(p);
      const colors = p.colors?.length ? p.colors : ["Standard"];
      const sizes = p.sizes?.length ? p.sizes : ["Standard"];
      selectedColor = colors[0];
      selectedSize = sizes[0];

      document.getElementById("detailTitle").textContent = p.title;
      document.getElementById("detailCategory").textContent = p.category;
      document.getElementById("detailPrice").textContent = `Rs. ${Number(p.price).toLocaleString()}`;
      document.getElementById("detailOldPrice").textContent = p.oldPrice && Number(p.oldPrice) > Number(p.price)
        ? `Rs. ${Number(p.oldPrice).toLocaleString()}` : "";
      document.getElementById("detailRating").textContent = `★ ${p.rating || 4.8} (${p.reviews || 45})`;
      document.getElementById("detailDesc").textContent = p.desc || "Premium verified quality product with fast delivery.";

      const wishBtn = document.getElementById("detailWishBtn");
      const wished = this.state.wishlist.includes(p.id);
      wishBtn.textContent = wished ? "♥" : "♡";
      wishBtn.style.color = wished ? "#ff5e7e" : "#fff";

      const colorWrap = document.getElementById("detailColors");
      colorWrap.innerHTML = colors.map((c, i) => `<button type="button" class="swatch-pill ${i === 0 ? "active" : ""}">${escHtml(c)}</button>`).join("");
      colorWrap.querySelectorAll(".swatch-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          colorWrap.querySelectorAll(".swatch-pill").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          selectedColor = btn.textContent;
        });
      });

      const sizeWrap = document.getElementById("detailSizes");
      sizeWrap.innerHTML = sizes.map((s, i) => `<button type="button" class="size-pill ${i === 0 ? "active" : ""}">${escHtml(s)}</button>`).join("");
      sizeWrap.querySelectorAll(".size-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          sizeWrap.querySelectorAll(".size-pill").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          selectedSize = btn.textContent;
        });
      });

      const stage = document.getElementById("detailMediaStage");
      const thumbs = document.getElementById("detailThumbs");
      const showImage = src => {
        stage.innerHTML = `<img id="detailImage" src="${src}" alt="${escHtml(p.title)}" />`;
      };
      const showVideo = async vid => {
        const yt = getYoutubeEmbed(vid);
        if (yt) {
          stage.innerHTML = `<iframe src="${yt}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
        } else {
          let src = vid;
          if (vid.startsWith("idb://")) {
            const blob = await idbGet(vid);
            if (blob) src = URL.createObjectURL(blob);
          }
          stage.innerHTML = `<video src="${src}" controls autoplay playsinline></video>`;
        }
      };

      showImage(imgs[0] || DEFAULT_PRODUCTS[0].image);
      let thumbHtml = imgs.map((src, i) => `
        <button type="button" class="thumb-btn ${i === 0 ? "active" : ""}" data-type="img" data-idx="${i}">
          <img src="${src}" alt="" />
        </button>
      `).join("");
      if (p.video) {
        thumbHtml += `<button type="button" class="thumb-btn" data-type="vid">▶ Video</button>`;
      }
      thumbs.innerHTML = thumbHtml;
      thumbs.querySelectorAll(".thumb-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          thumbs.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          if (btn.dataset.type === "vid") showVideo(p.video);
          else showImage(imgs[Number(btn.dataset.idx)]);
        });
      });

      document.getElementById("productModal").classList.add("open");
    },

    addToCart: function (id, color = "Default", size = "Standard") {
      const p = this.state.products.find(x => x.id === id);
      if (!p) return;
      const cVal = color === "Default" ? (p.colors?.[0] || "Standard") : color;
      const sVal = size === "Standard" ? (p.sizes?.[0] || "Standard") : size;
      const key = `${p.id}|${cVal}|${sVal}`;
      const existing = this.state.cart.find(x => x.key === key);
      if (existing) {
        existing.qty += 1;
      } else {
        this.state.cart.push({
          key,
          id: p.id,
          title: p.title,
          price: Number(p.price),
          image: getProductImages(p)[0] || "",
          color: cVal,
          size: sVal,
          qty: 1
        });
      }
      safeLsSet("kk_cart", this.state.cart);
      this.updateBadges();
      this.showToast("Added to Cart!");
    },

    openCart: function () {
      const list = document.getElementById("cartItemsList");
      const totalEl = document.getElementById("cartTotalAmount");
      document.getElementById("waFallbackBox").style.display = "none";
      document.getElementById("waErrorMsg").style.display = "none";

      if (!this.state.cart.length) {
        list.innerHTML = `<p style="text-align:center;padding:22px;color:var(--muted);">Aapka cart khali hai!</p>`;
        totalEl.textContent = "Rs. 0";
      } else {
        let total = 0;
        list.innerHTML = this.state.cart.map((item, idx) => {
          total += item.price * item.qty;
          return `
            <div class="cart-item">
              <img src="${item.image}" alt="" />
              <div class="cart-item-info">
                <h5>${escHtml(item.title)}</h5>
                <small>${escHtml(item.color)} / ${escHtml(item.size)} • Rs. ${item.price.toLocaleString()}</small>
              </div>
              <div class="qty-controls">
                <button type="button" data-qty-idx="${idx}" data-diff="-1">-</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-idx="${idx}" data-diff="1">+</button>
                <button type="button" class="remove-item-btn" data-qty-idx="${idx}" data-diff="-999">✕</button>
              </div>
            </div>
          `;
        }).join("");
        totalEl.textContent = `Rs. ${total.toLocaleString()}`;
      }
      document.getElementById("cartModal").classList.add("open");
    },

    submitOrderWhatsApp: function () {
      const errBox = document.getElementById("waErrorMsg");
      if (!this.state.cart.length) {
        errBox.textContent = "Pehlay kam az kam 1 product cart mein add karein!";
        errBox.style.display = "block";
        return;
      }

      const name = document.getElementById("custName").value.trim();
      const phone = document.getElementById("custPhone").value.trim();
      const address = document.getElementById("custAddress").value.trim();
      const tid = document.getElementById("custTid").value.trim();
      const method = document.querySelector('input[name="paymentMethod"]:checked')?.value || "Cash on Delivery";

      if (!name || !phone || !address) {
        errBox.textContent = "Name, Phone Number aur Delivery Address likhna zaroori hai!";
        errBox.style.display = "block";
        return;
      }
      errBox.style.display = "none";

      let total = 0;
      const itemsText = this.state.cart.map((i, idx) => {
        total += i.price * i.qty;
        return `${idx + 1}. ${i.title} (${i.color}/${i.size}) x${i.qty} = Rs. ${(i.price * i.qty).toLocaleString()}`;
      }).join("\n");

      const msg = `*NEW ORDER — kk.store*\n\n*Customer:* ${name}\n*Phone:* ${phone}\n*Address:* ${address}\n*Payment:* ${method}${tid ? ` (TID: ${tid})` : ""}\n\n*Products:*\n${itemsText}\n\n*Total Payable:* Rs. ${total.toLocaleString()}`;

      const waNum = (this.state.settings.whatsapp || "923297104332").replace(/\D/g, "");
      const waUrl = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;

      this.state.orders.unshift({
        id: `ORD-${Date.now().toString().slice(-5)}`,
        date: new Date().toLocaleDateString(),
        total,
        method,
        itemsCount: this.state.cart.reduce((s, x) => s + x.qty, 0)
      });
      safeLsSet("kk_orders", this.state.orders);
      this.updateBadges();

      document.getElementById("waDirectLink").href = waUrl;
      document.getElementById("waFallbackBox").style.display = "block";
      document.getElementById("waCopyOrderBtn").onclick = () => {
        navigator.clipboard?.writeText(msg);
        this.showToast("Order message copied!");
      };
      window.open(waUrl, "_blank");
    },

    toggleWishlist: function (id) {
      if (this.state.wishlist.includes(id)) {
        this.state.wishlist = this.state.wishlist.filter(x => x !== id);
        this.showToast("Removed from Wishlist");
      } else {
        this.state.wishlist.push(id);
        this.showToast("Saved to Wishlist ♥");
      }
      safeLsSet("kk_wishlist", this.state.wishlist);
      this.updateBadges();
      this.renderProducts();
      if (activeDetailProduct?.id === id) {
        const w = this.state.wishlist.includes(id);
        const btn = document.getElementById("detailWishBtn");
        btn.textContent = w ? "♥" : "♡";
        btn.style.color = w ? "#ff5e7e" : "#fff";
      }
    },

    openInfoModal: function (mode) {
      const title = document.getElementById("infoModalTitle");
      const body = document.getElementById("infoModalBody");
      const modal = document.getElementById("infoModal");

      if (mode === "menu") {
        title.textContent = "kk.store Menu";
        body.innerHTML = `
          <div class="info-menu-list">
            <button type="button" class="info-menu-btn" id="menuSyncBtn">
              <span>↻ Sync Latest Products</span><span>→</span>
            </button>
            <button type="button" class="info-menu-btn" id="menuWishlistBtn">
              <span>♥ My Wishlist (${this.state.wishlist.length})</span><span>→</span>
            </button>
            <button type="button" class="info-menu-btn" id="menuOrdersBtn">
              <span>📦 My Orders (${this.state.orders.length})</span><span>→</span>
            </button>
            <button type="button" class="info-menu-btn" id="menuInstallBtn">
              <span>📲 Install kk.store App</span><span>→</span>
            </button>
          </div>
        `;
        document.getElementById("menuSyncBtn").onclick = () => {
          modal.classList.remove("open");
          this.syncFromGitHub();
        };
        document.getElementById("menuWishlistBtn").onclick = () => this.openInfoModal("wishlist");
        document.getElementById("menuOrdersBtn").onclick = () => this.openInfoModal("orders");
        document.getElementById("menuInstallBtn").onclick = () => this.triggerInstall();
      } else if (mode === "wishlist") {
        title.textContent = `My Wishlist (${this.state.wishlist.length})`;
        const wishedProds = this.state.products.filter(p => this.state.wishlist.includes(p.id));
        body.innerHTML = wishedProds.length ? wishedProds.map(p => `
          <div class="cart-item" style="cursor:pointer;" data-open-prod="${escHtml(p.id)}">
            <img src="${getProductImages(p)[0] || ""}" alt="" />
            <div class="cart-item-info">
              <h5>${escHtml(p.title)}</h5>
              <small>Rs. ${Number(p.price).toLocaleString()}</small>
            </div>
            <button type="button" class="admin-sec-btn" data-remove-wish="${escHtml(p.id)}">Remove</button>
          </div>
        `).join("") : `<p style="text-align:center;padding:24px;color:var(--muted);">Wishlist khali hai.</p>`;
        body.querySelectorAll("[data-open-prod]").forEach(el => {
          el.addEventListener("click", e => {
            if (e.target.dataset.removeWish) {
              this.toggleWishlist(e.target.dataset.removeWish);
              this.openInfoModal("wishlist");
              return;
            }
            modal.classList.remove("open");
            this.openProductDetails(el.dataset.openProd);
          });
        });
      } else if (mode === "orders") {
        title.textContent = `Order History (${this.state.orders.length})`;
        body.innerHTML = this.state.orders.length ? this.state.orders.map(o => `
          <div class="adm-info-box">
            <strong>${o.id} • Rs. ${Number(o.total).toLocaleString()}</strong>
            <div>${o.itemsCount} item(s) • ${escHtml(o.method)} • ${escHtml(o.date)}</div>
          </div>
        `).join("") : `<p style="text-align:center;padding:24px;color:var(--muted);">Abhi tak koi order nahi hua.</p>`;
      }
      modal.classList.add("open");
    },

    triggerInstall: async function () {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
      } else {
        this.showToast("Browser menu (⋮) se 'Add to Home screen' dabain!");
      }
    },

    updateBadges: function () {
      const cartQty = this.state.cart.reduce((s, x) => s + x.qty, 0);
      const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      setTxt("desktopCartCount", cartQty);
      setTxt("mobileCartCount", cartQty);
      setTxt("desktopWishCount", this.state.wishlist.length);
      setTxt("desktopOrdersCount", this.state.orders.length);
    },

    showToast: function (msg) {
      const t = document.getElementById("toast");
      if (!t) return;
      t.textContent = msg;
      t.classList.add("show");
      clearTimeout(t._timer);
      t._timer = setTimeout(() => t.classList.remove("show"), 2200);
    },

    bindEvents: function () {
      const handleSearch = val => {
        this.state.searchQuery = val.trim();
        this.renderProducts();
      };
      document.getElementById("desktopSearchInput")?.addEventListener("input", e => handleSearch(e.target.value));
      document.getElementById("mobileSearchInput")?.addEventListener("input", e => handleSearch(e.target.value));
      document.getElementById("desktopSearchBtn")?.addEventListener("click", () => {
        handleSearch(document.getElementById("desktopSearchInput").value);
        document.getElementById("productsSection")?.scrollIntoView({ behavior: "smooth" });
      });

      document.getElementById("sortSelect")?.addEventListener("change", e => {
        this.state.sortBy = e.target.value;
        this.renderProducts();
      });

      document.getElementById("heroShopBtn")?.addEventListener("click", () => {
        document.getElementById("productsSection")?.scrollIntoView({ behavior: "smooth" });
      });

      document.getElementById("heroMuteBtn")?.addEventListener("click", () => {
        const v = document.getElementById("heroPromoVideo");
        v.muted = !v.muted;
        document.getElementById("heroMuteBtn").textContent = v.muted ? "🔇" : "🔊";
      });

      document.getElementById("productsGrid")?.addEventListener("click", e => {
        const wishId = e.target.closest("[data-wish]")?.dataset.wish;
        if (wishId) { e.stopPropagation(); this.toggleWishlist(wishId); return; }

        const buyId = e.target.closest("[data-buy]")?.dataset.buy;
        if (buyId) { e.stopPropagation(); this.addToCart(buyId); this.openCart(); return; }

        const addId = e.target.closest("[data-add]")?.dataset.add;
        if (addId) { e.stopPropagation(); this.addToCart(addId); return; }

        const cardId = e.target.closest(".product-card")?.dataset.id;
        if (cardId) this.openProductDetails(cardId);
      });

      document.getElementById("closeProductModal")?.addEventListener("click", () => {
        document.getElementById("productModal").classList.remove("open");
        document.getElementById("detailMediaStage").innerHTML = `<img id="detailImage" src="" alt="" />`;
      });
      document.getElementById("detailWishBtn")?.addEventListener("click", () => {
        if (activeDetailProduct) this.toggleWishlist(activeDetailProduct.id);
      });
      document.getElementById("detailAddToCartBtn")?.addEventListener("click", () => {
        if (activeDetailProduct) this.addToCart(activeDetailProduct.id, selectedColor, selectedSize);
      });
      document.getElementById("detailQuickWaBtn")?.addEventListener("click", () => {
        if (activeDetailProduct) {
          this.addToCart(activeDetailProduct.id, selectedColor, selectedSize);
          document.getElementById("productModal").classList.remove("open");
          this.openCart();
        }
      });
      document.getElementById("shareProductBtn")?.addEventListener("click", () => {
        if (!activeDetailProduct) return;
        const text = `${activeDetailProduct.title} - Rs. ${activeDetailProduct.price} on kk.store`;
        if (navigator.share) navigator.share({ title: activeDetailProduct.title, text, url: location.href }).catch(() => {});
        else { navigator.clipboard?.writeText(`${text} ${location.href}`); this.showToast("Link copied!"); }
      });

      document.getElementById("desktopCartBtn")?.addEventListener("click", () => this.openCart());
      document.getElementById("mobileCartBtn")?.addEventListener("click", () => this.openCart());
      document.getElementById("closeCartModal")?.addEventListener("click", () => document.getElementById("cartModal").classList.remove("open"));
      document.getElementById("clearCartBtn")?.addEventListener("click", () => {
        this.state.cart = [];
        safeLsSet("kk_cart", []);
        this.updateBadges();
        this.openCart();
      });
      document.getElementById("cartItemsList")?.addEventListener("click", e => {
        const btn = e.target.closest("[data-qty-idx]");
        if (!btn) return;
        const idx = Number(btn.dataset.qtyIdx);
        const diff = Number(btn.dataset.diff);
        if (!this.state.cart[idx]) return;
        this.state.cart[idx].qty += diff;
        if (this.state.cart[idx].qty <= 0) this.state.cart.splice(idx, 1);
        safeLsSet("kk_cart", this.state.cart);
        this.updateBadges();
        this.openCart();
      });
      document.querySelectorAll(".copy-num-btn").forEach(btn => {
        btn.addEventListener("click", e => {
          e.preventDefault();
          navigator.clipboard?.writeText(btn.dataset.copy);
          this.showToast(`Copied: ${btn.dataset.copy}`);
        });
      });
      document.getElementById("waSubmitBtn")?.addEventListener("click", () => this.submitOrderWhatsApp());

      document.getElementById("menuToggleBtn")?.addEventListener("click", () => this.openInfoModal("menu"));
      document.getElementById("desktopWishlistBtn")?.addEventListener("click", () => this.openInfoModal("wishlist"));
      document.getElementById("desktopOrdersBtn")?.addEventListener("click", () => this.openInfoModal("orders"));
      document.getElementById("closeInfoModal")?.addEventListener("click", () => document.getElementById("infoModal").classList.remove("open"));
      document.getElementById("downloadAppBtn")?.addEventListener("click", () => this.triggerInstall());
      document.getElementById("mobileStripInstallBtn")?.addEventListener("click", () => this.triggerInstall());
      document.getElementById("heroAppBtn")?.addEventListener("click", () => this.triggerInstall());

      document.querySelectorAll(".mobile-bottom-nav .nav-item").forEach(btn => {
        btn.addEventListener("click", () => {
          document.querySelectorAll(".mobile-bottom-nav .nav-item").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          const nav = btn.dataset.nav;
          if (nav === "home") window.scrollTo({ top: 0, behavior: "smooth" });
          else if (nav === "search") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            setTimeout(() => document.getElementById("mobileSearchInput")?.focus(), 200);
          } else if (nav === "wishlist") this.openInfoModal("wishlist");
          else if (nav === "orders") this.openInfoModal("orders");
        });
      });

      // Strictly 10-Tap Secret Admin Trigger on "kk.store"
      let taps = 0;
      let tapTimer = null;
      document.getElementById("brandLogo")?.addEventListener("click", () => {
        taps++;
        clearTimeout(tapTimer);
        tapTimer = setTimeout(() => { taps = 0; }, 2500);
        if (taps >= 10) {
          taps = 0;
          clearTimeout(tapTimer);
          window.openAdminPanel?.();
        }
      });

      document.querySelectorAll(".modal-overlay").forEach(overlay => {
        overlay.addEventListener("click", e => {
          if (e.target === overlay) overlay.classList.remove("open");
        });
      });
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.kkApp.init();
  });
})();
