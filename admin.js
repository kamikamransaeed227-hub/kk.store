// Admin Panel Logic (Separated from storefront app.js)
document.addEventListener("DOMContentLoaded", () => {
  initAdminTabs();
  initAdminForms();
});

window.openAdminPanel = function () {
  loadAdminForms();
  renderAdminProducts();
  document.getElementById("adminModal").classList.add("open");
};

function initAdminTabs() {
  document.getElementById("closeAdminModal").addEventListener("click", () => {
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

function getGhConfig() {
  return JSON.parse(localStorage.getItem(window.kkApp.STORAGE_KEYS.GH_CONFIG) || "null");
}

function loadAdminForms() {
  const gh = getGhConfig();
  if (gh) {
    document.getElementById("ghOwner").value = gh.owner || "";
    document.getElementById("ghRepo").value = gh.repo || "";
    document.getElementById("ghBranch").value = gh.branch || "main";
    document.getElementById("ghPath").value = gh.path || "products.json";
    document.getElementById("ghToken").value = gh.token || "";
  }
  const s = window.kkApp.state.settings;
  document.getElementById("setWaNumber").value = s.whatsapp || "923297104332";
  document.getElementById("setEasypaisa").value = s.easypaisa || "03297104332";
  document.getElementById("setJazzcash").value = s.jazzcash || "03034340995";
}

function initAdminForms() {
  // Save GitHub Config
  document.getElementById("githubConfigForm").addEventListener("submit", e => {
    e.preventDefault();
    const cfg = {
      owner: document.getElementById("ghOwner").value.trim(),
      repo: document.getElementById("ghRepo").value.trim(),
      branch: document.getElementById("ghBranch").value.trim() || "main",
      path: document.getElementById("ghPath").value.trim() || "products.json",
      token: document.getElementById("ghToken").value.trim()
    };
    localStorage.setItem(window.kkApp.STORAGE_KEYS.GH_CONFIG, JSON.stringify(cfg));
    document.getElementById("ghStatusMsg").textContent = "GitHub Config Saved!";
    window.kkApp.showToast("GitHub connected!");
  });

  // Upload Photo Directly to GitHub Repo
  document.getElementById("admImageFile").addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    const statusEl = document.getElementById("admUploadStatus");
    const gh = getGhConfig();

    const base64Data = await fileToCompressedBase64(file);
    if (!gh || !gh.token) {
      // Fallback: use data URL locally if GitHub not set yet
      document.getElementById("admImageUrl").value = base64Data;
      statusEl.textContent = "Photo loaded locally (Set GitHub Token to host online).";
      return;
    }

    try {
      statusEl.textContent = "Uploading image to GitHub...";
      const cleanContent = base64Data.split(",")[1];
      const fileName = `images/prod-${Date.now()}.jpg`;
      await githubPutFile(gh, fileName, cleanContent, `Add product image ${fileName}`, true);
      const rawUrl = `https://raw.githubusercontent.com/${gh.owner}/${gh.repo}/${gh.branch}/${fileName}`;
      document.getElementById("admImageUrl").value = rawUrl;
      statusEl.textContent = "Image uploaded to GitHub!";
    } catch (err) {
      statusEl.textContent = "GitHub upload error: " + err.message;
    }
  });

  // Add / Edit Product & Push to GitHub
  document.getElementById("adminProductForm").addEventListener("submit", async e => {
    e.preventDefault();
    const editId = document.getElementById("editProductId").value;
    const products = window.kkApp.state.products;

    const item = {
      id: editId || `kk-${Date.now()}`,
      title: document.getElementById("admTitle").value.trim(),
      category: document.getElementById("admCategory").value,
      price: Number(document.getElementById("admPrice").value),
      oldPrice: Number(document.getElementById("admOldPrice").value) || null,
      colors: document.getElementById("admColors").value.split(",").map(s => s.trim()).filter(Boolean),
      sizes: document.getElementById("admSizes").value.split(",").map(s => s.trim()).filter(Boolean),
      desc: document.getElementById("admDesc").value.trim(),
      image: document.getElementById("admImageUrl").value.trim() || products[0]?.image || "",
      rating: 4.9,
      reviews: 50
    };

    if (editId) {
      const idx = products.findIndex(p => p.id === editId);
      if (idx !== -1) products[idx] = { ...products[idx], ...item };
    } else {
      products.unshift(item);
    }

    await saveAndPushProducts(products, `Update product: ${item.title}`);
    resetAdminForm();
  });

  document.getElementById("admResetBtn").addEventListener("click", resetAdminForm);

  document.getElementById("admSyncGithubBtn").addEventListener("click", async () => {
    await window.kkApp.loadProducts();
    window.kkApp.renderAll();
    renderAdminProducts();
    window.kkApp.showToast("Synced from GitHub!");
  });

  // Save Store Settings
  document.getElementById("storeSettingsForm").addEventListener("submit", e => {
    e.preventDefault();
    const newSettings = {
      whatsapp: document.getElementById("setWaNumber").value.trim(),
      easypaisa: document.getElementById("setEasypaisa").value.trim(),
      jazzcash: document.getElementById("setJazzcash").value.trim()
    };
    window.kkApp.state.settings = newSettings;
    localStorage.setItem(window.kkApp.STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings));
    window.kkApp.showToast("Store settings updated!");
  });
}

function resetAdminForm() {
  document.getElementById("adminProductForm").reset();
  document.getElementById("editProductId").value = "";
  document.getElementById("admUploadStatus").textContent = "";
}

function renderAdminProducts() {
  const list = window.kkApp.state.products;
  document.getElementById("admProductCount").textContent = list.length;
  document.getElementById("adminProductsList").innerHTML = list.map(p => `
    <div class="admin-prod-row">
      <div style="display:flex;align-items:center;gap:10px;">
        <img src="${p.image}" alt="" />
        <div>
          <strong style="font-size:0.88rem;">${p.title}</strong>
          <div style="font-size:0.75rem;color:#667871;">${p.category} • Rs. ${p.price}</div>
        </div>
      </div>
      <div style="display:flex;gap:6px;">
        <button class="admin-sec-btn" onclick="editAdminProduct('${p.id}')">Edit</button>
        <button class="admin-sec-btn" style="color:#c62828;" onclick="deleteAdminProduct('${p.id}')">Del</button>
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
  document.getElementById("admImageUrl").value = p.image || "";
  document.getElementById("admTitle").focus();
};

window.deleteAdminProduct = async function (id) {
  if (!confirm("Delete this product?")) return;
  const products = window.kkApp.state.products.filter(p => p.id !== id);
  window.kkApp.state.products = products;
  await saveAndPushProducts(products, `Delete product ${id}`);
};

async function saveAndPushProducts(products, commitMsg) {
  localStorage.setItem(window.kkApp.STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  window.kkApp.renderAll();
  renderAdminProducts();

  const gh = getGhConfig();
  const statusEl = document.getElementById("admUploadStatus");
  if (!gh || !gh.token || !gh.owner || !gh.repo) {
    statusEl.textContent = "Saved locally! Add GitHub details in 'GitHub Setup' tab to push live.";
    window.kkApp.showToast("Saved locally!");
    return;
  }

  try {
    statusEl.textContent = "Pushing to GitHub...";
    const jsonBase64 = btoa(unescape(encodeURIComponent(JSON.stringify(products, null, 2))));
    await githubPutFile(gh, gh.path || "products.json", jsonBase64, commitMsg, false);
    statusEl.textContent = "Live on GitHub! Sab users ko naya product nazar ayega.";
    window.kkApp.showToast("Pushed to GitHub!");
  } catch (err) {
    statusEl.textContent = "GitHub Push Error: " + err.message;
  }
}

async function githubPutFile(gh, filePath, base64Content, message, isNewImage) {
  const apiUrl = `https://api.github.com/repos/${gh.owner}/${gh.repo}/contents/${filePath}`;
  let sha = undefined;

  if (!isNewImage) {
    const getRes = await fetch(`${apiUrl}?ref=${gh.branch || "main"}`, {
      headers: { Authorization: `token ${gh.token}` }
    });
    if (getRes.ok) {
      const data = await getRes.json();
      sha = data.sha;
    }
  }

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers: {
      Authorization: `token ${gh.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message,
      content: base64Content,
      branch: gh.branch || "main",
      sha
    })
  });

  if (!putRes.ok) {
    const err = await putRes.json();
    throw new Error(err.message || "GitHub API failed");
  }
}

function fileToCompressedBase64(file) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxW = 700;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}