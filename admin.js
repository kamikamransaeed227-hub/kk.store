let adminMedia = {
  images: [],
  video: ""
};

let tempHeroVideo = "";

document.addEventListener("DOMContentLoaded", () => {
  initAdminTabs();
  initAdminForms();
});

window.openAdminPanel = function () {
  loadSettingsForm();
  renderAdminProducts();
  document.getElementById("adminModal").classList.add("open");
};

function initAdminTabs() {
  document.getElementById("closeAdminModal")?.addEventListener("click", () => {
    document.getElementById("adminModal").classList.remove("open");
  });

  document.querySelectorAll(".admin-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".admin-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".admin-tab-content").forEach(c => c.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.tab).classList.add("active");
    });
  });
}

function loadSettingsForm() {
  const s = window.kkApp.state.settings;
  tempHeroVideo = s.heroVideo || "";
  document.getElementById("setHeroVideoUrl").value = tempHeroVideo.startsWith("data:") ? "(Uploaded Hero Video)" : tempHeroVideo;
  document.getElementById("setWaNumber").value = s.whatsapp || "923297104332";
  document.getElementById("setEasypaisa").value = s.easypaisa || "03297104332";
  document.getElementById("setJazzcash").value = s.jazzcash || "03034340995";
}

function initAdminForms() {
  document.getElementById("admAddPhotoUrlBtn")?.addEventListener("click", () => {
    const input = document.getElementById("admPhotoUrlInput");
    const url = input.value.trim();
    if (!url) return;
    adminMedia.images.push(url);
    input.value = "";
    renderAdmPhotoThumbs();
  });

  document.getElementById("admImageFiles")?.addEventListener("change", async e => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    document.getElementById("admUploadStatus").textContent = "Compressing photos...";
    for (const file of files) {
      const b64 = await fileToCompressedBase64(file);
      adminMedia.images.push(b64);
    }
    renderAdmPhotoThumbs();
    document.getElementById("admUploadStatus").textContent = `✓ ${files.length} photo(s) added!`;
    e.target.value = "";
  });

  document.getElementById("admVideoUrl")?.addEventListener("input", e => {
    adminMedia.video = e.target.value.trim();
  });

  document.getElementById("admVideoFile")?.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      document.getElementById("admVideoStatus").textContent = "Video 2.5MB se bari hai — MP4 ya YouTube link paste karein.";
      return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
      adminMedia.video = ev.target.result;
      document.getElementById("admVideoUrl").value = "(Uploaded Video Attached)";
      document.getElementById("admVideoStatus").textContent = "✓ Video attached!";
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("setHeroVideoUrl")?.addEventListener("input", e => {
    tempHeroVideo = e.target.value.trim();
  });

  document.getElementById("setHeroVideoFile")?.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      document.getElementById("settingsStatusMsg").textContent = "Video 3MB se bari hai — behtar hai MP4/YouTube link paste karein.";
      return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
      tempHeroVideo = ev.target.result;
      document.getElementById("setHeroVideoUrl").value = "(Uploaded Hero Video)";
      document.getElementById("settingsStatusMsg").textContent = "✓ Hero Video attached! Ab Save Settings dabayein.";
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("adminProductForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const editId = document.getElementById("editProductId").value;
    const products = window.kkApp.state.products;
    const mainImg = adminMedia.images[0] || window.kkApp.DEFAULT_PRODUCTS[0].image;

    const item = {
      id: editId || `kk-${Date.now()}`,
      title: document.getElementById("admTitle").value.trim(),
      category: document.getElementById("admCategory").value,
      price: Number(document.getElementById("admPrice").value),
      oldPrice: Number(document.getElementById("admOldPrice").value) || null,
      colors: document.getElementById("admColors").value.split(",").map(s => s.trim()).filter(Boolean),
      sizes: document.getElementById("admSizes").value.split(",").map(s => s.trim()).filter(Boolean),
      desc: document.getElementById("admDesc").value.trim(),
      image: mainImg,
      images: [...adminMedia.images],
      video: adminMedia.video || "",
      rating: 4.9,
      reviews: 65
    };

    if (editId) {
      const idx = products.findIndex(p => p.id === editId);
      if (idx !== -1) products[idx] = { ...products[idx], ...item };
    } else {
      products.unshift(item);
    }

    saveProductsLocally(products);
    resetAdminForm();
    document.getElementById("admUploadStatus").textContent = "✓ Product save ho gaya! Ab 'Download products.json' dabakar GitHub par laga dein.";
    window.kkApp.showToast("Product Saved!");
  });

  document.getElementById("admResetBtn")?.addEventListener("click", resetAdminForm);
  document.getElementById("admDownloadJsonBtn")?.addEventListener("click", downloadProductsJson);
  document.getElementById("admQuickDownloadBtn")?.addEventListener("click", downloadProductsJson);

  document.getElementById("admImportJsonFile")?.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed) && parsed.length) {
          saveProductsLocally(parsed);
          window.kkApp.showToast(`Loaded ${parsed.length} products!`);
        }
      } catch { window.kkApp.showToast("Invalid JSON file!"); }
    };
    reader.readAsText(file);
  });

  document.getElementById("admRestoreDefaultsBtn")?.addEventListener("click", () => {
    if (!confirm("Reset to default sample products?")) return;
    saveProductsLocally([...window.kkApp.DEFAULT_PRODUCTS]);
    window.kkApp.showToast("Defaults restored!");
  });

  document.getElementById("storeSettingsForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const newSettings = {
      whatsapp: document.getElementById("setWaNumber").value.trim(),
      easypaisa: document.getElementById("setEasypaisa").value.trim(),
      jazzcash: document.getElementById("setJazzcash").value.trim(),
      heroVideo: tempHeroVideo
    };
    window.kkApp.state.settings = newSettings;
    localStorage.setItem(window.kkApp.STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings));
    window.kkApp.renderAll();
    document.getElementById("settingsStatusMsg").textContent = "✓ Settings & Hero Video Saved!";
    window.kkApp.showToast("Settings Updated!");
  });
}

function downloadProductsJson() {
  const data = JSON.stringify(window.kkApp.state.products, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "products.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  window.kkApp.showToast("products.json downloaded!");
}

function saveProductsLocally(products) {
  window.kkApp.state.products = products;
  try {
    localStorage.setItem(window.kkApp.STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  } catch {
    window.kkApp.showToast("Memory full! Use URLs for large media.");
  }
  window.kkApp.renderAll();
  renderAdminProducts();
}

function renderAdmPhotoThumbs() {
  const wrap = document.getElementById("admPhotosPreviewList");
  if (!wrap) return;
  wrap.innerHTML = adminMedia.images.map((src, i) => `
    <div class="adm-thumb-item">
      <img src="${src}" alt="" />
      <button type="button" class="adm-thumb-del" onclick="removeAdmPhoto(${i})">✕</button>
    </div>
  `).join("");
}

window.removeAdmPhoto = function (idx) {
  adminMedia.images.splice(idx, 1);
  renderAdmPhotoThumbs();
};

function resetAdminForm() {
  document.getElementById("adminProductForm").reset();
  document.getElementById("editProductId").value = "";
  adminMedia = { images: [], video: "" };
  renderAdmPhotoThumbs();
  document.getElementById("admVideoStatus").textContent = "";
}

function renderAdminProducts() {
  const list = window.kkApp.state.products;
  document.getElementById("admProductCount").textContent = list.length;
  document.getElementById("adminProductsList").innerHTML = list.map(p => `
    <div class="admin-prod-row">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;">
        <img src="${p.image || (p.images && p.images[0]) || ''}" alt="" />
        <div style="overflow:hidden;">
          <strong style="font-size:0.86rem;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.title}</strong>
          <div style="font-size:0.74rem;color:#516860;">${p.category} • Rs. ${Number(p.price).toLocaleString()}</div>
        </div>
      </div>
      <div style="display:flex;gap:6px;flex-shrink:0;">
        <button class="admin-sec-btn" type="button" onclick="editAdminProduct('${p.id}')">Edit</button>
        <button class="admin-sec-btn" type="button" style="color:#c62828;" onclick="deleteAdminProduct('${p.id}')">Del</button>
      </div>
    </div>
  `).join("");
}

window.editAdminProduct = function (id) {
  const p = window.kkApp.state.products.find(x => x.id === id);
  if (!p) return;
  document.getElementById("editProductId").value = p.id;
  document.getElementById("admTitle").value = p.title;
  document.getElementById("admCategory").value = p.category;
  document.getElementById("admPrice").value = p.price;
  document.getElementById("admOldPrice").value = p.oldPrice || "";
  document.getElementById("admColors").value = (p.colors || []).join(", ");
  document.getElementById("admSizes").value = (p.sizes || []).join(", ");
  document.getElementById("admDesc").value = p.desc || "";

  adminMedia.images = p.images && p.images.length ? [...p.images] : (p.image ? [p.image] : []);
  adminMedia.video = p.video || "";
  document.getElementById("admVideoUrl").value = adminMedia.video.startsWith("data:") ? "(Uploaded Video)" : adminMedia.video;
  renderAdmPhotoThumbs();
  document.getElementById("admTitle").focus();
};

window.deleteAdminProduct = function (id) {
  if (!confirm("Delete this product?")) return;
  const updated = window.kkApp.state.products.filter(p => p.id !== id);
  saveProductsLocally(updated);
  window.kkApp.showToast("Product Deleted!");
};

function fileToCompressedBase64(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxW = 600;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}