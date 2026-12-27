/* ==========================================================================
   Shree Technologies (Baramati) — Seedling Trays & Loose Cocopeat Controls
   100% Free Client-Side JS · Zero Paid Backends
   ========================================================================== */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "917976200917";

  /* ------------------------------------------------------------------------
     Real Product Data Catalogue (Matches Uploaded Photos)
     ------------------------------------------------------------------------ */
  const PRODUCTS = {
    tray104: {
      eyebrow: "Seedling Trays · SKU ST-PT-104",
      title: "104-Cavity Seedling Agricultural Tray",
      image: "assets/tray-104.jpg",
      imageAlt: "104-cavity black seedling agricultural tray",
      isContain: true,
      chipValue: "Seedling Trays",
      packing: "Packing: 100 trays / bundle · MOQ 1,000 trays",
      metrics: [
        { value: "104", label: "Round cells (13×8)" },
        { value: "UV HIPS/PP", label: "Nursery-grade sheet" },
        { value: "Plug-Ready", label: "Smooth root ejection" }
      ],
      overview:
        "High-density 104-cavity round pro-tray designed for uniform germination and maximum greenhouse bench output. Ideal for tomato, chilli, capsicum, cabbage, cauliflower, and brinjal seedlings.",
      specs: [
        ["Cavity Layout", "13 × 8 Round Matrix"],
        ["Material", "UV-Stabilized HIPS / PP"],
        ["Drainage", "Bottom Centre Hole"],
        ["Recommended Media", "Loose Prakruthi Cocopeat"],
        ["Colour", "Black"]
      ]
    },
    tray60: {
      eyebrow: "Seedling Trays · SKU ST-PT-60SQ",
      title: "60-Cavity Square Agricultural Tray",
      image: "assets/tray-60-square.jpg",
      imageAlt: "60-cavity square agricultural seedling tray with multi-hole drainage base",
      isContain: true,
      chipValue: "Seedling Trays",
      packing: "Packing: 50–100 trays / bundle · MOQ 500 trays",
      metrics: [
        { value: "60", label: "Square cells (10×6)" },
        { value: "Multi-Hole", label: "Aeration drainage base" },
        { value: "Large Plug", label: "Extra media volume" }
      ],
      overview:
        "Spacious square cavities with multi-point bottom drainage prevent waterlogging and promote crisp, fibrous white root balls. Ideal for papaya, watermelon, muskmelon, gourd, and larger nursery plants.",
      specs: [
        ["Cavity Layout", "10 × 6 Square Matrix"],
        ["Base Design", "Centre + corner drainage holes"],
        ["Material", "Heavy-Duty UV HIPS / PP"],
        ["Recommended Media", "Decomposed Loose Cocopeat"],
        ["Stacking", "Nestable anti-jam rims"]
      ]
    },
    tray70: {
      eyebrow: "Seedling Trays · SKU ST-PT-70",
      title: "70-Cavity Agricultural Tray",
      image: "assets/tray-70.jpg",
      imageAlt: "70-cavity staggered round agricultural seedling tray",
      isContain: true,
      chipValue: "Seedling Trays",
      packing: "Packing: 50–100 trays / bundle · MOQ 500 trays",
      metrics: [
        { value: "70", label: "Staggered round cells" },
        { value: "Airy Canopy", label: "Honeycomb cell spacing" },
        { value: "UV HIPS/PP", label: "Reusable nursery grade" }
      ],
      overview:
        "Staggered offset round cavities optimize sunlight exposure and airflow between young leaves, reducing fungal damping-off in cucumber, bitter gourd, ridge gourd, and flowering crops.",
      specs: [
        ["Cavity Pattern", "Staggered Honeycomb Round"],
        ["Material", "UV-Stabilized HIPS / PP"],
        ["Root Volume", "Medium-Large Seedling Plug"],
        ["Best Crops", "Cucurbits & marigold"],
        ["Origin", "Baramati, Maharashtra"]
      ]
    },
    tray70cane: {
      eyebrow: "Sugarcane Trays · SKU ST-PT-70SC",
      title: "70-Cavity Sugarcane Seedling Tray",
      image: "assets/tray-70-sugarcane.jpg",
      imageAlt: "70-cavity sugarcane seedling tray with deep vertical round cells",
      isContain: true,
      chipValue: "Sugarcane Trays",
      packing: "Packing: 50–100 trays / bundle · MOQ 500 trays",
      metrics: [
        { value: "70", label: "Deep cone cells" },
        { value: "Reinforced", label: "Slotted drainage base" },
        { value: "Single-Bud", label: "Sugarcane sett sizing" }
      ],
      overview:
        "Purpose-built deep-cell sugarcane seedling tray widely used across Baramati and Maharashtra cane belts. Holds generous loose cocopeat around single-bud setts for strong tillering and low transplant mortality.",
      specs: [
        ["Application", "Single-Bud Sugarcane Setts"],
        ["Drainage Base", "Slotted Air-Pruning Design"],
        ["Cell Shape", "Deep Tapered Round Cup"],
        ["Recommended Media", "Prakruthi Loose Cocopeat"],
        ["Durability", "Multiple crop cycles"]
      ]
    },
    loosebag: {
      eyebrow: "Loose Cocopeat · SKU ST-PC-BAG",
      title: "Prakruthi Loose Cocopeat (25 kg / 50 kg Bags)",
      image: "assets/product-loose-bag.jpg",
      imageAlt: "White woven wholesale sacks filled with fluffy dark-brown loose cocopeat",
      isContain: false,
      chipValue: "Loose Cocopeat",
      packing: "Packing: 25 kg & 50 kg woven PP sacks · Bulk & dealer loads",
      metrics: [
        { value: "25 / 50 kg", label: "Loose woven PP sacks" },
        { value: "Zero Bricks", label: "Ready to fill directly" },
        { value: "100% Natural", label: "Washed coir pith" }
      ],
      overview:
        "We sell genuine loose cocopeat — not compressed bricks or blocks. Screened, soft, and packed in sturdy woven polypropylene sacks so nurseries simply open the bag and fill seedling trays immediately with zero soaking time.",
      specs: [
        ["Format", "Loose Screened Coir Pith"],
        ["Bag Options", "25 kg / 50 kg Woven PP"],
        ["Moisture Retention", "High & evenly balanced"],
        ["pH Range", "5.5 – 6.5 (Balanced)"],
        ["Use", "Pro-trays, potting & polyhouse"]
      ]
    },
    decomposed: {
      eyebrow: "Loose Cocopeat · SKU ST-PC-DEC",
      title: "Decomposed Loose Cocopeat (Wholesale Bulk)",
      image: "assets/cocopeat-decomposed.jpg",
      imageAlt: "Hands lifting rich dark brown decomposed loose cocopeat",
      isContain: false,
      chipValue: "Loose Cocopeat",
      packing: "Packing: Loose bags or bulk trailer/FTL supply from Baramati",
      metrics: [
        { value: "Decomposed", label: "Aged & root-safe media" },
        { value: "Fine Mesh", label: "Low dust & low fibre" },
        { value: "Bulk Supply", label: "LTL & FTL dispatch" }
      ],
      overview:
        "Naturally aged and decomposed loose cocopeat prized by commercial nurseries for healthy white root formation, smooth tray filling, and strong moisture balance without salt burn.",
      specs: [
        ["Brand", "Prakruthi Cocopeat"],
        ["Condition", "Fully Decomposed & Loose"],
        ["Form", "Non-compressed (No Bricks)"],
        ["Ideal For", "Sugarcane & vegetable nurseries"],
        ["Dispatch", "Baramati, Maharashtra"]
      ]
    }
  };

  /* ------------------------------------------------------------------------
     Specification Matrix Data
     ------------------------------------------------------------------------ */
  const SPEC_SHEETS = {
    trays: {
      headers: ["Model / Cavity", "Cell Shape", "Material", "Primary Crops", "MOQ"],
      rows: [
        ["<strong>60 Cavity (Square)</strong>", "Square (10×6)", "UV HIPS / PP", "Papaya, watermelon, muskmelon", "500 trays"],
        ["<strong>70 Cavity (Std)</strong>", "Staggered Round", "UV HIPS / PP", "Cucumber, gourds, marigold", "500 trays"],
        ["<strong>70 Cavity (Sugarcane)</strong>", "Deep Round Cone", "UV HIPS / PP", "Single-bud sugarcane setts", "500 trays"],
        ["<strong>104 Cavity</strong>", "Round (13×8)", "UV HIPS / PP", "Tomato, chilli, capsicum, cabbage", "1,000 trays"]
      ]
    },
    cocopeat: {
      headers: ["Grade / Format", "Packaging", "Texture", "pH / Condition", "Best Use"],
      rows: [
        ["<strong>Prakruthi 50 kg Bag</strong>", "50 kg Woven PP", "Loose, Screened", "Washed · pH 5.5–6.5", "Commercial nursery tray filling"],
        ["<strong>Prakruthi 25 kg Bag</strong>", "25 kg Woven PP", "Loose, Soft", "Washed · pH 5.5–6.5", "Retailers & small polyhouses"],
        ["<strong>Decomposed Loose</strong>", "Bagged / Bulk", "Aged, Fine", "Low-salt, Decomposed", "Sugarcane & vegetable plugs"],
        ["<strong>Nursery Mix Grade</strong>", "Custom Bagged", "Loose Coir Blend", "Ready to sow", "Potting & seedling beds"]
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
        "For pro-trays, we use UV-stabilized HIPS and polypropylene sheets formulated to resist cracking under polyhouse heat and repeated washing. For Prakruthi Cocopeat, we source mature coconut husk pith free from foreign debris and excess sand.",
      checks: [
        "Sheet gauge & UV additive verification",
        "Sand & fibre impurity screening",
        "Even particle size for root aeration"
      ],
      standard: "Nursery Grade A"
    },
    decomp: {
      eyebrow: "Stage 02 · Wash & Decompose",
      title: "Naturally decomposed & washed for gentle root growth.",
      description:
        "Fresh raw coir contains harsh tannins and salts that inhibit tender sprouts. Our Prakruthi Cocopeat is aged, washed, and decomposed so seedlings establish strong white roots without burning or wilting.",
      checks: [
        "Freshwater washing to reduce excess salts",
        "Natural decomposition for dark, rich texture",
        "Balanced pH for faster germination"
      ],
      standard: "Root-Safe Loose Media"
    },
    bagging: {
      eyebrow: "Stage 03 · Screen & Bagging",
      title: "Zero bricks — screened fluffy and packed ready to use.",
      description:
        "Unlike compressed brick suppliers, Shree Technologies delivers loose cocopeat directly into durable 25 kg and 50 kg woven PP sacks. Open the bag at your nursery table and fill trays right away with zero soaking labour.",
      checks: [
        "Fine rotary screening for uniform filling",
        "Consistent loose moisture check",
        "Stitched 25 kg / 50 kg woven PP bags"
      ],
      standard: "Ready-to-Fill Bags"
    },
    dispatch: {
      eyebrow: "Stage 04 · QC & Dispatch",
      title: "Strapped bundles and bulk loads straight from Baramati.",
      description:
        "Tray bundles are counted and strapped cleanly against transit cracking, and loose cocopeat bags are weighed prior to loading. Combine tray cavity sizes and cocopeat bags on a single vehicle for efficient freight.",
      checks: [
        "Bundle count & bag weight verification",
        "Mixed tray + loose cocopeat loading",
        "Direct FTL / LTL dispatch from Baramati"
      ],
      standard: "Pan-India Supply"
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
  const modalHeroWrap = document.getElementById("modal-hero-wrap");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalCtaBtn = document.getElementById("modal-cta-btn");
  let activeModalProduct = PRODUCTS.tray104;
  let lastFocus = null;

  function openProductModal(id) {
    const data = PRODUCTS[id];
    if (!data || !modal) return;
    lastFocus = document.activeElement;
    activeModalProduct = data;

    const img = document.getElementById("modal-img");
    img.src = data.image;
    img.alt = data.imageAlt;

    if (modalHeroWrap) {
      modalHeroWrap.style.backgroundColor = data.isContain ? "#FFFFFF" : "var(--bg-subtle)";
      img.style.objectFit = data.isContain ? "contain" : "cover";
      img.style.padding = data.isContain ? "0.75rem" : "0";
    }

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
     Interactive Bulk Requirement Estimator (Trays & Loose Cocopeat Bags)
     ------------------------------------------------------------------------ */
  const estConfigs = {
    tray104: {
      unit: "trays",
      min: 500,
      max: 10000,
      step: 100,
      defaultVal: 1000,
      chip: "Seedling Trays",
      calc(q) {
        const cavities = q * 104;
        const bundles = Math.ceil(q / 100);
        const bags50 = Math.ceil((q * 0.7) / 50);
        return {
          primaryVal: cavities.toLocaleString("en-IN"),
          primaryLbl: "Total seedling cavities",
          packVal: `${bundles} bundle${bundles === 1 ? "" : "s"}`,
          packLbl: "Approx. (100 trays / bundle)",
          secVal: `~${bags50} bags (50 kg)`,
          secLbl: "Estimated loose cocopeat needed to fill trays",
          summary: `${q.toLocaleString("en-IN")} × 104-Cavity Seedling Trays (~${bundles} bundles). Optional loose cocopeat: ~${bags50} × 50 kg bags.`
        };
      }
    },
    tray70cane: {
      unit: "trays",
      min: 500,
      max: 10000,
      step: 100,
      defaultVal: 1000,
      chip: "Sugarcane Trays",
      calc(q) {
        const cavities = q * 70;
        const bundles = Math.ceil(q / 50);
        const bags50 = Math.ceil((q * 1.1) / 50);
        return {
          primaryVal: cavities.toLocaleString("en-IN"),
          primaryLbl: "Total sugarcane sett cavities",
          packVal: `${bundles} bundle${bundles === 1 ? "" : "s"}`,
          packLbl: "Approx. (50 trays / bundle)",
          secVal: `~${bags50} bags (50 kg)`,
          secLbl: "Estimated loose cocopeat needed to fill trays",
          summary: `${q.toLocaleString("en-IN")} × 70-Cavity Sugarcane Seedling Trays (~${bundles} bundles). Optional loose cocopeat: ~${bags50} × 50 kg bags.`
        };
      }
    },
    tray70: {
      unit: "trays",
      min: 500,
      max: 10000,
      step: 100,
      defaultVal: 500,
      chip: "Seedling Trays",
      calc(q) {
        const cavities = q * 70;
        const bundles = Math.ceil(q / 50);
        const bags50 = Math.ceil((q * 0.9) / 50);
        return {
          primaryVal: cavities.toLocaleString("en-IN"),
          primaryLbl: "Total seedling cavities",
          packVal: `${bundles} bundle${bundles === 1 ? "" : "s"}`,
          packLbl: "Approx. (50 trays / bundle)",
          secVal: `~${bags50} bags (50 kg)`,
          secLbl: "Estimated loose cocopeat needed to fill trays",
          summary: `${q.toLocaleString("en-IN")} × 70-Cavity Agricultural Trays (~${bundles} bundles). Optional loose cocopeat: ~${bags50} × 50 kg bags.`
        };
      }
    },
    tray60: {
      unit: "trays",
      min: 500,
      max: 8000,
      step: 100,
      defaultVal: 500,
      chip: "Seedling Trays",
      calc(q) {
        const cavities = q * 60;
        const bundles = Math.ceil(q / 50);
        const bags50 = Math.ceil((q * 1.2) / 50);
        return {
          primaryVal: cavities.toLocaleString("en-IN"),
          primaryLbl: "Total square cavities",
          packVal: `${bundles} bundle${bundles === 1 ? "" : "s"}`,
          packLbl: "Approx. (50 trays / bundle)",
          secVal: `~${bags50} bags (50 kg)`,
          secLbl: "Estimated loose cocopeat needed to fill trays",
          summary: `${q.toLocaleString("en-IN")} × 60-Cavity Square Trays (~${bundles} bundles). Optional loose cocopeat: ~${bags50} × 50 kg bags.`
        };
      }
    },
    bag50: {
      unit: "bags",
      min: 20,
      max: 1000,
      step: 10,
      defaultVal: 100,
      chip: "Loose Cocopeat",
      calc(q) {
        const kg = q * 50;
        const mt = (kg / 1000).toFixed(2);
        const traysFill = Math.round(kg / 0.7);
        return {
          primaryVal: `${mt} MT`,
          primaryLbl: "Total net loose cocopeat",
          packVal: `${kg.toLocaleString("en-IN")} kg`,
          packLbl: "Ready-to-use woven PP sacks",
          secVal: `~${traysFill.toLocaleString("en-IN")} trays`,
          secLbl: "Approx. 104-cavity trays fillable",
          summary: `${q.toLocaleString("en-IN")} × 50 kg Loose Prakruthi Cocopeat Bags (${mt} MT net total).`
        };
      }
    },
    bag25: {
      unit: "bags",
      min: 20,
      max: 1000,
      step: 10,
      defaultVal: 100,
      chip: "Loose Cocopeat",
      calc(q) {
        const kg = q * 25;
        const mt = (kg / 1000).toFixed(2);
        const traysFill = Math.round(kg / 0.7);
        return {
          primaryVal: `${mt} MT`,
          primaryLbl: "Total net loose cocopeat",
          packVal: `${kg.toLocaleString("en-IN")} kg`,
          packLbl: "Ready-to-use woven PP sacks",
          secVal: `~${traysFill.toLocaleString("en-IN")} trays`,
          secLbl: "Approx. 104-cavity trays fillable",
          summary: `${q.toLocaleString("en-IN")} × 25 kg Loose Prakruthi Cocopeat Bags (${mt} MT net total).`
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
     Wholesale Quote Form (Zero-Cost Client-Side Summary + WhatsApp & Email)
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
  const waQuoteLink = document.getElementById("wa-quote-link");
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
        "Wholesale Quote Request — Shree Technologies (Baramati)",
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
      const encoded = encodeURIComponent(lastSummaryText);
      const subject = encodeURIComponent(`Wholesale Quote Request — ${interest} (${city})`);
      if (waQuoteLink) waQuoteLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
      if (mailtoLink) mailtoLink.href = `mailto:sales@shreetechnologies.in?subject=${subject}&body=${encoded}`;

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
        copyText(lastSummaryText, "Quote summary copied");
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
