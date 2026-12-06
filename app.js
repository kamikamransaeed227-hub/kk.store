// kk.store Core App Script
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
      colors: ["Mint/White", "Jet Black"],
      sizes: ["7", "8", "9", "10"],
      desc: "Speed & endurance shoes with superior cushioning.",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 160'><rect width='240' height='160' fill='%23051610'/><path d='M30 110 C60 115, 160 115, 210 95 C220 90, 215 118, 195 122 Z' fill='%231ef295'/></svg>"
    },
    {
      id: "kk-102",
      title: "kk Pro ANC Wireless Earbuds",
      category: "Electronics",
      price: 2850,
      oldPrice: 4000,
      rating: 4.7,
      reviews: 210,
      colors: ["Emerald", "Matte Black"],
      sizes: ["Standard"],
      desc: "Active noise cancellation, 36hr battery backup.",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect width='200' height='160' fill='%23051610'/><rect x='50' y='35' width='100' height='90' rx='20' fill='%231ef295'/></svg>"
    },
    {
      id: "kk-103",
      title: "AMOLED Smart Watch Series 9",
      category: "Watches",
      price: 5400,
      oldPrice: 7500,
      rating: 4.9,
      reviews: 165,
      colors: ["Silver", "Black"],
      sizes: ["44mm"],
      desc: "Bluetooth calling, heart rate monitor, waterproof IP68.",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect width='200' height='160' fill='%23051610'/><circle cx='100' cy='80' r='45' fill='%231ef295'/></svg>"
    },
    {
      id: "kk-104",
      title: "LED Touch Desk Lamp & Organizer",
      category: "Home",
      price: 1750,
      oldPrice: 2400,
      rating: 4.7,
      reviews: 53,
      colors: ["White", "Mint"],
      sizes: ["Standard"],
      desc: "Eye-care rechargeable LED lamp with 3 brightness levels.",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 160'><rect width='200' height='160' fill='%23051610'/><rect x='80' y='30' width='40' height='100' fill='%231ef295'/></svg>"
    }
  ];

  window.kkApp = {
    DEFAULT_PRODUCTS: DEFAULT_PRODUCTS,
    state: {
      products: [],
      cart: [],
      wishlist: [],
      currentCategory: "All",
      searchQuery: "",
      sortBy: "featured",
      settings: {
        whatsapp: "923297104332",
        easypaisa: "03297104332",
        jazzcash: "03034340995"
      }
    },

    init: async function () {
      this.loadSettings();
      await this.loadProducts();
      this.loadCart();
      this.renderCategories();
      this.renderProducts();
      this.setupEvents();
    },

    loadSettings: function () {
      const saved = localStorage.getItem("kk_settings");
      if (saved) {
        try { this.state.settings = JSON.parse(saved); } catch (e) {}
      }
    },

    saveSettings: async function (newSettings) {
      this.state.settings = newSettings;
      localStorage.setItem("kk_settings", JSON.stringify(newSettings));
    },

    loadProducts: async function () {
      const local = localStorage.getItem("kk_products");
      if (local) {
        try {
          this.state.products = JSON.parse(local);
          return;
        } catch (e) {}
      }

      // Try fetching from products.json on GitHub
      try {
        const res = await fetch("products.json?v=" + Date.now());
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length) {
            this.state.products = data;
            localStorage.setItem("kk_products", JSON.stringify(data));
            return;
          }
        }
      } catch (err) {}

      // Fallback
      this.state.products = [...DEFAULT_PRODUCTS];
      localStorage.setItem("kk_products", JSON.stringify(this.state.products));
    },

    saveProducts: async function (products) {
      this.state.products = products;
      localStorage.setItem("kk_products", JSON.stringify(products));
      this.renderProducts();
    },

    loadCart: function () {
      const c = localStorage.getItem("kk_cart");
      if (c) {
        try { this.state.cart = JSON.parse(c); } catch (e) {}
      }
      this.updateCartBadges();
    },

    saveCart: function () {
      localStorage.setItem("kk_cart", JSON.stringify(this.state.cart));
      this.updateCartBadges();
    },

    updateCartBadges: function () {
      const count = this.state.cart.reduce((sum, item) => sum + item.qty, 0);
      const b1 = document.getElementById("mobileCartCount");
      const b2 = document.getElementById("desktopCartCount");
      if (b1) b1.textContent = count;
      if (b2) b2.textContent = count;
    },

    renderCategories: function () {
      const bar = document.getElementById("categoryBar");
      if (!bar) return;
      const cats = ["All", "Shoes", "Electronics", "Watches", "Fashion", "Home", "Beauty", "Sports"];
      bar.innerHTML = cats.map(c => `
        <button type="button" class="cat-pill ${this.state.currentCategory === c ? "active" : ""}" data-category="${c}">
          ${c}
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
        list = list.filter(p => (p.title || "").toLowerCase().includes(q) || (p.desc || "").toLowerCase().includes(q));
      }

      if (this.state.sortBy === "low") list.sort((a, b) => a.price - b.price);
      else if (this.state.sortBy === "high") list.sort((a, b) => b.price - a.price);
      else if (this.state.sortBy === "rating") list.sort((a, b) => (b.rating || 5) - (a.rating || 5));

      if (title) title.textContent = this.state.currentCategory === "All" ? "Featured Collection" : this.state.currentCategory;
      if (countText) countText.textContent = `${list.length} items available`;

      if (!list.length) {
        grid.innerHTML = `<div style="grid-column:span 2;text-align:center;padding:30px;color:var(--muted);">Koi product nahi mila!</div>`;
        return;
      }

      grid.innerHTML = list.map(p => {
        const discount = p.oldPrice && p.oldPrice > p.price 
          ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) 
          : null;
        const img = p.image || (p.images && p.images[0]) || "";
        return `
          <div class="product-card" data-id="${p.id}">
            <div class="card-media">
              ${discount ? `<span class="discount-badge">-${discount}%</span>` : ""}
              <img src="${img}" alt="${p.title}" loading="lazy" />
              <button class="card-wish-btn" onclick="event.stopPropagation(); window.kkApp.toggleWishlist('${p.id}')">♡</button>
            </div>
            <div class="card-body">
              <div class="card-title">${p.title}</div>
              <div class="card-price-row">
                <span class="card-price">Rs. ${Number(p.price).toLocaleString()}</span>
                ${p.oldPrice ? `<span class="card-old-price">Rs. ${Number(p.oldPrice).toLocaleString()}</span>` : ""}
              </div>
              <div class="card-stars">★★★★★</div>
              <div class="card-actions">
                <button class="btn-buy-now" onclick="event.stopPropagation(); window.kkApp.buyNowDirect('${p.id}')">BUY NOW</button>
                <button class="btn-add-cart" onclick="event.stopPropagation(); window.kkApp.addToCart('${p.id}')">Add</button>
              </div>
            </div>
          </div>
        `;
      }).join("");

      // Card tap to details
      grid.querySelectorAll(".product-card").forEach(c => {
        c.addEventListener("click", () => this.openProductDetails(c.dataset.id));
      });
    },

    openProductDetails: function (id) {
      const p = this.state.products.find(x => x.id === id);
      if (!p) return;
      document.getElementById("detailTitle").textContent = p.title;
      document.getElementById("detailCategory").textContent = p.category;
      document.getElementById("detailPrice").textContent = "Rs. " + Number(p.price).toLocaleString();
      document.getElementById("detailOldPrice").textContent = p.oldPrice ? "Rs. " + Number(p.oldPrice).toLocaleString() : "";
      document.getElementById("detailDesc").textContent = p.desc || "High quality luxury product.";
      document.getElementById("detailImage").src = p.image || (p.images && p.images[0]) || "";

      // Quick Buy
      document.getElementById("detailQuickWaBtn").onclick = () => this.buyNowDirect(p.id);
      document.getElementById("detailAddToCartBtn").onclick = () => {
        this.addToCart(p.id);
        this.showToast("Cart mein add ho gaya!");
      };

      document.getElementById("productModal").classList.add("open");
    },

    addToCart: function (id) {
      const p = this.state.products.find(x => x.id === id);
      if (!p) return;
      const exist = this.state.cart.find(x => x.id === id);
      if (exist) {
        exist.qty += 1;
      } else {
        this.state.cart.push({
          id: p.id,
          title: p.title,
          price: p.price,
          image: p.image || (p.images && p.images[0]) || "",
          qty: 1
        });
      }
      this.saveCart();
      this.showToast("Product added to Cart!");
    },

    buyNowDirect: function (id) {
      this.addToCart(id);
      this.openCart();
    },

    openCart: function () {
      const list = document.getElementById("cartItemsList");
      const totalEl = document.getElementById("cartTotalAmount");
      if (!list) return;

      if (!this.state.cart.length) {
        list.innerHTML = `<p style="text-align:center;padding:20px;color:var(--muted);">Cart Khali Hai!</p>`;
        if (totalEl) totalEl.textContent = "Rs. 0";
      } else {
        let total = 0;
        list.innerHTML = this.state.cart.map(item => {
          total += item.price * item.qty;
          return `
            <div class="cart-item">
              <img src="${item.image}" alt="" />
              <div class="cart-item-info">
                <h5>${item.title}</h5>
                <small>Rs. ${item.price.toLocaleString()} x ${item.qty}</small>
              </div>
              <div class="qty-controls">
                <button type="button" onclick="window.kkApp.changeCartQty('${item.id}', -1)">-</button>
                <span>${item.qty}</span>
                <button type="button" onclick="window.kkApp.changeCartQty('${item.id}', 1)">+</button>
              </div>
            </div>
          `;
        }).join("");
        if (totalEl) totalEl.textContent = "Rs. " + total.toLocaleString();
      }

      document.getElementById("cartModal").classList.add("open");
    },

    changeCartQty: function (id, diff) {
      const item = this.state.cart.find(x => x.id === id);
      if (!item) return;
      item.qty += diff;
      if (item.qty <= 0) {
        this.state.cart = this.state.cart.filter(x => x.id !== id);
      }
      this.saveCart();
      this.openCart();
    },

    submitOrderWhatsApp: function () {
      if (!this.state.cart.length) {
        alert("Pehlay product cart mein shamil karein!");
        return;
      }
      const name = document.getElementById("custName")?.value.trim();
      const phone = document.getElementById("custPhone")?.value.trim();
      const address = document.getElementById("custAddress")?.value.trim();
      const method = document.querySelector('input[name="paymentMethod"]:checked')?.value || "COD";
      const tid = document.getElementById("custTid")?.value.trim();

      if (!name || !phone || !address) {
        alert("Barahe karam Name, Phone aur Address enter karein!");
        return;
      }

      let total = 0;
      let itemsList = "";
      this.state.cart.forEach((i, idx) => {
        total += i.price * i.qty;
        itemsList += `${idx + 1}) ${i.title} - Qty: ${i.qty} - Rs. ${i.price * i.qty}\n`;
      });

      const msg = `*NEW ORDER - kk.store*\n\n` +
        `*Customer Details:*\n` +
        `• Name: ${name}\n` +
        `• Phone: ${phone}\n` +
        `• Address: ${address}\n` +
        `• Payment: ${method} ${tid ? `(TID: ${tid})` : ''}\n\n` +
        `*Items Ordered:*\n${itemsList}\n` +
        `*Total Amount:* Rs. ${total.toLocaleString()}\n\n` +
        `Please confirm my order!`;

      const waNumber = this.state.settings.whatsapp || "923297104332";
      const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
      window.open(url, "_blank");
    },

    toggleWishlist: function (id) {
      this.showToast("Wishlist updated!");
    },

    showToast: function (msg) {
      const t = document.getElementById("toast");
      if (!t) return;
      t.textContent = msg;
      t.classList.add("show");
      setTimeout(() => t.classList.remove("show"), 2000);
    },

    setupEvents: function () {
      // Search
      const searchInputs = [document.getElementById("desktopSearchInput"), document.getElementById("mobileSearchInput")];
      searchInputs.forEach(inp => {
        if (!inp) return;
        inp.addEventListener("input", e => {
          this.state.searchQuery = e.target.value;
          this.renderProducts();
        });
      });

      // Sort
      document.getElementById("sortSelect")?.addEventListener("change", e => {
        this.state.sortBy = e.target.value;
        this.renderProducts();
      });

      // Cart Buttons
      document.getElementById("desktopCartBtn")?.addEventListener("click", () => this.openCart());
      document.getElementById("mobileCartBtn")?.addEventListener("click", () => this.openCart());
      document.getElementById("closeCartModal")?.addEventListener("click", () => {
        document.getElementById("cartModal").classList.remove("open");
      });
      document.getElementById("closeProductModal")?.addEventListener("click", () => {
        document.getElementById("productModal").classList.remove("open");
      });

      // WhatsApp Submit
      document.getElementById("waSubmitBtn")?.addEventListener("click", () => this.submitOrderWhatsApp());

      // Brand 5-click triggers Admin Panel
      let logoClicks = 0;
      document.getElementById("brandLogo")?.addEventListener("click", () => {
        logoClicks++;
        if (logoClicks >= 5) {
          logoClicks = 0;
          if (window.openAdminPanel) window.openAdminPanel();
        }
      });
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.kkApp.init();
  });
})();
