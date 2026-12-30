/* ==========================================================================
   Shree Technologies Wholesale Order App — Client-Side Logic (Free & Offline)
   ========================================================================== */

(function () {
  "use strict";

  const WA_NUMBER = "917972600917";
  const STORAGE_CART = "shree_app_cart_v1";
  const STORAGE_ORDERS = "shree_app_orders_v1";
  const STORAGE_BUYER = "shree_app_buyer_v1";

  const PRODUCTS = [
    {
      id: "tray104",
      sku: "ST-PT-104",
      category: "trays",
      title: "104-Cavity Seedling Tray",
      desc: "Round cells (13×8) · Tomato, chilli, capsicum, cabbage",
      unit: "trays",
      step: 100,
      minQty: 100,
      moqLabel: "Step 100",
      image: "../assets/tray-104.jpg",
      contain: true
    },
    {
      id: "tray70cane",
      sku: "ST-PT-70SC",
      category: "trays",
      title: "70-Cavity Sugarcane Tray",
      desc: "Deep reinforced cones · Single-bud sugarcane setts",
      unit: "trays",
      step: 100,
      minQty: 100,
      moqLabel: "Step 100",
      image: "../assets/tray-70-sugarcane.jpg",
      contain: true
    },
    {
      id: "tray70",
      sku: "ST-PT-70",
      category: "trays",
      title: "70-Cavity Agricultural Tray",
      desc: "Staggered round cells · Cucumber, gourds, marigold",
      unit: "trays",
      step: 100,
      minQty: 100,
      moqLabel: "Step 100",
      image: "../assets/tray-70.jpg",
      contain: true
    },
    {
      id: "tray60",
      sku: "ST-PT-60SQ",
      category: "trays",
      title: "60-Cavity Square Tray",
      desc: "Wide square cells (10×6) · Papaya, melon, watermelon",
      unit: "trays",
      step: 100,
      minQty: 100,
      moqLabel: "Step 100",
      image: "../assets/tray-60-square.jpg",
      contain: true
    },
    {
      id: "bag50",
      sku: "ST-PC-50KG",
      category: "cocopeat",
      title: "Prakruthi Loose Cocopeat (50 kg)",
      desc: "Woven PP sack · Decomposed & washed · Zero bricks",
      unit: "bags",
      step: 10,
      minQty: 10,
      moqLabel: "Step 10",
      image: "../assets/product-loose-bag.jpg",
      contain: false
    },
    {
      id: "bag25",
      sku: "ST-PC-25KG",
      category: "cocopeat",
      title: "Prakruthi Loose Cocopeat (25 kg)",
      desc: "Ready-to-fill loose coir pith for nurseries & dealers",
      unit: "bags",
      step: 10,
      minQty: 10,
      moqLabel: "Step 10",
      image: "../assets/cocopeat-decomposed.jpg",
      contain: false
    }
  ];

  const CROPS = {
    tomato: { trayId: "tray104", trayName: "104-Cavity Trays", cells: 104, perBundle: 100, kgPerTray: 0.7 },
    sugarcane: { trayId: "tray70cane", trayName: "70-Cavity Sugarcane Trays", cells: 70, perBundle: 50, kgPerTray: 1.1 },
    cucumber: { trayId: "tray70", trayName: "70-Cavity Agricultural Trays", cells: 70, perBundle: 50, kgPerTray: 0.9 },
    papaya: { trayId: "tray60", trayName: "60-Cavity Square Trays", cells: 60, perBundle: 50, kgPerTray: 1.2 }
  };

  /* ------------------------------------------------------------------------
     State (safe localStorage fallback)
     ------------------------------------------------------------------------ */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_e) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_e) {}
  }

  let cart = loadJSON(STORAGE_CART, {}); // { productId: qty }
  let orders = loadJSON(STORAGE_ORDERS, []);
  let buyer = loadJSON(STORAGE_BUYER, { name: "", city: "", business: "" });
  let activeCategory = "all";
  let searchQuery = "";

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2300);
  }

  /* ------------------------------------------------------------------------
     Product Lookup & Cart Operations
     ------------------------------------------------------------------------ */
  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function getCartCount() {
    return Object.values(cart).filter((q) => q > 0).length;
  }

  function updateBadge() {
    const badge = document.getElementById("cart-badge");
    if (badge) badge.textContent = String(getCartCount());
  }

  function setCartQty(id, qty) {
    if (qty <= 0) {
      delete cart[id];
    } else {
      cart[id] = qty;
    }
    saveJSON(STORAGE_CART, cart);
    updateBadge();
    renderCatalog();
    renderCart();
  }

  /* ------------------------------------------------------------------------
     Render Catalog
     ------------------------------------------------------------------------ */
  function renderCatalog() {
    const listEl = document.getElementById("product-list");
    if (!listEl) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const catOk = activeCategory === "all" || p.category === activeCategory;
      const textOk = !q || `${p.title} ${p.desc} ${p.sku}`.toLowerCase().includes(q);
      return catOk && textOk;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">No products match "<strong>${q}</strong>". Try clearing the search filter.</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((p) => {
        const currentQty = cart[p.id] || 0;
        const thumbCls = p.contain ? "prod-thumb contain" : "prod-thumb";
        const controls =
          currentQty > 0
            ? `<div class="qty-stepper">
                <button type="button" data-dec="${p.id}" aria-label="Decrease ${p.title}">−</button>
                <span class="qty-val">${currentQty}</span>
                <button type="button" data-inc="${p.id}" aria-label="Increase ${p.title}">+</button>
               </div>`
            : `<button type="button" class="btn btn-primary btn-sm" data-add="${p.id}">+ Add ${p.minQty}</button>`;

        return `
        <article class="prod-card">
          <div class="${thumbCls}">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
          </div>
          <div class="prod-info">
            <div class="prod-meta">
              <span>${p.sku}</span>
              <span class="moq">${p.moqLabel}</span>
            </div>
            <h3 class="prod-title">${p.title}</h3>
            <p class="prod-desc">${p.desc}</p>
            <div class="prod-actions">
              <span style="font-size:0.74rem; color:var(--ink-muted);">${p.unit}</span>
              ${controls}
            </div>
          </div>
        </article>`;
      })
      .join("");

    listEl.querySelectorAll("[data-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = getProduct(btn.dataset.add);
        if (!p) return;
        setCartQty(p.id, p.minQty);
        showToast(`Added ${p.minQty} ${p.unit} to order`);
      });
    });

    listEl.querySelectorAll("[data-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = getProduct(btn.dataset.inc);
        if (!p) return;
        setCartQty(p.id, (cart[p.id] || 0) + p.step);
      });
    });

    listEl.querySelectorAll("[data-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = getProduct(btn.dataset.dec);
        if (!p) return;
        setCartQty(p.id, (cart[p.id] || 0) - p.step);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Category Chips & Search
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeCategory = chip.dataset.cat;
      document.querySelectorAll(".filter-chip").forEach((c) => {
        const active = c === chip;
        c.classList.toggle("active", active);
        c.setAttribute("aria-selected", String(active));
      });
      renderCatalog();
    });
  });

  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      renderCatalog();
    });
  }

  /* ------------------------------------------------------------------------
     Bottom Tab Navigation
     ------------------------------------------------------------------------ */
  function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabName);
    });
    document.querySelectorAll(".view-panel").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${tabName}`);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (tabName === "orders") renderOrders();
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  /* ------------------------------------------------------------------------
     Smart Nursery Planner
     ------------------------------------------------------------------------ */
  const calcCropEl = document.getElementById("calc-crop");
  const calcPlantsEl = document.getElementById("calc-plants");
  const plannerAddBtn = document.getElementById("planner-add-btn");
  let lastPlan = null;

  function updatePlanner() {
    if (!calcCropEl || !calcPlantsEl) return;
    const crop = CROPS[calcCropEl.value];
    const plants = Number(calcPlantsEl.value);
    const traysRaw = Math.ceil(plants / crop.cells);
    const traysRounded = Math.ceil(traysRaw / 100) * 100;
    const bundles = Math.ceil(traysRounded / crop.perBundle);
    const kgNeeded = Math.round(traysRounded * crop.kgPerTray);
    const bags50 = Math.max(10, Math.ceil(kgNeeded / 50));

    lastPlan = { crop, traysRounded, bags50 };

    document.getElementById("calc-plants-out").textContent = plants.toLocaleString("en-IN");
    document.getElementById("res-trays").textContent = traysRounded.toLocaleString("en-IN");
    document.getElementById("res-tray-lbl").textContent = crop.trayName;
    document.getElementById("res-bundles").textContent = String(bundles);
    document.getElementById("res-bags").textContent = `${bags50} × 50 kg bags`;
    document.getElementById("res-bags-lbl").textContent = `Estimated Prakruthi loose cocopeat (~${kgNeeded.toLocaleString("en-IN")} kg)`;
  }

  if (calcCropEl && calcPlantsEl) {
    calcCropEl.addEventListener("change", updatePlanner);
    calcPlantsEl.addEventListener("input", updatePlanner);
    updatePlanner();
  }

  if (plannerAddBtn) {
    plannerAddBtn.addEventListener("click", () => {
      if (!lastPlan) return;
      cart[lastPlan.crop.trayId] = (cart[lastPlan.crop.trayId] || 0) + lastPlan.traysRounded;
      cart.bag50 = (cart.bag50 || 0) + lastPlan.bags50;
      saveJSON(STORAGE_CART, cart);
      updateBadge();
      renderCatalog();
      renderCart();
      showToast("Bundle added to order");
      openCart();
    });
  }

  /* ------------------------------------------------------------------------
     Cart Bottom Sheet & WhatsApp Checkout
     ------------------------------------------------------------------------ */
  const cartSheet = document.getElementById("cart-sheet");
  const openCartBtn = document.getElementById("open-cart-btn");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const buyerNameEl = document.getElementById("buyer-name");
  const buyerCityEl = document.getElementById("buyer-city");
  const buyerBizEl = document.getElementById("buyer-business");
  const buyerNotesEl = document.getElementById("buyer-notes");
  const checkoutErrEl = document.getElementById("checkout-err");

  if (buyerNameEl) buyerNameEl.value = buyer.name || "";
  if (buyerCityEl) buyerCityEl.value = buyer.city || "";
  if (buyerBizEl) buyerBizEl.value = buyer.business || "";

  function openCart() {
    renderCart();
    cartSheet.classList.add("open");
    cartSheet.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    cartSheet.classList.remove("open");
    cartSheet.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (openCartBtn) openCartBtn.addEventListener("click", openCart);
  if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
  if (cartSheet) {
    cartSheet.addEventListener("click", (e) => {
      if (e.target === cartSheet) closeCart();
    });
  }

  function renderCart() {
    const listEl = document.getElementById("cart-items-list");
    const footerEl = document.getElementById("cart-footer");
    const formEl = document.getElementById("buyer-details-form");
    if (!listEl) return;

    const entries = Object.entries(cart).filter(([, q]) => q > 0);
    if (!entries.length) {
      listEl.innerHTML = `<div class="empty-state">Your order list is empty.<br />Tap <strong>+ Add</strong> on any tray or loose cocopeat bag.</div>`;
      if (footerEl) footerEl.style.display = "none";
      if (formEl) formEl.style.display = "none";
      return;
    }

    if (footerEl) footerEl.style.display = "flex";
    if (formEl) formEl.style.display = "flex";

    listEl.innerHTML = entries
      .map(([id, qty]) => {
        const p = getProduct(id);
        if (!p) return "";
        return `
        <div class="cart-item-row">
          <div class="cart-item-meta">
            <strong>${p.title}</strong>
            <span>${qty.toLocaleString("en-IN")} ${p.unit} · ${p.sku}</span>
          </div>
          <div class="qty-stepper" style="height:30px;">
            <button type="button" data-cdec="${p.id}">−</button>
            <span class="qty-val" style="min-width:38px;">${qty}</span>
            <button type="button" data-cinc="${p.id}">+</button>
          </div>
          <button type="button" class="cart-remove" data-crem="${p.id}" aria-label="Remove ${p.title}">✕</button>
        </div>`;
      })
      .join("");

    listEl.querySelectorAll("[data-cinc]").forEach((b) =>
      b.addEventListener("click", () => {
        const p = getProduct(b.dataset.cinc);
        setCartQty(p.id, (cart[p.id] || 0) + p.step);
      })
    );
    listEl.querySelectorAll("[data-cdec]").forEach((b) =>
      b.addEventListener("click", () => {
        const p = getProduct(b.dataset.cdec);
        setCartQty(p.id, (cart[p.id] || 0) - p.step);
      })
    );
    listEl.querySelectorAll("[data-crem]").forEach((b) =>
      b.addEventListener("click", () => setCartQty(b.dataset.crem, 0))
    );
  }

  function buildOrderSummary(orderId) {
    const entries = Object.entries(cart).filter(([, q]) => q > 0);
    const lines = entries.map(([id, qty]) => {
      const p = getProduct(id);
      return `• ${qty.toLocaleString("en-IN")} ${p.unit} — ${p.title} (${p.sku})`;
    });
    const name = buyerNameEl.value.trim();
    const city = buyerCityEl.value.trim();
    const biz = buyerBizEl.value.trim();
    const notes = buyerNotesEl.value.trim();

    return [
      `Wholesale Order ${orderId} — Shree Technologies (Baramati)`,
      "",
      ...lines,
      "",
      name ? `Name: ${name}` : null,
      biz ? `Nursery / Business: ${biz}` : null,
      city ? `Delivery City: ${city}` : null,
      notes ? `Notes: ${notes}` : null,
      "",
      "Please share total wholesale rate & dispatch timeline."
    ]
      .filter((x) => x !== null)
      .join("\n");
  }

  function copyFallback(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => false);
    }
    const t = document.createElement("textarea");
    t.value = text;
    t.style.position = "fixed";
    t.style.opacity = "0";
    document.body.appendChild(t);
    t.select();
    try { document.execCommand("copy"); } catch (_e) {}
    document.body.removeChild(t);
    return Promise.resolve(true);
  }

  document.getElementById("checkout-wa-btn").addEventListener("click", () => {
    const entries = Object.entries(cart).filter(([, q]) => q > 0);
    if (!entries.length) return;

    const name = buyerNameEl.value.trim();
    const city = buyerCityEl.value.trim();
    if (!name || !city) {
      checkoutErrEl.textContent = "Please enter your name and delivery city.";
      return;
    }
    checkoutErrEl.textContent = "";

    buyer = { name, city, business: buyerBizEl.value.trim() };
    saveJSON(STORAGE_BUYER, buyer);

    const orderId = `ST-${Math.floor(1000 + Math.random() * 9000)}`;
    const summary = buildOrderSummary(orderId);
    const itemsCopy = { ...cart };

    orders.unshift({
      id: orderId,
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      summary,
      items: itemsCopy
    });
    orders = orders.slice(0, 20);
    saveJSON(STORAGE_ORDERS, orders);

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(summary)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    cart = {};
    saveJSON(STORAGE_CART, cart);
    updateBadge();
    renderCatalog();
    closeCart();
    switchTab("orders");
    showToast(`Order ${orderId} saved & opened in WhatsApp`);
  });

  document.getElementById("checkout-copy-btn").addEventListener("click", async () => {
    const summary = buildOrderSummary("DRAFT");
    await copyFallback(summary);
    showToast("Order summary copied");
  });

  document.getElementById("checkout-clear-btn").addEventListener("click", () => {
    cart = {};
    saveJSON(STORAGE_CART, cart);
    updateBadge();
    renderCatalog();
    renderCart();
    showToast("Order list cleared");
  });

  /* ------------------------------------------------------------------------
     Order History & 1-Tap Reorder
     ------------------------------------------------------------------------ */
  function renderOrders() {
    const container = document.getElementById("orders-container");
    if (!container) return;
    if (!orders.length) {
      container.innerHTML = `<div class="empty-state">No saved orders yet.<br />Place a WhatsApp order from the Catalog or Planner tab to save it here.</div>`;
      return;
    }
    container.innerHTML = orders
      .map(
        (o, idx) => `
      <div class="order-card">
        <div class="order-head">
          <span class="order-id">${o.id}</span>
          <span class="order-date">${o.date}</span>
        </div>
        <div class="order-items-txt">${o.summary}</div>
        <div class="order-btns">
          <button type="button" class="btn btn-primary btn-sm" data-reorder="${idx}">Reorder</button>
          <a href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(o.summary)}" target="_blank" rel="noopener noreferrer" class="btn btn-coir btn-sm">Resend WhatsApp</a>
          <button type="button" class="btn btn-outline btn-sm" data-del-order="${idx}">Delete</button>
        </div>
      </div>`
      )
      .join("");

    container.querySelectorAll("[data-reorder]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const o = orders[Number(btn.dataset.reorder)];
        if (!o || !o.items) return;
        cart = { ...o.items };
        saveJSON(STORAGE_CART, cart);
        updateBadge();
        renderCatalog();
        openCart();
        showToast("Loaded previous order");
      })
    );

    container.querySelectorAll("[data-del-order]").forEach((btn) =>
      btn.addEventListener("click", () => {
        orders.splice(Number(btn.dataset.delOrder), 1);
        saveJSON(STORAGE_ORDERS, orders);
        renderOrders();
        showToast("Order removed");
      })
    );
  }

  /* ------------------------------------------------------------------------
     PWA Install Prompt & Share App
     ------------------------------------------------------------------------ */
  let deferredPrompt = null;
  const installBanner = document.getElementById("install-banner");
  const installBtn = document.getElementById("install-app-btn");
  const installTabBtn = document.getElementById("install-tab-btn");

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBanner) installBanner.classList.add("show");
  });

  async function triggerInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (installBanner) installBanner.classList.remove("show");
      if (outcome === "accepted") showToast("App installed!");
    } else {
      showToast("Use browser menu → Add to Home Screen");
    }
  }

  if (installBtn) installBtn.addEventListener("click", triggerInstall);
  if (installTabBtn) installTabBtn.addEventListener("click", triggerInstall);

  const shareAppBtn = document.getElementById("share-app-btn");
  if (shareAppBtn) {
    shareAppBtn.addEventListener("click", async () => {
      const url = window.location.href;
      if (navigator.share) {
        try {
          await navigator.share({
            title: "Shree Technologies Wholesale App",
            text: "Order seedling trays & loose Prakruthi cocopeat directly from Baramati.",
            url
          });
          return;
        } catch (_e) {}
      }
      await copyFallback(url);
      showToast("App link copied");
    });
  }

  /* ------------------------------------------------------------------------
     Farmer & Nursery Contact Directory (Private Local Storage + CSV Backup)
     ------------------------------------------------------------------------ */
  const STORAGE_FARMERS = "shree_app_farmers_v1";
  let farmers = loadJSON(STORAGE_FARMERS, []);
  let farmerRoleFilter = "all";
  let farmerSearch = "";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizePhoneForWa(raw) {
    const digits = String(raw || "").replace(/\D/g, "");
    if (digits.length === 10) return "91" + digits;
    return digits;
  }

  function renderFarmers() {
    const listEl = document.getElementById("farmers-list");
    if (!listEl) return;

    const totalEl = document.getElementById("stat-total");
    const farmEl = document.getElementById("stat-farmers");
    const vilEl = document.getElementById("stat-villages");
    if (totalEl) totalEl.textContent = String(farmers.length);
    if (farmEl) farmEl.textContent = String(farmers.filter((f) => f.role === "Farmer" || f.role === "Nursery" || f.role === "Polyhouse").length);
    if (vilEl) {
      const uniqueVillages = new Set(farmers.map((f) => (f.village || "").trim().toLowerCase()).filter(Boolean));
      vilEl.textContent = String(uniqueVillages.size);
    }

    const q = farmerSearch.trim().toLowerCase();
    const filtered = farmers.filter((f) => {
      const roleOk = farmerRoleFilter === "all" || f.role === farmerRoleFilter;
      const hay = `${f.name} ${f.phone} ${f.village} ${f.crop} ${f.tray} ${f.role} ${f.notes || ""}`.toLowerCase();
      return roleOk && (!q || hay.includes(q));
    });

    if (!filtered.length) {
      if (!farmers.length) {
        listEl.innerHTML = `<div class="empty-state">No farmer contacts saved yet.<br />Tap <strong>+ Add Farmer</strong> to start your private directory, or use <strong>Import CSV</strong> to load an existing Excel/Google Sheet list.</div>`;
      } else {
        listEl.innerHTML = `<div class="empty-state">No contacts match your search or category filter.</div>`;
      }
      return;
    }

    listEl.innerHTML = filtered
      .map((f) => {
        const waDigits = normalizePhoneForWa(f.phone);
        const waText = encodeURIComponent(`Hello ${f.name}, greetings from Shree Technologies, Baramati. We are available for seedling trays & Prakruthi loose cocopeat orders.`);
        const telHref = `tel:${esc(f.phone.replace(/[^\d+]/g, ""))}`;
        const badgeCls = f.role === "Dealer" ? "role-badge dealer" : "role-badge";
        return `
        <article class="farmer-card">
          <div class="farmer-top">
            <div>
              <div class="farmer-name">${esc(f.name)}</div>
              <div class="farmer-sub">${esc(f.village)}</div>
            </div>
            <span class="${badgeCls}">${esc(f.role)}</span>
          </div>
          <div class="farmer-phone">${esc(f.phone)}</div>
          <div class="farmer-meta-tags">
            ${f.crop ? `<span class="meta-tag">${esc(f.crop)}</span>` : ""}
            ${f.tray ? `<span class="meta-tag">${esc(f.tray)}</span>` : ""}
          </div>
          ${f.notes ? `<div class="farmer-notes">${esc(f.notes)}</div>` : ""}
          <div class="farmer-actions">
            <a href="${telHref}" class="btn btn-outline btn-sm">Call</a>
            ${waDigits ? `<a href="https://wa.me/${waDigits}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">WhatsApp</a>` : ""}
            <button type="button" class="btn btn-outline btn-sm" data-f-edit="${esc(f.id)}">Edit</button>
            <button type="button" class="btn btn-outline btn-sm" style="color:var(--error);" data-f-del="${esc(f.id)}">Delete</button>
          </div>
        </article>`;
      })
      .join("");

    listEl.querySelectorAll("[data-f-edit]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const item = farmers.find((x) => x.id === btn.dataset.fEdit);
        if (item) openFarmerSheet(item);
      })
    );

    listEl.querySelectorAll("[data-f-del]").forEach((btn) =>
      btn.addEventListener("click", () => {
        farmers = farmers.filter((x) => x.id !== btn.dataset.fDel);
        saveJSON(STORAGE_FARMERS, farmers);
        renderFarmers();
        showToast("Contact removed");
      })
    );
  }

  const farmerSheet = document.getElementById("farmer-sheet");
  const farmerForm = document.getElementById("farmer-form");
  const farmerFormErr = document.getElementById("farmer-form-err");
  const addFarmerBtn = document.getElementById("add-farmer-btn");
  const closeFarmerSheetBtn = document.getElementById("close-farmer-sheet-btn");

  function openFarmerSheet(item) {
    if (!farmerSheet || !farmerForm) return;
    farmerFormErr.textContent = "";
    document.getElementById("farmer-sheet-title").textContent = item ? "Edit Farmer / Contact" : "Add Farmer / Contact";
    document.getElementById("f-id").value = item ? item.id : "";
    document.getElementById("f-name").value = item ? item.name : "";
    document.getElementById("f-phone").value = item ? item.phone : "";
    document.getElementById("f-role").value = item ? item.role : "Farmer";
    document.getElementById("f-village").value = item ? item.village : "";
    document.getElementById("f-crop").value = item ? item.crop : "Sugarcane";
    document.getElementById("f-tray").value = item ? item.tray : "104-Cavity";
    document.getElementById("f-notes").value = item ? (item.notes || "") : "";

    farmerSheet.classList.add("open");
    farmerSheet.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => document.getElementById("f-name").focus({ preventScroll: true }), 180);
  }

  function closeFarmerSheet() {
    if (!farmerSheet) return;
    farmerSheet.classList.remove("open");
    farmerSheet.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (addFarmerBtn) addFarmerBtn.addEventListener("click", () => openFarmerSheet(null));
  if (closeFarmerSheetBtn) closeFarmerSheetBtn.addEventListener("click", closeFarmerSheet);
  if (farmerSheet) {
    farmerSheet.addEventListener("click", (e) => {
      if (e.target === farmerSheet) closeFarmerSheet();
    });
  }

  if (farmerForm) {
    farmerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("f-id").value.trim();
      const name = document.getElementById("f-name").value.trim();
      const phone = document.getElementById("f-phone").value.trim();
      const village = document.getElementById("f-village").value.trim();
      const role = document.getElementById("f-role").value;
      const crop = document.getElementById("f-crop").value;
      const tray = document.getElementById("f-tray").value;
      const notes = document.getElementById("f-notes").value.trim();

      if (name.length < 2) {
        farmerFormErr.textContent = "Please enter the farmer or contact name.";
        return;
      }
      if (phone.replace(/\D/g, "").length < 8) {
        farmerFormErr.textContent = "Please enter a valid phone or WhatsApp number.";
        return;
      }
      if (village.length < 2) {
        farmerFormErr.textContent = "Please enter village, taluka, or city.";
        return;
      }
      farmerFormErr.textContent = "";

      if (id) {
        const idx = farmers.findIndex((f) => f.id === id);
        if (idx >= 0) {
          farmers[idx] = { id, name, phone, village, role, crop, tray, notes };
        }
        showToast("Contact updated");
      } else {
        farmers.unshift({
          id: "F-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
          name,
          phone,
          village,
          role,
          crop,
          tray,
          notes
        });
        showToast("Contact saved privately on device");
      }

      saveJSON(STORAGE_FARMERS, farmers);
      closeFarmerSheet();
      renderFarmers();
    });
  }

  const farmerSearchEl = document.getElementById("farmer-search-input");
  if (farmerSearchEl) {
    farmerSearchEl.addEventListener("input", () => {
      farmerSearch = farmerSearchEl.value;
      renderFarmers();
    });
  }

  document.querySelectorAll(".farmer-role-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      farmerRoleFilter = chip.dataset.role;
      document.querySelectorAll(".farmer-role-chip").forEach((c) => {
        const active = c === chip;
        c.classList.toggle("active", active);
        c.setAttribute("aria-selected", String(active));
      });
      renderFarmers();
    });
  });

  function csvCell(val) {
    const s = String(val == null ? "" : val).replace(/"/g, '""');
    return `"${s}"`;
  }

  const exportBtn = document.getElementById("export-farmers-btn");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const headers = ["Name", "Phone / WhatsApp", "Village / City", "Category", "Crop", "Preferred Tray", "Notes"];
      const rows = farmers.map((f) =>
        [f.name, f.phone, f.village, f.role, f.crop, f.tray, f.notes].map(csvCell).join(",")
      );
      const csv = "\uFEFF" + [headers.map(csvCell).join(","), ...rows].join("\r\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "shree-technologies-farmers.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast(farmers.length ? `Exported ${farmers.length} contacts to CSV` : "Downloaded blank CSV template");
    });
  }

  function parseCSVLine(line) {
    const out = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === "," && !inQuotes) {
        out.push(cur);
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur);
    return out;
  }

  const importInput = document.getElementById("import-farmers-input");
  if (importInput) {
    importInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || "").replace(/^\uFEFF/, "");
        const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
        if (lines.length < 2) {
          showToast("CSV has no contact rows");
          return;
        }
        let added = 0;
        for (let i = 1; i < lines.length; i++) {
          const cols = parseCSVLine(lines[i]);
          const name = (cols[0] || "").trim();
          const phone = (cols[1] || "").trim();
          const village = (cols[2] || "").trim();
          if (!name || !phone) continue;
          farmers.push({
            id: "F-" + Date.now() + "-" + i,
            name,
            phone,
            village: village || "—",
            role: (cols[3] || "Farmer").trim() || "Farmer",
            crop: (cols[4] || "").trim(),
            tray: (cols[5] || "").trim(),
            notes: (cols[6] || "").trim()
          });
          added++;
        }
        saveJSON(STORAGE_FARMERS, farmers);
        renderFarmers();
        showToast(added ? `Imported ${added} contacts` : "No valid contacts found");
        importInput.value = "";
      };
      reader.readAsText(file, "utf-8");
    });
  }

  /* ------------------------------------------------------------------------
     Service Worker Registration (Offline Mode)
     ------------------------------------------------------------------------ */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  /* Initial Render */
  updateBadge();
  renderCatalog();
  renderOrders();
  renderFarmers();
})();
