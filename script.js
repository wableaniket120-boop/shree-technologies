/* ==========================================================================
   Shree Technologies — Interactive Controls (100% Free Client-Side JS)
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Product Data Catalogue
     ------------------------------------------------------------------------ */
  const PRODUCTS = {
    tray98: {
      eyebrow: "Seedling Trays · SKU ST-PT-98",
      title: "98-Cavity Nursery Pro-Tray (Heavy Duty)",
      image: "assets/product-trays.jpg",
      imageAlt: "Stacked black heavy-duty thermoformed plastic seedling pro-trays",
      chipValue: "Seedling Trays",
      packing: "Packing: 100 trays / strapped bundle · MOQ 1,000 trays",
      metrics: [
        { value: "98", label: "Uniform square cavities" },
        { value: "0.8–1.0 mm", label: "Sheet wall thickness" },
        { value: "540 × 280", label: "Outer dimension (mm)" }
      ],
      overview:
        "Engineered for commercial vegetable nurseries requiring rapid, uniform germination and clean root plug extraction. Suitable for tomato, chilli, brinjal, marigold, and capsicum propagation.",
      specs: [
        ["Material", "UV-Stabilized HIPS / Virgin PP"],
        ["Cell Shape", "Tapered Square with Ribs"],
        ["Drainage", "Precision Bottom Hole"],
        ["Colour", "Matte Black"],
        ["Custom Gauge", "Available on Bulk Runs"]
      ]
    },
    tray104: {
      eyebrow: "Seedling Trays · SKU ST-PT-104",
      title: "104-Cavity High-Density Nursery Tray",
      image: "assets/hero-nursery.jpg",
      imageAlt: "Commercial polyhouse rows of black high-density seedling trays",
      chipValue: "Seedling Trays",
      packing: "Packing: 100 trays / strapped bundle · MOQ 1,000 trays",
      metrics: [
        { value: "104", label: "High-density cells" },
        { value: "0.75–0.9 mm", label: "Sheet wall thickness" },
        { value: "540 × 280", label: "Outer dimension (mm)" }
      ],
      overview:
        "Maximizes greenhouse bench yield per square metre without compromising air movement between young stems. Ideal for cabbage, cauliflower, capsicum, and hybrid vegetable plugs.",
      specs: [
        ["Material", "UV-Stabilized HIPS / PP"],
        ["Cell Depth", "42 mm (Nominal)"],
        ["Stacking", "Anti-jam denesting ribs"],
        ["Seeding", "Manual or vacuum seeder ready"],
        ["Reusability", "Multi-cycle nursery grade"]
      ]
    },
    tray50: {
      eyebrow: "Seedling Trays · SKU ST-PT-50",
      title: "50-Cavity Deep Root Seedling Tray",
      image: "assets/product-plug.jpg",
      imageAlt: "Healthy vegetable seedling plug with dense white root ball lifted from deep tray cell",
      chipValue: "Seedling Trays",
      packing: "Packing: 50–100 trays / bundle · MOQ 500 trays",
      metrics: [
        { value: "50", label: "Deep root cavities" },
        { value: "0.8–1.0 mm", label: "Rigid outer rim" },
        { value: "540 × 280", label: "Outer dimension (mm)" }
      ],
      overview:
        "Designed for crops needing extra media volume and longer root dwell time before field transplanting — including papaya, watermelon, muskmelon, cucumber, drumstick, and forestry saplings.",
      specs: [
        ["Material", "UV-Stabilized HIPS / PP"],
        ["Cell Depth", "55–60 mm Deep Well"],
        ["Cocopeat Need", "Approx. 10 blocks / 100 trays"],
        ["Root Structure", "Vertical guide ribs"],
        ["Ideal Buyers", "Grafting & fruit nurseries"]
      ]
    },
    block5kg: {
      eyebrow: "Cocopeat Blocks · SKU ST-CP-5KG",
      title: "5 kg Triple-Washed Low-EC Cocopeat Block",
      image: "assets/product-cocoblock.jpg",
      imageAlt: "Compressed 5kg natural brown cocopeat blocks next to expanded coir pith",
      chipValue: "Cocopeat Blocks",
      packing: "Packing: Loose palletized or shrink-wrapped · MOQ 1 Ton",
      metrics: [
        { value: "70–75 L", label: "Expanded volume / block" },
        { value: "< 0.5 mS/cm", label: "Low-EC washed grade" },
        { value: "5.5–6.5", label: "Balanced pH range" }
      ],
      overview:
        "High-yield compressed coconut coir pith processed through freshwater washing and sieving to keep electrical conductivity low and aeration high. Suitable for seedling pro-trays, potting mixes, and polyhouses.",
      specs: [
        ["Block Weight", "5.0 kg (± 3%)"],
        ["Block Size", "30 × 30 × 12 cm"],
        ["Compression", "5:1 Hydraulic Press"],
        ["Moisture", "< 15% (Sun Dried)"],
        ["Grade Options", "Low-EC & Buffered"]
      ]
    },
    briquette650: {
      eyebrow: "Cocopeat Blocks · SKU ST-CP-650",
      title: "650 g Retail Cocopeat Briquette",
      image: "assets/product-briquette.jpg",
      imageAlt: "Compact 650g rectangular cocopeat briquettes with hydrated coir pith",
      chipValue: "Cocopeat Blocks",
      packing: "Packing: Master cartons or strapped pallets · MOQ 1,000 bricks",
      metrics: [
        { value: "8–9 L", label: "Hydrated yield / brick" },
        { value: "650 g", label: "Uniform brick weight" },
        { value: "< 0.5 mS/cm", label: "Low-EC washed option" }
      ],
      overview:
        "Clean, easy-to-stock retail bricks made for agri-input dealers, nursery counters, terrace garden brands, and wholesale distributors. Fast hydration in plain water with low fibre dust.",
      specs: [
        ["Brick Size", "20 × 10 × 5 cm"],
        ["pH Range", "5.5 – 6.5"],
        ["Moisture", "10 – 15%"],
        ["Branding", "Bulk unbranded or custom label"],
        ["EC Options", "Low-EC / High-EC available"]
      ]
    },
    growbags: {
      eyebrow: "Grow Bags & Media · SKU ST-GB-SLAB",
      title: "Buffered Cocopeat Grow Bags & Slab Media",
      image: "assets/product-growbags.jpg",
      imageAlt: "Sunlit hydroponic polyhouse with rows of white UV-treated cocopeat grow bags",
      chipValue: "Grow Bags & Media",
      packing: "Packing: UV-stabilized co-extruded sleeves · Custom MOQ",
      metrics: [
        { value: "100 cm", label: "Standard slab length" },
        { value: "Ca / Mg", label: "Optional buffering" },
        { value: "UV 24 mo", label: "Exterior poly bag life" }
      ],
      overview:
        "Ready-to-use polyhouse grow slabs formulated with balanced ratios of washed coir pith and husk chips for optimal air-to-water porosity in hydroponic vegetable and floriculture setups.",
      specs: [
        ["Common Ratios", "100% Pith / 70:30 / 60:40 Chips"],
        ["Drain / Drip Holes", "Pre-punched to order"],
        ["pH / EC", "5.5–6.5 pH · < 0.5 mS/cm"],
        ["Sleeve Colour", "White outer / Black inner"],
        ["Best Crops", "Tomato, bell pepper, strawberry"]
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Specification Matrix Data
     ------------------------------------------------------------------------ */
  const SPEC_SHEETS = {
    trays: {
      headers: ["Model / Cavity", "Tray Size (mm)", "Thickness", "Primary Crops", "MOQ"],
      rows: [
        ["<strong>50 Cavity (Deep)</strong>", "540 × 280", "0.8 – 1.0 mm", "Papaya, watermelon, muskmelon", "500 trays"],
        ["<strong>70 Cavity</strong>", "540 × 280", "0.8 – 1.0 mm", "Cucumber, bitter gourd, ridge gourd", "500 trays"],
        ["<strong>98 Cavity (Std)</strong>", "540 × 280", "0.75 – 1.0 mm", "Tomato, chilli, brinjal, marigold", "1,000 trays"],
        ["<strong>104 Cavity</strong>", "540 × 280", "0.75 – 0.9 mm", "Capsicum, cabbage, cauliflower", "1,000 trays"],
        ["<strong>128 / 200 Cavity</strong>", "540 × 280", "0.7 – 0.85 mm", "Onion, lettuce, leafy greens", "1,000 trays"]
      ]
    },
    cocopeat: {
      headers: ["Grade / Format", "Weight & Size", "EC Level", "Expansion Yield", "Moisture"],
      rows: [
        ["<strong>5 kg Low-EC Block</strong>", "5.0 kg · 30×30×12 cm", "&lt; 0.5 mS/cm", "70 – 75 L", "&lt; 15%"],
        ["<strong>5 kg Buffered Block</strong>", "5.0 kg · 30×30×12 cm", "&lt; 0.5 mS/cm", "68 – 72 L", "&lt; 15%"],
        ["<strong>5 kg Unwashed Block</strong>", "5.0 kg · 30×30×12 cm", "&gt; 1.0 mS/cm", "65 – 70 L", "&lt; 18%"],
        ["<strong>650 g Briquette</strong>", "650 g · 20×10×5 cm", "&lt; 0.5 mS/cm", "8 – 9 L", "10 – 15%"],
        ["<strong>Grow Bag Slab</strong>", "Custom blend", "&lt; 0.5 mS/cm", "18 – 24 L slab", "12 – 16%"]
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Quality Process Stages
     ------------------------------------------------------------------------ */
  const STAGES = {
    sourcing: {
      eyebrow: "Stage 01 · Sourcing",
      title: "Consistent inputs produce consistent germination.",
      description:
        "For pro-trays, we use UV-stabilized HIPS and polypropylene sheets formulated to resist cracking under direct polyhouse sun and repeated washing cycles. For cocopeat, we source mature coconut husk pith screened to remove dust, excess fibre, and sand before washing.",
      checks: [
        "Sheet gauge & UV additive verification",
        "Sand & impurity sieving below 2%",
        "Particle size grading for root aeration"
      ],
      standard: "Nursery Grade A"
    },
    washing: {
      eyebrow: "Stage 02 · Wash & Buffering",
      title: "Freshwater washing for safe, low-salt growing media.",
      description:
        "Raw coir naturally carries sodium and potassium salts that stress tender roots. Our washed grades undergo repeated freshwater rinsing, sun drying on clean concrete yards, and EC/pH lot sampling — with optional calcium-magnesium buffering for hydroponic growers.",
      checks: [
        "Multi-stage freshwater leaching cycles",
        "Batch EC testing (< 0.5 mS/cm low-EC)",
        "pH balance verification (5.5 – 6.5)"
      ],
      standard: "EC < 0.5 mS/cm"
    },
    forming: {
      eyebrow: "Stage 03 · Forming & Press",
      title: "Uniform cavities and dense, easy-to-transport blocks.",
      description:
        "Pro-trays are thermoformed on precision moulds so every drainage hole punches cleanly and every stack denests without sticking. Cocopeat is compressed at high hydraulic ratios so 5 kg blocks ship compactly and hydrate evenly when soaked.",
      checks: [
        "Uniform cavity wall & rim rigidity",
        "Clean burr-free drainage hole punching",
        "5:1 hydraulic block compression ratio"
      ],
      standard: "High-Yield Format"
    },
    dispatch: {
      eyebrow: "Stage 04 · QC & Dispatch",
      title: "Strapped, moisture-checked, and loaded for safe transit.",
      description:
        "Before loading, tray bundles are strapped neatly against corner crushing and cocopeat blocks are spot-checked for weight and dryness. Orders ship as part-truckload (LTL) or full-truckload (FTL) consignments across India, including mixed tray-and-cocopeat loads.",
      checks: [
        "Bundle count & block weight verification",
        "Moisture-safe pallet or sack wrapping",
        "Direct transport & dealer scheduling"
      ],
      standard: "Pan-India Dispatch"
    }
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showToast(label || "Copied to clipboard");
      return true;
    } catch (_err) {
      showToast("Select and copy manually");
      return false;
    }
  }

  function selectChip(val) {
    document.querySelectorAll("#product-chips .choice-chip").forEach((chip) => {
      chip.classList.toggle("selected", chip.dataset.value === val);
    });
  }

  function jumpToQuote(chipValue, prefillMessage) {
    if (chipValue) selectChip(chipValue);
    if (prefillMessage) {
      const msgBox = document.getElementById("input-message");
      if (msgBox) msgBox.value = prefillMessage;
    }
    const formSuccess = document.getElementById("form-success");
    const quoteForm = document.getElementById("quote-form");
    if (formSuccess && quoteForm) {
      formSuccess.classList.remove("visible");
      quoteForm.style.display = "";
    }
    const contact = document.getElementById("contact");
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const nameEl = document.getElementById("input-name");
        if (nameEl) nameEl.focus({ preventScroll: true });
      }, 500);
    }
  }

  /* ------------------------------------------------------------------------
     Sticky Header & Active Nav Link
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((l) => {
      const href = l.getAttribute("href");
      return href && href.startsWith("#") ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);
    const pos = window.scrollY + 140;
    let activeId = "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= pos) activeId = `#${sec.id}`;
    });
    navLinks.forEach((l) => {
      l.classList.toggle("active", l.getAttribute("href") === activeId);
    });
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerCloseBtn = document.getElementById("drawer-close-btn");
  const drawerBackdrop = document.getElementById("drawer-backdrop");

  function setDrawerOpen(open) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", () => setDrawerOpen(true));
  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", () => setDrawerOpen(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
  document.querySelectorAll(".drawer-link").forEach((l) => l.addEventListener("click", () => setDrawerOpen(false)));

  /* ------------------------------------------------------------------------
     Product Filters & Quick Jump
     ------------------------------------------------------------------------ */
  const prodFilterBtns = document.querySelectorAll("#products .filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  function applyProductFilter(filter) {
    prodFilterBtns.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    productCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden-item", !show);
    });
  }

  prodFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyProductFilter(btn.dataset.filter));
  });

  document.querySelectorAll("[data-jump-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      applyProductFilter(link.dataset.jumpFilter);
    });
  });

  /* ------------------------------------------------------------------------
     Product Specification Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("product-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalCtaBtn = document.getElementById("modal-cta-btn");
  let activeModalProduct = PRODUCTS.tray98;
  let lastFocus = null;

  function openProductModal(id) {
    const data = PRODUCTS[id];
    if (!data || !modal) return;
    lastFocus = document.activeElement;
    activeModalProduct = data;

    const img = document.getElementById("modal-img");
    img.src = data.image;
    img.alt = data.imageAlt;

    document.getElementById("modal-eyebrow").textContent = data.eyebrow;
    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-overview").textContent = data.overview;
    document.getElementById("modal-packing").textContent = data.packing;

    document.getElementById("modal-metrics").innerHTML = data.metrics
      .map(
        (m) => `
        <div>
          <div class="modal-metric-val">${m.value}</div>
          <div class="modal-metric-lbl">${m.label}</div>
        </div>`
      )
      .join("");

    document.getElementById("modal-spec-list").innerHTML = data.specs
      .map(([k, v]) => `<li><span>${k}</span><strong>${v}</strong></li>`)
      .join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProductModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  productCards.forEach((card) => {
    card.addEventListener("click", () => openProductModal(card.dataset.productId));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProductModal(card.dataset.productId);
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProductModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProductModal();
    });
  }
  if (modalCtaBtn) {
    modalCtaBtn.addEventListener("click", () => {
      const p = activeModalProduct;
      closeProductModal();
      jumpToQuote(p.chipValue, `Interested in wholesale rate for ${p.title}. Quantity needed: `);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && modal.classList.contains("open")) closeProductModal();
      if (mobileDrawer && mobileDrawer.classList.contains("open")) setDrawerOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     Specification Sheet Switcher
     ------------------------------------------------------------------------ */
  const specTabs = document.querySelectorAll("[data-spec-tab]");
  const specThead = document.getElementById("spec-thead");
  const specTbody = document.getElementById("spec-tbody");

  specTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.specTab;
      const sheet = SPEC_SHEETS[key];
      if (!sheet || !specThead || !specTbody) return;

      specTabs.forEach((t) => {
        const active = t === btn;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      specThead.innerHTML = `<tr>${sheet.headers.map((h) => `<th>${h}</th>`).join("")}</tr>`;
      specTbody.innerHTML = sheet.rows
        .map(
          (row) =>
            `<tr>${row
              .map((cell, idx) => `<td${idx === 1 || idx === 4 ? ' class="mono-num"' : ""}>${cell}</td>`)
              .join("")}</tr>`
        )
        .join("");
    });
  });

  /* ------------------------------------------------------------------------
     Interactive Bulk Requirement Estimator
     ------------------------------------------------------------------------ */
  const estConfigs = {
    tray98: {
      label: "98-Cavity Pro-Tray",
      unit: "trays",
      min: 500,
      max: 10000,
      step: 100,
      defaultVal: 1000,
      chip: "Seedling Trays",
      calc(q) {
        const cavities = q * 98;
        const bundles = Math.ceil(q / 100);
        const blocksNeeded = Math.ceil((q * 3.5) / 72);
        return {
          primaryVal: cavities.toLocaleString("en-IN"),
          primaryLbl: "Total seedling cavities",
          packVal: `${bundles} bundle${bundles === 1 ? "" : "s"}`,
          packLbl: "Approx. (100 trays / bundle)",
          secVal: `~${blocksNeeded} blocks (5 kg)`,
          secLbl: "Estimated cocopeat needed to fill trays",
          summary: `${q.toLocaleString("en-IN")} × 98-Cavity Pro-Trays (~${bundles} bundles). Please also quote ~${blocksNeeded} × 5 kg washed cocopeat blocks.`
        };
      }
    },
    tray104: {
      label: "104-Cavity Nursery Tray",
      unit: "trays",
      min: 500,
      max: 10000,
      step: 100,
      defaultVal: 1000,
      chip: "Seedling Trays",
      calc(q) {
        const cavities = q * 104;
        const bundles = Math.ceil(q / 100);
        const blocksNeeded = Math.ceil((q * 3.4) / 72);
        return {
          primaryVal: cavities.toLocaleString("en-IN"),
          primaryLbl: "Total seedling cavities",
          packVal: `${bundles} bundle${bundles === 1 ? "" : "s"}`,
          packLbl: "Approx. (100 trays / bundle)",
          secVal: `~${blocksNeeded} blocks (5 kg)`,
          secLbl: "Estimated cocopeat needed to fill trays",
          summary: `${q.toLocaleString("en-IN")} × 104-Cavity Nursery Trays (~${bundles} bundles). Please also quote ~${blocksNeeded} × 5 kg washed cocopeat blocks.`
        };
      }
    },
    tray50: {
      label: "50-Cavity Deep Root Tray",
      unit: "trays",
      min: 500,
      max: 8000,
      step: 100,
      defaultVal: 500,
      chip: "Seedling Trays",
      calc(q) {
        const cavities = q * 50;
        const bundles = Math.ceil(q / 50);
        const blocksNeeded = Math.ceil((q * 6.8) / 72);
        return {
          primaryVal: cavities.toLocaleString("en-IN"),
          primaryLbl: "Deep root seedling cavities",
          packVal: `${bundles} bundle${bundles === 1 ? "" : "s"}`,
          packLbl: "Approx. (50 trays / bundle)",
          secVal: `~${blocksNeeded} blocks (5 kg)`,
          secLbl: "Estimated cocopeat needed to fill trays",
          summary: `${q.toLocaleString("en-IN")} × 50-Cavity Deep Root Trays (~${bundles} bundles). Optional cocopeat: ~${blocksNeeded} × 5 kg blocks.`
        };
      }
    },
    block5kg: {
      label: "5 kg Low-EC Cocopeat Block",
      unit: "blocks",
      min: 100,
      max: 5000,
      step: 50,
      defaultVal: 200,
      chip: "Cocopeat Blocks",
      calc(q) {
        const weightTon = ((q * 5) / 1000).toFixed(2);
        const litres = q * 72;
        const traysFill = Math.round(litres / 3.5);
        return {
          primaryVal: `${litres.toLocaleString("en-IN")} L`,
          primaryLbl: "Estimated expanded volume",
          packVal: `${weightTon} MT`,
          packLbl: "Total net block weight",
          secVal: `~${traysFill.toLocaleString("en-IN")} trays`,
          secLbl: "Approx. 98-cavity pro-trays fillable",
          summary: `${q.toLocaleString("en-IN")} × 5 kg Low-EC Cocopeat Blocks (${weightTon} MT total, ~${litres.toLocaleString("en-IN")} L expanded yield).`
        };
      }
    },
    briquette650: {
      label: "650 g Cocopeat Briquette",
      unit: "bricks",
      min: 500,
      max: 10000,
      step: 250,
      defaultVal: 1000,
      chip: "Cocopeat Blocks",
      calc(q) {
        const kg = Math.round(q * 0.65);
        const litres = q * 8.5;
        const cartons = Math.ceil(q / 50);
        return {
          primaryVal: `${Math.round(litres).toLocaleString("en-IN")} L`,
          primaryLbl: "Estimated hydrated volume",
          packVal: `${cartons} cartons`,
          packLbl: "Approx. (50 bricks / carton)",
          secVal: `${kg.toLocaleString("en-IN")} kg net`,
          secLbl: "Total shipment net weight",
          summary: `${q.toLocaleString("en-IN")} × 650 g Cocopeat Briquettes (${kg.toLocaleString("en-IN")} kg net, ~${cartons} cartons).`
        };
      }
    }
  };

  const estProductEl = document.getElementById("est-product");
  const estQtyEl = document.getElementById("est-qty");
  const estQuoteBtn = document.getElementById("est-quote-btn");
  let latestEstimate = null;

  function updateEstimator() {
    if (!estProductEl || !estQtyEl) return;
    const cfg = estConfigs[estProductEl.value];
    if (!cfg) return;
    const q = Number(estQtyEl.value);
    const out = cfg.calc(q);
    latestEstimate = { cfg, out };

    document.getElementById("est-qty-display").textContent = `${q.toLocaleString("en-IN")} ${cfg.unit}`;
    document.getElementById("est-primary-val").textContent = out.primaryVal;
    document.getElementById("est-primary-lbl").textContent = out.primaryLbl;
    document.getElementById("est-pack-val").textContent = out.packVal;
    document.getElementById("est-pack-lbl").textContent = out.packLbl;
    document.getElementById("est-secondary-val").textContent = out.secVal;
    document.getElementById("est-secondary-lbl").textContent = out.secLbl;
  }

  if (estProductEl && estQtyEl) {
    estProductEl.addEventListener("change", () => {
      const cfg = estConfigs[estProductEl.value];
      estQtyEl.min = cfg.min;
      estQtyEl.max = cfg.max;
      estQtyEl.step = cfg.step;
      estQtyEl.value = cfg.defaultVal;
      updateEstimator();
    });
    estQtyEl.addEventListener("input", updateEstimator);
    updateEstimator();
  }

  if (estQuoteBtn) {
    estQuoteBtn.addEventListener("click", () => {
      if (!latestEstimate) return;
      jumpToQuote(latestEstimate.cfg.chip, latestEstimate.out.summary);
      showToast("Estimate added to quote form");
    });
  }

  /* ------------------------------------------------------------------------
     Quality Process Stepper
     ------------------------------------------------------------------------ */
  const phaseTabs = document.querySelectorAll(".process-tab");
  const processPanel = document.getElementById("process-detail-panel");

  phaseTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.phase;
      const data = STAGES[key];
      if (!data || !processPanel) return;

      phaseTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });

      processPanel.classList.add("switching");
      setTimeout(() => {
        processPanel.setAttribute("aria-labelledby", `phase-tab-${key}`);
        document.getElementById("phase-eyebrow").textContent = data.eyebrow;
        document.getElementById("phase-title").textContent = data.title;
        document.getElementById("phase-desc").textContent = data.description;
        document.getElementById("phase-standard").textContent = data.standard;
        document.getElementById("phase-checks").innerHTML = data.checks
          .map((c, i) => `<li><span class="mono-num">0${i + 1}</span> ${c}</li>`)
          .join("");
        processPanel.classList.remove("switching");
      }, 110);
    });
  });

  /* ------------------------------------------------------------------------
     Copy Sales Email Button
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.copy || "sales@shreetechnologies.in";
      const ok = await copyText(email, `Copied ${email}`);
      if (ok) {
        copyEmailBtn.textContent = "Copied";
        copyEmailBtn.classList.add("copied");
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
          copyEmailBtn.classList.remove("copied");
        }, 2000);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Wholesale Quote Form (Zero-Cost Client-Side Summary + Mailto / WhatsApp Copy)
     ------------------------------------------------------------------------ */
  document.querySelectorAll("#product-chips .choice-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#product-chips .choice-chip").forEach((c) => c.classList.remove("selected"));
      chip.classList.add("selected");
    });
  });

  const quoteForm = document.getElementById("quote-form");
  const formSuccess = document.getElementById("form-success");
  const summaryBox = document.getElementById("quote-summary-box");
  const mailtoLink = document.getElementById("mailto-quote-link");
  const copyQuoteBtn = document.getElementById("copy-quote-btn");
  const resetFormBtn = document.getElementById("reset-form-btn");
  let lastSummaryText = "";

  function setErr(inputId, errId, msg) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (input) {
      input.classList.toggle("invalid", Boolean(msg));
      input.setAttribute("aria-invalid", String(Boolean(msg)));
    }
    if (err) err.textContent = msg || "";
  }

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("input-name").value.trim();
      const phone = document.getElementById("input-phone").value.trim();
      const business = document.getElementById("input-business").value.trim();
      const city = document.getElementById("input-city").value.trim();
      const message = document.getElementById("input-message").value.trim();
      const selectedChip = document.querySelector("#product-chips .choice-chip.selected");
      const interest = selectedChip ? selectedChip.dataset.value : "Seedling Trays";

      let valid = true;
      if (name.length < 2) {
        setErr("input-name", "err-name", "Please enter your name.");
        valid = false;
      } else {
        setErr("input-name", "err-name", "");
      }

      if (phone.replace(/\D/g, "").length < 8) {
        setErr("input-phone", "err-phone", "Please enter a valid phone or WhatsApp number.");
        valid = false;
      } else {
        setErr("input-phone", "err-phone", "");
      }

      if (city.length < 2) {
        setErr("input-city", "err-city", "Please enter your delivery city & state.");
        valid = false;
      } else {
        setErr("input-city", "err-city", "");
      }

      if (message.length < 8) {
        setErr("input-message", "err-message", "Please share approximate quantity or requirements.");
        valid = false;
      } else {
        setErr("input-message", "err-message", "");
      }

      if (!valid) return;

      lastSummaryText = [
        "Wholesale Quote Request — Shree Technologies",
        `Name: ${name}`,
        business ? `Business / Nursery: ${business}` : null,
        `Phone / WhatsApp: ${phone}`,
        `Delivery Location: ${city}`,
        `Category: ${interest}`,
        `Requirement: ${message}`
      ]
        .filter(Boolean)
        .join("\n");

      summaryBox.textContent = lastSummaryText;
      const subject = encodeURIComponent(`Wholesale Quote Request — ${interest} (${city})`);
      const body = encodeURIComponent(lastSummaryText);
      mailtoLink.href = `mailto:sales@shreetechnologies.in?subject=${subject}&body=${body}`;

      quoteForm.style.display = "none";
      formSuccess.classList.add("visible");
      showToast("Wholesale quote summary ready");
    });

    ["input-name", "input-phone", "input-city", "input-message"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", () => setErr(id, id.replace("input-", "err-"), ""));
      }
    });
  }

  if (copyQuoteBtn) {
    copyQuoteBtn.addEventListener("click", () => {
      if (lastSummaryText) {
        copyText(lastSummaryText, "Quote summary copied for WhatsApp");
      }
    });
  }

  if (resetFormBtn && quoteForm && formSuccess) {
    resetFormBtn.addEventListener("click", () => {
      quoteForm.reset();
      selectChip("Seedling Trays");
      formSuccess.classList.remove("visible");
      quoteForm.style.display = "";
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
