let adminMedia = { images: [] };

document.addEventListener("DOMContentLoaded", () => {
  initAdminTabs();
  initAdminForms();
});

window.openAdminPanel = function () {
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

function initAdminForms() {
  // Mobile Gallery Upload with Compression
  document.getElementById("admImageFiles")?.addEventListener("change", async e => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    document.getElementById("admUploadStatus").textContent = "Compressing photos...";
    for (const file of files) {
      adminMedia.images.push(await compressImageToBase64(file));
    }
    renderAdmThumbs();
    document.getElementById("admUploadStatus").textContent = `✓ ${files.length} Photo(s) Added!`;
    e.target.value = "";
  });

  // Photo URL
  document.getElementById("admAddPhotoUrlBtn")?.addEventListener("click", () => {
    const input = document.getElementById("admPhotoUrlInput");
    const url = input.value.trim();
    if (!url) return;
    adminMedia.images.push(url);
    input.value = "";
    renderAdmThumbs();
  });

  // Save Product Form
  document.getElementById("adminProductForm")?.addEventListener("submit", async e => {
    e.preventDefault();
    const editId = document.getElementById("editProductId").value;
    const products = [...window.kkApp.state.products];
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
      rating: 4.9,
      reviews: 65
    };

    if (editId) {
      const idx = products.findIndex(p => p.id === editId);
      if (idx !== -1) products[idx] = { ...products[idx], ...item };
    } else {
      products.unshift(item);
    }

    await window.kkApp.saveProducts(products);
    resetAdminForm();
    renderAdminProducts();
    window.kkApp.showToast("Product Saved Successfully!");
  });

  document.getElementById("admResetBtn")?.addEventListener("click", resetAdminForm);
  document.getElementById("admDownloadJsonBtn")?.addEventListener("click", downloadProductsJson);
  document.getElementById("admQuickDownloadBtn")?.addEventListener("click", downloadProductsJson);
}

function renderAdmThumbs() {
  const wrap = document.getElementById("admPhotosPreviewList");
  if (!wrap) return;
  wrap.innerHTML = adminMedia.images.map((src, i) => `
    <div style="position:relative;width:55px;height:55px;border:1px solid #1ef295;border-radius:8px;overflow:hidden;background:#03100b;display:inline-block;margin:3px;">
      <img src="${src}" style="width:100%;height:100%;object-fit:contain;" />
      <button type="button" style="position:absolute;top:0;right:0;background:red;color:#fff;border:none;width:18px;height:18px;font-size:10px;" onclick="removeAdmImg(${i})">✕</button>
    </div>
  `).join("");
}

window.removeAdmImg = function (i) {
  adminMedia.images.splice(i, 1);
  renderAdmThumbs();
};

function resetAdminForm() {
  document.getElementById("adminProductForm").reset();
  document.getElementById("editProductId").value = "";
  adminMedia = { images: [] };
  renderAdmThumbs();
  document.getElementById("admUploadStatus").textContent = "";
}

function renderAdminProducts() {
  const list = window.kkApp.state.products;
  document.getElementById("admProductCount").textContent = list.length;
  document.getElementById("adminProductsList").innerHTML = list.map(p => `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:8px;border-bottom:1px solid rgba(30,242,149,0.15);">
      <div style="display:flex;align-items:center;gap:8px;">
        <img src="${p.image || ''}" style="width:36px;height:36px;object-fit:contain;background:#000;border-radius:6px;" />
        <div>
          <div style="font-size:0.82rem;font-weight:bold;color:#fff;">${p.title}</div>
          <div style="font-size:0.7rem;color:#98bdb0;">Rs. ${Number(p.price).toLocaleString()}</div>
        </div>
      </div>
      <button type="button" style="background:#ff4d4d;color:#fff;border:none;padding:4px 8px;border-radius:6px;font-size:0.75rem;" onclick="deleteProd('${p.id}')">Delete</button>
    </div>
  `).join("");
}

window.deleteProd = async function (id) {
  if (!confirm("Is product ko delete karein?")) return;
  const filtered = window.kkApp.state.products.filter(p => p.id !== id);
  await window.kkApp.saveProducts(filtered);
  renderAdminProducts();
};

function downloadProductsJson() {
  const blob = new Blob([JSON.stringify(window.kkApp.state.products, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "products.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  window.kkApp.showToast("products.json download ho gayi!");
}

function compressImageToBase64(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxW = 500;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}
