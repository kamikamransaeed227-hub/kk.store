/* ===== KK.STORE settings ===== */
const CONFIG = {
  storeName: "KK.STORE",
  whatsapp: "923443369437",          // WhatsApp (92 + number without 0)
  whatsappShow: "0344 3369437",
  easypaisa: "03297104332",
  jazzcash: "03034340995",
  currency: "Rs. "
};
/* ================================== */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const money = n => CONFIG.currency + Number(n).toLocaleString("en-PK");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { toast("Storage full. Use fewer or smaller photos."); } };
const ytId = u => (String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
const norm = p => ({ ...p, images: p.images || (p.image ? [p.image] : []), options: p.options || "", stock: p.stock || "in" });
const optList = p => (p.options || "").split(",").map(s => s.trim()).filter(Boolean);

let products = [], cart = load("ks_cart", {}), cat = "all", term = "", payMethod = "cod", reviews = [];
let gh = load("ks_gh", null), lang = load("ks_lang", "en");   // gh = {owner, repo, branch, token}, kept only in this browser
const PAGE = 24; let shown = PAGE;

async function init() {
  const local = gh ? null : load("ks_products", null);
  if (local) products = local.map(norm);
  else { try { products = (await (await fetch("products.json?v=" + Date.now())).json()).map(norm); } catch { products = []; } }
  $("#payLine").innerHTML = `<b>Pay with:</b> Easypaisa ${CONFIG.easypaisa} · JazzCash ${CONFIG.jazzcash} · WhatsApp ${CONFIG.whatsappShow} · Cash on Delivery`;
  $("#waFloat").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hello " + CONFIG.storeName + ", I want to order.")}`;
  render(); renderCart(); loadReviews(); net();
  if (location.hash === "#admin") askLogin();
}

/* ---------- shop ---------- */
const cats = () => [...new Map(products.filter(p => p.category).map(p => [p.category.toLowerCase(), p.category])).values()];
function visible() {
  return products.filter(p => {
    const okCat = cat === "all" || (p.category || "").toLowerCase() === cat || (cat === "sale" && p.oldPrice > p.price);
    return okCat && (!term || (p.name + " " + p.desc + " " + (p.category || "")).toLowerCase().includes(term));
  });
}
const pic = p => p.images[0] ? `<img src="${esc(p.images[0])}" alt="${esc(p.name)}" loading="lazy">` : (p.emoji || "🛍️");
const stars = n => { n = Math.max(1, Math.min(5, +n || 5)); return "★".repeat(n) + "☆".repeat(5 - n); };
const disc = p => p.oldPrice > p.price ? Math.round(100 - p.price / p.oldPrice * 100) : 0;
function buildNav() {
  const b = (c, t) => `<button data-c="${esc(c)}" class="${cat === c ? "on" : ""}">${esc(t)}</button>`;
  $("#nav").innerHTML = b("all", "All") + cats().map(c => b(c.toLowerCase(), c)).join("") +
    (products.some(p => p.oldPrice > p.price) ? b("sale", "Sale") : "") +
    `<a class="navlink" href="ludo.html">🎲 Ludo</a><button id="langBtn" type="button">اردو</button>`;
}
function card(p) {
  const out = p.stock === "out", n = p.images.length, d = disc(p);
  return `<article class="card${out ? " out" : ""}">
    ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}${out ? `<span class="soldout">Out of stock</span>` : ""}
    <div class="pic" data-view="${esc(p.id)}">${pic(p)}${n > 1 || p.video ? `<span class="cnt">${n > 1 ? "📷 " + n : ""}${p.video ? " ▶" : ""}</span>` : ""}</div>
    <div class="stars" aria-label="${p.rating} out of 5">${stars(p.rating)}</div>
    <div class="row"><div class="name">${esc(p.name)}</div>
      <div class="price">${money(p.price)}${d ? `<span class="old">${money(p.oldPrice)} · -${d}%</span>` : ""}</div></div>
    <div class="desc">${esc(p.desc)}</div>
    <div class="btns"><button class="buy" data-buy="${esc(p.id)}"${out ? " disabled" : ""}>Buy now</button><button class="add" data-add="${esc(p.id)}"${out ? " disabled" : ""}>Add to cart</button></div>
  </article>`;
}
function render(reset) {
  if (reset) shown = PAGE;
  buildNav();
  const all = visible(), list = all.slice(0, shown);
  $("#more").style.display = all.length > shown ? "inline-block" : "none";
  $("#grid").innerHTML = list.length ? list.map(card).join("") : `<div class="empty">No products found.</div>`;
  setTimeout(applyLang);
}
function toast(m) { const t = $("#toast"); t.textContent = m; t.style.display = "block"; clearTimeout(toast.t); toast.t = setTimeout(() => t.style.display = "none", 2200); }

/* ---------- cart (key = id or id|option) ---------- */
function addCart(k, n = 1) { cart[k] = (cart[k] || 0) + n; if (cart[k] <= 0) delete cart[k]; save("ks_cart", cart); renderCart(); }
function cartItems() { return Object.entries(cart).map(([k, q]) => { const [id, ...o] = k.split("|"); return { k, p: products.find(x => x.id === id), o: o.join("|"), q }; }).filter(x => x.p); }
const total = () => cartItems().reduce((s, x) => s + x.p.price * x.q, 0);
function renderCart() {
  const items = cartItems();
  $("#cartN").textContent = items.reduce((s, x) => s + x.q, 0);
  $("#cartList").innerHTML = items.length ? items.map(({ k, p, o, q }) => `
    <div class="ci"><div class="t">${pic(p)}</div>
      <div class="m"><b>${esc(p.name)}</b>${o ? ` <small>(${esc(o)})</small>` : ""}<br>${money(p.price)}</div>
      <div class="q"><button data-dec="${esc(k)}">−</button><span>${q}</span><button data-inc="${esc(k)}">+</button></div></div>`).join("")
    : `<div class="empty">Your cart is empty.</div>`;
  $("#cartTot").textContent = money(total());
  setTimeout(applyLang);
}

/* ---------- overlays ---------- */
const open = id => $(id).classList.add("show");
const close = () => { $$(".ov").forEach(o => o.classList.remove("show")); $("#pvBox").innerHTML = ""; };
const optKey = id => { const o = $("#pvOpt")?.value; return o ? id + "|" + o : id; };
document.addEventListener("click", e => {
  const t = e.target;
  if (t.classList.contains("ov") || t.hasAttribute("data-close")) return close();
  if (t.id === "langBtn") { lang = lang === "ur" ? "en" : "ur"; save("ks_lang", lang); return applyLang(); }
  const g = a => t.closest(`[${a}]`)?.getAttribute(a);
  const needs = id => { const p = products.find(x => x.id === id); return p && optList(p).length; };
  if (g("data-add")) { const id = g("data-add"); if (needs(id)) { openProduct(id); toast("Choose an option"); } else { addCart(id); toast("Added to cart"); } }
  else if (g("data-buy")) { const id = g("data-buy"); if (needs(id)) { openProduct(id); toast("Choose an option"); } else { addCart(id); close(); openCheckout(); } }
  else if (g("data-add2")) { addCart(optKey(g("data-add2"))); toast("Added to cart"); }
  else if (g("data-buy2")) { addCart(optKey(g("data-buy2"))); close(); openCheckout(); }
  else if (g("data-inc")) addCart(g("data-inc"), 1);
  else if (g("data-dec")) addCart(g("data-dec"), -1);
  else if (g("data-view")) openProduct(g("data-view"));
  else if (g("data-nav")) { const n = media(pv.p).length; pv.i = (pv.i + +g("data-nav") + n) % n; pvRender(); }
  else if (g("data-th")) { pv.i = +g("data-th"); pvRender(); }
  else if (g("data-c") && t.closest("#nav")) { cat = g("data-c"); render(true); }
});
document.addEventListener("change", e => { if (e.target.id === "pvOpt") pv.opt = e.target.value; });
let sx = null;
document.addEventListener("touchstart", e => { sx = e.target.closest("#gal") ? e.touches[0].clientX : null; }, { passive: true });
document.addEventListener("touchend", e => {
  if (sx == null || !pv.p) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
  const n = media(pv.p).length; if (Math.abs(dx) > 50 && n > 1) { pv.i = (pv.i + (dx < 0 ? 1 : -1) + n) % n; pvRender(); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
$("#cartBtn").onclick = () => { renderCart(); open("#cartOv"); };
$("#menuBtn").onclick = () => { cat = "all"; term = ""; $("#q").value = ""; render(true); scrollTo({ top: 0 }); };
$("#q").oninput = e => { term = e.target.value.trim().toLowerCase(); render(true); };
$("#more").onclick = () => { shown += PAGE; render(); };
$("#toCheckout").onclick = () => { if (!cartItems().length) return toast("Cart is empty"); close(); openCheckout(); };

/* ---------- product detail with gallery + video ---------- */
let pv = { p: null, i: 0, opt: "" };
const media = p => [...p.images.map(s => ({ t: "i", s })), ...(p.video ? [{ t: "v", s: p.video }] : [])];
function mediaHtml(m) {
  if (!m) return `<div class="big">${pv.p.emoji || "🛍️"}</div>`;
  if (m.t === "i") return `<img src="${esc(m.s)}" alt="">`;
  const y = ytId(m.s);
  return y ? `<iframe src="https://www.youtube.com/embed/${y}" allowfullscreen loading="lazy"></iframe>` : `<video src="${esc(m.s)}" controls playsinline></video>`;
}
function openProduct(id) { const p = products.find(x => x.id === id); if (!p) return; pv = { p, i: 0, opt: "" }; pvRender(); open("#pvOv"); }
function pvRender() {
  const p = pv.p, ms = media(p), m = ms[pv.i], out = p.stock === "out", d = disc(p), ol = optList(p);
  $("#pvBox").innerHTML = `<button class="x" data-close>×</button>
    <div class="gal" id="gal">${mediaHtml(m)}${ms.length > 1 ? `<button class="nv l" data-nav="-1" aria-label="Previous">‹</button><button class="nv r" data-nav="1" aria-label="Next">›</button>` : ""}</div>
    ${ms.length > 1 ? `<div class="thumbs">${ms.map((x, i) => `<div class="th${i === pv.i ? " on" : ""}" data-th="${i}">${x.t === "i" ? `<img src="${esc(x.s)}" alt="">` : "▶"}</div>`).join("")}</div>` : ""}
    <h2 style="margin-top:10px">${esc(p.name)}</h2>
    <div class="stars">${stars(p.rating)}</div>
    <p class="price" style="font-size:24px;margin:6px 0">${money(p.price)} ${d ? `<span class="old" style="display:inline;margin-left:8px">${money(p.oldPrice)} · -${d}%</span>` : ""}</p>
    ${out ? `<p style="color:#ff8c8c;font-weight:700">Out of stock</p>` : ""}
    ${ol.length ? `<label>Choose option</label><select id="pvOpt">${ol.map(o => `<option${o === pv.opt ? " selected" : ""}>${esc(o)}</option>`).join("")}</select>` : ""}
    <p style="margin:10px 0;color:var(--mute);line-height:1.6">${esc(p.desc).replace(/\n/g, "<br>")}</p>
    <div class="btns"><button class="buy" data-buy2="${esc(p.id)}"${out ? " disabled" : ""}>Buy now</button><button class="add" data-add2="${esc(p.id)}"${out ? " disabled" : ""}>Add to cart</button></div>`;
  applyLang();
}

/* ---------- checkout ---------- */
function payText() {
  const t = money(total());
  if (payMethod === "easypaisa") return `Send <b>${t}</b> to Easypaisa <b>${CONFIG.easypaisa}</b>.<br>Then send the payment screenshot on WhatsApp ${CONFIG.whatsappShow}.`;
  if (payMethod === "jazzcash") return `Send <b>${t}</b> to JazzCash <b>${CONFIG.jazzcash}</b>.<br>Then send the payment screenshot on WhatsApp ${CONFIG.whatsappShow}.`;
  if (payMethod === "whatsapp") return `We will confirm your order and payment details on WhatsApp ${CONFIG.whatsappShow}.`;
  return "";
}
function showPay() { const pi = $("#payInfo"), txt = payText(); pi.innerHTML = txt; pi.style.display = txt ? "block" : "none"; }
function openCheckout() { if (!cartItems().length) return toast("Cart is empty"); $("#coTot").textContent = money(total()); showPay(); open("#coOv"); }
$("#payOpts").onclick = e => {
  const o = e.target.closest(".opt"); if (!o) return;
  payMethod = o.dataset.p; $$("#payOpts .opt").forEach(x => x.classList.toggle("on", x === o)); showPay();
};
$("#placeOrder").onclick = () => {
  const name = $("#cName").value.trim(), phone = $("#cPhone").value.trim(), city = $("#cCity").value.trim(), addr = $("#cAddr").value.trim();
  if (!name || !phone || !city || !addr) return toast("Please fill all fields");
  if (!/^(\+?92|0)?3\d{9}$/.test(phone.replace(/[\s-]/g, ""))) return toast("Enter a valid phone number");
  const lines = cartItems().map(({ p, o, q }) => `• ${p.name}${o ? " (" + o + ")" : ""} x${q} = ${money(p.price * q)}`).join("\n");
  const pm = { cod: "Cash on Delivery", easypaisa: "Easypaisa", jazzcash: "JazzCash", whatsapp: "WhatsApp" }[payMethod];
  const msg = `*New order - ${CONFIG.storeName}*\n\n${lines}\n\n*Total:* ${money(total())}\n*Payment:* ${pm}\n\n*Name:* ${name}\n*Phone:* ${phone}\n*City:* ${city}\n*Address:* ${addr}`;
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  cart = {}; save("ks_cart", cart); renderCart(); close(); toast("Order sent. Confirm it on WhatsApp.");
};

/* ---------- Urdu / English ---------- */
const UR = {"Install app":"ایپ انسٹال کریں","Get the KK.STORE app":"KK.STORE ایپ حاصل کریں","All":"سب","Sale":"سیل","🎲 Ludo":"🎲 لوڈو","Buy now":"ابھی خریدیں","Add to cart":"کارٹ میں ڈالیں","Your cart":"آپ کی کارٹ","Total":"کل","Checkout":"آرڈر کریں","Send order on WhatsApp":"واٹس ایپ پر آرڈر بھیجیں","Full name":"پورا نام","Phone number":"فون نمبر","City":"شہر","Full address":"مکمل پتہ","Payment method":"ادائیگی کا طریقہ","Cash on Delivery":"کیش آن ڈیلیوری","Easypaisa":"ایزی پیسہ","JazzCash":"جاز کیش","WhatsApp":"واٹس ایپ","Customer reviews":"گاہکوں کی رائے","Featured deals":"خاص آفرز","Load more":"مزید دیکھیں","Send your review on WhatsApp":"واٹس ایپ پر اپنی رائے بھیجیں","Your cart is empty.":"آپ کی کارٹ خالی ہے۔","No products found.":"کوئی پروڈکٹ نہیں ملی۔","Choose option":"آپشن چنیں","Out of stock":"سٹاک ختم","No internet connection.":"انٹرنیٹ نہیں ہے۔","Watches":"گھڑیاں","Electronics":"الیکٹرونکس","Fashion":"فیشن"};
function applyLang() {
  const ur = lang === "ur";
  document.body.classList.toggle("ur", ur); document.documentElement.lang = ur ? "ur" : "en";
  $$("#nav button[data-c],#nav .navlink,.navlink,label,h2,h3,.buy,.add,.opt,.tot span:first-child,.empty,#more,#revWa,#installBtn,.instbar span,.offbar span,.soldout").forEach(el => {
    if (el.closest("#admOv,#loginOv") || el.childElementCount) return;
    el.dataset.en ??= el.textContent.trim();
    el.textContent = ur ? (UR[el.dataset.en] || el.dataset.en) : el.dataset.en;
  });
  $("#q").placeholder = ur ? "پروڈکٹ تلاش کریں" : "Search products";
  const lb = $("#langBtn"); if (lb) lb.textContent = ur ? "English" : "اردو";
}

/* ---------- reviews ---------- */
async function loadReviews() {
  try {
    if (gh) { const f = await ghReq("reviews.json"); reviews = f ? JSON.parse(unb64(f.content)) : []; }
    else reviews = await (await fetch("reviews.json?v=" + Date.now())).json();
  } catch { reviews = []; }
  $("#revList").innerHTML = reviews.map(r => `<div class="rev"><div class="stars">${stars(r.stars)}</div><p>${esc(r.text)}</p><b>${esc(r.name)}${r.city ? ", " + esc(r.city) : ""}</b></div>`).join("");
  $("#rTable").innerHTML = reviews.map((r, i) => `<tr><td>${esc(r.name)}: ${esc(r.text).slice(0, 40)}</td><td><button class="sm del" data-rdel="${i}">Delete</button></td></tr>`).join("");
  $("#revWa").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("My review about " + CONFIG.storeName + ": ")}`;
  applyLang();
}
async function saveReviews(msg) { await ghPut("reviews.json", b64(JSON.stringify(reviews, null, 2)), msg); await loadReviews(); }
$("#rAdd").onclick = async () => {
  if (!gh) return toast("Connect GitHub first");
  const name = $("#rName").value.trim(), text = $("#rText").value.trim();
  if (!name || !text) return toast("Name and review are required");
  const prev = [...reviews];
  reviews.unshift({ name, city: $("#rCity").value.trim(), stars: Math.max(1, Math.min(5, +$("#rStars").value || 5)), text });
  try { await saveReviews("Add review"); $("#rName").value = $("#rCity").value = $("#rText").value = ""; toast("Review added"); }
  catch (e) { reviews = prev; toast(e.message); }
};
$("#rTable").onclick = async e => {
  const d = e.target.closest("[data-rdel]"); if (!d || !confirm("Delete this review?")) return;
  const prev = [...reviews]; reviews.splice(+d.dataset.rdel, 1);
  try { await saveReviews("Delete review"); } catch (er) { reviews = prev; loadReviews(); toast(er.message); }
};

/* ---------- admin: tap logo 5 times, then login ---------- */
let taps = 0, tapT;
$("#logo").addEventListener("click", () => {
  taps++; clearTimeout(tapT); tapT = setTimeout(() => taps = 0, 2500);
  if (taps >= 5) { taps = 0; askLogin(); }
});
const ADMIN_HASH = "54761b07e718e50c0eb46d69b1bd7350818fed1525f9ce096e72914af8ba713e";
let fails = 0, lockUntil = 0;
async function sha256(s) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
function askLogin() {
  if (sessionStorage.getItem("ks_admin") === "1") return openAdmin();
  $("#lPass").value = ""; $("#lErr").textContent = ""; open("#loginOv"); setTimeout(() => $("#lPass").focus(), 50);
}
async function doLogin() {
  const now = Date.now();
  if (now < lockUntil) return $("#lErr").textContent = "Too many tries. Wait " + Math.ceil((lockUntil - now) / 1000) + " seconds.";
  let ok = false;
  try { ok = (await sha256("kamranstore|" + $("#lPass").value.trim())) === ADMIN_HASH; } catch { return $("#lErr").textContent = "Open the site with https to log in."; }
  if (ok) { fails = 0; sessionStorage.setItem("ks_admin", "1"); close(); openAdmin(); }
  else { fails++; $("#lErr").textContent = "Wrong code"; if (fails >= 5) { lockUntil = Date.now() + 30000; fails = 0; $("#lErr").textContent = "Too many tries. Wait 30 seconds."; } }
}
$("#lGo").onclick = doLogin;
$("#lPass").addEventListener("keydown", e => { if (e.key === "Enter") doLogin(); });
$("#aLogout").onclick = () => { sessionStorage.removeItem("ks_admin"); close(); toast("Logged out"); };

/* ---------- GitHub API ---------- */
const b64 = s => btoa(unescape(encodeURIComponent(s)));
const unb64 = s => decodeURIComponent(escape(atob(s.replace(/\n/g, ""))));
const fileB64 = f => new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result.split(",")[1]); r.readAsDataURL(f); });
async function ghReq(path, opt = {}) {
  const r = await fetch(`https://api.github.com/repos/${gh.owner}/${gh.repo}/contents/${path}` + (opt.method ? "" : `?ref=${gh.branch}&t=${Date.now()}`), {
    ...opt, headers: { Accept: "application/vnd.github+json", Authorization: "Bearer " + gh.token, ...(opt.headers || {}) } });
  if (r.status === 404 && !opt.method) return null;
  if (!r.ok) { const e = await r.json().catch(() => ({})); throw new Error(r.status === 401 ? "Token is wrong or expired" : r.status === 403 || r.status === 404 ? "Token has no permission for this repo" : (e.message || "GitHub error " + r.status)); }
  return r.json();
}
async function ghPut(path, contentB64, msg) {
  const cur = await ghReq(path).catch(() => null);
  return ghReq(path, { method: "PUT", body: JSON.stringify({ message: msg, content: contentB64, branch: gh.branch, ...(cur?.sha ? { sha: cur.sha } : {}) }) });
}
async function ghLoadProducts() { const f = await ghReq("products.json"); products = (f ? JSON.parse(unb64(f.content)) : []).map(norm); }
const ghSaveProducts = msg => ghPut("products.json", b64(JSON.stringify(products, null, 2)), msg);
function setStatus(t, ok) { const s = $("#ghStatus"); s.textContent = t; s.style.color = ok === false ? "#ff8c8c" : "var(--mint)"; }
async function openAdmin() {
  $("#gOwner").value = gh?.owner || ""; $("#gRepo").value = gh?.repo || ""; $("#gBranch").value = gh?.branch || "main"; $("#gToken").value = gh?.token || "";
  $("#ghBox").open = !gh; open("#admOv"); renderAdmin();
  if (gh) {
    setStatus("Connecting to GitHub...");
    try { await ghLoadProducts(); await loadReviews(); setStatus("Connected. Products save straight to GitHub.", true); render(true); renderCart(); renderAdmin(); }
    catch (e) { setStatus(e.message, false); }
  } else setStatus("Not connected: products are saved only in this browser.", false);
}
$("#gConnect").onclick = async () => {
  gh = { owner: $("#gOwner").value.trim(), repo: $("#gRepo").value.trim(), branch: $("#gBranch").value.trim() || "main", token: $("#gToken").value.trim() };
  if (!gh.owner || !gh.repo || !gh.token) { gh = load("ks_gh", null); return setStatus("Fill username, repo name and token", false); }
  setStatus("Checking...");
  try { await ghLoadProducts(); save("ks_gh", gh); localStorage.removeItem("ks_products"); setStatus("Connected. Products save straight to GitHub.", true); render(true); renderAdmin(); $("#ghBox").open = false; }
  catch (e) { gh = load("ks_gh", null); setStatus(e.message, false); }
};
$("#gOff").onclick = () => { localStorage.removeItem("ks_gh"); gh = null; $("#gToken").value = ""; setStatus("Disconnected.", false); };

/* ---------- admin: products ---------- */
let curImgs = [], vidFile = null;
function renderAdmin() {
  $("#catList").innerHTML = cats().map(c => `<option value="${esc(c)}">`).join("");
  $("#aTable").innerHTML = products.map(p => `<tr><td>${p.images[0] ? `<img class="at" src="${esc(p.images[0])}" alt="">` : ""}${esc(p.name)}${p.stock === "out" ? " <small>(out)</small>" : ""}</td><td>${money(p.price)}</td>
    <td style="white-space:nowrap"><button class="sm" data-edit="${esc(p.id)}">Edit</button> <button class="sm" data-copy="${esc(p.id)}">Copy</button> <button class="sm del" data-del="${esc(p.id)}">Delete</button></td></tr>`).join("")
    || `<tr><td colspan="3">No products yet. Add your first one above.</td></tr>`;
  $("#aCount").textContent = products.length + " products";
}
function renderPrev() {
  $("#aPrev").innerHTML = curImgs.map((s, i) => `<div class="pv"><img src="${esc(s)}" data-mk="${i}" alt="">${i ? "" : "<span>Cover</span>"}<button type="button" data-rm="${i}">×</button></div>`).join("");
}
function clearForm() { $("#pForm").reset(); $("#aId").value = ""; $("#aRate").value = 5; curImgs = []; vidFile = null; $("#aVidName").textContent = ""; renderPrev(); }
function compress(file) {
  return new Promise(res => {
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => {
      const m = 1000, s = Math.min(1, m / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = im.width * s; c.height = im.height * s; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      res(c.toDataURL("image/jpeg", .82)); }; im.src = r.result; };
    r.readAsDataURL(file);
  });
}
$("#aFile").onchange = async e => { for (const f of e.target.files) if (f.type.startsWith("image/")) curImgs.push(await compress(f)); e.target.value = ""; renderPrev(); };
$("#aVid").onchange = e => { vidFile = e.target.files[0] || null; $("#aVidName").textContent = vidFile ? vidFile.name + " (" + (vidFile.size / 1048576).toFixed(1) + " MB)" : ""; };
$("#aPrev").onclick = e => {
  const rm = e.target.closest("[data-rm]"), mk = e.target.closest("[data-mk]");
  if (rm) curImgs.splice(+rm.dataset.rm, 1);
  else if (mk) curImgs.unshift(...curImgs.splice(+mk.dataset.mk, 1));
  renderPrev();
};
$("#aClear").onclick = clearForm;
function busy(on, t) { const b = $("#aSave"); b.disabled = on; b.textContent = on ? (t || "Saving...") : "Save product"; }
async function persist(msg) {
  if (gh) { await ghSaveProducts(msg); localStorage.removeItem("ks_products"); } else save("ks_products", products);
  render(); renderCart(); renderAdmin();
}
$("#aSave").onclick = async () => {
  const name = $("#aName").value.trim(), price = +$("#aPrice").value;
  if (!name || !price) return toast("Name and price are required");
  busy(true);
  try {
    const id = $("#aId").value || "p" + Date.now(), old = products.find(p => p.id === id), imgs = [...curImgs];
    if (gh) for (let i = 0; i < imgs.length; i++) if (imgs[i].startsWith("data:")) {
      busy(true, `Uploading photo ${i + 1} of ${imgs.length}...`);
      const path = `images/${id}-${Date.now()}-${i}.jpg`; await ghPut(path, imgs[i].split(",")[1], "Add photo " + name); imgs[i] = path;
    }
    let video = $("#aVidUrl").value.trim();
    if (vidFile) {
      if (!gh) throw new Error("Connect GitHub to upload a video");
      if (vidFile.size > 25 * 1048576) throw new Error("Video is over 25 MB. Use a YouTube link instead");
      busy(true, "Uploading video...");
      const ext = (vidFile.name.split(".").pop() || "mp4").toLowerCase().replace(/[^a-z0-9]/g, "") || "mp4", path = `videos/${id}-${Date.now()}.${ext}`;
      await ghPut(path, await fileB64(vidFile), "Add video " + name); video = path;
    }
    const item = { id, name, price, oldPrice: +$("#aOld").value || 0, category: $("#aCat").value.trim() || "General", stock: $("#aStock").value,
      desc: $("#aDesc").value.trim(), images: imgs, image: imgs[0] || "", video, emoji: old?.emoji || "🛍️",
      rating: Math.max(1, Math.min(5, +$("#aRate").value || 5)), badge: $("#aBadge").value.trim(), options: $("#aOpts").value.trim() };
    const prev = [...products];
    if (old) products[products.indexOf(old)] = item; else products.unshift(item);
    busy(true, "Saving product...");
    try { await persist((old ? "Update " : "Add ") + name); } catch (e) { products = prev; throw e; }
    clearForm(); toast(gh ? "Saved to GitHub. Live in 1-2 minutes" : "Product saved");
  } catch (e) { toast(e.message || "Could not save"); setStatus(e.message || "Could not save", false); }
  busy(false);
};
$("#aTable").onclick = async e => {
  const ed = e.target.closest("[data-edit]"), cp = e.target.closest("[data-copy]"), de = e.target.closest("[data-del]");
  const fill = (p, keepId) => {
    $("#aId").value = keepId ? p.id : ""; $("#aName").value = p.name + (keepId ? "" : " (copy)"); $("#aPrice").value = p.price; $("#aOld").value = p.oldPrice || "";
    $("#aCat").value = p.category || ""; $("#aStock").value = p.stock; $("#aBadge").value = p.badge || ""; $("#aRate").value = p.rating;
    $("#aOpts").value = p.options || ""; $("#aDesc").value = p.desc || ""; $("#aVidUrl").value = p.video || ""; curImgs = [...p.images]; vidFile = null; $("#aVidName").textContent = "";
    renderPrev(); $("#pForm").scrollIntoView({ behavior: "smooth" });
  };
  if (ed) fill(products.find(x => x.id === ed.dataset.edit), true);
  if (cp) fill(products.find(x => x.id === cp.dataset.copy), false);
  if (de && confirm("Delete this product?")) {
    const prev = [...products]; products = products.filter(x => x.id !== de.dataset.del);
    try { await persist("Delete product"); toast("Deleted"); } catch (er) { products = prev; renderAdmin(); toast(er.message); }
  }
};
$("#aExport").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(products, null, 2)], { type: "application/json" }));
  a.download = "products.json"; a.click(); URL.revokeObjectURL(a.href);
};
$("#aReset").onclick = async () => {
  try {
    if (gh) await ghLoadProducts();
    else { localStorage.removeItem("ks_products"); products = (await (await fetch("products.json?v=" + Date.now())).json()).map(norm); }
    render(true); renderCart(); renderAdmin(); toast("Reloaded");
  } catch (e) { toast(e.message || "Could not reload"); }
};

/* ---------- offline bar ---------- */
function net() { $("#offBar").style.display = navigator.onLine ? "none" : "flex"; }
addEventListener("online", net); addEventListener("offline", net);
init();

/* ---------- install as app (PWA) ---------- */
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
const showInstall = on => $("#installBar").style.display = on ? "flex" : "none";
let deferred = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; if (!standalone) showInstall(true); });
addEventListener("appinstalled", () => { showInstall(false); toast("App installed"); });
if (isIOS && !standalone) showInstall(true);
$("#installBtn").onclick = async () => {
  if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; showInstall(false); }
  else if (isIOS) open("#iosOv");
};
addEventListener("hashchange", () => { if (location.hash === "#admin") askLogin(); });
