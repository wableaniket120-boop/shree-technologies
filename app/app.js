/* ==========================================================================
   Shree Technologies Wholesale Order App — Client-Side Logic (Free & Offline)
   ========================================================================== */

(function () {
  "use strict";

  const WA_NUMBER = "917976200917";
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
})();
