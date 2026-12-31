const WHATSAPP_NUMBERS = [
  "919004678440",
  "919082832327",
  "918369395386"
];
const WHATSAPP_NUMBER = WHATSAPP_NUMBERS[0];

const SHEET_CSV_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRaQAH4k8_T0KhqN3-qHtDTWknCTUNTYWiePEia5ltkGJ49KJ0FJJL1ISXmhWB9Fkaunin-xdVUX6Ht/pub?gid=1686106508&single=true&output=csv";

const SIZES_6_11 = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"];
const SIZES_6_10 = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];
const SIZES_5_10 = ["UK 5", "UK 6", "UK 7", "UK 8", "UK 9", "UK 10"];

const fallbackProducts = [
  { id: 1, name: "Quban Heel Boot 01", feature: "Leather Sole • Formal Boot", price: 2999, oldPrice: 3599, stockStatus: "Available", image: "images/Boot1.png", sizes: SIZES_6_11 },
  { id: 2, name: "Quban Heel Boot 02", feature: "Leather Sole • Formal Boot", price: 2999, oldPrice: 3599, stockStatus: "Available", image: "images/Boot2.png", sizes: SIZES_6_11 },
  { id: 3, name: "Quban Heel Boot 03", feature: "Leather Sole • Formal Boot", price: 3099, oldPrice: 3699, stockStatus: "Available", image: "images/Boot3.png", sizes: SIZES_6_11 },
  { id: 4, name: "Quban Heel Boot 04", feature: "Leather Sole • Formal Boot", price: 2999, oldPrice: 3599, stockStatus: "Available", image: "images/Boot4.png", sizes: SIZES_6_11 },
  { id: 5, name: "Quban Heel Boot 05", feature: "Leather Sole • Formal Boot", price: 3199, oldPrice: 3799, stockStatus: "Available", image: "images/Boot5.png", sizes: SIZES_6_11 },
  { id: 6, name: "Chappal 01", feature: "TPR Sole • Daily Wear", price: 999, oldPrice: 1299, stockStatus: "Available", image: "images/Chappal1.png", sizes: SIZES_5_10 },
  { id: 7, name: "Chappal 02", feature: "TPR Sole • Daily Wear", price: 999, oldPrice: 1299, stockStatus: "Available", image: "images/Chappal2.png", sizes: SIZES_5_10 },
  { id: 8, name: "Chappal 03", feature: "TPR Sole • Daily Wear", price: 1099, oldPrice: 1399, stockStatus: "Available", image: "images/Chappal3.png", sizes: SIZES_5_10 },
  { id: 9, name: "Chappal 04", feature: "TPR Sole • Daily Wear", price: 999, oldPrice: 1299, stockStatus: "Available", image: "images/Chappal4.png", sizes: SIZES_5_10 },
  { id: 10, name: "Chappal 05", feature: "TPR Sole • Daily Wear", price: 1099, oldPrice: 1399, stockStatus: "Available", image: "images/Chappal5.png", sizes: SIZES_5_10 },
  { id: 11, name: "Chappal 06", feature: "TPR Sole • Daily Wear", price: 999, oldPrice: 1299, stockStatus: "Available", image: "images/Chappal6.png", sizes: SIZES_5_10 },
  { id: 12, name: "Chappal 07", feature: "TPR Sole • Daily Wear", price: 999, oldPrice: 1299, stockStatus: "Available", image: "images/Chappal7.png", sizes: SIZES_5_10 },
  { id: 13, name: "Suede Chelsea 01", feature: "Leather Sole • Suede Finish", price: 2799, oldPrice: 3399, stockStatus: "Available", image: "images/Chelsea1.png", sizes: SIZES_6_10 },
  { id: 14, name: "Suede Chelsea 02", feature: "Leather Sole • Suede Finish", price: 2799, oldPrice: 3399, stockStatus: "Available", image: "images/Chelsea2.png", sizes: SIZES_6_10 },
  { id: 15, name: "Suede Chelsea 03", feature: "Leather Sole • Suede Finish", price: 2899, oldPrice: 3499, stockStatus: "Available", image: "images/Chelsea3.png", sizes: SIZES_6_10 },
  { id: 16, name: "Cuban Heel with Chain 01", feature: "Italian Shape • Chain Detail", price: 3299, oldPrice: 3999, stockStatus: "Available", image: "images/Cubanhill1.png", fallbackImage: "images/Cubanhill 1.png", sizes: SIZES_6_10 },
  { id: 17, name: "Cuban Heel with Chain 02", feature: "Italian Shape • Chain Detail", price: 3399, oldPrice: 4099, stockStatus: "Available", image: "images/Cubanhill2.png", sizes: SIZES_6_10 },
  { id: 18, name: "Cuban Heel with Chain 03", feature: "Italian Shape • Chain Detail", price: 3399, oldPrice: 4099, stockStatus: "Available", image: "images/Cubanhill3.png", sizes: SIZES_6_10 },
  { id: 19, name: "Penny Loafers 01", feature: "Party Wear • Leather Sole", price: 2599, oldPrice: 3199, stockStatus: "Available", image: "images/Loafer1.png", sizes: SIZES_6_10 },
  { id: 20, name: "Penny Loafers 02", feature: "Party Wear • Leather Sole", price: 2599, oldPrice: 3199, stockStatus: "Available", image: "images/Loafer2.png", sizes: SIZES_6_10 },
  { id: 21, name: "Penny Loafers 03", feature: "Party Wear • Leather Sole", price: 2699, oldPrice: 3299, stockStatus: "Available", image: "images/Loafer3.png", sizes: SIZES_6_10 }
];

let products = [...fallbackProducts];
let cart = JSON.parse(localStorage.getItem("bkc_red_cart")) || [];
const BATCH_SIZE = 12;
let featuredShown = BATCH_SIZE;

function parseCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseSizes(rawSizes) {
  const cleaned = String(rawSizes || "").trim();
  if (!cleaned) return SIZES_6_10;

  const rangeMatch = cleaned.match(/(\d+)\s*(?:to|-)\s*(\d+)/i);
  if (rangeMatch) {
    const start = Number(rangeMatch[1]);
    const end = Number(rangeMatch[2]);
    if (start <= end && end - start <= 15) {
      const sizes = [];
      for (let n = start; n <= end; n++) sizes.push(`UK ${n}`);
      return sizes;
    }
  }

  return cleaned
    .split(/[;,|]/)
    .map(s => s.trim())
    .filter(Boolean)
    .map(s => (/^uk\s*/i.test(s) ? s.toUpperCase().replace(/^UK\s*/, "UK ") : `UK ${s}`));
}

function inferFeature(name) {
  const lower = name.toLowerCase();
  if (lower.includes("chappal")) return "TPR Sole • Daily Wear";
  if (lower.includes("chelsea")) return "Leather Sole • Suede Finish";
  if (lower.includes("cuban")) return "Italian Shape • Chain Detail";
  if (lower.includes("loafer")) return "Party Wear • Leather Sole";
  return "Leather Sole • Formal Boot";
}

function productsFromCSV(csvText) {
  const lines = csvText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length < 2) return [];

  const rows = lines.slice(1).map(parseCSVLine);
  const parsed = [];

  rows.forEach((cols, idx) => {
    const name = (cols[0] || "").trim();
    if (!name) return;

    const rawPrice = Number(String(cols[1] || "0").replace(/[^0-9.]/g, "")) || 0;
    const sizes = parseSizes(cols[2]);
    const stockStatus = (cols[3] || "Available").trim();
    const photoLink = (cols[4] || "").trim();
    const fallback = fallbackProducts[idx];

    parsed.push({
      id: idx + 1,
      name,
      feature: fallback ? fallback.feature : inferFeature(name),
      price: rawPrice || (fallback ? fallback.price : 0),
      oldPrice: fallback ? fallback.oldPrice : Math.round(rawPrice * 1.2),
      stockStatus,
      image: photoLink || (fallback ? fallback.image : "images/Boot1.png"),
      fallbackImage: fallback ? fallback.image : "",
      sizes
    });
  });

  return parsed;
}

async function loadLocalJSONFallback() {
  try {
    const res = await fetch("./products.json", { cache: "no-store" });
    if (!res.ok) return;
    const jsonProducts = await res.json();
    if (Array.isArray(jsonProducts) && jsonProducts.length > 0) {
      products = jsonProducts;
    }
  } catch (err) {
    console.warn("Using inline fallbackProducts:", err);
  }
}

async function loadProductsFromSheet() {
  if (!SHEET_CSV_URL) return products;
  try {
    const sep = SHEET_CSV_URL.includes("?") ? "&" : "?";
    const res = await fetch(`${SHEET_CSV_URL}${sep}_t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const csvText = await res.text();
    const sheetProducts = productsFromCSV(csvText);
    if (sheetProducts.length > 0) {
      products = sheetProducts;
    }
  } catch (err) {
    console.warn("Using local/fallback products; sheet fetch failed:", err);
  }
  return products;
}

function saveCart() {
  localStorage.setItem("bkc_red_cart", JSON.stringify(cart));
  updateCartUI();
}

function renderProducts(containerId, list) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `<p class="no-results">No shoes found matching your search.</p>`;
    return;
  }

  container.innerHTML = list.map(p => {
    const isOutOfStock = /out\s*of\s*stock|sold\s*out/i.test(p.stockStatus || "");
    return `
      <div class="card">
        <img
          src="${p.image}"
          alt="${p.name}"
          loading="lazy"
          ${p.fallbackImage ? `onerror="this.onerror=null;this.src='${p.fallbackImage}';"` : ""}
        />
        <div class="card-info">
          <h3>${p.name}</h3>
          <p class="feature-text">${p.feature}${isOutOfStock ? " • Out of Stock" : ""}</p>
          <p class="price">₹${Number(p.price).toLocaleString("en-IN")} <span class="old-price">₹${Number(p.oldPrice).toLocaleString("en-IN")}</span></p>
          <div class="size-row">
            <label for="size-${containerId}-${p.id}">Size:</label>
            <select id="size-${containerId}-${p.id}" class="size-select" ${isOutOfStock ? "disabled" : ""}>
              ${(p.sizes || SIZES_6_10).map(s => `<option value="${s}">${s}</option>`).join("")}
            </select>
          </div>
          <button
            class="btn-card"
            ${isOutOfStock ? "disabled" : `onclick="addToCart(${p.id}, '${containerId}')"`}
          >
            ${isOutOfStock ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function renderFeaturedBatch() {
  const container = document.getElementById("featured-grid");
  const btn = document.getElementById("load-more-featured");
  if (!container) return;

  renderProducts("featured-grid", products.slice(0, featuredShown));
  if (btn) {
    btn.style.display = featuredShown < products.length ? "inline-block" : "none";
  }
}

function addToCart(productId, containerId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const sizeEl = document.getElementById(`size-${containerId}-${productId}`);
  const selectedSize = sizeEl ? sizeEl.value : product.sizes[0];

  const existing = cart.find(item => item.id === productId && item.size === selectedSize);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, size: selectedSize, qty: 1 });
  }
  saveCart();
  toggleCart(true);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total-price");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (countEl) countEl.textContent = totalQty;
  if (totalEl) totalEl.textContent = `₹${totalPrice.toLocaleString("en-IN")}`;

  if (!itemsEl) return;
  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
    return;
  }

  itemsEl.innerHTML = cart.map((item, idx) => `
    <div class="cart-item">
      <div>
        <h4>${item.name} (${item.size})</h4>
        <p>₹${item.price.toLocaleString("en-IN")} × ${item.qty}</p>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${idx})">Remove</button>
    </div>
  `).join("");
}

function toggleCart(open) {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");
  if (!drawer || !overlay) return;
  drawer.classList.toggle("open", open);
  overlay.classList.toggle("open", open);
}

function checkoutWhatsApp() {
  if (cart.length === 0) return;
  const name = (document.getElementById("cust-name")?.value || "").trim();
  const phone = (document.getElementById("cust-phone")?.value || "").trim();
  const address = (document.getElementById("cust-address")?.value || "").trim();
  const errorEl = document.getElementById("form-error");

  if (!name || !phone || !address) {
    if (errorEl) errorEl.textContent = "Please fill Name, Phone, and Address.";
    return;
  }
  if (errorEl) errorEl.textContent = "";

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  let msg = `Hello BKC Shoes! I want to place an order:\n\n`;
  cart.forEach(item => {
    msg += `• ${item.name} (${item.size}) × ${item.qty} = ₹${(item.price * item.qty).toLocaleString("en-IN")}\n`;
  });
  msg += `\n*Total: ₹${totalPrice.toLocaleString("en-IN")}*\n`;
  msg += `\n*Customer Details:*\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\n`;
  msg += `\nSource: BKC Website`;

  const cleanNumber = String(WHATSAPP_NUMBER).replace(/\D/g, "");
  window.open(`https://wa.me/${cleanNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}

function initSearch() {
  const input = document.getElementById("search-input");
  if (!input) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(q) || p.feature.toLowerCase().includes(q)
    );
    renderProducts("catalog-grid", filtered);
  });
}

function initPageTransitions() {
  document.body.classList.remove("page-leaving");
  requestAnimationFrame(() => {
    document.body.classList.add("page-loaded");
  });

  document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener("click", (e) => {
      if (link.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const targetUrl = link.getAttribute("href");
      if (!targetUrl || targetUrl === "#") return;

      e.preventDefault();
      document.body.classList.remove("page-loaded");
      document.body.classList.add("page-leaving");

      setTimeout(() => {
        window.location.href = targetUrl;
      }, 220);
    });
  });
}

window.addEventListener("pageshow", () => {
  document.body.classList.remove("page-leaving");
  document.body.classList.add("page-loaded");
});

document.addEventListener("DOMContentLoaded", async () => {
  const loadMoreBtn = document.getElementById("load-more-featured");
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      featuredShown += BATCH_SIZE;
      renderFeaturedBatch();
    });
  }

  renderFeaturedBatch();
  renderProducts("catalog-grid", products);
  updateCartUI();
  initSearch();
  initPageTransitions();

  await loadLocalJSONFallback();
  await loadProductsFromSheet();
  renderFeaturedBatch();
  renderProducts("catalog-grid", products);
});
