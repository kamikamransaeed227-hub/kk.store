let adminMedia = { images: [], video: "" };
let tempHeroVideo = "";
const MAX_VIDEO_BYTES = 500 * 1024 * 1024;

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
  document.getElementById("setHeroVideoUrl").value = tempHeroVideo.startsWith("idb://") ? "(Large Hero Video Saved)" : tempHeroVideo;
  document.getElementById("setWaNumber").value = s.whatsapp || "923297104332";
  document.getElementById("setEasypaisa").value = s.easypaisa || "03297104332";
  document.getElementById("setJazzcash").value = s.jazzcash || "03034340995";
}

function cleanProductMedia(p) {
  const uniqueImgs = Array.from(new Set([p.image, ...(Array.isArray(p.images) ? p.images : [])].filter(Boolean)));
  const cleaned = {
    ...p,
    image: uniqueImgs[0] || ""
  };
  if (uniqueImgs.length > 1) {
    cleaned.images = uniqueImgs.slice(1);
  } else {
    delete cleaned.images;
  }
  return cleaned;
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
    document.getElementById("admUploadStatus").textContent = "Photos tayyar ho rahi hain...";
    for (const file of files) {
      adminMedia.images.push(await fileToCompressedBase64(file));
    }
    renderAdmPhotoThumbs();
    document.getElementById("admUploadStatus").textContent = `✓ ${files.length} photo(s) added!`;
    e.target.value = "";
  });

  document.getElementById("admVideoUrl")?.addEventListener("input", e => {
    adminMedia.video = e.target.value.trim();
  });

  document.getElementById("admVideoFile")?.addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > MAX_VIDEO_BYTES) {
      document.getElementById("admVideoStatus").textContent = "Video 500MB se bari hai — link paste karein.";
      return;
    }
    document.getElementById("admVideoStatus").textContent = "Saving video...";
    const vidKey = `idb://vid-${Date.now()}`;
    if (await window.kkApp.idbSet(vidKey, file)) {
      adminMedia.video = vidKey;
      const mb = (file.size / (1024 * 1024)).toFixed(1);
      document.getElementById("admVideoUrl").value = `(Saved ${mb}MB Video)`;
      document.getElementById("admVideoStatus").textContent = `✓ ${mb}MB Video ready!`;
    } else {
      document.getElementById("admVideoStatus").textContent = "Storage full! Link paste karein.";
    }
    e.target.value = "";
  });

  document.getElementById("setHeroVideoUrl")?.addEventListener("input", e => {
    tempHeroVideo = e.target.value.trim();
  });

  document.getElementById("setHeroVideoFile")?.addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > MAX_VIDEO_BYTES) {
      document.getElementById("settingsStatusMsg").textContent = "Video 500MB se bari hai.";
      return;
    }
    document.getElementById("settingsStatusMsg").textContent = "Saving Hero Video...";
    const vidKey = `idb://hero-${Date.now()}`;
    if (await window.kkApp.idbSet(vidKey, file)) {
      tempHeroVideo = vidKey;
      const mb = (file.size / (1024 * 1024)).toFixed(1);
      document.getElementById("setHeroVideoUrl").value = `(Saved ${mb}MB Hero Video)`;
      await window.kkApp.saveSettings({
        ...window.kkApp.state.settings,
        heroVideo: tempHeroVideo
      });
      document.getElementById("settingsStatusMsg").textContent = `✓ ${mb}MB Hero Video lag gayi!`;
      window.kkApp.showToast("Hero Video Live!");
    }
    e.target.value = "";
  });

  document.getElementById("adminProductForm")?.addEventListener("submit", async e => {
    e.preventDefault();
    const editId = document.getElementById("editProductId").value;
    const products = [...window.kkApp.state.products];
    const uniqueImgs = Array.from(new Set(adminMedia.images.filter(Boolean)));
    const mainImg = uniqueImgs[0] || window.kkApp.DEFAULT_PRODUCTS[0].image;

    const item = cleanProductMedia({
      id: editId || `kk-${Date.now()}`,
      title: document.getElementById("admTitle").value.trim(),
      category: document.getElementById("admCategory").value,
      price: Number(document.getElementById("admPrice").value),
      oldPrice: Number(document.getElementById("admOldPrice").value) || null,
      colors: document.getElementById("admColors").value.split(",").map(s => s.trim()).filter(Boolean),
      sizes: document.getElementById("admSizes").value.split(",").map(s => s.trim()).filter(Boolean),
      desc: document.getElementById("admDesc").value.trim(),
      image: mainImg,
      images: uniqueImgs.slice(1),
      video: adminMedia.video || "",
      rating: 4.9,
      reviews: 65
    });

    if (editId) {
      const idx = products.findIndex(p => p.id === editId);
      if (idx !== -1) products[idx] = { ...products[idx], ...item };
    } else {
      products.unshift(item);
    }

    await saveProductsLocally(products);
    resetAdminForm();
    document.getElementById("admUploadStatus").textContent = "✓ Product saved! GitHub ke liye Download dabain.";
    window.kkApp.showToast("Product Saved!");
  });

  document.getElementById("admResetBtn")?.addEventListener("click", resetAdminForm);
  document.getElementById("admDownloadJsonBtn")?.addEventListener("click", downloadProductsJson);
  document.getElementById("admQuickDownloadBtn")?.addEventListener("click", downloadProductsJson);

  document.getElementById("admImportJsonFile")?.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed) && parsed.length) {
          await saveProductsLocally(parsed.map(cleanProductMedia));
          window.kkApp.showToast(`Loaded ${parsed.length} products!`);
        }
      } catch {
        window.kkApp.showToast("Invalid JSON file!");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("admRestoreDefaultsBtn")?.addEventListener("click", async () => {
    if (!confirm("Reset to default sample products?")) return;
    await saveProductsLocally([...window.kkApp.DEFAULT_PRODUCTS]);
    window.kkApp.showToast("Defaults restored!");
  });

  document.getElementById("storeSettingsForm")?.addEventListener("submit", async e => {
    e.preventDefault();
    await window.kkApp.saveSettings({
      whatsapp: document.getElementById("setWaNumber").value.trim(),
      easypaisa: document.getElementById("setEasypaisa").value.trim(),
      jazzcash: document.getElementById("setJazzcash").value.trim(),
      heroVideo: tempHeroVideo
    });
    document.getElementById("settingsStatusMsg").textContent = "✓ Settings & Hero Video Saved!";
    window.kkApp.showToast("Settings Updated!");
  });
}

function downloadProductsJson() {
  const optimized = window.kkApp.state.products.map(cleanProductMedia);
  const blob = new Blob([JSON.stringify(optimized, null, 2)], { type: "application/json" });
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

async function saveProductsLocally(products) {
  await window.kkApp.saveProducts(products);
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
  document.getElementById("adminProductsList").innerHTML = list.map(p => {
    const thumb = p.image || (p.images && p.images[0]) || "";
    return `
      <div class="admin-prod-row">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;">
          <img src="${thumb}" alt="" />
          <div style="overflow:hidden;">
            <strong style="font-size:0.86rem;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.title}</strong>
            <div style="font-size:0.74rem;color:#98bdb0;">${p.category} • Rs. ${Number(p.price).toLocaleString()}</div>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0;">
          <button class="admin-sec-btn" type="button" onclick="editAdminProduct('${p.id}')">Edit</button>
          <button class="admin-sec-btn" type="button" style="color:#ff6b6b;" onclick="deleteAdminProduct('${p.id}')">Del</button>
        </div>
      </div>
    `;
  }).join("");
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
  adminMedia.images = Array.from(new Set([p.image, ...(Array.isArray(p.images) ? p.images : [])].filter(Boolean)));
  adminMedia.video = p.video || "";
  document.getElementById("admVideoUrl").value = adminMedia.video.startsWith("idb://") ? "(Saved Large Video)" : adminMedia.video;
  renderAdmPhotoThumbs();
  document.getElementById("admTitle").focus();
};

window.deleteAdminProduct = async function (id) {
  if (!confirm("Delete this product?")) return;
  await saveProductsLocally(window.kkApp.state.products.filter(p => p.id !== id));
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
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}
