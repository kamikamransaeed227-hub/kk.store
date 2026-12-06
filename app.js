<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#04150f" />
  <title>kk.store — Luxury Online Shopping</title>
  <link rel="manifest" href="manifest.json" />
  <link rel="icon" type="image/svg+xml" href="icon.svg" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="kk.store" />
  <link rel="stylesheet" href="style.css?v=14" />
</head>
<body>

  <!-- Top Luxury Strip -->
  <div class="top-promo-bar">
    DISCOVER ULTRA-LUXURY COLLECTION <span>• KK.STORE OFFICIAL</span>
  </div>

  <!-- Header -->
  <header class="site-header">
    <div class="header-inner">
      <div class="header-left">
        <button class="icon-btn mobile-only" id="menuToggleBtn" type="button" aria-label="Menu">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="15" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>
        <!-- 10-Tap Secret Admin Panel Trigger -->
        <div id="brandLogo" class="brand-text" role="button" tabindex="0">kk<span>.store</span></div>
      </div>

      <div class="desktop-search">
        <input type="text" id="desktopSearchInput" placeholder="Search watches, shoes, electronics, fashion..." />
        <button id="desktopSearchBtn" type="button">Search</button>
      </div>

      <div class="header-actions">
        <button id="downloadAppBtn" class="download-app-btn" type="button">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          <span>Install App</span>
        </button>

        <button class="icon-btn desktop-only" id="desktopOrdersBtn" type="button" title="Order History">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
            <rect x="9" y="3" width="6" height="4" rx="1"/>
            <line x1="9" y1="12" x2="15" y2="12"/>
            <line x1="9" y1="16" x2="13" y2="16"/>
          </svg>
          <span class="badge-dot" id="desktopOrdersCount">0</span>
        </button>

        <button class="icon-btn desktop-only" id="desktopWishlistBtn" type="button" title="Wishlist">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span class="badge-dot" id="desktopWishCount">0</span>
        </button>

        <button class="cart-pill-btn desktop-only" id="desktopCartBtn" type="button">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="9" cy="21" r="1"/>
            <circle cx="20" cy="21" r="1"/>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
          </svg>
          <span>Cart (<span id="desktopCartCount">0</span>)</span>
        </button>
      </div>
    </div>

    <div class="mobile-search-wrap">
      <input type="text" id="mobileSearchInput" placeholder="Search in kk.store..." />
    </div>
  </header>

  <!-- Mobile App Install Strip -->
  <div class="app-install-strip mobile-only">
    <div>
      <strong>kk.store Official App</strong>
      <small>Install karein — 1-Click luxury shopping</small>
    </div>
    <button id="mobileStripInstallBtn" class="strip-btn" type="button">Install App</button>
  </div>

  <!-- Main Storefront -->
  <main class="main-container">
    <!-- Hero Banner + Video -->
    <section class="hero-section">
      <div class="hero-card">
        <div class="hero-content">
          <span class="hero-tag">ULTRA-LUXURY COLLECTION</span>
          <h1>Shop Better.<br>Live Smarter.</h1>
          <p>Watches, Shoes, Electronics &amp; Fashion with fast delivery across Pakistan.</p>
          <div class="hero-btns">
            <button type="button" id="heroShopBtn" class="hero-shop-btn">SHOP NOW</button>
            <button type="button" id="heroAppBtn" class="hero-secondary-btn mobile-only">Install App</button>
          </div>
        </div>
        <div class="hero-visual" id="heroVisualBox">
          <video id="heroPromoVideo" autoplay muted loop playsinline style="display:none;"></video>
          <iframe id="heroPromoIframe" allow="autoplay; encrypted-media" allowfullscreen style="display:none;"></iframe>
          <img id="heroShowcaseImg" src="" alt="" style="display:none;" onerror="this.style.display='none'" />
          <button type="button" id="heroMuteBtn" class="hero-mute-btn" style="display:none;" title="Mute/Unmute">🔇</button>
        </div>
      </div>
    </section>

    <!-- Categories -->
    <section class="categories-section">
      <div class="categories-scroll" id="categoryBar"></div>
    </section>

    <!-- Products Section -->
    <section class="section-header" id="productsSection">
      <div>
        <h2 id="currentCategoryTitle">Featured Collection</h2>
        <span class="sub-count" id="productCountText">Loading...</span>
      </div>
      <div class="filter-controls">
        <select id="sortSelect" aria-label="Sort products">
          <option value="featured">Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </section>

    <section class="products-grid" id="productsGrid"></section>

    <!-- Footer -->
    <footer class="store-footer">
      <div class="footer-strip">
        <span class="footer-heading">FEATURED DEALS</span>
        <span>🚚 FAST DELIVERY ALL PAKISTAN</span>
        <span>🛡️ SECURE PAYMENT (COD / EASYPAISA / JAZZCASH)</span>
      </div>
      <div class="footer-grid">
        <div>
          <h3>kk.store</h3>
          <p>Pakistan's luxury multi-category store. Instant WhatsApp checkout &amp; verified quality products.</p>
        </div>
        <div>
          <h4>Accepted Payments</h4>
          <p><strong>Easypaisa:</strong> 03297104332</p>
          <p><strong>JazzCash:</strong> 03034340995</p>
          <p><strong>Cash on Delivery (COD)</strong> Available</p>
        </div>
      </div>
      <p class="copyright">© 2026 kk.store — All Rights Reserved</p>
    </footer>
  </main>

  <!-- Mobile Bottom Navigation -->
  <nav class="mobile-bottom-nav">
    <button class="nav-item active" data-nav="home" type="button" aria-label="Home">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    </button>
    <button class="nav-item" data-nav="search" type="button" aria-label="Search">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8"/>
        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    </button>
    <button class="nav-center-btn" id="mobileCartBtn" type="button" aria-label="Cart">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
      <span class="mobile-cart-badge" id="mobileCartCount">0</span>
    </button>
    <button class="nav-item" data-nav="wishlist" type="button" aria-label="Wishlist">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    </button>
    <button class="nav-item" data-nav="orders" type="button" aria-label="Orders">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    </button>
  </nav>

  <!-- PRODUCT DETAIL MODAL -->
  <div class="modal-overlay" id="productModal">
    <div class="product-detail-sheet">
      <div class="detail-top-bar">
        <button class="circle-icon-btn" id="closeProductModal" type="button">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <button class="circle-icon-btn" id="shareProductBtn" type="button">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
            <polyline points="16 6 12 2 8 6"/>
            <line x1="12" y1="2" x2="12" y2="15"/>
          </svg>
        </button>
      </div>

      <div class="detail-layout">
        <div class="detail-stage">
          <div class="detail-header-text">
            <h2 id="detailTitle">Product Name</h2>
            <p id="detailCategory">Category</p>
          </div>
          <div id="detailMediaStage" class="detail-media-stage">
            <img id="detailImage" src="" alt="Product" />
          </div>
          <div id="detailThumbs" class="detail-thumbs"></div>
        </div>

        <div class="detail-info-card">
          <div class="price-rating-row">
            <div>
              <span class="price-label">Price</span>
              <div class="price-val-wrap">
                <span class="detail-price" id="detailPrice">Rs. 0</span>
                <span class="detail-old-price" id="detailOldPrice"></span>
              </div>
            </div>
            <div class="rating-pill" id="detailRating">★ 4.8 (128)</div>
          </div>

          <div class="detail-block">
            <h4>Description</h4>
            <p id="detailDesc"></p>
          </div>

          <div class="detail-block">
            <h4>Select Color</h4>
            <div class="swatch-list" id="detailColors"></div>
          </div>

          <div class="detail-block">
            <h4>Select Size / Variant</h4>
            <div class="size-list" id="detailSizes"></div>
          </div>

          <div class="detail-bottom-actions">
            <button class="wish-square-btn" id="detailWishBtn" type="button">♡</button>
            <button class="add-cart-pill" id="detailAddToCartBtn" type="button">Add to Cart</button>
            <button class="wa-quick-btn" id="detailQuickWaBtn" type="button">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- CART & WHATSAPP CHECKOUT -->
  <div class="modal-overlay" id="cartModal">
    <div class="cart-drawer">
      <div class="drawer-header">
        <h3>Your Cart &amp; Checkout</h3>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" id="clearCartBtn" class="admin-sec-btn" style="padding:6px 10px;font-size:0.75rem;color:#ff6b6b;">Clear</button>
          <button class="circle-icon-btn" id="closeCartModal" type="button">✕</button>
        </div>
      </div>

      <div class="cart-items-list" id="cartItemsList"></div>

      <div class="checkout-panel" id="checkoutPanel">
        <div class="total-row">
          <span>Total Payable:</span>
          <strong id="cartTotalAmount">Rs. 0</strong>
        </div>

        <div class="payment-methods">
          <h4>Payment Method</h4>
          <label class="pay-option">
            <input type="radio" name="paymentMethod" value="Easypaisa" checked />
            <div class="pay-box">
              <div class="pay-top">
                <strong>Easypaisa</strong>
                <button type="button" class="copy-num-btn" data-copy="03297104332">Copy: 03297104332</button>
              </div>
              <small>Send payment to <b>03297104332</b> &amp; enter TID below</small>
            </div>
          </label>

          <label class="pay-option">
            <input type="radio" name="paymentMethod" value="JazzCash" />
            <div class="pay-box">
              <div class="pay-top">
                <strong>JazzCash</strong>
                <button type="button" class="copy-num-btn" data-copy="03034340995">Copy: 03034340995</button>
              </div>
              <small>Send payment to <b>03034340995</b> &amp; enter TID below</small>
            </div>
          </label>

          <label class="pay-option">
            <input type="radio" name="paymentMethod" value="Cash on Delivery" />
            <div class="pay-box">
              <strong>Cash on Delivery (COD)</strong>
              <small>Pay cash when your parcel arrives</small>
            </div>
          </label>
        </div>

        <div id="checkoutForm" class="checkout-form">
          <input type="text" id="custName" placeholder="Full Name *" />
          <input type="tel" id="custPhone" placeholder="Mobile / WhatsApp Number *" />
          <input type="text" id="custAddress" placeholder="Complete Delivery Address &amp; City *" />
          <input type="text" id="custTid" placeholder="Easypaisa / JazzCash Transaction ID (Optional)" />
          <div id="waErrorMsg" class="wa-error-msg" style="display:none;"></div>
          <button type="button" id="waSubmitBtn" class="whatsapp-order-btn">Order Now on WhatsApp</button>
        </div>

        <div id="waFallbackBox" class="wa-fallback-box" style="display:none;">
          <p>Order Ready! Agar WhatsApp khud na khule to neeche tap karein:</p>
          <a id="waDirectLink" href="#" target="_blank" rel="noopener noreferrer" class="wa-direct-btn">Open WhatsApp Now</a>
          <button type="button" id="waCopyOrderBtn" class="admin-sec-btn" style="width:100%;margin-top:6px;">Copy Order Message</button>
        </div>
      </div>
    </div>
  </div>

  <!-- INFO / ORDER HISTORY MODAL -->
  <div class="modal-overlay" id="infoModal">
    <div class="info-card-modal">
      <div class="drawer-header">
        <h3 id="infoModalTitle">Menu</h3>
        <button class="circle-icon-btn" id="closeInfoModal" type="button">✕</button>
      </div>
      <div id="infoModalBody" class="info-modal-body"></div>
    </div>
  </div>

  <!-- ADMIN PANEL MODAL (10 Taps on "kk.store") -->
  <div class="modal-overlay" id="adminModal">
    <div class="admin-panel-box">
      <div class="drawer-header">
        <div>
          <h3>kk.store Admin Panel</h3>
          <small>Unlimited Photos, Large Videos, Hero Video &amp; Download products.json</small>
        </div>
        <button class="circle-icon-btn" id="closeAdminModal" type="button">✕</button>
      </div>

      <div class="admin-tabs">
        <button class="admin-tab active" data-tab="productsTab" type="button">Products &amp; Media</button>
        <button class="admin-tab" data-tab="exportTab" type="button">Download / Upload</button>
        <button class="admin-tab" data-tab="settingsTab" type="button">Hero Video &amp; WA</button>
      </div>

      <div class="admin-tab-content active" id="productsTab">
        <form id="adminProductForm" class="admin-form">
          <input type="hidden" id="editProductId" />

          <div class="form-grid-2">
            <div>
              <label class="adm-lbl">Product Name *</label>
              <input type="text" id="admTitle" placeholder="Product name" required />
            </div>
            <div>
              <label class="adm-lbl">Category *</label>
              <select id="admCategory" required>
                <option value="Shoes">Shoes</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Watches">Watches</option>
                <option value="Home">Home &amp; Living</option>
                <option value="Beauty">Beauty</option>
                <option value="Sports">Sports</option>
              </select>
            </div>
            <div>
              <label class="adm-lbl">Sale Price (Rs.) *</label>
              <input type="number" id="admPrice" placeholder="3500" required />
            </div>
            <div>
              <label class="adm-lbl">Old Price (Rs.)</label>
              <input type="number" id="admOldPrice" placeholder="5000" />
            </div>
            <div>
              <label class="adm-lbl">Colors</label>
              <input type="text" id="admColors" placeholder="Black, Green, White" />
            </div>
            <div>
              <label class="adm-lbl">Sizes / Variants</label>
              <input type="text" id="admSizes" placeholder="7, 8, 9 or S, M, L" />
            </div>
          </div>

          <div>
            <label class="adm-lbl">Description</label>
            <textarea id="admDesc" rows="2" placeholder="Product details..."></textarea>
          </div>

          <div class="adm-media-box">
            <label class="adm-lbl">Photos (Jitni marzi photos lagayein)</label>
            <div class="image-upload-row">
              <input type="url" id="admPhotoUrlInput" placeholder="Photo URL paste karein..." />
              <button type="button" id="admAddPhotoUrlBtn" class="admin-sec-btn">+ URL</button>
              <label class="upload-file-btn">
                📷 Gallery Photos
                <input type="file" id="admImageFiles" accept="image/*" multiple hidden />
              </label>
            </div>
            <div id="admPhotosPreviewList" class="adm-thumbs-grid"></div>
          </div>

          <div class="adm-media-box">
            <label class="adm-lbl">Product Video (Up to 500MB Upload ya YouTube/MP4 URL)</label>
            <div class="image-upload-row">
              <input type="url" id="admVideoUrl" placeholder="YouTube ya MP4 video link..." />
              <label class="upload-file-btn">
                🎥 Video File
                <input type="file" id="admVideoFile" accept="video/*" hidden />
              </label>
            </div>
            <div id="admVideoStatus" class="status-msg"></div>
          </div>

          <div id="admUploadStatus" class="status-msg"></div>

          <div class="admin-form-actions">
            <button type="submit" class="admin-primary-btn">Save Product</button>
            <button type="button" class="admin-sec-btn" id="admResetBtn">Clear</button>
          </div>
        </form>

        <div class="admin-list-header">
          <h4>All Products (<span id="admProductCount">0</span>)</h4>
          <button id="admQuickDownloadBtn" class="admin-primary-btn" style="flex:none;padding:8px 14px;" type="button">⬇ Download products.json</button>
        </div>
        <div id="adminProductsList" class="admin-products-list"></div>
      </div>

      <div class="admin-tab-content" id="exportTab">
        <div class="adm-info-box">
          <strong>Sab Products Ek Sath Download Karein:</strong>
          <p>Is file mein aapke <b>purane aur naye saare products</b> shamil honge. Isay download karke GitHub par upload kar dein.</p>
        </div>
        <div class="admin-form">
          <button type="button" id="admDownloadJsonBtn" class="admin-primary-btn">⬇ Download Full products.json</button>
          <label class="admin-sec-btn" style="text-align:center;cursor:pointer;">
            📂 Purani products.json Load Karein
            <input type="file" id="admImportJsonFile" accept=".json,application/json" hidden />
          </label>
          <button type="button" id="admRestoreDefaultsBtn" class="admin-sec-btn" style="color:#ff6b6b;">↻ Reset Default Sample Products</button>
        </div>
      </div>

      <div class="admin-tab-content" id="settingsTab">
        <form id="storeSettingsForm" class="admin-form">
          <div class="adm-media-box">
            <label class="adm-lbl">Shop Now Ke Samnay Hero Video (Up to 500MB ya YouTube/MP4 URL)</label>
            <div class="image-upload-row">
              <input type="url" id="setHeroVideoUrl" placeholder="Hero MP4 ya YouTube video link..." />
              <label class="upload-file-btn">
                🎥 Video
                <input type="file" id="setHeroVideoFile" accept="video/*" hidden />
              </label>
            </div>
          </div>
          <label class="adm-lbl">WhatsApp Order Number (92 ke sath)</label>
          <input type="text" id="setWaNumber" value="923297104332" required />
          <label class="adm-lbl">Easypaisa Number</label>
          <input type="text" id="setEasypaisa" value="03297104332" required />
          <label class="adm-lbl">JazzCash Number</label>
          <input type="text" id="setJazzcash" value="03034340995" required />
          <button type="submit" class="admin-primary-btn">Save Settings</button>
        </form>
        <div id="settingsStatusMsg" class="status-msg" style="margin-top:8px;"></div>
      </div>
    </div>
  </div>

  <div id="toast" class="toast"></div>

  <script src="app.js?v=14"></script>
  <script src="admin.js?v=14"></script>
</body>
</html>
